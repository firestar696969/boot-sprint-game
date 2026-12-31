(()=>{var f1=0,Sm=1,d1=2;var No=1,p1=2,Ya=3,no=0,Dn=1,He=2,mr=0,io=1,Nn=2,wm=3,Em=4,m1=5;var Fo=100,g1=101,x1=102,y1=103,v1=104,_1=200,M1=201,b1=202,S1=203,Tm=204,Am=205,w1=206,E1=207,T1=208,A1=209,R1=210,C1=211,I1=212,P1=213,L1=214,Uu=0,Ou=1,ku=2,Da=3,Bu=4,zu=5,Hu=6,Gu=7,xf=0,D1=1,N1=2,Ys=0,Ic=1,Pc=2,Lc=3,Dc=4,Uo=5,Nc=6,Fc=7;var Rm=300,gr=301,so=302,Uc=303,Oc=304,Xr=1e3,Gs=1001,Vu=1002,En=1003,yf=1004;var Cm=1005;var Li=1006,F1=1007;var Oo=1008;var Xi=1009,Im=1010,Pm=1011,Za=1012,vf=1013,Ts=1014,Fi=1015,Fn=1016,_f=1017,Mf=1018,ko=1020,Lm=35902,Dm=35899,Nm=1021,Fm=1022,As=1023,Ws=1026,Zs=1027,bf=1028,Sf=1029,ro=1030,wf=1031;var Ef=1033,kc=33776,Bc=33777,zc=33778,Hc=33779,Tf=35840,Af=35841,Rf=35842,Cf=35843,If=36196,Pf=37492,Lf=37496,Df=37488,Nf=37489,Gc=37490,Ff=37491,Uf=37808,Of=37809,kf=37810,Bf=37811,zf=37812,Hf=37813,Gf=37814,Vf=37815,Wf=37816,$f=37817,Xf=37818,qf=37819,Yf=37820,Zf=37821,Jf=36492,Kf=36494,jf=36495,Qf=36283,td=36284,Vc=36285,ed=36286;var jl=2300,Wu=2301,Nu=2302,hm=2303,um=2400,fm=2401,dm=2402;var U1=3200;var Wc=0,O1=1,xr="",Hn="srgb",Ql="srgb-linear",tc="linear",Qe="srgb";var Fu=7680;var k1=519,B1=512,z1=513,H1=514,Um=515,G1=516,V1=517,Om=518,km=519,Bm=35044;var zm="300 es",os=2e3,Na=2001;function Cb(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Ib={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ib.Float16Array=Float16Array);function Pb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ec(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function W1(){let n=ec("canvas");return n.style.display="block",n}var bx={},Fa=null;function nc(...n){let t="THREE."+n.shift();Fa?Fa("log",t,...n):console.log(t,...n)}function $1(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ce(...n){n=$1(n);let t="THREE."+n.shift();if(Fa)Fa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ue(...n){n=$1(n);let t="THREE."+n.shift();if(Fa)Fa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function as(...n){let t=n.join(" ");t in bx||(bx[t]=!0,ce(...n))}function X1(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var q1={[Uu]:Uu,[ku]:Hu,[Bu]:Bu,[Da]:zu,[Ou]:Ou,[Hu]:ku,[Gu]:Gu,[zu]:Da},$s=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sx=1234567,Yl=Math.PI/180,To=180/Math.PI;function yr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mi[n&255]+Mi[n>>8&255]+Mi[n>>16&255]+Mi[n>>24&255]+"-"+Mi[t&255]+Mi[t>>8&255]+"-"+Mi[t>>16&15|64]+Mi[t>>24&255]+"-"+Mi[e&63|128]+Mi[e>>8&255]+"-"+Mi[e>>16&255]+Mi[e>>24&255]+Mi[i&255]+Mi[i>>8&255]+Mi[i>>16&255]+Mi[i>>24&255]).toLowerCase()}function Ae(n,t,e){return Math.max(t,Math.min(e,n))}function Hm(n,t){return(n%t+t)%t}function Lb(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Db(n,t,e){return n!==t?(e-n)/(t-n):0}function Zl(n,t,e){return(1-e)*n+e*t}function Nb(n,t,e,i){return Zl(n,t,1-Math.exp(-e*i))}function Fb(n,t=1){return t-Math.abs(Hm(n,t*2)-t)}function Ub(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ob(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function kb(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Bb(n,t){return n+Math.random()*(t-n)}function zb(n){return n*(.5-Math.random())}function Hb(n){n!==void 0&&(Sx=n);let t=Sx+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gb(n){return n*Yl}function Vb(n){return n*To}function Wb(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function $b(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function $c(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Xb(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),p=o((t-i)/2),u=r((i-t)/2),f=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*p,a*c);break;case"YZY":n.set(l*p,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*p,a*h,a*c);break;case"XZX":n.set(a*h,l*f,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*f,a*c);break;case"ZYZ":n.set(l*f,l*u,a*h,a*c);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=nd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Vm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=nd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var oo={DEG2RAD:Yl,RAD2DEG:To,generateUUID:yr,clamp:Ae,euclideanModulo:Hm,mapLinear:Lb,inverseLerp:Db,lerp:Zl,damp:Nb,pingpong:Fb,smoothstep:Ub,smootherstep:Ob,randInt:kb,randFloat:Bb,randFloatSpread:zb,seededRandom:Hb,degToRad:Gb,radToDeg:Vb,isPowerOfTwo:Wb,ceilPowerOfTwo:$b,floorPowerOfTwo:$c,setQuaternionFromProperEuler:Xb,normalize:Vm,denormalize:Gm},St=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],p=r[o+0],u=r[o+1],f=r[o+2],y=r[o+3];if(d!==y||l!==p||c!==u||h!==f){let m=l*p+c*u+h*f+d*y;m<0&&(p=-p,u=-u,f=-f,y=-y,m=-m);let x=1-a;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);x=Math.sin(x*v)/E,a=Math.sin(a*v)/E,l=l*x+p*a,c=c*x+u*a,h=h*x+f*a,d=d*x+y*a}else{l=l*x+p*a,c=c*x+u*a,h=h*x+f*a,d=d*x+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],p=r[o+1],u=r[o+2],f=r[o+3];return t[e]=a*f+h*d+l*u-c*p,t[e+1]=l*f+h*p+c*d-a*u,t[e+2]=c*f+h*u+a*p-l*d,t[e+3]=h*f-a*d-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),p=l(i/2),u=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=p*h*d+c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d-p*u*f;break;case"YXZ":this._x=p*h*d+c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d+p*u*f;break;case"ZXY":this._x=p*h*d-c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d-p*u*f;break;case"ZYX":this._x=p*h*d-c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d+p*u*f;break;case"YZX":this._x=p*h*d+c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d-p*u*f;break;case"XZY":this._x=p*h*d-c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d+p*u*f;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=i+a+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wx.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wx.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Op.copy(this).projectOnVector(t),this.sub(Op)}reflect(t){return this.sub(Op.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Op=new X,wx=new Gi,ve=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],p=i[2],u=i[5],f=i[8],y=s[0],m=s[3],x=s[6],v=s[1],E=s[4],M=s[7],T=s[2],_=s[5],g=s[8];return r[0]=o*y+a*v+l*T,r[3]=o*m+a*E+l*_,r[6]=o*x+a*M+l*g,r[1]=c*y+h*v+d*T,r[4]=c*m+h*E+d*_,r[7]=c*x+h*M+d*g,r[2]=p*y+u*v+f*T,r[5]=p*m+u*E+f*_,r[8]=p*x+u*M+f*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,p=a*l-h*r,u=c*r-o*l,f=e*d+i*p+s*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return t[0]=d*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=p*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=u*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return as("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kp.makeScale(t,e)),this}rotate(t){return as("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kp.makeRotation(-t)),this}translate(t,e){return as("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kp.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kp=new ve,Ex=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tx=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qb(){let n={enabled:!0,workingColorSpace:Ql,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Qe&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qe&&(s.r=La(s.r),s.g=La(s.g),s.b=La(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xr?tc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ql]:{primaries:t,whitePoint:i,transfer:tc,toXYZ:Ex,fromXYZ:Tx,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:t,whitePoint:i,transfer:Qe,toXYZ:Ex,fromXYZ:Tx,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),n}var Fe=qb();function ur(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function La(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var pa,$u=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{pa===void 0&&(pa=ec("canvas")),pa.width=t.width,pa.height=t.height;let s=pa.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=pa}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ec("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ur(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ur(e[i]/255)*255):e[i]=ur(e[i]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yb=0,Ua=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yb++}),this.uuid=yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bp(s[o].image)):r.push(Bp(s[o]))}else r=Bp(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Bp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$u.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var Zb=0,zp=new X,Di=class n extends $s{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Gs,s=Gs,r=Li,o=Oo,a=As,l=Xi,c=n.DEFAULT_ANISOTROPY,h=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zb++}),this.uuid=yr(),this.name="",this.source=new Ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zp).x}get height(){return this.source.getSize(zp).y}get depth(){return this.source.getSize(zp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xr:t.x=t.x-Math.floor(t.x);break;case Gs:t.x=t.x<0?0:1;break;case Vu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xr:t.y=t.y-Math.floor(t.y);break;case Gs:t.y=t.y<0?0:1;break;case Vu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Di.DEFAULT_IMAGE=null;Di.DEFAULT_MAPPING=Rm;Di.DEFAULT_ANISOTROPY=1;var hn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],u=l[5],f=l[9],y=l[2],m=l[6],x=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-y)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+y)<.1&&Math.abs(f+m)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(u+1)/2,T=(x+1)/2,_=(h+p)/4,g=(d+y)/4,w=(f+m)/4;return E>M&&E>T?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=_/i,r=g/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=_/s,r=w/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=g/r,s=w/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-f)*(m-f)+(d-y)*(d-y)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(d-y)/v,this.z=(p-h)/v,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xu=class extends $s{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new hn(0,0,t,e),this.scissorTest=!1,this.viewport=new hn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Di({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ua(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Xu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ic=class extends Di{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qu=class extends Di{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ze=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,d,p,u,f,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,p,u,f,y,m)}set(t,e,i,s,r,o,a,l,c,h,d,p,u,f,y,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=p,x[3]=u,x[7]=f,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ma.setFromMatrixColumn(t,0).length(),r=1/ma.setFromMatrixColumn(t,1).length(),o=1/ma.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*h,u=o*d,f=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+f*c,e[5]=p-y*c,e[9]=-a*l,e[2]=y-p*c,e[6]=f+u*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,u=l*d,f=c*h,y=c*d;e[0]=p+y*a,e[4]=f*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-f,e[6]=y+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,u=l*d,f=c*h,y=c*d;e[0]=p-y*a,e[4]=-o*d,e[8]=f+u*a,e[1]=u+f*a,e[5]=o*h,e[9]=y-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,u=o*d,f=a*h,y=a*d;e[0]=l*h,e[4]=f*c-u,e[8]=p*c+y,e[1]=l*d,e[5]=y*c+p,e[9]=u*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,u=o*c,f=a*l,y=a*c;e[0]=l*h,e[4]=y-p*d,e[8]=f*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+f,e[10]=p-y*d}else if(t.order==="XZY"){let p=o*l,u=o*c,f=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+y,e[5]=o*h,e[9]=u*d-f,e[2]=f*d-u,e[6]=a*h,e[10]=y*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jb,t,Kb)}lookAt(t,e,i){let s=this.elements;return Zi.subVectors(t,e),Zi.lengthSq()===0&&(Zi.z=1),Zi.normalize(),Gr.crossVectors(i,Zi),Gr.lengthSq()===0&&(Math.abs(i.z)===1?Zi.x+=1e-4:Zi.z+=1e-4,Zi.normalize(),Gr.crossVectors(i,Zi)),Gr.normalize(),Qh.crossVectors(Zi,Gr),s[0]=Gr.x,s[4]=Qh.x,s[8]=Zi.x,s[1]=Gr.y,s[5]=Qh.y,s[9]=Zi.y,s[2]=Gr.z,s[6]=Qh.z,s[10]=Zi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],p=i[9],u=i[13],f=i[2],y=i[6],m=i[10],x=i[14],v=i[3],E=i[7],M=i[11],T=i[15],_=s[0],g=s[4],w=s[8],C=s[12],A=s[1],D=s[5],U=s[9],k=s[13],W=s[2],q=s[6],ot=s[10],Z=s[14],pt=s[3],P=s[7],F=s[11],st=s[15];return r[0]=o*_+a*A+l*W+c*pt,r[4]=o*g+a*D+l*q+c*P,r[8]=o*w+a*U+l*ot+c*F,r[12]=o*C+a*k+l*Z+c*st,r[1]=h*_+d*A+p*W+u*pt,r[5]=h*g+d*D+p*q+u*P,r[9]=h*w+d*U+p*ot+u*F,r[13]=h*C+d*k+p*Z+u*st,r[2]=f*_+y*A+m*W+x*pt,r[6]=f*g+y*D+m*q+x*P,r[10]=f*w+y*U+m*ot+x*F,r[14]=f*C+y*k+m*Z+x*st,r[3]=v*_+E*A+M*W+T*pt,r[7]=v*g+E*D+M*q+T*P,r[11]=v*w+E*U+M*ot+T*F,r[15]=v*C+E*k+M*Z+T*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],u=t[14],f=t[3],y=t[7],m=t[11],x=t[15],v=l*u-c*p,E=a*u-c*d,M=a*p-l*d,T=o*u-c*h,_=o*p-l*h,g=o*d-a*h;return e*(y*v-m*E+x*M)-i*(f*v-m*T+x*_)+s*(f*E-y*T+x*g)-r*(f*M-y*_+m*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],u=t[11],f=t[12],y=t[13],m=t[14],x=t[15],v=e*a-i*o,E=e*l-s*o,M=e*c-r*o,T=i*l-s*a,_=i*c-r*a,g=s*c-r*l,w=h*y-d*f,C=h*m-p*f,A=h*x-u*f,D=d*m-p*y,U=d*x-u*y,k=p*x-u*m,W=v*k-E*U+M*D+T*A-_*C+g*w;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/W;return t[0]=(a*k-l*U+c*D)*q,t[1]=(s*U-i*k-r*D)*q,t[2]=(y*g-m*_+x*T)*q,t[3]=(p*_-d*g-u*T)*q,t[4]=(l*A-o*k-c*C)*q,t[5]=(e*k-s*A+r*C)*q,t[6]=(m*M-f*g-x*E)*q,t[7]=(h*g-p*M+u*E)*q,t[8]=(o*U-a*A+c*w)*q,t[9]=(i*A-e*U-r*w)*q,t[10]=(f*_-y*M+x*v)*q,t[11]=(d*M-h*_-u*v)*q,t[12]=(a*C-o*D-l*w)*q,t[13]=(e*D-i*C+s*w)*q,t[14]=(y*E-f*T-m*v)*q,t[15]=(h*T-d*E+p*v)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,p=r*c,u=r*h,f=r*d,y=o*h,m=o*d,x=a*d,v=l*c,E=l*h,M=l*d,T=i.x,_=i.y,g=i.z;return s[0]=(1-(y+x))*T,s[1]=(u+M)*T,s[2]=(f-E)*T,s[3]=0,s[4]=(u-M)*_,s[5]=(1-(p+x))*_,s[6]=(m+v)*_,s[7]=0,s[8]=(f+E)*g,s[9]=(m-v)*g,s[10]=(1-(p+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ma.set(s[0],s[1],s[2]).length(),a=ma.set(s[4],s[5],s[6]).length(),l=ma.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ms.copy(this);let c=1/o,h=1/a,d=1/l;return Ms.elements[0]*=c,Ms.elements[1]*=c,Ms.elements[2]*=c,Ms.elements[4]*=h,Ms.elements[5]*=h,Ms.elements[6]*=h,Ms.elements[8]*=d,Ms.elements[9]*=d,Ms.elements[10]*=d,e.setFromRotationMatrix(Ms),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=os,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),f,y;if(l)f=r/(o-r),y=o*r/(o-r);else if(a===os)f=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Na)f=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=os,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),p=-(e+t)/(e-t),u=-(i+s)/(i-s),f,y;if(l)f=1/(o-r),y=o/(o-r);else if(a===os)f=-2/(o-r),y=-(o+r)/(o-r);else if(a===Na)f=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ma=new X,Ms=new Ze,Jb=new X(0,0,0),Kb=new X(1,1,1),Gr=new X,Qh=new X,Zi=new X,Ax=new Ze,Rx=new Gi,ls=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ax.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ax,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rx.setFromEuler(this),this.setFromQuaternion(Rx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ls.DEFAULT_ORDER="XYZ";var sc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jb=0,Cx=new X,ga=new Gi,or=new Ze,tu=new X,Ol=new X,Qb=new X,tS=new Gi,Ix=new X(1,0,0),Px=new X(0,1,0),Lx=new X(0,0,1),Dx={type:"added"},eS={type:"removed"},xa={type:"childadded",child:null},Hp={type:"childremoved",child:null},Gp=!0,Vp=!0,nn=class n extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jb++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new ls,i=new Gi,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new ve}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Gp,this.matrixWorldAutoUpdate=Vp,this.matrixWorldNeedsUpdate=!1,this.layers=new sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ga.setFromAxisAngle(t,e),this.quaternion.multiply(ga),this}rotateOnWorldAxis(t,e){return ga.setFromAxisAngle(t,e),this.quaternion.premultiply(ga),this}rotateX(t){return this.rotateOnAxis(Ix,t)}rotateY(t){return this.rotateOnAxis(Px,t)}rotateZ(t){return this.rotateOnAxis(Lx,t)}translateOnAxis(t,e){return Cx.copy(t).applyQuaternion(this.quaternion),this.position.add(Cx.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ix,t)}translateY(t){return this.translateOnAxis(Px,t)}translateZ(t){return this.translateOnAxis(Lx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?tu.copy(t):tu.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ol.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(Ol,tu,this.up):or.lookAt(tu,Ol,this.up),this.quaternion.setFromRotationMatrix(or),s&&(or.extractRotation(s.matrixWorld),ga.setFromRotationMatrix(or),this.quaternion.premultiply(ga.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dx),xa.child=t,this.dispatchEvent(xa),xa.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(eS),Hp.child=t,this.dispatchEvent(Hp),Hp.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),or.multiply(t.parent.matrixWorld)),t.applyMatrix4(or),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dx),xa.child=t,this.dispatchEvent(xa),xa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ol,t,Qb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ol,tS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),p=o(t.skeletons),u=o(t.animations),f=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),f.length>0&&(i.nodes=f)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return as('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gp}static set DEFAULT_MATRIX_AUTO_UPDATE(t){as('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gp=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return as('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){as('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vp=t}};nn.DEFAULT_UP=new X(0,1,0);var ze=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},nS={type:"move"},Oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),x=this._getHandJoint(c,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,f=.005;c.inputState.pinching&&p>u+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nS)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Y1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function Wp(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Fe.workingColorSpace){if(t=Hm(t,1),e=Ae(e,0,1),i=Ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Wp(o,r,t+1/3),this.g=Wp(o,r,t),this.b=Wp(o,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Hn){function i(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){let i=Y1[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}copyLinearToSRGB(t){return this.r=La(t.r),this.g=La(t.g),this.b=La(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return Fe.workingToColorSpace(bi.copy(this),t),Math.round(Ae(bi.r*255,0,255))*65536+Math.round(Ae(bi.g*255,0,255))*256+Math.round(Ae(bi.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(bi.copy(this),e);let i=bi.r,s=bi.g,r=bi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(bi.copy(this),e),t.r=bi.r,t.g=bi.g,t.b=bi.b,t}getStyle(t=Hn){Fe.workingToColorSpace(bi.copy(this),t);let e=bi.r,i=bi.g,s=bi.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(bs),this.setHSL(bs.h+t,bs.s+e,bs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bs),t.getHSL(Mo),bs.s===0&&(bs.h=Mo.h),Mo.s===0&&(Mo.h=bs.h);let i=Zl(bs.h,Mo.h,e),s=Zl(bs.s,Mo.s,e),r=Zl(bs.l,Mo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new wt;wt.NAMES=Y1;var Ao=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new wt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ro=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ls,this.environmentIntensity=1,this.environmentRotation=new ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ss=new X,ar=new X,$p=new X,lr=new X,ya=new X,va=new X,Nx=new X,Xp=new X,qp=new X,Yp=new X,Zp=new hn,Jp=new hn,Kp=new hn,ka=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ss.subVectors(t,e),s.cross(Ss);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ss.subVectors(s,e),ar.subVectors(i,e),$p.subVectors(t,e);let o=Ss.dot(Ss),a=Ss.dot(ar),l=Ss.dot($p),c=ar.dot(ar),h=ar.dot($p),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,u=(c*l-a*h)*p,f=(o*h-a*l)*p;return r.set(1-u-f,f,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,lr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,lr.x),l.addScaledVector(o,lr.y),l.addScaledVector(a,lr.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Zp.setScalar(0),Jp.setScalar(0),Kp.setScalar(0),Zp.fromBufferAttribute(t,e),Jp.fromBufferAttribute(t,i),Kp.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zp,r.x),o.addScaledVector(Jp,r.y),o.addScaledVector(Kp,r.z),o}static isFrontFacing(t,e,i,s){return Ss.subVectors(i,e),ar.subVectors(t,e),Ss.cross(ar).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ss.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),Ss.cross(ar).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ya.subVectors(s,i),va.subVectors(r,i),Xp.subVectors(t,i);let l=ya.dot(Xp),c=va.dot(Xp);if(l<=0&&c<=0)return e.copy(i);qp.subVectors(t,s);let h=ya.dot(qp),d=va.dot(qp);if(h>=0&&d<=h)return e.copy(s);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(ya,o);Yp.subVectors(t,r);let u=ya.dot(Yp),f=va.dot(Yp);if(f>=0&&u<=f)return e.copy(r);let y=u*c-l*f;if(y<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(i).addScaledVector(va,a);let m=h*f-u*d;if(m<=0&&d-h>=0&&u-f>=0)return Nx.subVectors(r,s),a=(d-h)/(d-h+(u-f)),e.copy(s).addScaledVector(Nx,a);let x=1/(m+y+p);return o=y*x,a=p*x,e.copy(i).addScaledVector(ya,o).addScaledVector(va,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xs=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ws.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ws.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ws.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ws):ws.fromBufferAttribute(r,o),ws.applyMatrix4(t.matrixWorld),this.expandByPoint(ws);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eu.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),eu.copy(i.boundingBox)),eu.applyMatrix4(t.matrixWorld),this.union(eu)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ws),ws.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(kl),nu.subVectors(this.max,kl),_a.subVectors(t.a,kl),Ma.subVectors(t.b,kl),ba.subVectors(t.c,kl),!jp(iS,_a,Ma,ba,nu)))return!1;Vr.subVectors(Ma,_a),Wr.subVectors(ba,Ma),bo.subVectors(_a,ba);let e=[0,-Vr.z,Vr.y,0,-Wr.z,Wr.y,0,-bo.z,bo.y,Vr.z,0,-Vr.x,Wr.z,0,-Wr.x,bo.z,0,-bo.x,-Vr.y,Vr.x,0,-Wr.y,Wr.x,0,-bo.y,bo.x,0];return jp(e,_a,Ma,ba,nu)?(iu.crossVectors(Vr,Wr),e=[iu.x,iu.y,iu.z],jp(e,_a,Ma,ba,nu)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ws).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ws).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cr=[new X,new X,new X,new X,new X,new X,new X,new X],ws=new X,eu=new Xs,_a=new X,Ma=new X,ba=new X,Vr=new X,Wr=new X,bo=new X,kl=new X,nu=new X,iu=new X,So=new X,iS=[1,0,0,0,1,0,0,0,1];function jp(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){So.fromArray(n,r);let a=s.x*Math.abs(So.x)+s.y*Math.abs(So.y)+s.z*Math.abs(So.z),l=t.dot(So),c=e.dot(So),h=i.dot(So);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var zn=new X,su=new St,sS=0,rn=class extends $s{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sS++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bm,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=t!==void 0?nd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)su.fromBufferAttribute(this,e),su.applyMatrix3(t),this.setXY(e,su.x,su.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix3(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vm(t,this.array)}};var Ba=class extends rn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var za=class extends rn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Wt=class extends rn{constructor(t,e,i){super(new Float32Array(t),e,i)}},rS=new Xs,Bl=new X,Qp=new X,qs=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):rS.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bl.subVectors(t,this.center);let e=Bl.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Bl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bl.copy(t.center).add(Qp)),this.expandByPoint(Bl.copy(t.center).sub(Qp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},oS=0,rs=new Ze,tm=new nn,Sa=new X,Ji=new Xs,zl=new Xs,zs=new X,ru=new X,ou=new X,_e=class n extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oS++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cb(t)?za:Ba)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ve().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return rs.makeRotationFromQuaternion(t),this.applyMatrix4(rs),this}rotateX(t){return rs.makeRotationX(t),this.applyMatrix4(rs),this}rotateY(t){return rs.makeRotationY(t),this.applyMatrix4(rs),this}rotateZ(t){return rs.makeRotationZ(t),this.applyMatrix4(rs),this}translate(t,e,i){return rs.makeTranslation(t,e,i),this.applyMatrix4(rs),this}scale(t,e,i){return rs.makeScale(t,e,i),this.applyMatrix4(rs),this}lookAt(t){return tm.lookAt(t),tm.updateMatrix(),this.applyMatrix4(tm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sa).negate(),this.translate(Sa.x,Sa.y,Sa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ji.setFromBufferAttribute(r),this.morphTargetsRelative?(ru.addVectors(this.boundingBox.min,Ji.min),ou.addVectors(this.boundingBox.max,Ji.max),this.boundingBox.expandByPoint(ru),this.boundingBox.expandByPoint(ou)):(this.boundingBox.expandByPoint(Ji.min),this.boundingBox.expandByPoint(Ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(Ji.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zl.setFromBufferAttribute(a),this.morphTargetsRelative?(ru.addVectors(Ji.min,zl.min),ou.addVectors(Ji.max,zl.max),Ji.expandByPoint(ru),Ji.expandByPoint(ou)):(Ji.expandByPoint(zl.min),Ji.expandByPoint(zl.max))}Ji.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)zs.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(zs));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)zs.fromBufferAttribute(a,c),l&&(Sa.fromBufferAttribute(t,c),zs.add(Sa)),s=Math.max(s,i.distanceToSquared(zs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new rn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new X,l[C]=new X;let h=new X,d=new X,p=new X,u=new St,f=new St,y=new St,m=new X,x=new X;function v(C,A,D){c[C]=c[A]=c[D]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,A),p.fromBufferAttribute(i,D),u.fromBufferAttribute(r,C),f.fromBufferAttribute(r,A),y.fromBufferAttribute(r,D),d.sub(h),p.sub(h),f.sub(u),y.sub(u);let U=1/(f.x*y.y-y.x*f.y);isFinite(U)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(p,-f.y).multiplyScalar(U),x.copy(p).multiplyScalar(f.x).addScaledVector(d,-y.x).multiplyScalar(U),a[C].add(m),a[A].add(m),a[D].add(m),l[C].add(x),l[A].add(x),l[D].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,A=E.length;C<A;++C){let D=E[C],U=D.start,k=D.count;for(let W=U,q=Math.min(t.count,U+k);W<q;W+=3)v(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let M=new X,T=new X,_=new X,g=new X;function w(C){_.fromBufferAttribute(s,C),g.copy(_);let A=a[C];M.copy(A),M.sub(_.multiplyScalar(_.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),T.crossVectors(g,A);let U=T.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,U)}for(let C=0,A=i.count;C<A;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,d=new X;if(t)for(let p=0,u=t.count;p<u;p+=3){let f=t.getX(p+0),y=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)zs.fromBufferAttribute(t,e),zs.normalize(),t.setXYZ(e,zs.x,zs.y,zs.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,p=new c.constructor(l.length*h),u=0,f=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?u=l[y]*a.data.stride+a.offset:u=l[y]*h;for(let x=0;x<h;x++)p[f++]=c[u++]}return new rn(p,h,d)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let p=c[h],u=t(p,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bm,this.updateRanges=[],this.version=0,this.uuid=yr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fx(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fx(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Fx(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=yr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Pi=new X,Ha=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?nd(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Pi.fromBufferAttribute(this,e),Pi.applyMatrix4(t),this.setXYZ(e,Pi.x,Pi.y,Pi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pi.fromBufferAttribute(this,e),Pi.applyNormalMatrix(t),this.setXYZ(e,Pi.x,Pi.y,Pi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pi.fromBufferAttribute(this,e),Pi.transformDirection(t),this.setXYZ(e,Pi.x,Pi.y,Pi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){nc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){nc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vm(t,this.data.array)}},em=new X,aS=new X,lS=new ve,Es=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=em.subVectors(i,e).cross(aS.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(em),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||lS.getNormalMatrix(t),s=this.coplanarPoint(em).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cS=0,cs=class extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cS++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=io,this.side=no,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tm,this.blendDst=Am,this.blendEquation=Fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=k1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fu,this.stencilZFail=Fu,this.stencilZPass=Fu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Es().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new St().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ni=class extends cs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wa,Hl=new X,Ea=new X,Ta=new X,Aa=new St,Gl=new St,Z1=new Ze,au=new X,Vl=new X,lu=new X,Ux=new St,nm=new St,Ox=new St,Vi=class extends nn{constructor(t=new Ni){if(super(),this.isSprite=!0,this.type="Sprite",wa===void 0){wa=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new rc(e,5);wa.setIndex([0,1,2,0,2,3]),wa.setAttribute("position",new Ha(i,3,0,!1)),wa.setAttribute("uv",new Ha(i,2,3,!1))}this.geometry=wa,this.material=t,this.center=new St(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ea.setFromMatrixScale(this.matrixWorld),Z1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ta.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ea.multiplyScalar(-Ta.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;cu(au.set(-.5,-.5,0),Ta,o,Ea,s,r),cu(Vl.set(.5,-.5,0),Ta,o,Ea,s,r),cu(lu.set(.5,.5,0),Ta,o,Ea,s,r),Ux.set(0,0),nm.set(1,0),Ox.set(1,1);let a=t.ray.intersectTriangle(au,Vl,lu,!1,Hl);if(a===null&&(cu(Vl.set(-.5,.5,0),Ta,o,Ea,s,r),nm.set(0,1),a=t.ray.intersectTriangle(au,lu,Vl,!1,Hl),a===null))return;let l=t.ray.origin.distanceTo(Hl);l<t.near||l>t.far||e.push({distance:l,point:Hl.clone(),uv:ka.getInterpolation(Hl,au,Vl,lu,Ux,nm,Ox,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function cu(n,t,e,i,s,r){Aa.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Gl.x=r*Aa.x-s*Aa.y,Gl.y=s*Aa.x+r*Aa.y):Gl.copy(Aa),n.copy(t),n.x+=Gl.x,n.y+=Gl.y,n.applyMatrix4(Z1)}var hr=new X,im=new X,hu=new X,uu=new X,Ga=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hr.copy(this.origin).addScaledVector(this.direction,e),hr.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){im.copy(t).add(e).multiplyScalar(.5),hu.copy(e).sub(t).normalize(),uu.copy(this.origin).sub(im);let r=t.distanceTo(e)*.5,o=-this.direction.dot(hu),a=uu.dot(this.direction),l=-uu.dot(hu),c=uu.lengthSq(),h=Math.abs(1-o*o),d,p,u,f;if(h>0)if(d=o*l-a,p=o*a-l,f=r*h,d>=0)if(p>=-f)if(p<=f){let y=1/h;d*=y,p*=y,u=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;else p<=-f?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c):p<=f?(d=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(im).addScaledVector(hu,p),u}intersectSphere(t,e){if(t.radius<0)return null;hr.subVectors(t.center,this.origin);let i=hr.dot(this.direction),s=hr.dot(hr)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,hr)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,p=t.y-o.y,u=t.z-o.z,f=e.x-o.x,y=e.y-o.y,m=e.z-o.z,x=i.x-o.x,v=i.y-o.y,E=i.z-o.z,M=Math.abs(l),T=Math.abs(c),_=Math.abs(h),g,w,C,A,D,U,k,W,q,ot,Z,pt;if(M>=T&&M>=_?(C=l,U=d,q=f,pt=x,l>=0?(g=c,w=h,A=p,D=u,k=y,W=m,ot=v,Z=E):(g=h,w=c,A=u,D=p,k=m,W=y,ot=E,Z=v)):T>=_?(C=c,U=p,q=y,pt=v,c>=0?(g=h,w=l,A=u,D=d,k=m,W=f,ot=E,Z=x):(g=l,w=h,A=d,D=u,k=f,W=m,ot=x,Z=E)):(C=h,U=u,q=m,pt=E,h>=0?(g=l,w=c,A=d,D=p,k=f,W=y,ot=x,Z=v):(g=c,w=l,A=p,D=d,k=y,W=f,ot=v,Z=x)),C===0)return null;let P=g/C,F=w/C,st=1/C,R=A-P*U,j=D-F*U,$=k-P*q,K=W-F*q,_t=ot-P*pt,at=Z-F*pt,ct=_t*K-at*$,Et=R*at-j*_t,It=$*j-K*R;if(s){if(ct<0||Et<0||It<0)return null}else if((ct<0||Et<0||It<0)&&(ct>0||Et>0||It>0))return null;let Rt=ct+Et+It;if(Rt===0)return null;let kt=st*(ct*U+Et*q+It*pt);return(Rt>0?kt<0:kt>0)?null:this.at(kt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.combine=xf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kx=new Ze,wo=new Ga,fu=new qs,Bx=new X,du=new X,pu=new X,mu=new X,zx=new X,Hx=new X,Gx=new X,gu=new St,xu=new St,yu=new St,sm=new hn,vu=new hn,Vx=new X,_u=new X,Yt=class extends nn{constructor(t=new _e,e=new Me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){vu.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(sm.fromBufferAttribute(o[c],e),a?vu.addScaledVector(sm,d):vu.addScaledVector(sm.sub(i),d))}i.add(vu)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fu.copy(i.boundingSphere),fu.applyMatrix4(r),wo.copy(t.ray).recast(t.near),!(fu.containsPoint(wo.origin)===!1&&(wo.intersectSphere(fu,Bx)===null||wo.origin.distanceToSquared(Bx)>(t.far-t.near)**2))&&(kx.copy(r).invert(),wo.copy(t.ray).applyMatrix4(kx),!(i.boundingBox!==null&&wo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,wo)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,y=p.length;f<y;f++){let m=p[f],x=o[m.materialIndex],v=Math.max(m.start,u.start),E=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=v,T=E;M<T;M+=3){let _=a.getX(M),g=a.getX(M+1),w=a.getX(M+2);s=Mu(this,x,t,i,c,h,d,_,g,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let m=f,x=y;m<x;m+=3){let v=a.getX(m),E=a.getX(m+1),M=a.getX(m+2);s=Mu(this,o,t,i,c,h,d,v,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,y=p.length;f<y;f++){let m=p[f],x=o[m.materialIndex],v=Math.max(m.start,u.start),E=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=v,T=E;M<T;M+=3){let _=M,g=M+1,w=M+2;s=Mu(this,x,t,i,c,h,d,_,g,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let m=f,x=y;m<x;m+=3){let v=m,E=m+1,M=m+2;s=Mu(this,o,t,i,c,h,d,v,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function hS(n,t,e,i,s,r,o,a){let l;if(t.side===Dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===no,a),l===null)return null;_u.copy(a),_u.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(_u);return c<e.near||c>e.far?null:{distance:c,point:_u.clone(),object:n}}function Mu(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,du),n.getVertexAttribute("position",l,pu),n.getVertexAttribute("position",c,mu);let h=hS(n,t,e,i,du,pu,mu,Vx);if(h){let d=new X;ka.getBarycoord(Vx,du,pu,mu,d),s&&(n.getVertexAttribute("uv",a,gu),n.getVertexAttribute("uv",l,xu),n.getVertexAttribute("uv",c,yu),h.uv=new St().addScaledVector(gu,d.x).addScaledVector(xu,d.y).addScaledVector(yu,d.z)),r&&(n.getVertexAttribute("uv1",a,gu),n.getVertexAttribute("uv1",l,xu),n.getVertexAttribute("uv1",c,yu),h.uv1=new St().addScaledVector(gu,d.x).addScaledVector(xu,d.y).addScaledVector(yu,d.z)),o&&(n.getVertexAttribute("normal",a,zx),n.getVertexAttribute("normal",l,Hx),n.getVertexAttribute("normal",c,Gx),h.normal=new X().addScaledVector(zx,d.x).addScaledVector(Hx,d.y).addScaledVector(Gx,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new X,materialIndex:0};ka.getNormal(du,pu,mu,p.normal),h.face=p,h.barycoord=d}return h}var oc=class extends Di{constructor(t=null,e=1,i=1,s,r,o,a,l,c=En,h=En,d,p){super(null,o,a,l,c,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qr=class extends rn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ra=new Ze,Wx=new Ze,bu=[],$x=new Xs,uS=new Ze,Wl=new Yt,$l=new qs,wi=class extends Yt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,uS)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ra),$x.copy(t.boundingBox).applyMatrix4(Ra),this.boundingBox.union($x)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ra),$l.copy(t.boundingSphere).applyMatrix4(Ra),this.boundingSphere.union($l)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Wl.geometry=this.geometry,Wl.material=this.material,Wl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$l.copy(this.boundingSphere),$l.applyMatrix4(i),t.ray.intersectsSphere($l)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ra),Wx.multiplyMatrices(i,Ra),Wl.matrixWorld=Wx,Wl.raycast(t,bu);for(let o=0,a=bu.length;o<a;o++){let l=bu[o];l.instanceId=r,l.object=this,e.push(l)}bu.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new oc(new Float32Array(s*this.count),s,this.count,bf,Fi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Eo=new qs,fS=new St(.5,.5),Su=new X,Yr=class{constructor(t=new Es,e=new Es,i=new Es,s=new Es,r=new Es,o=new Es){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=os,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],u=r[7],f=r[8],y=r[9],m=r[10],x=r[11],v=r[12],E=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,u-h,x-f,T-v).normalize(),s[1].setComponents(c+o,u+h,x+f,T+v).normalize(),s[2].setComponents(c+a,u+d,x+y,T+E).normalize(),s[3].setComponents(c-a,u-d,x-y,T-E).normalize(),i)s[4].setComponents(l,p,m,M).normalize(),s[5].setComponents(c-l,u-p,x-m,T-M).normalize();else if(s[4].setComponents(c-l,u-p,x-m,T-M).normalize(),e===os)s[5].setComponents(c+l,u+p,x+m,T+M).normalize();else if(e===Na)s[5].setComponents(l,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Eo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Eo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Eo)}intersectsSprite(t){Eo.center.set(0,0,0);let e=fS.distanceTo(t.center);return Eo.radius=.7071067811865476+e,Eo.applyMatrix4(t.matrixWorld),this.intersectsSphere(Eo)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Su.x=s.normal.x>0?t.max.x:t.min.x,Su.y=s.normal.y>0?t.max.y:t.min.y,Su.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Su)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xx=new Ze,Yu=class n{constructor(){this.coordinateSystem=os,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xx.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Yr),i[s].setFromProjectionMatrix(Xx,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Zr=class extends cs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Zu=new X,Ju=new X,qx=new Ze,Xl=new Ga,wu=new qs,rm=new X,Yx=new X,Ku=class extends nn{constructor(t=new _e,e=new Zr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Zu.fromBufferAttribute(e,s-1),Ju.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Zu.distanceTo(Ju);t.setAttribute("lineDistance",new Wt(i,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wu.copy(i.boundingSphere),wu.applyMatrix4(s),wu.radius+=r,t.ray.intersectsSphere(wu)===!1)return;qx.copy(s).invert(),Xl.copy(t.ray).applyMatrix4(qx);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let y=u,m=f-1;y<m;y+=c){let x=h.getX(y),v=h.getX(y+1),E=Eu(this,t,Xl,l,x,v,y);E&&e.push(E)}if(this.isLineLoop){let y=h.getX(f-1),m=h.getX(u),x=Eu(this,t,Xl,l,y,m,f-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let y=u,m=f-1;y<m;y+=c){let x=Eu(this,t,Xl,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=Eu(this,t,Xl,l,f-1,u,f-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Eu(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Zu.fromBufferAttribute(a,s),Ju.fromBufferAttribute(a,r),e.distanceSqToSegment(Zu,Ju,rm,Yx)>i)return;rm.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(rm);if(!(c<t.near||c>t.far))return{distance:c,point:Yx.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Zx=new X,Jx=new X,Co=class extends Ku{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Zx.fromBufferAttribute(e,s),Jx.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Zx.distanceTo(Jx);t.setAttribute("lineDistance",new Wt(i,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fr=class extends cs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kx=new Ze,pm=new Ga,Tu=new qs,Au=new X,Jr=class extends nn{constructor(t=new _e,e=new fr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tu.copy(i.boundingSphere),Tu.applyMatrix4(s),Tu.radius+=r,t.ray.intersectsSphere(Tu)===!1)return;Kx.copy(s).invert(),pm.copy(t.ray).applyMatrix4(Kx);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let f=p,y=u;f<y;f++){let m=c.getX(f);Au.fromBufferAttribute(d,m),jx(Au,m,l,s,t,e,this)}}else{let p=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let f=p,y=u;f<y;f++)Au.fromBufferAttribute(d,f),jx(Au,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jx(n,t,e,i,s,r,o){let a=pm.distanceSqToPoint(n);if(a<e){let l=new X;pm.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ac=class extends Di{constructor(t=[],e=gr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hs=class extends Di{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var dr=class extends Di{constructor(t,e,i=Ts,s,r,o,a=En,l=En,c,h=Ws,d=1){if(h!==Ws&&h!==Zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ua(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lc=class extends dr{constructor(t,e=Ts,i=gr,s,r,o=En,a=En,l,c=Ws){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},cc=class extends Di{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},In=class n extends _e{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],p=0,u=0;f("z","y","x",-1,-1,i,e,t,o,r,0),f("z","y","x",1,-1,i,e,-t,o,r,1),f("x","z","y",1,1,t,i,e,s,o,2),f("x","z","y",1,-1,t,i,-e,s,o,3),f("x","y","z",1,-1,t,e,i,s,r,4),f("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(d,2));function f(y,m,x,v,E,M,T,_,g,w,C){let A=M/g,D=T/w,U=M/2,k=T/2,W=_/2,q=g+1,ot=w+1,Z=0,pt=0,P=new X;for(let F=0;F<ot;F++){let st=F*D-k;for(let R=0;R<q;R++){let j=R*A-U;P[y]=j*v,P[m]=st*E,P[x]=W,c.push(P.x,P.y,P.z),P[y]=0,P[m]=0,P[x]=_>0?1:-1,h.push(P.x,P.y,P.z),d.push(R/g),d.push(1-F/w),Z+=1}}for(let F=0;F<w;F++)for(let st=0;st<g;st++){let R=p+st+q*F,j=p+st+q*(F+1),$=p+(st+1)+q*(F+1),K=p+(st+1)+q*F;l.push(R,j,K),l.push(j,$,K),pt+=6}a.addGroup(u,pt,C),u+=pt,p+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Kr=class n extends _e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new X,h=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},di=class n extends _e{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],p=[],u=[],f=0,y=[],m=i/2,x=0;v(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(p,3)),this.setAttribute("uv",new Wt(u,2));function v(){let M=new X,T=new X,_=0,g=(e-t)/i;for(let w=0;w<=r;w++){let C=[],A=w/r,D=A*(e-t)+t;for(let U=0;U<=s;U++){let k=U/s,W=k*l+a,q=Math.sin(W),ot=Math.cos(W);T.x=D*q,T.y=-A*i+m,T.z=D*ot,d.push(T.x,T.y,T.z),M.set(q,g,ot).normalize(),p.push(M.x,M.y,M.z),u.push(k,1-A),C.push(f++)}y.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let A=y[C][w],D=y[C+1][w],U=y[C+1][w+1],k=y[C][w+1];(t>0||C!==0)&&(h.push(A,D,k),_+=3),(e>0||C!==r-1)&&(h.push(D,U,k),_+=3)}c.addGroup(x,_,0),x+=_}function E(M){let T=f,_=new St,g=new X,w=0,C=M===!0?t:e,A=M===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*A,0),p.push(0,A,0),u.push(.5,.5),f++;let D=f;for(let U=0;U<=s;U++){let W=U/s*l+a,q=Math.cos(W),ot=Math.sin(W);g.x=C*ot,g.y=m*A,g.z=C*q,d.push(g.x,g.y,g.z),p.push(0,A,0),_.x=q*.5+.5,_.y=ot*.5*A+.5,u.push(_.x,_.y),f++}for(let U=0;U<s;U++){let k=T+U,W=D+U;M===!0?h.push(W,W+1,k):h.push(W+1,W,k),w+=3}c.addGroup(x,w,M===!0?1:2),x+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jr=class n extends di{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hc=class n extends _e{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new X,M=new X,T=new X;for(let _=0;_<e.length;_+=3)u(e[_+0],E),u(e[_+1],M),u(e[_+2],T),l(E,M,T,v)}function l(v,E,M,T){let _=T+1,g=[];for(let w=0;w<=_;w++){g[w]=[];let C=v.clone().lerp(M,w/_),A=E.clone().lerp(M,w/_),D=_-w;for(let U=0;U<=D;U++)U===0&&w===_?g[w][U]=C:g[w][U]=C.clone().lerp(A,U/D)}for(let w=0;w<_;w++)for(let C=0;C<2*(_-w)-1;C++){let A=Math.floor(C/2);C%2===0?(p(g[w][A+1]),p(g[w+1][A]),p(g[w][A])):(p(g[w][A+1]),p(g[w+1][A+1]),p(g[w+1][A]))}}function c(v){let E=new X;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(v),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let v=new X;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let M=m(v)/2/Math.PI+.5,T=x(v)/Math.PI+.5;o.push(M,1-T)}f(),d()}function d(){for(let v=0;v<o.length;v+=6){let E=o[v+0],M=o[v+2],T=o[v+4],_=Math.max(E,M,T),g=Math.min(E,M,T);_>.9&&g<.1&&(E<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function u(v,E){let M=v*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function f(){let v=new X,E=new X,M=new X,T=new X,_=new St,g=new St,w=new St;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),_.set(o[A+0],o[A+1]),g.set(o[A+2],o[A+3]),w.set(o[A+4],o[A+5]),T.copy(v).add(E).add(M).divideScalar(3);let D=m(T);y(_,A+0,v,D),y(g,A+2,E,D),y(w,A+4,M,D)}}function y(v,E,M,T){T<0&&v.x===1&&(o[E]=v.x-1),M.x===0&&M.z===0&&(o[E]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},oi=class n extends hc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,u=(o-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new X,s=[],r=[],o=[],a=new X,l=new Ze;for(let u=0;u<=t;u++){let f=u/t;s[u]=this.getTangentAt(f,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Ae(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,f))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ae(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],u*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Va=class extends Ki{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*d+this.aX,c=p*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ju=class extends Va{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wm(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;p*=h,u*=h,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Qx=new X,t1=new X,om=new Wm,am=new Wm,lm=new Wm,Wa=class extends Ki{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new X){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(t1.subVectors(s[0],s[1]).add(s[0]),c=t1);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qx.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qx),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);y<1e-4&&(y=1),f<1e-4&&(f=y),m<1e-4&&(m=y),om.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,f,y,m),am.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,f,y,m),lm.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,f,y,m)}else this.curveType==="catmullrom"&&(om.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),am.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),lm.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return i.set(om.calc(l),am.calc(l),lm.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function e1(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function dS(n,t){let e=1-n;return e*e*t}function pS(n,t){return 2*(1-n)*n*t}function mS(n,t){return n*n*t}function Jl(n,t,e,i){return dS(n,t)+pS(n,e)+mS(n,i)}function gS(n,t){let e=1-n;return e*e*e*t}function xS(n,t){let e=1-n;return 3*e*e*n*t}function yS(n,t){return 3*(1-n)*n*n*t}function vS(n,t){return n*n*n*t}function Kl(n,t,e,i,s){return gS(n,t)+xS(n,e)+yS(n,i)+vS(n,s)}var uc=class extends Ki{constructor(t=new St,e=new St,i=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Kl(t,s.x,r.x,o.x,a.x),Kl(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qu=class extends Ki{constructor(t=new X,e=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Kl(t,s.x,r.x,o.x,a.x),Kl(t,s.y,r.y,o.y,a.y),Kl(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fc=class extends Ki{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tf=class extends Ki{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dc=class extends Ki{constructor(t=new St,e=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Jl(t,s.x,r.x,o.x),Jl(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ef=class extends Ki{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Jl(t,s.x,r.x,o.x),Jl(t,s.y,r.y,o.y),Jl(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pc=class extends Ki{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(e1(a,l.x,c.x,h.x,d.x),e1(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},mm=Object.freeze({__proto__:null,ArcCurve:ju,CatmullRomCurve3:Wa,CubicBezierCurve:uc,CubicBezierCurve3:Qu,EllipseCurve:Va,LineCurve:fc,LineCurve3:tf,QuadraticBezierCurve:dc,QuadraticBezierCurve3:ef,SplineCurve:pc}),nf=class extends Ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mm[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new mm[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},mc=class extends nf{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new fc(this.currentPoint.clone(),new St(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new dc(this.currentPoint.clone(),new St(t,e),new St(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new uc(this.currentPoint.clone(),new St(t,e),new St(i,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new pc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Va(t,e,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wi=class extends mc{constructor(t){super(t),this.uuid=yr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new mc().fromJSON(s))}return this}};function _S(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=J1(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=ES(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,d=l;for(let p=e;p<s;p+=e){let u=n[p],f=n[p+1];u<a&&(a=u),f<l&&(l=f),u>h&&(h=u),f>d&&(d=f)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return gc(r,o,e,a,l,c,0),o}function J1(n,t,e,i,s){let r;if(s===US(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=n1(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=n1(o/i|0,n[o],n[o+1],r);return r&&$a(r,r.next)&&(yc(r),r=r.next),r}function Io(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&($a(e,e.next)||wn(e.prev,e,e.next)===0)){if(yc(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function gc(n,t,e,i,s,r,o){if(!n)return;!o&&r&&IS(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?bS(n,i,s,r):MS(n)){t.push(l.i,n.i,c.i),yc(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=SS(Io(n),t),gc(n,t,e,i,s,r,2)):o===2&&wS(n,t,e,i,s,r):gc(Io(n),t,e,i,s,r,1);break}}}function MS(n){let t=n.prev,e=n,i=n.next;if(wn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),p=Math.max(s,r,o),u=Math.max(a,l,c),f=i.next;for(;f!==t;){if(f.x>=h&&f.x<=p&&f.y>=d&&f.y<=u&&ql(s,a,r,l,o,c,f.x,f.y)&&wn(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function bS(n,t,e,i){let s=n.prev,r=n,o=n.next;if(wn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,p=o.y,u=Math.min(a,l,c),f=Math.min(h,d,p),y=Math.max(a,l,c),m=Math.max(h,d,p),x=gm(u,f,t,e,i),v=gm(y,m,t,e,i),E=n.prevZ,M=n.nextZ;for(;E&&E.z>=x&&M&&M.z<=v;){if(E.x>=u&&E.x<=y&&E.y>=f&&E.y<=m&&E!==s&&E!==o&&ql(a,h,l,d,c,p,E.x,E.y)&&wn(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=u&&M.x<=y&&M.y>=f&&M.y<=m&&M!==s&&M!==o&&ql(a,h,l,d,c,p,M.x,M.y)&&wn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=x;){if(E.x>=u&&E.x<=y&&E.y>=f&&E.y<=m&&E!==s&&E!==o&&ql(a,h,l,d,c,p,E.x,E.y)&&wn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=v;){if(M.x>=u&&M.x<=y&&M.y>=f&&M.y<=m&&M!==s&&M!==o&&ql(a,h,l,d,c,p,M.x,M.y)&&wn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function SS(n,t){let e=n;do{let i=e.prev,s=e.next.next;!$a(i,s)&&j1(i,e,e.next,s)&&xc(i,s)&&xc(s,i)&&(t.push(i.i,e.i,s.i),yc(e),yc(e.next),e=n=s),e=e.next}while(e!==n);return Io(e)}function wS(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&DS(o,a)){let l=Q1(o,a);o=Io(o,o.next),l=Io(l,l.next),gc(o,t,e,i,s,r,0),gc(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ES(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=J1(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(LS(c))}s.sort(TS);for(let r=0;r<s.length;r++)e=AS(s[r],e);return e}function TS(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function AS(n,t){let e=RS(n,t);if(!e)return t;let i=Q1(e,n);return Io(i,i.next),Io(e,e.next)}function RS(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if($a(n,e))return e;do{if($a(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&K1(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);xc(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&CS(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function CS(n,t){return wn(n.prev,n,t.prev)<0&&wn(t.next,n,n.next)<0}function IS(n,t,e,i){let s=n;do s.z===0&&(s.z=gm(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,PS(s)}function PS(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function gm(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function LS(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function K1(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ql(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&K1(n,t,e,i,s,r,o,a)}function DS(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!NS(n,t)&&(xc(n,t)&&xc(t,n)&&FS(n,t)&&(wn(n.prev,n,t.prev)||wn(n,t.prev,t))||$a(n,t)&&wn(n.prev,n,n.next)>0&&wn(t.prev,t,t.next)>0)}function wn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function $a(n,t){return n.x===t.x&&n.y===t.y}function j1(n,t,e,i){let s=Cu(wn(n,t,e)),r=Cu(wn(n,t,i)),o=Cu(wn(e,i,n)),a=Cu(wn(e,i,t));return!!(s!==r&&o!==a||s===0&&Ru(n,e,t)||r===0&&Ru(n,i,t)||o===0&&Ru(e,n,i)||a===0&&Ru(e,t,i))}function Ru(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Cu(n){return n>0?1:n<0?-1:0}function NS(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&j1(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function xc(n,t){return wn(n.prev,n,n.next)<0?wn(n,t,n.next)>=0&&wn(n,n.prev,t)>=0:wn(n,t,n.prev)<0||wn(n,n.next,t)<0}function FS(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Q1(n,t){let e=xm(n.i,n.x,n.y),i=xm(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function n1(n,t,e,i){let s=xm(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function yc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function xm(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function US(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ym=class{static triangulate(t,e,i=2){return _S(t,e,i)}},Vs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];i1(t),s1(i,t);let o=t.length;e.forEach(i1);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,s1(i,e[l]);let a=ym.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function i1(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function s1(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var pr=class n extends _e{constructor(t=new Wi([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Wt(s,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:OS,E,M=!1,T,_,g,w;if(x){E=x.getSpacedPoints(h),M=!0,p=!1;let Mt=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,Mt),_=new X,g=new X,w=new X}p||(m=0,u=0,f=0,y=0);let C=a.extractPoints(c),A=C.shape,D=C.holes;!Vs.isClockWise(A)&&(A=A.reverse());for(let Mt=0,Lt=D.length;Mt<Lt;Mt++){let Dt=D[Mt];Vs.isClockWise(Dt)&&(D[Mt]=Dt.reverse())}function k(Mt){let Dt=10000000000000001e-36,Ht=Mt[0];for(let Ot=1;Ot<=Mt.length;Ot++){let Jt=Ot%Mt.length,Gt=Mt[Jt],Qt=Gt.x-Ht.x,Ee=Gt.y-Ht.y,Te=Qt*Qt+Ee*Ee,tt=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Ht.x),Math.abs(Ht.y)),dn=Dt*tt*tt;if(Te<=dn){Mt.splice(Jt,1),Ot--;continue}Ht=Gt}}k(A),D.forEach(k);let W=D.length,q=A;for(let Mt=0;Mt<W;Mt++){let Lt=D[Mt];A=A.concat(Lt)}function ot(Mt,Lt,Dt){return Lt||ue("ExtrudeGeometry: vec does not exist"),Mt.clone().addScaledVector(Lt,Dt)}let Z=A.length;function pt(Mt,Lt,Dt){let Ht,Ot,Jt,Gt=Mt.x-Lt.x,Qt=Mt.y-Lt.y,Ee=Dt.x-Mt.x,Te=Dt.y-Mt.y,tt=Gt*Gt+Qt*Qt,dn=Gt*Te-Qt*Ee;if(Math.abs(dn)>Number.EPSILON){let ye=Math.sqrt(tt),Ke=Math.sqrt(Ee*Ee+Te*Te),Ft=Lt.x-Qt/ye,je=Lt.y+Gt/ye,Zt=Dt.x-Te/Ke,le=Dt.y+Ee/Ke,B=((Zt-Ft)*Te-(le-je)*Ee)/(Gt*Te-Qt*Ee);Ht=Ft+Gt*B-Mt.x,Ot=je+Qt*B-Mt.y;let b=Ht*Ht+Ot*Ot;if(b<=2)return new St(Ht,Ot);Jt=Math.sqrt(b/2)}else{let ye=!1;Gt>Number.EPSILON?Ee>Number.EPSILON&&(ye=!0):Gt<-Number.EPSILON?Ee<-Number.EPSILON&&(ye=!0):Math.sign(Qt)===Math.sign(Te)&&(ye=!0),ye?(Ht=-Qt,Ot=Gt,Jt=Math.sqrt(tt)):(Ht=Gt,Ot=Qt,Jt=Math.sqrt(tt/2))}return new St(Ht/Jt,Ot/Jt)}let P=[];for(let Mt=0,Lt=q.length,Dt=Lt-1,Ht=Mt+1;Mt<Lt;Mt++,Dt++,Ht++)Dt===Lt&&(Dt=0),Ht===Lt&&(Ht=0),P[Mt]=pt(q[Mt],q[Dt],q[Ht]);let F=[],st,R=P.concat();for(let Mt=0,Lt=W;Mt<Lt;Mt++){let Dt=D[Mt];st=[];for(let Ht=0,Ot=Dt.length,Jt=Ot-1,Gt=Ht+1;Ht<Ot;Ht++,Jt++,Gt++)Jt===Ot&&(Jt=0),Gt===Ot&&(Gt=0),st[Ht]=pt(Dt[Ht],Dt[Jt],Dt[Gt]);F.push(st),R=R.concat(st)}let j;if(m===0)j=Vs.triangulateShape(q,D);else{let Mt=[],Lt=[];for(let Dt=0;Dt<m;Dt++){let Ht=Dt/m,Ot=u*Math.cos(Ht*Math.PI/2),Jt=f*Math.sin(Ht*Math.PI/2)+y;for(let Gt=0,Qt=q.length;Gt<Qt;Gt++){let Ee=ot(q[Gt],P[Gt],Jt);Et(Ee.x,Ee.y,-Ot),Ht===0&&Mt.push(Ee)}for(let Gt=0,Qt=W;Gt<Qt;Gt++){let Ee=D[Gt];st=F[Gt];let Te=[];for(let tt=0,dn=Ee.length;tt<dn;tt++){let ye=ot(Ee[tt],st[tt],Jt);Et(ye.x,ye.y,-Ot),Ht===0&&Te.push(ye)}Ht===0&&Lt.push(Te)}}j=Vs.triangulateShape(Mt,Lt)}let $=j.length,K=f+y;for(let Mt=0;Mt<Z;Mt++){let Lt=p?ot(A[Mt],R[Mt],K):A[Mt];M?(g.copy(T.normals[0]).multiplyScalar(Lt.x),_.copy(T.binormals[0]).multiplyScalar(Lt.y),w.copy(E[0]).add(g).add(_),Et(w.x,w.y,w.z)):Et(Lt.x,Lt.y,0)}for(let Mt=1;Mt<=h;Mt++)for(let Lt=0;Lt<Z;Lt++){let Dt=p?ot(A[Lt],R[Lt],K):A[Lt];M?(g.copy(T.normals[Mt]).multiplyScalar(Dt.x),_.copy(T.binormals[Mt]).multiplyScalar(Dt.y),w.copy(E[Mt]).add(g).add(_),Et(w.x,w.y,w.z)):Et(Dt.x,Dt.y,d/h*Mt)}for(let Mt=m-1;Mt>=0;Mt--){let Lt=Mt/m,Dt=u*Math.cos(Lt*Math.PI/2),Ht=f*Math.sin(Lt*Math.PI/2)+y;for(let Ot=0,Jt=q.length;Ot<Jt;Ot++){let Gt=ot(q[Ot],P[Ot],Ht);Et(Gt.x,Gt.y,d+Dt)}for(let Ot=0,Jt=D.length;Ot<Jt;Ot++){let Gt=D[Ot];st=F[Ot];for(let Qt=0,Ee=Gt.length;Qt<Ee;Qt++){let Te=ot(Gt[Qt],st[Qt],Ht);M?Et(Te.x,Te.y+E[h-1].y,E[h-1].x+Dt):Et(Te.x,Te.y,d+Dt)}}}_t(),at();function _t(){let Mt=s.length/3;if(p){let Lt=0,Dt=Z*Lt;for(let Ht=0;Ht<$;Ht++){let Ot=j[Ht];It(Ot[2]+Dt,Ot[1]+Dt,Ot[0]+Dt)}Lt=h+m*2,Dt=Z*Lt;for(let Ht=0;Ht<$;Ht++){let Ot=j[Ht];It(Ot[0]+Dt,Ot[1]+Dt,Ot[2]+Dt)}}else{for(let Lt=0;Lt<$;Lt++){let Dt=j[Lt];It(Dt[2],Dt[1],Dt[0])}for(let Lt=0;Lt<$;Lt++){let Dt=j[Lt];It(Dt[0]+Z*h,Dt[1]+Z*h,Dt[2]+Z*h)}}i.addGroup(Mt,s.length/3-Mt,0)}function at(){let Mt=s.length/3,Lt=0;ct(q,Lt),Lt+=q.length;for(let Dt=0,Ht=D.length;Dt<Ht;Dt++){let Ot=D[Dt];ct(Ot,Lt),Lt+=Ot.length}i.addGroup(Mt,s.length/3-Mt,1)}function ct(Mt,Lt){let Dt=Mt.length;for(;--Dt>=0;){let Ht=Dt,Ot=Dt-1;Ot<0&&(Ot=Mt.length-1);for(let Jt=0,Gt=h+m*2;Jt<Gt;Jt++){let Qt=Z*Jt,Ee=Z*(Jt+1),Te=Lt+Ht+Qt,tt=Lt+Ot+Qt,dn=Lt+Ot+Ee,ye=Lt+Ht+Ee;Rt(Te,tt,dn,ye)}}}function Et(Mt,Lt,Dt){l.push(Mt),l.push(Lt),l.push(Dt)}function It(Mt,Lt,Dt){kt(Mt),kt(Lt),kt(Dt);let Ht=s.length/3,Ot=v.generateTopUV(i,s,Ht-3,Ht-2,Ht-1);re(Ot[0]),re(Ot[1]),re(Ot[2])}function Rt(Mt,Lt,Dt,Ht){kt(Mt),kt(Lt),kt(Ht),kt(Lt),kt(Dt),kt(Ht);let Ot=s.length/3,Jt=v.generateSideWallUV(i,s,Ot-6,Ot-3,Ot-2,Ot-1);re(Jt[0]),re(Jt[1]),re(Jt[3]),re(Jt[1]),re(Jt[2]),re(Jt[3])}function kt(Mt){s.push(l[Mt*3+0]),s.push(l[Mt*3+1]),s.push(l[Mt*3+2])}function re(Mt){r.push(Mt.x),r.push(Mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return kS(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new mm[s.type]().fromJSON(s)),new n(i,t.options)}},OS={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new St(r,o),new St(a,l),new St(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],p=t[s*3],u=t[s*3+1],f=t[s*3+2],y=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new St(o,1-l),new St(c,1-d),new St(p,1-f),new St(y,1-x)]:[new St(a,1-l),new St(h,1-d),new St(u,1-f),new St(m,1-x)]}};function kS(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var us=class n extends hc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},vc=class n extends _e{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new X,p=new St,u=new X,f=new X,y=new X,m=0,x=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,u.x=x*1,u.y=-m,u.z=x*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,u.x=x*1,u.y=-m,u.z=x*0,f.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(f)}for(let v=0;v<=e;v++){let E=i+v*h*s,M=Math.sin(E),T=Math.cos(E);for(let _=0;_<=t.length-1;_++){d.x=t[_].x*M,d.y=t[_].y,d.z=t[_].x*T,o.push(d.x,d.y,d.z),p.x=v/e,p.y=_/(t.length-1),a.push(p.x,p.y);let g=l[3*_+0]*M,w=l[3*_+1],C=l[3*_+0]*T;c.push(g,w,C)}}for(let v=0;v<e;v++)for(let E=0;E<t.length-1;E++){let M=E+v*t.length,T=M,_=M+t.length,g=M+t.length+1,w=M+1;r.push(T,_,w),r.push(g,w,_)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Kn=class n extends _e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,p=e/l,u=[],f=[],y=[],m=[];for(let x=0;x<h;x++){let v=x*p-o;for(let E=0;E<c;E++){let M=E*d-r;f.push(M,-v,0),y.push(0,0,1),m.push(E/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let E=v+c*x,M=v+c*(x+1),T=v+1+c*(x+1),_=v+1+c*x;u.push(E,M,_),u.push(M,T,_)}this.setIndex(u),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(y,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},_c=class n extends _e{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,p=(e-t)/s,u=new X,f=new St;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let x=r+m/i*o;u.x=d*Math.cos(x),u.y=d*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),f.x=(u.x/e+1)/2,f.y=(u.y/e+1)/2,h.push(f.x,f.y)}d+=p}for(let y=0;y<s;y++){let m=y*(i+1);for(let x=0;x<i;x++){let v=x+m,E=v,M=v+i+1,T=v+i+2,_=v+1;a.push(E,M,_),a.push(M,T,_)}}this.setIndex(a),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Po=class n extends _e{constructor(t=new Wi([new St(0,.5),new St(-.5,-.5),new St(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2));function c(h){let d=s.length/3,p=h.extractPoints(e),u=p.shape,f=p.holes;Vs.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,x=f.length;m<x;m++){let v=f[m];Vs.isClockWise(v)===!0&&(f[m]=v.reverse())}let y=Vs.triangulateShape(u,f);for(let m=0,x=f.length;m<x;m++){let v=f[m];u=u.concat(v)}for(let m=0,x=u.length;m<x;m++){let v=u[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,x=y.length;m<x;m++){let v=y[m],E=v[0]+d,M=v[1]+d,T=v[2]+d;i.push(E,M,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return BS(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function BS(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Pn=class n extends _e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new X,p=new X,u=[],f=[],y=[],m=[];for(let x=0;x<=i;x++){let v=[],E=x/i,M=o+E*a,T=t*Math.cos(M),_=Math.sqrt(t*t-T*T),g=0;x===0&&o===0?g=.5/e:x===i&&l===Math.PI&&(g=-.5/e);for(let w=0;w<=e;w++){let C=w/e,A=s+C*r;d.x=-_*Math.cos(A),d.y=T,d.z=_*Math.sin(A),f.push(d.x,d.y,d.z),p.copy(d).normalize(),y.push(p.x,p.y,p.z),m.push(C+g,1-E),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<e;v++){let E=h[x][v+1],M=h[x][v],T=h[x+1][v],_=h[x+1][v+1];(x!==0||o>0)&&u.push(E,M,_),(x!==i-1||l<Math.PI)&&u.push(M,T,_)}this.setIndex(u),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(y,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var jn=class n extends _e{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],p=new X,u=new X,f=new X;for(let y=0;y<=i;y++){let m=o+y/i*a;for(let x=0;x<=s;x++){let v=x/s*r;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),p.x=t*Math.cos(v),p.y=t*Math.sin(v),f.subVectors(u,p).normalize(),h.push(f.x,f.y,f.z),d.push(x/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let x=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,E=(s+1)*(y-1)+m,M=(s+1)*y+m;l.push(x,v,M),l.push(v,E,M)}this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Bo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(r1(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(r1(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ei(n){let t={};for(let e=0;e<n.length;e++){let i=Bo(n[e]);for(let s in i)t[s]=i[s]}return t}function r1(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zS(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $m(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var vr={clone:Bo,merge:Ei},HS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,GS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=HS,this.fragmentShader=GS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bo(t.uniforms),this.uniformsGroups=zS(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new St().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new hn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ve().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ze().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xa=class extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$i=class extends cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Mc=class extends $i{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return as('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){as('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var pi=class extends cs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.combine=xf,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sf=class extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rf=class extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ca(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Iu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Qr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},of=class extends Qr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:um,endingEnd:um}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fm:r=t,a=2*e-i;break;case dm:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fm:o=t,l=2*i-e;break;case dm:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,f=(i-e)/(s-e),y=f*f,m=y*f,x=-p*m+2*p*y-p*f,v=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*f+1,E=(-1-u)*m+(1.5+u)*y+.5*f,M=u*m-u*y;for(let T=0;T!==a;++T)r[T]=x*o[h+T]+v*o[c+T]+E*o[l+T]+M*o[d+T];return r}},af=class extends Qr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*h;return r}},lf=class extends Qr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cf=class extends Qr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let f=(i-e)/(s-e),y=1-f;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*f;return r}let p=a*2,u=t-1;for(let f=0;f!==a;++f){let y=o[c+f],m=o[l+f],x=u*p+f*2,v=d[x],E=d[x+1],M=t*p+f*2,T=h[M],_=h[M+1],g=WS(i,e,v,T,s);r[f]=ty(g,y,E,_,m)}return r}};function ty(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function VS(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function WS(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=ty(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=VS(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ji=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ca(e,this.TimeBufferType),this.values=Ca(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ca(t.times,Array),values:Ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Iu(t.settings)&&(i.settings={inTangents:Ca(t.settings.inTangents,Array),outTangents:Ca(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new af(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new of(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cf(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jl:e=this.InterpolantFactoryMethodDiscrete;break;case Wu:e=this.InterpolantFactoryMethodLinear;break;case Nu:e=this.InterpolantFactoryMethodSmooth;break;case hm:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ce("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jl;case this.InterpolantFactoryMethodLinear:return Wu;case this.InterpolantFactoryMethodSmooth:return Nu;case this.InterpolantFactoryMethodBezier:return hm}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Iu(this.settings)&&(o1(this.settings.inTangents,t),o1(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Iu(this.settings)&&(a1(this.settings.inTangents,t),a1(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ue("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Pb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Nu,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,p=d-i,u=d+i;for(let f=0;f!==i;++f){let y=e[d+f];if(y!==e[p+f]||y!==e[u+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,p=o*i;for(let u=0;u!==i;++u)e[p+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Iu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function o1(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function a1(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ji.prototype.ValueTypeName="";ji.prototype.TimeBufferType=Float32Array;ji.prototype.ValueBufferType=Float32Array;ji.prototype.DefaultInterpolation=Wu;var to=class extends ji{constructor(t,e,i){super(t,e,i)}};to.prototype.ValueTypeName="bool";to.prototype.ValueBufferType=Array;to.prototype.DefaultInterpolation=jl;to.prototype.InterpolantFactoryMethodLinear=void 0;to.prototype.InterpolantFactoryMethodSmooth=void 0;var hf=class extends ji{constructor(t,e,i,s){super(t,e,i,s)}};hf.prototype.ValueTypeName="color";var uf=class extends ji{constructor(t,e,i,s){super(t,e,i,s)}};uf.prototype.ValueTypeName="number";var ff=class extends Qr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Gi.slerpFlat(r,0,o,c-a,o,c,l);return r}},bc=class extends ji{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ff(this.times,this.values,this.getValueSize(),t)}};bc.prototype.ValueTypeName="quaternion";bc.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends ji{constructor(t,e,i){super(t,e,i)}};eo.prototype.ValueTypeName="string";eo.prototype.ValueBufferType=Array;eo.prototype.DefaultInterpolation=jl;eo.prototype.InterpolantFactoryMethodLinear=void 0;eo.prototype.InterpolantFactoryMethodSmooth=void 0;var df=class extends ji{constructor(t,e,i,s){super(t,e,i,s)}};df.prototype.ValueTypeName="vector";var pf=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let u=c[d],f=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ey=new pf,mf=class{constructor(t){this.manager=t!==void 0?t:ey,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};mf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lo=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Sc=class extends Lo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},cm=new Ze,l1=new X,c1=new X,wc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=Xi,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;l1.setFromMatrixPosition(t.matrixWorld),e.position.copy(l1),c1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(c1),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){cm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(cm,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Na||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(cm)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pu=new X,Lu=new Gi,Hs=new X,Ec=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=os,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pu,Lu,Hs),Hs.x===1&&Hs.y===1&&Hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pu,Lu,Hs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Pu,Lu,Hs),Hs.x===1&&Hs.y===1&&Hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pu,Lu,Hs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$r=new X,h1=new St,u1=new St,Si=class extends Ec{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(Yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($r.x,$r.y).multiplyScalar(-t/$r.z),$r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($r.x,$r.y).multiplyScalar(-t/$r.z)}getViewSize(t,e){return this.getViewBounds(t,h1,u1),e.subVectors(u1,h1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vm=class extends wc{constructor(){super(new Si(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=To*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Tc=class extends Lo{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Do=class extends Ec{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_m=class extends wc{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ac=class extends Lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new _m}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Rc=class extends Lo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ia=-90,Pa=1,qa=class extends nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Si(Ia,Pa,t,e);s.layers=this.layers,this.add(s);let r=new Si(Ia,Pa,t,e);r.layers=this.layers,this.add(r);let o=new Si(Ia,Pa,t,e);o.layers=this.layers,this.add(o);let a=new Si(Ia,Pa,t,e);a.layers=this.layers,this.add(a);let l=new Si(Ia,Pa,t,e);l.layers=this.layers,this.add(l);let c=new Si(Ia,Pa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===os)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,p,u),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},gf=class extends Si{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Cc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=$S.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function $S(){this._document.hidden===!1&&this.reset()}var Xm="\\[\\]\\.:\\/",XS=new RegExp("["+Xm+"]","g"),qm="[^"+Xm+"]",qS="[^"+Xm.replace("\\.","")+"]",YS=/((?:WC+[\/:])*)/.source.replace("WC",qm),ZS=/(WCOD+)?/.source.replace("WCOD",qS),JS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qm),KS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qm),jS=new RegExp("^"+YS+ZS+JS+KS+"$"),QS=["material","materials","bones","map"],Du=["__proto__","constructor","prototype"],Mm=class{constructor(t,e,i){let s=i||_n.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_n=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(XS,"")}static parseTrackName(t){let e=jS.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);QS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(Du.includes(i)||Du.includes(e.objectIndex)||Du.includes(s)||Du.includes(r)){ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=Mm;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EC=new Float32Array(1);var bm=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Ym(n,t,e,i){let s=tw(i);switch(e){case Nm:return n*t;case bf:return n*t/s.components*s.byteLength;case Sf:return n*t/s.components*s.byteLength;case ro:return n*t*2/s.components*s.byteLength;case wf:return n*t*2/s.components*s.byteLength;case Fm:return n*t*3/s.components*s.byteLength;case As:return n*t*4/s.components*s.byteLength;case Ef:return n*t*4/s.components*s.byteLength;case kc:case Bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zc:case Hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Af:case Cf:return Math.max(n,16)*Math.max(t,8)/4;case Tf:case Rf:return Math.max(n,8)*Math.max(t,8)/2;case If:case Pf:case Df:case Nf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lf:case Gc:case Ff:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Of:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case kf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Bf:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case zf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Hf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Gf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vf:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Wf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case $f:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Xf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case qf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Yf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Zf:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Jf:case Kf:case jf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Qf:case td:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Vc:case ed:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tw(n){switch(n){case Xi:case Im:return{byteLength:1,components:1};case Za:case Pm:case Fn:return{byteLength:2,components:1};case _f:case Mf:return{byteLength:2,components:4};case Ts:case vf:case Fi:return{byteLength:4,components:1};case Lm:case Dm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sy(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function rw(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,p=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,d),l.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let d=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,d);else{p.sort(s);let u=0;for(let f=1;f<p.length;f++){let y=p[u],m=p[f];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++u,p[u]=m)}p.length=u+1;for(let f=0,y=p.length;f<y;f++){let m=p[f];n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var ow=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aw=`#ifdef USE_ALPHAHASH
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
#endif`,lw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fw=`#ifdef USE_AOMAP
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
#endif`,dw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pw=`#ifdef USE_BATCHING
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
#endif`,mw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vw=`#ifdef USE_IRIDESCENCE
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
#endif`,_w=`#ifdef USE_BUMPMAP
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
#endif`,Mw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ww=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ew=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Aw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cw=`#define PI 3.141592653589793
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
} // validated`,Iw=`vec3 transformedNormal = objectNormal;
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
#endif`,Pw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ow=`#ifdef USE_ENVMAP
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
#endif`,kw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bw=`#ifdef USE_ENVMAP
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
#endif`,zw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hw=`#ifdef USE_ENVMAP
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
#endif`,Gw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ww=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$w=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xw=`#ifdef USE_GRADIENTMAP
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
}`,qw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kw=`#ifdef USE_ANISOTROPY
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
#endif`,jw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nE=`PhysicalMaterial material;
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
#endif`,iE=`uniform sampler2D dfgLUT;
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
}`,sE=`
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
#endif`,rE=`#if defined( RE_IndirectDiffuse )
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
#endif`,oE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,aE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mE=`#if defined( USE_POINTS_UV )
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
#endif`,gE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vE=`#if defined( USE_MORPHCOLORS )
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
#endif`,_E=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ME=`#ifdef USE_MORPHTARGETS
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
#endif`,bE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,SE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,EE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,RE=`#ifdef USE_NORMALMAP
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
#endif`,CE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,PE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,DE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,NE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,FE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,UE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,OE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,BE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,HE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,GE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,VE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,WE=`float getShadowMask() {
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
}`,$E=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,XE=`#ifdef USE_SKINNING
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
#endif`,qE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,YE=`#ifdef USE_SKINNING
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
#endif`,ZE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,JE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,KE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,QE=`#ifdef USE_TRANSMISSION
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
#endif`,tT=`#ifdef USE_TRANSMISSION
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
#endif`,eT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oT=`uniform sampler2D t2D;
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
}`,aT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lT=`uniform float backgroundBlurriness;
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
}`,cT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uT=`#include <common>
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
}`,fT=`#if DEPTH_PACKING == 3200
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
}`,dT=`#define DISTANCE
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
}`,pT=`#define DISTANCE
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
}`,mT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xT=`uniform float scale;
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
}`,yT=`uniform vec3 diffuse;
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
}`,vT=`#include <common>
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
}`,_T=`uniform vec3 diffuse;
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
}`,MT=`#define LAMBERT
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
}`,bT=`#define LAMBERT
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
}`,ST=`#define MATCAP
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
}`,wT=`#define MATCAP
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
}`,ET=`#define NORMAL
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
}`,TT=`#define NORMAL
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
}`,AT=`#define PHONG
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
}`,RT=`#define PHONG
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
}`,CT=`#define STANDARD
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
}`,IT=`#define STANDARD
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
}`,PT=`#define TOON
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
}`,LT=`#define TOON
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
}`,DT=`uniform float size;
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
}`,NT=`uniform vec3 diffuse;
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
}`,FT=`#include <common>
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
}`,UT=`uniform vec3 color;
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
}`,OT=`uniform float rotation;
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
}`,kT=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:ow,alphahash_pars_fragment:aw,alphamap_fragment:lw,alphamap_pars_fragment:cw,alphatest_fragment:hw,alphatest_pars_fragment:uw,aomap_fragment:fw,aomap_pars_fragment:dw,batching_pars_vertex:pw,batching_vertex:mw,begin_vertex:gw,beginnormal_vertex:xw,bsdfs:yw,iridescence_fragment:vw,bumpmap_pars_fragment:_w,clipping_planes_fragment:Mw,clipping_planes_pars_fragment:bw,clipping_planes_pars_vertex:Sw,clipping_planes_vertex:ww,color_fragment:Ew,color_pars_fragment:Tw,color_pars_vertex:Aw,color_vertex:Rw,common:Cw,defaultnormal_vertex:Iw,displacementmap_pars_vertex:Pw,displacementmap_vertex:Lw,emissivemap_fragment:Dw,emissivemap_pars_fragment:Nw,colorspace_fragment:Fw,colorspace_pars_fragment:Uw,envmap_fragment:Ow,envmap_common_pars_fragment:kw,envmap_pars_fragment:Bw,envmap_pars_vertex:zw,envmap_physical_pars_fragment:Kw,envmap_vertex:Hw,fog_vertex:Gw,fog_pars_vertex:Vw,fog_fragment:Ww,fog_pars_fragment:$w,gradientmap_pars_fragment:Xw,lightmap_pars_fragment:qw,lights_lambert_fragment:Yw,lights_lambert_pars_fragment:Zw,lights_pars_begin:Jw,lights_toon_fragment:jw,lights_toon_pars_fragment:Qw,lights_phong_fragment:tE,lights_phong_pars_fragment:eE,lights_physical_fragment:nE,lights_physical_pars_fragment:iE,lights_fragment_begin:sE,lights_fragment_maps:rE,lights_fragment_end:oE,lightprobes_pars_fragment:aE,logdepthbuf_fragment:lE,logdepthbuf_pars_fragment:cE,logdepthbuf_pars_vertex:hE,logdepthbuf_vertex:uE,map_fragment:fE,map_pars_fragment:dE,map_particle_fragment:pE,map_particle_pars_fragment:mE,metalnessmap_fragment:gE,metalnessmap_pars_fragment:xE,morphinstance_vertex:yE,morphcolor_vertex:vE,morphnormal_vertex:_E,morphtarget_pars_vertex:ME,morphtarget_vertex:bE,normal_fragment_begin:SE,normal_fragment_maps:wE,normal_pars_fragment:EE,normal_pars_vertex:TE,normal_vertex:AE,normalmap_pars_fragment:RE,clearcoat_normal_fragment_begin:CE,clearcoat_normal_fragment_maps:IE,clearcoat_pars_fragment:PE,iridescence_pars_fragment:LE,opaque_fragment:DE,packing:NE,premultiplied_alpha_fragment:FE,project_vertex:UE,dithering_fragment:OE,dithering_pars_fragment:kE,roughnessmap_fragment:BE,roughnessmap_pars_fragment:zE,shadowmap_pars_fragment:HE,shadowmap_pars_vertex:GE,shadowmap_vertex:VE,shadowmask_pars_fragment:WE,skinbase_vertex:$E,skinning_pars_vertex:XE,skinning_vertex:qE,skinnormal_vertex:YE,specularmap_fragment:ZE,specularmap_pars_fragment:JE,tonemapping_fragment:KE,tonemapping_pars_fragment:jE,transmission_fragment:QE,transmission_pars_fragment:tT,uv_pars_fragment:eT,uv_pars_vertex:nT,uv_vertex:iT,worldpos_vertex:sT,background_vert:rT,background_frag:oT,backgroundCube_vert:aT,backgroundCube_frag:lT,cube_vert:cT,cube_frag:hT,depth_vert:uT,depth_frag:fT,distance_vert:dT,distance_frag:pT,equirect_vert:mT,equirect_frag:gT,linedashed_vert:xT,linedashed_frag:yT,meshbasic_vert:vT,meshbasic_frag:_T,meshlambert_vert:MT,meshlambert_frag:bT,meshmatcap_vert:ST,meshmatcap_frag:wT,meshnormal_vert:ET,meshnormal_frag:TT,meshphong_vert:AT,meshphong_frag:RT,meshphysical_vert:CT,meshphysical_frag:IT,meshtoon_vert:PT,meshtoon_frag:LT,points_vert:DT,points_frag:NT,shadow_vert:FT,shadow_frag:UT,sprite_vert:OT,sprite_frag:kT},Yc=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ac(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new In(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Bo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:mr});r.uniforms.tEquirect.value=e;let o=new Yt(s,r),a=e.minFilter;return e.minFilter===Oo&&(e.minFilter=Li),new qa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},rd=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qa(1,10,null),this._boxMesh=new Yt(new In(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===gr||t.mapping===so?(this._cubemapMaterial===null&&(this._cubemapMaterial=iy(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ny(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ny(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function od(n,t,e){return new Yc(n,{minFilter:Oo,generateMipmaps:t,type:Fn,colorSpace:Ql,depthBuffer:e})}function ja(n,t,e){return new Ln({name:n,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:Dn,blending:mr,depthTest:!1,depthWrite:!1})}function ny(n){return ja(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function iy(n){return ja(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var BT=256,sy=256,zT=512,Km=class{constructor(t){this._cubeMapGenerator=new rd(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max($c(6/r),16),BT),a=Math.min(2*o,sy),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=od(o,!1,!1),i.texture.minFilter=Li);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=HT());let p=this._blurMaterial.uniforms;return p.envMap.value=d.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(d.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===gr||t.mapping===so?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($c(s),sy),zT);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=od(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function HT(){return ja("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $t={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Ks={basic:{uniforms:Ei([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Ei([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Ei([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Ei([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Ei([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new wt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Ei([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Ei([$t.points,$t.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Ei([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Ei([$t.common,$t.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Ei([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Ei([$t.sprite,$t.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:Ei([$t.common,$t.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:Ei([$t.lights,$t.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Ks.physical={uniforms:Ei([Ks.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var id={r:0,b:0,g:0},GT=new Ze,wy=new ve;wy.set(-1,0,0,0,1,0,0,0,1);function VT(n,t,e,i,s,r){let o=new wt(0),a=s===!0?0:1,l,c,h=null,d=0,p=null,u=new WeakMap,f=null;function y(T){let _=T.isScene===!0?T.background:null;if(_&&_.isTexture){let g=_.mapping;(g===gr||g===so||g===Uc||g===Oc)&&T.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(T):_=t.get(_)}return _}function m(T){let _=T.background,g=u.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},u.set(T,g));let w=T.backgroundBlurriness;if(g.texture!==_||g.version!==_.pmremVersion||g.blurriness!==w){let C=_.image;if(!(C&&(_.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;f===null&&(f=new Km(n)),g.renderTarget=f.fromTexture(_,w,g.renderTarget),g.texture!==_&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),_.addEventListener("dispose",g.onTextureDispose),g.texture=_),g.version=_.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function x(T){let _=!1,g=y(T);g===null?E(o,a):g&&g.isColor&&(E(g,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(T,_){let g=y(_);g&&g.isCubeTexture?(c===void 0&&(c=new Yt(new In(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Bo(Ks.backgroundCube.uniforms),vertexShader:Ks.backgroundCube.vertexShader,fragmentShader:Ks.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(GT.makeRotationFromEuler(_.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wy),c.material.toneMapped=Fe.getTransfer(g.colorSpace)!==Qe,(h!==g||d!==g.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,p=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Yt(new Kn(2,2),new Ln({name:"BackgroundMaterial",uniforms:Bo(Ks.background.uniforms),vertexShader:Ks.background.vertexShader,fragmentShader:Ks.background.fragmentShader,side:no,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(g.colorSpace)!==Qe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,p=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,_){T.getRGB(id,$m(n)),e.buffers.color.setClear(id.r,id.g,id.b,_,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(T,_=1){o.set(T),a=_,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,E(o,a)},render:x,addToRenderList:v,dispose:M}}function WT(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(D,U,k,W,q){let ot=!1,Z=d(D,W,k,U);r!==Z&&(r=Z,c(r.object)),ot=u(D,W,k,q),ot&&f(D,W,k,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(ot||o)&&(o=!1,M(D,U,k,W),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function d(D,U,k,W){let q=W.wireframe===!0,ot=i[U.id];ot===void 0&&(ot={},i[U.id]=ot);let Z=D.isInstancedMesh===!0?D.id:0,pt=ot[Z];pt===void 0&&(pt={},ot[Z]=pt);let P=pt[k.id];P===void 0&&(P={},pt[k.id]=P);let F=P[q];return F===void 0&&(F=p(l()),P[q]=F),F}function p(D){let U=[],k=[],W=[];for(let q=0;q<e;q++)U[q]=0,k[q]=0,W[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:W,object:D,attributes:{},index:null}}function u(D,U,k,W){let q=r.attributes,ot=U.attributes,Z=0,pt=k.getAttributes();for(let P in pt)if(pt[P].location>=0){let st=q[P],R=ot[P];if(R===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(R=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(R=D.instanceColor)),st===void 0||st.attribute!==R||R&&st.data!==R.data)return!0;Z++}return r.attributesNum!==Z||r.index!==W}function f(D,U,k,W){let q={},ot=U.attributes,Z=0,pt=k.getAttributes();for(let P in pt)if(pt[P].location>=0){let st=ot[P];st===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(st=D.instanceColor));let R={};R.attribute=st,st&&st.data&&(R.data=st.data),q[P]=R,Z++}r.attributes=q,r.attributesNum=Z,r.index=W}function y(){let D=r.newAttributes;for(let U=0,k=D.length;U<k;U++)D[U]=0}function m(D){x(D,0)}function x(D,U){let k=r.newAttributes,W=r.enabledAttributes,q=r.attributeDivisors;k[D]=1,W[D]===0&&(n.enableVertexAttribArray(D),W[D]=1),q[D]!==U&&(n.vertexAttribDivisor(D,U),q[D]=U)}function v(){let D=r.newAttributes,U=r.enabledAttributes;for(let k=0,W=U.length;k<W;k++)U[k]!==D[k]&&(n.disableVertexAttribArray(k),U[k]=0)}function E(D,U,k,W,q,ot,Z){Z===!0?n.vertexAttribIPointer(D,U,k,q,ot):n.vertexAttribPointer(D,U,k,W,q,ot)}function M(D,U,k,W){y();let q=W.attributes,ot=k.getAttributes(),Z=U.defaultAttributeValues;for(let pt in ot){let P=ot[pt];if(P.location>=0){let F=q[pt];if(F===void 0&&(pt==="instanceMatrix"&&D.instanceMatrix&&(F=D.instanceMatrix),pt==="instanceColor"&&D.instanceColor&&(F=D.instanceColor)),F!==void 0){let st=F.normalized,R=F.itemSize,j=t.get(F);if(j===void 0)continue;let $=j.buffer,K=j.type,_t=j.bytesPerElement,at=K===n.INT||K===n.UNSIGNED_INT||F.gpuType===vf;if(F.isInterleavedBufferAttribute){let ct=F.data,Et=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,It=F.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Rt=0;Rt<P.locationSize;Rt++)x(P.location+Rt,ct.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Rt=0;Rt<P.locationSize;Rt++)m(P.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Rt=0;Rt<P.locationSize;Rt++)E(P.location+Rt,R/P.locationSize,K,st,Et*_t,(It+R/P.locationSize*Rt)*_t,at)}else{if(F.isInstancedBufferAttribute){for(let ct=0;ct<P.locationSize;ct++)x(P.location+ct,F.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ct=0;ct<P.locationSize;ct++)m(P.location+ct);n.bindBuffer(n.ARRAY_BUFFER,$);for(let ct=0;ct<P.locationSize;ct++)E(P.location+ct,R/P.locationSize,K,st,R*_t,R/P.locationSize*ct*_t,at)}}else if(Z!==void 0){let st=Z[pt];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(P.location,st);break;case 3:n.vertexAttrib3fv(P.location,st);break;case 4:n.vertexAttrib4fv(P.location,st);break;default:n.vertexAttrib1fv(P.location,st)}}}}v()}function T(){C();for(let D in i){let U=i[D];for(let k in U){let W=U[k];for(let q in W){let ot=W[q];for(let Z in ot)h(ot[Z].object),delete ot[Z];delete W[q]}}delete i[D]}}function _(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let k in U){let W=U[k];for(let q in W){let ot=W[q];for(let Z in ot)h(ot[Z].object),delete ot[Z];delete W[q]}}delete i[D.id]}function g(D){for(let U in i){let k=i[U];for(let W in k){let q=k[W];if(q[D.id]===void 0)continue;let ot=q[D.id];for(let Z in ot)h(ot[Z].object),delete ot[Z];delete q[D.id]}}}function w(D){for(let U in i){let k=i[U],W=D.isInstancedMesh===!0?D.id:0,q=k[W];if(q!==void 0){for(let ot in q){let Z=q[ot];for(let pt in Z)h(Z[pt].object),delete Z[pt];delete q[ot]}delete k[W],Object.keys(k).length===0&&delete i[U]}}}function C(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function $T(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function XT(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==As&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let w=g===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Xi&&g!==Fi&&!w&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:T,samples:_}}function qT(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Es,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||i!==0||s;return s=p,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,u){let f=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,x=n.get(d);if(!s||f===null||f.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,E=v*4,M=x.clippingState||null;l.value=M,M=h(f,p,E,u);for(let T=0;T!==E;++T)M[T]=e[T];x.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,p,u,f){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,f!==!0||m===null){let x=u+y*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let E=0,M=u;E!==y;++E,M+=4)o.copy(d[E]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var ry=256,YT=3,ZT=20,Ey=256,Ty=16,JT=3,KT=new X,jT=new wt,Ka=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rd(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=KT}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,f=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(jT));let m=new qa(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=f,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ry,$c(t))}_fromTexture(t,e){t.mapping===gr||t.mapping===so?this._setSize(t.image.length===0?ry:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=od(t,!1,!1),i=Math.log2(t)-YT;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=od(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=QT(),this._integrationMaterial=t2());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ty);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-JT)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ey*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=e2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function QT(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ey}u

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
	`)}function t2(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ty}},`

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
	`)}function e2(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ZT}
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
	`)}function n2(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,u=!1){return p==null?null:u?o(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===Uc||u===Oc)if(t.has(p)){let f=t.get(p).texture;return a(f,p.mapping)}else{let f=p.image;if(f&&f.height>0){let y=new Yc(f.height);return y.fromEquirectangularTexture(n,p),t.set(p,y),p.addEventListener("dispose",c),a(y.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,f=u===Uc||u===Oc,y=u===gr||u===so;if(f||y){let m=e.get(p),x=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return i===null&&(i=new Ka(n)),m=f?i.fromEquirectangular(p,m):i.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let v=p.image;return f&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new Ka(n)),m=f?i.fromEquirectangular(p):i.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function a(p,u){return u===Uc?p.mapping=gr:u===Oc&&(p.mapping=so),p}function l(p){let u=0,f=6;for(let y=0;y<f;y++)p[y]!==void 0&&u++;return u===f}function c(p){let u=p.target;u.removeEventListener("dispose",c);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function i2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&as("WebGLRenderer: "+i+" extension not supported."),s}}}function s2(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let y=r.get(f);y&&(t.remove(y),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(f){let y=f.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function d(f){let y=f.index,m=f.attributes.position,x=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,E=m.count>=65535?za:Ba,M=new E(Math.ceil(v/3)*6,1),T=M.array;if(y!==null){let g=y.array;x=y.version;for(let w=0,C=0;w<v;w+=3){let A=g[w+0],D=g[w+1],U=g[w+2];T[C++]=A,T[C++]=D,T[C++]=D,T[C++]=U,T[C++]=U,T[C++]=A}}else{x=m.version;for(let g=0,w=0;g<v;g+=3){let C=g+0,A=g+1,D=g+2;T[w++]=C,T[w++]=A,T[w++]=A,T[w++]=D,T[w++]=D,T[w++]=C}}M.version=x;let _=r.get(f);_&&t.remove(_),r.set(f,M)}function p(f){let y=r.get(f);if(y){let m=f.index;m!==null&&y.version<m.version&&d(f)}else d(f);return r.get(f)}function u(){for(let f in s){let y=s[f].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function r2(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*o),e.update(p,i,1)}function c(d,p,u){u!==0&&(n.drawElementsInstanced(i,p,r,d*o,u),e.update(p,i,u))}function h(d,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,u);let y=0;for(let m=0;m<u;m++)y+=p[m];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function o2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function a2(n,t,e){let i=new WeakMap,s=new hn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==d){let C=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;u===!0&&(E=1),f===!0&&(E=2),y===!0&&(E=3);let M=a.attributes.position.count*E,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*T*4*d),g=new ic(_,M,T,d);g.type=Fi,g.needsUpdate=!0;let w=E*4;for(let A=0;A<d;A++){let D=m[A],U=x[A],k=v[A],W=M*T*4*A;for(let q=0;q<D.count;q++){let ot=q*w;u===!0&&(s.fromBufferAttribute(D,q),_[W+ot+0]=s.x,_[W+ot+1]=s.y,_[W+ot+2]=s.z,_[W+ot+3]=0),f===!0&&(s.fromBufferAttribute(U,q),_[W+ot+4]=s.x,_[W+ot+5]=s.y,_[W+ot+6]=s.z,_[W+ot+7]=0),y===!0&&(s.fromBufferAttribute(k,q),_[W+ot+8]=s.x,_[W+ot+9]=s.y,_[W+ot+10]=s.z,_[W+ot+11]=k.itemSize===4?s.w:1)}}p={count:d,texture:g,size:new St(M,T)},i.set(a,p),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let f=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function l2(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,p=t.get(c,d);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var c2={[Ic]:"LINEAR_TONE_MAPPING",[Pc]:"REINHARD_TONE_MAPPING",[Lc]:"CINEON_TONE_MAPPING",[Dc]:"ACES_FILMIC_TONE_MAPPING",[Nc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Uo]:"CUSTOM_TONE_MAPPING"};function h2(n,t,e,i,s,r){let o=new Tn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new _e;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let d=new Xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Yt(h,d),u=new Do(-1,1,1,-1,0,1),f=null,y=null,m=!1,x,v=null,E=[],M=!1,T=performance.now();this.setSize=function(_,g){o.setSize(_,g),a!==null&&a.setSize(_,g),l!==null&&l.setSize(_,g);for(let w=0;w<E.length;w++){let C=E[w];C.setSize&&C.setSize(_,g)}},this.setEffects=function(_){E=_,M=E.length>0&&E[0].isRenderPass===!0;let g=o.width,w=o.height;E.length>0&&a===null&&(a=new Tn(g,w,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(g,w,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&E.some(A=>A.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new dr(g,w),r===!0&&(c.format=Zs,c.type=ko)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let A=0;A<E.length;A++){let D=E[A];D.setSize&&D.setSize(g,w),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(_,g){if(m||_.toneMapping===Ys&&E.length===0)return!1;if(v=g,g!==null){let w=g.width,C=g.height;(o.width!==w||o.height!==C)&&this.setSize(w,C)}return M===!1&&_.setRenderTarget(o),x=_.toneMapping,_.toneMapping=Ys,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=x,m=!0;let g=performance.now(),w=(g-T)/1e3;T=g;let C=o,A=a;for(let D=0;D<E.length;D++){let U=E[D];U.enabled!==!1&&(U.render(_,A,C,w),U.needsSwap!==!1&&(C=A,A=A===a?l:a))}if(f!==_.outputColorSpace||y!==_.toneMapping){f=_.outputColorSpace,y=_.toneMapping,d.defines={},Fe.getTransfer(f)===Qe&&(d.defines.SRGB_TRANSFER="");let D=c2[y];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,_.setRenderTarget(v),_.render(p,u),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Ay=new Di,Ry=new dr(1,1),Cy=new lc(1),Iy=new ic,Py=new qu,Ly=new ac,oy=[],ay=[],ly=new Float32Array(16),cy=new Float32Array(9),hy=new Float32Array(4);function Qa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=oy[s];if(r===void 0&&(r=new Float32Array(s),oy[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Qn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ti(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ld(n,t){let e=ay[t];e===void 0&&(e=new Int32Array(t),ay[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function u2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function f2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qn(e,t))return;n.uniform2fv(this.addr,t),ti(e,t)}}function d2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qn(e,t))return;n.uniform3fv(this.addr,t),ti(e,t)}}function p2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qn(e,t))return;n.uniform4fv(this.addr,t),ti(e,t)}}function m2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ti(e,t)}else{if(Qn(e,i))return;hy.set(i),n.uniformMatrix2fv(this.addr,!1,hy),ti(e,i)}}function g2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ti(e,t)}else{if(Qn(e,i))return;cy.set(i),n.uniformMatrix3fv(this.addr,!1,cy),ti(e,i)}}function x2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ti(e,t)}else{if(Qn(e,i))return;ly.set(i),n.uniformMatrix4fv(this.addr,!1,ly),ti(e,i)}}function y2(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function v2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qn(e,t))return;n.uniform2iv(this.addr,t),ti(e,t)}}function _2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qn(e,t))return;n.uniform3iv(this.addr,t),ti(e,t)}}function M2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qn(e,t))return;n.uniform4iv(this.addr,t),ti(e,t)}}function b2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function S2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qn(e,t))return;n.uniform2uiv(this.addr,t),ti(e,t)}}function w2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qn(e,t))return;n.uniform3uiv(this.addr,t),ti(e,t)}}function E2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qn(e,t))return;n.uniform4uiv(this.addr,t),ti(e,t)}}function cd(n){return n.version===0&&(n.compareFunction=km,n.needsUpdate=!0),n}function T2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=cd(Ry):r=Ay,e.setTexture2D(t||r,s)}function A2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Py,s)}function R2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=cd(Cy):r=Ly,e.setTextureCube(t||r,s)}function C2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Iy,s)}function I2(n){switch(n){case 5126:return u2;case 35664:return f2;case 35665:return d2;case 35666:return p2;case 35674:return m2;case 35675:return g2;case 35676:return x2;case 5124:case 35670:return y2;case 35667:case 35671:return v2;case 35668:case 35672:return _2;case 35669:case 35673:return M2;case 5125:return b2;case 36294:return S2;case 36295:return w2;case 36296:return E2;case 35678:case 36198:case 36298:case 36306:case 35682:return T2;case 35679:case 36299:case 36307:return A2;case 35680:case 36300:case 36308:case 36293:return R2;case 36289:case 36303:case 36311:case 36292:return C2}}function P2(n,t){n.uniform1fv(this.addr,t)}function L2(n,t){let e=Qa(t,this.size,2);n.uniform2fv(this.addr,e)}function D2(n,t){let e=Qa(t,this.size,3);n.uniform3fv(this.addr,e)}function N2(n,t){let e=Qa(t,this.size,4);n.uniform4fv(this.addr,e)}function F2(n,t){let e=Qa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function U2(n,t){let e=Qa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function O2(n,t){let e=Qa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function k2(n,t){n.uniform1iv(this.addr,t)}function B2(n,t){n.uniform2iv(this.addr,t)}function z2(n,t){n.uniform3iv(this.addr,t)}function H2(n,t){n.uniform4iv(this.addr,t)}function G2(n,t){n.uniform1uiv(this.addr,t)}function V2(n,t){n.uniform2uiv(this.addr,t)}function W2(n,t){n.uniform3uiv(this.addr,t)}function $2(n,t){n.uniform4uiv(this.addr,t)}function X2(n,t,e){let i=this.cache,s=t.length,r=ld(e,s);Qn(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=cd(Ry):o=Ay;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function q2(n,t,e){let i=this.cache,s=t.length,r=ld(e,s);Qn(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Py,r[o])}function Y2(n,t,e){let i=this.cache,s=t.length,r=ld(e,s);Qn(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=cd(Cy):o=Ly;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Z2(n,t,e){let i=this.cache,s=t.length,r=ld(e,s);Qn(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Iy,r[o])}function J2(n){switch(n){case 5126:return P2;case 35664:return L2;case 35665:return D2;case 35666:return N2;case 35674:return F2;case 35675:return U2;case 35676:return O2;case 5124:case 35670:return k2;case 35667:case 35671:return B2;case 35668:case 35672:return z2;case 35669:case 35673:return H2;case 5125:return G2;case 36294:return V2;case 36295:return W2;case 36296:return $2;case 35678:case 36198:case 36298:case 36306:case 35682:return X2;case 35679:case 36299:case 36307:return q2;case 35680:case 36300:case 36308:case 36293:return Y2;case 36289:case 36303:case 36311:case 36292:return Z2}}var jm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=I2(e.type)}},Qm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J2(e.type)}},t0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Zm=/(\w+)(\])?(\[|\.)?/g;function uy(n,t){n.seq.push(t),n.map[t.id]=t}function K2(n,t,e){let i=n.name,s=i.length;for(Zm.lastIndex=0;;){let r=Zm.exec(i),o=Zm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){uy(e,c===void 0?new jm(a,n,t):new Qm(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new t0(a),uy(e,d)),e=d}}}var Ja=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);K2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function fy(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var j2=37297,Q2=0;function tA(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var dy=new ve;function eA(n){Fe._getMatrix(dy,Fe.workingColorSpace,n);let t=`mat3( ${dy.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(n)){case tc:return[t,"LinearTransferOETF"];case Qe:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function py(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+tA(n.getShaderSource(t),a)}else return r}function nA(n,t){let e=eA(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iA={[Ic]:"Linear",[Pc]:"Reinhard",[Lc]:"Cineon",[Dc]:"ACESFilmic",[Nc]:"AgX",[Fc]:"Neutral",[Uo]:"Custom"};function sA(n,t){let e=iA[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sd=new X;function rA(){Fe.getLuminanceCoefficients(sd);let n=sd.x.toFixed(4),t=sd.y.toFixed(4),e=sd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qc).join(`
`)}function aA(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function lA(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function qc(n){return n!==""}function my(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gy(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cA=/^[ \t]*#include +<([\w\d./]+)>/gm;function e0(n){return n.replace(cA,hA)}function hA(n,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return e0(e)}var uA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xy(n){return n.replace(uA,fA)}function fA(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yy(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var dA={[No]:"SHADOWMAP_TYPE_PCF",[Ya]:"SHADOWMAP_TYPE_VSM"};function pA(n){return dA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mA={[so]:"ENVMAP_MODE_REFRACTION"};function gA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":mA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xA={[xf]:"ENVMAP_BLENDING_MULTIPLY",[D1]:"ENVMAP_BLENDING_MIX",[N1]:"ENVMAP_BLENDING_ADD"};function yA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xA[n.combine]||"ENVMAP_BLENDING_NONE"}function vA(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=pA(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gA(e),d=yA(e),p=oA(e),u=aA(r),f=s.createProgram(),y,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(qc).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(qc).join(`
`),m.length>0&&(m+=`
`)):(y=[yy(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qc).join(`
`),m=[yy(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ys?"#define TONE_MAPPING":"",e.toneMapping!==Ys?xe.tonemapping_pars_fragment:"",e.toneMapping!==Ys?sA("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,nA("linearToOutputTexel",e.outputColorSpace),rA(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qc).join(`
`)),o=e0(o),o=my(o,e),o=gy(o,e),a=e0(a),a=my(a,e),a=gy(a,e),o=xy(o),a=xy(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===zm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+y+o,E=x+m+a,M=fy(s,s.VERTEX_SHADER,v),T=fy(s,s.FRAGMENT_SHADER,E);s.attachShader(f,M),s.attachShader(f,T),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function _(A){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(f)||"",U=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(T)||"",W=D.trim(),q=U.trim(),ot=k.trim(),Z=!0,pt=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,M,T);else{let P=py(s,M,"vertex"),F=py(s,T,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+W+`
`+P+`
`+F)}else W!==""?ce("WebGLProgram: Program Info Log:",W):(q===""||ot==="")&&(pt=!1);pt&&(A.diagnostics={runnable:Z,programLog:W,vertexShader:{log:q,prefix:y},fragmentShader:{log:ot,prefix:m}})}s.deleteShader(M),s.deleteShader(T),g=new Ja(s,f),w=lA(s,f)}let g;this.getUniforms=function(){return g===void 0&&_(this),g};let w;this.getAttributes=function(){return w===void 0&&_(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(f,j2)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q2++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=T,this}var _A=0,n0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new i0(t),e.set(t,i)),i}},i0=class{constructor(t){this.id=_A++,this.code=t,this.usedTimes=0}};function MA(n){return n===ro||n===Gc||n===Vc}function bA(n,t,e,i,s,r){let o=new sc,a=new n0,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function f(g,w,C,A,D,U){let k=A.fog,W=D.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,ot=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Z=t.get(g.envMap||q,ot),pt=p[g.type],P=i.precision;g.precision!==null&&(P=i.getMaxPrecision(g.precision),P!==g.precision&&ce("WebGLProgram.getParameters:",g.precision,"not supported, using",P,"instead."));let F=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,st=F!==void 0?F.length:0,R=0;W.morphAttributes.position!==void 0&&(R=1),W.morphAttributes.normal!==void 0&&(R=2),W.morphAttributes.color!==void 0&&(R=3);let j,$,K,_t;if(pt){let Tt=Ks[pt];j=Tt.vertexShader,$=Tt.fragmentShader}else{j=g.vertexShader,$=g.fragmentShader;let Tt=a.getVertexShaderStage(g),Pt=a.getFragmentShaderStage(g);a.update(g,Tt,Pt),K=Tt.id,_t=Pt.id}let at=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),Et=D.isInstancedMesh===!0,It=D.isBatchedMesh===!0,Rt=!!g.map,kt=!!g.matcap,re=!!Z,Mt=re&&Z.isPMREMTexture===!0,Lt=!!g.aoMap,Dt=!!g.lightMap,Ht=!!g.bumpMap&&g.wireframe===!1,Ot=!!g.normalMap,Jt=!!g.displacementMap,Gt=!!g.emissiveMap,Qt=!!g.metalnessMap,Ee=!!g.roughnessMap,Te=g.anisotropy>0,tt=g.clearcoat>0,dn=g.diffuseRoughness>0,ye=g.dispersion>0,Ke=g.retroreflectivity>0,Ft=g.iridescence>0,je=g.sheen>0,Zt=g.transmission>0,le=Te&&!!g.anisotropyMap,B=tt&&!!g.clearcoatMap,b=tt&&!!g.clearcoatNormalMap,O=tt&&!!g.clearcoatRoughnessMap,Y=dn&&!!g.diffuseRoughnessMap,Q=Ft&&!!g.iridescenceMap,ft=Ft&&!!g.iridescenceThicknessMap,gt=je&&!!g.sheenColorMap,rt=je&&!!g.sheenRoughnessMap,it=!!g.specularMap,bt=!!g.specularColorMap,Ct=!!g.specularIntensityMap,z=Zt&&!!g.transmissionMap,lt=Zt&&!!g.thicknessMap,At=!!g.gradientMap,N=!!g.alphaMap,H=g.alphaTest>0,G=!!g.alphaHash,nt=!!g.extensions,J=Ys;g.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(J=n.toneMapping);let xt=Mt?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,mt={shaderID:pt,shaderType:g.type,shaderName:g.name,vertexShader:j,fragmentShader:$,defines:g.defines,customVertexShaderID:K,customFragmentShaderID:_t,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:P,batching:It,batchingColor:It&&D._colorsTexture!==null,instancing:Et,instancingColor:Et&&D.instanceColor!==null,instancingMorph:Et&&D.morphTexture!==null,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Rt,matcap:kt,envMap:re,envMapMode:re&&Z.mapping,envMapPMREM:Mt,envMapMaxLod:Mt?xt.length-1:null,envMapSize:Mt?xt[0].width:null,aoMap:Lt,lightMap:Dt,bumpMap:Ht,normalMap:Ot,displacementMap:Jt,emissiveMap:Gt,normalMapObjectSpace:Ot&&g.normalMapType===O1,normalMapTangentSpace:Ot&&g.normalMapType===Wc,packedNormalMap:Ot&&g.normalMapType===Wc&&MA(g.normalMap.format),metalnessMap:Qt,roughnessMap:Ee,anisotropy:Te,anisotropyMap:le,clearcoat:tt,clearcoatMap:B,clearcoatNormalMap:b,clearcoatRoughnessMap:O,diffuseRoughness:dn,diffuseRoughnessMap:Y,dispersion:ye,retroreflection:Ke,iridescence:Ft,iridescenceMap:Q,iridescenceThicknessMap:ft,sheen:je,sheenColorMap:gt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:bt,specularIntensityMap:Ct,transmission:Zt,transmissionMap:z,thicknessMap:lt,gradientMap:At,opaque:g.transparent===!1&&g.blending===io&&g.alphaToCoverage===!1,alphaMap:N,alphaTest:H,alphaHash:G,combine:g.combine,mapUv:Rt&&u(g.map.channel),aoMapUv:Lt&&u(g.aoMap.channel),lightMapUv:Dt&&u(g.lightMap.channel),bumpMapUv:Ht&&u(g.bumpMap.channel),normalMapUv:Ot&&u(g.normalMap.channel),displacementMapUv:Jt&&u(g.displacementMap.channel),emissiveMapUv:Gt&&u(g.emissiveMap.channel),metalnessMapUv:Qt&&u(g.metalnessMap.channel),roughnessMapUv:Ee&&u(g.roughnessMap.channel),anisotropyMapUv:le&&u(g.anisotropyMap.channel),clearcoatMapUv:B&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:rt&&u(g.sheenRoughnessMap.channel),specularMapUv:it&&u(g.specularMap.channel),specularColorMapUv:bt&&u(g.specularColorMap.channel),specularIntensityMapUv:Ct&&u(g.specularIntensityMap.channel),transmissionMapUv:z&&u(g.transmissionMap.channel),thicknessMapUv:lt&&u(g.thicknessMap.channel),alphaMapUv:N&&u(g.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ot||Te),vertexNormals:!!W.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!W.attributes.uv&&(Rt||N),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||W.attributes.normal===void 0&&Ot===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ct,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:R,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:J,decodeVideoTexture:Rt&&g.map.isVideoTexture===!0&&Fe.getTransfer(g.map.colorSpace)===Qe,decodeVideoTextureEmissive:Gt&&g.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(g.emissiveMap.colorSpace)===Qe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===He,flipSided:g.side===Dn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:nt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&g.extensions.multiDraw===!0||It)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function y(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)w.push(C),w.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(m(w,g),x(w,g)),w.push(g.customProgramCacheKey),w.join()}function m(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function x(g,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let w=p[g.type],C;if(w){let A=Ks[w];C=vr.clone(A.uniforms)}else C=g.uniforms;return C}function E(g,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new vA(n,w,g,s),c.push(C),h.set(w,C)),C}function M(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){a.remove(g)}function _(){a.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:_}}function SA(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function wA(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function vy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _y(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function a(p,u,f,y,m,x){let v=n[t];return v===void 0?(v={id:p.id,object:p,geometry:u,material:f,materialVariant:o(p),groupOrder:y,renderOrder:p.renderOrder,z:m,group:x},n[t]=v):(v.id=p.id,v.object=p,v.geometry=u,v.material=f,v.materialVariant=o(p),v.groupOrder=y,v.renderOrder=p.renderOrder,v.z=m,v.group=x),t++,v}function l(p,u,f,y,m,x,v){v.reversedDepth===!0&&(m=-m);let E=a(p,u,f,y,m,x);f.transmission>0?i.push(E):f.transparent===!0?s.push(E):e.push(E)}function c(p,u,f,y,m,x){let v=a(p,u,f,y,m,x);f.transmission>0?i.unshift(v):f.transparent===!0?s.unshift(v):e.unshift(v)}function h(p,u){e.length>1&&e.sort(p||wA),i.length>1&&i.sort(u||vy),s.length>1&&s.sort(u||vy)}function d(){for(let p=t,u=n.length;p<u;p++){let f=n[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function EA(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new _y,n.set(i,[o])):s>=r.length?(o=new _y,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function TA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new wt};break;case"SpotLight":e={position:new X,direction:new X,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function AA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var RA=0;function CA(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function IA(n){let t=new TA,e=AA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new Ze,o=new Ze;function a(c){let h=0,d=0,p=0,u=0,f=0,y=0,m=0,x=0,v=0,E=0,M=0,T=0,_=0,g=0,w=0,C=0;c.sort(CA);for(let D=0,U=c.length;D<U;D++){let k=c[D],W=k.color,q=k.intensity,ot=k.distance,Z=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===ro?Z=k.shadow.map.texture:Z=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=W.r*q,d+=W.g*q,p+=W.b*q;else if(k.isSunLight){let pt=t.get(k);if(pt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let P=k.shadow,F=e.get(k);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),i.sunShadow[f]=F,i.sunShadowMap[f]=Z;let st=P.getViewportCount();for(let R=0;R<st;R++)i.sunShadowMatrix[y+R]=P.getMatrix(R),i.sunShadowCascade[y+R]=P._cascadeData[R];y+=st,f++}i.sun[u]=pt,u++}else if(k.isDirectionalLight){let pt=t.get(k);if(pt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let P=k.shadow,F=e.get(k);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize=P.mapSize,i.directionalShadow[m]=F,i.directionalShadowMap[m]=Z,i.directionalShadowMatrix[m]=k.shadow.matrix,T++}i.directional[m]=pt,m++}else if(k.isSpotLight){let pt=t.get(k);pt.position.setFromMatrixPosition(k.matrixWorld),pt.color.copy(W).multiplyScalar(q),pt.distance=ot,pt.coneCos=Math.cos(k.angle),pt.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),pt.decay=k.decay,i.spot[v]=pt;let P=k.shadow;if(k.map&&(i.spotLightMap[w]=k.map,w++,P.updateMatrices(k),k.castShadow&&C++),i.spotLightMatrix[v]=P.matrix,k.castShadow){let F=e.get(k);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize=P.mapSize,i.spotShadow[v]=F,i.spotShadowMap[v]=Z,g++}v++}else if(k.isRectAreaLight){let pt=t.get(k);pt.color.copy(W).multiplyScalar(q),pt.halfWidth.set(k.width*.5,0,0),pt.halfHeight.set(0,k.height*.5,0),i.rectArea[E]=pt,E++}else if(k.isPointLight){let pt=t.get(k);if(pt.color.copy(k.color).multiplyScalar(k.intensity),pt.distance=k.distance,pt.decay=k.decay,k.castShadow){let P=k.shadow,F=e.get(k);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize=P.mapSize,F.shadowCameraNear=P.camera.near,F.shadowCameraFar=P.camera.far,i.pointShadow[x]=F,i.pointShadowMap[x]=Z,i.pointShadowMatrix[x]=k.shadow.matrix,_++}i.point[x]=pt,x++}else if(k.isHemisphereLight){let pt=t.get(k);pt.skyColor.copy(k.color).multiplyScalar(q),pt.groundColor.copy(k.groundColor).multiplyScalar(q),i.hemi[M]=pt,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$t.LTC_FLOAT_1,i.rectAreaLTC2=$t.LTC_FLOAT_2):(i.rectAreaLTC1=$t.LTC_HALF_1,i.rectAreaLTC2=$t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;let A=i.hash;(A.sunLength!==u||A.directionalLength!==m||A.pointLength!==x||A.spotLength!==v||A.rectAreaLength!==E||A.hemiLength!==M||A.numSunShadows!==f||A.numDirectionalShadows!==T||A.numPointShadows!==_||A.numSpotShadows!==g||A.numSpotMaps!==w)&&(i.sun.length=u,i.directional.length=m,i.spot.length=v,i.rectArea.length=E,i.point.length=x,i.hemi.length=M,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,A.sunLength=u,A.directionalLength=m,A.pointLength=x,A.spotLength=v,A.rectAreaLength=E,A.hemiLength=M,A.numSunShadows=f,A.numDirectionalShadows=T,A.numPointShadows=_,A.numSpotShadows=g,A.numSpotMaps=w,i.version=RA++)}function l(c,h){let d=0,p=0,u=0,f=0,y=0,m=0,x=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let M=c[v];if(M.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),d++}else if(M.isDirectionalLight){let T=i.directional[p];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),p++}else if(M.isSpotLight){let T=i.spot[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),f++}else if(M.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let T=i.point[u];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),u++}else if(M.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:i}}function My(n){let t=new IA(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function PA(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new My(n),t.set(s,[a])):r>=o.length?(a=new My(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var LA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DA=`uniform sampler2D shadow_pass;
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
}`,NA=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],FA=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],by=new Ze,Xc=new X,Jm=new X;function UA(n,t,e){let i=new Yr,s=new St,r=new St,o=new hn,a=new sf,l=new rf,c={},h=e.maxTextureSize,d={[no]:Dn,[Dn]:no,[He]:He},p=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:LA,fragmentShader:DA}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let f=new _e;f.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Yt(f,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=No;let x=this.type;this.render=function(_,g,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===p1&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=No);let C=n.getRenderTarget(),A=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(mr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=x!==this.type;k&&g.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(q=>q.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,q=_.length;W<q;W++){let ot=_[W],Z=ot.shadow;if(Z===void 0){ce("WebGLShadowMap:",ot,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let pt=Z.getFrameExtents();s.multiply(pt),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,Z.mapSize.y=r.y));let P=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=P,Z.map===null||k===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Ya){if(ot.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Tn(s.x,s.y,{format:ro,type:Fn,minFilter:Li,magFilter:Li,generateMipmaps:!1}),Z.map.texture.name=ot.name+".shadowMap",Z.map.depthTexture=new dr(s.x,s.y,Fi),Z.map.depthTexture.name=ot.name+".shadowMapDepth",Z.map.depthTexture.format=Ws,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=En,Z.map.depthTexture.magFilter=En}else ot.isPointLight?(Z.map=new Yc(s.x),Z.map.depthTexture=new lc(s.x,Ts)):(Z.map=new Tn(s.x,s.y),Z.map.depthTexture=new dr(s.x,s.y,Ts)),Z.map.depthTexture.name=ot.name+".shadowMap",Z.map.depthTexture.format=Ws,this.type===No?(Z.map.depthTexture.compareFunction=P?Om:Um,Z.map.depthTexture.minFilter=Li,Z.map.depthTexture.magFilter=Li):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=En,Z.map.depthTexture.magFilter=En);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let F=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();ot.isPointLight!==!0&&Z.updateMatrices(ot,w);let st=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:w.layers;for(let R=0;R<F;R++){let j=Z.getCamera(R);if(ot.isPointLight){let $=Z.camera,K=Z.matrix,_t=ot.distance||$.far;_t!==$.far&&($.far=_t,$.updateProjectionMatrix()),Xc.setFromMatrixPosition(ot.matrixWorld),$.position.copy(Xc),Jm.copy($.position),Jm.add(NA[R]),$.up.copy(FA[R]),$.lookAt(Jm),$.updateMatrixWorld(),K.makeTranslation(-Xc.x,-Xc.y,-Xc.z),by.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(by,$.coordinateSystem,$.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,R),n.clear();else{R===0&&(n.setRenderTarget(Z.map),n.clear());let $=Z.getViewport(R);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),U.viewport(o)}i=Z.getFrustum(R),M(g,w,j,ot,st,this.type)}Z.isPointLightShadow!==!0&&this.type===Ya&&v(Z,w),Z.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(C,A,D)};function v(_,g){let w=t.update(y);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,u.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),_.mapPass===null?_.mapPass=new Tn(s.x,s.y,{format:ro,type:Fn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),p.uniforms.shadow_pass.value=_.map.depthTexture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(g,null,w,p,y,null),u.uniforms.shadow_pass.value=_.mapPass.texture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(g,null,w,u,y,null)}function E(_,g,w,C){let A=null,D=w.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)A=D;else if(A=w.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=A.uuid,k=g.uuid,W=c[U];W===void 0&&(W={},c[U]=W);let q=W[k];q===void 0&&(q=A.clone(),W[k]=q,g.addEventListener("dispose",T)),A=q}if(A.visible=g.visible,A.wireframe=g.wireframe,C===Ya?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:d[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=n.properties.get(A);U.light=w}return A}function M(_,g,w,C,A,D){if(_.visible===!1)return;if(_.layers.test(A)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&D===Ya)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,_.matrixWorld);let W=t.update(_),q=_.material;if(Array.isArray(q)){let ot=W.groups;for(let Z=0,pt=ot.length;Z<pt;Z++){let P=ot[Z],F=q[P.materialIndex];if(F&&F.visible){let st=E(_,F,C,D);_.onBeforeShadow(n,_,g,w,W,st,P),n.renderBufferDirect(w,null,W,st,_,P),_.onAfterShadow(n,_,g,w,W,st,P)}}}else if(q.visible){let ot=E(_,q,C,D);_.onBeforeShadow(n,_,g,w,W,ot,null),n.renderBufferDirect(w,null,W,ot,_,null),_.onAfterShadow(n,_,g,w,W,ot,null)}}let k=_.children;for(let W=0,q=k.length;W<q;W++)M(k[W],g,w,C,A,D)}function T(_){_.target.removeEventListener("dispose",T);for(let w in c){let C=c[w],A=_.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function OA(n,t){function e(){let z=!1,lt=new hn,At=null,N=new hn(0,0,0,0);return{setMask:function(H){At!==H&&!z&&(n.colorMask(H,H,H,H),At=H)},setLocked:function(H){z=H},setClear:function(H,G,nt,J,xt){xt===!0&&(H*=J,G*=J,nt*=J),lt.set(H,G,nt,J),N.equals(lt)===!1&&(n.clearColor(H,G,nt,J),N.copy(lt))},reset:function(){z=!1,At=null,N.set(-1,0,0,0)}}}function i(){let z=!1,lt=!1,At=null,N=null,H=null;return{setReversed:function(G){if(lt!==G){let nt=t.get("EXT_clip_control");G?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),lt=G;let J=H;H=null,this.setClear(J)}},getReversed:function(){return lt},setTest:function(G){G?ct(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(G){At!==G&&!z&&(n.depthMask(G),At=G)},setFunc:function(G){if(lt&&(G=q1[G]),N!==G){switch(G){case Uu:n.depthFunc(n.NEVER);break;case Ou:n.depthFunc(n.ALWAYS);break;case ku:n.depthFunc(n.LESS);break;case Da:n.depthFunc(n.LEQUAL);break;case Bu:n.depthFunc(n.EQUAL);break;case zu:n.depthFunc(n.GEQUAL);break;case Hu:n.depthFunc(n.GREATER);break;case Gu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}N=G}},setLocked:function(G){z=G},setClear:function(G){H!==G&&(H=G,lt&&(G=1-G),n.clearDepth(G))},reset:function(){z=!1,At=null,N=null,H=null,lt=!1}}}function s(){let z=!1,lt=null,At=null,N=null,H=null,G=null,nt=null,J=null,xt=null;return{setTest:function(mt){z||(mt?ct(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(mt){lt!==mt&&!z&&(n.stencilMask(mt),lt=mt)},setFunc:function(mt,Tt,Pt){(At!==mt||N!==Tt||H!==Pt)&&(n.stencilFunc(mt,Tt,Pt),At=mt,N=Tt,H=Pt)},setOp:function(mt,Tt,Pt){(G!==mt||nt!==Tt||J!==Pt)&&(n.stencilOp(mt,Tt,Pt),G=mt,nt=Tt,J=Pt)},setLocked:function(mt){z=mt},setClear:function(mt){xt!==mt&&(n.clearStencil(mt),xt=mt)},reset:function(){z=!1,lt=null,At=null,N=null,H=null,G=null,nt=null,J=null,xt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},d={},p={},u=new WeakMap,f=[],y=null,m=!1,x=null,v=null,E=null,M=null,T=null,_=null,g=null,w=new wt(0,0,0),C=0,A=!1,D=null,U=null,k=null,W=null,q=null,ot=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,pt=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(P)[1]),Z=pt>=1):P.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),Z=pt>=2);let F=null,st={},R=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),$=new hn().fromArray(R),K=new hn().fromArray(j);function _t(z,lt,At,N){let H=new Uint8Array(4),G=n.createTexture();n.bindTexture(z,G),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let nt=0;nt<At;nt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,N,0,n.RGBA,n.UNSIGNED_BYTE,H):n.texImage2D(lt+nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,H);return G}let at={};at[n.TEXTURE_2D]=_t(n.TEXTURE_2D,n.TEXTURE_2D,1),at[n.TEXTURE_CUBE_MAP]=_t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[n.TEXTURE_2D_ARRAY]=_t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),at[n.TEXTURE_3D]=_t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(n.DEPTH_TEST),o.setFunc(Da),Ot(!1),Jt(Sm),ct(n.CULL_FACE),Dt(mr);function ct(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function Et(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function It(z,lt){return z===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===lt&&p[n.READ_FRAMEBUFFER]===lt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,lt),p[n.DRAW_FRAMEBUFFER]=lt,p[n.READ_FRAMEBUFFER]=lt,!0):p[z]===lt?!1:(n.bindFramebuffer(z,lt),p[z]=lt,!0)}function Rt(z){return z===n.FRAMEBUFFER&&(z=n.DRAW_FRAMEBUFFER),p[z]||null}function kt(z,lt){let At=f,N=!1;if(z){At=u.get(lt),At===void 0&&(At=[],u.set(lt,At));let H=z.textures;if(At.length!==H.length||At[0]!==n.COLOR_ATTACHMENT0){for(let G=0,nt=H.length;G<nt;G++)At[G]=n.COLOR_ATTACHMENT0+G;At.length=H.length,N=!0}}else At[0]!==n.BACK&&(At[0]=n.BACK,N=!0);N&&n.drawBuffers(At)}function re(z){return y!==z?(n.useProgram(z),y=z,!0):!1}let Mt={[Fo]:n.FUNC_ADD,[g1]:n.FUNC_SUBTRACT,[x1]:n.FUNC_REVERSE_SUBTRACT};Mt[y1]=n.MIN,Mt[v1]=n.MAX;let Lt={[_1]:n.ZERO,[M1]:n.ONE,[b1]:n.SRC_COLOR,[Tm]:n.SRC_ALPHA,[R1]:n.SRC_ALPHA_SATURATE,[T1]:n.DST_COLOR,[w1]:n.DST_ALPHA,[S1]:n.ONE_MINUS_SRC_COLOR,[Am]:n.ONE_MINUS_SRC_ALPHA,[A1]:n.ONE_MINUS_DST_COLOR,[E1]:n.ONE_MINUS_DST_ALPHA,[C1]:n.CONSTANT_COLOR,[I1]:n.ONE_MINUS_CONSTANT_COLOR,[P1]:n.CONSTANT_ALPHA,[L1]:n.ONE_MINUS_CONSTANT_ALPHA};function Dt(z,lt,At,N,H,G,nt,J,xt,mt){if(z===mr){m===!0&&(Et(n.BLEND),m=!1);return}if(m===!1&&(ct(n.BLEND),m=!0),z!==m1){if(z!==x||mt!==A){if((v!==Fo||T!==Fo)&&(n.blendEquation(n.FUNC_ADD),v=Fo,T=Fo),mt)switch(z){case io:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nn:n.blendFunc(n.ONE,n.ONE);break;case wm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Em:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ue("WebGLState: Invalid blending: ",z);break}else switch(z){case io:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wm:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Em:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",z);break}E=null,M=null,_=null,g=null,w.set(0,0,0),C=0,x=z,A=mt}return}H=H||lt,G=G||At,nt=nt||N,(lt!==v||H!==T)&&(n.blendEquationSeparate(Mt[lt],Mt[H]),v=lt,T=H),(At!==E||N!==M||G!==_||nt!==g)&&(n.blendFuncSeparate(Lt[At],Lt[N],Lt[G],Lt[nt]),E=At,M=N,_=G,g=nt),(J.equals(w)===!1||xt!==C)&&(n.blendColor(J.r,J.g,J.b,xt),w.copy(J),C=xt),x=z,A=!1}function Ht(z,lt){z.side===He?Et(n.CULL_FACE):ct(n.CULL_FACE);let At=z.side===Dn;lt&&(At=!At),Ot(At),z.blending===io&&z.transparent===!1?Dt(mr):Dt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let N=z.stencilWrite;a.setTest(N),N&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Qt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(z){D!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),D=z)}function Jt(z){z!==f1?(ct(n.CULL_FACE),z!==U&&(z===Sm?n.cullFace(n.BACK):z===d1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),U=z}function Gt(z){z!==k&&(Z&&n.lineWidth(z),k=z)}function Qt(z,lt,At){z?(ct(n.POLYGON_OFFSET_FILL),(W!==lt||q!==At)&&(W=lt,q=At,o.getReversed()&&(lt=-lt,At=-At),n.polygonOffset(lt,At))):Et(n.POLYGON_OFFSET_FILL)}function Ee(z){z?ct(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function Te(z){z===void 0&&(z=n.TEXTURE0+ot-1),F!==z&&(n.activeTexture(z),F=z)}function tt(z,lt,At){At===void 0&&(F===null?At=n.TEXTURE0+ot-1:At=F);let N=st[At];N===void 0&&(N={type:void 0,texture:void 0},st[At]=N),(N.type!==z||N.texture!==lt)&&(F!==At&&(n.activeTexture(At),F=At),n.bindTexture(z,lt||at[z]),N.type=z,N.texture=lt)}function dn(){let z=st[F];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ye(){try{n.compressedTexImage2D(...arguments)}catch(z){ue("WebGLState:",z)}}function Ke(){try{n.compressedTexImage3D(...arguments)}catch(z){ue("WebGLState:",z)}}function Ft(){try{n.texSubImage2D(...arguments)}catch(z){ue("WebGLState:",z)}}function je(){try{n.texSubImage3D(...arguments)}catch(z){ue("WebGLState:",z)}}function Zt(){try{n.compressedTexSubImage2D(...arguments)}catch(z){ue("WebGLState:",z)}}function le(){try{n.compressedTexSubImage3D(...arguments)}catch(z){ue("WebGLState:",z)}}function B(){try{n.texStorage2D(...arguments)}catch(z){ue("WebGLState:",z)}}function b(){try{n.texStorage3D(...arguments)}catch(z){ue("WebGLState:",z)}}function O(){try{n.texImage2D(...arguments)}catch(z){ue("WebGLState:",z)}}function Y(){try{n.texImage3D(...arguments)}catch(z){ue("WebGLState:",z)}}function Q(z){return d[z]!==void 0?d[z]:n.getParameter(z)}function ft(z,lt){d[z]!==lt&&(n.pixelStorei(z,lt),d[z]=lt)}function gt(z){$.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),$.copy(z))}function rt(z){K.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),K.copy(z))}function it(z,lt){let At=c.get(lt);At===void 0&&(At=new WeakMap,c.set(lt,At));let N=At.get(z);N===void 0&&(N=n.getUniformBlockIndex(lt,z.name),n.uniformBlockBinding(lt,N,N),At.set(z,N))}function bt(z,lt,At){let H=c.get(lt).get(z);l[H]!==At&&(n.bindBufferBase(n.UNIFORM_BUFFER,H,At),l[H]=At)}function Ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},F=null,st={},p={},l={},u=new WeakMap,f=[],y=null,m=!1,x=null,v=null,E=null,M=null,T=null,_=null,g=null,w=new wt(0,0,0),C=0,A=!1,D=null,U=null,k=null,W=null,q=null,$.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:Et,bindFramebuffer:It,getBoundFramebuffer:Rt,drawBuffers:kt,useProgram:re,setBlending:Dt,setMaterial:Ht,setFlipSided:Ot,setCullFace:Jt,setLineWidth:Gt,setPolygonOffset:Qt,setScissorTest:Ee,activeTexture:Te,bindTexture:tt,unbindTexture:dn,compressedTexImage2D:ye,compressedTexImage3D:Ke,texImage2D:O,texImage3D:Y,pixelStorei:ft,getParameter:Q,updateUBOMapping:it,uniformBlockBinding:bt,texStorage2D:B,texStorage3D:b,texSubImage2D:Ft,texSubImage3D:je,compressedTexSubImage2D:Zt,compressedTexSubImage3D:le,scissor:gt,viewport:rt,reset:Ct}}function kA(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,d=new Set,p,u=new WeakMap,f=new Set,y=new FinalizationRegistry(B=>f.delete(B)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(B,b){return m?new OffscreenCanvas(B,b):ec("canvas")}function v(B,b,O){let Y=1,Q=le(B);if((Q.width>O||Q.height>O)&&(Y=O/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ft=Math.floor(Y*Q.width),gt=Math.floor(Y*Q.height);p===void 0&&(p=x(ft,gt));let rt=b?x(ft,gt):p;return rt.width=ft,rt.height=gt,rt.getContext("2d").drawImage(B,0,0,ft,gt),ce("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ft+"x"+gt+")."),rt}else return"data"in B&&ce("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),B;return B}function E(B){return B.type===Fi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function M(B){n.generateMipmap(B)}function T(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(B,b,O,Y,Q,ft=!1){if(B!==null){if(n[B]!==void 0)return n[B];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let gt;Y&&(gt=t.get("EXT_texture_norm16"),gt||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=b;if(b===n.RED&&(O===n.FLOAT&&(rt=n.R32F),O===n.HALF_FLOAT&&(rt=n.R16F),O===n.UNSIGNED_BYTE&&(rt=n.R8),O===n.UNSIGNED_SHORT&&gt&&(rt=gt.R16_EXT),O===n.SHORT&&gt&&(rt=gt.R16_SNORM_EXT)),b===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(rt=n.R8UI),O===n.UNSIGNED_SHORT&&(rt=n.R16UI),O===n.UNSIGNED_INT&&(rt=n.R32UI),O===n.BYTE&&(rt=n.R8I),O===n.SHORT&&(rt=n.R16I),O===n.INT&&(rt=n.R32I)),b===n.RG&&(O===n.FLOAT&&(rt=n.RG32F),O===n.HALF_FLOAT&&(rt=n.RG16F),O===n.UNSIGNED_BYTE&&(rt=n.RG8),O===n.UNSIGNED_SHORT&&gt&&(rt=gt.RG16_EXT),O===n.SHORT&&gt&&(rt=gt.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(rt=n.RG8UI),O===n.UNSIGNED_SHORT&&(rt=n.RG16UI),O===n.UNSIGNED_INT&&(rt=n.RG32UI),O===n.BYTE&&(rt=n.RG8I),O===n.SHORT&&(rt=n.RG16I),O===n.INT&&(rt=n.RG32I)),b===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),O===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),O===n.UNSIGNED_INT&&(rt=n.RGB32UI),O===n.BYTE&&(rt=n.RGB8I),O===n.SHORT&&(rt=n.RGB16I),O===n.INT&&(rt=n.RGB32I)),b===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),O===n.UNSIGNED_INT&&(rt=n.RGBA32UI),O===n.BYTE&&(rt=n.RGBA8I),O===n.SHORT&&(rt=n.RGBA16I),O===n.INT&&(rt=n.RGBA32I)),b===n.RGB&&(O===n.UNSIGNED_SHORT&&gt&&(rt=gt.RGB16_EXT),O===n.SHORT&&gt&&(rt=gt.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),b===n.RGBA){let it=ft?tc:Fe.getTransfer(Q);O===n.FLOAT&&(rt=n.RGBA32F),O===n.HALF_FLOAT&&(rt=n.RGBA16F),O===n.UNSIGNED_BYTE&&(rt=it===Qe?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&gt&&(rt=gt.RGBA16_EXT),O===n.SHORT&&gt&&(rt=gt.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function g(B,b){let O;return B?b===null||b===Ts||b===ko?O=n.DEPTH24_STENCIL8:b===Fi?O=n.DEPTH32F_STENCIL8:b===Za&&(O=n.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ts||b===ko?O=n.DEPTH_COMPONENT24:b===Fi?O=n.DEPTH_COMPONENT32F:b===Za&&(O=n.DEPTH_COMPONENT16),O}function w(B,b){return E(B)===!0||B.isFramebufferTexture&&B.minFilter!==En&&B.minFilter!==Li?Math.log2(Math.max(b.width,b.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?b.mipmaps.length:1}function C(B){let b=new WeakRef(B);i.get(B).__ref=b,f.add(b),y.register(B,b,b)}function A(B){let b=i.get(B).__ref;b!==void 0&&(f.delete(b),y.unregister(b))}function D(B){k(B.target)}function U(B){W(B.target)}function k(B){B.removeEventListener("dispose",D),A(B),ot(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&d.delete(B)}function W(B){B.removeEventListener("dispose",U),A(B),pt(B)}function q(){for(let B of f){let b=B.deref();b!==void 0&&(b.isRenderTarget===!0?W(b):k(b))}f.clear(),d.clear()}function ot(B){let b=i.get(B);if(b.__webglInit===void 0)return;let O=B.source,Y=u.get(O);if(Y){let Q=Y[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&Z(B),Object.keys(Y).length===0&&u.delete(O)}i.remove(B)}function Z(B){let b=i.get(B);n.deleteTexture(b.__webglTexture);let O=B.source,Y=u.get(O);delete Y[b.__cacheKey],o.memory.textures--}function pt(B){let b=i.get(B);b.__depthDisposeCallback&&b.__depthDisposeCallback();let O=B.depthTexture;if(O&&O.renderTarget===B&&k(O),B.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let ft=0;ft<b.__webglFramebuffer[Q].length;ft++)n.deleteFramebuffer(b.__webglFramebuffer[Q][ft]);else n.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[Q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Y=B.textures;for(let Q=0,ft=Y.length;Q<ft;Q++){let gt=i.get(Y[Q]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),o.memory.textures--),i.remove(Y[Q])}i.remove(B)}let P=0;function F(){P=0}function st(){return P}function R(B){P=B}function j(){let B=P;return B>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,B}function $(B){let b=[];return b.push(B.wrapS),b.push(B.wrapT),b.push(B.wrapR||0),b.push(B.magFilter),b.push(B.minFilter),b.push(B.anisotropy),b.push(B.internalFormat),b.push(B.format),b.push(B.type),b.push(B.generateMipmaps),b.push(B.mipmapsAutoUpdate),b.push(B.premultiplyAlpha),b.push(B.flipY),b.push(B.unpackAlignment),b.push(B.colorSpace),b.join()}function K(B,b){let O=i.get(B);if(B.isVideoTexture&&je(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&O.__version!==B.version){let Y=B.image;if(Y===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(O,B,b);return}}else B.isExternalTexture&&(O.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+b)}function _t(B,b){let O=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&O.__version!==B.version){Dt(O,B,b);return}else B.isExternalTexture&&(O.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+b)}function at(B,b){let O=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&O.__version!==B.version){Dt(O,B,b);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+b)}function ct(B,b){let O=i.get(B);if(B.version>0&&O.__version!==B.version){Ht(O,B,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+b)}let Et={[Xr]:n.REPEAT,[Gs]:n.CLAMP_TO_EDGE,[Vu]:n.MIRRORED_REPEAT},It={[En]:n.NEAREST,[yf]:n.NEAREST_MIPMAP_NEAREST,[Cm]:n.NEAREST_MIPMAP_LINEAR,[Li]:n.LINEAR,[F1]:n.LINEAR_MIPMAP_NEAREST,[Oo]:n.LINEAR_MIPMAP_LINEAR},Rt={[B1]:n.NEVER,[km]:n.ALWAYS,[z1]:n.LESS,[Um]:n.LEQUAL,[H1]:n.EQUAL,[Om]:n.GEQUAL,[G1]:n.GREATER,[V1]:n.NOTEQUAL};function kt(B,b){let O=b.magFilter,Y=b.minFilter;if(b.type===Fi&&b.format!==Ws&&b.format!==Zs&&t.has("OES_texture_float_linear")===!1&&((O!==En||Y!==En&&Y!==yf)&&as("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=En,Y=Y!==En&&Y!==Li&&b.mipmaps.length>0?yf:En),n.texParameteri(B,n.TEXTURE_WRAP_S,Et[b.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,Et[b.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,Et[b.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,It[O]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,It[Y]),b.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,Rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===En||b.minFilter!==Cm&&b.minFilter!==Oo||b.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function re(B,b){let O=!1;B.__webglInit===void 0&&(B.__webglInit=!0,b.addEventListener("dispose",D),C(b));let Y=b.source,Q=u.get(Y);Q===void 0&&(Q={},u.set(Y,Q));let ft=$(b);if(ft!==B.__cacheKey){Q[ft]===void 0&&(Q[ft]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Q[ft].usedTimes++;let gt=Q[B.__cacheKey];gt!==void 0&&(Q[B.__cacheKey].usedTimes--,gt.usedTimes===0&&Z(b)),B.__cacheKey=ft,B.__webglTexture=Q[ft].texture}return O}function Mt(B,b,O){return Math.floor(Math.floor(B/O)/b)}function Lt(B,b,O,Y){let ft=B.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,O,Y,b.data);else{ft.sort((Ct,z)=>Ct.start-z.start);let gt=0;for(let Ct=1;Ct<ft.length;Ct++){let z=ft[gt],lt=ft[Ct],At=z.start+z.count,N=Mt(lt.start,b.width,4),H=Mt(z.start,b.width,4);lt.start<=At+1&&N===H&&Mt(lt.start+lt.count-1,b.width,4)===N?z.count=Math.max(z.count,lt.start+lt.count-z.start):(++gt,ft[gt]=lt)}ft.length=gt+1;let rt=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),bt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Ct=0,z=ft.length;Ct<z;Ct++){let lt=ft[Ct],At=Math.floor(lt.start/4),N=Math.ceil(lt.count/4),H=At%b.width,G=Math.floor(At/b.width),nt=N,J=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,H),e.pixelStorei(n.UNPACK_SKIP_ROWS,G),e.texSubImage2D(n.TEXTURE_2D,0,H,G,nt,J,O,Y,b.data)}B.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,rt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function Dt(B,b,O){let Y=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=n.TEXTURE_3D);let Q=re(B,b),ft=b.source;e.bindTexture(Y,B.__webglTexture,n.TEXTURE0+O);let gt=i.get(ft);if(ft.version!==gt.__version||Q===!0){if(e.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let J=Fe.getPrimaries(Fe.workingColorSpace),xt=b.colorSpace===xr?null:Fe.getPrimaries(b.colorSpace),mt=b.colorSpace===xr||J===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let it=v(b.image,!1,s.maxTextureSize);it=Zt(b,it);let bt=r.convert(b.format,b.colorSpace),Ct=r.convert(b.type),z=_(b.internalFormat,bt,Ct,b.normalized,b.colorSpace,b.isVideoTexture);kt(Y,b);let lt,At=b.mipmaps,N=b.isVideoTexture!==!0,H=gt.__version===void 0||Q===!0,G=ft.dataReady,nt=w(b,it);if(b.isDepthTexture)z=g(b.format===Zs,b.type),H&&(N?e.texStorage2D(n.TEXTURE_2D,1,z,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,z,it.width,it.height,0,bt,Ct,null));else if(b.isDataTexture)if(At.length>0){N&&H&&e.texStorage2D(n.TEXTURE_2D,nt,z,At[0].width,At[0].height);for(let J=0,xt=At.length;J<xt;J++)lt=At[J],N?G&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,lt.width,lt.height,bt,Ct,lt.data):e.texImage2D(n.TEXTURE_2D,J,z,lt.width,lt.height,0,bt,Ct,lt.data);b.generateMipmaps=!1}else N?(H&&e.texStorage2D(n.TEXTURE_2D,nt,z,it.width,it.height),G&&Lt(b,it,bt,Ct)):e.texImage2D(n.TEXTURE_2D,0,z,it.width,it.height,0,bt,Ct,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){N&&H&&e.texStorage3D(n.TEXTURE_2D_ARRAY,nt,z,At[0].width,At[0].height,it.depth);for(let J=0,xt=At.length;J<xt;J++)if(lt=At[J],b.format!==As)if(bt!==null)if(N){if(G)if(b.layerUpdates.size>0){let mt=Ym(lt.width,lt.height,b.format,b.type);for(let Tt of b.layerUpdates){let Pt=lt.data.subarray(Tt*mt/lt.data.BYTES_PER_ELEMENT,(Tt+1)*mt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,Tt,lt.width,lt.height,1,bt,Pt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,lt.width,lt.height,it.depth,bt,lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,z,lt.width,lt.height,it.depth,0,lt.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?G&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,lt.width,lt.height,it.depth,bt,Ct,lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,z,lt.width,lt.height,it.depth,0,bt,Ct,lt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{N&&H&&e.texStorage2D(n.TEXTURE_2D,nt,z,At[0].width,At[0].height);for(let J=0,xt=At.length;J<xt;J++)lt=At[J],b.format!==As?bt!==null?N?G&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,lt.width,lt.height,bt,lt.data):e.compressedTexImage2D(n.TEXTURE_2D,J,z,lt.width,lt.height,0,lt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?G&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,lt.width,lt.height,bt,Ct,lt.data):e.texImage2D(n.TEXTURE_2D,J,z,lt.width,lt.height,0,bt,Ct,lt.data)}else if(b.isDataArrayTexture)if(N){if(H&&e.texStorage3D(n.TEXTURE_2D_ARRAY,nt,z,it.width,it.height,it.depth),G)if(b.layerUpdates.size>0){let J=Ym(it.width,it.height,b.format,b.type);for(let xt of b.layerUpdates){let mt=it.data.subarray(xt*J/it.data.BYTES_PER_ELEMENT,(xt+1)*J/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xt,it.width,it.height,1,bt,Ct,mt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,bt,Ct,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,z,it.width,it.height,it.depth,0,bt,Ct,it.data);else if(b.isData3DTexture)N?(H&&e.texStorage3D(n.TEXTURE_3D,nt,z,it.width,it.height,it.depth),G&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,bt,Ct,it.data)):e.texImage3D(n.TEXTURE_3D,0,z,it.width,it.height,it.depth,0,bt,Ct,it.data);else if(b.isFramebufferTexture){if(H)if(N)e.texStorage2D(n.TEXTURE_2D,nt,z,it.width,it.height);else{let J=it.width,xt=it.height;for(let mt=0;mt<nt;mt++)e.texImage2D(n.TEXTURE_2D,mt,z,J,xt,0,bt,Ct,null),J>>=1,xt>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let J=n.canvas;if(J.getAttribute("content")!=="drawable"&&J.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==J){J.appendChild(it),d.add(b),J.onpaint=Pt=>{let ne=Pt.changedElements;for(let Oe of d)ne.includes(Oe.image)&&(Oe.needsUpdate=!0)},J.requestPaint();return}let xt;try{xt=J.getElementImageDefaultSize(it)}catch(Pt){if(Pt.name!=="InvalidStateError")throw Pt;J.requestPaint();return}let mt=Math.ceil(xt.width),Tt=Math.ceil(xt.height);if(mt===0||Tt===0)return;(H||B.__width!==mt||B.__height!==Tt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,mt,Tt,0,n.RGBA,n.UNSIGNED_BYTE,null),B.__width=mt,B.__height=Tt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,it,{width:mt,height:Tt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(At.length>0){if(N&&H){let J=le(At[0]);e.texStorage2D(n.TEXTURE_2D,nt,z,J.width,J.height)}for(let J=0,xt=At.length;J<xt;J++)lt=At[J],N?G&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,bt,Ct,lt):e.texImage2D(n.TEXTURE_2D,J,z,bt,Ct,lt);b.generateMipmaps=!1}else if(N){if(H){let J=le(it);e.texStorage2D(n.TEXTURE_2D,nt,z,J.width,J.height)}G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Ct,it)}else e.texImage2D(n.TEXTURE_2D,0,z,bt,Ct,it);E(b)&&b.mipmapsAutoUpdate===!0&&M(Y),gt.__version=ft.version,b.onUpdate&&b.onUpdate(b)}B.__version=b.version}function Ht(B,b,O){if(b.image.length!==6)return;let Y=re(B,b),Q=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+O);let ft=i.get(Q);if(Q.version!==ft.__version||Y===!0){e.activeTexture(n.TEXTURE0+O);let gt=Fe.getPrimaries(Fe.workingColorSpace),rt=b.colorSpace===xr?null:Fe.getPrimaries(b.colorSpace),it=b.colorSpace===xr||gt===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let bt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ct=b.image[0]&&b.image[0].isDataTexture,z=[];for(let Tt=0;Tt<6;Tt++)!bt&&!Ct?z[Tt]=v(b.image[Tt],!0,s.maxCubemapSize):z[Tt]=Ct?b.image[Tt].image:b.image[Tt],z[Tt]=Zt(b,z[Tt]);let lt=z[0],At=r.convert(b.format,b.colorSpace),N=r.convert(b.type),H=_(b.internalFormat,At,N,b.normalized,b.colorSpace),G=b.isVideoTexture!==!0,nt=ft.__version===void 0||Y===!0,J=Q.dataReady,xt=w(b,lt);kt(n.TEXTURE_CUBE_MAP,b);let mt;if(b.isDepthTexture){if(H=g(b.format===Zs,b.type),nt)if(G)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,H,lt.width,lt.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,H,lt.width,lt.height,0,At,N,null)}else if(bt){G&&nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,H,lt.width,lt.height);for(let Tt=0;Tt<6;Tt++){mt=z[Tt].mipmaps;for(let Pt=0;Pt<mt.length;Pt++){let ne=mt[Pt];b.format!==As?At!==null?G?J&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pt,0,0,ne.width,ne.height,At,ne.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pt,H,ne.width,ne.height,0,ne.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?J&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pt,0,0,ne.width,ne.height,At,N,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pt,H,ne.width,ne.height,0,At,N,ne.data)}}}else{if(mt=b.mipmaps,G&&nt){mt.length>0&&xt++;let Tt=le(z[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,H,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Ct){G?J&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,z[Tt].width,z[Tt].height,At,N,z[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,H,z[Tt].width,z[Tt].height,0,At,N,z[Tt].data);for(let Pt=0;Pt<mt.length;Pt++){let Oe=mt[Pt].image[Tt].image;G?J&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pt+1,0,0,Oe.width,Oe.height,At,N,Oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pt+1,H,Oe.width,Oe.height,0,At,N,Oe.data)}}else{G?J&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,At,N,z[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,H,At,N,z[Tt]);for(let Pt=0;Pt<mt.length;Pt++){let ne=mt[Pt];G?J&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pt+1,0,0,At,N,ne.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pt+1,H,At,N,ne.image[Tt])}}}E(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ft.__version=Q.version,b.onUpdate&&b.onUpdate(b)}B.__version=b.version}function Ot(B,b,O,Y,Q,ft){let gt=r.convert(O.format,O.colorSpace),rt=r.convert(O.type),it=_(O.internalFormat,gt,rt,O.normalized,O.colorSpace),bt=i.get(b),Ct=i.get(O);if(Ct.__renderTarget=b,!bt.__hasExternalTextures){let z=Math.max(1,b.width>>ft),lt=Math.max(1,b.height>>ft);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,ft,it,z,lt,b.depth,0,gt,rt,null):e.texImage2D(Q,ft,it,z,lt,0,gt,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),Ft(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Q,Ct.__webglTexture,0,Ke(b)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Q,Ct.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(B,b,O){if(n.bindRenderbuffer(n.RENDERBUFFER,B),b.depthBuffer){let Y=b.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,ft=g(b.stencilBuffer,Q),gt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ft(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke(b),ft,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke(b),ft,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ft,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,B)}else{let Y=b.textures;for(let Q=0;Q<Y.length;Q++){let ft=Y[Q],gt=r.convert(ft.format,ft.colorSpace),rt=r.convert(ft.type),it=_(ft.internalFormat,gt,rt,ft.normalized,ft.colorSpace);Ft(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke(b),it,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke(b),it,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,it,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(B,b,O){let Y=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(b.depthTexture);Q.__renderTarget=b;let ft=Y?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||ft.width!==b.width||ft.height!==b.height)&&(ft.width=b.width,ft.height=b.height,b.depthTexture.needsUpdate=!0),Y?ct(b.depthTexture,0):K(b.depthTexture,0);let gt=Q.__webglTexture,rt=Ke(b),it=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,bt=b.depthTexture.format===Zs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ws)Ft(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,it,gt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,bt,it,gt,0);else if(b.depthTexture.format===Zs)Ft(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,it,gt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,bt,it,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(B){let b=i.get(B),O=B.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==B.depthTexture){let Y=B.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=Y}if(B.depthTexture&&!b.__autoAllocateDepthBuffer)if(O)for(let Y=0;Y<6;Y++)Gt(b.__webglFramebuffer[Y],B,Y);else B.texture.mipmaps.length>0?Gt(b.__webglFramebuffer[0],B,0):Gt(b.__webglFramebuffer,B,0);else if(O){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=n.createRenderbuffer(),Jt(b.__webglDepthbuffer[Y],B,!1);else{let Q=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ft)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Jt(b.__webglDepthbuffer,B,!1);else{let Q=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(B,b,O){let Y=i.get(B);b!==void 0&&Ot(Y.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Qt(B)}function Te(B){let b=B.texture,O=i.get(B),Y=i.get(b);B.addEventListener("dispose",U),C(B);let Q=B.textures,ft=B.isWebGLCubeRenderTarget===!0,gt=Q.length>1;if(gt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=b.version,o.memory.textures++),ft){O.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(b.mipmaps.length>0){O.__webglFramebuffer[rt]=[];for(let it=0;it<b.mipmaps.length;it++)O.__webglFramebuffer[rt][it]=n.createFramebuffer()}else O.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(b.mipmaps.length>0){O.__webglFramebuffer=[];for(let rt=0;rt<b.mipmaps.length;rt++)O.__webglFramebuffer[rt]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(gt)for(let rt=0,it=Q.length;rt<it;rt++){let bt=i.get(Q[rt]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&Ft(B)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let rt=0;rt<Q.length;rt++){let it=Q[rt];O.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[rt]);let bt=r.convert(it.format,it.colorSpace),Ct=r.convert(it.type),z=_(it.internalFormat,bt,Ct,it.normalized,it.colorSpace,B.isXRRenderTarget===!0),lt=Ke(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,z,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,O.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Jt(O.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),kt(n.TEXTURE_CUBE_MAP,b);for(let rt=0;rt<6;rt++)if(b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)Ot(O.__webglFramebuffer[rt][it],B,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,it);else Ot(O.__webglFramebuffer[rt],B,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);E(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let rt=0,it=Q.length;rt<it;rt++){let bt=Q[rt],Ct=i.get(bt),z=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(z=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(z,Ct.__webglTexture),kt(z,bt),Ot(O.__webglFramebuffer,B,bt,n.COLOR_ATTACHMENT0+rt,z,0),E(bt)&&M(z)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(rt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),kt(rt,b),b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)Ot(O.__webglFramebuffer[it],B,b,n.COLOR_ATTACHMENT0,rt,it);else Ot(O.__webglFramebuffer,B,b,n.COLOR_ATTACHMENT0,rt,0);E(b)?M(rt):b.mipmaps.length>0&&n.texParameteri(rt,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&Qt(B)}function tt(B){let b=B.textures;for(let O=0,Y=b.length;O<Y;O++){let Q=b[O];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let ft=T(B),gt=i.get(Q).__webglTexture;e.bindTexture(ft,gt),M(ft),e.unbindTexture()}}}let dn=[];function ye(B){if(B.samples>0){if(Ft(B)===!1){let b=B.textures,O=B.width,Y=B.height,Q=n.COLOR_BUFFER_BIT,ft=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(B),rt=b.length>1;if(rt)for(let bt=0;bt<b.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let bt=0;bt<b.length;bt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[bt]);let Ct=i.get(b[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ct,0)}n.blitFramebuffer(0,0,O,Y,0,0,O,Y,Q,n.NEAREST),l===!0&&(dn.length=0,dn.push(n.COLOR_ATTACHMENT0+bt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&dn.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let bt=0;bt<b.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[bt]);let Ct=i.get(b[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,Ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let b=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Ke(B){return Math.min(s.maxSamples,B.samples)}function Ft(B){let b=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function je(B){let b=o.render.frame;h.get(B)!==b&&(h.set(B,b),B.update())}function Zt(B,b){let O=B.colorSpace,Y=B.format,Q=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||O!==Ql&&O!==xr&&(Fe.getTransfer(O)===Qe?(Y!==As||Q!==Xi)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",O)),b}function le(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=F,this.getTextureUnits=st,this.setTextureUnits=R,this.setTexture2D=K,this.setTexture2DArray=_t,this.setTexture3D=at,this.setTextureCube=ct,this.rebindTextures=Ee,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=Ft,this.dispose=q}function BA(n,t){function e(i,s=xr){let r,o=Fe.getTransfer(s);if(i===Xi)return n.UNSIGNED_BYTE;if(i===_f)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Im)return n.BYTE;if(i===Pm)return n.SHORT;if(i===Za)return n.UNSIGNED_SHORT;if(i===vf)return n.INT;if(i===Ts)return n.UNSIGNED_INT;if(i===Fi)return n.FLOAT;if(i===Fn)return n.HALF_FLOAT;if(i===Nm)return n.ALPHA;if(i===Fm)return n.RGB;if(i===As)return n.RGBA;if(i===Ws)return n.DEPTH_COMPONENT;if(i===Zs)return n.DEPTH_STENCIL;if(i===bf)return n.RED;if(i===Sf)return n.RED_INTEGER;if(i===ro)return n.RG;if(i===wf)return n.RG_INTEGER;if(i===Ef)return n.RGBA_INTEGER;if(i===kc||i===Bc||i===zc||i===Hc)if(o===Qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===kc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===kc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tf||i===Af||i===Rf||i===Cf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Tf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Af)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===If||i===Pf||i===Lf||i===Df||i===Nf||i===Gc||i===Ff)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===If||i===Pf)return o===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lf)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Df)return r.COMPRESSED_R11_EAC;if(i===Nf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Gc)return r.COMPRESSED_RG11_EAC;if(i===Ff)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Uf||i===Of||i===kf||i===Bf||i===zf||i===Hf||i===Gf||i===Vf||i===Wf||i===$f||i===Xf||i===qf||i===Yf||i===Zf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Uf)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Of)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kf)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bf)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zf)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hf)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gf)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vf)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wf)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$f)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xf)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qf)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yf)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zf)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jf||i===Kf||i===jf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Jf)return o===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qf||i===td||i===Vc||i===ed)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===td)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ed)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ko?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var zA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,HA=`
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

}`,s0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new cc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ln({vertexShader:zA,fragmentShader:HA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new Kn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},r0=class extends $s{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,p=null,u=null,f=null,y=typeof XRWebGLBinding<"u",m=new s0,x={},v=e.getContextAttributes(),E=null,M=null,T=[],_=[],g=new St,w=null,C=null,A=new Si;A.viewport=new hn;let D=new Si;D.viewport=new hn;let U=[A,D],k=new gf,W=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let K=T[$];return K===void 0&&(K=new Oa,T[$]=K),K.getTargetRaySpace()},this.getControllerGrip=function($){let K=T[$];return K===void 0&&(K=new Oa,T[$]=K),K.getGripSpace()},this.getHand=function($){let K=T[$];return K===void 0&&(K=new Oa,T[$]=K),K.getHandSpace()};function ot($){let K=_.indexOf($.inputSource);if(K===-1)return;let _t=T[K];_t!==void 0&&(_t.update($.inputSource,$.frame,c||o),_t.dispatchEvent({type:$.type,data:$.inputSource}))}function Z(){s.removeEventListener("select",ot),s.removeEventListener("selectstart",ot),s.removeEventListener("selectend",ot),s.removeEventListener("squeeze",ot),s.removeEventListener("squeezestart",ot),s.removeEventListener("squeezeend",ot),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",pt);for(let $=0;$<T.length;$++){let K=_[$];K!==null&&(_[$]=null,T[$].disconnect(K))}W=null,q=null,m.reset();for(let $ in x)delete x[$];if(t.setRenderTarget(E),u=null,p=null,d=null,s=null,M=null,j.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(g.width,g.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",ot),s.addEventListener("selectstart",ot),s.addEventListener("selectend",ot),s.addEventListener("squeeze",ot),s.addEventListener("squeezestart",ot),s.addEventListener("squeezeend",ot),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",pt),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,at=null,ct=null;v.depth&&(ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=v.stencil?Zs:Ws,at=v.stencil?ko:Ts);let Et={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Et),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Tn(p.textureWidth,p.textureHeight,{format:As,type:Xi,depthTexture:new dr(p.textureWidth,p.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let _t={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Tn(u.framebufferWidth,u.framebufferHeight,{format:As,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function pt($){for(let K=0;K<$.removed.length;K++){let _t=$.removed[K],at=_.indexOf(_t);at>=0&&(_[at]=null,T[at].disconnect(_t))}for(let K=0;K<$.added.length;K++){let _t=$.added[K],at=_.indexOf(_t);if(at===-1){for(let Et=0;Et<T.length;Et++)if(Et>=_.length){_.push(_t),at=Et;break}else if(_[Et]===null){_[Et]=_t,at=Et;break}if(at===-1)break}let ct=T[at];ct&&ct.connect(_t)}}function P($,K){K===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(K.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let K=$.near,_t=$.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),k.near=D.near=A.near=K,k.far=D.far=A.far=_t,(W!==k.near||q!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),W=k.near,q=k.far),k.layers.mask=$.layers.mask|6,A.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let at=$.parent,ct=k.cameras;P(k,at);for(let Et=0;Et<ct.length;Et++)P(ct[Et],at);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),F($,k,at)};function F($,K,_t){_t===null?$.matrix.copy(K.matrixWorld):($.matrix.copy(_t.matrixWorld),$.matrix.invert(),$.matrix.multiply(K.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=To*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function($){l=$,p!==null&&(p.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function($){return x[$]};let st=null;function R($,K){if(h=K.getViewerPose(c||o),f=K,h!==null){let _t=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let at=!1;_t.length!==k.cameras.length&&(k.cameras.length=0,at=!0);for(let Rt=0;Rt<_t.length;Rt++){let kt=_t[Rt],re=null;if(u!==null)re=u.getViewport(kt);else{let Lt=d.getViewSubImage(p,kt);re=Lt.viewport,Rt===0&&(t.setRenderTargetTextures(M,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(M))}let Mt=U[Rt];Mt===void 0&&(Mt=new Si,Mt.layers.enable(Rt),Mt.viewport=new hn,U[Rt]=Mt),Mt.matrix.fromArray(kt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(kt.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(re.x,re.y,re.width,re.height),Rt===0&&(k.matrix.copy(Mt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),at===!0&&k.cameras.push(Mt)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Rt=d.getDepthInformation(_t[0]);Rt&&Rt.isValid&&Rt.texture&&m.init(Rt,s.renderState)}if(ct&&ct.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let Rt=0;Rt<_t.length;Rt++){let kt=_t[Rt].camera;if(kt){let re=x[kt];re||(re=new cc,x[kt]=re);let Mt=d.getCameraImage(kt);re.sourceTexture=Mt}}}}for(let _t=0;_t<T.length;_t++){let at=_[_t],ct=T[_t];at!==null&&ct!==void 0&&ct.update(at,K,c||o)}st&&st($,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),f=null}let j=new Sy;j.setAnimationLoop(R),this.setAnimationLoop=function($){st=$},this.dispose=function(){}}},GA=new Ze,Dy=new ve;Dy.set(-1,0,0,0,1,0,0,0,1);function VA(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,$m(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,v,E,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),p(m,x),x.isMeshPhysicalMaterial&&u(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),f(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),y(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,v,E):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Dn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Dn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=t.get(x),E=v.envMap,M=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(GA.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Dy),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,E){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=E*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function p(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function u(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Dn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let v=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function WA(n,t,e,i){let s={},r={};function o(v,E){let M=E.program;i.uniformBlockBinding(v,M,s[v.id])}function a(v,E){let M=s[v.id];M===void 0&&(f(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let T=E.program;i.updateUBOMapping(v,T);let _=t.render.frame;r[v.id]!==_&&(c(v),r[v.id]=_)}function l(v){let E=n.createBuffer(),M=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],M=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let _=0,g=M.length;_<g;_++){let w=M[_];if(Array.isArray(w))for(let C=0,A=w.length;C<A;C++)h(w[C],_,C,T);else h(w,_,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,E,M,T){if(p(v,E,M,T)===!0){let _=v.__offset,g=v.value;if(Array.isArray(g)){let w=0;for(let C=0;C<g.length;C++){let A=g[C],D=y(A,!0);d(A,v.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,v.__data)}}function d(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function p(v,E,M,T){let _=v.value,g=E+"_"+M;if(Array.isArray(_)){T[g]===void 0&&(T[g]=[]);let w=T[g],C=!1;for(let A=0;A<_.length;A++)u(_[A],w,A)===!0&&(C=!0);return C}return u(_,T,g)}function u(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{let T=E[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function f(v){let E=v.uniforms,M=0,T=16;for(let g=0,w=E.length;g<w;g++){let C=Array.isArray(E[g])?E[g]:[E[g]];for(let A=0,D=C.length;A<D;A++){let U=C[A],k=Array.isArray(U.value)?U.value:[U.value],W=Array.isArray(E[g])||Array.isArray(U.value),q=M;for(let Z=0,pt=k.length;Z<pt;Z++){let P=k[Z],F=y(P,W),st=M%T,R=st%F.boundary,j=st+R;M+=R,j!==0&&T-j<F.storage&&(M+=T-j),Z===0&&(q=M),M+=F.storage}let ot=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new ot((M-q)/Float32Array.BYTES_PER_ELEMENT),U.__offset=q}}let _=M%T;return _>0&&(M+=T-_),v.__size=M,v.__cache={},this}function y(v,E){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let E=v.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var $A=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Js=null;function XA(){return Js===null&&(Js=new oc($A,16,16,ro,Fn),Js.name="DFG_LUT",Js.minFilter=Li,Js.magFilter=Li,Js.wrapS=Gs,Js.wrapT=Gs,Js.generateMipmaps=!1,Js.needsUpdate=!0),Js}var ad=class{constructor(t={}){let{canvas:e=W1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Xi}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let y=u,m=new Set([Ef,wf,Sf]),x=new Set([Xi,Ts,Za,ko,_f,Mf]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,_=null,g=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,U=null,k=null,W=null,q=null;this._outputColorSpace=Hn;let ot=0,Z=0,pt=null,P=-1,F=null,st=new hn,R=new hn,j=null,$=new wt(0),K=0,_t=e.width,at=e.height,ct=1,Et=null,It=null,Rt=new hn(0,0,_t,at),kt=new hn(0,0,_t,at),re=!1,Mt=new Yr,Lt=new Yu,Dt=!1,Ht=!1,Ot=new Ze,Jt=new X,Gt=new hn,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Te(){return pt===null?ct:1}let tt=i;function dn(L,et){return e.getContext(L,et)}let ye,Ke,Ft,je,Zt,le,B,b,O,Y,Q,ft,gt,rt,it,bt,Ct,z,lt,At,N,H,G;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),tt===null){let et="webgl2";if(tt=dn(et,L),tt===null)throw dn(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(L){throw e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),ue("WebGLRenderer: "+L.message),L}function nt(){ye=new i2(tt),ye.init(),N=new BA(tt,ye),Ke=new XT(tt,ye,t,N),Ft=new OA(tt,ye),Ke.reversedDepthBuffer&&p&&Ft.buffers.depth.setReversed(!0),k=tt.createFramebuffer(),W=tt.createFramebuffer(),q=tt.createFramebuffer(),je=new o2(tt),Zt=new SA,le=new kA(tt,ye,Ft,Zt,Ke,N,je),B=new n2(A),b=new rw(tt),H=new WT(tt,b),O=new s2(tt,b,je,H),Y=new l2(tt,O,b,H,je),z=new a2(tt,Ke,le),it=new qT(Zt),Q=new bA(A,B,ye,Ke,H,it),ft=new VA(A,Zt),gt=new EA,rt=new PA(ye),Ct=new VT(A,B,Ft,Y,f,l),bt=new UA(A,Y,Ke),G=new WA(tt,je,Ke,Ft),lt=new $T(tt,ye,je),At=new r2(tt,ye,je),je.programs=Q.programs,A.capabilities=Ke,A.extensions=ye,A.properties=Zt,A.renderLists=gt,A.shadowMap=bt,A.state=Ft,A.info=je}y!==Xi&&(C=new h2(y,e.width,e.height,a,s,r));let J=new r0(A,tt);this.xr=J,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let L=ye.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ye.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(L){L===void 0||L===ct||(ct=L,this.setSize(_t,at,!1))},this.getSize=function(L){return L.set(_t,at)},this.setSize=function(L,et,yt=!0){if(J.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=L,at=et,e.width=Math.floor(L*ct),e.height=Math.floor(et*ct),yt===!0&&(e.style.width=L+"px",e.style.height=et+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,L,et)},this.getDrawingBufferSize=function(L){return L.set(_t*ct,at*ct).floor()},this.setDrawingBufferSize=function(L,et,yt){_t=L,at=et,ct=yt,e.width=Math.floor(L*yt),e.height=Math.floor(et*yt),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,L,et)},this.setEffects=function(L){if(y===Xi){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let et=0;et<L.length;et++)if(L[et].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(st)},this.getViewport=function(L){return L.copy(Rt)},this.setViewport=function(L,et,yt,ht){L.isVector4?Rt.set(L.x,L.y,L.z,L.w):Rt.set(L,et,yt,ht),Ft.viewport(st.copy(Rt).multiplyScalar(Te()).round())},this.getScissor=function(L){return L.copy(kt)},this.setScissor=function(L,et,yt,ht){L.isVector4?kt.set(L.x,L.y,L.z,L.w):kt.set(L,et,yt,ht),Ft.scissor(R.copy(kt).multiplyScalar(Te()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(L){Ft.setScissorTest(re=L)},this.setOpaqueSort=function(L){Et=L},this.setTransparentSort=function(L){It=L},this.getClearColor=function(L){return L.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(L=!0,et=!0,yt=!0){let ht=0;if(L){let ut=!1;if(pt!==null){let Bt=pt.texture.format;ut=m.has(Bt)}if(ut){let Bt=pt.texture.type,Kt=x.has(Bt),zt=Ct.getClearColor(),Xt=Ct.getClearAlpha(),oe=zt.r,ge=zt.g,Be=zt.b;Kt?(v[0]=oe,v[1]=ge,v[2]=Be,v[3]=Xt,tt.clearBufferuiv(tt.COLOR,0,v)):(E[0]=oe,E[1]=ge,E[2]=Be,E[3]=Xt,tt.clearBufferiv(tt.COLOR,0,E))}else ht|=tt.COLOR_BUFFER_BIT}et&&(ht|=tt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),yt&&(ht|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ht!==0&&tt.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),U=L},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),C!==null&&C.dispose(),Ct.dispose(),gt.dispose(),rt.dispose(),le.dispose(),Zt.dispose(),B.dispose(),Y.dispose(),O.dispose(),H.dispose(),G.dispose(),Q.dispose(),J.dispose(),J.removeEventListener("sessionstart",ii),J.removeEventListener("sessionend",si),se.stop()};function xt(L){L.preventDefault(),nc("WebGLRenderer: Context Lost."),D=!0}function mt(){nc("WebGLRenderer: Context Restored."),D=!1;let L=je.autoReset,et=bt.enabled,yt=bt.autoUpdate,ht=bt.needsUpdate,ut=bt.type;nt(),je.autoReset=L,bt.enabled=et,bt.autoUpdate=yt,bt.needsUpdate=ht,bt.type=ut}function Tt(L){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Pt(L){let et=L.target;et.removeEventListener("dispose",Pt),ne(et)}function ne(L){Oe(L),Zt.remove(L)}function Oe(L){let et=Zt.get(L).programs;et!==void 0&&(et.forEach(function(yt){Q.releaseProgram(yt)}),(L.isShaderMaterial||L.isNodeMaterial)&&Q.releaseShaderCache(L))}this.renderBufferDirect=function(L,et,yt,ht,ut,Bt){et===null&&(et=Qt);let Kt=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,zt=Up(L,et,yt,ht,ut);Ft.setMaterial(ht,Kt);let Xt=yt.index,oe=1;if(ht.wireframe===!0){if(Xt=O.getWireframeAttribute(yt),Xt===void 0)return;oe=2}let ge=yt.drawRange,Be=yt.attributes.position,te=ge.start*oe,Ne=(ge.start+ge.count)*oe;Bt!==null&&(te=Math.max(te,Bt.start*oe),Ne=Math.min(Ne,(Bt.start+Bt.count)*oe)),Xt!==null?(te=Math.max(te,0),Ne=Math.min(Ne,Xt.count)):Be!=null&&(te=Math.max(te,0),Ne=Math.min(Ne,Be.count));let Cn=Ne-te;if(Cn<0||Cn===1/0)return;H.setup(ut,ht,zt,yt,Xt);let gn,cn=lt;if(Xt!==null&&(gn=b.get(Xt),cn=At,cn.setIndex(gn)),ut.isMesh)ht.wireframe===!0?(Ft.setLineWidth(ht.wireframeLinewidth*Te()),cn.setMode(tt.LINES)):cn.setMode(tt.TRIANGLES);else if(ut.isLine){let vi=ht.linewidth;vi===void 0&&(vi=1),Ft.setLineWidth(vi*Te()),ut.isLineSegments?cn.setMode(tt.LINES):ut.isLineLoop?cn.setMode(tt.LINE_LOOP):cn.setMode(tt.LINE_STRIP)}else ut.isPoints?cn.setMode(tt.POINTS):ut.isSprite&&cn.setMode(tt.TRIANGLES);if(ut.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))cn.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let vi=ut._multiDrawStarts,jt=ut._multiDrawCounts,Ii=ut._multiDrawCount,en=Xt?b.get(Xt).bytesPerElement:1,vo=Zt.get(ht).currentProgram.getUniforms();for(let _i=0;_i<Ii;_i++)vo.setValue(tt,"_gl_DrawID",_i),cn.render(vi[_i]/en,jt[_i])}else if(ut.isInstancedMesh)cn.renderInstances(te,Cn,ut.count);else if(yt.isInstancedBufferGeometry){let vi=yt._maxInstanceCount!==void 0?yt._maxInstanceCount:1/0,jt=Math.min(yt.instanceCount,vi);cn.renderInstances(te,Cn,jt)}else cn.render(te,Cn)};function yn(L,et,yt,ht){U!==null&&L.isNodeMaterial&&U.setObject(ht,L),Dt===!0&&it.setState(L,yt,!1),L.transparent===!0&&L.side===He&&L.forceSinglePass===!1?(L.side=Dn,L.needsUpdate=!0,Hi(L,et,ht),L.side=no,L.needsUpdate=!0,Hi(L,et,ht),L.side=He):Hi(L,et,ht)}this.compile=function(L,et,yt=null){yt===null&&(yt=L),U!==null&&U.renderStart(L,et,yt),_=rt.get(yt),_.init(et),w.push(_),yt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(et.layers)&&(_.pushLight(ut),ut.castShadow&&_.pushShadow(ut))}),L!==yt&&L.traverseVisible(function(ut){ut.isLight&&ut.layers.test(et.layers)&&(_.pushLight(ut),ut.castShadow&&_.pushShadow(ut))}),_.setupLights(),U!==null&&U.updateLights(_.state.lightsArray),Ht=this.localClippingEnabled,Dt=it.init(this.clippingPlanes,Ht),Dt===!0&&it.setGlobalState(this.clippingPlanes,et),U!==null&&bt.render(_.state.shadowsArray,yt,et);let ht=new Set;return L.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let Bt=ut.material;if(Bt)if(Array.isArray(Bt))for(let Kt=0;Kt<Bt.length;Kt++){let zt=Bt[Kt];yn(zt,yt,et,ut),ht.add(zt)}else yn(Bt,yt,et,ut),ht.add(Bt)}),_=w.pop(),U!==null&&U.renderEnd(),ht},this.compileAsync=function(L,et,yt=null){let ht=this.compile(L,et,yt);return new Promise(ut=>{function Bt(){if(ht.forEach(function(Kt){let Xt=Zt.get(Kt).currentProgram;(Xt===void 0||Xt.isReady())&&ht.delete(Kt)}),ht.size===0){ut(L);return}setTimeout(Bt,10)}ye.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let yi=null;function ui(L){yi&&yi(L)}function ii(){se.stop()}function si(){se.start()}let se=new Sy;se.setAnimationLoop(ui),typeof self<"u"&&se.setContext(self),this.setAnimationLoop=function(L){yi=L,J.setAnimationLoop(L),L===null?se.stop():se.start()},J.addEventListener("sessionstart",ii),J.addEventListener("sessionend",si),this.render=function(L,et){if(et!==void 0&&et.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(L,et);let yt=J.enabled===!0&&J.isPresenting===!0,ht=C!==null&&(pt===null||yt)&&C.begin(A,pt);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(et),et=J.getCamera()),L.isScene===!0&&L.onBeforeRender(A,L,et,pt),_=rt.get(L,w.length),_.init(et),_.state.textureUnits=le.getTextureUnits(),w.push(_),Ot.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),et.isArrayCamera?Lt.setFromArrayCamera(et):Mt.setFromProjectionMatrix(Ot,os,et.reversedDepth),Ht=this.localClippingEnabled,Dt=it.init(this.clippingPlanes,Ht),T=gt.get(L,g.length),T.init(),g.push(T),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){let Kt=A.xr.getDepthSensingMesh();Kt!==null&&pe(Kt,et,-1/0,A.sortObjects)}pe(L,et,0,A.sortObjects),T.finish(),U!==null&&U.updateLights(_.state.lightsArray),A.sortObjects===!0&&T.sort(Et,It),Ee=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Ee&&Ct.addToRenderList(T,L),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&it.beginShadows();let ut=_.state.shadowsArray;if(bt.render(ut,L,et),Dt===!0&&it.endShadows(),(ht&&C.hasRenderPass())===!1){let Kt=T.opaque,zt=T.transmissive;if(_.setupLights(),et.isArrayCamera){let Xt=et.cameras;if(zt.length>0)for(let oe=0,ge=Xt.length;oe<ge;oe++){let Be=Xt[oe];mn(Kt,zt,L,Be)}Ee&&Ct.render(L);for(let oe=0,ge=Xt.length;oe<ge;oe++){let Be=Xt[oe];pn(T,L,Be,Be.viewport)}}else zt.length>0&&mn(Kt,zt,L,et),Ee&&Ct.render(L),pn(T,L,et)}pt!==null&&Z===0&&(le.updateMultisampleRenderTarget(pt),le.updateRenderTargetMipmap(pt)),ht&&C.end(A),L.isScene===!0&&L.onAfterRender(A,L,et),H.resetDefaultState(),P=-1,F=null,w.pop(),w.length>0?(_=w[w.length-1],le.setTextureUnits(_.state.textureUnits),Dt===!0&&it.setGlobalState(A.clippingPlanes,_.state.camera)):_=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,U!==null&&U.renderEnd()};function pe(L,et,yt,ht){if(L.visible===!1)return;if(L.layers.test(et.layers)){if(L.isGroup)yt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(et);else if(L.isLight)_.pushLight(L),L.castShadow&&_.pushShadow(L);else if(L.isSprite){let Kt=et.isArrayCamera?Lt:Mt;if(!L.frustumCulled||L.intersectsFrustum(Kt)){ht&&Gt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ot);let zt=Y.update(L),Xt=L.material;Xt.visible&&T.push(L,zt,Xt,yt,Gt.z,null,et)}}else if(L.isMesh||L.isLine||L.isPoints){let Kt=et.isArrayCamera?Lt:Mt;if(!L.frustumCulled||L.intersectsFrustum(Kt)){let zt=Y.update(L),Xt=L.material;if(ht&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Gt.copy(L.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Gt.copy(zt.boundingSphere.center)),Gt.applyMatrix4(L.matrixWorld).applyMatrix4(Ot)),Array.isArray(Xt)){let oe=zt.groups;for(let ge=0,Be=oe.length;ge<Be;ge++){let te=oe[ge],Ne=Xt[te.materialIndex];Ne&&Ne.visible&&T.push(L,zt,Ne,yt,Gt.z,te,et)}}else Xt.visible&&T.push(L,zt,Xt,yt,Gt.z,null,et)}}}let Bt=L.children;for(let Kt=0,zt=Bt.length;Kt<zt;Kt++)pe(Bt[Kt],et,yt,ht)}function pn(L,et,yt,ht){let{opaque:ut,transmissive:Bt,transparent:Kt}=L;_.setupLightsView(yt),Dt===!0&&it.setGlobalState(A.clippingPlanes,yt),ht&&Ft.viewport(st.copy(ht)),ut.length>0&&Sn(ut,et,yt),Bt.length>0&&Sn(Bt,et,yt),Kt.length>0&&Sn(Kt,et,yt),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function mn(L,et,yt,ht){if((yt.isScene===!0?yt.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[ht.id]===void 0){let te=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[ht.id]=new Tn(1,1,{generateMipmaps:!0,type:te?Fn:Xi,minFilter:Oo,samples:Math.max(4,Ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let Bt=_.state.transmissionRenderTarget[ht.id],Kt=ht.viewport||st;Bt.setSize(Kt.z*A.transmissionResolutionScale,Kt.w*A.transmissionResolutionScale);let zt=A.getRenderTarget(),Xt=A.getActiveCubeFace(),oe=A.getActiveMipmapLevel();A.setRenderTarget(Bt),A.getClearColor($),K=A.getClearAlpha(),K<1&&A.setClearColor(16777215,.5),A.clear(),Ee&&Ct.render(yt);let ge=A.toneMapping;A.toneMapping=Ys;let Be=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),_.setupLightsView(ht),Dt===!0&&it.setGlobalState(A.clippingPlanes,ht),Sn(L,yt,ht),le.updateMultisampleRenderTarget(Bt),le.updateRenderTargetMipmap(Bt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Ne=0,Cn=et.length;Ne<Cn;Ne++){let gn=et[Ne],{object:cn,geometry:vi,material:jt,group:Ii}=gn;if(jt.side===He&&cn.layers.test(ht.layers)){let en=jt.side;jt.side=Dn,jt.needsUpdate=!0,Rn(cn,yt,ht,vi,jt,Ii),jt.side=en,jt.needsUpdate=!0,te=!0}}te===!0&&(le.updateMultisampleRenderTarget(Bt),le.updateRenderTargetMipmap(Bt))}A.setRenderTarget(zt,Xt,oe),A.setClearColor($,K),Be!==void 0&&(ht.viewport=Be),A.toneMapping=ge}function Sn(L,et,yt){let ht=et.isScene===!0?et.overrideMaterial:null;for(let ut=0,Bt=L.length;ut<Bt;ut++){let Kt=L[ut],{object:zt,geometry:Xt,group:oe}=Kt,ge=Kt.material;ge.allowOverride===!0&&ht!==null&&(ge=ht),zt.layers.test(yt.layers)&&Rn(zt,et,yt,Xt,ge,oe)}}function Rn(L,et,yt,ht,ut,Bt){U!==null&&ut.isNodeMaterial&&U.setObject(L,ut),L.onBeforeRender(A,et,yt,ht,ut,Bt),L.modelViewMatrix.multiplyMatrices(yt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ut.onBeforeRender(A,et,yt,ht,L,Bt),ut.transparent===!0&&ut.side===He&&ut.forceSinglePass===!1?(ut.side=Dn,ut.needsUpdate=!0,A.renderBufferDirect(yt,et,ht,ut,L,Bt),ut.side=no,ut.needsUpdate=!0,A.renderBufferDirect(yt,et,ht,ut,L,Bt),ut.side=He):A.renderBufferDirect(yt,et,ht,ut,L,Bt),L.onAfterRender(A,et,yt,ht,ut,Bt)}function Zn(L){let et=0;for(let yt of L)yt.texture!==null&&et++;return et}function Hi(L,et,yt){et.isScene!==!0&&(et=Qt);let ht=Zt.get(L),ut=_.state.lights,Bt=_.state.shadowsArray,Kt=ut.state.version,zt=Q.getParameters(L,ut.state,Bt,et,yt,_.state.lightProbeGridArray),Xt=Q.getProgramCacheKey(zt),oe=ht.programs;ht.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?et.environment:null,ht.fog=et.fog;let ge=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;ht.envMap=B.get(L.envMap||ht.environment,ge),ht.envMapRotation=ht.environment!==null&&L.envMap===null?et.environmentRotation:L.envMapRotation,oe===void 0&&(L.addEventListener("dispose",Pt),oe=new Map,ht.programs=oe,ht.programVariants=new Map);let Be=oe.get(Xt);if(Be!==void 0){if(ht.currentProgram===Be&&ht.lightsStateVersion===Kt)return da(L,zt),Be}else zt.uniforms=Q.getUniforms(L),U!==null&&L.isNodeMaterial&&U.build(L,yt,zt),L.onBeforeCompile(zt,A),Be=Q.acquireProgram(zt,Xt),oe.set(Xt,Be),ht.uniforms=zt.uniforms;let te=ht.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(te.clippingPlanes=it.uniform),da(L,zt),ht.needsLights=Rb(L),ht.lightsStateVersion=Kt,ht.needsLights&&(te.ambientLightColor.value=ut.state.ambient,te.sunLights.value=ut.state.sun,te.sunLightShadows.value=ut.state.sunShadow,te.directionalLights.value=ut.state.directional,te.directionalLightShadows.value=ut.state.directionalShadow,te.spotLights.value=ut.state.spot,te.spotLightShadows.value=ut.state.spotShadow,te.rectAreaLights.value=ut.state.rectArea,te.ltc_1.value=ut.state.rectAreaLTC1,te.ltc_2.value=ut.state.rectAreaLTC2,te.pointLights.value=ut.state.point,te.pointLightShadows.value=ut.state.pointShadow,te.hemisphereLights.value=ut.state.hemi,te.sunShadowMatrix.value=ut.state.sunShadowMatrix,te.sunShadowCascade.value=ut.state.sunShadowCascade,te.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,te.spotLightMatrix.value=ut.state.spotLightMatrix,te.spotLightMap.value=ut.state.spotLightMap,te.pointShadowMatrix.value=ut.state.pointShadowMatrix),ht.numLightProbeGrids=Zn(_.state.lightProbeGridArray),ht.currentProgram=Be,ht.uniformsList=null,Be}function fi(L,et,yt,ht,ut){let Bt=Zt.get(L),Kt=Bt.currentProgram.id+","+ht+","+ut,zt=Bt.programVariants.get(Kt);return zt===void 0?(zt=Hi(L,et,yt),Bt.programVariants.set(Kt,zt)):(Bt.currentProgram=zt,Bt.uniformsList=null,Bt.outputColorSpace=ht,Bt.toneMapping=ut),zt}function ks(L){if(L.uniformsList===null){let et=L.currentProgram.getUniforms();L.uniformsList=Ja.seqWithValue(et.seq,L.uniforms)}return L.uniformsList}function da(L,et){let yt=Zt.get(L);yt.outputColorSpace=et.outputColorSpace,yt.batching=et.batching,yt.batchingColor=et.batchingColor,yt.instancing=et.instancing,yt.instancingColor=et.instancingColor,yt.instancingMorph=et.instancingMorph,yt.skinning=et.skinning,yt.morphTargets=et.morphTargets,yt.morphNormals=et.morphNormals,yt.morphColors=et.morphColors,yt.morphTargetsCount=et.morphTargetsCount,yt.numClippingPlanes=et.numClippingPlanes,yt.numIntersection=et.numClipIntersection,yt.vertexAlphas=et.vertexAlphas,yt.vertexTangents=et.vertexTangents,yt.toneMapping=et.toneMapping}function Up(L,et,yt,ht,ut){et.isScene!==!0&&(et=Qt),le.resetTextureUnits();let Bt=et.fog,Kt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial?et.environment:null,zt=pt===null?A.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Fe.workingColorSpace,Xt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial&&!ht.envMap||ht.isMeshPhongMaterial&&!ht.envMap,oe=B.get(ht.envMap||Kt,Xt),ge=ht.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,Be=!!yt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),te=!!yt.morphAttributes.position,Ne=!!yt.morphAttributes.normal,Cn=!!yt.morphAttributes.color,gn=Ys;ht.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(gn=A.toneMapping);let cn=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,vi=cn!==void 0?cn.length:0,jt=Zt.get(ht),Ii=_.state.lights;if(Dt===!0&&(Ht===!0||L!==F)){let vn=L===F&&ht.id===P;it.setState(ht,L,vn)}let en=!1,vo=!1;ht.version===jt.__version?jt.needsLights&&jt.lightsStateVersion!==Ii.state.version||ut.isBatchedMesh&&jt.batching===!1||!ut.isBatchedMesh&&jt.batching===!0||ut.isBatchedMesh&&jt.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&jt.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&jt.instancing===!1||!ut.isInstancedMesh&&jt.instancing===!0||ut.isSkinnedMesh&&jt.skinning===!1||!ut.isSkinnedMesh&&jt.skinning===!0||ut.isInstancedMesh&&jt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&jt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&jt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&jt.instancingMorph===!1&&ut.morphTexture!==null||jt.envMap!==oe||ht.fog===!0&&jt.fog!==Bt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==it.numPlanes||jt.numIntersection!==it.numIntersection)||jt.vertexAlphas!==ge||jt.vertexTangents!==Be||jt.morphTargets!==te||jt.morphNormals!==Ne||jt.morphColors!==Cn||jt.morphTargetsCount!==vi||jt.numLightProbeGrids!==Zn(_.state.lightProbeGridArray)?en=!0:(jt.outputColorSpace!==zt||jt.toneMapping!==gn)&&(vo=!0):(en=!0,jt.__version=ht.version);let _i=jt.currentProgram;(en===!0||vo===!0)&&(_i=vo===!0?fi(ht,et,ut,zt,gn):Hi(ht,et,ut),U&&ht.isNodeMaterial&&U.onUpdateProgram(ht,_i,jt));let jh=!1,Hr=!1,_o=!1,Ye=_i.getUniforms(),ri=jt.uniforms;if(Ft.useProgram(_i.program)&&(jh=!0,Hr=!0,_o=!0),ht.id!==P&&(P=ht.id,Hr=!0),jh||F!==L){Ft.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ye.setValue(tt,"projectionMatrix",L.projectionMatrix),Ye.setValue(tt,"viewMatrix",L.matrixWorldInverse);let Jn=Ye.map.cameraPosition;Jn!==void 0&&Jn.setValue(tt,Jt.setFromMatrixPosition(L.matrixWorld)),Ke.logarithmicDepthBuffer&&Ye.setValue(tt,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Ye.setValue(tt,"isOrthographic",L.isOrthographicCamera===!0),F!==L&&(F=L,Hr=!0,_o=!0)}if(jt.needsLights&&(Ii.state.sunShadowMap.length>0&&Ye.setValue(tt,"sunShadowMap",Ii.state.sunShadowMap,le),Ii.state.directionalShadowMap.length>0&&Ye.setValue(tt,"directionalShadowMap",Ii.state.directionalShadowMap,le),Ii.state.spotShadowMap.length>0&&Ye.setValue(tt,"spotShadowMap",Ii.state.spotShadowMap,le),Ii.state.pointShadowMap.length>0&&Ye.setValue(tt,"pointShadowMap",Ii.state.pointShadowMap,le)),ut.isSkinnedMesh){Ye.setOptional(tt,ut,"bindMatrix"),Ye.setOptional(tt,ut,"bindMatrixInverse");let vn=ut.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Ye.setValue(tt,"boneTexture",vn.boneTexture,le))}ut.isBatchedMesh&&(Ye.setOptional(tt,ut,"batchingTexture"),Ye.setValue(tt,"batchingTexture",ut._matricesTexture,le),Ye.setOptional(tt,ut,"batchingIdTexture"),Ye.setValue(tt,"batchingIdTexture",ut._indirectTexture,le),Ye.setOptional(tt,ut,"batchingColorTexture"),ut._colorsTexture!==null&&Ye.setValue(tt,"batchingColorTexture",ut._colorsTexture,le));let _s=yt.morphAttributes;if((_s.position!==void 0||_s.normal!==void 0||_s.color!==void 0)&&z.update(ut,yt,_i),(Hr||jt.receiveShadow!==ut.receiveShadow)&&(jt.receiveShadow=ut.receiveShadow,Ye.setValue(tt,"receiveShadow",ut.receiveShadow)),(ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial)&&ht.envMap===null&&et.environment!==null&&(ri.envMapIntensity.value=et.environmentIntensity),ri.dfgLUT!==void 0&&(ri.dfgLUT.value=XA()),Hr){if(Ye.setValue(tt,"toneMappingExposure",A.toneMappingExposure),jt.needsLights&&Ab(ri,_o),Bt&&ht.fog===!0&&ft.refreshFogUniforms(ri,Bt),ft.refreshMaterialUniforms(ri,ht,ct,at,_.state.transmissionRenderTarget[L.id]),jt.needsLights&&jt.numLightProbeGrids>0){let vn=M,Jn=0;for(let Bs of _.state.lightProbeGridArray)Bs.texture!==null&&(vn.textures[Jn]=Bs.texture,vn.min[Jn]=Bs.boundingBox.min,vn.max[Jn]=Bs.boundingBox.max,vn.resolution[Jn]=Bs.resolution,vn.intensity[Jn]=Bs.intensity,Jn++);for(let Bs in vn)vn[Bs].length=Jn;ri.probesSH.value=vn.textures,ri.probesMin.value=vn.min,ri.probesMax.value=vn.max,ri.probesResolution.value=vn.resolution,ri.probesIntensity.value=vn.intensity}Ja.upload(tt,ks(jt),ri,le)}if(ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Ja.upload(tt,ks(jt),ri,le),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Ye.setValue(tt,"center",ut.center),Ye.setValue(tt,"modelViewMatrix",ut.modelViewMatrix),Ye.setValue(tt,"normalMatrix",ut.normalMatrix),Ye.setValue(tt,"modelMatrix",ut.matrixWorld),ht.uniformsGroups!==void 0){let vn=ht.uniformsGroups;for(let Jn=0,Bs=vn.length;Jn<Bs;Jn++){let Mx=vn[Jn];G.update(Mx,_i),G.bind(Mx,_i)}}return _i}function Ab(L,et){L.ambientLightColor.needsUpdate=et,L.sunLights.needsUpdate=et,L.sunLightShadows.needsUpdate=et,L.directionalLights.needsUpdate=et,L.directionalLightShadows.needsUpdate=et,L.pointLights.needsUpdate=et,L.pointLightShadows.needsUpdate=et,L.spotLights.needsUpdate=et,L.spotLightShadows.needsUpdate=et,L.rectAreaLights.needsUpdate=et,L.hemisphereLights.needsUpdate=et}function Rb(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return ot},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(L,et,yt){let ht=Zt.get(L);ht.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Zt.get(L.texture).__webglTexture=et,Zt.get(L.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:yt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,et){let yt=Zt.get(L);yt.__webglFramebuffer=et,yt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(L,et=0,yt=0){pt=L,ot=et,Z=yt;let ht=null,ut=!1,Bt=!1;if(L){let zt=Zt.get(L);if(zt.__useDefaultFramebuffer!==void 0){Ft.bindFramebuffer(tt.FRAMEBUFFER,zt.__webglFramebuffer),st.copy(L.viewport),R.copy(L.scissor),j=L.scissorTest,Ft.viewport(st),Ft.scissor(R),Ft.setScissorTest(j),P=-1;return}else if(zt.__webglFramebuffer===void 0)le.setupRenderTarget(L);else if(zt.__hasExternalTextures)le.rebindTextures(L,Zt.get(L.texture).__webglTexture,Zt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ge=L.depthTexture;if(zt.__boundDepthTexture!==ge){if(ge!==null&&Zt.has(ge)&&(L.width!==ge.image.width||L.height!==ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(L)}}let Xt=L.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Bt=!0);let oe=Zt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(oe[et])?ht=oe[et][yt]:ht=oe[et],ut=!0):L.samples>0&&le.useMultisampledRTT(L)===!1?ht=Zt.get(L).__webglMultisampledFramebuffer:Array.isArray(oe)?ht=oe[yt]:ht=oe,st.copy(L.viewport),R.copy(L.scissor),j=L.scissorTest}else st.copy(Rt).multiplyScalar(ct).round(),R.copy(kt).multiplyScalar(ct).round(),j=re;if(yt!==0&&(ht=k),Ft.bindFramebuffer(tt.FRAMEBUFFER,ht)&&Ft.drawBuffers(L,ht),Ft.viewport(st),Ft.scissor(R),Ft.setScissorTest(j),ut){let zt=Zt.get(L.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt.__webglTexture,yt)}else if(Bt){let zt=et;for(let Xt=0;Xt<L.textures.length;Xt++){let oe=Zt.get(L.textures[Xt]);tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0+Xt,oe.__webglTexture,yt,zt)}}else if(L!==null&&yt!==0){let zt=Zt.get(L.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,zt.__webglTexture,yt)}P=-1};function _x(L){let et=Zt.get(L);return(et.__readFormat!==L.format||et.__readType!==L.type)&&(et.__readFormat=L.format,et.__readType=L.type,et.__formatReadable=Ke.textureFormatReadable(L.format),et.__typeReadable=Ke.textureTypeReadable(L.type)),et}this.readRenderTargetPixels=function(L,et,yt,ht,ut,Bt,Kt,zt=0){if(!(L&&L.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Zt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Kt!==void 0&&(Xt=Xt[Kt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt){let oe=Ft.getBoundFramebuffer(tt.READ_FRAMEBUFFER);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,Xt);try{let ge=L.textures[zt],Be=ge.format,te=ge.type;L.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+zt);let Ne=_x(ge);if(Ne.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=L.width-ht&&yt>=0&&yt<=L.height-ut&&tt.readPixels(et,yt,ht,ut,N.convert(Be),N.convert(te),Bt)}finally{Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(L,et,yt,ht,ut,Bt,Kt,zt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Zt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Kt!==void 0&&(Xt=Xt[Kt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt)if(et>=0&&et<=L.width-ht&&yt>=0&&yt<=L.height-ut){let oe=Ft.getBoundFramebuffer(tt.READ_FRAMEBUFFER);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,Xt);let ge=L.textures[zt],Be=ge.format,te=ge.type;L.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+zt);let Ne=_x(ge);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Cn=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,Cn),tt.bufferData(tt.PIXEL_PACK_BUFFER,Bt.byteLength,tt.STREAM_READ),tt.readPixels(et,yt,ht,ut,N.convert(Be),N.convert(te),0),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,oe);let gn=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await X1(tt,gn,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,Cn),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,Bt),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),tt.deleteBuffer(Cn),tt.deleteSync(gn),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,et=null,yt=0){let ht=Math.pow(2,-yt),ut=Math.floor(L.image.width*ht),Bt=Math.floor(L.image.height*ht),Kt=et!==null?et.x:0,zt=et!==null?et.y:0;le.setTexture2D(L,0),Ft.activeTexture(tt.TEXTURE0),tt.copyTexSubImage2D(tt.TEXTURE_2D,yt,0,0,Kt,zt,ut,Bt),Ft.unbindTexture()},this.copyTextureToTexture=function(L,et,yt=null,ht=null,ut=0,Bt=0){let Kt,zt,Xt,oe,ge,Be,te,Ne,Cn,gn=L.isCompressedTexture?L.mipmaps[Bt]:L.image;if(yt!==null)Kt=yt.max.x-yt.min.x,zt=yt.max.y-yt.min.y,Xt=yt.isBox3?yt.max.z-yt.min.z:1,oe=yt.min.x,ge=yt.min.y,Be=yt.isBox3?yt.min.z:0;else{let Ye=Math.pow(2,-ut);Kt=Math.floor(L.width*Ye),zt=Math.floor(L.height*Ye),L.isDataArrayTexture?Xt=gn.depth:L.isData3DTexture?Xt=Math.floor(gn.depth*Ye):Xt=1,oe=0,ge=0,Be=0}ht!==null?(te=ht.x,Ne=ht.y,Cn=ht.z):(te=0,Ne=0,Cn=0);let cn=N.convert(et.format),vi=N.convert(et.type),jt;et.isData3DTexture?(le.setTexture3D(et,0),jt=tt.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(le.setTexture2DArray(et,0),jt=tt.TEXTURE_2D_ARRAY):(le.setTexture2D(et,0),jt=tt.TEXTURE_2D),Ft.activeTexture(tt.TEXTURE0),Ft.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,et.flipY),Ft.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),Ft.pixelStorei(tt.UNPACK_ALIGNMENT,et.unpackAlignment);let Ii=Ft.getParameter(tt.UNPACK_ROW_LENGTH),en=Ft.getParameter(tt.UNPACK_IMAGE_HEIGHT),vo=Ft.getParameter(tt.UNPACK_SKIP_PIXELS),_i=Ft.getParameter(tt.UNPACK_SKIP_ROWS),jh=Ft.getParameter(tt.UNPACK_SKIP_IMAGES);Ft.pixelStorei(tt.UNPACK_ROW_LENGTH,gn.width),Ft.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,gn.height),Ft.pixelStorei(tt.UNPACK_SKIP_PIXELS,oe),Ft.pixelStorei(tt.UNPACK_SKIP_ROWS,ge),Ft.pixelStorei(tt.UNPACK_SKIP_IMAGES,Be);let Hr=L.isDataArrayTexture||L.isData3DTexture,_o=et.isDataArrayTexture||et.isData3DTexture;if(L.isDepthTexture){let Ye=Zt.get(L),ri=Zt.get(et),_s=Zt.get(Ye.__renderTarget),vn=Zt.get(ri.__renderTarget);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,_s.__webglFramebuffer),Ft.bindFramebuffer(tt.DRAW_FRAMEBUFFER,vn.__webglFramebuffer);for(let Jn=0;Jn<Xt;Jn++)Hr&&(tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Zt.get(L).__webglTexture,ut,Be+Jn),tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Zt.get(et).__webglTexture,Bt,Cn+Jn)),tt.blitFramebuffer(oe,ge,oe+Kt,ge+zt,te,Ne,te+Kt,Ne+zt,tt.DEPTH_BUFFER_BIT,tt.NEAREST);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else if(ut!==0||L.isRenderTargetTexture||Zt.has(L)){let Ye=Zt.get(L),ri=Zt.get(et);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,W),Ft.bindFramebuffer(tt.DRAW_FRAMEBUFFER,q);for(let _s=0;_s<Xt;_s++)Hr?tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Ye.__webglTexture,ut,Be+_s):tt.framebufferTexture2D(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Ye.__webglTexture,ut),_o?tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,ri.__webglTexture,Bt,Cn+_s):tt.framebufferTexture2D(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,ri.__webglTexture,Bt),ut!==0?tt.blitFramebuffer(oe,ge,oe+Kt,ge+zt,te,Ne,te+Kt,Ne+zt,tt.COLOR_BUFFER_BIT,tt.NEAREST):_o?tt.copyTexSubImage3D(jt,Bt,te,Ne,Cn+_s,oe,ge,Kt,zt):tt.copyTexSubImage2D(jt,Bt,te,Ne,oe,ge,Kt,zt);Ft.bindFramebuffer(tt.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else _o?L.isDataTexture||L.isData3DTexture?tt.texSubImage3D(jt,Bt,te,Ne,Cn,Kt,zt,Xt,cn,vi,gn.data):et.isCompressedArrayTexture?tt.compressedTexSubImage3D(jt,Bt,te,Ne,Cn,gn.width,gn.height,Xt,cn,gn.data):tt.texSubImage3D(jt,Bt,te,Ne,Cn,Kt,zt,Xt,cn,vi,gn):L.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,Bt,te,Ne,Kt,zt,cn,vi,gn.data):L.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,Bt,te,Ne,gn.width,gn.height,cn,gn.data):tt.texSubImage2D(tt.TEXTURE_2D,Bt,te,Ne,Kt,zt,cn,vi,gn);Ft.pixelStorei(tt.UNPACK_ROW_LENGTH,Ii),Ft.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,en),Ft.pixelStorei(tt.UNPACK_SKIP_PIXELS,vo),Ft.pixelStorei(tt.UNPACK_SKIP_ROWS,_i),Ft.pixelStorei(tt.UNPACK_SKIP_IMAGES,jh),Bt===0&&et.generateMipmaps===!0&&et.mipmapsAutoUpdate===!0&&tt.generateMipmap(jt),Ft.unbindTexture()},this.initRenderTarget=function(L){Zt.get(L).__webglFramebuffer===void 0&&le.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?le.setTextureCube(L,0):L.isData3DTexture?le.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?le.setTexture2DArray(L,0):le.setTexture2D(L,0),Ft.unbindTexture()},this.resetState=function(){ot=0,Z=0,pt=null,Ft.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return os}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var Ui={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var I=n=>document.querySelector(n),vt=(n,t,e)=>Math.max(t,Math.min(e,n)),Re=(n,t,e)=>n+(t-n)*e,Le=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),dt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},o0=new Map;function hd(n,t){let e=n+JSON.stringify(t||{});return o0.has(e)||o0.set(e,new pi({color:n,flatShading:!0,...t})),o0.get(e)}function Ti(n,t,e,i,s=0,r=0,o=0,a){let l=new Yt(new In(n,t,e),hd(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function Ny(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var Fy=n=>{let t=new hs(n);return t.colorSpace=Hn,new Me({map:t})},Uy="#10141c",Oy="#ffffff";function ao(n,t,e,i=Uy,s=Oy){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),Ny(r.getContext("2d"),0,0,r.height,n,i,s),new Yt(new Kn(t,e),Fy(r))}function tl(n){let t=new Yt(n.geometry,n.material);return t.rotation.y=Math.PI,t.position.z=-.02,n.add(t),n}function ky(){let n=new Map,t=[];return{sign(e,i,s,r=Uy,o=Oy){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new Yt(new Kn(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())Ny(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=Fy(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function We(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function on(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var a0=null;function By(){if(a0)return a0;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let i=0;i<=12;i++){let s=i/12;e.addColorStop(s,`rgba(255,255,255,${((1-s)**2.4).toFixed(3)})`)}return t.fillStyle=e,t.fillRect(0,0,128,128),a0=new hs(n)}var l0=null;function Rs(){if(l0)return l0;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),l0=new hs(n)}var js=new X(190,115,600).normalize(),_r=n=>n.toFixed(4),c0=(...n)=>`vec3( ${n.map(_r).join(", ")} )`,ud={shade:[.975,.99,1.045],light:[1.045,1.005,.94],rich:1.05,punch:.16};xe.tonemapping_pars_fragment=xe.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`
vec3 CustomToneMapping( vec3 color ) {
	color = ACESFilmicToneMapping( color );
	float bright = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) );
	color *= mix( ${c0(...ud.shade)}, ${c0(...ud.light)}, smoothstep( 0.0, 0.6, bright ) );
	color = max( vec3( 0.0 ), mix( vec3( bright ), color, ${_r(ud.rich)} ) );
	color = min( color, vec3( 1.0 ) );
	return mix( color, color * color * ( 3.0 - 2.0 * color ), ${_r(ud.punch)} );
}`);var qA=-6,zy=.06,YA=.8,ZA=45;xe.fog_pars_vertex=`
#ifdef USE_FOG
	varying float vFogDepth;
	varying vec3 vFogRay;
#endif`;xe.fog_vertex=`
#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
	vFogRay = ( vec4( mvPosition.xyz, 0.0 ) * viewMatrix ).xyz;
#endif`;xe.fog_pars_fragment=xe.fog_pars_fragment.replace("varying float vFogDepth;",`varying float vFogDepth;
	varying vec3 vFogRay;`);xe.fog_fragment=`
#ifdef USE_FOG
	#ifdef FOG_EXP2
		float far = max( 0.0, length( vFogRay ) - ${_r(ZA)} ), climb = vFogRay.y * ${_r(zy)};
		float mist = fogDensity * ${_r(YA)} * exp( clamp( - ( cameraPosition.y - ${_r(qA)} ) * ${_r(zy)}, -4.0, 1.2 ) ) * far * ( abs( climb ) < 0.001 ? 1.0 : ( 1.0 - exp( - climb ) ) / climb );
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth - min( mist, 4.0 ) );
		vec3 air = fogColor + fogColor * vec3( 0.42, 0.27, 0.1 ) * pow( max( dot( normalize( vFogRay ), ${c0(js.x,js.y,js.z)} ), 0.0 ), 6.0 );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
		vec3 air = fogColor;
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, air, fogFactor );
#endif`;var Zc={value:0};function Hy(n,t=.12){return n.onBeforeCompile=e=>{e.uniforms.uWind=Zc,e.vertexShader=`uniform float uWind;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	#ifdef USE_INSTANCING
		vec2 foot = vec2( instanceMatrix[3].x, instanceMatrix[3].z );
	#else
		vec2 foot = vec2( position.x, position.z );
	#endif
	float gust = sin( uWind * 1.7 + foot.x * 0.11 + foot.y * 0.07 ) + 0.5 * sin( uWind * 3.9 + foot.x * 0.6 + foot.y * 0.4 );
	transformed.xz += vec2( gust, gust * 0.6 ) * ${_r(t)} * position.y * position.y;`)},n.customProgramCacheKey=()=>"sway"+t,n}function fd(n,{color:t,clouds:e=null,shore:i=0,calm:s=1,sun:r=js}={}){let[o,a,l]=n.sky.map(p=>new wt(p)),c=n.night?.2:n.storm?.6:n.dim||1,h={uWind:Zc,uTop:{value:o},uMid:{value:a},uLow:{value:l},uClouds:{value:e},uToSun:{value:r},uSun:{value:new wt(n.sun).multiplyScalar(n.storm?0:n.night?.35:1.6)},uVeil:{value:new wt},uThick:{value:0}},d=new Me({color:new wt(t).multiplyScalar(c),side:He});return d.onBeforeCompile=p=>{Object.assign(p.uniforms,h),p.fragmentShader=`uniform float uWind, uThick; uniform vec3 uTop, uMid, uLow, uSun, uToSun, uVeil; ${e?"uniform sampler2D uClouds;":""}
      // How much the water leans here: four rows of waves crossing each other.
      vec2 waves( vec2 p, float t, float fine ) {
        p += 0.7 * sin( p.yx * 0.6 + t * 0.3 );
        return vec2( 0.8, 0.6 ) * cos( dot( p, vec2( 0.8, 0.6 ) ) * 1.1 + t * 1.3 ) + vec2( 0.2, -0.98 ) * cos( dot( p, vec2( 0.2, -0.98 ) ) * 0.63 + t * 0.9 )
          + fine * ( vec2( -0.5, 0.87 ) * cos( dot( p, vec2( -0.5, 0.87 ) ) * 2.7 - t * 2.0 ) + vec2( -0.95, 0.3 ) * cos( dot( p, vec2( -0.95, 0.3 ) ) * 4.9 + t * 2.7 ) );
      }
      vec3 skyAt( vec3 way ) {
        ${e?"return texture2D( uClouds, vec2( atan( way.x, way.z ) * 0.1591549 + 0.5, sqrt( clamp( way.y, 0.0, 1.0 ) ) ) ).rgb;":"return way.y < 0.145 ? mix( uLow, uMid, max( way.y, 0.0 ) / 0.145 ) : mix( uMid, uTop, min( ( way.y - 0.145 ) / 0.342, 1.0 ) );"}
      }
      `+p.fragmentShader.replace("#include <opaque_fragment>",`
      float away = length( vFogRay ); vec3 look = vFogRay / away;
      // Far off, the waves are too small to see one by one, so they calm down instead of flickering.
      vec2 lean = waves( cameraPosition.xz + vFogRay.xz, uWind, 1.0 / ( 1.0 + away * 0.03 ) ) * ${(.055*s).toFixed(4)} / ( 1.0 + away * 0.012 );
      vec3 bounce = reflect( look, normalize( vec3( lean.x, 1.0, lean.y ) ) ); bounce.y = abs( bounce.y )${s>.5?" + 0.2":""};       // rough water leans towards you, so it shows more of the sky higher up
      vec3 mirror = skyAt( bounce );
      ${i?`mirror *= mix( ${(1-i).toFixed(3)}, 1.0, smoothstep( 0.012, 0.05, bounce.y ) );       // the dark line of the far bank`:""}
      // You see into water when you look down on it, and it turns into a mirror when you look along it.
      float glance = pow( 1.0 - min( 1.0, abs( look.y ) ), 3.0 ), hit = max( dot( reflect( look, normalize( vec3( lean.x, 1.0, lean.y ) ) ), uToSun ), 0.0 );
      outgoingLight = mix( outgoingLight, mirror, 0.2 + ${s>.5?"0.36":"0.72"} * glance ) + uSun * ( pow( hit, 420.0 ) * 1.4 + pow( hit, 26.0 ) * 0.16 );
      outgoingLight = mix( outgoingLight, uVeil, uThick );
      #include <opaque_fragment>`).replace("#include <fog_fragment>","gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, 0.85 * ( 1.0 - exp( - 0.5 * fogDensity * fogDensity * vFogDepth * vFogDepth ) ) );")},d.customProgramCacheKey=()=>`water ${!!e} ${i} ${s}`,d.userData={own:!0,veil(p,u){h.uVeil.value.copy(p),h.uThick.value=u}},d}function lo(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new _e;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let d=n[h],p=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[f].length!==n[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let f=0;f<u.count;++f)d.push(u.getX(f)+h);h+=n[p].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Gy(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<d;++p){let u=[];for(let y=0;y<o[h].length;++y)u.push(o[h][y][p]);let f=Gy(u);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function Gy(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Fi:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new rn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let p=0,u=h.count;p<u;p++)for(let f=0;f<e;f++){let y=h.getComponent(p,f);a.setComponent(p+d,f,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var JA=new Float64Array(1),ML=new Int32Array(JA.buffer);var fs={b:{name:"Straight",turn:[0,0,0]},c:{name:"Bend left",turn:[.21,.21,.21]},d:{name:"Bend right",turn:[-.21,-.21,-.21]},f:{name:"Sharp left",turn:[.8,.4,0]},g:{name:"Sharp right",turn:[-.8,-.4,0]},h:{name:"Left, then right",turn:[.6,-1.1,.5]},j:{name:"Right, then left",turn:[-.6,1.1,-.5]},k:{name:"Climb",climb:[5,7,4],icon:"\u26F0\uFE0F"},l:{name:"Drop",climb:[-5,-7,-4],icon:"\u{1F3A2}"},m:{name:"Jump",has:"ramp",icon:"\u{1F680}"},n:{name:"Tunnel",has:"tunnel",icon:"\u{1F687}"},p:{name:"Loose ground",has:"patch",icon:"\u{1F7E4}"}},Wy=6,h0=20,Vy=1.31,KA=-20,jA=36;function QA(n){let t=0,e=0;for(let i of n){for(let s of fs[i].turn||[])t+=s;for(let s of fs[i].climb||[])e+=s}return{h:t,y:e}}function el(n,t){if(n.length>=h0)return"The track is as long as it can be.";let{h:e,y:i}=QA([...n,t]);return e>Vy?"The road points as far left as it can. Turn right first.":e<-Vy?"The road points as far right as it can. Turn left first.":i>jA?"That is as high as the road goes. Add a drop first.":i<KA?"That is as low as the road goes. Add a climb first.":""}function Cs(n){let t=/^made-([0-8])([sz]?)([b-df-hj-np]{6,20})$/.exec(n);if(!t)return null;let e=[];for(let i of t[3]){if(el(e,i))return null;e.push(i)}return{place:+t[1],sky:t[2],pieces:t[3]}}var Jc=(n,t,e)=>`made-${n}${t}${e.join("")}`;function dd(n){let t=0,e=0,i=0,s=70,r=[];for(let o of n)for(let a=0;a<3;a++)t+=fs[o].turn?.[a]||0,i+=fs[o].climb?.[a]||0,e+=Math.sin(t)*62,s+=Math.cos(t)*62,r.push({x:e,y:i,z:s});return{out:r,h:t}}function pd(n=Math.random){let t=[],e="bccddffgghhjjkkllmmnp",i=11+Math.floor(n()*5);for(let s=0;t.length<i&&s<400;s++){let r=e[Math.floor(n()*e.length)];r===t.at(-1)||!t.length&&fs[r].has||el(t,r)||t.push(r)}return t}var Ce={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,lawn:[6,.8],tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,lawn:[.8,.6],tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,lawn:[.6,.5],tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,lawn:[5,.75],tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,lawn:[6,.75],tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,lawn:[7,1.2],tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},Xy={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},t3={count:38,gap:74,sweep:.8,limit:1.25,hill:7,low:-6,high:10,ramps:0,tunnels:0,plain:!0},e3={ramps:0,tunnels:0},d0=n=>n==="lesson"?t3:n==="made"?e3:Xy[n],Un=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],co={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},p0={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"},md={rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"};function m0(n){let t=p0[n]||"rain",e=Ce[n],i=co[t],s=e.dim?.6:1,r=(o,a)=>new wt(o).lerp(new wt(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new wt(o).lerp(new wt(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new wt(e.ground).lerp(new wt(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}var u0=n=>new wt(n).lerp(new wt(791860),.78).getHex(),g0=n=>({...n,hills:n.hills.map(u0),peak:n.peak&&{...n.peak,color:u0(n.peak.color),top:n.peak.glow?n.peak.top:u0(n.peak.top)},sky:[330270,1187911,3360636],sun:15265535,light:11518719,fill:[4873372,2041408],fog:1515842,dim:.3,cloud:2503002,stars:!0,night:!0}),zo=n=>n.storm?m0(n.place):n.night?g0(Ce[n.place]):Ce[n.place],qy="2027-01-08",f0=9;function n3(n){let t=Math.round((Date.parse(n)-Date.parse(qy))/864e5),e=Math.floor(t/f0),i=r=>{let o=We(on("places "+r)),a=Object.keys(Ce).slice(0,f0),l=[];for(;a.length;)l.push(...a.splice(Math.floor(o()*a.length),1));return l},s=i(e);return e&&s[0]===i(e-1).at(-1)&&([s[0],s[1]]=[s[1],s[0]]),s[t%f0]}function ps(n){let t=/^tour-(\d{1,2})(m?)([sn]?)$/.exec(n),e=Un[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:t[3]==="s",night:t[3]==="n",base:`tour-${t[1]}`};if(n==="lesson")return{name:"Driving lesson",place:"coast",layout:"lesson",old:!1,mirror:!1,storm:!1,base:n};let i=Cs(n);if(i){let E=We(on(n+"name")),M=Object.keys(Ce)[i.place],[T,_]=Ce[M].names,g=w=>w[Math.floor(E()*w.length)];return{name:`${g(T)} ${g(_)}`,place:M,layout:"made",old:!1,mirror:!1,storm:i.sky==="s",night:i.sky==="z",base:n,pieces:i.pieces}}let s=/^\d{4}-/.test(n)&&n<"2027-01-01",r=/^\d{4}-\d\d-\d\d$/.test(n)&&n>=qy&&!isNaN(Date.parse(n)),o=r||/^practice-.{6}/.test(n),a=We(on(n))(),l=Object.keys(Ce).slice(0,s?3:o?9:7),c=r?n3(n):l[Math.floor(a*l.length)],h=We(on(n+"name")),[d,p]=Ce[c].names,u=E=>E[Math.floor(h()*E.length)],f=`${u(d)} ${u(p)}`,y=Object.keys(Xy),m=s?"classic":y[Math.floor(h()*y.length)],x=!s&&h()<.2,v=r&&!x&&We(on(n+"night"))()<.25;return{name:f,place:c,layout:m,old:s,mirror:!1,storm:x,night:v,base:n}}function ee(n){return lo(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new wt(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let d=0;d<c;d++)h.set([l.r,l.g,l.b],d*3);return a.setAttribute("color",new rn(h,3)),a}))}function ho(n,t=.5){n.computeBoundingBox();let{min:e,max:i}=n.boundingBox,s=n.attributes.position,r=n.attributes.color,o=Math.max(i.x,i.z,.01),a=i.y-Math.max(0,e.y)||1;for(let l=0;l<s.count;l++){let c=Math.min(1,Math.max(0,s.getY(l)/a)),h=Math.min(1,Math.hypot(s.getX(l),s.getZ(l))/o),d=t+(1.12-t)*Math.min(1,c*.75+h*.45);r.setXYZ(l,r.getX(l)*d,r.getY(l)*d,r.getZ(l)*d*(1.06-c*.08))}return n}function gd(n,t,e=9,i=1){let s=[],r=[],o=new wt(n).multiplyScalar(.7),a=new wt(t),l=We(31);for(let d=0;d<e;d++){let p=d/e*6.283+l(),u=l()*.55,f=i*(.55+l()*.45),y=.12+l()*.3,m=Math.sin(p)*u,x=Math.cos(p)*u,v=.07+l()*.05;s.push(m+Math.cos(p)*v,0,x-Math.sin(p)*v,m-Math.cos(p)*v,0,x+Math.sin(p)*v,m+Math.sin(p)*y*f,f,x+Math.cos(p)*y*f);let E=a.clone().multiplyScalar(1+l()*.35);r.push(o.r,o.g,o.b,o.r,o.g,o.b,E.r,E.g,E.b)}let c=new _e,h=new Float32Array(e*9);for(let d=1;d<h.length;d+=3)h[d]=1;return c.setAttribute("position",new Wt(s,3)),c.setAttribute("color",new Wt(r,3)),c.setAttribute("normal",new rn(h,3)),c}var qt=(n,t,e,i=7)=>new di(n,t,e,i),Je=(n,t,e=8)=>new jr(n,t,e),Ut=(n,t,e)=>new In(n,t,e),qi=(n,t=0)=>new us(n,t),Mr=(n,t)=>{let e=new Pn(n,10,5);return e.scale(1,t/n*2,1),e},$y=(n,t,e,i)=>{let s=new jr(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},i3=(n,t,e)=>{let i=new Wi([new St(-n/2,0),new St(n/2,0),new St(0,t)]),s=new pr(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},s3=()=>{let n=new Wi([new St(-2.1,0),new St(.2,0),new St(.2,5.6)]),t=new pr(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},Is=new Me({vertexColors:!0}),ds=n=>{let t=ee(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},xd={woods:()=>[ee([[qt(.3,.45,2),7030572,0,1],[Je(2.7,3.6),2256956,0,3.3],[Je(2.1,3.2),2918471,0,4.9],[Je(1.4,2.6),4629589,0,6.4]]),ee([[qt(.28,.4,2.6),7030572,0,1.3],[new us(2.1,0),6989882,0,3.9],[new us(1.5,0),9223234,1.1,4.8],[new us(1.3,0),5216828,-1.2,3.4]]),ee([[new oi(1.5),9147012,0,.6]])],desert:()=>[ee([[qt(.55,.65,5,8),4160850,0,2.5],[new Pn(.55,8,4),4160850,0,5],[qt(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[qt(.36,.36,1.8),4951388,1.6,3.2],[new Pn(.36,7,4),4951388,1.6,4.1],[qt(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[qt(.33,.33,1.3),4951388,-1.35,3.8]]),ee([[qt(1.9,2.4,3.2,7),11558975,0,1.6],[qt(1.4,1.75,2.2,7),12875082,.2,4.2],[qt(1.1,1.3,.7,7),9324084,.2,5.6]]),ee([[new oi(1.6),11888703,0,.5],[new oi(.8),13206614,1.7,.2]])],highlands:()=>[ee([[qt(.25,.35,1.4),5917252,0,.7],[Je(2.2,4.2,7),3036240,0,3],[Je(1.6,3.2,7),3893344,0,4.9],[Je(.95,2,7),15922943,0,6.2]]),ee([[Je(2.6,4.6,5),7831708,0,2.3],[Je(1.15,2,5),16054271,0,3.75]]),ee([[new oi(1.7),9410476,0,.6],[new oi(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([qt(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([$y(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[ee([...n,...t,[qi(.26),7031340,e(6)-.3,7.45,.2],[qi(.26),7031340,e(6)+.15,7.4,-.25]]),ee([[qi(1.3,1),5085768,0,.7],[qi(1,1),7189070,1.1,.5],[qi(.3),16740241,.3,1.9,.5],[qi(.26),16765788,1.3,1.4,.3],[qi(.26),16740241,-.6,1.5,-.6]]),ee([[new oi(1.4),13218956,0,.4],[new oi(.8),14469538,1.4,.1]])]},city:()=>[ee([[Ut(1.8,.8,1.8),5857656,0,.4],[qt(.16,.2,2.4,6),5522236,0,1.9],[qi(1.35,1),4164188,0,3.8],[qi(.9,1),5217644,.8,4.5]]),ee([[qt(.12,.16,6,6),3817560,0,3],[Ut(.5,3.2,1.5),1448492,0,5.2]]),ee([[Ut(3.2,1.1,1.3),5660280,0,.5],[Ut(3.4,.2,1.5),8094882,0,1.1]]),ds([[Ut(.6,2.7,.12),16727972,0,5.2,.55],[Ut(.6,2.7,.12),3135743,0,5.2,-.55],[Ut(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[ee([[qt(.26,.42,2.8,6),5980216,0,1.4],[qi(1.9,1),15967936,0,3.9],[qi(1.4,1),16368597,1.4,4.3,.4],[qi(1.35,1),15239854,-1.4,3.6,-.3],[qi(1.1,1),16504803,.1,5.2,-.5]]),ee([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[qt(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[Je(.55,1.5,4),9420894,t*1.2,i,e],[Je(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),ee([[Ut(1,.3,1),10133664,0,.15],[qt(.2,.26,1.1,6),9080976,0,.8],[Ut(.8,.16,.8),10133664,0,1.4],[Ut(.14,.5,.14),9080976,.27,1.7,.27],[Ut(.14,.5,.14),9080976,-.27,1.7,.27],[Ut(.14,.5,.14),9080976,.27,1.7,-.27],[Ut(.14,.5,.14),9080976,-.27,1.7,-.27],[Je(.85,.5,4),8225924,0,2.2]]),null,ds([[Ut(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[ee([[qt(.16,.4,4.6,6),2826790,0,2.3],[qt(.07,.14,2,5),3484206,.75,3.5,0,-.9],[qt(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[qt(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),ee([[qt(.85,.95,4.6,6),4866896,0,2.3],[qt(.75,.85,3.3,6),3946050,1.35,1.6,.4],[qt(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[qt(.65,.75,1.6,6),4537930,.4,.8,1.4]]),ee([[new oi(1.5),3813432,0,.5],[new oi(.75),4865092,1.6,.2]]),null,ds([[Mr(2.5,.14),16734740,.3,.02],[Mr(1.5,.2),16752688,.5,.03]])],moon:()=>[ee([[new oi(1.7),9277854,0,.7],[new oi(1.05),10725299,1.9,.35,.5],[new oi(.7),7633030,-1.5,.25,.9]]),ee([[Je(.7,3.4,5),5925532,0,1.6],[Je(.5,2.3,5),7044272,.8,1,.3,-.35],[Je(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new oi(.9),7633030,0,.1,.6]]),ee([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[Je(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[Mr(2.6,.1),5001310,0,.12]]),ds([[Je(.3,1.45,5),8381439,0,2.62],[Je(.2,.9,5),12033023,1.16,1.95,.3,-.35],[Je(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[ee([[qt(.34,.75,6.4,7),6967094,0,3.2],[Je(1,1.3,5),5915184,.4,.5,.3],[Mr(3.4,1),2323514,0,6.6],[Mr(2.6,.9),3117128,.7,7.6,.4],[Mr(1.7,.8),5615694,-.4,8.5,-.3],[qt(.05,.05,3,4),5216828,2.2,5,.6],[qt(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[qt(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),ee([[qt(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[$y(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[Je(.24,.9,5),16734794,0,2.7]]),ee([[Ut(1.5,1.1,1.5),10132614,0,.5],[qt(.55,.62,2.6,8),11184527,.1,2.2],[Ut(1.4,.4,1.4),9145976,.1,3.6],[Ut(1.1,.8,.9),9145976,1.8,.3,.5,.3],[Mr(.95,.2),6266954,.1,3.82],[Mr(.8,.16),6266954,1.8,.72,.5]])]},yd={woods:()=>({solid:ee([[qt(2.1,3.3,13,8),15327954,0,6.5],[qt(2.5,2.5,.5,8),8016440,0,12.8],[Je(2.6,3,8),10829871,0,14.6],[Ut(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Ut(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Ut(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:ee([[qt(3.4,5,10,8),11031866,0,5],[qt(2.2,3,6,8),12875082,0,13],[new oi(4.2),11558975,.4,19],[qt(4.6,6,8,9),12083778,11,4,-3],[qt(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:ee([[Ut(9,4,7),8015412,0,2],[Ut(9.2,.5,7.2),6109734,0,4.1],[i3(10.4,3.6,8.6),15922943,0,4.3],[Ut(1.1,3.4,1.1),7171964,2.8,7,-1],[Ut(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:ds([[Ut(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Ut(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:ee([[qt(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[qt(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[qt(2.3,2.3,.4,12),3095116,0,18.4],[Je(1.7,1.7,12),13184820,0,21.4]]),glow:ds([[qt(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:ee([[new jn(13,.35,6,40),8423592,0,17],[Ut(1,19,1),5857656,-4,8.6,1.6,-.42],[Ut(1,19,1),5857656,4,8.6,1.6,.42],[Ut(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Ut(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:ds([[new jn(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Ut(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:ee([[Ut(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Ut(t,2.4,t),n%2?15852752:15325376,0,e],[Je(t*1.06,1.3,4),4020840,0,e+1.75],[Ut(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[qt(.1,.16,3,5),14066748,0,18]]),glow:ds([0,1,2,3].map(n=>[Ut(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:ee([[Je(4.6,22,6),3090224,0,10.5],[Je(3.4,14,6),3879484,5.6,6.6,1.5],[Je(2.8,10,6),2761258,-4.6,4.6,2]]),glow:ds([[Mr(7.4,.3),16734740,.6,.1,.6],[Ut(.34,7,.3),16742946,.7,5,3.05,.12],[Ut(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:ee([[new Pn(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[qt(6.3,6.6,1.2,14),9146790,0,.4],[new Pn(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[qt(3.8,4,1,12),9146790,9.4,.3,1.5],[qt(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new Pn(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[qt(3,3.2,.9,12),9146790,-8.6,.3,2],[qt(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[qt(.18,.34,15,6),10133942,-3,7.5,-6.5],[Ut(2.6,.16,.16),10133942,-3,11.5,-6.5],[qt(.25,.35,5,6),10133942,12.6,2.5,-5],[qt(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:ds([...[-2,-1,0,1,2].map(n=>[Ut(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Ut(1.5,.7,.3),8381439,9.4,1.8,4.9],[Ut(1.2,.6,.3),8381439,-8.6,1.6,4.6],[qi(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:ee([...[0,1,2,3,4].map(n=>[Ut(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Ut(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Ut(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Ut(4.6,3.4,4.2),10132614,0,16.6],[Ut(5.4,.7,5),11907993,0,18.6],[Ut(1.6,2.4,.3),3095092,0,16.2,2.1],[qt(.5,.7,1.6,7),9145976,-4.6,.9,12],[qt(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:ds([[Je(.5,1.3,6),16752688,-4.6,2.3,12],[Je(.5,1.3,6),16752688,4.6,2.3,12],[Ut(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},Yy=()=>ee([[Ut(1.6,.7,4.6),16250094,0,.3],[Ut(1.7,.2,4.7),3108804,0,.62],[qt(.07,.09,6.4,5),9071176,0,3.8,.3],[s3(),16777215,0,1]]);function vd(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=We(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new hs(n);r.wrapS=r.wrapT=Xr,r.colorSpace=Hn;let o=Object.assign(new pi({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let d=new In(l,c+24,h),p=d.attributes.uv,u=d.attributes.normal;for(let y=0;y<p.count;y++)p.setXY(y,u.getY(y)?.01:p.getX(y)*l/16,u.getY(y)?.01:p.getY(y)*(c+24)/32);d.translate(0,c/2-12,0);let f=y=>ds([[Ut(l+.5,.35,.3),y,0,c-.6,h/2+.1],[Ut(l+.5,.35,.3),y,0,c-.6,-h/2-.1],[Ut(.3,.35,h+.5),y,l/2+.1,c-.6],[Ut(.3,.35,h+.5),y,-l/2-.1,c-.6],[Ut(.4,c*.55,.4),y,l/2+.05,c*.7,h/2+.05]]);return{geo:d,material:o,frames:[16727972,3135743,16763210].map(f)}})}var Zy=52,r3=2.4,o3=1.25,a3=130,y0=n=>Object.assign(n,{userData:{own:!0}}),l3=new wt(1318204),Jy=n=>n.lerp(l3,.86),nl=(n,t)=>y0(new Me({map:Rs(),color:n,transparent:!0,opacity:t,blending:Nn,depthWrite:!1,fog:!1}));function v0(n){let t=new Tc(16773590,62,130,.52,.8,.6);n.add(t,t.target);let e=[-.62,.62].map(i=>{let s=new Vi(y0(new Ni({map:Rs(),color:16773590,transparent:!0,blending:Nn,depthWrite:!1})));return s.scale.setScalar(.9),s.userData.side=i,s.userData.moving=!0,n.add(s),s});return{frame(i){let s=Math.sin(i.h),r=Math.cos(i.h);t.position.set(i.x+s*2.4,i.y+5,i.z+r*2.4),t.target.position.set(i.x+s*24,i.y-.5,i.z+r*24);for(let o of e)o.position.set(i.x+s*2.12+r*o.userData.side,i.y+.62,i.z+r*2.12-s*o.userData.side)}}}var x0=null;function _d(n,t){t&&!n.userData.ahead&&(x0||={geo:new Kn(6,17).rotateX(-Math.PI/2).translate(0,.1,10),mat:nl(16773324,.3)},n.add(n.userData.ahead=new Yt(x0.geo,x0.mat))),n.userData.ahead&&(n.userData.ahead.visible=t)}function Ky(n,t){let e=[],i=t.spokes,s=t.half+r3,r=(v,E,M,T)=>{t.clear(v,E)&&e.push({x:v,z:E,face:Math.atan2(-T,M),lean:0,spin:0,way:0,down:!1})};for(let v of t.rings)for(let E=0,M=Math.round(Math.PI*2*v/Zy/2)*2;E<M;E++){let T=(E+.5)/M*Math.PI*2,_=E%2?1:-1,g=Math.sin(T),w=Math.cos(T);i.every(C=>Math.abs(Math.atan2(Math.sin(T-C),Math.cos(T-C)))*v>20)&&r(g*(v+s*_),w*(v+s*_),g*_,w*_)}for(let v of i)for(let E=44,M=0;E<t.ring-20;E+=Zy,M++){if(t.rings.some(w=>Math.abs(w-E)<20))continue;let T=M%2?1:-1,_=Math.cos(v)*T,g=-Math.sin(v)*T;r(Math.sin(v)*E+_*s,Math.cos(v)*E+g*s,_,g)}let o=(v,E)=>{let M=new wi(v,E,e.length);return M.frustumCulled=!1,n.add(M),M},a=o(ee([[qt(.09,.15,6.4,8),5857914,0,3.2],[Ut(2.3,.12,.12),5857914,-1.1,6.3],[Ut(1,.16,.4),3949398,-2.1,6.27]]),On);a.castShadow=!0;let l=o(ee([[Ut(.84,.06,.3),16777215,-2.1,6.17]]),y0(new Me({color:t.night?new wt(16765066).multiplyScalar(3):15986658}))),c=new Kn(26,26).rotateX(-Math.PI/2).translate(-3.6,.075,0),h=t.night?o(c,nl(16762490,.55)):null,d=new nn,p=new X,u=new X(0,1,0),f=new Gi;function y(v,E){d.position.set(v.x,0,v.z),d.scale.setScalar(1),f.setFromAxisAngle(u,v.face),d.quaternion.setFromAxisAngle(p.set(Math.cos(v.way),0,-Math.sin(v.way)),v.lean).multiply(f),d.updateMatrix(),a.setMatrixAt(E,d.matrix),a.instanceMatrix.needsUpdate=!0,d.scale.setScalar(v.down?0:1),d.updateMatrix(),l.setMatrixAt(E,d.matrix),l.instanceMatrix.needsUpdate=!0,h&&(h.setMatrixAt(E,d.matrix),h.instanceMatrix.needsUpdate=!0)}e.forEach(y);let m=t.night?v0(n):null,x=0;return{posts:e,count(){let v=x;return x=0,v},update(v,E){let M=Math.hypot(v.vx,v.vz),T=Math.sin(v.h),_=Math.cos(v.h);e.forEach((g,w)=>{let C=g.x-v.x,A=g.z-v.z,D=Math.abs(C)+Math.abs(A);if(g.down&&g.spin&&(g.spin+=Math.sin(Math.max(.2,g.lean))*9*E,g.lean+=g.spin*E,g.lean>1.53&&(g.lean=1.53,g.spin=g.spin>1.2?-g.spin*.22:0),g.moved=!0),g.down){D>a3*1.4&&(g.down=!1,g.lean=g.spin=0,g.moved=!0);return}if(D>4||M<2||v.y>5)return;let U=Math.max(-1.2,Math.min(1.2,C*T+A*_));Math.hypot(C-T*U,A-_*U)>o3||(Object.assign(g,{down:!0,moved:!0,way:Math.atan2(v.vx,v.vz),spin:1.6+M*.07}),x++,v.vx*=.985,v.vz*=.985)})},frame(v){e.forEach((E,M)=>{E.moved&&(y(E,M),E.moved=!1)}),m?.frame(v)}}}var ae=8,un=2,il=X,_0=200,ei=(n,t)=>n.bank*vt(t,-ae-1,ae+1),jy=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function c3(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=We(7),s=o=>(o+ae)/(ae*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let d=0;d<5;d++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new hs(t);return r.wrapS=r.wrapT=Xr,r.colorSpace=Hn,r}var br=c3(),Ho=new $i({color:14673132,metalness:.8,roughness:.38,side:He}),On=new pi({vertexColors:!0,flatShading:!0}),h3=new wt,b0=(n,t,e)=>{let i=(n*7.31+t*3.17)%1,s=(n*1.73+t*9.41)%1;return h3.setRGB(1+i*e,1+s*e*.6,1-Math.abs(i)*e*.7).multiplyScalar(1-Math.abs(s)*e*.8)},Kc=Hy(new pi({vertexColors:!0,side:He})),M0=new Me({color:new wt(16767392).multiplyScalar(2.4)});function S0(n,t){let e=new ze,i=y=>Object.assign(y,{userData:{own:!0}}),s=new Pn(760,32,40),r=[],o=new wt,[a,l,c]=n.sky.map(y=>new wt(y)),h=s.attributes.position;for(let y=0;y<h.count;y++){let m=h.getY(y);m<110?o.lerpColors(c,l,vt(m/110,0,1)):o.lerpColors(l,a,vt((m-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Wt(r,3)),e.add(new Yt(s,i(new Me({vertexColors:!0,side:Dn,fog:!1,depthWrite:!1,toneMapped:!0}))));let d=js.clone().multiplyScalar(640),p=new Vi(i(new Ni({map:By(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.night?.2:n.stars?.3:.75,blending:Nn,depthWrite:!1})));p.position.copy(d),p.scale.set(...n.clear||n.night?[230,230,1]:[760,540,1]),e.add(p);let u=new Yt(new Kr(30,32),i(new Me({color:new wt(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));u.position.copy(d),u.lookAt(0,0,0),n.storm||e.add(u);for(let y=0;y<(n.clear?0:12);y++){let m=y/12*Math.PI*2+t()*.3,x=560,v=90+t()*150,E=new Vi(i(new Ni({map:Rs(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));E.position.set(Math.sin(m)*x,v,Math.cos(m)*x),E.scale.set(160+t()*180,18+t()*30,1),e.add(E)}if(n.stars){let y=[];for(let v=0;v<260;v++){let E=t()*Math.PI*2,M=.25+t()*1.2,T=740;y.push(Math.sin(E)*Math.cos(M)*T,Math.sin(M)*T,Math.cos(E)*Math.cos(M)*T)}let m=new _e;m.setAttribute("position",new Wt(y,3));let x=new Jr(m,i(new fr({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let y=document.createElement("canvas");y.width=y.height=256;let m=y.getContext("2d"),x=We(5);m.beginPath(),m.arc(128,128,120,0,7),m.clip(),m.fillStyle="#2a6fd0",m.fillRect(0,0,256,256);for(let T=0;T<9;T++){m.fillStyle=T%3?"#4fa564":"#c2a765",m.beginPath();let _=x()*256,g=x()*256;for(let w=0;w<9;w++){let C=w/9*6.283,A=14+x()*32;m.lineTo(_+Math.cos(C)*A*1.3,g+Math.sin(C)*A)}m.fill()}m.strokeStyle="rgba(255,255,255,.75)",m.lineCap="round";for(let T=0;T<16;T++){m.lineWidth=3+x()*8;let _=x()*256,g=x()*256;m.beginPath(),m.moveTo(_,g),m.quadraticCurveTo(_+24,g-10,_+30+x()*44,g+4),m.stroke()}let v=m.createRadialGradient(168,96,30,128,128,128);v.addColorStop(0,"rgba(4,6,16,0)"),v.addColorStop(.62,"rgba(4,6,16,.18)"),v.addColorStop(1,"rgba(4,6,16,.94)"),m.fillStyle=v,m.fillRect(0,0,256,256);let E=new hs(y);E.colorSpace=Hn;let M=new Vi(Object.assign(new Ni({map:E,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[E]}}));M.position.set(-190,205,610),M.scale.setScalar(150),e.add(M)}if(n.peak){let{x:y,r:m,h:x,color:v,top:E,glow:M}=n.peak,T=.72,_=A=>new wt(A).lerp(c,M?.14:.32),g=(A,D,U,k,W,q=1)=>{let ot=new Yt(new di(D,A,k-U,18,1,!0),i(new Me({color:M&&q>1?new wt(W).multiplyScalar(q):_(W),fog:!1})));ot.position.set(y,(U+k)/2-45,590),e.add(ot)},w=M?26:8,C=A=>m+(w-m)*(1-(1-A)**1.7);for(let A=0;A<6;A++)g(C(A/6),C((A+1)/6),x*A/6,x*(A+1)/6,!M&&(A+1)/6>T?E:v);if(M){g(w-1,w-5,x-1,x+3,E,2.4);let A=new Vi(i(new Ni({map:Rs(),color:E,fog:!1,transparent:!0,opacity:.55,blending:Nn,depthWrite:!1})));A.position.set(y,x-30,560),A.scale.set(230,170,1),e.add(A)}}function f(y,m,x,v){let E=[],M=[],T=[],_=[],w=(k,W,q,ot)=>{E.push(Math.sin(k)*q,W,Math.cos(k)*q),M.push(ot.r,ot.g,ot.b)};for(let k=0;k<84;k++){let W=k/84*Math.PI*2,q=W+Math.PI*2/84*(.7+t()*.3),ot=m*(.3+t()**2*.7)-25;w(W,-70,y,v),w(q,-70,y,v),w(q,ot,y,x),w(W,-70,y,v),w(q,ot,y,x),w(W,ot,y,x);for(let Z=0;Z<9;Z++){let pt=W+(q-W)*(.12+t()*.76),P=-20+t()*(ot+14);if(P>ot-5)continue;T.push(Math.sin(pt)*(y-3),P,Math.cos(pt)*(y-3));let F=new wt(t()<.7?16765066:t()<.5?8378623:16748496);_.push(F.r,F.g,F.b)}}let C=new _e;C.setAttribute("position",new Wt(E,3)),C.setAttribute("color",new Wt(M,3));let A=new Yt(C,i(new Me({vertexColors:!0,fog:!1,side:He})));A.frustumCulled=!1,e.add(A);let D=new _e;D.setAttribute("position",new Wt(T,3)),D.setAttribute("color",new Wt(_,3));let U=new Jr(D,i(new fr({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));U.frustumCulled=!1,e.add(U)}return n.hills.forEach((y,m)=>{let x=660-m*55,v=96,E=[],M=[],T=new wt(y).lerp(c,[.5,.28,.08][m]),_=n.patchName==="ice"?new wt(16180978).lerp(c,[.35,.2,.05][m]):null,g=(n.tall||[150,100,55])[m],w=[];if(n.skyline)return f(x,g,T,T.clone().lerp(c,.3));for(let D=0;D<v;D++)w.push((D%2?.35+t()*.3:.65+t()*.35)*g*(.75+.25*Math.sin(D*.37+m*2)));for(let D=0;D<v;D++){let U=D/v*Math.PI*2,k=(D+1)/v*Math.PI*2,W=w[D],q=w[(D+1)%v],ot=(st,R)=>[Math.sin(st)*x,R,Math.cos(st)*x],Z=(st,R)=>st.forEach((j,$)=>{E.push(...j),M.push(R[$].r,R[$].g,R[$].b)}),pt=T.clone().lerp(c,.35);Z([ot(U,-70),ot(k,-70),ot(k,q-25)],[pt,pt,T]),Z([ot(U,-70),ot(k,q-25),ot(U,W-25)],[pt,T,T]);let P=w[(D+v-1)%v],F=k-U;if(_&&W>g*.62&&W>=P&&W>=q){let st=(R,j)=>[Math.sin(R)*(x-2),j,Math.cos(R)*(x-2)];Z([st(U,W-25),st(U-F*.55,W+(P-W)*.55-25),st(U+F*.55,W+(q-W)*.55-25)],[_,_,_])}}let C=new _e;C.setAttribute("position",new Wt(E,3)),C.setAttribute("color",new Wt(M,3));let A=new Yt(C,i(new Me({vertexColors:!0,fog:!1,side:He})));A.frustumCulled=!1,e.add(A)}),e}function u3(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([M0,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new X;for(let h of i){let d=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();d.deleteAttribute("uv"),d.applyMatrix4(h.matrixWorld);let p=h.material.color,u=d.attributes.position.count,f=new Float32Array(u*3);for(let m=0;m<u;m++)f.set([p.r,p.g,p.b],m*3);d.setAttribute("color",new rn(f,3));let y=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(y)||a.set(y,[]),a.get(y).push(d),h.geometry.dispose(),h.removeFromParent()}for(let[h,d]of a){let p=new Yt(lo(d),On);p.castShadow=!0,h.add(p),d.forEach(u=>u.dispose())}let c=new Map;for(let h of r){let d=t(l.setFromMatrixPosition(h.matrixWorld).z),p=d.id+"|"+h.material.id;c.has(p)||c.set(p,{into:d,material:h.material,list:[]}),c.get(p).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:d,list:p}of c.values())h.add(new Yt(lo(p),d)),p.forEach(u=>u.dispose())}function w0(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==br&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function Qy(n,t){let e=[new il(0,0,-60),new il(0,0,0),new il(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=t.sweep?Math.sin(o*t.sweep)*t.limit:vt(i+(n()-.5)*t.bend,-t.limit,t.limit),s=vt(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}function tv(n){let{out:t,h:e}=dd(n),i=t.at(-1),s=[[0,0,-60],[0,0,0],[0,0,70],...t.map(r=>[r.x,r.y,r.z])];for(let r=1;r<=3;r++)s.push([i.x+Math.sin(e)*55*r,i.y,i.z+Math.cos(e)*55*r]);return s.map(r=>new il(...r))}var ev=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},nv=391;function iv(n){let{base:t,layout:e,mirror:i,pieces:s}=ps(n);if(s)return tv(s);let r=We(on(t));for(let o=0;o<nv;o++)r();return ev(Qy(r,d0(e)),i)}function sv(n,t,e){w0(n,e);let i=new ze,s=new ze;i.add(s),n.add(i);let r=new Map,o=(N,H=i)=>{let G=(H===s?"x":"w")+Math.floor(N/_0);if(!r.has(G)){let nt=new ze;nt.userData.z=(Math.floor(N/_0)+.5)*_0,H.add(nt),r.set(G,nt)}return r.get(G)},{name:a,place:l,layout:c,old:h,mirror:d,base:p,pieces:u}=ps(t),f=zo(ps(t)),y=d0(c),m=We(on(p)),x=We(on(p+"scenery")),v=We(on(p+"features"));for(let N=0;N<nv;N++)m();let E=S0(f,x);n.add(E),n.fog=new Ao(f.fog,f.haze||.0023);let M=u?tv(u):ev(Qy(m,y),d),T=new Wa(M,!1,"centripetal"),_=Math.floor(T.getLength()/un),g=[];for(let N=0;N<=_;N++){let H=N/_,G=T.getPointAt(H),nt=T.getTangentAt(H).setY(0).normalize();g.push({pos:G,t:nt,r:new il(nt.z,0,-nt.x),patch:!1,lift:0,curve:0,bank:0})}for(let N=3;N<_-3;N++)g[N].curve=Le(Math.atan2(g[N-3].t.x,g[N-3].t.z),Math.atan2(g[N+3].t.x,g[N+3].t.z))/(6*un);let w=24,C=_-40,A=C-w,D=N=>Math.floor(w+A*N);for(let N=0;N<6&&!y.plain&&!u;N++){let H=D(.08+N*.15+m()*.05);for(let G=H;G<H+30;G++)g[G]&&(g[G].patch=!0)}for(let N=0;N<y.ramps;N++){let H=D(.14+N*.9/y.ramps+m()*.03);for(let G=0;G<8;G++)g[H+G].lift=2.6*(G+1)/8}let U=[],k=N=>{let H=0,G=1/0;return g.forEach((nt,J)=>{let xt=(nt.pos.x-N.x)**2+(nt.pos.z-N.z)**2;xt<G&&(G=xt,H=J)}),H};[...u||""].forEach((N,H)=>{let G=fs[N].has,nt=G&&k(M[2+H*3]),J=G&&k(M[5+H*3]),xt=Math.round((nt+J)/2);if(G==="ramp")for(let mt=0;mt<8;mt++)g[xt+mt].lift=2.6*(mt+1)/8;if(G==="patch")for(let mt=nt+12;mt<J-12;mt++)g[mt].patch=!0;if(G==="tunnel"){U.push({a:nt+14,b:J-12});for(let mt=nt+14;mt<=J-12;mt++)g[mt].tunnel=!0}}),g.forEach(N=>N.y=N.pos.y+N.lift);let W=N=>g.slice(N-12,N+12).every(H=>!H.lift&&!H.tunnel),q=[1,2,3,4].map(N=>{let H=D(N/5)+10;for(let G=0;u&&G<90;G++){if(W(H+G))return H+G;if(W(H-G))return H-G}return H});for(let N=0;N<60&&!h&&U.length<y.tunnels;N++){let H=D(.07+v()*.8),G=H+34+Math.floor(v()*26);if(!(G>C-40||q.some(nt=>nt>H-10&&nt<G+10)||U.some(nt=>H<nt.b+70&&G>nt.a-70))&&!g.slice(H-14,G+20).some(nt=>nt.lift||Math.abs(nt.curve)>.02)){U.push({a:H,b:G});for(let nt=H;nt<=G;nt++)g[nt].tunnel=!0}}let ot=(N,H=0)=>U.some(G=>N>G.a-H&&N<G.b+H),Z=[];if(f.river)for(let N=0;N<4;N++){let H=D(.03+N*.24+v()*.05);Z.push({from:H,to:Math.min(_-4,H+70+Math.floor(v()*70)),side:v()<.5?1:-1})}let pt=(N,H,G)=>G>12&&G<24&&Z.some(nt=>nt.side===H&&N>nt.from-3&&N<nt.to+3),P=(N,H)=>N.map((G,nt)=>{let J=0,xt=0;for(let mt=Math.max(0,nt-H);mt<=Math.min(_,nt+H);mt++)J+=N[mt],xt++;return J/xt}),F=P(g.map(N=>N.curve),8).map((N,H)=>g.slice(Math.max(0,H-6),H+12).some(G=>G.lift)||H<w+10?0:vt(-N*6.5,-.12,.12));P(F,5).forEach((N,H)=>g[H].bank=N);let st=(N,H,G,nt,J,xt,mt,Tt=!0,Pt=0,ne=_)=>{let Oe=[],yn=[],yi=[],ui=new wt,ii=mt===br;for(let pe=Pt;pe<ne;pe++){let pn=g[pe],mn=g[pe+1],Sn=(fi,ks,da)=>[fi.pos.x+fi.r.x*ks,(xt&&!(mn.lift<pn.lift)?fi.y:fi.pos.y)+ei(fi,ks)+da,fi.pos.z+fi.r.z*ks],Rn=[Sn(pn,N,G),Sn(pn,H,nt),Sn(mn,H,nt),Sn(pn,N,G),Sn(mn,H,nt),Sn(mn,N,G)];ui.set(J(pe));for(let fi of Rn)Oe.push(...fi),yn.push(ui.r,ui.g,ui.b);let Zn=pe*un/(ae*2),Hi=(pe+1)*un/(ae*2);yi.push(0,Zn,1,Zn,1,Hi,0,Zn,1,Hi,0,Hi)}let si=new _e;si.setAttribute("position",new Wt(Oe,3)),si.setAttribute("color",new Wt(yn,3)),si.setAttribute("uv",new Wt(yi,2)),si.computeVertexNormals();let se=new Yt(si,mt?.isMaterial?mt:Object.assign(new pi({vertexColors:!0,side:He,map:ii?br:null}),{userData:{own:!ii}}));ii&&(se.material.userData.own=!0),se.receiveShadow=Tt,se.frustumCulled=!1,i.add(se)},R=f.storm==="rain"?Object.assign(new $i({vertexColors:!0,side:He,map:br,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,j=N=>R?new wt(N).multiplyScalar(.62):N;st(ae,-ae,0,0,N=>j(g[N].lift?4033535:g[N].patch?f.patch:f.road),!0,R||br),st(.16,-.16,.03,.03,N=>N%6<3&&!g[N].patch&&!g[N].lift?16774872:g[N].patch?f.patch:f.road,!0);for(let N of[-1,1]){let H=(mt,Tt,Pt,ne,Oe,yn=!0)=>N>0?st(Tt,mt,ne,Pt,Oe,yn):st(-mt,-Tt,Pt,ne,Oe,yn);H(ae-.5,ae-.2,.035,.035,mt=>g[mt].patch?f.patch:15922423);let G=mt=>mt%2?16250094:14689836;H(ae-.05,ae+.2,.02,.18,G),H(ae+.2,ae+.62,.18,.18,G),H(ae+.62,ae+.82,.18,0,G),H(ae+.82,ae+1.3,-.02,-.02,()=>3948359);let nt=new wt(f.ground),J=new wt,xt=(mt,Tt)=>Pt=>J.copy(nt).multiplyScalar(1+.07*Math.sin(Pt*mt+Tt+N)+.05*Math.sin(Pt*mt*2.7+Tt*3));H(ae+1.3,26,-.05,-3,xt(.05,0),!1),H(26,80,-3,-28,xt(.03,2),!1),H(80,130,-28,-52,()=>f.ground,!1);for(let[mt,Tt]of[[.42,.62],[.74,.94]])st(N*(ae+.98),N*(ae+.98),mt,Tt,()=>16777215,!0,Ho,!1)}let $=f.sea&&fd(f,f.sea),K=new Yt(new Kn(6e3,6e3),$||hd(f.ground));K.rotation.x=-Math.PI/2,K.position.set(0,f.sea?f.sea.y:-58,1200),K.userData.keep=!0,i.add(K);let _t=N=>Object.assign(new Me({color:new wt(f.river.color).multiplyScalar(f.river.glow*N),side:He}),{userData:{own:!0}});for(let{from:N,to:H,side:G}of Z){let nt=J=>-.05-(J-ae-1.3)/16.7*2.95;st(G*14.5,G*21.5,nt(14.5)+.06,nt(21.5)+.06,()=>16777215,!1,_t(.55),!1,N,H),st(G*16,G*20,nt(16)+.1,nt(20)+.1,()=>16777215,!1,_t(1),!1,N,H)}for(let{a:N,b:H}of U){for(let se of[-1,1])st(se*(ae+.8),se*10.6,.01,.01,()=>4870504,!1,null,!0,N,H);let G=12,nt=[],J=[],xt=new wt,mt=(se,pe,pn,mn,Sn,Rn=0)=>{let Zn=g[se],Hi=pe/G*Math.PI,fi=Math.cos(Hi)*(pn+Rn),ks=Zn.pos.y+Sn+Math.sin(Hi)*(mn+Rn);return[Zn.pos.x+Zn.r.x*fi,ks,Zn.pos.z+Zn.r.z*fi]},Tt=(se,pe,pn,mn,Sn)=>{nt.push(...se,...pe,...pn,...se,...pn,...mn),xt.set(Sn);for(let Rn=0;Rn<6;Rn++)J.push(xt.r,xt.g,xt.b)},Pt=Array.from({length:H-N+3},()=>Array.from({length:G+1},()=>v()*2.6)),ne=new wt(f.ground).multiplyScalar(f.dim?1.25:.82),Oe=ne.clone().multiplyScalar(.86);for(let se=N;se<H;se+=2)for(let pe=0;pe<G;pe++){let pn=Math.min(H,se+2),mn=se-N,Sn=pn-N;Tt(mt(se,pe,10.4,9.5,-1.2),mt(se,pe+1,10.4,9.5,-1.2),mt(pn,pe+1,10.4,9.5,-1.2),mt(pn,pe,10.4,9.5,-1.2),mn/2%6<1?9147832:5857919),Tt(mt(se,pe,16,14.5,-4,Pt[mn][pe]),mt(se,pe+1,16,14.5,-4,Pt[mn][pe+1]),mt(pn,pe+1,16,14.5,-4,Pt[Sn][pe+1]),mt(pn,pe,16,14.5,-4,Pt[Sn][pe]),(mn/2+pe)%2?ne:Oe)}for(let se of[N,H])for(let pe=0;pe<G;pe++)Tt(mt(se,pe,10.4,9.5,-1.2),mt(se,pe+1,10.4,9.5,-1.2),mt(se,pe+1,16,14.5,-4,Pt[se-N][pe+1]),mt(se,pe,16,14.5,-4,Pt[se-N][pe]),4870248);let yn=new _e;yn.setAttribute("position",new Wt(nt,3)),yn.setAttribute("color",new Wt(J,3)),yn.computeVertexNormals();let yi=new Yt(yn,Object.assign(new pi({vertexColors:!0,side:He}),{userData:{own:!0}}));yi.castShadow=!0,i.add(yi);let ui=[],ii=(se,pe,pn,mn,Sn)=>{let Rn=(da,Up)=>mt(da,Up,Sn,Sn-.9,-1.2),Zn=Rn(se,pe),Hi=Rn(se,mn),fi=Rn(pn,mn),ks=Rn(pn,pe);ui.push(...Zn,...Hi,...fi,...Zn,...fi,...ks)};for(let se=N;se<H;se+=2)for(let[pe,pn]of[[2.6,2.7],[G-2.7,G-2.6]])ii(se,pe,Math.min(H,se+2),pn,10.25);for(let se of[N,H]){let pe=g[se],pn=se===N?-.08:.08;for(let mn=0;mn<G;mn++){let Sn=Zn=>(Zn[0]+=pe.t.x*pn,Zn[2]+=pe.t.z*pn,Zn),Rn=[mt(se,mn,10.4,9.5,-1.2),mt(se,mn+1,10.4,9.5,-1.2),mt(se,mn+1,10.8,9.9,-1.2),mt(se,mn,10.8,9.9,-1.2)].map(Sn);ui.push(...Rn[0],...Rn[1],...Rn[2],...Rn[0],...Rn[2],...Rn[3])}}let si=new _e;si.setAttribute("position",new Wt(ui,3)),i.add(new Yt(si,Object.assign(new Me({color:new wt(l==="city"?3135743:16763274).multiplyScalar(1.7),side:He}),{userData:{own:!0}})))}let at=new nn,ct=(N,H,G,{parent:nt=i,shadow:J=!1,vary:xt=0}={})=>{let mt=new Map;for(let Tt of G){let Pt=o(Tt.v.z,nt);mt.has(Pt)||mt.set(Pt,[]),mt.get(Pt).push(Tt)}for(let[Tt,Pt]of mt){let ne=new wi(N,H,Pt.length);Pt.forEach((Oe,yn)=>{at.position.copy(Oe.v),at.rotation.set(0,Oe.rot||0,0),at.scale.setScalar(Oe.sc||1),at.updateMatrix(),ne.setMatrixAt(yn,at.matrix),xt&&ne.setColorAt(yn,b0(Oe.v.x,Oe.v.z,xt))}),ne.castShadow=J,ne.computeBoundingSphere(),Tt.add(ne)}},Et=(N,H,G)=>N.pos.y+ei(N,G*Math.min(H,ae+1))-(H<26?.05+(H-ae-1.3)/16.7*2.95:H<80?3+(H-26)/54*25:28+(H-80)/50*24),It=(N,H=ae+5)=>g.every((G,nt)=>nt%4||(G.pos.x-N.x)**2+(G.pos.z-N.z)**2>(G.tunnel?Math.max(H,21):H)**2),Rt=N=>!f.sea||N.y>f.sea.y+1.5,kt=[];for(let N=0;N<_;N+=3)for(let H of[-1,1]){if(m()<.25)continue;let G=13+m()*40,nt=g[N],J=nt.pos.clone().addScaledVector(nt.r,H*G);if(!It(J))continue;J.y=Et(nt,G,H);let xt={v:J,sc:.7+m()*.8,rot:m()*7};Rt(J)&&!pt(N,H,G)&&kt.push(xt)}let[re,Mt,Lt,Dt,Ht]=xd[l]();ho(re),ho(Mt),ho(Lt,.6);let Ot=kt.filter((N,H)=>H%5);ct(re,On,Ot.filter((N,H)=>H%3),{shadow:!0,vary:.22}),ct(Mt,On,Ot.filter((N,H)=>!(H%3)),{shadow:!0,vary:.22}),ct(Lt,On,kt.filter((N,H)=>!(H%5))),Dt&&ct(Dt,Is,Ot.filter((N,H)=>!(H%3))),Ht&&ct(Ht,Is,kt.filter((N,H)=>!(H%5)));let Jt=[];for(let N=0;N<_;N+=2)for(let H of[-1,1]){let G=34+x()*60,nt=g[N],J=nt.pos.clone().addScaledVector(nt.r,H*G).addScaledVector(nt.t,x()*4);if(!It(J))continue;J.y=Et(nt,G,H);let xt={v:J,sc:.9+x()*1.1,rot:x()*7};Rt(J)&&!f.towers&&Jt.push(xt)}if(ct(re,On,Jt.filter((N,H)=>H%3),{parent:s,vary:.22}),ct(Mt,On,Jt.filter((N,H)=>!(H%3)),{parent:s,vary:.22}),Dt&&ct(Dt,Is,Jt.filter((N,H)=>!(H%3)),{parent:s}),f.towers){let N=[[],[],[]],H=nt=>Math.min(...g.map((J,xt)=>xt%3?1/0:Math.hypot(J.pos.x-nt.x,J.pos.z-nt.z))),G=[];for(let nt=4;nt<_;nt+=9)for(let J of[-1,1])for(let xt of[25,48,72]){let mt=g[nt],Tt=xt+v()*9,Pt=mt.pos.clone().addScaledVector(mt.r,J*Tt);if(v()<.12||H(Pt)<21||G.some(Oe=>(Oe.x-Pt.x)**2+(Oe.z-Pt.z)**2<400))continue;Pt.y=Et(mt,Tt,J),G.push(Pt);let ne=xt===25?v()<.75?0:1:Math.floor(v()*3);N[ne].push({v:Pt,rot:Math.atan2(mt.t.x,mt.t.z),tone:Math.floor(v()*3),far:xt>60})}vd().forEach(({geo:nt,material:J,frames:xt},mt)=>{ct(nt,J,N[mt].filter(Tt=>!Tt.far)),ct(nt,J,N[mt].filter(Tt=>Tt.far),{parent:s}),xt.forEach((Tt,Pt)=>ct(Tt,Is,N[mt].filter(ne=>ne.tone===Pt)))})}let Gt=yd[l](),Qt=[];for(let N=0;N<24&&Qt.length<3;N++){let H=D(.06+N%3*.3+v()*.24),G=v()<.5?1:-1,nt=g[H],J=Gt.off+v()*6,xt=nt.pos.clone().addScaledVector(nt.r,G*J);xt.y=Et(nt,J,G)-.6,!(!It(xt,Gt.off-12)||!Rt(xt)||Qt.some(mt=>mt.v.distanceTo(xt)<250))&&Qt.push({v:xt,rot:Math.atan2(-nt.r.x*G,-nt.r.z*G),sc:Gt.grow||1})}if(ct(Gt.solid,On,Qt,{shadow:!0}),Gt.glow&&ct(Gt.glow,Is,Qt),f.sea){let N=[];for(let H=10;H<_;H+=26)for(let G of[-1,1]){let nt=g[H],J=nt.pos.clone().addScaledVector(nt.r,G*(105+v()*90));J.y=f.sea.y;let xt={v:J,rot:v()*7,sc:1.2+v()*1.4};It(J,95)&&N.push(xt)}ct(Yy(),On,N)}let Ee=[];for(let N=0;N<_;N+=2)for(let H of[-1,1]){let G=ae+2.4+x()*5,nt=g[N],J=nt.pos.clone().addScaledVector(nt.r,H*G).addScaledVector(nt.t,x()*4);J.y=Et(nt,G,H);let xt={v:J,sc:.22+x()*.3,rot:x()*7};!ot(N,3)&&!pt(N,H,G)&&Ee.push(xt)}if(ct(ee([[Je(.9,1.6,5),f.tuft[0],0,.7],[Je(.7,1.1,5),f.tuft[1],.7,.5]]),On,Ee,{parent:s}),f.lawn){let[N,H]=f.lawn,G=We(on(p+"grass")),nt=[];for(let J=0;J<_;J+=2)for(let xt of[-1,1])for(let mt=N*(.4+G()*.9);mt>G();mt--){let Tt=ae+1.7+G()**1.8*13,Pt=g[J],ne=Pt.pos.clone().addScaledVector(Pt.r,xt*Tt).addScaledVector(Pt.t,G()*4);ne.y=Et(Pt,Tt,xt)-.05,!ot(J,4)&&!pt(J,xt,Tt)&&Rt(ne)&&nt.push({v:ne,sc:.7+G()*.7,rot:G()*7})}nt.sort((J,xt)=>J.rot-xt.rot),ct(gd(f.ground,f.tuft[1],9,H),Kc,nt,{parent:s,vary:.2})}let Te=[],tt=[],dn=[],ye=[];for(let N=8;N<_-4;N+=15){if(ot(N,2))continue;let H=g[N],G=N/15%2<1?1:-1,nt=Math.atan2(H.t.x,H.t.z)+(G>0?0:Math.PI),J=H.pos.clone().addScaledVector(H.r,G*(ae+2.1));J.y=H.y-H.lift+ei(H,G*(ae+1))-.1,Te.push([N,G,3]),ye.push([N,G]),tt.push({v:J,rot:nt}),dn.push({v:J.clone().addScaledVector(H.r,-G*1.7).add(new il(0,6.35,0)),rot:nt})}if(ct(ee([[qt(.1,.16,6.5,6),4870236,0,3.25],[Ut(1.9,.1,.1),4870236,-.9,6.5],[Ut(.66,.12,.36),2895928,-1.7,6.46]]),On,tt),ct(Ut(.5,.07,.26),M0,dn),f.night){let N=[],H=[],G=ae-.6,nt=6;for(let[mt,Tt]of ye)for(let Pt=-nt;Pt<nt;Pt++){let ne=g[mt+Pt],Oe=g[mt+Pt+1];if(!ne||!Oe||ne.tunnel||Oe.tunnel)continue;let yn=(ii,si,se)=>{N.push(ii.pos.x+ii.r.x*si,(Oe.lift<ne.lift?ii.pos.y:ii.y)+ei(ii,si)+.05,ii.pos.z+ii.r.z*si),H.push(.5+(si-Tt*4)/22,se)},yi=.5+Pt/(nt*2),ui=.5+(Pt+1)/(nt*2);yn(ne,G,yi),yn(ne,-G,yi),yn(Oe,-G,ui),yn(ne,G,yi),yn(Oe,-G,ui),yn(Oe,G,ui)}let J=new _e;J.setAttribute("position",new Wt(N,3)),J.setAttribute("uv",new Wt(H,2));let xt=new Yt(J,nl(16762490,.4));xt.material.side=He,xt.frustumCulled=!1,xt.userData.moving=!0,i.add(xt)}let Ke=[];for(let N=0;N<=_;N+=2)for(let H of[-1,1]){let G=g[N],nt=G.pos.clone().addScaledVector(G.r,H*(ae+1.04));nt.y=(N&&g[N-1].lift>G.lift?G.pos.y:G.y)+ei(G,H*(ae+1))+.42,Ke.push({v:nt,rot:Math.atan2(G.t.x,G.t.z)})}ct(Ut(.12,1.06,.16),hd(5660009),Ke);let Ft=ky(),je=(N,H,G,nt=7.6)=>{let J=g[N],xt=new ze,mt=ae+1.7;Te.push([N,1,3],[N,-1,3]);for(let Pt of[-mt,mt])Ti(.55,nt+3,.55,5857648,Pt,(nt-3)/2,0,xt),Ti(1.2,.5,1.2,2764600,Pt,.1,0,xt);for(let Pt of[nt-.2,nt+2.1])Ti(mt*2+.55,.22,.3,5857648,0,Pt,.12,xt);for(let Pt=-mt+1.2;Pt<mt-1;Pt+=2.4){let ne=Ti(.12,2.6,.12,7634317,Pt,nt+.95,.2,xt);ne.rotation.z=Math.round(Pt/2.4)%2?.75:-.75}let Tt=Ft.sign(H,ae*2-1,2.1,"#11141d","#ffffff");Tt.position.set(0,nt+.95,-.14),Tt.rotation.y=Math.PI,xt.add(Tt),Ti(ae*2-.7,.22,.12,G,0,nt+2,-.14,xt),Ti(ae*2-.7,.22,.12,G,0,nt-.1,-.14,xt);for(let Pt of[-6,-2,2,6]){let ne=new Yt(new In(.5,.14,.2),M0);ne.position.set(Pt,nt-.38,-.1),xt.add(ne)}xt.position.set(J.pos.x,J.y,J.pos.z),xt.lookAt(xt.position.clone().add(J.t)),i.add(xt)};for(let N=150,H=0;N<_-60;N+=190,H++){if(g[N].lift||ot(N,8)||q.some(J=>Math.abs(J-N)<30))continue;let[G,nt]=jy[H%jy.length];je(N,G,nt)}let Zt=[],le=[w+6,w+20,C-20,C-6];for(let N of le)for(let H of[-1,1]){let G=g[N],nt=new ze;Te.push([N,H,8]);for(let xt=0;xt<5;xt++)Ti(1.7,1+xt*.8,14,xt%2?10134453:8555680,H*xt*1.7,(1+xt*.8)/2,0,nt);for(let xt of[-7,0,7])Ti(.22,9,.22,5857648,H*8.2,4.5,xt,nt);let J=Ti(7.6,.24,15,N<w+14?4033535:15025467,H*5,9,0,nt);J.rotation.z=H*.12,nt.position.copy(G.pos).addScaledVector(G.r,H*(ae+3.6)),nt.position.y-=1,nt.rotation.y=Math.atan2(G.t.x,G.t.z),i.add(nt);for(let xt=0;xt<3;xt++)for(let mt=-6;mt<=6;mt+=1.5){let Tt=G.pos.clone().addScaledVector(G.r,H*(ae+3.6+xt*2)).addScaledVector(G.t,mt+m()*.5);Tt.y=G.pos.y+1+xt,Zt.push({v:Tt,sc:1,rot:m()*7,row:xt})}}let B=[15025467,4033535,15906852,15922423].map(N=>ee([[Ut(.36,.48,.24),N,0,.24],[new us(.15,0),13209446,0,.64]])),b=[];for(let N of le)for(let H of[-1,1])for(let G=0;G<5;G++)for(let nt=-6.6;nt<=6.6;nt+=.8){if(x()<.25)continue;let J=g[N],xt=J.pos.clone().addScaledVector(J.r,H*(ae+3.6+G*1.7)).addScaledVector(J.t,nt);xt.y=J.pos.y+G*.8,b.push({v:xt,rot:Math.atan2(J.t.x,J.t.z),shirt:Math.floor(x()*4)})}B.forEach((N,H)=>ct(N,On,b.filter(G=>G.shirt===H),{parent:H<2?i:s}));let O=[],Y=[];for(let N=30;N<_-30;N+=4){let H=g[N];if(Math.abs(H.curve)<.014||ot(N,4))continue;let G=H.curve>0?-1:1,nt=H.pos.clone().addScaledVector(H.r,G*(ae+2.4));nt.y=H.y+ei(H,G*(ae+1))-.2,O.push({v:nt}),Te.push([N,G,3]),N%12<4&&Y.push({i:N,outside:G})}let Q=()=>{let N=new jn(.55,.24,5,9);return N.rotateX(Math.PI/2),N};ct(ee([[Q(),1513759,0,.25],[Q(),15264752,0,.72],[Q(),1513759,0,1.19]]),On,O,{shadow:!0});for(let{i:N,outside:H}of Y){let G=g[N],nt=Ft.sign(G.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");nt.position.copy(G.pos).addScaledVector(G.r,H*(ae+3.3)),nt.position.y+=2.2+ei(G,H*(ae+1)),nt.rotation.y=Math.atan2(G.t.x,G.t.z)+Math.PI,i.add(nt)}let ft=[Ui.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let N=55,H=0;N<C-10;N+=85,H++){if(ot(N,6))continue;let G=g[N],nt=H%2?1:-1,J=new ze;Ti(.3,4,.3,2764600,-4,2,0,J),Ti(.3,4,.3,2764600,4,2,0,J);let xt=Ft.sign(ft[H%ft.length],10,2.8);xt.position.set(0,5.2,-.02),xt.rotation.y=Math.PI,J.add(xt),Ti(10.2,3,.1,2764600,0,5.2,.07,J),J.position.copy(G.pos).addScaledVector(G.r,nt*(ae+7)),J.position.y-=1.2,J.lookAt(J.position.clone().add(G.t)),i.add(J),Te.push([N,nt,5])}je(w,Ui.gameName.toUpperCase(),"#3d8bff"),q.forEach((N,H)=>je(N,"CHECKPOINT "+(H+1),"#ff7a1a")),je(C,"FINISH","#3d8bff");let gt=(N,H,G,nt)=>{let J=g[H];N.position.copy(J.pos).addScaledVector(J.r,G),N.position.y=Math.max(J.y,g[H+2].y)+ei(J,G)+nt,N.rotation.order="YXZ",N.rotation.set(0,Math.atan2(J.t.x,J.t.z),Math.atan(J.bank)),i.add(N)},rt=new Wi([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(N=>new St(...N))),it=[],bt=Object.assign(new Me({color:new wt(3528447).multiplyScalar(2.4),side:He}),{userData:{own:!0}});for(let N=0;N<9;N++){let H=D(.05+N*.105+m()*.03),G=g[H];if(G.lift||g[H+6].lift)continue;let nt=vt(G.curve*260,-4,4),J=new ze;for(let xt=0;xt<3;xt++){let mt=new Yt(new Po(rt),bt);mt.rotation.x=Math.PI/2,mt.position.z=xt*2-2,J.add(mt)}gt(J,H,nt,.12),it.push({i:H,x:J.position.x,z:J.position.z})}let Ct=[.65,1.3].flatMap(N=>[0,1,2,3,4,5].map(H=>[Ut(.4,.42,.2),H%2?16250094:14689836,-1+H*.4,N,0])),z=[-1,1].flatMap(N=>[[Ut(.14,1.55,.14),2764600,N,.78,.14],[Ut(.3,.1,.8),2764600,N,.05,.14],[Ut(.22,.22,.22),16757279,N,1.66,.14]]),lt=[],At=ee([...Ct,...z]);for(let N=0;N<10&&!y.plain;N++){let H=D(.1+N*.088+m()*.02),G=g[H];if(g.slice(H-25,H+8).some(xt=>xt.lift||xt.tunnel)||q.some(xt=>Math.abs(xt-H)<8))continue;let nt=(G.curve>0?-1:G.curve<0||m()<.5?1:-1)*(2.5+m()*3),J=new Yt(At,On);J.castShadow=!0,J.position.copy(G.pos).addScaledVector(G.r,nt),J.position.y=G.y+ei(G,nt),J.rotation.y=Math.atan2(G.t.x,G.t.z),J.userData.moving=!0,i.add(J),lt.push({i:H,x:J.position.x,z:J.position.z,y:J.position.y,off:nt,mesh:J})}return Ft.paint(),u3(i,o,[bt,Ft.surface]),{id:t,name:a,layout:c,S:g,n:_,start:w,finish:C,cps:q,pads:it,hazards:lt,tunnels:U,biome:f,biomeName:l,mirror:d,wet:R,night:!!f.night,lights:f.night?v0(i):null,beside:Te,world:i,sky:E,extra:s,slices:[...r.values()]}}var f3=[15,25,36,47,60,80],rv=Math.PI*.75,d3=Math.PI*2.25;function jc(n,t=f3){let e=n/3.6,i=1;for(;i<t.length&&e>=t[i-1]*.97;)i++;return{gear:i,rpm:Math.min(1,Math.max(.1,e/t[i-1]))}}function ov(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,{gear:a,rpm:l},c,h){r+=(Math.min(1,l)-r)*Math.min(1,h*22);let d=i/2,p=s/2,u=Math.min(i,s)/2-9,f=m=>rv+(d3-rv)*m;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(d,p,u+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=c?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let m=0;m<30;m++){let x=m/30,v=x<r;t.beginPath(),t.arc(d,p,u,f(x),f(x+.025)),t.lineWidth=9,t.strokeStyle=v?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=v?c?14:6:0,t.stroke()}t.shadowBlur=0;let y=f(r);return t.beginPath(),t.moveTo(d+Math.cos(y)*u*.68,p+Math.sin(y)*u*.68),t.lineTo(d+Math.cos(y)*(u+5),p+Math.sin(y)*(u+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(a)}}}var E0=.621371,p3=3.28084,m3=()=>/-(US|GB|LR)$/i.test(navigator.language||""),Qs=dt.get("miles")??m3(),av=()=>Qs;function lv(n){Qs=n,dt.set("miles",n)}var T0=()=>Qs?"mph":"km/h",A0=n=>n*(Qs?E0:1),Sr=n=>`${Math.round(A0(n))} ${T0()}`,Qi=(n,t=1)=>`${(n*(Qs?E0:1)).toFixed(t)} ${Qs?"miles":"km"}`,Go=n=>Qs?`${+(n*E0).toFixed(n<50?1:0)} miles`:`${n} km`,Ps=(n,t=1)=>`${Math.round(n*(Qs?p3:1)/t)*t} ${Qs?"ft":"m"}`,cv=n=>Qs?`${(Math.round(n*2.20462/10)*10).toLocaleString("en")} lb`:`${n.toLocaleString("en")} kg`;var C0=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,Qc=["","Bronze","Silver","Gold"],g3=["","\u{1F949}","\u{1F948}","\u{1F947}"],Md=3528447,x3=11889663,y3=16761375,I0={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:C0},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:Sr},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>Ps(n)}},R0=(n,t)=>t==null||!t?0:n.medals.filter(e=>I0[n.kind].low?t<=e:t>=e).length;function hv(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(R,j)=>[Math.sin(R)*j,Math.cos(R)*j],h=(R,j,$,K)=>Array.from({length:K},(_t,at)=>c(j+($-j)*(at+1)/K,R)),d=(R,j,$,K)=>Array.from({length:K},(_t,at)=>c(s[R],j+($-j)*(at+1)/K));function p(R,j,$){let K=[],_t=R;for(let at=0;at<$;at++){_t+=.2;let ct=c(_t,j);for(let Et=0;Et<40;Et++){let[It,Rt]=c(_t+t.random()*.06,j+(at%2?1:-1)*(12+t.random()*34));if(r(It,Rt,9)){ct=[It,Rt];break}}K.push(ct)}return K}let u=t.trials({arc:h,spoke:d,wild:p,ring:e,S:s,TURN:l}).map((R,j)=>({id:`trial${j}`,kind:"trial",...R}));for(let R of u){let[j,$]=R.route[0],[K,_t]=R.from,at=Math.atan2(j-K,$-_t),ct=[K,_t];t:for(let Et=0;Et<60;Et+=4)for(let It of R.open?[0,6,-6]:[i+4.5,-i-4.5]){let Rt=K-Math.sin(at)*Et+Math.cos(at)*It,kt=_t-Math.cos(at)*Et-Math.sin(at)*It;if(r(Rt,kt,5)){ct=[Rt,kt];break t}}[R.px,R.pz]=ct,R.h=Math.atan2(j-R.px,$-R.pz),R.x=R.px-Math.sin(R.h)*14,R.z=R.pz-Math.cos(R.h)*14}t.zones.forEach(([R,j,$=e],K)=>{let[_t,at]=c(R-34/$,$);u.push({id:`drift${K}`,kind:"drift",name:t.zoneNames[K],medals:t.driftMedals,from:R,to:j,r:$,x:_t,z:at,h:R-34/$+Math.PI/2});for(let ct of[-i+.5,i-.5])o(Array.from({length:21},(Et,It)=>c(R+(j-R)*It/20,$+ct)),.4,.07,x3);for(let ct of[R,j])m("DRIFT ZONE",...c(ct,$),ct+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((R,j)=>{let[$,K]=c(R.a,40);u.push({id:`trap${j}`,kind:"trap",name:t.trapNames[j],medals:[180,210,235],x:$,z:K,h:R.a})});{let R=t.ramp;u.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:R.x-Math.sin(R.dir)*70,z:R.z-Math.cos(R.dir)*70,h:R.dir})}let f=R=>Object.assign(R,{userData:{own:!0}}),y=(R,j=1)=>f(new Me({color:new wt(R).multiplyScalar(1.6),transparent:j<1,opacity:j,depthWrite:j>=1,side:He}));function m(R,j,$,K,_t,at,ct,Et){let It=new ze,Rt=t.steel,kt=_t/2-.3;for(let Mt of[-kt,kt]){let Lt=new Yt(new In(Et?.5:.16,at,Et?.5:.16),Rt);Lt.position.set(Mt,at/2,0),It.add(Lt)}let re=ao(R,_t,Et?2:1.1,"#11141d",ct);re.position.y=at,It.add(tl(re)),It.position.set(j,0,$),It.rotation.y=K+Math.PI,n.add(It)}let x=new _c(3.1,4,36),v=new di(.5,.5,26,8,1,!0),E=y(Md),M=y(Md,.2);for(let R of u)if(R.kind==="trial"){let j=new Yt(x,E),$=new Yt(v,M);j.rotation.x=-Math.PI/2,j.position.set(R.px,.08,R.pz),$.position.set(R.px,13,R.pz),n.add(j,$),m("TIME TRIAL",R.px+Math.sin(R.h)*5,R.pz+Math.cos(R.h)*5,R.h,4.4,3.4,"#35d6ff")}let T=new jn(i-.6,.26,8,40),_=new di(.6,.6,60,8,1,!0),g=[1,.3].map((R,j)=>{let $=new ze,K=y(Md,R);return $.add(new Yt(T,K)),j||$.add(new Yt(_,M)),$.children[0].position.y=1.6,$.visible=!1,$.userData.skin=K,n.add($),$});function w(){g.forEach((R,j)=>{let $=D&&D.route[U+j];if(R.visible=!!$,!$)return;let K=D.route[U+j-1]||[D.px,D.pz];R.position.set($[0],0,$[1]),R.rotation.y=Math.atan2($[0]-K[0],$[1]-K[1]),R.userData.skin.color.set(U+j===D.route.length-1?y3:Md).multiplyScalar(1.6)})}let C=()=>{let R=dt.get("events"+a);return R&&typeof R=="object"?R:{}},A=R=>R.kind==="trap"?dt.get(`trap${a}${R.id.slice(4)}`):R.kind==="jump"?dt.get("jump"+a):C()[R.id],D=null,U=0,k=0,W=null,q=0,ot=null,Z={};function pt(){let R=dt.get("eventWins")||{},j=Object.fromEntries(u.map($=>[t.id+"/"+$.id,R0($,Z[$.id])]).filter(([$,K])=>K>(R[$]||0)));Object.keys(j).length&&dt.set("eventWins",{...R,...j})}Z=Object.fromEntries(u.map(R=>[R.id,A(R)])),pt();let P=R=>Math.max(R0(R,Z[R.id]),dt.get("eventWins")?.[t.id+"/"+R.id]||0);function F(R,j){let $=Z[R.id],K=I0[R.kind],_t=!$||(K.low?j<$:j>$),at=R0(R,j),ct=P(R);_t&&((R.kind==="trial"||R.kind==="drift")&&dt.set("events"+a,{...C(),[R.id]:+j.toFixed(2)}),Z[R.id]=j,pt());let Et=at<3?`${Qc[at+1]} is ${K.show(R.medals[at])}`:"";return{text:`${g3[at]} ${K.show(j)}${_t&&$?"  NEW BEST":""}`.trim(),more:`${R.name}. ${at?`${Qc[at]} medal. `:""}${Et}`,secs:2.4,tone:at?1040:520,medal:at,fresh:at>ct}}let st=()=>{D=null,W=null,w()};return{events:u,stop:st,get target(){return D?{x:D.route[U][0],z:D.route[U][1],name:U===D.route.length-1?"Finish":`Gate ${U+1}`}:null},get line(){if(D){let R=[...D.medals].reverse().find(j=>k<=j);return`\u23F1\uFE0F ${C0(k)}   Gate ${U+1} of ${D.route.length}${R?`   ${Qc[D.medals.indexOf(R)+1]} ${C0(R)}`:""}`}if(W){let R=W.medals.find(j=>q<j);return`\u{1F300} ${Math.round(q)} points${R?`   ${Qc[W.medals.indexOf(R)+1]} ${R}`:"   Gold!"}`}return""},table:()=>u.map(R=>{let j=Z[R.id],$=P(R),K=I0[R.kind];return{...R,icon:K.icon,word:K.word,medal:$,best:j?K.show(j):"",want:$<3?`${Qc[$+1]}: ${K.show(R.medals[$])}`:"Gold won"}}),won:()=>u.filter(P).length,record(R,j){let $=u.find(_t=>_t.id===R);return F($,j)},update(R,j,$){if($)return null;let K=u.find(It=>It.kind==="trial"&&Math.hypot(R.x-It.px,R.z-It.pz)<4.2)||null,_t=K&&K!==ot;if(ot=K,_t)return D=K,U=0,k=0,W=null,w(),{text:K.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(D){k+=j;let[It,Rt]=D.route[U];if(Math.hypot(R.x-It,R.z-Rt)<i+1){if(U++,U<D.route.length)return w(),{tone:700+U*20};let kt=D,re=k;return st(),F(kt,re)}return k>D.medals[0]*1.6+8?(st(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let at=Math.hypot(R.x,R.z),ct=(Math.atan2(R.x,R.z)+l*2)%l,Et=u.find(It=>It.kind==="drift"&&Math.abs(at-It.r)<i+6&&((ct-It.from)%l+l)%l<It.to-It.from)||null;if(Et&&!W)return W=Et,q=0,{text:"DRIFT ZONE",more:"Swing left and right to stay sideways",secs:1,tone:880};if(W&&Et===W)R.drifting&&!R.air&&(q+=Math.abs(Math.sin(vt(R.lead,-1.2,1.2)))*Math.hypot(R.vx,R.vz)*j*12);else if(W){let It=W,Rt=q;if(W=null,Rt>20)return F(It,Rt)}return null}}}var uv=3.4,v3=26,fv=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],Ls={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},_3={"Apex Annie":56,"Dusty Miles":52,"Backfire Bob":47.5},P0=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=qt(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),bd=(n,t,e)=>[[Ut(1.5,.18,.06),16774088,0,e,n],[Ut(1.5,.18,.06),16726576,0,e,-t]],M3=[()=>ee([[Ut(1.8,.62,4),16777215,0,.72],[Ut(1.6,.58,2.2),1778224,0,1.3,-.35],[Ut(1.5,.12,1.8),16777215,0,1.62,-.4],...bd(2.02,2.02,.78),...P0(.82,1.25)]),()=>ee([[Ut(1.95,1.75,4.6),16777215,0,1.4],[Ut(1.75,.62,.1),1778224,0,1.75,2.3],[Ut(1.99,.5,1),1778224,0,1.75,1.35],...bd(2.33,2.33,.8),...P0(.86,1.5)]),()=>ee([[Ut(1.9,.6,4.9),16777215,0,.85],[Ut(1.7,.75,1.6),1778224,0,1.45,.45],[Ut(1.6,.12,1.4),16777215,0,1.86,.4],[Ut(1.5,.1,1.9),2764602,0,1.17,-1.4],...bd(2.47,2.47,.9),...P0(.86,1.55)])];function L0(n,t,e,i){let{car:s}=n,r=s.userData;s.visible=t.size>.02,s.position.set(t.x,0,t.z),s.scale.setScalar(Math.max(.02,t.size)),s.rotation.set(0,t.h,0),n.v=t.v,r.body.rotation.z=vt(t.v*t.turn/42,-1,1)*.085,r.body.rotation.x=-vt(t.push/36,-1,1)*.065;let o=t.push<-7;r.halo.visible=o,r.brake.emissiveIntensity=o?3.4:2;for(let a of r.wheels)a.spin.rotation.x+=t.v*e/.52,a.front&&(a.hub.rotation.y=vt(t.turn*.5,-.4,.4));for(let a of r.flames)a.visible=i,i&&a.scale.set(1,1,.7+Math.random()*.5)}function dv(n,t,e){let i=Math.PI*2,s=(P,F)=>[Math.sin(P)*F,Math.cos(P)*F],r=(P,F,st)=>{let R=Math.ceil(Math.abs(st-F)*P/3);return Array.from({length:R},(j,$)=>s(F+(st-F)*$/R,P))},o=(P,F,st)=>{let R=Math.ceil(Math.abs(st-F)/3);return Array.from({length:R},(j,$)=>s(P,F+(st-F)*$/R))};function a(P){let F=P.length,st=_t=>P[(_t+F)%F],R=P.map((_t,at)=>{let[ct,Et]=st(at-1),[It,Rt]=st(at+1),kt=Math.hypot(It-ct,Rt-Et)||1;return[_t[0]-(Rt-Et)/kt*uv,_t[1]+(It-ct)/kt*uv]});for(let _t=0;_t<3;_t++)R=R.map((at,ct)=>{let Et=[0,0];for(let It=-3;It<=3;It++){let Rt=R[(ct+It+F)%F];Et[0]+=Rt[0]/7,Et[1]+=Rt[1]/7}return Et});let j=R.map((_t,at)=>Math.hypot(R[(at+1)%F][0]-_t[0],R[(at+1)%F][1]-_t[1])||.01),$=R.map((_t,at)=>Math.atan2(R[(at+1)%F][0]-_t[0],R[(at+1)%F][1]-_t[1])),K=$.map((_t,at)=>Math.abs(Le($[(at+F-2)%F],$[(at+2)%F]))/(j[at]*4));return{pts:R,len:j,h:$,bend:K,N:F}}let l=t.spokes,c=[];for(let P of t.rings)c.push(a(r(P,0,i)),a(r(P,i,0)));l.forEach((P,F)=>{let st=l[F+1]??l[0]+i,R=[...o(P,0,t.ring),...r(t.ring,P,st),...o(st,t.ring,0)];c.push(a(R),a([...R].reverse()))});let h=t.random,d=new nn,p=21,u=M3.map(P=>{let F=new wi(P(),On,p/3);return F.castShadow=!0,F.frustumCulled=!1,n.add(F),F}),f=P=>new Kn(6,17).rotateX(-Math.PI/2).translate(0,.085,P+8),y=t.night&&nl(16773324,.3),m=(P,F,st,R)=>{let j=new wi(P,F,R);return j.instanceMatrix=st,j.frustumCulled=!1,n.add(j),j},x=new qr(new Float32Array(48),16);if(t.night){let P=Object.assign(new Me({vertexColors:!0,color:new wt(2.2,2.2,2.2)}),{userData:{own:!0}});[[2.06,.78],[2.37,.8],[2.51,.9]].forEach(([F,st],R)=>{m(ee(bd(F,F,st)),P,u[R].instanceMatrix,p/3),m(f(F),y,u[R].instanceMatrix,p/3)}),m(f(2),y,x,3)}let v=Array.from({length:p},(P,F)=>{let st=F%3,R=Math.floor(F/3),j=c[F%c.length];return u[st].setColorAt(R,new wt(fv[Math.floor(h()*fv.length)])),{kind:st,slot:R,road:j,at:h()*j.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9}}),E=e.map((P,F)=>({rival:P,road:c[F*2%c.length],at:(F+.5)/3*c[F*2%c.length].N,v:0,top:24+F*2,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9,calm:0,near:0})),M=[...v,...E],T=(P,F)=>{for(;F>0;){let st=Math.floor(P.at)%P.road.N,R=(1-P.at%1)*P.road.len[st];if(F<R){P.at+=F/P.road.len[st];break}F-=R,P.at=Math.floor(P.at)+1,P.at>=P.road.N&&(P.at-=P.road.N)}};function _(P){let{pts:F,h:st,N:R}=P.road,j=Math.floor(P.at)%R,$=P.at%1,K=F[j],_t=F[(j+1)%R];P.x=Re(K[0],_t[0],$)+P.knock[0],P.z=Re(K[1],_t[1],$)+P.knock[1],P.h=st[j]+Le(st[j],st[(j+1)%R])*$}for(let P of M)_(P);let g=(P,F)=>{let st=Math.floor(P.at),R=99;for(let j=0;j<14;j++)R=Math.min(R,Math.sqrt(F/Math.max(1e-4,P.road.bend[(st+j)%P.road.N])+j*3*14));return R},w=null,C=null,A=4,D=!1,U=new ze;{let P=(R,j)=>Object.assign(new Me({color:new wt(16761375).multiplyScalar(j),transparent:R<1,opacity:R,depthWrite:R>=1,side:He}),{userData:{own:!0}}),F=new Yt(new jn(6.4,.26,8,40),P(1,1.6)),st=new Yt(new di(.7,.7,70,8,1,!0),P(.22,1.4));F.position.y=1.6,st.position.y=35,U.add(F,st),U.visible=!1,n.add(U)}function k(P){let{road:F}=P,st=[],R=Math.floor(P.at),j=0;for(;st.length<Ls.rings;)j+=F.len[R%F.N],R++,j>=Ls.length*(st.length+1)/Ls.rings&&st.push({x:F.pts[R%F.N][0],z:F.pts[R%F.N][1],h:F.h[R%F.N],after:j});for(let $ of st)$.after=j-$.after;w={c:P,count:3,clock:0,route:st,next:0,left:j,mine:j},W(),C={text:`DUEL: ${P.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let W=()=>{let P=w.route[w.next];U.position.set(P.x,0,P.z),U.rotation.y=P.h,U.visible=!0};function q(P){w=null,U.visible=!1,A=Ls.rest,C=P||C}function ot(P,F,st){let R=w?.c===P&&w.count<=0,j=Math.sin(P.h),$=Math.cos(P.h);if(R)return Math.min(g(P,24),_3[P.rival.name]*(1-vt((w.mine-w.left)/1400,-.05,.07)));let K=Math.min(P.top,g(P,9));if(w?.c===P)return Math.min(g(P,18),Math.max(K,Math.min(38,st)));let _t=!1;for(let at of[...M,{x:F.x,z:F.z,v:st,h:F.h,me:!0}]){if(at===P||at.size<.5)continue;let ct=at.x-P.x,Et=at.z-P.z,It=ct*j+Et*$;if(It<0||It>v3||Math.abs(ct*$-Et*j)>2.3)continue;let Rt=Math.cos(Le(P.h,at.h));!at.me&&Rt<.4||(K=Math.min(K,Math.max(0,at.v*Rt)+Math.max(0,It-8)*.9),at.me&&It<12&&st<3&&(_t=!0))}return P.blocked=_t,Z(P,F,st)?0:K}function Z(P,F,st){if(st<8||P.v<.1&&P.calm||Math.abs(P.x-F.x)>160||Math.abs(P.z-F.z)>160||Math.abs(Math.cos(Le(P.h,Math.atan2(F.vx,F.vz))))>.75)return!1;let R=P.x-F.x,j=P.z-F.z;if(Math.abs(R*F.vz-j*F.vx)/st<4.2)return!1;let K=Math.max(P.v,7),_t=Math.sin(P.h)*K,at=Math.cos(P.h)*K;for(let ct=.1;ct<2.1;ct+=.1)if(Math.hypot(R+(_t-F.vx)*ct,j+(at-F.vz)*ct)<6.5)return!0;return!1}function pt(P,F){t.night&&(d.position.set(F.x,0,F.z),d.rotation.set(0,F.h,0),d.scale.setScalar(Math.max(.001,F.size)),d.updateMatrix(),d.matrix.toArray(x.array,P*16),x.needsUpdate=!0)}return{beam:pt,solids:(P,F)=>M.filter(st=>st.size>.9&&Math.abs(st.x-P)<14&&Math.abs(st.z-F)<14).map(st=>({x:st.x,z:st.z,r:1.15,car:st})),bump(P,F,st){P.shove[0]=vt(P.shove[0]-F*.9,-2,2),P.shove[1]=vt(P.shove[1]-st*.9,-2,2),P.calm||(P.v*=.7),P.calm=2},get target(){if(!w)return null;let{x:P,z:F}=w.route[w.next];return{x:P,z:F,name:w.next===Ls.rings-1?"Finish":`Ring ${w.next+1}`}},get line(){if(!w)return"";if(w.count>0)return`\u{1F3C1} Duel with ${w.c.rival.name}`;let P=Math.round(w.left-w.mine);return`\u{1F3C1} ${Ps(w.mine,5)} to go, ${P<0?"behind":"ahead"} by ${Ps(Math.abs(P))}`},get busy(){return!!w||A>Ls.rest-3},get duel(){return w},cars:v,cruisers:E,get dots(){return e[0].car.visible&&!D?E.map(P=>({x:P.x,z:P.z,paint:P.rival.paint})):[]},get heard(){return M.filter(P=>P.size>.5)},lend(P){D=P;for(let F of E)F.size=0,F.rival.car.visible=!1},stop:()=>{w&&q({text:"",more:"Duel called off",tone:300})},summon(P,F){let st=E[P],R=0,j=1e9;return st.road.pts.forEach(($,K)=>{let _t=($[0]-F.x)**2+($[1]-F.z)**2;_t<j&&(j=_t,R=K)}),st.at=R,_(st),A=0,st},update(P,F,st){let R=Math.hypot(P.vx,P.vz),j=Math.sin(P.h),$=Math.cos(P.h),K=!1;for(let at of M){let ct=at.x-P.x,Et=at.z-P.z;if(Math.abs(ct)>20||Math.abs(Et)>20||at.size<.9){at.side=9;continue}let It=ct*j+Et*$,Rt=Math.abs(ct*$-Et*j);at.side>0&&at.side<9&&It<=0&&Rt<3.5&&Rt>1.9&&!at.calm&&R>27&&R-at.v*Math.cos(Le(P.h,at.h))>14&&(K=!0),at.side=It>0?Math.min(8,It):0,It<0&&(at.side=-1)}if(w){let at=w,ct=Math.ceil(at.count),Et=at.route[at.next],It=Math.hypot(P.x-Et.x,P.z-Et.z);if(at.mine=It+Et.after,at.count>0)at.count-=F,at.count<=0?C={text:"GO",secs:.8,tone:990}:Math.ceil(at.count)<ct&&(C={text:String(Math.ceil(at.count)),secs:.8,tone:440});else{at.clock+=F;let Rt=at.c.rival.name;It<Ls.reach&&at.next<Ls.rings-1?(at.next++,W(),C={tone:700+at.next*60}):It<Ls.reach?q({text:"YOU WIN!",more:`You beat ${Rt} by ${Ps(Math.max(1,at.left))}`,secs:2.2,tone:1040,won:!0}):at.left<=0?q({text:`${Rt.toUpperCase()} WINS`,more:`You were ${Ps(at.mine)} away. Catch them again for another go.`,secs:2.2,tone:330}):(It>700||at.clock>90)&&q({text:"",more:`${Rt} drove off`,tone:300})}}else if(st){A=Math.max(0,A-F);for(let at of E){let ct=Math.hypot(at.x-P.x,at.z-P.z);if(at.near=!A&&at.size>.9&&ct<Ls.near&&R>9&&Math.abs(Le(at.h,P.h))<1?at.near+F:0,at.near>Ls.wait){at.near=0,k(at);break}}}let _t=C;return C=null,_t||(K?{near:!0}:null)},frame(P,F,st,R,j){let $=Math.hypot(P.vx,P.vz);for(let K of M){let _t=st(K)&&!(R&&K.slot>3),at=Math.hypot(K.x-P.x,K.z-P.z);_t&&K.size<.05&&at<60&&F||(K.size=vt(K.size+(_t?1:-1)*F*3,0,1));let ct=ot(K,P,$),Et=w?.c===K&&w.count<=0;K.calm=Math.max(0,(K.calm||0)-F);let It=K.calm&&!Et?Math.min(ct,3):ct;K.push=vt((It-K.v)*3,-22,Et?13*Math.max(.1,1-(K.v/60)**1.5)+1:6),K.v=Math.max(0,K.v+K.push*F),T(K,K.v*F),Et&&(w.left-=K.v*F);for(let kt of[0,1])K.shove[kt]*=Math.exp(-F*.9),K.knock[kt]+=(K.shove[kt]-K.knock[kt])*Math.min(1,F*16);let Rt=K.h;if(_(K),K.turn=F?Le(Rt,K.h)/F:0,K.blocked&&at<14?(K.stuck+=F,K.stuck>1.6&&(K.stuck=-5,j())):K.stuck>0?K.stuck=0:K.stuck=Math.min(0,K.stuck+F),!K.rival){d.position.set(K.x,0,K.z),d.rotation.set(0,K.h,0),d.scale.setScalar(Math.max(.001,K.size)),d.updateMatrix(),u[K.kind].setMatrixAt(K.slot,d.matrix);continue}D||(pt(E.indexOf(K),K),L0(K.rival,K,F,Et&&K.push>5))}for(let K of u)K.instanceMatrix.needsUpdate=!0;U.children[0].rotation.y+=F*.8}}}var th={pins:{h:2.4,r:.42,flat:.42,spring:.3,make:()=>ee([[qt(.3,.22,.5,10),16251131,0,-.95],[qt(.42,.3,.5,10),16251131,0,-.45],[qt(.2,.42,.8,10),16251131,0,.2],[qt(.22,.2,.22,10),14689836,0,.64],[new Pn(.27,10,7),16251131,0,.95]])},crates:{h:1.3,r:.72,flat:.65,spring:.25,make:()=>ee([[Ut(1.24,1.24,1.24),13208906],[Ut(1.3,.16,1.3),10118448,0,.57],[Ut(1.3,.16,1.3),10118448,0,-.57],[Ut(1.3,.16,1.3),14725232]])},barrels:{h:1.3,r:.55,flat:.5,spring:.4,make:()=>ee([[qt(.5,.5,1.3,12),3112182],[qt(.53,.53,.1,12),16054011,0,.3],[qt(.53,.53,.1,12),16054011,0,-.3]])},cones:{h:1.1,r:.4,flat:.3,spring:.35,make:()=>ee([[Je(.36,1.1,10),16738842],[qt(.17,.24,.2,10),16777215,0,.1],[Ut(.85,.08,.85),16738842,0,-.51]])}},D0=(n,t,e,i)=>n.flatMap((s,r)=>Array.from({length:s},(o,a)=>[(a-(s-1)/2)*t,r*i,r*e])),b3={pins:D0([1,2,3,4],1.7,0,1.5),crates:D0([4,3,2],1.36,1.3,0),barrels:D0([3,2,1],1.12,1.3,0),cones:Array.from({length:8},(n,t)=>[t%2?1.2:-1.2,t*3.4,0])},S3=["pins","crates","barrels","pins","cones","crates"],w3=26,E3=130;function pv(n,t){let e=t.random,i=[],s={pins:[],crates:[],barrels:[],cones:[]};t.spokes.forEach(p=>S3.forEach(u=>{for(let f=0;f<400;f++){let y=p+(e()-.5)*2,m=60+e()*300,x=Math.sin(y)*m,v=Math.cos(y)*m,E=t.near(x,v);if(E.d<24||E.d>46||!t.clear(x,v)||i.some(A=>Math.hypot(A.x-x,A.z-v)<48))continue;let M=Math.atan2(x-E.x,v-E.z),T=Math.sin(M),_=Math.cos(M),g=u==="cones"?24:5,w=t.free(x,v,6);for(let A=-E.d+9;w&&A<=g;A+=5)w=t.free(x+T*A,v+_*A,3.4);if(!w)continue;let C={kind:u,x,z:v,h:M,items:[],awake:!1,down:0,clock:0};i.push(C);for(let[A,D,U]of b3[u]){let W={home:{x:x+_*A+T*D,y:U+th[u].h/2,z:v-T*A+_*D,face:M},n:s[u].length};s[u].push(W),C.items.push(W),r(W)}return}}));function r(p){Object.assign(p,{...p.home,vx:0,vy:0,vz:0,roll:0,spin:0,hit:!1,moving:!1,tip:!1})}let o=new nn;o.rotation.order="YXZ";let a=Object.fromEntries(Object.entries(th).map(([p,u])=>{let f=new wi(u.make(),On,Math.max(1,s[p].length));return f.castShadow=!0,f.frustumCulled=!1,n.add(f),s[p].forEach(y=>l(f,y)),[p,f]}));function l(p,u){o.position.set(u.x,u.y,u.z),o.rotation.set(u.roll,u.face,0),o.updateMatrix(),p.setMatrixAt(u.n,o.matrix),p.instanceMatrix.needsUpdate=!0}let c=0;function h(p,u,f,y,m){u.hit||(u.hit=!0,p.down++,c++),Object.assign(u,{vx:f,vz:y,vy:Math.max(u.vy,m),moving:!0,tip:!1});let x=Math.hypot(f,y);x>.5&&(u.face=Math.atan2(f,y),u.spin=Math.min(14,1.5+x/th[p.kind].h*.8)),p.awake=!0}function d(p,u,f){let y=th[p.kind],m=()=>y.h/2+(y.flat-y.h/2)*Math.abs(Math.sin(u.roll));if(u.tip){let E=Math.PI/2,M=p.kind==="crates"?Math.round(u.roll/E)*E:(Math.floor(u.roll/Math.PI)+.5)*Math.PI;u.roll+=(M-u.roll)*Math.min(1,f*9),Math.abs(M-u.roll)<.02&&(u.roll=M,u.moving=!1),u.y=m();return}if(u.vy-=w3*f,u.x+=u.vx*f,u.y+=u.vy*f,u.z+=u.vz*f,u.roll+=u.spin*f,u.y<1.6){let E=Math.exp(-f*1.3);u.vx*=E,u.vz*=E,u.spin*=E}let x=m();if(u.y>x)return;u.y=x,u.vy=u.vy<-2?-u.vy*y.spring:0;let v=Math.exp(-f*2.2);u.vx*=v,u.vz*=v,u.spin=Math.min(u.spin,1+Math.hypot(u.vx,u.vz)/y.flat*.5),Math.hypot(u.vx,u.vz)<1&&u.vy<=0&&(u.vx=u.vz=u.spin=0,u.tip=!0)}return{sites:i,count(){let p=c;return c=0,p},update(p,u){let f=null,y=Math.sin(p.h),m=Math.cos(p.h),x=Math.hypot(p.vx,p.vz);for(let v of i){let E=Math.hypot(p.x-v.x,p.z-v.z);if(E>E3){if(v.down&&!v.awake){for(let T of v.items)r(T),l(a[v.kind],T);v.down=0}}else if(E<60&&x>1.5&&p.y<1.6){let{r:T}=th[v.kind],_=!v.down;for(let g of v.items){if(g.y-p.y>2.1||g.moving&&g.hit&&g.vy>0)continue;let w=g.x-p.x,C=g.z-p.z,A=vt(w*y+C*m,-1.2,1.2),D=w-y*A,U=C-m*A,k=Math.hypot(D,U);if(k>T+.95)continue;let W=.8+Math.random()*.35,q=(1+x*.07)/Math.max(.3,k);h(v,g,p.vx*W+D*q,p.vz*W+U*q,Math.min(7,1+x*.09)*(.6+Math.random()*.5)),p.vx*=.994,p.vz*=.994}if(_&&v.down){if(v.clock=0,v.kind==="crates"||v.kind==="barrels"){for(let g of v.items)if(!g.hit){let w=.25+Math.random()*.45;h(v,g,p.vx*w+Math.random()*4-2,p.vz*w+Math.random()*4-2,Math.random()*3)}}v.kind!=="pins"&&(f={text:"SMASH!",secs:.8,tone:150,nitro:.3})}}if(!v.awake)continue;v.awake=!1;for(let T of v.items)if(T.moving&&(d(v,T,u),v.awake=v.awake||T.moving,T.moved=!0,v.kind==="pins"&&Math.hypot(T.vx,T.vz)>1.2&&T.y<2.4)){for(let _ of v.items)if(!_.hit&&Math.hypot(_.x-T.x,_.z-T.z)<1.05){let g=Math.hypot(_.x-T.x,_.z-T.z)||1;h(v,_,T.vx*.55+(_.x-T.x)/g*1.6,T.vz*.55+(_.z-T.z)/g*1.6,1)}}let M=v.clock;v.clock+=u,v.kind==="pins"&&M<1.5&&v.clock>=1.5&&(f=v.down===10?{text:"STRIKE!",more:"All 10 pins down",secs:2,tone:1040,nitro:1,strike:!0}:{text:`${v.down} PIN${v.down===1?"":"S"}`,more:"Drive away and they stand up again",secs:1.6,tone:620,nitro:v.down*.06}),v.kind==="pins"&&v.clock<1.5&&(v.awake=!0)}return f},frame(p){for(let u of i)for(let f of u.items)f.moved&&(l(a[u.kind],f),f.moved=!1);for(let u in a)a[u].visible=i.some(f=>f.kind===u&&Math.hypot(f.x-p.x,f.z-p.z)<260)}}}var N0=150,mv=20,T3=.36;function A3(n,t,e){let i=Math.floor(e/N0),s=e-i*N0,r=o=>We(on(`${n} weather ${o} ${t}`))()<T3;return r(i)?Math.min(1,r(i-1)?1:s/mv,r(i+1)?1:(N0-s)/mv):0}function gv(n,t,e,i){let s=new Pn(545,24,24),r=new Wt(new Float32Array(s.attributes.position.count*3),3);s.setAttribute("color",r);let o=Object.assign(new Me({vertexColors:!0,side:Dn,fog:!1,depthWrite:!1,transparent:!0,opacity:0}),{userData:{own:!0}}),a=new Yt(s,o);a.visible=!1,a.renderOrder=-1,n.traverse(m=>{m.renderOrder=-2}),n.add(a);let l=i?.16:1,c=m=>new wt(m).multiplyScalar(l),h="",d=0,p="",u=null,f=new wt;function y(m){h=m;let[x,v,E]=co[m].sky.map(c),M=new wt,T=s.attributes.position;f=c(co[m].fog);for(let _=0;_<T.count;_++){let g=T.getY(_);g<80?M.lerpColors(E,v,vt(g/80,0,1)):M.lerpColors(v,x,vt((g-80)/200,0,1)),r.setXYZ(_,M.r,M.g,M.b)}r.needsUpdate=!0}return{on:!0,get kind(){return d>.3?h:""},get level(){return d},get fog(){return f},get dust(){return co[h].dust},force(m){u=m},word(){let m=p;return p="",m},frame(m,x){let v=u===null?p0[e[m]]||"rain":u.kind,E=this.on?u===null?A3(t,m,Date.now()/1e3):u.level:0,M=h&&v!==h?0:E;d<.02&&E>.02&&v!==h&&y(v);let T=d;d+=vt((v===h?E:M)-d,-x*.4,x*.4),T<=.1&&d>.1&&E>.1&&(p=`${co[h].emoji} ${{rain:"Rain",snow:"A snowstorm",sand:"A sandstorm",ash:"Falling ash",meteors:"A meteor shower"}[h]} over ${Ce[e[m]].label}`),a.visible=d>.01,o.opacity=d*.86},haze(m){return d>0&&h?m.lerp(f,d*.85):m},thick:m=>h?m+(co[h].haze*.8-m)*d:m,get light(){return h?1-(1-co[h].dim)*d*.85:1}}}var Ds=520,ai=300,ms=7,eh=160,xv=.0023,gs=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),Vo={roam:{names:["woods","desert","highlands"],sky:()=>Ce.desert,seed:"free-roam",save:"",rings:[ai],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...Ce.coast,peak:Ce.volcano.peak}),seed:"isles",save:"-isles",rings:[ai,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:Ce.coast.sea.color},"roam-frontier":{names:["moon","city","jungle"],sky:()=>({...Ce.moon,sky:[1053756,5523354,15900832],light:15129855,fill:[12170495,5063784],fog:9269150,dim:.8,hills:[7167132,5524102,4143724]}),haze:.55,towers:!0,seed:"frontier",save:"-frontier",rings:[ai,200,100],ramps:[[222,32,0],[140,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:2,turn:.5,far:250,r:34,place:"jungle",word:"wet",grip:2.6,color:3523248}}},Sd=16761375,sl=Math.PI*2/3,F0={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[42,34,30]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[58,50,45]}],zones:[0,1,2].map(n=>[n*sl+.38,n*sl+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[72,64,58]}],zones:[0,1,2].map(n=>[n*sl+.38,n*sl+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]},"roam-frontier":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Frontier Lap",from:n(i,s[2],s[2]+.08,1)[0],route:n(i,s[2]+.1,s[2]+r,15),medals:[56,45,39]},{name:"Spider's Web",from:t(1,40,42,1)[0],route:[...t(1,50,90,1),...n(100,s[1]+.2,s[2]-.15,3),...t(2,110,190,2),...n(200,s[2]+.1,s[0]+r-.1,4),...t(0,210,i-10,2),...n(i,s[0]+r+.08,s[1]+r,4)],medals:[70,58,51]},{name:"Moonwalk",from:n(250,s[0]-.95,s[0]-.9,1)[0],open:!0,route:e(s[0]-.9,250,8),medals:[50,43,39]}],zones:[0,1,2].map(n=>[n*sl+.38,n*sl+.92]),zoneNames:["Stardust Slide","Neon Slide","Canopy Slide"],trapNames:["Orbit Trap","Downtown Trap","Ruins Trap"],jumpMedals:[50,80,105]}},yv=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),uo=(n,t)=>Math.floor(yv(n,t)/(Math.PI*2/3))%3;function R3(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of gs){let a=vt(t*Math.sin(o)+e*Math.cos(o),0,ai),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var C3=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=gs[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),li={len:16,width:10,high:3,soft:2.5};function I3(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>li.len+li.soft||a>li.width/2+li.soft)continue;let l=o<=li.len?o/li.len:1-(o-li.len)/li.soft;return li.high*l*vt((li.width/2+li.soft-a)/li.soft,0,1)}return 0}function vv(n,t,e="roam",i=()=>{},s=[],r=!1){w0(n,t);let o=Vo[e]||Vo.roam,a=o.names,l=C3(o),c=o.save,h=(b,O)=>R3(o.rings,b,O),d=(b,O)=>I3(l,b,O),p=gs[o.lake.region]+o.lake.turn,u={x:Math.sin(p)*o.lake.far,z:Math.cos(p)*o.lake.far,r:o.lake.r},f=new ze,y=new ze;f.add(y),n.add(f);let m=We(on(o.seed)),x=r?g0(o.sky()):o.sky(),v=(b,O)=>(b.set(Ce[a[O]].fog),o.haze&&b.lerp(E,o.haze),r?Jy(b):b),E=new wt(x.fog),M=S0(x,We(5));n.add(M),n.fog=new Ao(x.fog,xv);let T=gv(M,o.save.slice(1)||"lands",a,r),_=null,g=b=>Object.assign(b,{userData:{own:!0}}),w=(b,O,Y=!1)=>{let Q=new Yt(b,O);return Q.receiveShadow=Y,f.add(Q),Q},C=(b,O,Y,Q)=>{let ft=new _e;return ft.setAttribute("position",new Wt(b,3)),ft.setAttribute("color",new Wt(O,3)),Y&&ft.setAttribute("uv",new Wt(Y,2)),ft.computeVertexNormals(),w(ft,g(new pi({vertexColors:!0,side:He,map:Q||null})),!0)};{let b=[],O=[],Y=a.map(bt=>new wt(Ce[bt].ground)),Q=new wt,ft=180,gt=[0,40,90,150,220,290,360,440,530,o.sea?560:720],rt=bt=>{let Ct=(bt/(Math.PI*2/3)%3+3)%3,z=Math.floor(Ct),lt=Ct-z;return Q.copy(Y[z]),lt<.06?Q.lerp(Y[(z+2)%3],.5-lt/.12):lt>.94&&Q.lerp(Y[(z+1)%3],.5-(1-lt)/.12),[Q.r,Q.g,Q.b]},it=(bt,Ct)=>[Math.sin(bt)*Ct,-.02,Math.cos(bt)*Ct];for(let bt=0;bt<ft;bt++){let Ct=bt/ft*Math.PI*2,z=(bt+1)/ft*Math.PI*2;for(let lt=0;lt<gt.length-1;lt++)for(let[At,N]of[[Ct,gt[lt]],[z,gt[lt+1]],[z,gt[lt]],[Ct,gt[lt]],[Ct,gt[lt+1]],[z,gt[lt+1]]])b.push(...it(At,N)),O.push(...rt(At))}if(C(b,O),o.sea){let bt=w(new Kr(3e3,40),_=fd(x,{color:o.sea}));bt.rotation.x=-Math.PI/2,bt.position.y=-1.2}}let A=(b,O,Y,Q,ft)=>{let gt=[],rt=[],it=[],bt=new wt(Q),Ct=b.length,z=0,lt=Ct>3&&Math.hypot(b[0][0]-b[Ct-1][0],b[0][1]-b[Ct-1][1])<.01,At=b.map(([N,H],G)=>{let[nt,J]=b[G?G-1:lt?Ct-2:0],[xt,mt]=b[G<Ct-1?G+1:lt?1:G],Tt=Math.hypot(xt-nt,mt-J),Pt=(mt-J)/Tt*O,ne=-(xt-nt)/Tt*O;return[N+Pt,H+ne,N-Pt,H-ne]});for(let N=0;N<Ct-1;N++){let[H,G]=b[N],[nt,J]=b[N+1],xt=Math.hypot(nt-H,J-G),[mt,Tt,Pt,ne]=At[N],[Oe,yn,yi,ui]=At[N+1];for(let[ii,si,se,pe]of[[mt,Tt,0,z],[Pt,ne,1,z],[yi,ui,1,z+xt],[mt,Tt,0,z],[yi,ui,1,z+xt],[Oe,yn,0,z+xt]])gt.push(ii,Y,si),rt.push(bt.r,bt.g,bt.b),it.push(se,pe/16);z+=xt}C(gt,rt,it,ft)},D=o.rings.map(b=>Array.from({length:145},(O,Y)=>[Math.sin(Y/144*Math.PI*2)*b,Math.cos(Y/144*Math.PI*2)*b])),U=[...D,...gs.map(b=>[[0,0],[Math.sin(b)*ai,Math.cos(b)*ai]])];U.forEach((b,O)=>{if(A(b,ms,.02+O*.002,5858432,br),O>=D.length)for(let Y=14;Y<ai-14;Y+=9){let[Q,ft]=b[1],gt=Y/ai,rt=(Y+4)/ai;A([[Q*gt,ft*gt],[Q*rt,ft*rt]],.16,.05,16774872)}});for(let b of D)A(b,.16,.05,16774872);let k=w(new Kr(u.r,48),g(new $i({color:o.lake.color||Ce[o.lake.place].patch,roughness:.15,metalness:.4})),!0);k.rotation.x=-Math.PI/2,k.position.set(u.x,.04,u.z);let W=new Map,q=new Map,ot=new nn,Z=(b,O,Y)=>Math.floor(b/Y)+","+Math.floor(O/Y),pt=(b,O,Y,Q=0)=>{let ft=(Y===y?"x":"w")+Q+Z(b,O,eh);if(!W.has(ft)){let gt=new ze;gt.userData={near:Q,x:(Math.floor(b/eh)+.5)*eh,z:(Math.floor(O/eh)+.5)*eh},Y.add(gt),W.set(ft,gt)}return W.get(ft)},P=(b,O,{parent:Y=f,shadow:Q=!1,material:ft=On,vary:gt=0,near:rt=0}={})=>{let it=new Map;for(let bt of O){let Ct=pt(bt.x,bt.z,Y,rt);it.has(Ct)||it.set(Ct,[]),it.get(Ct).push(bt)}for(let[bt,Ct]of it){let z=new wi(b,ft,Ct.length);Ct.forEach((lt,At)=>{ot.position.set(lt.x,0,lt.z),ot.rotation.set(0,lt.rot||0,0),ot.scale.setScalar(lt.sc||1),ot.updateMatrix(),z.setMatrixAt(At,ot.matrix),gt&&z.setColorAt(At,b0(lt.x,lt.z,gt))}),z.castShadow=Q,z.computeBoundingSphere(),bt.add(z)}},F=a.map(()=>[[],[],[],[]]),st=a.map(b=>Ce[b].thick),R=(b,O)=>l.some(Y=>Math.hypot(b-Y.x-Math.sin(Y.dir)*24,O-Y.z-Math.cos(Y.dir)*24)<52),j=[],$=[[],[],[]];if(o.towers){let b=We(on(o.seed+" towers"));for(let O of[68,132,168,232,268,334,372,412])a.forEach((Y,Q)=>{if(Y!=="city")return;let ft=Math.floor(O*Math.PI*2/3/34);for(let gt=0;gt<ft;gt++){let rt=Q*Math.PI*2/3+(gt+.5)/ft*Math.PI*2/3,it=Math.sin(rt)*O,bt=Math.cos(rt)*O,Ct=Math.floor(b()*3),z=Math.floor(b()*3);if(b()<.3||h(it,bt).d<ms+13||R(it,bt))continue;j.push({x:it,z:bt}),$[Ct].push({x:it,z:bt,rot:rt,tone:z});let lt=Z(it,bt,20);q.has(lt)||q.set(lt,[]),q.get(lt).push({x:it,z:bt,r:9})}});vd().forEach(({geo:O,material:Y,frames:Q},ft)=>{P(O,$[ft],{shadow:!0,material:Y}),Q.forEach((gt,rt)=>P(gt,$[ft].filter(it=>it.tone===rt),{material:Is}))})}for(let b=-Ds;b<Ds;b+=21)for(let O=-Ds;O<Ds;O+=21){let Y=b+m()*17,Q=O+m()*17,ft=Math.hypot(Y,Q),gt=m(),rt=.7+m()*.7,it=m()*7;if(ft>Ds-8||ft<36||h(Y,Q).d<ms+7||Math.hypot(Y-u.x,Q-u.z)<u.r+5||R(Y,Q)||gt<.3||j.some(lt=>Math.hypot(lt.x-Y,lt.z-Q)<14))continue;let bt=uo(Y,Q),Ct=gt<.55?3:gt<.72?0:gt<.88?1:2;if(F[bt][Ct].push({x:Y,z:Q,sc:rt,rot:it}),Ct===3)continue;let z=Z(Y,Q,20);q.has(z)||q.set(z,[]),q.get(z).push({x:Y,z:Q,r:st[bt][Ct]*rt})}a.forEach((b,O)=>{let[Y,Q,ft,gt,rt]=xd[b](),it={shadow:!0,vary:.22};ho(Y),ho(Q),ho(ft,.6);let bt=F[O][3].filter(z=>Math.hypot(z.x,z.z)<ai),Ct=F[O][3].filter(z=>Math.hypot(z.x,z.z)>=ai);for(let z of bt){let lt=Z(z.x,z.z,20);q.has(lt)||q.set(lt,[]),q.get(lt).push({x:z.x,z:z.z,r:st[O][0]*z.sc})}P(Y,[...F[O][0],...bt],it),P(Y,Ct,{parent:y,vary:.22}),P(Q,F[O][1],it),P(ft,F[O][2]),gt&&P(gt,F[O][1],{material:Is}),rt&&P(rt,F[O][2],{material:Is})});let K=We(on(o.seed+" grass")),_t=a.map(()=>[]),at=(b,O)=>{let{lawn:Y}=Ce[a[uo(b,O)]];Y&&K()*7<Y[0]&&h(b,O).d>ms+1.2&&!R(b,O)&&Math.hypot(b-u.x,O-u.z)>u.r+1&&_t[uo(b,O)].push({x:b,z:O,sc:.7+K()*.7,rot:K()*7})},ct=()=>(ms+1.4+K()**1.8*12)*(K()<.5?-1:1);for(let b of o.rings)for(let O=0;O<Math.PI*2*b;O+=.7){let Y=O/b,Q=b+ct();at(Math.sin(Y)*Q,Math.cos(Y)*Q)}for(let b of gs)for(let O=40;O<ai;O+=.7){let Y=ct();at(Math.sin(b)*O+Math.cos(b)*Y,Math.cos(b)*O-Math.sin(b)*Y)}_t.forEach((b,O)=>{let Y=Ce[a[O]];b.length&&P(gd(Y.ground,Y.tuft[1],9,Y.lawn[1]),b.sort((Q,ft)=>Q.rot-ft.rot),{parent:y,material:Kc,vary:.2,near:150})});let Et=Array.from({length:360},(b,O)=>({x:Math.sin(O/360*Math.PI*2)*(Ds+2),z:Math.cos(O/360*Math.PI*2)*(Ds+2),rot:O/360*Math.PI*2}));P(ee([[Ut(.4,1.4,.4),14689836,0,.7],[Ut(9,.2,.1),16250094,0,1]]),Et);for(let b of l){let O=li.width+li.soft*2,Y=li.len+li.soft,Q=new Kn(O,Y,Math.round(O/1.25),Math.round(Y/1.25)).toNonIndexed(),ft=Q.attributes.position,gt=[];for(let rt=0;rt<ft.count;rt++){let it=ft.getX(rt),bt=ft.getY(rt)+Y/2,Ct=b.x+Math.sin(b.dir)*bt+Math.cos(b.dir)*it,z=b.z+Math.cos(b.dir)*bt-Math.sin(b.dir)*it;ft.setXYZ(rt,Ct,d(Ct,z)+.06,z);let lt=new wt(Math.abs(it)>li.width/2||bt>li.len?16742938:4033535);gt.push(lt.r,lt.g,lt.b)}Q.setAttribute("color",new Wt(gt,3)),Q.computeVertexNormals(),w(Q,g(new pi({vertexColors:!0,side:He})),!0)}let It=gs.map((b,O)=>{let Y=new ze,Q=185;for(let gt of[-ms-1.2,ms+1.2]){let rt=new Yt(new In(.6,8,.6),Ho);rt.position.set(gt,4,0),Y.add(rt)}let ft=ao("SPEED TRAP",ms*2+3,2.2,"#11141d","#ffd21f");return ft.position.y=8,Y.add(tl(ft)),Y.position.set(Math.sin(b)*Q,0,Math.cos(b)*Q),Y.rotation.y=b+Math.PI,f.add(Y),{k:O,a:b,far:Q}}),Rt=new Set((dt.get("wheels"+c)||[]).filter(b=>Number.isInteger(b))),kt=[];for(let[b,O]of gs.entries()){kt.push([Math.sin(O)*80,Math.cos(O)*80,1.3],[Math.sin(O)*265,Math.cos(O)*265,1.3]);let Y=O+Math.PI/3;kt.push([Math.sin(Y)*ai,Math.cos(Y)*ai,1.3]);let Q=l[b*o.ramps.length];kt.push([Q.x+Math.sin(Q.dir)*30,Q.z+Math.cos(Q.dir)*30,3.6])}for(kt.push([u.x,u.z,1.3]);kt.length<24;){let b=m()*Math.PI*2,O=90+m()*(Ds-140),Y=Math.sin(b)*O,Q=Math.cos(b)*O;h(Y,Q).d>25&&!R(Y,Q)&&!(q.get(Z(Y,Q,20))||[]).some(ft=>Math.hypot(ft.x-Y,ft.z-Q)<ft.r+4)&&kt.push([Y,Q,1.3])}a.forEach((b,O)=>{let Y=yd[b]();for(let Q=0;Q<200;Q++){let ft=gs[O]+(m()-.5)*1.7,gt=70+m()*190,rt=Math.sin(ft)*gt,it=Math.cos(ft)*gt,bt=h(rt,it),Ct=bt.d>24&&!R(rt,it)&&Math.hypot(rt-u.x,it-u.z)>u.r+14&&!kt.some(([At,N])=>Math.hypot(At-rt,N-it)<18);for(let At=-1;At<=1&&Ct;At++)for(let N=-1;N<=1;N++)(q.get(Z(rt+At*20,it+N*20,20))||[]).some(H=>Math.hypot(H.x-rt,H.z-it)<9+H.r)&&(Ct=!1);if(!Ct&&Q<199)continue;let z=[{x:rt,z:it,rot:Math.atan2(bt.x-rt,bt.z-it)}];P(Y.solid,z,{shadow:!0}),Y.glow&&P(Y.glow,z,{material:Is});let lt=Z(rt,it,20);q.has(lt)||q.set(lt,[]),q.get(lt).push({x:rt,z:it,r:5});break}});let re=new di(.35,.35,30,8,1,!0),Mt=ee([[new jn(.8,.22,8,20),Sd],[new Pn(.22,8,6),Sd],...[0,1,2,3,4].map(b=>{let O=b/5*Math.PI*2,Y=Ut(.14,.75,.14);return Y.rotateZ(O),[Y,Sd,-Math.sin(O)*.38,Math.cos(O)*.38]})]),Lt=g(new Me({color:new wt(1.8,1.8,1.8),vertexColors:!0})),Dt=g(new Me({color:Sd,transparent:!0,opacity:.22,depthWrite:!1,blending:Nn,side:He})),Ht=kt.map(([b,O,Y],Q)=>{let ft=new ze,gt=new Yt(Mt.clone(),Lt),rt=new Yt(re,Dt);return gt.position.y=Y,rt.position.y=Y+17,ft.add(gt,rt),ft.position.set(b,0,O),ft.visible=!Rt.has(Q),f.add(ft),{n:Q,x:b,y:Y,z:O,group:ft,spinner:gt}});Mt.dispose();let Ot=(b,O,Y)=>{if(Math.hypot(b,O)>Ds-12||R(b,O))return!1;for(let Q=-1;Q<=1;Q++)for(let ft=-1;ft<=1;ft++)if((q.get(Z(b+Q*20,O+ft*20,20))||[]).some(gt=>Math.hypot(gt.x-b,gt.z-O)<gt.r+Y))return!1;return!0},Jt=hv(f,{...F0[Vo[e]?e:"roam"],id:Vo[e]?e:"roam",ring:ai,half:ms,spokes:gs,free:Ot,pave:A,steel:Ho,save:c,random:We(on(o.seed+" events")),traps:It,ramp:l[0],driftMedals:[120,260,400],jumpMedals:F0[Vo[e]?e:"roam"].jumpMedals||[25,40,55]}),Gt=pv(f,{spokes:gs,near:h,free:Ot,random:We(on(o.seed+" smash")),clear:(b,O)=>Math.hypot(b,O)<Ds-40&&Math.hypot(b-u.x,O-u.z)>u.r+12&&!kt.some(([Y,Q])=>Math.hypot(Y-b,Q-O)<16)&&!Jt.events.some(Y=>Math.hypot(Y.x-b,Y.z-O)<22||Y.px!==void 0&&Math.hypot(Y.px-b,Y.pz-O)<22)}),Qt=dv(f,{rings:o.rings,ring:ai,spokes:gs,random:We(on(o.seed+" traffic")),night:r},s),Ee=F0[Vo[e]?e:"roam"].zones,Te=(b,O)=>Math.abs(Math.hypot(b,O)-ai)<20&&Ee.some(([Y,Q])=>{let ft=yv(b,O);return ft>Y-.06&&ft<Q+.06}),tt=Ky(f,{rings:o.rings,ring:ai,spokes:gs,half:ms,night:r,clear:(b,O)=>!R(b,O)&&!Te(b,O)&&Math.hypot(b-u.x,O-u.z)>u.r+4&&!It.some(Y=>Math.hypot(Math.sin(Y.a)*Y.far-b,Math.cos(Y.a)*Y.far-O)<18)}),dn={pos:new X,t:new X(0,0,1),r:new X(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},ye={...x},Ke=new wt,Ft=0,je=null,Zt=null,le=0,B=null;return{id:Vo[e]?e:"roam",roam:!0,S:[dn],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:ye,biomeName:a[0],placeAt:b=>a[uo(b.x,b.z)],world:f,sky:M,extra:y,wheels:Ht,found:Rt,roads:U,lake:u,edge:Ds,heightAt:d,events:Jt,traffic:Qt,smash:Gt,lamps:tt,night:r,weather:T,fallen:()=>Gt.count()+tt.count(),count:()=>`${Rt.size}/${Ht.length} wheels, ${Jt.won()}/${Jt.events.length} events`,surface(b){Ft=uo(b.x,b.z);let O=Math.hypot(b.x-u.x,b.z-u.z)<u.r,Y=Ce[a[Ft]];dn.patch=O||h(b.x,b.z).d>ms+.5&&Math.hypot(b.x,b.z)>18,ye.grip=O?o.lake.grip:Y.patchName==="ice"?4.2:Y.grip,ye.patchName=O?o.lake.word:Y.patchName==="ice"?"snow":Y.patchName,ye.dust=Y.dust,ye.gravity=Y.gravity},near(b,O){let Y=[],Q=Math.floor(b/20),ft=Math.floor(O/20);for(let gt=-1;gt<=1;gt++)for(let rt=-1;rt<=1;rt++){let it=q.get(`${Q+gt},${ft+rt}`);it&&Y.push(...it)}return Y.push(...Qt.solids(b,O)),Y},nearestRoad:(b,O)=>h(b,O),update(b,O,Y){let Q=Y?null:Jt.update(b,O,Qt.busy),ft=Qt.update(b,O,!Y&&!Jt.line);Q=Q||ft,tt.update(b,O);let gt=Gt.update(b,O);gt&&!Q&&(Q=Jt.line?{nitro:gt.nitro,strike:gt.strike}:gt);for(let it of Ht)!Rt.has(it.n)&&Math.hypot(it.x-b.x,it.z-b.z)<3.2&&Math.abs(b.y+1-it.y)<3&&(Rt.add(it.n),dt.set("wheels"+c,[...Rt]),it.group.visible=!1,Q={text:Rt.size===Ht.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${Rt.size}/${Ht.length}`,secs:2,tone:880});let rt=Math.round(Math.hypot(b.vx,b.vz)*3.6);for(let it of It){let bt=b.x*Math.sin(it.a)+b.z*Math.cos(it.a),Ct=Math.abs(b.x*Math.cos(it.a)-b.z*Math.sin(it.a));if(je&&Ct<ms+1&&(je[it.k]-it.far)*(bt-it.far)<0&&rt>40){let z=dt.get("trap"+c+it.k)||0;rt>z&&dt.set("trap"+c+it.k,rt),Q=Jt.record("trap"+it.k,rt)}}if(je=It.map(it=>b.x*Math.sin(it.a)+b.z*Math.cos(it.a)),b.air&&!Zt&&(Zt={x:b.x,z:b.z,t:0}),Zt&&b.air&&(Zt.t+=O),Zt&&!b.air){let it=Math.round(Math.hypot(b.x-Zt.x,b.z-Zt.z));if(Zt.t>.45&&it>=5){let bt=dt.get("jump"+c)||0;it>bt&&dt.set("jump"+c,it),Q=Jt.record("jump",it)}Zt=null}return Q},moved(){je=null,Zt=null,Jt.stop(),Qt.stop()},frame(b,O,Y,Q,ft){Qt.frame(b,O,()=>!Y&&!Jt.target,Q,ft),Gt.frame(b),tt.frame(b),le+=O,T.frame(uo(b.x,b.z),O);let gt=md[T.kind]||Ce[a[uo(b.x,b.z)]].air;gt!==B&&(B=gt,i(gt));for(let rt of Ht)rt.spinner.rotation.y=le*2+rt.n;for(let rt of W.values())rt.visible=Math.hypot(rt.userData.x-b.x,rt.userData.z-b.z)<(rt.userData.near||430);n.fog.color.lerp(T.haze(v(Ke,uo(b.x,b.z))),Math.min(1,O*1.5)),n.fog.density=T.thick(xv),_&&_.userData.veil(T.fog,T.level*.8)}}}var P3="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",_v=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>P3[n%32]).join(""),U0=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,O0=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],nh="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?[sn]?|practice-[a-z0-9]{1,8}|made-[0-8][sz]?[b-df-hj-np]{6,20}",k0=["roam","roam-isles","roam-frontier"],wr=k0.map(n=>n.slice(4)),v5=new RegExp(`^(?:${k0.join("|")})$`),_5=new RegExp(`^(?:${k0.join("|")}|${nh})$`);var Wo=40,L3=.045;function Mv(n,t,e){let i=new Map,s=new X;function r(l){let c=document.createElement("div"),h=document.createElement("i"),d=document.createElement("span");c.className="tag",c.append(h,d),e.append(c);let p=new Float32Array(Wo*12),u=new Float32Array(Wo*16),f=[];for(let v=0;v<Wo-1;v++)for(let E of[0,2]){let M=v*4+E;f.push(M,M+1,M+5,M,M+5,M+4)}let y=new _e;y.setIndex(f),y.setAttribute("position",new rn(p,3)),y.setAttribute("color",new rn(u,4));let m=new Yt(y,new Me({vertexColors:!0,transparent:!0,depthWrite:!1,side:He,fog:!1}));m.frustumCulled=!1,n.add(m);let x={tag:c,dot:h,text:d,ribbon:m,geo:y,pos:p,col:u,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let d=l.trail.at(-1);d&&Math.hypot(d.x-c.x,d.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=L3,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>Wo-1&&l.trail.shift());let p=[...l.trail,c],u=new wt(c.colour);for(let f=0;f<Wo;f++){let y=p[Math.max(0,f-(Wo-p.length))],m=vt((f-(Wo-p.length))/p.length,0,1),x=2.2,v=y.x-Math.sin(y.h)*x,E=y.z-Math.cos(y.h)*x,M=.3+m*.55,T=Math.cos(y.h)*M,_=-Math.sin(y.h)*M;l.pos.set([v-T,y.y+.75,E-_,v+T,y.y+.75,E+_,v,y.y+.45,E,v,y.y+1.15,E],f*12);for(let g=0;g<4;g++)l.col.set([u.r,u.g,u.b,m*.8],(f*4+g)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let u of i.keys())l.some(f=>f.id===u)||o(u);if(!l.length)return;t.updateMatrixWorld();let d=Math.tan(t.fov*Math.PI/360),p=[];for(let u of l){let f=i.get(u.id)||r(u.id);a(f,u,h),s.set(u.x,u.y+2.7,u.z).applyMatrix4(t.matrixWorldInverse);let y=s.z>-1,m=Math.max(1,Math.abs(s.z)),x=s.x/(m*d*t.aspect),v=y?-1:s.y/(m*d),E=y?"\u25BC ":x<-.92?"\u25C0 ":x>.92?"\u25B6 ":"";x=vt(x,-.86,.86),v=vt(v,innerHeight>innerWidth?-.42:-.62,.7);let M=Math.hypot(u.x-c.x,u.z-c.z),T=`${E}${u.name} ${Ps(M,M<100?1:10)}`;T!==f.said&&(f.said=T,f.text.textContent=T);let _=Math.min(innerWidth/2,T.length*3.9+20),g=innerWidth-(innerHeight>innerWidth||v>-.2?0:175),w=vt((x+1)/2*innerWidth,_,g-_),C=(1-v)/2*innerHeight;for(let A of p)Math.abs(A.px-w)<A.half+_&&Math.abs(A.py-C)<26&&(C=A.py+(v<-.4?27:-27));p.push({px:w,py:C,half:_}),f.tag.style.transform=`translate(-50%,-100%) translate(${w.toFixed(1)}px,${C.toFixed(1)}px)`,f.dot.style.background=u.colour,f.tag.classList.toggle("hot",!!u.hot),f.tag.style.opacity=M<9&&!E?.35:1}}}}var ni={round:120,head:5,rest:3,reach:4.6,tell:2,gone:4,alone:12},wd=n=>Math.round(n*10)/10;function bv(n,t){let e=null,i=(o,a=ni.round)=>({k:o.k,r:o.r,n:o.n,it:o.it,left:a,rest:ni.rest,times:{},told:{},late:{},missed:ni.round-a,over:0,lost:0,alone:0,wait:ni.tell}),s=o=>n({t:"tag",k:e.k,r:e.r,n:e.n,it:e.it,left:wd(Math.max(0,e.left)),go:o}),r=(o,a)=>{e.it=o,e.n++,e.rest=ni.rest,e.lost=0,e.wait=ni.tell,t("it",{id:o,by:a})};return{get on(){return!!e&&!e.over},get map(){return e?.k},get it(){return e&&!e.over?e.it:null},get left(){return e?Math.max(0,e.left):0},timeOf:o=>e?.times[o]||0,get ready(){return!!e&&e.rest<=0},begin(o,a){e=i({k:o,r:1+Math.floor(Math.random()*1e9),n:0,it:a[Math.floor(Math.random()*a.length)]}),e.rest=ni.head+1,s(!0),t("go",e)},stop(){e=null},hear(o,a,l){if(o.go)return e&&!e.over&&e.r!==o.r&&e.left>ni.round-3&&e.r>o.r?void 0:(e=i(o),e.rest=ni.head+1,t("go",e));if(!e||e.r!==o.r)return l!==o.k||e&&!e.over||o.left<3?void 0:(e=i(o,o.left),t("it",{id:o.it,joined:!0}));if(!e.over){if(o.n>e.n||o.n===e.n&&o.it<e.it){let c=e.it;e.it=o.it,e.n=o.n,e.rest=ni.rest,e.lost=0,e.wait=ni.tell,t("it",{id:o.it,by:c})}a===e.it&&Math.abs(o.left-e.left)>.7&&(e.left=o.left)}},heard({r:o,secs:a,late:l},c){e?.r===o&&(e.times[c]=a,e.told[c]=!0,l&&(e.late[c]=!0))},step(o,a,l,c){if(!e)return;if(e.over){let u=e.over;e.over+=o,u<2.5&&(e.over>=2.5||e.over>1&&(c||l.every(f=>e.told[f.id])))&&(e.over=3,t("end",this.table()));return}e.left-=o,e.rest-=o,e.times[e.it]=(e.times[e.it]||0)+o;let h=c?e.it:a,d=l.filter(u=>u.id!==h),p=l.find(u=>u.id===h);if((e.alone=d.length?0:e.alone+o)>ni.alone)return e=null,t("off");if((e.lost=l.some(u=>u.id===e.it)?0:e.lost+o)>ni.gone+(e.n?0:ni.head)&&l.length&&(r(l.map(u=>u.id).sort()[0],null),e.it===a&&s(!1)),e.it===h&&p){let u=d.map(f=>({id:f.id,d:Math.hypot(f.x-p.x,f.z-p.z),up:Math.abs(f.y-p.y)})).filter(f=>f.up<2.6).sort((f,y)=>f.d-y.d)[0];e.rest<=0&&u?.d<ni.reach?(r(u.id,h),s(!1)):(e.wait-=o)<=0&&(e.wait=ni.tell,s(!1))}if(e.left<=0&&e.alone>3)return e=null,t("off");if(e.left<=0){e.over=.001,e.told[a]=!0;let u=e.missed>ni.round/3;if(u&&(e.late[a]=!0),c)for(let f of l)e.told[f.id]=!0,e.times[f.id]=wd(e.times[f.id]||0);e.times[a]=wd(e.times[a]||0),n({t:"tagged",r:e.r,secs:e.times[a],late:u}),t("time")}},chase(o,a){if(!e||e.over||e.it!==o)return 0;let l=a.find(h=>h.id===o),c=Math.min(...a.filter(h=>h.id!==o).map(h=>l?Math.hypot(h.x-l.x,h.z-l.z):0));return Number.isFinite(c)?5+Math.min(10,Math.max(0,(c-20)/14)):0},table(){let o=Object.keys({...e.told,...e.times}).map(l=>({id:l,secs:wd(e.times[l]||0),late:!!e.late[l]})),a=Math.min(...o.filter(l=>!l.late).map(l=>l.secs));return o.map(l=>({...l,won:!l.late&&l.secs===a})).sort((l,c)=>l.late-c.late||l.secs-c.secs)}}}var D3={"Apex Annie":[50,53.5],"Dusty Miles":[47.5,52.5],"Backfire Bob":[45,51.5]},N3=13,F3=130;function Sv(n,t){t.traffic.lend(!0);let e=n.map((r,o)=>({id:"bot"+o,rival:r,name:r.name,x:0,y:0,z:0,h:0,v:0,vy:0,turn:0,push:0,size:1,mood:o*2.1,scare:0,bend:0,after:"",tired:"",effort:0,ground:0}));function i(r,o,a,l,c,h){let d=o.find(y=>y.id===a),p=r.h,u=D3[r.name][a===r.id?1:0];if(a===r.id){let y=x=>Math.hypot(x.x-r.x,x.z-r.z)+x.secs*4+(x.id===r.tired?400:0),m=o.filter(x=>x.id!==r.id).map(x=>({p:x,d:y(x)})).sort((x,v)=>x.d-v.d)[0];if(m&&l&&(m.p.id!==r.after?(r.after=m.p.id,r.effort=0):(r.effort+=h)>N3&&(r.tired=r.after,r.after="")),m){let x=Math.min(1.1,Math.hypot(m.p.x-r.x,m.p.z-r.z)/60);p=Math.atan2(m.p.x+m.p.vx*x-r.x,m.p.z+m.p.vz*x-r.z)}u=l?u+c:12}else if(d&&Math.hypot(d.x-r.x,d.z-r.z)<F3){let y=Math.hypot(d.x-r.x,d.z-r.z);(r.scare-=h)<=0&&(r.scare=1.2+Math.random()*1.6,r.bend=(Math.random()-.5)*1.1),p=Math.atan2(r.x-d.x,r.z-d.z)+(r.bend||0)}else r.mood+=h*.35,u=30,p=Math.hypot(r.x,r.z)>220?Math.atan2(-r.x,-r.z)+Math.sin(r.mood)*.7:r.h+Math.sin(r.mood)*.5;let f=Math.hypot(r.x,r.z);if(f>t.edge-90){let y=Math.atan2(r.x,r.z),m=Le(y,p);Math.abs(m)<1.9&&(p=y+(m<0?-1:1)*(1.45+vt((f-t.edge+90)/90,0,1)*.8))}return{way:p,pace:u,hunts:a===r.id}}function s(r,o,a){let l=Math.sin(r.h),c=Math.cos(r.h),{way:h,pace:d}=a,p=Math.max(12,r.v*.8),u=[...t.near(r.x+l*18,r.z+c*18),...t.near(r.x,r.z)],f=null;for(let T of u){let _=T.x-r.x,g=T.z-r.z,w=_*l+g*c,C=_*c-g*l,A=T.r+2;w>0&&w<p&&Math.abs(C)<A&&(!f||w<f.ahead)&&(f={ahead:w,aside:C,need:A});let D=Math.hypot(_,g),U=T.r+1.1;D<U&&D>.01&&r.y<2.5&&(r.x-=_/D*(U-D),r.z-=g/D*(U-D),r.v*=Math.exp(-o*2.5))}let y=Le(r.h,h);f&&(y=(f.aside>0?-1:1)*Math.max(.35,Math.atan2(f.need-Math.abs(f.aside),f.ahead)*2.2));let m=Math.min((a.hunts?2.2:1.7)*Math.min(1,r.v/12+.3),(a.hunts?29:25)/Math.max(5,r.v)),x=vt(y*4,-m,m);r.turn+=(x-r.turn)*Math.min(1,o*7),r.y<=r.ground+.1&&(r.h+=r.turn*o);let v=d*(1-Math.min(.5,Math.max(0,Math.abs(y)-(a.hunts?.4:.6))*.45));r.push=vt((v-r.v)*3,-22,15*Math.max(.15,1-(r.v/62)**1.5)),r.v=Math.max(0,r.v+r.push*o),r.x+=Math.sin(r.h)*r.v*o,r.z+=Math.cos(r.h)*r.v*o;let E=Math.hypot(r.x,r.z);E>t.edge-1&&(r.x*=(t.edge-1)/E,r.z*=(t.edge-1)/E);let M=r.ground;r.ground=t.heightAt(r.x,r.z),r.y>r.ground+.05?(r.vy-=24*o,r.y=Math.max(r.ground,r.y+r.vy*o)):(r.vy=vt((r.ground-M)/o,0,14),r.y=r.ground,r.ground<M-.3&&(r.y=M+r.vy*o))}return{all:e,line(r,o){Object.assign(r,{x:Math.sin(o)*14,z:Math.cos(o)*14,h:o,v:0,y:0,vy:0,turn:0,ground:0})},step(r,o,a,l,c){for(let h=Math.min(r,.1);h>1e-4;h-=1/40){let d=Math.min(h,.025);for(let p of e)s(p,d,i(p,o,a,l,a===p.id?c(p.id):0,d))}e.forEach((h,d)=>{L0(h.rival,h,r,a===h.id&&l&&h.push>5),h.rival.car.position.y=h.y,t.traffic.beam(d,h)})},stop(){t.traffic.lend(!1)}}}var wv="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Ev=280,Er={go:.15,side:.25,turn:.06,high:.3};function B0(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(Ev,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),d=n[Math.floor(h)],p=n[Math.min(n.length-1,Math.floor(h)+1)],u=h%1,f=Re(d[0],p[0],u),y=Re(d[1],p[1],u),m=Re(d[2],p[2],u),x=d[3]+Le(d[3],p[3])*u,v=1/0,E=o;for(let D=Math.max(0,o-10);D<=Math.min(i.length-1,o+45);D++){let U=(i[D].pos.x-f)**2+(i[D].pos.z-m)**2;U<v&&(v=U,E=D)}o=E;let M=i[o],T=f-M.pos.x,_=m-M.pos.z,g=T*M.r.x+_*M.r.z,w=vt(Math.round(((o-s)*un+T*M.t.x+_*M.t.z-a)/Er.go),0,255);a+=w*Er.go;let C=y-M.pos.y-ei(M,g)-(T*M.t.x+_*M.t.z)*U3(i,o),A=w*65536+vt(Math.round(g/Er.side)+32,0,63)*1024+vt(Math.round(Le(Math.atan2(M.t.x,M.t.z),x)/Er.turn)+16,0,31)*32+vt(Math.round(C/Er.high),0,31);for(let D of[262144,4096,64,1])l+=wv[Math.floor(A/D)%64]}return l}var U3=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/un:0;function z0(n,t,e){if(n.length%4||n.length<40||n.length>Ev*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,d)=>h*64+wv.indexOf(d),0);o+=Math.floor(c/65536)*Er.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*Er.side,turn:(Math.floor(c/32)%32-16)*Er.turn,high:c%32*Er.high})}let a=(l,c,h)=>{let[d,p,u,f]=[c-1,c,c+1,c+2].map(y=>r[vt(y,0,r.length-1)][l]);return p+.5*h*(u-d+h*(2*d-5*p+4*u-f+h*(3*(p-u)+f-d)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),d=Math.floor(h),p=h-d,u=vt(s+a("gone",d,p)/un,0,i.length-1.001),f=Math.floor(u),y=u-f,m=i[f],x=i[f+1],v=vt(a("side",d,p),-8,8),E=Math.atan2(m.t.x,m.t.z),M=T=>Re(m.pos[T]+m.r[T]*v,x.pos[T]+x.r[T]*v,y);return[M("x"),Re(m.pos.y,x.pos.y,y)+ei(m,v)+Math.max(0,Re(r[d].high,r[d+1].high,p)),M("z"),E+Le(E,Math.atan2(x.t.x,x.t.z))*y+Re(r[d].turn,r[d+1].turn,p)]})}var fo={Plain:{need:0,look:()=>0,glsl:"0.0"},Stripes:{need:0,look:n=>Math.abs(n)>.09&&Math.abs(n)<.3?1:0,glsl:"within( abs( p.x ), .09, .3 )"},"Two-tone":{need:2,look:(n,t)=>t<.68?1:0,glsl:"1.0 - soft( p.y, .68 )"},Flash:{need:4,look:(n,t,e)=>Math.abs(n)>.55&&Math.abs(t-.7-e*.035)<.15*(1-(e+2.2)/4.8)?1:0,glsl:"soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )"},Fade:{need:6,look:(n,t,e)=>oo.smoothstep(e,-1.2,1.7),glsl:"smoothstep( -1.2, 1.7, p.z )"},Slash:{need:9,look:(n,t,e)=>{let i=(e+t*.8+1.5)/.42;return i>0&&i<3&&i%1<.55?1:0},glsl:"within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )"},Checks:{need:12,look:(n,t,e)=>e<-.35&&(Math.floor(n/.22)+Math.floor(t/.22)+Math.floor(e/.22))%2?1:0,glsl:"( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )"}},H0=Object.keys(fo),O3=`
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${H0.slice(1).map((n,t)=>`  if ( uPattern == ${t+1} ) return ${fo[n].glsl};`).join(`
`)}
  return 0.0;
}
`,Ed="1.5",Tv=n=>n.setRGB(n.r**Ed,n.g**Ed,n.b**Ed);function Av(n){let t={uPattern:{value:0},uSecond:{value:new wt(16777215)}},e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBody;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBody = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+O3).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );
diffuseColor.rgb = pow( diffuseColor.rgb, vec3( `+Ed+" ) );")},t}var Rv=(n,t,e)=>{n.uPattern.value=Math.max(0,H0.indexOf(t)),n.uSecond.value.set(e)},Cv=(n,t,e,i)=>fo[H0[n.uPattern.value]].look(t,e,i);var k3=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float most = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
if ( most > .5 ) outgoingLight *= ( .5 + .62 * ( 1. - exp( ( .5 - most ) / .62 ) ) ) / most;
#include <opaque_fragment>`)},Rd=n=>Object.assign(new Mc(n),{onBeforeCompile:k3}),B3=(n,t)=>new Me({color:new wt(n).multiplyScalar(t)}),Iv=Rd({color:857638,metalness:.7,roughness:.06,clearcoat:1}),Td=Rd({color:14278374,metalness:1,roughness:.18}),z3=new $i({color:1316379,metalness:.2,roughness:.6}),Pv=new $i({color:1052948,roughness:.85}),H3=B3(16773583,2.3),G3=new $i({color:14100014,roughness:.4});function Ad(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],d=oo.clamp((t-r)/(a-r),0,1),p=a-r,u=(l-s)/Math.max(.001,a-i)*p,f=(h-o)/Math.max(.001,c-r)*p,y=d*d,m=y*d;return(2*m-3*y+1)*o+(m-2*y+d)*u+(-2*m+3*y)*l+(m-y)*f}}var Ie=-2.16,an=2.3,Fv={Comet:{width:[[Ie,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[an,.8]],shoulder:[[Ie,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[an,.47]],deck:[[Ie,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[an,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Ie,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[an,.96]],shoulder:[[Ie,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[an,.72]],deck:[[Ie,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[an,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Ie,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[an,.6]],shoulder:[[Ie,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[an,.4]],deck:[[Ie,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[an,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Ie,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[an,1]],shoulder:[[Ie,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[an,.8]],deck:[[Ie,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[an,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Ie,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[an,.72]],shoulder:[[Ie,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[an,.52]],deck:[[Ie,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[an,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9},Pebble:{width:[[Ie,.8],[-1.9,1.02],[-1.3,1.18],[-.7,1.16],[-.15,1.14],[.55,1.14],[1.35,1.16],[1.9,1],[an,.74]],shoulder:[[Ie,.86],[-1.9,1.02],[-1.3,1.12],[-.7,1.08],[-.15,1.04],[.55,1.02],[1.35,1.08],[1.9,.96],[an,.74]],deck:[[Ie,.94],[-1.9,1.08],[-1.3,1.16],[-.7,1.16],[-.15,1.14],[.55,1.12],[1.35,1.06],[1.9,.94],[an,.74]],roof:[[-1.8,1.08],[-1.3,1.62],[-.6,1.94],[.1,1.94],[.75,1.62],[1.4,1.04]],from:-1.8,front:1.4,glassTail:-1.2,lift:0,wheel:.96,spokes:6,size:.8},Mammoth:{width:[[Ie,1.08],[-1.9,1.1],[-1.3,1.12],[-.7,1.1],[-.15,1.08],[.55,1.08],[1.35,1.12],[1.9,1.1],[an,1]],shoulder:[[Ie,.9],[-1.9,.92],[-1.3,.94],[-.75,.95],[-.5,1.02],[.55,1.04],[1.35,1.06],[1.9,1.02],[an,.9]],deck:[[Ie,.9],[-1.9,.9],[-1.3,.9],[-.75,.92],[-.5,1.06],[.55,1.08],[1.35,1.06],[1.9,1.02],[an,.9]],roof:[[-.62,1],[-.5,1.62],[-.1,1.76],[.35,1.72],[1.05,1.08]],from:-.62,front:1.05,glassTail:-.48,lift:.26,wheel:1.34,spokes:6}},V3=n=>({width:Ad(n.width),shoulder:Ad(n.shoulder),deck:Ad(n.deck)}),Tr=.46,ol=[[1.36,.99],[-1.32,1.05]];function W3(n){let t=.32;for(let[e]of ol){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,Tr+Math.sqrt(s*s-i*i)))}return t}function $3({width:n,shoulder:t,deck:e},i){let s=n(i),r=W3(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function rl(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((d,p)=>{for(let u=e;u<=i;u++)r.push(n[p][u][0]*c,n[p][u][1],d)});for(let d=0;d<t.length-1;d++)if(s((t[d]+t[d+1])/2))for(let p=0;p<a-1;p++){let u=h+d*a+p,f=u+1,y=u+a,m=y+1;c>0?o.push(u,f,y,f,m,y):o.push(u,y,f,f,y,m)}}let l=new _e;return l.setAttribute("position",new Wt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function Lv(n,t,e){let i=new Wi([...n.map(([r,o])=>new St(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new St(-r,o))]),s=new Po(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function Dv(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new Ze().compose(new X(i,s,r),new Gi().setFromEuler(new ls(o,a,l)),new X(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,lo(e)]))}}}var me=(n,t,e)=>new In(n,t,e),kn=(n,t,e=16,i=n)=>new di(n,i,t,e),X3={};function q3(n){let t=Fv[n],e=V3(t),{width:i,deck:s}=e,r=Dv(),o=[];for(let _=0;_<=72;_++)o.push(Ie+(an-Ie)*_/72);let a=o.map(_=>$3(e,_));r.add("trim",rl(a,o,0,3)),r.add("paint",rl(a,o,3,9)),r.add("paint",Lv(a[0],Ie,!1)),r.add("paint",Lv(a.at(-1),an,!0));let l=Ad(t.roof),c=[];for(let _=0;_<=40;_++)c.push(t.from+(t.front-t.from)*_/40);let h=c.map(_=>{let g=l(_),w=s(_)-.02,C=Math.max(0,g-w),A=Math.min(1,C/.5);return[[.86-.06*A,w],[.84-.26*A,w+C*.9],[(.84-.26*A)*.86,w+C*.975],[0,w+C]]});r.add("glass",rl(h,c,0,1)),r.add("paint",rl(h,c,1,2));let d=t.front-.72;r.add("paint",rl(h,c,2,3,_=>_>t.glassTail&&_<d)),r.add("glass",rl(h,c,2,3,_=>_<=t.glassTail||_>=d));for(let _ of[-1,1]){let g=Math.max(t.glassTail+.1,-.62),w=s(g);r.add("paint",me(.05,l(g)-w,.11),_*.71,(l(g)+w)/2-.02,g,0,0,_*.42);for(let C of[-.62,.62])r.add("trim",me(.012,.42,.018),_*(i(C)+.003),.66,C,0,0,_*-.04);r.add("chrome",me(.03,.03,.16),_*(i(-.42)+.005),.78,-.42)}let p=i(2.2),u=s(an)-.43;if(r.add("trim",me(p*1.85,.05,.24),0,.29,2.2),r.add("trim",me(p*1.1,.1+u*.7,.05),0,.38+u*.3,2.31),n==="Pebble"){for(let _ of[-1,1])r.add("chrome",kn(.2,.1,20),_*.56,.82,2.14,Math.PI/2-.12),r.add("head",kn(.155,.1,20),_*.56,.825,2.16,Math.PI/2-.12);r.add("chrome",me(.5,.03,.03),0,.62,2.32),r.add("chrome",me(.38,.03,.03),0,.54,2.32)}else if(["Badger","Thumper","Mammoth"].includes(n)){r.add("trim",me(p*1.8,.2,.04),0,s(an)-.13,2.3);for(let _ of n!=="Thumper"?[-.66,.66]:[-.76,-.5,.5,.76])r.add("chrome",kn(.115,.05,18),_,s(an)-.13,2.32,Math.PI/2),r.add("head",kn(.09,.05,18),_,s(an)-.13,2.335,Math.PI/2);for(let _ of[-.2,-.13,-.06])r.add("chrome",me(.74,.014,.03),0,s(an)+_,2.325)}else if(n==="Wisp")r.add("head",me(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let _ of[-.54,.54])r.add("trim",me(.56,.04,.24),_*p/.85,s(2.04)+.012,2.04,.36,_>0?.14:-.14),r.add("head",me(.46,.045,.085),_*p/.85,s(2.07)+.032,2.07,.36,_>0?.14:-.14);for(let _ of[-1,1]){if(r.add("trim",me(.12,.1,1.5),_*1,.33,0),n==="Comet"||n==="Arrow")for(let C=0;C<3;C++)r.add("trim",me(.05,.035,.5),_*(i(-.9)-.06+C*.012),.56+C*.085,-.9,.12);let g=s(t.front-.28)+.1,w=i(t.front-.28);r.add("trim",me(.2,.035,.05),_*(w-.14),g-.03,t.front-.28),r.add("paint",me(.14,.085,.1),_*w,g,t.front-.28,0,_*.2)}let f=i(Ie),y=s(Ie)-.16;if(r.add("trim",me(f*1.8,.26,.05),0,y-.02,Ie-.015),n==="Badger"||n==="Pebble")for(let _ of[-1,1])for(let g of[0,.15])r.add("brake",kn(.075,.05,16),_*(f-.2),y-.08+g,Ie-.04,Math.PI/2);else if(n==="Thumper")for(let _ of[-1,1])for(let g=0;g<3;g++)r.add("brake",me(.15,.16,.04),_*(f-.2-g*.2),y,Ie-.045);else{if(r.add("brake",me(f*1.67,.085,.04),0,y+.02,Ie-.045),n==="Comet")for(let _ of[-.72,.72])r.add("brake",me(.3,.05,.04),_,y-.08,Ie-.045);if(n==="Arrow")for(let _ of[-1,1])r.add("brake",kn(.07,.05,16),_*.62,y-.1,Ie-.04,Math.PI/2)}r.add("chrome",me(.44,.12,.02),0,y-.085,Ie-.05),r.add("trim",me(.34,.05,.02),0,y-.085,Ie-.055),r.add("trim",me(1.7,.14,.3),0,.36,Ie+.08,-.25);for(let _ of[-.24,0,.24])r.add("trim",me(.035,.13,.36),_,.31,Ie);for(let _ of[-.55,.55])r.add("chrome",kn(.095,.2),_,.47,Ie-.04,Math.PI/2),r.add("trim",kn(.068,.02),_,.47,Ie-.145,Math.PI/2);for(let[_,g]of ol)for(let w of[-1,1])r.add("trim",kn(.25,.04,20),w*(g+.08),Tr,_,0,0,Math.PI/2),r.add("caliper",me(.07,.14,.2),w*(g+.125),Tr+.15,_);if(n==="Comet"){let _=new Wi;_.moveTo(-.22,0),_.quadraticCurveTo(.02,.09,.22,.02),_.quadraticCurveTo(0,-.02,-.22,0);let g=new pr(_,{depth:2.08,bevelEnabled:!1,curveSegments:6});g.translate(0,0,-1.04),g.rotateY(-Math.PI/2),r.add("paint",g,0,1.27,-1.93,-.08);for(let w of[-1,1])r.add("trim",me(.05,.2,.46),w*1.05,1.3,-1.93),r.add("trim",me(.07,.3,.16),w*.66,1.11,-1.89,-.2);for(let w=0;w<5;w++)r.add("trim",me(.9,.03,.06),0,s(-1.34-w*.12)+.03,-1.34-w*.12)}else if(n==="Badger"){r.add("paint",me(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",me(1,.05,.09),0,1.57,.02);for(let g of[-.36,-.12,.12,.36])r.add("trim",me(.19,.14,.09),g,1.65,.02),r.add("head",me(.14,.09,.02),g,1.65,.07);for(let g of[-1,1])r.add("trim",me(.36,.32,.04),g*1.02,.3,-1.92);let _=new jn(.62,.055,6,16,Math.PI);_.rotateY(Math.PI/2);for(let[g]of ol)for(let w of[-1,1])r.add("trim",_,w*(i(g)-.01),Tr-.02,g)}else if(n==="Thumper"){let _=(g,w,C)=>{for(let A of[-1,1])for(let D=0;D<16;D++){let U=g+(w-g)*D/16,k=g+(w-g)*(D+1)/16,W=C(U),q=C(k);r.add("trim",me(.2,.012,Math.hypot(k-U,q-W)+.012),A*.2,(W+q)/2+.034,(U+k)/2,-Math.atan2(q-W,k-U))}};_(t.front,an-.06,s),_(t.glassTail,d,g=>l(g)-.03),r.add("paint",me(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",me(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",me(2,.07,.26),0,s(Ie)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",me(1.7,.045,.3),0,1.16,-2,-.1);for(let _ of[-1,1])r.add("paint",me(.045,.32,.3),_*.84,1.02,-1.98,-.15),r.add("trim",me(.03,.1,1.1),_*(i(1.36)-.02),.4,.55)}else if(n==="Pebble"){for(let _ of[-1,1])r.add("chrome",me(.04,.04,.9),_*.42,1.98,-.3);for(let _ of[-.62,0])r.add("chrome",me(.88,.03,.04),0,2,_);r.add("caliper",me(.66,.22,.44),0,2.12,-.32);for(let _ of[-1,1])r.add("trim",me(.05,.235,.455),_*.2,2.12,-.32);r.add("trim",kn(.012,.7,6),.6,1.75,-1.4,-.3),r.add("head",new us(.055,1),.6,2.1,-1.51)}else if(n==="Mammoth"){for(let g of[-1,1])r.add("paint",me(.1,.34,1.5),g*1.03,1.05,-1.38),r.add("trim",me(.13,.04,1.52),g*1.03,1.235,-1.38);r.add("paint",me(2,.34,.09),0,1.05,-2.1),r.add("trim",me(1.94,.03,1.42),0,.925,-1.38);for(let g of[-1,1])r.add("trim",kn(.05,.72,10),g*.82,1.52,-.86),r.add("trim",kn(.045,.95,10),g*.82,1.45,-1.18,.72);r.add("trim",kn(.05,1.7,10),0,1.86,-.86,0,0,Math.PI/2);for(let g of[-.54,-.18,.18,.54])r.add("trim",kn(.12,.1,14),g,1.98,-.86,Math.PI/2),r.add("head",kn(.095,.1,14),g,1.98,-.84,Math.PI/2);for(let g of[-.42,.42])r.add("chrome",kn(.04,.62,10),g,.62,2.44);for(let g of[.4,.66,.92])r.add("chrome",kn(.04,g>.9?.9:1.5,10),0,g,2.45,0,0,Math.PI/2);r.add("trim",kn(.05,.95,10),1,1.42,.78),r.add("trim",me(.13,.13,.16),1,1.9,.82);let _=new jn(.64,.07,6,16,Math.PI);_.rotateY(Math.PI/2);for(let[g]of ol)for(let w of[-1,1])r.add("trim",_,w*(i(g)-.01),Tr-.02,g);r.add("caliper",kn(.3,.16,16),-.35,1.03,-1.5),r.add("rubber",new jn(.36,.14,8,18),-.35,1.06,-1.5,Math.PI/2)}else{let _=new Wi;_.moveTo(-.5,0),_.lineTo(.45,0),_.lineTo(-.4,.42),_.lineTo(-.55,.4);let g=new pr(_,{depth:.05,bevelEnabled:!1});g.translate(0,0,-.025),g.rotateY(-Math.PI/2);for(let w of[-1,1])r.add("paint",g,w*.9,.96,-1.65),r.add("paint",kn(.04,.75,12,.2),w*.42,1.02,-1.45,-Math.PI/2+.2)}let m=[[.27,-.2],[.4,-.22],[.455,-.17],[Tr,-.08],[Tr,.08],[.455,.17],[.4,.22],[.27,.2]].map(([_,g])=>new St(_,g)),x=new vc(m,24);x.rotateZ(Math.PI/2);let v=Dv(),E=t.spokes,M=new jn(.29,.035,8,24);M.rotateY(Math.PI/2);for(let _ of[-1,1]){v.add("rim",M,_*.19);for(let g=0;g<E*2;g++){let w=(Math.floor(g/2)/E+(g%2?.2:-.2)/E)*Math.PI*2;v.add("rim",me(.035,.27,.15/E+.006),_*.19,Math.cos(w)*.15,Math.sin(w)*.15,w)}v.add("rim",kn(.085,.05,12),_*.2,0,0,0,0,Math.PI/2)}let T=(_,g)=>{let w=new jr(_,g,12,1,!0);return w.translate(0,g/2,0),w.rotateX(-Math.PI/2),w};return{lamp:y,body:r.merged(),tyre:x,rim:v.merged().rim,flameOuter:T(.2,2),flameInner:T(.11,1.1)}}var Uv=(n,t)=>new Me({color:new wt(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:Nn,depthWrite:!1,side:He}),Y3=Uv(16738836,1.15),Z3=Uv(3120383,1.25),J3=new Ni({map:Rs(),color:16722462,transparent:!0,opacity:0,blending:Nn,depthWrite:!1});function G0(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=Rd({color:t,metalness:.75,roughness:.24,envMap:Td.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var Nv=85,K3=new pi({vertexColors:!0});function j3(n,t,e,i){let s=i.uSecond.value,r=new wt,o={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462,caliper:14100014,rubber:1052948},a=[],l=new wt,c=(d,p,u=0,f=0,y=0,m=1)=>{let x=d.index?d.toNonIndexed():d.clone(),v=x.attributes.position.count,E=new Float32Array(v*3);l.set(p);for(let M=0;M<v;M++)l.toArray(E,M*3);if(p===e)for(let M=0,T=x.attributes.position;M<v;M++)Tv(r.copy(l).lerp(s,Cv(i,T.getX(M),T.getY(M),T.getZ(M)))).toArray(E,M*3);x.deleteAttribute("uv"),x.scale(m,m,m),x.translate(u,f,y),x.setAttribute("color",new rn(E,3)),a.push(x)};for(let[d,p]of Object.entries(n.body))o[d]!==void 0&&c(p,o[d],0,t.lift,0);for(let[d,p]of ol)for(let u of[-1,1]){let f=[u*p,Tr*t.wheel,d,t.wheel];c(n.tyre,1052948,...f),c(n.rim,13225430,...f)}let h=new Yt(lo(a).scale(t.size||1,t.size||1,t.size||1),K3);return h.castShadow=!0,h.visible=!1,a.forEach(d=>d.dispose()),h}function V0(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?Nv-10:Nv);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function ih(n,t,e="Plain",i=16777215){let s=n.userData;if(s.skin.color.set(t),Rv(s.art,e,i),s.far){s.far.geometry.dispose(),s.far.removeFromParent(),s.far=null,s.body.visible=!0;for(let r of s.wheels)r.hub.visible=!0}}function tr(n=15659509,t=!1,e="Comet"){let i=Fv[e],s=X3[e]||=q3(e),r=new ze,o=new ze,a=i.size||1;r.add(o);let l=new ze;l.position.y=i.lift,l.scale.setScalar(a),o.add(l),r.rotation.order="YXZ";let c=Rd({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),h=Av(c),d=new $i({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),p={paint:c,trim:z3,glass:Iv,chrome:Td,head:H3,brake:d,caliper:G3,rubber:Pv};for(let[x,v]of Object.entries(s.body)){let E=new Yt(v,p[x]);E.castShadow=x==="paint"||x==="trim",E.receiveShadow=x==="paint",l.add(E)}let u=[],f=[];for(let[x,v]of ol)for(let E of[-1,1]){let M=new ze,T=new ze;M.position.set(E*v*a,Tr*i.wheel*a,x*a),M.scale.setScalar(i.wheel*a),M.add(T);let _=new Yt(s.tyre,Pv);_.castShadow=!0;let g=new Yt(s.rim,Td);f.push(g),T.add(_,g),r.add(M),u.push({hub:M,spin:T,front:x>0})}let y=[];for(let x of[-.55,.55]){let v=new ze;v.position.set(x,.47,Ie-.14),v.visible=!1,v.add(new Yt(s.flameOuter,Y3),new Yt(s.flameInner,Z3)),l.add(v),y.push(v)}let m=new Vi(J3.clone());if(m.position.set(0,s.lamp,Ie-.12),m.scale.set(2.6,.7,1),m.visible=!1,l.add(m),t){let x=new Me({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(v=>{v.isMesh&&(v.material=x,v.castShadow=v.receiveShadow=!1)})}return r.userData={art:h,makeFar:()=>j3(s,i,c.color,h),body:o,wheels:u,rims:f,flames:y,halo:m,skin:c,brake:d,shiny:[c,Iv,Td]},r}var $o={mass:1250,power:400,top:0,gears:[15,25,36,47,60,80],shift:.2,rear:1,front:.48,base:2.6,tall:.5,lag:.13,lazy:1,swing:1.05,grip:1.02,loose:1,tail:.96,soft:1,fill:1,drag:9e-4,glide:.2},Ai={Comet:{...$o,about:"All-rounder coupe: balanced, rear-wheel drive",need:null},Badger:{...$o,about:"Rally hatch: four-wheel drive, soft springs, at home on loose ground",mass:1180,power:395,top:-2,rear:.55,front:.55,base:2.5,tall:.58,lag:.17,loose:1.35,soft:1.35,need:{medal:1,wheels:3}},Arrow:{...$o,about:"Speedster: engine behind you, quick to turn and quick to slide",mass:1080,power:440,top:3,gears:[16,27,39,51,64,82],shift:.11,front:.42,base:2.55,tall:.4,lag:.09,lazy:.88,swing:.92,grip:1.01,loose:.9,tail:.9,soft:.65,need:{medal:3,wheels:8}},Thumper:{...$o,about:"Muscle car: huge pull, heavy nose, long slides",mass:1720,power:450,top:1,gears:[18,32,47,62,82],shift:.3,front:.55,base:2.8,tall:.55,lag:.18,lazy:1.18,swing:1.2,grip:.98,tail:.9,soft:1.3,need:{medals:4,wheels:14}},Wisp:{...$o,about:"Featherweight: sticks to corners, runs out of speed on straights",mass:760,power:360,top:-3,shift:.14,front:.47,base:2.35,tall:.4,lag:.08,lazy:.82,swing:.9,grip:1.1,loose:.85,soft:.6,need:{golds:5,wheels:24}},Pebble:{...$o,about:"Tiny bubble car: front-wheel drive, light, fills its nitro fast",mass:690,power:360,top:-3,gears:[14,23,33,44,57,78],shift:.18,rear:0,front:.6,base:2.05,tall:.55,lag:.12,lazy:.9,swing:1,grip:1.06,soft:1.25,fill:1.4,need:{medals:7,wheels:18}},Mammoth:{...$o,about:"Monster pickup: two and a half tonnes, slow to turn, shrugs off barriers",mass:2600,power:385,top:-1,gears:[15,27,41,57,78],shift:.32,rear:.5,front:.54,base:3.2,tall:.85,lag:.25,lazy:1.35,swing:1.25,grip:.97,loose:1.4,tail:1,soft:1.7,need:{medals:11,wheels:32}}},Ov=n=>vt(1-.45*(1250/n.mass)**1.3,.38,.85),Xo={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},Cd={Bronze:1,Silver:2,Gold:3},qo=()=>{let n=dt.get("tour");return n&&typeof n=="object"?n:{}},kv=(n,t)=>{let e=Cd[n]||0;e>(dt.get("rank")||0)&&dt.set("rank",e);let i=qo();t.startsWith("tour-")&&e>(i[t]||0)&&dt.set("tour",{...i,[t]:e})},Bv=n=>Cd[n]||0,W0=n=>Object.keys(Cd).find(t=>Cd[t]===n)||"",Q3=()=>wr.reduce((n,t)=>n+(dt.get("wheels"+t)?.length||0),0),$0=n=>{let t=Ai[n].need;if(!t)return!0;let e=Object.values(qo());return Q3()>=t.wheels||t.medal&&(dt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},zv=n=>{let t=Ai[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var Oi=26,q0=.115,Hv=.74,X0=.6,Gv=1,tR=15,Wv=16,Vv=n=>{let t=Math.abs(n)/q0;return Math.sign(n)*(t<1?t*(1.5-.5*t*t):Hv+(1-Hv)/(1+(t-1)**2*.9))},eR=n=>vt(.62+1.25*n-1.02*n*n,.3,1),$v=n=>({front:n.front,wheel:0,yaw:0,steer:0,lead:0,spin:0,wide:0,gear:1,rpm:.1,shift:0,load:1,felt:0,feltSide:0});function Xv(n,t,e,i,s){let r=Math.sin(n.h),o=Math.cos(n.h),a=n.vx*r+n.vz*o,l=n.vx*o-n.vz*r,c=Math.hypot(a,l),h=t.base*(1-t.front),d=t.base*t.front,p=t.gears,u=p.length;n.shift>0?n.shift-=s:n.gear<u&&n.rpm>.97&&a>p[n.gear-1]*.9?(n.gear++,n.shift=t.shift):n.gear>1&&a<p[n.gear-2]*(e.gas?.72:.8)&&(n.gear--,n.shift=t.shift*.5);let f=Math.max(0,a)/p[n.gear-1]*(1+n.spin*.5);n.rpm+=(vt(n.shift>0?f*.8:Math.max(f,e.gas?.22:.1),0,1.04)-n.rpm)*(1-Math.exp(-s*16));let y=0;e.gas&&n.shift<=0&&a>-.5&&(y=t.power/p[n.gear-1]*eR(n.rpm)*vt((e.top+1.5-a)/3,0,1));let m=e.gas?0:1.1+1.6*n.rpm;n.front+=(vt(t.front-n.felt/Oi*t.tall/t.base,.12,.9)-n.front)*(1-Math.exp(-s/t.lag));let x=t.grip*i.grip,v=n.front*n.load,E=(1-n.front)*n.load,M=x*Oi*v*(1-.22*(v/t.front-1)),T=x*Oi*E*(1-.22*(E/(1-t.front)-1)),_=0,g=0;e.gas&&(a<-.5?(_=M*.9,g=T*.9):(_=y*(1-t.rear),g=y*t.rear)),e.brake&&(a>1?(_-=M*.92,g-=T*.8):a>-11&&(_-=4,g-=4));let w=Math.max(0,g/Math.max(.1,T)-1),C=Math.max(0,_/Math.max(.1,M)-1);n.spin+=(vt(Math.max(w,C*.7)*1.6,0,1)-n.spin)*(1-Math.exp(-s*14)),_=vt(_,-M,M*.92),g=vt(g,-T,T*.92);let A=Math.sqrt(1-(_/Math.max(.1,M))**2*.8),D=Math.sqrt(1-(g/Math.max(.1,T))**2*.8),U=Math.sign(e.steer)!==Math.sign(n.steer)||!e.steer?7.5:Re(7,3.7,vt(c/55,0,1));n.steer+=vt(e.steer-n.steer,-U*s/t.lazy,U*s/t.lazy);let k=Math.max(Math.abs(a),5),W=Math.atan2(l+h*n.yaw,k);n.lead=Math.abs(a)>5?-Math.atan2(l,Math.abs(a)):0;let q=n.steer,ot=n.yaw-n.feltSide/Math.max(8,c),Z=n.lead+ot*.16,pt=vt((Math.abs(Z)-(e.drift?.3:.13))/(e.drift?.22:.16),0,2)*(e.help?1:.6);a>8&&Math.sign(q)!==-Math.sign(Z)&&(q-=Math.sign(Z)*pt);let P=Re(X0*.8,q0*1.12,vt((Math.abs(a)-3)/15,0,1)),F=vt((a>3?W:0)+vt(q,-1,1)*P,Math.abs(n.lead)>.2?-Gv:-X0,Math.abs(n.lead)>.2?Gv:X0);n.wheel+=vt(F-n.wheel,-7*s,7*s);let st=n.wheel-W,R=-Math.atan2(l-d*n.yaw,k),j=e.hand&&a>8?.34:e.drift?t.tail:1-n.spin*.35*t.rear,$=M*A*Vv(st),K=T*1.06*D*j*Vv(R);n.wide=vt((Math.abs(st)/q0-1)*2,0,1);let _t=_*Math.cos(n.wheel)+g-$*Math.sin(n.wheel);e.hand&&a>8&&(_t-=T*.16),e.gas&&a>-.5&&(_t+=((e.nitro?tR:0)+(e.push||0))*vt((e.top-a)/6,0,1)),_t-=Math.sign(a)*(t.drag*a*a+(Math.abs(a)>.3?.35+m:0))+i.slope*9+(e.nitro?0:i.drag*a),a>e.top&&(_t-=(a-e.top)*1.4);let at=$*Math.cos(n.wheel)+K+i.bank,ct=(h*$-d*K)/(t.swing*t.base*t.base*.25),Et=vt((Math.abs(a)-2.5)/4,0,1);if(n.yaw+=(ct-ot*(e.drift?3:e.help?7:4.5))*s*Et,n.yaw=Re(a*Math.tan(n.wheel)/t.base,n.yaw,Et),n.h+=n.yaw*s,n.vx+=(_t*r+at*o)*s,n.vz+=(_t*o-at*r)*s,Et<1){let Rt=Math.sin(n.h),kt=Math.cos(n.h),re=n.vx*Rt+n.vz*kt,Mt=(n.vx*kt-n.vz*Rt)*Et;n.vx=re*Rt+Mt*kt,n.vz=re*kt-Mt*Rt,!e.gas&&!e.brake&&Math.abs(re)<.25&&(n.vx=n.vz=0)}let It=Math.hypot(n.vx,n.vz);if(e.drift&&It>1&&Math.abs(n.lead)>.08){let Rt=Math.abs(at*Math.sin(n.lead))*t.glide*s;n.vx+=n.vx/It*Rt,n.vz+=n.vz/It*Rt}n.felt=_t,n.feltSide=at}var Y0=[{name:"Apex Annie",medal:"Gold",ease:1.08,body:"Arrow",paint:15906852,art:"Flash",second:2303534,top:58,corner:26,accel:16,lane:3.6},{name:"Dusty Miles",medal:"Silver",ease:1.18,body:"Thumper",paint:10135480,art:"Stripes",second:2572395,top:56,corner:22,accel:14,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",ease:1.36,body:"Badger",paint:13201727,art:"Two-tone",second:15853264,top:51,corner:18,accel:12,lane:0}];function qv(n){return Y0.map(t=>{let e=tr(t.paint,!1,t.body);return ih(e,t.paint,t.art,t.second),n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function Yv({S:n,start:t,biome:e},{top:i,corner:s,brake:r,accel:o}){let a=e.slick||1,l=sh(n.map(h=>h.curve),7),c=n.map((h,d)=>Math.min(i,Math.sqrt(s*a*(h.patch?.8:1)/Math.max(Math.abs(l[d]),1e-4))));for(let h=c.length-2;h>=0;h--)c[h]=Math.min(c[h],Math.sqrt(c[h+1]**2+2*r*a*un));c[t]=0;for(let h=t+1;h<c.length;h++)c[h]=Math.min(c[h],Math.sqrt(c[h-1]**2+2*o*Math.max(.05,1-(c[h-1]/(i+3))**1.5)*un));return c}function Zv({S:n,start:t},e){let i=new Array(n.length).fill(0);for(let s=t+1;s<n.length;s++)i[s]=i[s-1]+un/Math.max(3,(e[s]+e[s-1])/2);return i}var nR=n=>Zv(n,Yv(n,{top:57,corner:26,brake:14,accel:15}))[n.finish]*.994;function Jv(n,t){let{finish:e}=t,i=nR(t);for(let s of n){let r=Yv(t,{...s,brake:16}),o=t.biome.slick||1;s.times=Zv(t,r);let a=i*s.ease/s.times[e],l=r.map(c=>c/a);s.times=s.times.map(c=>c*a),s.finishTime=s.times[e],sR(s,t,l,o/a/a)}}var iR={Gold:.955,Silver:.985,Bronze:1.035};function Kv(n,t,e){let i=n.find(r=>r.medal==="Bronze").finishTime,s=Math.min(t*i,e?e*1.03:1/0);for(let r of n)r.form=Math.min(1,r.finishTime/(s*iR[r.medal]))}var sh=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function sR(n,t,e,i){let{S:s}=t,r=s.length,o=sh(s.map((u,f)=>vt(n.lane*(1-Math.min(1,n.times[f]/6)*.6)+u.curve*180,-5.5,5.5)),3);for(let u of t.hazards){let f=o[u.i]>=u.off?1:-1,y=3.2;if(Math.abs(o[u.i]-u.off)>y)continue;let m=Math.abs(u.off+f*y)<6?u.off+f*y:u.off-f*y;for(let x=-30;x<=22;x++){let v=u.i+x;if(v<0||v>=r)continue;let E=vt(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[v]=Re(o[v],m,E*E*(3-2*E))}}let a=s.map((u,f)=>[u.pos.x+u.r.x*o[f],u.pos.z+u.r.z*o[f]]),l=a.map((u,f)=>{let y=a[Math.min(f,r-2)],m=a[Math.min(f,r-2)+1];return Math.atan2(m[0]-y[0],m[1]-y[1])}),c=sh(l.map((u,f)=>f?Le(l[f-1],u)/un:0),3),h=sh(c.map((u,f)=>Math.sign(u)*.34*vt((e[f]*e[f]*Math.abs(u)/(n.corner*i)-.62)/.3,0,1)),5),d=sh(e.map((u,f)=>f<r-1?(e[f+1]**2-u*u)/(2*un):0),2),p=[];for(let u=1;u<r-1;u++)s[u].lift-s[u+1].lift>1&&p.push({at:n.times[u],y:s[u].y,up:(s[u].y-s[u-1].y)/un*e[u]});n.plan={line:o,h:l,bend:c,slip:h,push:d,v:e,jumps:p,pull:t.biome.gravity||30}}function Id(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=vt((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1,h.out=0;else if(h.out){let d=h.plan.line[h.i],p=d+h.dodge<0?-6:6;h.out+=e,h.chasing=!1,h.clock+=e*Math.max(0,1-h.out/2.4)*(h.form||1),h.dodge+=(p-d-h.dodge)*Math.min(1,e*1.6)}else{let d=(h.i-i)*un,p=Math.sign(d)*vt((Math.abs(d)-30)/1500,0,.06);h.clock+=e*(1-p*a)*(h.form||1),h.chasing=p*a<-.02;let u=0,f=h.plan.line[h.i];for(let y of s?[c,...n]:[]){let m=y===c?y.side:y.plan.line[y.i]+y.dodge,x=f+h.dodge-m;y!==h&&Math.abs(h.i-y.i)*un<5.5&&Math.abs(x)<2.7&&(u+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=vt(h.dodge+(u?u*5:-h.dodge*.8)*e,-6-f,6-f)}rh(h,t)}}function rh(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=m=>Re(m[s],m[s+1],c),c=vt((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,d=n.car.userData;n.x=Re(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Re(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v)*(n.out?Math.max(0,1-n.out/2.4):1):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let p=Re(r.y,o.lift<r.lift-1?r.y:o.y,c)+ei(r,h),u=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/un;n.air=!1;for(let m of a.jumps){let x=i-m.at,v=m.y+m.up*x-a.pull/2*x*x;x>0&&x<4&&v>p&&(p=v,u=(m.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,p,n.z);let f=a.h[s]+Le(a.h[s],a.h[s+1])*c,y=l(a.bend);n.car.rotation.set(-Math.atan(u),f+n.slip,n.air?0:Math.atan(r.bank)),d.body.rotation.z=vt(n.v*n.v*y/Oi,-1,1)*.08,d.body.rotation.x=-vt(n.push/Oi,-1,1)*.06,n.braking=n.push<-7,d.brake.emissiveIntensity=n.braking?3.4:2,d.halo.visible=n.braking;for(let m of d.wheels)m.spin.rotation.x=i*40,m.front&&(m.hub.rotation.y=vt(y*9-n.slip*1.1,-.5,.5))}var Fs=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"},{name:"Moonlight Cup",emoji:"\u{1F319}",tracks:[8,10,13,18],how:"n",prize:"Navy"}],Ns="week",ah=2;function oh(n=new Date){let t=new Date(n.getFullYear(),n.getMonth(),n.getDate()-(n.getDay()+6)%7);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}var Z0=null;function Ld(n=oh()){if(Z0?.week===n)return Z0;let t=We(on("week "+n)),e=We(on("week nights "+n)),i=[0,1,2,3,4,5,6,7,8],s=[];for(;s.length<3;)s.push(Jc(i.splice(Math.floor(t()*i.length),1)[0],t()<.25?"s":n>"2026-12-28"&&e()<.3?"z":"",pd(t)));return Z0={name:"Cup of the Week",emoji:"\u{1F4C5}",week:n,tracks:s}}var Yo=n=>n.k===Ns?Ld(n.week):Fs[n.k],lh={Relaxed:.93,Normal:1,Expert:1.05},jv=[10,7,5,3],Zo="You",J0=(n,t)=>({k:n,...n===Ns&&{week:oh()},level:t,race:0,points:Object.fromEntries([Zo,...Y0.map(e=>e.name)].map(e=>[e,0])),last:[]}),Dd=n=>n.k===Ns?Yo(n).tracks[n.race]:`tour-${Fs[n.k].tracks[n.race]}${Fs[n.k].how||""}`,al=n=>n.race>=Yo(n).tracks.length,rR={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function Qv(n,t){let[e,i]=rR[t.medal],s=We(on(`cup ${n.k}${n.week||""} ${n.race} ${t.name}`))();return(e+(i-e)*s)*lh[n.level]}function t_(n,t){t.forEach((e,i)=>{n.points[e]+=jv[i]}),n.last=t,n.race++,dt.set("cupNow",al(n)?null:n)}var K0=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:jv[n.last.indexOf(t)]||0})),Jo=()=>{let n=dt.get("cups");return n&&typeof n=="object"?n:{}};function e_(n,t){if(n.k===Ns){let s=n_(),r=t===1&&s.place!==1;return n.week<s.week?!1:(dt.set("week",{week:n.week,place:Math.min(t,s.week===n.week&&s.place||9),won:s.won+(r?1:0)}),r)}let e=Jo(),i=Fs[n.k].name;t<(e[i]||9)&&dt.set("cups",{...e,[i]:t})}function n_(){let n=dt.get("week"),t=Number.isInteger(n?.won)&&n.won>0?n.won:0;return n?.week===oh()?{week:n.week,place:n.place,won:t}:{week:oh(),place:0,won:t}}function Nd(){let n=dt.get("cupNow"),t=n&&(Fs[n.k]||n.k===Ns&&n.week===oh())&&lh[n.level]&&J0(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||al(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var Pd={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function i_(n){let t=Jo(),e=Nd(),i=n_(),s=r=>["1st","2nd","3rd","4th"][r-1];return[[Ns,Ld()],...Fs.entries()].map(([r,o])=>{let a=document.createElement("button"),l=document.createElement("strong"),c=document.createElement("span"),h=document.createElement("small");l.textContent=`${o.emoji} ${o.name}`,c.textContent=r===Ns?o.tracks.map(f=>{let y=ps(f);return`${zo(y).emoji} ${y.name}${y.night?" \u{1F319}":""}`}).join(", "):o.tracks.map(f=>`${(o.how==="s"?m0(Un[f-1][1]):Ce[Un[f-1][1]]).emoji} ${Un[f-1][0]}`).join(", ");let d=t[o.name],p=d?`${Pd[d]||""} Best: ${s(d)}`:`Win it for ${o.prize} paint`,u=`${i.place?`${Pd[i.place]||""} This week: ${s(i.place)}`:`New tracks every Monday. Win it for ${ah} stars`}${i.won?`. Weeks won: ${i.won}`:""}`;return h.textContent=e?.k===r?`Continue: race ${e.race+1} of ${o.tracks.length}`:r===Ns?u:p,a.type="button",a.className="cuppick"+(r===Ns?" week":""),a.append(l," ",c," ",h),a.onclick=()=>n(r),a})}var s_=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],oR=[14723374,12174550,12154431];function r_(n){let t=null,e=0,i=new X;function s(){t=new ze,s_.slice(0,3).forEach(({x:o,h:a},l)=>{Ti(3.7,a,5.6,1778227,o,a/2,0,t),Ti(3.8,.12,5.7,oR[l],o,a-.04,0,t);let c=ao(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:d,car:p},u)=>{let{x:f,h:y,z:m=0}=s_[u],x=new X(f,y+.02,m).applyAxisAngle(new X(0,1,0),c).add(t.position);d?h={x:x.x,y:x.y,z:x.z,h:c}:(p.position.copy(x),p.rotation.set(0,c,0),p.visible=!0,r(p.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var ch=20,Fd=["TV","Chase","Low","Above","Free"],o_=["roadside","low","roadside","above","front","roadside","chase","circle"],c_=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],a_=10,l_=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function h_(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,d=0,p=0,u=0,f=new X,y=new X;function m(M,T,_){let g=Math.max(0,T),w=1/0;for(let C=g;C<=Math.min(t.n,_);C++){let A=t.S[C].pos,D=(A.x-M[0])**2+(A.z-M[2])**2;D<w&&(w=D,g=C)}return g}let x=(M,T=M.i)=>{let _=t.S[T];return(M.x-_.pos.x)*_.r.x+(M.z-_.pos.z)*_.r.z};function v(M){let T=n.position,_=m([T.x,0,T.z],M.i-10,M.i+10),g=t.S[_],w=x(T,_),C=w-vt(w,-ae-.3,ae+.3);T.x-=g.r.x*C,T.z-=g.r.z*C,T.y=Math.max(T.y,g.y+ei(g,w)+.5)}function E(M,T,_){h-=_;let g=c==="roadside"&&M.i>u&&Math.hypot(f.x-M.x,f.z-M.z)>46;if(h>0&&!g)return c;let w=C=>t.S.slice(M.i,M.i+C).some(A=>A.tunnel);if(c=o_[l++%o_.length],h=4.2+l*7%5*.4,d=M.h,c==="roadside"){let C=M.i+Math.round(vt(T*1.5,24,88)/un),A=l%4<2?1:-1,D=0,U=0;for(let k=0;k<24&&!U;k++){let W=C+(k>>1)*2,q=k%2?-A:A;!t.beside.some(([ot,Z,pt])=>Z===q&&Math.abs(ot-W)<=pt)&&!t.S.slice(Math.max(0,W-30),W+4).some(ot=>ot.lift)&&(D=W,U=q)}if(!U||D>t.n-3||w(D-M.i+14))c="low";else{let k=t.S[D],W=U*(ae+2.6);f.set(k.pos.x+k.r.x*W,k.pos.y+ei(k,W)+1.8+l%3*.9,k.pos.z+k.r.z*W),u=D,h=7}}else(c==="above"||c==="circle")&&w(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/ch)},load(M){({track:t,path:e,tape:i=null,hits:s=[]}=M),l=0,this.seek(0)},seek(M){r=vt(M,0,this.length),a=0,h=0;let T=Math.floor(r*ch);o=i?i[T][0]:m(e[T],0,t.n)},play(M){return this.paused?!1:r>=this.length?(a+=M)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+M*this.speed),!1)},pose(M,T){let _=Math.min(e.length-2,Math.floor(r*ch)),g=vt(r*ch-_,0,1),w=pt=>e[vt(pt,0,e.length-1)],[C,A,D,U]=[_-1,_,_+1,_+2].map(w),k=Math.hypot(D[0]-A[0],D[2]-A[2])>12;M.x=k?A[0]:l_(C[0],A[0],D[0],U[0],g),M.z=k?A[2]:l_(C[2],A[2],D[2],U[2],g),M.y=k?A[1]:Re(A[1],D[1],g),M.h=A[3]+Le(A[3],D[3])*g;let W=r>=this.length||k?0:ch;if(M.vx=(D[0]-A[0])*W,M.vz=(D[2]-A[2])*W,M.vy=(D[1]-A[1])*W,!i)return M.i=o=m(A,o-2,o+12),M.drifting=M.air=!1,M.boost=M.steer=M.charge=0,null;let q=i[_],ot=i[_+1]||q,Z=pt=>Re(q[pt],ot[pt],g);return M.i=q[0],M.drifting=!!q[1],M.boost=q[2],M.air=!!q[3],M.steer=Z(4),M.charge=q[5],M.lead=Z(6),T.roll=Z(7),T.pitch=Z(8),T.y=Z(9),M.drifting&&(M.h-=M.steer*.2),q.slice(a_).map((pt,P)=>Z(a_+P))},hitsSoFar:()=>s.filter(M=>M.at<=r),film(M,T){let _=Math.hypot(M.vx,M.vz),g=n.aspect<1?1.35:1;d+=Le(d,M.h)*(1-Math.exp(-7*T)),p+=T*.3;let w=(D,U,k)=>n.position.set(M.x+Math.sin(D)*U*g,M.y+k,M.z+Math.cos(D)*U*g),C=50;y.set(M.x,M.y+.8,M.z);let A=this.shot==="TV"?E(M,_,T):this.shot.toLowerCase();if(A==="roadside")n.position.copy(f),C=vt(Math.atan(5.5*g/Math.max(4,f.distanceTo(y)))*115,12,62);else if(A==="chase")w(d+Math.PI,7.4,2.7),y.y+=.5,C=62;else if(A==="low")w(d+Math.PI*(x(M)>0?1.2:.8),5,.75),y.x+=Math.sin(M.h)*3,y.z+=Math.cos(M.h)*3,C=66;else if(A==="front")w(d+.35,6.4,1.3),C=56;else if(A==="above")w(d+Math.PI*.85,19,15),C=44;else if(A==="circle")w(p,9.5,2.6),C=52;else{let{yaw:D,up:U,far:k}=this.free,W=Math.cos(U)*k;n.position.set(M.x+Math.sin(D)*W,M.y+.7+Math.sin(U)*k,M.z+Math.cos(D)*W)}["chase","low","front","circle"].includes(A)&&v(M),n.lookAt(y),n.fov=C,n.updateProjectionMatrix()}}}async function u_(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)return"The photo could not be made.";let d=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[d]}))try{return await navigator.share({files:[d]}),""}catch(u){if(u.name==="AbortError")return""}let p=document.createElement("a");return p.href=URL.createObjectURL(h),p.download=e,p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),1e4),"Photo saved to your downloads."}var ll={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},f_=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,d_=()=>Object.fromEntries(Object.entries(ll).map(([n,[,t]])=>[n,[...t]])),ts=d_();{let n=dt.get("keys");n&&Object.keys(ll).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>f_.test(e)))&&(ts=Object.fromEntries(Object.keys(ll).map(t=>[t,n[t].slice(0,2)])))}var Ud=n=>Object.keys(ts).find(t=>ts[t].includes(n));function p_(n,t){if(!f_.test(t))return!1;let e=ts[n][0],i=Ud(t);return i===n?ts[n].sort((s,r)=>(r===t)-(s===t)):(i&&(ts[i]=ts[i].filter(s=>s!==t),ts[i].length||(ts[i]=[e])),ts[n][0]=t),dt.set("keys",ts),!0}function m_(){ts=d_(),dt.drop(n=>n==="keys")}var g_=null,x_=async()=>{try{g_=await navigator.keyboard?.getLayoutMap?.()}catch{}},j0={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},aR=n=>(!j0[n]||j0[n].length===1&&!n.startsWith("Arrow"))&&g_?.get(n)?.toUpperCase()||j0[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),Vn=n=>[...new Set(ts[n].map(aR))];var v_="BOOTSPRINT1.",Ar=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,hh=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},cl=(n,t,e=()=>!1)=>{let i={...hh(n)};for(let[s,r]of Object.entries(hh(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&Ar(r)&&(i[s]=Ar(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},Q0=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),hl={tour:cl,drifts:cl,stats:cl,eventWins:cl,cups:(n,t)=>cl(n,t,()=>!0),week:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.week)||!Ar(t.won)||!Ar(t.place)?n:{...!n||t.week>n.week||t.week===n.week&&t.place&&t.place<(n.place||9)?{week:t.week,place:t.place}:{week:n.week,place:n.place},won:Math.max(n?.won||0,t.won)},made:(n,t)=>Q0(n,t,e=>typeof e=="string"&&!!Cs(e)).slice(0,8),badges:(n,t)=>Q0(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!Ar(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of wr)hl["events"+n]=(t,e)=>cl(t,e,i=>i.startsWith("trial")),hl["wheels"+n]=(t,e)=>Q0(t,e,i=>Number.isInteger(i)&&i>=0&&i<24);for(let n of["rank",...wr.flatMap(t=>["jump"+t,...[0,1,2].map(e=>"trap"+t+e)])])hl[n]=(t,e)=>Ar(e)?Ar(t)?Math.max(t,e):e:t;var lR=new RegExp(`^(?:${nh})$`),Od=2,__=n=>Object.fromEntries(Object.entries(hh(n)).filter(([t])=>!t.startsWith("trial")));function M_(){if(dt.get("drive")!==Od){dt.set("drive",Od),dt.drop(n=>n==="pace"||/^best[2-4]?\./.test(n));for(let n of wr){let t=dt.get("events"+n);t&&dt.set("events"+n,__(t))}}}async function b_(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var y_=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},cR=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function S_(){let n={drive:Od,best:{}};for(let e in hl){let i=dt.get(e);i!==null&&(n[e]=i)}for(let e of dt.names())if(e.startsWith("best5.")&&!e.includes("practice")){let i=dt.get(e);Ar(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return v_+(typeof CompressionStream=="function"?"z"+y_(await b_(t,new CompressionStream("deflate-raw"))):"p"+y_(t))}async function w_(n){let t=new RegExp(`${v_.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=cR(t[2]);if(t[1]==="z"&&(s=await b_(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=hh(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}if(e.drive!==Od){e.best={};for(let s of wr)e["events"+s]=__(e["events"+s])}for(let s in hl)if(e[s]!==void 0&&e[s]!==null){let r=hl[s](dt.get(s),e[s]);r!=null&&dt.set(s,r)}let i=0;for(let[s,r]of Object.entries(hh(e.best)).slice(0,1e3)){if(!lR.test(s)||!Array.isArray(r)||!r.every(Ar)||r[0]<12||r.length>8)continue;let o=dt.get("best5."+s);o&&o.time<=r[0]||(dt.set("best5."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var hR=80,uR=5,tg=60,E_=60,eg=n=>({id:n,score:0,chain:0,metres:0,gap:0,far:0,top:0}),ul=n=>Math.min(uR,1+Math.floor(n.metres/hR));function T_(n,t,e){let i=Math.hypot(t.vx,t.vz),s=t.i>=n.far-2;n.far=Math.max(n.far,t.i),t.drifting&&!t.air?(s&&(n.chain+=Math.sin(vt(Math.abs(t.lead),0,1.2))*i*e*14*vt(i/45,.4,1.2),n.metres+=i*e),n.gap=0):n.chain&&!t.air&&(n.gap+=Math.max(5,i)*e)}function A_(n){let t=Math.round(n.chain*ul(n));return n.score+=t,n.top=Math.max(n.top,t),n.chain=n.metres=n.gap=0,t>=E_?t:0}function R_(n){let t=Math.round(n.chain*ul(n));return n.chain=n.metres=n.gap=0,t>=E_?t:0}var fl=[["Gold",9e3],["Silver",5500],["Bronze",2500]],uh=n=>fl.find(([,t])=>n>=t)?.[0]||"",dl=()=>{let n=dt.get("drifts");return n&&typeof n=="object"?n:{}};function C_(n){let t=dl();n.score>(t[n.id]||0)&&dt.set("drifts",{...t,[n.id]:n.score})}var Wn=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),P_=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,mi=()=>P_(new Date),fR=()=>{let n=new Date;return n.setDate(n.getDate()-1),P_(n)};function ng(){let n=dt.get("streak");return n&&(n.day===mi()||n.day===fR())?n.n|0:0}function L_(){let n=dt.get("streak");if(n?.day===mi())return n.n|0;let t=ng()+1;return dt.set("streak",{day:mi(),n:t}),t}function D_(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function ig(n){let t=new RegExp(`^#race=(${nh}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t?.[1].startsWith("made-")&&!Cs(t[1])?null:t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function pl(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function N_(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var Ko={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},I_=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function F_({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:d}){let p=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":/n$/.test(t)?", night":""}`:t.startsWith("made-")?" built track":" practice",u=[`\u{1F525} ${I_(l,"drift boost")}`,c?`\u{1F4A5} ${I_(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+p,`${i} ${e}`,`${Ko[r||""]} ${Wn(s)}, ${o} place`,a.map(f=>Ko[f]).join(""),u.join("  "),d&&`Beat my time: ${d}`].filter(Boolean).join(`
`)}var z_=n=>{let t=dt.get(n);return t&&typeof t=="object"?t:{}},ml=z_("stats"),kd=z_("goals"),gl=!1;function Bd(){let n=mi();return kd.day!==n&&(kd={day:n,n:{},done:[]}),kd}var sg=!1,rg=n=>{sg=n};function $e(n,t=1){if(sg)return;let e=Bd();ml[n]=(ml[n]||0)+t,e.n[n]=(e.n[n]||0)+t,gl=!0}function er(n,t){if(sg)return;let e=Bd();t>(ml[n]||0)&&(ml[n]=t,gl=!0),t>(e.n[n]||0)&&(e.n[n]=t,gl=!0)}function Cr(){!gl||Cr.off||(gl=!1,dt.set("stats",ml),dt.set("goals",kd))}function og(){gl=!1,Cr.off=!0}var Se=n=>ml[n]||0,Rr=n=>n===1?"":"s",U_=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${Rr(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${Rr(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${Rr(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${Rr(n)}`,[1,2]],["km",n=>`Drive ${Go(n)}`,[6,9,15]],["roamKm",n=>`Drive ${Go(n)} in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${Rr(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${Rr(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${Rr(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${Rr(n)} in free roam`,[1,2]],...Object.entries(Ce).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${Rr(e)} in ${t.label}`,[1,2]])];function zd(){let n=Bd(),t=We(on("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[s,r,o]=U_[Math.floor(t()*U_.length)];e.some(a=>a[0]===s)||e.push([s,r,o[Math.floor(t()*o.length)]])}let i=(s,r)=>{let o=Math.min(r,n.n[s]||0);return/km$/i.test(s)?`${Qi(o).split(" ")[0]} of ${Go(r)}`:`${Math.floor(o*10)/10} of ${r}`};return e.map(([s,r,o],a)=>({text:r(o),far:i(s,o),n:o,have:Math.min(o,n.n[s]||0),done:n.done.includes(a)}))}function ag(){let n=zd().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)Bd().done.push(t.i),$e("stars");return n.length&&Cr(),n}var jo=()=>Math.floor(Se("stars")),O_=()=>wr.reduce((n,t)=>n+(dt.get("wheels"+t)?.length||0),0),fh=(n,t=1)=>Object.entries(qo()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,k_=()=>Object.values(Jo()).filter(n=>n===1).length,B_=n=>Go(Math.floor(n)),dR=[["\u{1F3C1}","First Finish","Finish a race",()=>Se("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>Se("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>Se("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>Se("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>Se("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>Se("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>Se("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>Se("passed"),100],["\u{1F680}","Flat Out",()=>`Reach ${Sr(285)}`,()=>Se("top"),285,Sr],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>Se("clean"),10],["\u{1F6E3}\uFE0F","Road Trip",()=>`Drive ${Go(500)}`,()=>Se("km"),500,B_],["\u{1F949}","Medal Wall",`Win a medal on all ${Un.length} tracks`,()=>fh(""),Un.length],["\u{1F947}","Golden",`Win gold on all ${Un.length} tracks`,()=>fh("",3),Un.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>fh("s$"),7],["\u{1F989}","Night Owl","Win medals on 7 night tracks",()=>fh("n$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>fh("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",k_,1],["\u{1F451}","Clean Sweep",`Win all ${Fs.length} cups`,k_,Fs.length],["\u{1F6DE}","Explorer","Find 48 gold wheels in the open maps",O_,48],["\u{1F5FA}\uFE0F","Open Road","Win medals in 20 events in the open maps",()=>Object.keys(dt.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>Se("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>Se("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>Se("duels"),10],["\u{1F3B3}","Strike","Knock over all 10 pins in one go in an open map",()=>Se("strike"),1],["\u{1F528}","Wrecking Ball","Knock over 300 things in the open maps",()=>Se("smash"),300],["\u{1F3C3}","Long Haul",()=>`Drive ${Go(15)} in one marathon`,()=>Se("marathonKm"),15,B_],["\u{1F94A}","Last One Standing","Win 5 rounds in one knockout",()=>Se("knockRounds"),5],["\u{1F32A}\uFE0F","Slide Show","Win a drift medal on 6 tracks",()=>Object.values(dl()).filter(uh).length,6],["\u{1F3D7}\uFE0F","Road Builder","Finish a track built from pieces",()=>Se("built"),1],["\u{1F3F7}\uFE0F","Untouchable","Win a game of tag",()=>Se("tagWins"),1],["\u{1F6F8}","Pathfinder","Find all 72 gold wheels in the open maps",O_,72]],dh=()=>dR.map(([n,t,e,i,s,r=Math.floor])=>({far:s===1?"":` (${String(r(Math.min(s,i()))).split(" ")[0]} of ${r(s)})`,icon:n,name:t,how:e.call?e():e,n:s,have:Math.min(s,i()),won:i()>=s}));function lg(){let n=dt.get("badges")||[],t=dh().filter(e=>e.won&&!n.includes(e.name));return t.length&&dt.set("badges",[...n,...t.map(e=>e.name)]),t}function H_(){let n=[...dt.get("made")||[],...Ld().tracks];dt.drop(i=>/^best5\.practice-/.test(i)||/^best5\.made-/.test(i)&&!n.includes(i.slice(6)));let t=new Date;t.setDate(t.getDate()-14);let e=t.toISOString().slice(0,10);for(let i of dt.names())if(/^best5\.\d{4}-/.test(i)&&i.slice(6)<e){let s=dt.get(i);s?.path&&dt.set(i,{time:s.time,splits:s.splits})}}var pR={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},ph=[56,20,56],G_={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},mR=G_.rain.drops,gR=120,cg=30,hg=1400;function V_(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(P,F)=>{let st=Math.random()*Math.PI*2,R=4+Math.random()*7;i.set([Math.cos(st)*R,Math.sin(st)*R*.65,F],P*3)};for(let P=0;P<70;P++)r(P,-5-Math.random()*40);let o=new _e;o.setAttribute("position",new rn(s,3));let a=new Zr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new Co(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:gR},()=>{let P=new Vi(new Ni({map:Rs(),transparent:!0,depthWrite:!1}));return P.visible=!1,n.add(P),{m:P,life:0,max:1,v:new X,grow:0,alpha:1}}),h=new Kn(.38,1);h.rotateX(-Math.PI/2);let d=new wi(h,new Me({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),hg);d.frustumCulled=!1,d.count=0,n.add(d);let p=[null,null],u=new nn,f=new X,y=new Float32Array(cg*6),m=new _e;m.setAttribute("position",new rn(y,3));let x=new Co(m,new Zr({color:new wt(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:Nn}));x.frustumCulled=!1,n.add(x);let v=Array.from({length:cg},()=>({p:new X,v:new X,life:0})),E=0,M=0,T=0,_=420,g=Float32Array.from({length:_*4},()=>Math.random()),w=new Float32Array(_*3),C=new _e;C.setAttribute("position",new rn(w,3));let A=new fr({map:Rs(),transparent:!0,depthWrite:!1,opacity:.85}),D=new Jr(C,A);D.frustumCulled=!1,D.visible=!1,n.add(D);let U=null,k=0,W=new Float32Array(mR*6),q=new _e;q.setAttribute("position",new rn(W,3));let ot=new Co(q,new Zr({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));ot.frustumCulled=!1,ot.visible=!1,n.add(ot);let Z=null,pt=(P,F)=>(P%F+F)%F;return{air(P){if(Z=G_[P]||null,Z&&ot.material.color.set(Z.color).multiplyScalar(Z.bright),U=pR[P]||null,!U)return;let[F,st,,,R,j]=U;A.color.set(F).multiplyScalar(j?2:1),A.size=st*2,A.blending=j?Nn:io,A.needsUpdate=!0,C.setDrawRange(0,R)},drift(P,F,st,R){if(ot.visible=!!Z&&st,k+=P,ot.visible){let{box:ct,up:Et,speed:It,drift:Rt,tail:kt}=Z,re=Math.floor(Z.drops*(R?.4:1)),Mt=[F.x,F.y+Et,F.z];q.setDrawRange(0,re*2);for(let Lt=0;Lt<re;Lt++){let Dt=g[Lt*2%g.length],Ht=g[(Lt*2+1)%g.length],Ot=g[Lt*3%g.length],Jt=It*(1+Dt*.32),Gt=[Dt*97*ct[0]/44+k*Rt[0],Ht*61*ct[1]/22-k*Jt,Ot*83*ct[2]/44+k*Rt[1]];for(let Qt=0;Qt<3;Qt++)Gt[Qt]=Mt[Qt]+pt(Gt[Qt]-Mt[Qt],ct[Qt])-ct[Qt]/2;W.set([Gt[0],Gt[1],Gt[2],Gt[0]+kt[0],Gt[1]+kt[1],Gt[2]+kt[2]],Lt*6)}q.attributes.position.needsUpdate=!0}if(D.visible=!!U&&st,!D.visible)return;let[,,j,$,K,,_t=0]=U,at=[F.x,F.y+2,F.z];for(let ct=0;ct<K;ct++){let Et=g[ct*4],It=g[ct*4+1],Rt=g[ct*4+2],kt=.7+g[ct*4+3]*.6,re=[Et*ph[0]+k*_t*kt+Math.sin(k*kt+Et*40)*$,It*ph[1]-k*j*kt,Rt*ph[2]+Math.cos(k*kt*.8+Rt*40)*$];for(let Mt=0;Mt<3;Mt++)w[ct*3+Mt]=at[Mt]+pt(re[Mt]-at[Mt],ph[Mt])-ph[Mt]/2}C.attributes.position.needsUpdate=!0},puff(P,F,st,R,j=0,$=1,K=0,_t=.7,at=2,ct=.6,Et=.65){let It=c[E++%c.length];It.m.position.set(P,F,st),It.m.scale.setScalar(ct),It.m.material.color.set(R),It.m.visible=!0,It.v.set(j,$,K),It.life=It.max=_t,It.grow=at,It.alpha=Et},mark(P,F,st,R){f.set(F,st+.06,R);let j=p[P];if(!j||j.distanceTo(f)>6){p[P]=f.clone();return}let $=j.distanceTo(f);$<.7||(u.position.copy(j).lerp(f,.5),u.lookAt(f),u.scale.set(1,1,$*1.05),u.updateMatrix(),d.setMatrixAt(M++%hg,u.matrix),d.count=Math.min(M,hg),d.instanceMatrix.needsUpdate=!0,j.copy(f))},lift(){p[0]=p[1]=null},spark(P,F,st,R,j){let $=v[T++%cg];$.p.set(P,F,st),$.v.set(R+(Math.random()-.5)*9,2+Math.random()*5,j+(Math.random()-.5)*9),$.life=.25+Math.random()*.3},clear(){c.forEach(P=>{P.life=0,P.m.visible=!1}),v.forEach(P=>P.life=0),M=d.count=0,this.lift()},streak(P,F,st){if(a.opacity=st,l.visible=st>.01,!!l.visible){for(let R=0;R<70;R++){i[R*3+2]+=F*P*1.4,i[R*3+2]>-3&&r(R,-35-Math.random()*10);let j=i[R*3],$=i[R*3+1],K=i[R*3+2];s.set([j,$,K,j,$,K-F*.06],R*6)}o.attributes.position.needsUpdate=!0}},update(P){for(let F of c)F.life<=0||(F.life-=P,F.m.position.addScaledVector(F.v,P),F.m.scale.addScalar(F.grow*P),F.m.material.opacity=Math.max(0,F.life/F.max)*F.alpha,F.m.visible=F.life>0);v.forEach((F,st)=>{F.life>0&&(F.life-=P,F.v.y-=22*P,F.p.addScaledVector(F.v,P));let R=F.life>0?.025:0;y.set([F.p.x,F.p.y,F.p.z,F.p.x-F.v.x*R,F.p.y-F.v.y*R,F.p.z-F.v.z*R],st*6)}),m.attributes.position.needsUpdate=!0}}}function W_(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,d=(u,f,y,m)=>{t.save(),t.translate(u,f),t.rotate(-y),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+m.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function p(u,f,y){let m=E=>i/2-(E-u.x)*h,x=E=>s/2-(E-u.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(m(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[E,M]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=E,t.strokeStyle=M;for(let T of c.roads)t.beginPath(),T.forEach(([_,g],w)=>w?t.lineTo(m(_),x(g)):t.moveTo(m(_),x(g))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(m(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let E of c.events.events){let M=m(E.px??E.x),T=x(E.pz??E.z);if(t.lineWidth=2.4,E.kind==="trial"&&M>-5&&M<i+5&&T>-5&&T<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(M,T,5,0,Math.PI*2),t.stroke()),E.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let _=0;_<=8;_++){let g=E.from+(E.to-E.from)*_/8;t.lineTo(m(Math.sin(g)*E.r),x(Math.cos(g)*E.r))}t.stroke()}}t.fillStyle="#ffffff";for(let E of c.smash.sites){let M=m(E.x),T=x(E.z);M>0&&M<i&&T>0&&T<s&&t.fillRect(M-2,T-2,4,4)}let v=c.events.target;v&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(vt(m(v.x),7,i-7),vt(x(v.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let E of c.wheels)if(!c.found.has(E.n)){let M=vt(m(E.x),5,i-5),T=vt(x(E.z),5,s-5),_=M===m(E.x)&&T===x(E.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(M,T,_?3.6:2,0,Math.PI*2),t.fill()}for(let E of y){let M=vt(m(E.x),9,i-9),T=vt(x(E.z),9,s-9);t.fillStyle="#"+E.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(M,T,5,0,Math.PI*2),t.fill(),t.stroke(),E.hot&&(t.strokeStyle="#ff3b4e",t.lineWidth=3,t.beginPath(),t.arc(M,T,8,0,Math.PI*2),t.stroke())}d(i/2,s/2,u.h,f)}return{load(u){if(c=u.roam?u:null,c)return;let f=u.S.slice(u.start,u.finish).map(w=>w.pos),y=f.map(w=>w.x),m=f.map(w=>w.z),x=Math.min(...y),v=Math.max(...y),E=Math.min(...m),M=Math.max(...m),T=Math.min((i-r*2)/Math.max(1,v-x),(s-r*2)/Math.max(1,M-E));a=w=>i/2-(w.x-(x+v)/2)*T,l=w=>s/2-(w.z-(E+M)/2)*T;let _=e.getContext("2d");_.setTransform(o,0,0,o,0,0),_.clearRect(0,0,i,s),_.lineJoin=_.lineCap="round";for(let[w,C]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])_.lineWidth=w,_.strokeStyle=C,_.beginPath(),f.forEach((A,D)=>D?_.lineTo(a(A),l(A)):_.moveTo(a(A),l(A))),_.stroke();let g=f.at(-1);_.fillStyle="#ffd21f",_.fillRect(a(g)-5,l(g)-3,10,6)},draw(u,f,y){if(c)return p(u,y,f);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let m of f)t.beginPath(),t.arc(a(m),l(m),4.5,0,Math.PI*2),t.fillStyle="#"+m.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();d(a(u),l(u),u.h,y)}}}var Xe,Yi,xl,gh,xh,yh,ug,fg,dg,vh,pg,mg,gg,xg,yg,_h,Mh,Hd,ki={muted:!!dt.get("muted"),volume:vt(dt.get("volume")??.7,0,1)};function Gd(n){Object.assign(ki,n),dt.set("muted",ki.muted),dt.set("volume",ki.volume),Yi&&(Yi.gain.value=ki.muted?0:ki.volume*1.4)}var $n=(n,t,...e)=>{let i=n==="gain"?Xe.createGain():Xe.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},mh=()=>{let n=Xe.createBufferSource();return n.buffer=xl,n.loop=!0,n.start(),n};function Vd(){if(Xe)return void(Xe.state==="suspended"&&Xe.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Xe=new n,Yi=$n("gain",{}),Yi.connect(Xe.destination),Gd({}),yh=$n("lowpass",{frequency:600}),ug=$n("gain",{gain:0}),yh.connect(ug).connect(Yi),gh=Xe.createOscillator(),gh.type="sawtooth",gh.connect(yh),gh.start(),xh=Xe.createOscillator(),xh.type="square";let t=$n("gain",{gain:.35});xh.connect(t).connect(yh),xh.start(),_h=Xe.createOscillator(),_h.type="sawtooth",Mh=$n("gain",{gain:0}),Hd=Xe.createStereoPanner?.(),_h.connect($n("lowpass",{frequency:900})).connect(Mh),(Hd?Mh.connect(Hd):Mh).connect(Yi),_h.start(),xl=Xe.createBuffer(1,Xe.sampleRate,Xe.sampleRate);let e=xl.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;fg=$n("bandpass",{frequency:1250,Q:14}),dg=$n("bandpass",{frequency:2100,Q:18}),vh=$n("gain",{gain:0}),mh().connect(fg).connect(vh),mh().connect(dg).connect(vh),vh.connect(Yi),pg=$n("gain",{gain:0}),mh().connect($n("highpass",{frequency:2600})).connect(pg).connect(Yi),gg=$n("bandpass",{frequency:500,Q:.7}),mg=$n("gain",{gain:0}),mh().connect(gg).connect(mg).connect(Yi),yg=$n("bandpass",{frequency:2400,Q:.4}),xg=$n("gain",{gain:0}),mh().connect(yg).connect(xg).connect(Yi)}var $_=()=>({ac:Xe,master:Yi,noise:xl,silent:ki.muted||!ki.volume});function fe(n,t=.15,e=.08){if(!Xe||ki.muted)return;let i=Xe.createOscillator(),s=$n("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,Xe.currentTime),s.gain.exponentialRampToValueAtTime(.001,Xe.currentTime+t),i.connect(s).connect(Yi),i.start(),i.stop(Xe.currentTime+t)}function X_(){if(!Xe||ki.muted)return;let n=Xe.currentTime,t=Xe.createBufferSource(),e=$n("bandpass",{Q:1.3}),i=$n("gain",{gain:0});t.buffer=xl,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Yi),t.start(n),t.stop(n+.95)}function q_(n=1){if(!Xe||ki.muted)return;let t=Xe.currentTime,e=Xe.createBufferSource(),i=$n("lowpass",{frequency:700+Math.random()*900}),s=$n("gain",{gain:0});e.buffer=xl,e.playbackRate.value=.6+Math.random()*.5,s.gain.setValueAtTime(Math.min(.5,.16+n*.05),t),s.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(i).connect(s).connect(Yi),e.start(t,Math.random()*.5),e.stop(t+.25)}function Wd(n,t=99,e=0,i=0,s=0){if(!Xe)return;let r=Xe.currentTime,{gear:o,rpm:a}=jc(i*3.6);_h.frequency.setTargetAtTime((50+a*128+o*6)*vt(1+s/160,.75,1.3),r,.05),Mh.gain.setTargetAtTime(n?.085*vt(1-t/38,0,1)**2:0,r,.06),Hd?.pan.setTargetAtTime(vt(e,-1,1)*.8,r,.06)}function Y_(n,t){Xe&&(yg.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,Xe.currentTime,.1),xg.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,Xe.currentTime,.15))}function $d(n,t=0,e=0,i=!1,s=!1,{gear:r,rpm:o,mass:a=1250,pull:l=1}=jc(t*3.6)){if(!Xe)return;n||Wd(!1);let c=Xe.currentTime,h=(p,u,f=.04)=>p.setTargetAtTime(u,c,f),d=(34+o*132+r*5+(i?16:0))*vt((1250/a)**.3,.78,1.22);h(gh.frequency,d,.025),h(xh.frequency,d*.5,.025),h(yh.frequency,260+o*(420+620*l)),h(ug.gain,n?.026+o*.012+l*.024:0),h(fg.frequency,1150+e*250+Math.random()*120),h(dg.frequency,2e3+Math.random()*220),h(vh.gain,n?e*.5:0,.05),h(pg.gain,n&&s?.07:0,.02),h(gg.frequency,400+t*10),h(mg.gain,n?i?.09:t*6e-4:0,.08)}var bh=[0,2,3,5,7,8,10],Z_=[0,2,4,5,7,9,11],J_=[0,2,3,5,7,9,10],Xd={woods:{bpm:124,key:45,scale:bh,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:J_,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:bh,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:Z_,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:bh,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:Z_,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:bh,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:J_,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:bh,chords:[0,6,3,4],warm:1,swing:.12}},xR=n=>440*2**((n-69)/12);function Mg(n,t,e){let i=(m,x)=>{let v=n.createGain();return v.gain.value=m,x&&v.connect(x),v},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(m,x,v,E,M,T,_,g=0,w=0,C=.006)=>{let A=n.createOscillator(),D=n.createBiquadFilter(),U=i(0);if(A.type=m,A.frequency.value=x,A.detune.value=w,D.type="lowpass",D.Q.value=1.2,D.frequency.automationRate="k-rate",D.frequency.setValueAtTime(T,v),D.frequency.exponentialRampToValueAtTime(Math.max(90,T*.35),v+E),U.gain.setValueAtTime(1e-4,v),U.gain.linearRampToValueAtTime(M,v+C),U.gain.setValueAtTime(M,v+Math.max(C,E*.55)),U.gain.exponentialRampToValueAtTime(1e-4,v+E),A.connect(D).connect(U).connect(_),g){let k=i(g,a);U.connect(k)}A.start(v),A.stop(v+E+.02)},d=(m,x,v,E,M)=>{let T=n.createBufferSource(),_=n.createBiquadFilter(),g=i(0);T.buffer=e,_.type=E,_.frequency.value=M,g.gain.setValueAtTime(v,m),g.gain.exponentialRampToValueAtTime(1e-4,m+x),T.connect(_).connect(g).connect(o),T.start(m,m*7.3%.5),T.stop(m+x+.02)},p=(m,x)=>{let v=n.createOscillator(),E=i(0);v.frequency.setValueAtTime(150,m),v.frequency.exponentialRampToValueAtTime(46,m+.11),E.gain.setValueAtTime(x,m),E.gain.exponentialRampToValueAtTime(1e-4,m+.24),v.connect(E).connect(o),v.start(m),v.stop(m+.26),r.gain.setValueAtTime(.5,m),r.gain.linearRampToValueAtTime(1,m+.2)},u=null,f="";function y(m){let x=We(on("tune "+m)),v=()=>{let T=2+Math.floor(x()*4);return Array.from({length:16},(_,g)=>x()>(g%4===0?.85:g%2===0?.5:.14)?null:(T=vt(T+Math.floor(x()*5)-2,0,9),T))},[E,M]=[v(),v()];u=[E,E,M,E],f=m,u.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(m,x,v,E,M){E!==f&&y(E);let T=Xd[v]||Xd.woods,_=60/T.bpm,g=m%16,w=Math.floor(m/16),C=T.chords[w%4];a.delayTime.setValueAtTime(_*.75,x),g%2&&(x+=T.swing*_/4);let A=(k,W=0)=>xR(T.key+12*W+T.scale[(k%7+7)%7]+12*Math.floor(k/7)),D=[0,2,4,5,7,9,11];if(g===0)for(let k of[0,2,4])for(let W of[-7,7])h("sawtooth",A(C+k,1),x,_*3.95,.022,620*T.warm+M*700,r,0,W,.12);(M>.1||g%2===0)&&h("square",A(C+[0,2,4,7][u.picks[g]],2),x,_*.3,M>.1?.024:.016,(900+M*1500)*T.warm,r,.5),M>.1&&(g%2===0&&h("sawtooth",A(C,g%8===6?1:0),x,_*.42,.1,340+M*260,r),d(x,g%4===2?.09:.03,g%4===2?.05:.022,"highpass",8200)),M>.3&&(g%4===0&&p(x,.42),g%8===4&&(d(x,.15,.12,"bandpass",1900),d(x,.06,.06,"highpass",4200)),w%4===3&&g>12&&d(x,.08,.04+(g-12)*.02,"bandpass",1500));let U=u[w%4][g];if(M>.6&&U!==null&&w%8<4+(M>.85?4:0)){let k=A(C+D[U%7]%7+(U>6?7:0),2);h("triangle",k,x,_*.85,.06,2600,s,.45),h("sawtooth",k,x,_*.7,.014,1900*T.warm,s,.3,6)}},beat:m=>60/(Xd[m]||Xd.woods).bpm/4}}var Qo={volume:vt(dt.get("music")??.5,0,1)},qd=null,Yd=null,yl=null,vg=0,vl=0,_g={place:"woods",seed:"",heat:0,muffled:!1};function bg(n){Qo.volume=vt(n,0,1),dt.set("music",Qo.volume),Yd&&(Yd.gain.value=Qo.volume*1.1)}function K_(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=$_();if(s){if(qd||(yl=s.createBiquadFilter(),yl.type="lowpass",yl.frequency.value=12e3,Yd=s.createGain(),yl.connect(Yd).connect(r),qd=Mg(s,yl,o),bg(Qo.volume)),_g.muffled!==i&&yl.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),_g.place!==n&&(vg=Math.ceil(vg/16)*16),_g={place:n,seed:t,heat:e,muffled:i},a||!Qo.volume||document.hidden||s.state!=="running"){vl=0;return}for(vl<s.currentTime&&(vl=s.currentTime+.05);vl<s.currentTime+.2;)qd.step(vg++,vl,n,t,e),vl+=qd.beat(n)}}function j_(n){let t=dt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",brake:"Hold Brake before a sharp bend",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${Vn("gas").join(" or ")} just before GO`,brake:`Hold ${Vn("brake").join(" or ")} to brake before a sharp bend`,drift:`Tap ${Vn("drift")[0]}${l?` or ${Vn("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${Vn("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,I("#tip").textContent=o?i[o]:"",I("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,fast:l,speed:c,drifting:h,ready:d,nitro:p}){r(o?!t.start&&"start"||"":h&&d?"release":!t.nitro&&p&&!h?"nitro":!t.brake&&a&&l?"brake":!t.drift&&a&&c>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,dt.set("learned2",t))},hide:()=>r("")}}var ta=[{title:"Speed up",keys:()=>`Hold ${Vn("gas").join(" or ")} to accelerate.`,touch:"Hold Gas to accelerate.",pad:"Hold the right trigger to accelerate.",auto:"Your car accelerates by itself. Just steer.",need:n=>n.speed>24},{title:"Steer",keys:()=>`Steer left with ${Vn("left").join(" or ")} and right with ${Vn("right").join(" or ")}. Try both.`,touch:"Slide your thumb on the arrows, left and right. Try both.",pad:"Push the left stick left and right. Try both.",need:(n,t)=>t.left>.4&&t.right>.4},{title:"Brake",keys:()=>`Your car is heavy, so slow down before a sharp bend, not in it. Hold ${Vn("brake").join(" or ")} now.`,touch:"Your car is heavy, so slow down before a sharp bend, not in it. Hold Brake now.",pad:"Your car is heavy, so slow down before a sharp bend, not in it. Hold the left trigger now.",need:(n,t)=>t.brake>.5},{title:"Drift",keys:()=>`Steer and hold ${Vn("drift")[0]}. The back of the car slides out.`,touch:"Steer and hold Drift. The back of the car slides out.",pad:"Steer and hold X. The back of the car slides out.",help:()=>`Go faster than ${Sr(80)} first, and keep steering the same way.`,need:(n,t)=>t.drift>.5},{title:"Drift boost",all:"Drift until your smoke turns blue, then let go of the steering for a boost.",help:"Keep steering into the slide for a full second before you let go.",need:(n,t)=>t.boost>0},{title:"Nitro",keys:()=>`Drifting fills the nitro bar. It is full now: press ${Vn("nitro")[0]}.`,touch:"Drifting fills the nitro bar. It is full now: tap Nitro.",pad:"Drifting fills the nitro bar. It is full now: press LB or RB.",begin:n=>{n.nitro=1},need:(n,t)=>t.nitro>0},{title:"Back on track",keys:()=>`Stuck or facing the wrong way? Press ${Vn("reset")[0]}. Try it now.`,touch:"Stuck or facing the wrong way? Tap \u21BA. Try it now.",pad:"Stuck or facing the wrong way? Press Y. Try it now.",need:(n,t)=>t.reset>0}],yR=14,vR=1.3;function Q_({done:n,over:t}){let e=-1,i=null,s=0,r="",o=l=>{let c=ta[e],h=c.all||l.auto&&c.auto||c[l.pad?"pad":l.touch?"touch":"keys"];return typeof h=="function"?h():h},a=l=>{e++,i={left:0,right:0,brake:0,drift:0,boost:0,nitro:0,reset:0,secs:0},ta[e]?.begin?.(l)};return{get at(){return e},steps:ta.length,did(l){i&&i[l]++},update(l,c,h,d){if(e<0&&a(h),e>=ta.length)return;if(s>0)if((s-=l)<=0){if(a(h),e>=ta.length)return t()}else return;i.secs+=l,c.steer>.3&&(i.left+=l),c.steer<-.3&&(i.right+=l),c.drifting&&(i.drift+=l),c.braking&&(i.brake+=l);let p=ta[e],u=p.need(c,i)&&i.secs>1.2,f=u?"Nice!":o(d)+(p.help&&i.secs>yR?" "+(p.help.call?p.help():p.help):"");f!==r&&(r=f,I("#lesson").className=u?"good":"",I("#lessonStep").textContent=`${e+1} of ${ta.length}: ${p.title}`,I("#lessonText").textContent=f),u&&(s=vR,n(e))}}}var _R=8,tM=Object.keys(Ce).slice(0,9),eM=[["#buildDay",""],["#buildNight","z"],["#buildStorm","s"]],MR={ramp:"#ff8a3d",tunnel:"#9fb0d0",patch:"#c08a55"};function Sg(n,t,{wide:e=5,extras:i=!0,room:s=16}={}){let r=n.getContext("2d"),o=n.width,a=n.height,l=[{x:0,y:0,z:i?0:40},{x:0,y:0,z:70},...dd(t).out],c=l.map(M=>M.x),h=l.map(M=>M.z),d=Math.min(...c),p=Math.max(...c),u=Math.min(...h),f=Math.max(...h),y=Math.min((o-s*2)/Math.max(p-d,1),(a-s*2)/Math.max(f-u,1),i?.5:.2),m=M=>o/2-(M.x-(d+p)/2)*y,x=M=>a/2-(M.z-(u+f)/2)*y,v=(M,T,_,g)=>{r.lineWidth=_,r.strokeStyle=g,r.beginPath(),r.moveTo(m(l[M]),x(l[M]));for(let w=M;w<T;w++){let[C,A,D,U]=[l[Math.max(0,w-1)],l[w],l[w+1],l[Math.min(l.length-1,w+2)]];r.bezierCurveTo(m(A)+(m(D)-m(C))/6,x(A)+(x(D)-x(C))/6,m(D)-(m(U)-m(A))/6,x(D)-(x(U)-x(A))/6,m(D),x(D))}r.stroke()};r.clearRect(0,0,o,a),r.lineJoin=r.lineCap="round";let E=l.length-1;v(0,E,e+6,"rgba(8,11,20,.8)"),v(0,E,e,"#ffffff"),i&&([...t].forEach((M,T)=>{let _=MR[fs[M].has];_&&v(1+T*3,4+T*3,e,_)}),t.length&&v(E-3,E,e,"#ffd21f"),r.fillStyle="#5ad27a",r.beginPath(),r.arc(m(l[0]),x(l[0]),e+1,0,7),r.fill())}function nM({race:n,best:t}){let e=String(dt.get("draft")||"").split("."),i=[...e[2]||""].filter((h,d,p)=>fs[h]&&!el(p.slice(0,d),h)),s=Math.min(8,Math.max(0,Math.floor(+e[0])||0)),r=["s","z"].includes(e[1])?e[1]:"",o=()=>(dt.get("made")||[]).filter(h=>typeof h=="string"&&Cs(h)),a=Object.entries(fs).map(([h,d])=>{let p=document.createElement("button"),u=document.createElement("span"),f;return d.icon?(f=document.createElement("i"),f.textContent=d.icon):(f=document.createElement("canvas"),f.width=f.height=64,Sg(f,h,{wide:7,extras:!1,room:9})),f.ariaHidden="true",u.textContent=d.name,p.type="button",p.append(f,u),p.onclick=()=>{let y=el(i,h);if(y){I("#buildInfo").textContent=y;return}i.push(h),l()},[h,p]});I("#pieceList").replaceChildren(...a.map(([,h])=>h)),I("#buildPlace").append(...tM.map((h,d)=>new Option(`${Ce[h].emoji} ${Ce[h].label}`,d)));function l(){dt.set("draft",`${s}.${r}.${i.join("")}`),I("#buildPlace").value=s;for(let[u,f]of eM)I(u).ariaPressed=String(f===r);Sg(I("#buildMap"),i.join(""));let h=Wy-i.length,d=(i.length*186+230)/1e3;I("#buildMap").ariaLabel=i.length?`Map of your track: ${i.map(u=>fs[u].name.toLowerCase()).join(", ")}`:"Map of your track, still empty",I("#buildInfo").textContent=h>0?`${i.length?"":"Start with any piece. "}${h} more piece${h===1?"":"s"} and you can race it.`:`${ps(Jc(s,r,i)).name}: ${Qi(d)}, ${i.length} of ${h0} pieces.`;for(let[u,f]of a)f.ariaDisabled=String(!!el(i,u));I("#buildGo").disabled=h>0,I("#buildUndo").disabled=I("#buildClear").disabled=!i.length;let p=o();I("#madeHead").hidden=I("#madeNote").hidden=!p.length,I("#madeList").replaceChildren(...p.map(u=>{let{pieces:f}=Cs(u),y=ps(u),m=document.createElement("button"),x=document.createElement("canvas"),v=document.createElement("span"),E=document.createElement("small");return x.width=x.height=96,x.ariaHidden="true",Sg(x,f,{wide:4,room:10}),v.textContent=`${Ce[y.place].emoji} ${y.name}`,E.textContent=t(u)||"Not finished yet",m.type="button",m.className="trackpick",m.append(x,v," ",E),m.onclick=()=>{c(u),I("#buildGo").focus()},m}))}function c(h){let d=Cs(h);d&&(s=d.place,r=d.sky,i=[...d.pieces],l())}I("#buildPlace").onchange=h=>{s=+h.target.value,l()};for(let[h,d]of eM)I(h).onclick=()=>{r=d,l()};return I("#buildUndo").onclick=()=>{i.pop(),l(),i.length||a[0][1].focus()},I("#buildClear").onclick=()=>{i=[],l(),a[0][1].focus()},I("#buildLuck").onclick=()=>{i=pd(),s=Math.floor(Math.random()*tM.length),l()},I("#buildGo").onclick=()=>n(Jc(s,r,i)),{refresh:l,edit:c,offer(h){h.querySelector("optgroup")?.remove();let d=o();if(!d.length)return;let p=document.createElement("optgroup");p.label="Built tracks",h.append(p),p.append(...d.map(u=>{let f=ps(u);return new Option(`${Ce[f.place].emoji} ${f.name}${f.storm?", storm":f.night?", night":""}`,u)}))},remember(h){Cs(h)&&dt.set("made",[h,...o().filter(d=>d!==h)].slice(0,_R))}}}var ea=[1,3],bR=1.3,SR=1.65,wR=.965,ER=[1,1.012,1.03];function iM(n,t){let e=Math.max(...n.map(s=>s.ease)),i={round:0,first:Math.min(SR,Math.max(bR,(t||1.1)*e*1.02)),bag:[],id:""};return wg(i)}function wg(n){n.bag.length||(n.bag=Un.map((i,s)=>s+1).sort(()=>Math.random()-.5)),n.round++,n.cut=n.over=0,n.won=!1;let t=n.bag.pop(),e=(i,s)=>n.round>=i&&Math.random()<s;return n.id=`tour-${t}${e(3,.5)?"m":""}${e(6,.4)?"s":e(4,.4)?"n":""}`,n}function sM(n,t){let e=[...ER].sort(()=>Math.random()-.5),i=n.first*wR**(n.round-1);t.forEach((s,r)=>{s.out=0,s.form=s.ease/(i*e[r])})}var rM=n=>ea.includes(n),Zd=(n,t)=>ea.map(e=>n.cps[e]).find(e=>e>t)??n.finish,Sh=n=>ea.length+2-n.cut;function oM(n,t,e,i){let s=n.cut<ea.length?t.cps[ea[n.cut]]:t.finish,r=i.filter(l=>!l.out),o=r.filter(l=>l.i<s);if(e<s)return o.length?null:"you";if(o.length>1)return null;n.cut++;let a=o[0]||r.sort((l,c)=>l.i-c.i)[0];return a.out=.001,a}function aM(n){let t=null;return{show(e){t||(t=ea.map(()=>{let i=tl(ao("LAST CAR OUT",ae*1.5,1.5,"#c0281f"));return i.material.color.setScalar(1.25),n.add(i),i})),t.forEach((i,s)=>{let{pos:r,y:o,t:a}=e.S[e.cps[ea[s]]];i.position.set(r.x-a.x*.2,o+6.55,r.z-a.z*.2),i.rotation.y=Math.atan2(-a.x,-a.z),i.visible=!0})},hide(){for(let e of t||[])e.visible=!1}}}var TR=2,Eg=2,AR=45,RR=5,CR=n=>1.54*.885**(n-1);function lM(){let n={stage:0,left:RR,metres:0,out:0,id:"",bag:[]};return Tg(n),n}function Tg(n){n.bag.length||(n.bag=Un.map((e,i)=>i+1).sort(()=>Math.random()-.5)),n.stage++;let t=n.bag.pop();n.id=`tour-${t}${n.stage>3&&Math.random()<.5?"m":""}${n.stage>5&&Math.random()<.5?"s":n.stage>2&&Math.random()<.4?"n":""}`}function Ag(n,t,e,i){let s=[t.start,...t.cps,t.finish];return(e.times[s[i+1]]-e.times[s[i]])/e.ease*CR(n.stage)}function Jd(n,t){n.left=Math.min(AR,Math.max(0,n.left)+t),n.out=0}var Kd=(n,t,e)=>(n.metres+Math.max(0,Math.min(e,t.finish)-t.start)*TR)/1e3,cM=[330,190,75],hM=.8;var IR=["Red","Blue","White","Lime"],PR=[5,3,2,1];function uM(n,t){let e=IR.slice(0,n),i=Un.map((r,o)=>`tour-${o+1}`),s=[];for(;s.length<t;)s.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);return{seats:e,tracks:s,race:0,order:[...e],turn:0,runs:[],points:Object.fromEntries(e.map(r=>[r,0]))}}var wh=n=>n.tracks[n.race],Ml=n=>n.order[n.turn],_l=n=>[...n.runs].sort((t,e)=>(t.time??1e9)-(e.time??1e9)),Eh=n=>_l(n).find(t=>t.time!==null)||null;function fM(n,t){return n.runs.push({seat:Ml(n),...t}),n.turn++,n.turn<n.order.length?!1:(_l(n).forEach((e,i)=>{e.got=e.time===null?0:PR[i],n.points[e.seat]+=e.got}),!0)}var Rg=n=>n.race===n.tracks.length-1&&n.turn>=n.order.length;function dM(n){n.order=jd(n).map(t=>t.seat),n.race++,n.turn=0,n.runs=[]}var jd=n=>n.seats.map(t=>({seat:t,points:n.points[t]})).sort((t,e)=>e.points-t.points||_l(n).findIndex(i=>i.seat===t.seat)-_l(n).findIndex(i=>i.seat===e.seat));var pM=null;function mM(n,t){let e={},i="",s=0;return function(o=performance.now()){let a=pM=[...navigator.getGamepads?.()||[]].find(Boolean)||null;if(!a)return!1;let l=y=>(a.buttons[y]?.value||0)>.3,c=a.axes[0]||0,h={gas:l(7)||l(0),brake:l(6)||l(1),drift:l(2),left:l(14),right:l(15),axis:Math.abs(c)<.14?0:-Math.sign(c)*Math.min(1,(Math.abs(c)-.14)/.72)**1.25};h.axis!==(e.axis||0)&&(n.axis=h.axis,e.axis=h.axis),delete h.axis;for(let y in h)h[y]!==!!e[y]&&(n[y]=h[y],e[y]=h[y]);for(let[y,m]of[["ok",0],["back",1],["reset",3],["nitro",4],["nitro",5],["pause",9]])l(m)&&!e[m]&&t(y),e[m]=l(m);let d=a.axes[0]||0,p=a.axes[1]||0,u=Math.max(Math.abs(d),Math.abs(p))>.6,f=l(12)?"up":l(13)?"down":l(14)?"left":l(15)?"right":u?Math.abs(p)>=Math.abs(d)?p<0?"up":"down":d<0?"left":"right":"";return f&&(f!==i||o>s)&&(s=o+(f===i?130:380),t(f)),i=f,!0}}function gM(n,t){let e=Math.min(1,n);try{pM?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6})?.catch?.(()=>{})}catch{}}var LR="button, a[href], select, input, textarea";function Cg(n,t){let e=[...n.querySelectorAll(LR)].filter(o=>!o.disabled&&o.offsetParent),i=document.activeElement;if(!e.length)return;let s=t==="left"?-1:t==="right"?1:0;if(s&&i.tagName==="SELECT"&&e.includes(i)){let o=i.selectedIndex+s;o>=0&&o<i.options.length&&(i.selectedIndex=o,i.dispatchEvent(new Event("change",{bubbles:!0})));return}if(s&&i.type==="range"&&e.includes(i)){s>0?i.stepUp():i.stepDown();for(let o of["input","change"])i.dispatchEvent(new Event(o,{bubbles:!0}));return}let r=null;if(!e.includes(i))r=e.find(o=>o.classList.contains("primary"))||e[0];else{let o=i.getBoundingClientRect(),a=o.left+o.width/2,l=o.top+o.height/2,c=1e9;for(let h of e){if(h===i)continue;let d=h.getBoundingClientRect(),p=d.left+d.width/2-a,u=d.top+d.height/2-l,f=t==="up"?o.top-d.bottom:t==="down"?d.top-o.bottom:t==="left"?o.left-d.right:d.left-o.right;if(f<-4)continue;let y=s?Math.max(0,Math.abs(u)-(o.height+d.height)/2)*3+Math.abs(u)*.2:Math.max(0,d.left-o.right,o.left-d.right)+Math.abs(p)*.2;f+y<c&&(c=f+y,r=h)}}if(r)r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest"});else if(!s)for(let o of[n,n.firstElementChild])o.scrollBy(0,t==="up"?-160:160)}var bl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Bi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},DR=new Do(-1,1,1,-1,0,1),Ig=class extends _e{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}},NR=new Ig,Us=class{constructor(t){this._mesh=new Yt(NR,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,DR)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Qd=class extends Bi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ln?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=vr.clone(t.uniforms),this.material=new Ln({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Us(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Th=class extends Bi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},tp=class extends Bi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ep=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new St);this._width=i.width,this._height=i.height,e=new Tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Qd(bl),this.copyPass.material.blending=mr,this.timer=new Cc}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Th!==void 0&&(o instanceof Th?i=!0:o instanceof tp&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new St);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var np=class extends Bi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new wt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var xM={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Sl=class n extends Bi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new St(t.x,t.y):new St(256,256),this.clearColor=new wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Tn(r,o,{type:Fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Tn(r,o,{type:Fn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Tn(r,o,{type:Fn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=xM;this.highPassUniforms=vr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ln({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new St(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vr.clone(bl.uniforms),this.blendMaterial=new Ln({uniforms:this.copyUniforms,vertexShader:bl.vertexShader,fragmentShader:bl.fragmentShader,premultipliedAlpha:!0,blending:Nn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new wt,this._oldClearAlpha=1,this._basic=new Me,this._fsQuad=new Us(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new St(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Ln({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new St(.5,.5)},direction:{value:new St(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ln({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Sl.BlurDirectionX=new St(1,0);Sl.BlurDirectionY=new St(0,1);var Ah={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ip=class extends Bi{constructor(){super(),this.isOutputPass=!0,this.uniforms=vr.clone(Ah.uniforms),this.material=new Xa({name:Ah.name,uniforms:this.uniforms,vertexShader:Ah.vertexShader,fragmentShader:Ah.fragmentShader}),this._fsQuad=new Us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Fe.getTransfer(this._outputColorSpace)===Qe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ic?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Pc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Dc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Uo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Pg=22,yM="varying vec2 at; void main() { at = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",Lg=class extends Bi{constructor(t){super(),this.needsSwap=!1,this.camera=t,this.power=0,this.small=new Tn(1,1,{type:Fn}),this.smear=new Us(new Ln({uniforms:{picture:{value:null},sun:{value:new St},wide:{value:1}},vertexShader:yM,fragmentShader:`varying vec2 at; uniform sampler2D picture; uniform vec2 sun; uniform float wide;
        void main() {
          vec2 step = ( sun - at ) / float( ${Pg} ) * 0.92, spot = at + step * fract( sin( dot( at, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
          float beam = 0.0, fade = 1.0;
          for ( int i = 0; i < ${Pg}; i ++ ) {
            vec3 c = min( texture2D( picture, spot ).rgb, vec3( 3.0 ) ); vec2 d = ( spot - sun ) * vec2( wide, 1.0 );
            beam += smoothstep( 0.75, 1.7, max( c.r, max( c.g, c.b ) ) ) * smoothstep( 0.34, 0.02, length( d ) ) * fade; fade *= 0.955; spot += step;
          }
          gl_FragColor = vec4( vec3( beam / float( ${Pg} ) ), 1.0 );
        }`,depthTest:!1,depthWrite:!1})),this.add=new Us(new Ln({uniforms:{beams:{value:this.small.texture},colour:{value:new wt},dot:{value:new St}},vertexShader:yM,fragmentShader:`varying vec2 at; uniform sampler2D beams; uniform vec3 colour; uniform vec2 dot;
        // Four neighbours together, so the grain of the small copy doesn't show.
        void main() { gl_FragColor = vec4( colour * 0.25 * ( texture2D( beams, at + dot ).r + texture2D( beams, at - dot ).r + texture2D( beams, at + dot * vec2( 1.0, -1.0 ) ).r + texture2D( beams, at - dot * vec2( 1.0, -1.0 ) ).r ), 1.0 ); }`,blending:Nn,transparent:!0,depthTest:!1,depthWrite:!1}))}setSize(t,e){this.small.setSize(Math.max(1,t>>2),Math.max(1,e>>2)),this.smear.material.uniforms.wide.value=t/e,this.add.material.uniforms.dot.value.set(4/t,4/e)}aim(t,e){this.power=t,this.colour=e}render(t,e,i){if(!this.power||js.clone().transformDirection(this.camera.matrixWorldInverse).z>-.25)return;let r=js.clone().multiplyScalar(640).add(this.camera.position);r.y-=this.camera.position.y,r.project(this.camera);let o=Math.max(Math.abs(r.x),Math.abs(r.y)),a=this.power*oo.clamp((1.7-o)/.7,0,1);if(!a)return;let l=this.smear.material.uniforms;l.picture.value=i.texture,l.sun.value.set(r.x/2+.5,r.y/2+.5);let c=t.autoClear;t.autoClear=!1,t.setRenderTarget(this.small),this.smear.render(t),this.add.material.uniforms.colour.value.set(this.colour).multiplyScalar(a*.85),t.setRenderTarget(this.renderToScreen?null:i),this.add.render(t),t.autoClear=c}dispose(){this.small.dispose(),this.smear.material.dispose(),this.smear.dispose(),this.add.material.dispose(),this.add.dispose()}},vM=n=>new Lg(n);var Dg=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],_M=n=>Dg.filter(([t,e],i)=>!i||Dg[i-1][0]!==t||Math.min(n,Dg[i-1][1])!==Math.min(n,e));function MM(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var sp={low:{sharp:1,shadowSize:1024,lawn:0,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,lawn:.5,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:2048,lawn:1,detail:!0,shadows:!0,glow:!0,particles:!0}},na=["shadows","glow","shake","particles"];function bM(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function SM({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=T=>({level:T,...sp[T],shake:s}),o=dt.get("gfx"),a=o&&sp[o.level]&&na.every(T=>typeof o[T]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(na.map(T=>[T,o[T]]))}:r(bM()),h=null,d=()=>Math.floor(Date.now()/864e5),p=7,u=null;function f(){let T=_M(devicePixelRatio||1),_=dt.get("autogfx"),g=_&&d()-_.day<p?T.findIndex(([A,D])=>A===_.level&&D===_.sharp):-1,w=g>=0?g:T.findIndex(A=>A[0]===bM()),C=([A,D])=>Object.assign(c,r(A),{sharp:D});C(T[w]),u=g>=0&&_.settled?null:MM(T,w,(A,D)=>{C(A),dt.set("autogfx",{level:A[0],sharp:A[1],settled:D,day:d()}),E()})}a||f();let y=null,m=null,x=null;function v(){y=new ep(n,new Tn(1,1,{type:Fn,samples:4}));let T=new Sl(new St(256,256),.42,.62,1.75),_=T.materialHighPassFilter;_.fragmentShader=_.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),_.fragmentShader=_.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),x=vM(e),y.addPass(new np(t,e)),y.addPass(x),y.addPass(T),y.addPass(new ip)}function E(){let T=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(T),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!y&&v(),y&&(y.setPixelRatio(T),y.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",E),E();let M=()=>{l=!0,dt.set("gfx",Object.fromEntries(["level",...na].map(T=>[T,c[T]])))};return{settings:c,watch(T){h=T,T(c)},get chosen(){return l},get match(){return na.every(T=>T==="shake"||c[T]===sp[c.level][T])?c.level:""},pick(T){Object.assign(c,sp[T],{level:T}),M(),E()},toggle(T,_){c[T]=_,M(),E()},automatic(){l=!1,dt.set("gfx",null),dt.set("autogfx",null),f(),E()},report(T){return!l&&!!u?.report(T)},reflections(T){let _=new Ro,[g,w,C]=T.sky.map(P=>new wt(P)),A=new wt(T.ground),D=new wt,U=new Pn(20,32,24),k=U.attributes.position,W=[];for(let P=0;P<k.count;P++){let F=k.getY(P)/20;F<0?D.copy(A).multiplyScalar(.45):F<.25?D.lerpColors(C,w,F*4):D.lerpColors(w,g,Math.min(1,(F-.25)*2)),W.push(D.r,D.g,D.b)}U.setAttribute("color",new Wt(W,3)),_.add(new Yt(U,new Me({vertexColors:!0,side:Dn})));let q=(P,F)=>new Me({color:new wt(P).multiplyScalar(F)}),ot=new Yt(new Pn(2.6,12,8),q(T.sun,6));ot.position.set(8,6,16),_.add(ot);for(let P of[-12,12]){let F=new Yt(new In(.5,1.6,22),q(16777215,2));F.position.set(P,9,0),_.add(F)}let Z=new Ka(n),pt=Z.fromScene(_,.02);return Z.dispose(),_.traverse(P=>{P.geometry?.dispose(),P.material?.dispose()}),m?.dispose(),m=pt,m.texture},shafts(T,_){x&&c.glow&&x.aim(T,_)},render(){c.glow?y.render():n.render(t,e)}}}var Ri={top:57,driftFrom:20,longDrift:1,fill:.3,railHit:[.7,.07],railMost:.62,railDrag:6,railSpeed:17},Ng={roll:[80,9],pitch:[92,9.5],heave:[170,12]},zr;try{zr=new ad({canvas:I("#game"),antialias:!0})}catch(n){throw I("#nogl").hidden=!1,n}zr.shadowMap.enabled=!0;zr.shadowMap.type=No;zr.toneMapping=Uo;zr.toneMappingExposure=1;br.anisotropy=zr.capabilities.getMaxAnisotropy();var bn=new Ro,De=new Si(62,1,.5,1600),Wg=new Sc(14478591,5591103,2.3);bn.add(Wg);bn.add(new Rc(16765600,.35));var vs=new Ac(16763024,3.3);Object.assign(vs.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});vs.shadow.bias=-4e-4;vs.shadow.normalBias=.03;vs.shadow.radius=1.5;bn.add(vs,vs.target);var Mn=SM({renderer:zr,scene:bn,camera:De,sun:vs}),Bn=matchMedia("(prefers-reduced-motion: reduce)").matches,kM=W_(I("#map")),UR=ov(I("#tach")),Yn=Ai[dt.get("car")]&&$0(dt.get("car"))?dt.get("car"):"Comet",hi=tr(16777215,!1,Yn);hi.rotation.order="YXZ";var BM=tr(16777215,!0);bn.add(hi,BM);var de=qv(bn),sn=V_(bn,De),qn={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779,Navy:2307455},Nh={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},$g=n=>Fs.find(t=>t.prize===n),wp=n=>!$g(n)||Jo()[$g(n).name]===1,rr=qn[dt.get("paint")]&&wp(dt.get("paint"))?dt.get("paint"):"White",zM=()=>dh().filter(n=>n.won).length,OR=n=>zM()>=fo[n].need,Cl=fo[dt.get("pattern")]&&OR(dt.get("pattern"))?dt.get("pattern"):"Plain",Fh=qn[dt.get("second")]&&wp(dt.get("second"))?dt.get("second"):"Blue",Or=(n=qn[rr],t=Cl,e=qn[Fh])=>ih(hi,n,t,e);Or();var Ve={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},Xg=1/3,xi=matchMedia("(pointer: coarse)").matches,kr=j_(xi),qg=n=>{xi&&!Bn&&navigator.vibrate?.(n)},is=dt.get("auto")??xi,up=!!dt.get("night"),fp=dt.get("weather")!==!1,Fg=()=>V.roam?V.weather.kind:V.biome.storm,dp=dt.get("matched")??!0,Pl=dt.get("help")??!0,sr=dt.get("brakeDrift")??!1,ss=ig(location.hash),V=null,Nt="menu",zh={boosts:0,crashes:0},S,Br,ir,es,we=0,ke=0,ci=0,Dr=0,Yg=0,gi=0,wl=null,pp=new X,Xn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},El=0,Ih=0,Ph=0,lp=0,Lh=0,Ug=0,wM=0,Pr=0,Dh=0,Il=0,Uh=0,Og=0,kg=!1,mp=!1,EM=0,Vt=null,ra=null,Fr=new Map,kR=Mv(bn,De,I("#tags")),Os=null,ie=null,Ur=new Map,he=null,be=null,gp=aM(bn),Ue=null,HM=()=>!!(Vt||Os||ie||Ue),Oh=()=>HM()?[]:de,oa=()=>Vt?[...Vt.peers.values()].filter(n=>n.p&&n.k===V.id):[],Zg=0,fn=(n,t=1.4)=>{I("#msg").textContent=n,Yg=t},aa=n=>"best5."+n;M_();var GM=[-1.05,1.05],sx=(n=!!V.night)=>{for(let t of de)_d(t.car,n&&!V.roam);for(let t of Fr.values())_d(t,n)};function Ep(n){let t=n.startsWith("roam")&&up;if(V?.id===n&&!!V.night===t)return;V=n.startsWith("roam")?vv(bn,V,n,i=>sn.air(i),de,t):sv(bn,n,V),sn.air(md[V.biome.storm]||V.biome.air),V.roam&&(V.weather.on=fp),V.roam||Jv(de,V);for(let i of de)i.car.visible=!V.roam&&!Vt&&!ie,i.car.scale.setScalar(1);document.body.classList.toggle("roam",!!V.roam),kM.load(V),vs.color.set(V.biome.light),Wg.color.set(V.biome.fill[0]),Wg.groundColor.set(V.biome.fill[1]),vs.intensity=3.3*(V.biome.dim||1);let e=ra=Mn.reflections(V.biome);for(let i of Fr.values())Pp(i,e);for(let i of[hi,...de.map(s=>s.car)])for(let s of i.userData.shiny)s.envMap=e,s.envMapIntensity=.95,s.needsUpdate=!0;Ho.envMap=e,Ho.needsUpdate=!0,V.wet&&(V.wet.envMap=e,V.wet.envMapIntensity=.8),VM(Mn.settings),sx()}function VM({detail:n,lawn:t}){V&&(V.extra.visible=n),V?.extra.traverse(e=>{e.material===Kc&&(e.userData.all??=e.count,e.count=Math.ceil(e.userData.all*t))});for(let e of[hi,...de.map(i=>i.car)])e.userData.skin.clearcoat=n?1:0}Mn.watch(VM);function xo(n){let t=V.S[n];S={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,latG:0,longG:0,...$v(Ai[Yn])};for(let e in Xn)Xn[e]=0;Uh=0,pp.set(S.x-t.t.x*9,S.y+4.2,S.z-t.t.z*9),Pr=S.h,Dh=0,El=S.y,Ih=Ph=lp=Lh=0}var Pe=null,Vh=r_(bn),zi=null;function BR(){let n=!Ue&&ss?.id===V.id?ss.ghost:null,t=Object.keys(Ai)[n?.car],e=Object.keys(qn)[n?.paint];zi&&(bn.remove(zi.car),zi=null);let i=t&&e&&z0(n.run,ss.time,V);i&&(zi={path:i,colour:e,car:tr(qn[e],!0,t)},bn.add(zi.car))}function xn(n){Vd(),Ep(n),sx(),Pe&&n!==Dd(Pe)&&(Pe=null),n.startsWith("made-")&&!Pe&&Dp.remember(n),ie&&n!==wh(ie)&&cx(),he&&n!==he.id&&(he=null),be&&n!==be.id&&(be=null),Ue&&(Ue=n===Ue.id?eg(n):null),n!==Ge.map&&mx();for(let t of de)t.form=Pe?Qv(Pe,t):1;!Pe&&!he&&!be&&!V.roam&&dp&&Kv(de,dt.get("pace")??1.2,dt.get(aa(n))?.time),Vh.hide(),BR(),Ul(),Qg++,WM(n==="lesson"),es=V.roam||he||be||Ue?null:ie?Eh(ie):dt.get(aa(n)),zh={boosts:0,crashes:0},I("#split").textContent="",Br=[],Ap=[],ox=[],ir=[],we=0,ke=V.roam||Os||he?.stage>1?0:3,ci=0,Dr=V.start,wl=null,gi=0,xo(V.roam?0:V.start-3),sn.clear(),V.roam||Id(de,V,0),$h(),Ci=0;for(let t of de)V.roam||(t.car.visible=!HM()),t.ahead=!1;Nt="race",qe(null),I("#where").textContent=V.roam?"":(Pe?`Race ${Pe.race+1} of ${Yo(Pe).tracks.length}: `:be?`Round ${be.round}: `:Ue?"Drift run: ":ie?`${Ml(ie)}'s turn: `:"")+V.name+Xh(V),V.roam?(V.moved(),fn("Find the gold wheels",2.2)):he?.stage>1?fn(`Stage ${he.stage}`,1.6):Os||fn("3",1),he&&JR(),be?(sM(be,de),gp.show(V)):gp.hide(),fe(440)}function WM(n){document.body.classList.toggle("lesson",n),Os=n?Q_({done:()=>{fe(660,.12),fe(880,.25)},over:()=>{dt.set("lesson",!0),yo(),qe("taught")}}):null}function zR(){let n=Math.hypot(S.vx,S.vz),{nitro:t}=S;xo(V.start),Object.assign(S,{vx:Math.sin(S.h)*n,vz:Math.cos(S.h)*n,nitro:t}),ci=0,Dr=V.start,Br=[],Ap=[],we=0,fn("Round again",1)}function rx(n,t,e){let{nitro:i}=S;xo(0),Object.assign(S,{x:n,z:t,h:e,nitro:i}),Pr=e,pp.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),V.moved(),sn.clear()}function Tp(){let{nitro:n,x:t,z:e}=S;if(eb(),V.roam){let i=V.nearestRoad(t,e);rx(i.x,i.z,i.h)}else xo(Dr);S.nitro=n,Os?.did("reset"),fe(220),fn(V.roam?"Back on the road":"Back to checkpoint")}var xs=(n,t="")=>{S.boost=Math.max(S.boost,n),S.punch=1,t&&fn(t,.9),TM[t]&&$e(TM[t]),X_()},TM={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function Wh(){if(!(Nt!=="race"||ke>0||be?.over)){if(S.nitro<Xg-.001){fn("DRIFT TO FILL NITRO",.7),fe(150,.08);return}S.nitro=Math.max(0,S.nitro-Xg),kr.learn("nitro"),Os?.did("nitro"),xs(Math.min(2.6,Math.max(0,S.boost)+1.3),"NITRO")}}function xp(n){let t=S.charge;S.drifting=!1,S.charge=0,S.latch=0,!(!n||t<Ri.longDrift)&&(kr.learn("drift"),Os?.did("boost"),zh.boosts++,t>2.4?xs(1.7,"MEGA BOOST"):t>1.7?xs(1.2,"SUPER BOOST"):xs(.8,"BOOST"))}function $h(){for(let n of V.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(V.S[n.i].t.x,V.S[n.i].t.z),0)}var Ci=0,kh=()=>1+(ie?ie.runs.filter(n=>ci&&n.splits?.[ci-1]<ir[ci-1]).length:Vt?oa().filter(n=>n.p[6]>S.i).length:de.filter(n=>n.i>S.i).length),mo=n=>n+(["th","st","nd","rd"][n]||"th");function HR(){if(Vt||Ue)return"";if(he)return Qi(Kd(he,V,S.i));if(ie){let i=Eh(ie);return i?`${i.seat}: ${Wn(i.time)}`:""}let n=de.filter(i=>i.i>S.i).sort((i,s)=>i.i-s.i)[0],t=n||de.filter(i=>!i.out).sort((i,s)=>s.i-i.i)[0],e=(Math.abs(t.clock-t.times[S.i])/t.form).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function Bg(n,t,e,[i,s],r){Xn[t]+=((e-Xn[n])*i-Xn[t]*(Bn?2*Math.sqrt(i):s))*r,Xn[n]+=Xn[t]*r}function $M(n,t,e){if(V.roam&&S.vy>2&&S.y+S.vy*n>t+.008||S.y>t+.25||S.air&&S.y+S.vy*n>t){S.air=!0,S.airTime+=n,S.vy-=(V.biome.gravity||30)*n,S.y=Math.max(t,S.y+S.vy*n);return}if(S.air&&S.airTime>.25){if(Mn.settings.particles)for(let r=0;r<10;r++)sn.spark(S.x,S.y+.2,S.z,S.vx*.6,S.vz*.6);fe(90,.2),gi=.35,Xn.yV-=Math.min(3.4,-S.vy*.22),Xn.pitchV+=Math.min(.7,-S.vy*.05),Math.abs(Le(S.h,e))<.25&&S.airTime>.45&&xs(.6,"CLEAN LANDING")}let s=vt((t-S.y)/n,-20,15);S.load+=(vt(1+(s-S.vy)/n/Oi*.5,.3,1.8)-S.load)*Math.min(1,n*7),S.air=!1,S.airTime=0,S.vy=s,S.y=t}function XM(n){let{soft:t}=Ai[Yn],e=([r,o])=>[r/t,o/Math.sqrt(t)];Bg("roll","rollV",vt(S.latG/Oi,-1.1,1.1)*.095*t,e(Ng.roll),n),Bg("pitch","pitchV",-vt(S.longG/Oi,-1.1,1.1)*.07*t,e(Ng.pitch),n);let s=(S.kerb&&!S.air?Math.sin(we*95)*.03*Math.min(1,Math.hypot(S.vx,S.vz)/25):0)+(!S.air&&V.S[S.i].patch?Math.min(1,Math.hypot(S.vx,S.vz)/30)*(Math.random()-.5)*.05*t:0);Bg("y","yV",S.air?.06:(1-S.load)*.09*t+s,e(Ng.heave),n)}function GR(n,t,e,i,s){let r=Math.sin(n.h)*n.v,o=Math.cos(n.h)*n.v,a=S.vx-r,l=S.vz-o,c=Math.hypot(a,l);if(c>12&&n.calm>1.5)return;let h=c>8?-(a*t+l*e)/c:0,d=t,p=e;if(h>.7){let u=a*e-l*t>0?1:-1,f=a/c,y=l/c;d=y*u*2.2,p=-f*u*2.2,t=-f*.7+y*u*.714,e=-y*.7-f*u*.714}S.vx=a,S.vz=l,s(t,e,i,vt((1250/Ai[Yn].mass)**.8,.5,1.5)),S.vx+=r,V.traffic.bump(n,d,p)}function VR(n,t){let e=(o,a,l,c=1)=>{S.x+=o*l,S.z+=a*l;let h=S.vx*o+S.vz*a;if(h>=0)return;let d=Math.hypot(S.vx,S.vz);S.vx-=o*h,S.vz-=a*h;let p=Math.hypot(S.vx,S.vz),u=d*(1-vt((-h-3)/50,0,.55)*c);p>1&&p<u&&(S.vx*=u/p,S.vz*=u/p),(t||d>8)&&(S.h+=Math.sign(Le(S.h,Math.atan2(p>1?S.vx:a,p>1?S.vz:-o)))*3*n),-h>9&&S.scrape<=0&&(fe(110,.12),gi=Math.min(.5,-h/40),S.scrape=.25)};for(let o of V.near(S.x,S.z)){let a=S.x-o.x,l=S.z-o.z,c=Math.hypot(a,l),h=o.r+1.1;if(c<h&&c>.01&&S.y<2.5){if(!o.car){e(a/c,l/c,h-c);continue}GR(o.car,a/c,l/c,h-c,e)}}let i=Math.hypot(S.x,S.z);i>V.edge&&e(-S.x/i,-S.z/i,i-V.edge),$M(n,V.heightAt(S.x,S.z),Math.atan2(S.vx,S.vz)),XM(n);let s=V.update(S,n,Ge.on),r=V.fallen();if(r&&($e("smash",r),q_(r),gi=Math.max(gi,.12),Mn.settings.particles))for(let o=0;o<4;o++)sn.spark(S.x+Math.sin(S.h)*2,S.y+.8,S.z+Math.cos(S.h)*2,S.vx*.7,S.vz*.7);s?.nitro&&(S.nitro=Math.min(1,S.nitro+s.nitro)),s?.strike&&($e("strike"),Ci=1.2),s?.near?xs(.45,"NEAR MISS"):s&&(s.text&&fn(s.text,s.secs),s.more&&ys(s.more),s.tone&&fe(s.tone,.2),s.medal&&$e("events"),s.won&&($e("duels"),Ci=1.2,xs(1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>fe(o,.18),120+a*110))),s.fresh&&(s.medal===3&&(Ci=1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>fe(o,.18),120+a*110)))),S.wrong=0}function WR(n,t,e){let{S:i,biome:s,roam:r}=V,o=i[S.i],a=Ai[Yn],l=S.boost>0,c=S.draft>.3,h=vt((Ve.left?1:0)-(Ve.right?1:0)+(Ve.axis||0),-1,1),d=Math.abs(h)>.2?Math.sign(h):0;if(S.air){S.steer+=(h-S.steer)*Math.min(1,n*6),S.yaw+=(S.steer*.6-S.yaw)*Math.min(1,n*5),S.h+=S.yaw*n,S.lead=S.spin=S.wide=0,S.rpm+=((t?1:.3)-S.rpm)*Math.min(1,n*4),S.load+=(.5-S.load)*Math.min(1,n*12);return}!S.drifting&&(Ve.drift||Ve.brake&&sr||S.tap>0)&&d&&e>Ri.driftFrom&&AM(d,.6),S.sliding=Math.abs(S.lead)>.2&&e>Ri.driftFrom?(S.sliding||0)+n:0,!S.drifting&&S.sliding>.12&&AM(Math.sign(S.lead),0);let p=!1;if(Ve.brake&&e>20&&!(sr&&d)&&kr.learn("brake"),S.drifting&&(S.kick-=n,S.kick>0&&(S.lead*S.latch>.2||!d)&&(S.kick=0),S.kick>0&&(S.yaw+=S.latch*2.4*n),p=S.kick>0||Ve.drift&&d!==0&&S.lead*d<.16,Ve.drift&&d&&(S.latch=d),S.loose=Math.abs(S.lead)<.09&&S.kick<-.1?S.loose+n:0,e<12?xp(!1):S.loose>(Ve.drift?.5:.22)&&xp(!0)),S.drifting&&Math.abs(S.lead)>.1){let y=n*vt(Math.abs(S.lead)/.26,.5,1.3),m=S.charge;S.charge+=y,S.nitro=Math.min(1,S.nitro+y*Ri.fill*a.fill),m<Ri.longDrift&&S.charge>=Ri.longDrift&&fe(990,.09,.05)}if(!r){let y=i[Math.min(V.n,S.i+5+Math.round(e*.06))].t,m=Le(Math.atan2(y.x,y.z),S.h-(S.drifting?S.lead:0));Pl&&Math.sign(m)===d&&Math.abs(m)<1.5&&(h*=vt(1-(Math.abs(m)-.26)/.34,0,1))}let u=o.patch?Math.min(1,Math.sqrt(s.grip/7.5)*a.loose):1;S.hand=p,Xv(S,a,{gas:t,brake:Ve.brake,hand:p,steer:h,nitro:l,push:c?5:0,help:Pl,drift:S.drifting,top:Ri.top+a.top+(l?Wv:0)+(c?6:0)+vp},{grip:u*(s.slick||1),drag:o.patch&&s.patchName!=="ice"&&!l?.09:0,slope:r?0:(i[Math.min(V.n,S.i+2)].pos.y-o.pos.y)/4*Math.sign(o.t.x*Math.sin(S.h)+o.t.z*Math.cos(S.h)),bank:r?0:-(o.bank||0)*20},n);let f=r?0:Le(Math.atan2(o.t.x,o.t.z),S.h);Pl&&S.drifting&&Math.abs(f)>1.05&&Math.sign(S.yaw)===Math.sign(f)&&(S.yaw*=1-Math.min(1,n*14))}function AM(n,t){S.drifting=!0,S.latch=n,S.kick=t,S.loose=0,S.charge=0}function qM(n){if(ke>0){let C=Ve.gas||is&&xi&&Ve.drift;C&&wl===null&&(wl=ke),C||(wl=null);let A=Math.ceil(ke);ke-=n,Math.ceil(ke)<A&&(fn(ke>0?String(Math.ceil(ke)):"GO",.8),fe(ke>0?440:880,.25),ke<=0&&wl!==null&&wl<.7&&(xs(1.1,"PERFECT START"),kr.learn("start")));return}if(we+=n,S.hurt-=n,S.boost-=n,S.scrape-=n,S.tap-=n,S.punch=Math.max(0,S.punch-n*2.5),he&&(he.left-=n)<=0){if(he.out||(fn("TIME'S UP",2),fe(196,.5,.1),S.boost=0),he.out+=n,he.out>7||he.out>1&&Math.hypot(S.vx,S.vz)<4)return jR()}else he&&he.left<5&&Math.ceil(he.left)!==Math.ceil(he.left+n)&&fe(620,.08);if(be?.over&&(be.over-=n)<=0)return CM();let t=!(he?.left<=0)&&!be?.over&&(Ve.gas||is&&!Ve.brake);V.roam&&V.surface(S);let{S:e,roam:i}=V,s=Math.sin(S.h),r=Math.cos(S.h),o=S.vx*s+S.vz*r,a=Math.hypot(S.vx,S.vz),l=Math.atan2(S.vx,S.vz);WR(n,t,o),S.x+=S.vx*n,S.z+=S.vz*n;let c=Math.hypot(S.vx,S.vz),h=S.air||ke>0?0:vt((c-a)/n,-45,45),d=S.air||a<3?0:vt(c*Le(l,Math.atan2(S.vx,S.vz))/n,-45,45);if(S.longG+=(h-S.longG)*Math.min(1,n*14),S.latG+=(d-S.latG)*Math.min(1,n*14),i)return VR(n,t);let p=S.i,u=1/0;for(let C=Math.max(0,S.i-8);C<=Math.min(V.n,S.i+12);C++){let A=(e[C].pos.x-S.x)**2+(e[C].pos.z-S.z)**2;A<u&&(u=A,p=C)}S.i=p;let f=e[p],y=Math.atan2(f.t.x,f.t.z),m=(S.x-f.pos.x)*f.r.x+(S.z-f.pos.z)*f.r.z,x=(S.x-f.pos.x)*f.t.x+(S.z-f.pos.z)*f.t.z,v=ae-.55;if(S.kerb=!S.air&&Math.abs(m)>ae-1,S.rub=Math.max(0,S.rub-n*.6),Math.abs(m)>v){let C=Math.sign(m),A=m-C*v;S.x-=f.r.x*A,S.z-=f.r.z*A;let D=S.vx*f.r.x+S.vz*f.r.z;if(D*C>0){let U=Math.hypot(S.vx,S.vz),k=Math.abs(D),W=S.vx*f.t.x+S.vz*f.t.z,q=Math.sign(W)||(Math.cos(Le(S.h,y))<0?-1:1);W=q*Math.max(Math.abs(W)-Math.max(0,k-1.5)*Ri.railHit[0]-k*k*Ri.railHit[1],U*(1-Ri.railMost)),S.rub=Math.min(1,S.rub+n*4+Math.max(0,k-4)*.012),W-=q*Math.max(0,Math.abs(W)-Ri.railSpeed)*S.rub**1.5*Ri.railDrag*n,S.vx=f.t.x*W,S.vz=f.t.z*W;let ot=y+(q<0&&U>12?Math.PI:0),Z=Le(S.h,ot),pt=C*(Math.sin(S.h)*f.r.x+Math.cos(S.h)*f.r.z)>.05;k>7&&pt?(S.h+=Z*.7,S.yaw*=.3):(pt||U<8)&&(t||U>8)&&(S.h+=Math.sign(Z)*Math.min(Math.abs(Z),2.8*n)),k>7&&Ue&&Kg(),k>9&&S.scrape<=0&&(fe(110,.12),gi=Math.min(.5,k/40)),k>16&&S.drifting&&xp(!1)}Math.hypot(S.vx,S.vz)>8&&(S.scrape=.12,Mn.settings.particles&&Math.random()<n*90&&sn.spark(S.x+f.r.x*C*.9,S.y+.5,S.z+f.r.z*C*.9,S.vx*.5,S.vz*.5)),m=C*v}if(p===0&&x<0){S.x-=f.t.x*x,S.z-=f.t.z*x,S.vx=S.vz=0;let C=Le(S.h,y);t&&(S.h+=Math.sign(C)*Math.min(Math.abs(C),2.8*n))}let E=e[vt(p+(x>=0?1:-1),0,V.n)],M=vt(Math.abs(x)/un,0,1),T=(Math.abs(E.lift-f.lift)>1?f.y:f.y+(E.y-f.y)*M)+ei({bank:f.bank+(E.bank-f.bank)*M},m);$M(n,T,y),XM(n);for(let C of V.pads)!S.air&&Math.hypot(C.x-S.x,C.z-S.z)<3&&S.boost<.9&&xs(1.1,"BOOST PAD");for(let C of V.hazards){let A=Math.hypot(C.x-S.x,C.z-S.z),D=S.y-C.y<1.6;if(!C.hit&&D&&A<2.3){C.hit=!0,C.fly={x:S.vx*.7,y:9,z:S.vz*.7},ox.push({at:we,hz:C,fly:{...C.fly}});let U=Ov(Ai[Yn]);S.vx*=U,S.vz*=U,S.hurt=1,S.boost=0,xp(!1),gi=.6,zh.crashes++,fn("CRASH!"),fe(70,.35,.14),qg(60),eb()}else if(!C.hit&&!C.passed&&S.i>C.i&&(C.passed=!0,D&&A<4.2&&Math.hypot(S.vx,S.vz)>30&&(xs(.45,"NEAR MISS"),Mn.settings.particles)))for(let U=0;U<9;U++)sn.spark((S.x+C.x)/2,S.y+.5+Math.random(),(S.z+C.z)/2,S.vx*.7,S.vz*.7)}Id(de,V,n,S.i,Vt?null:S);for(let C of Oh())C.i>S.i+2?C.ahead=!0:C.ahead&&S.i>C.i+2&&(C.ahead=!1,$e("passed"),he&&Jd(he,Eg),fn(he?`Passed ${C.name}  +${Eg} s`:`Passed ${C.name}!`,.9),fe(600,.12));let _=!1;for(let C of Oh()){let A=(C.x-S.x)*s+(C.z-S.z)*r,D=Math.abs((C.x-S.x)*r-(C.z-S.z)*s);A>3&&A<18&&D<2.2&&o>30&&(_=!0)}let g=S.draft;S.draft=_?S.draft+n:Math.max(0,S.draft-n*2),g<=.3&&S.draft>.3&&fn("SLIPSTREAM",.8),S.draft>1.6&&(xs(.9,"SLINGSHOT"),S.draft=0);for(let C of Oh()){let A=S.x-C.x,D=S.z-C.z,U=Math.hypot(A,D);if(U<2.5&&U>.01&&Math.abs(S.y-C.car.position.y)<2){let k=(2.5-U)*.5;S.x+=A/U*k,S.z+=D/U*k,gi=Math.max(gi,.12)}}if(be&&!be.over&&QR(n))return;if(Ue&&(T_(Ue,S,n),Ue.gap>tg&&Kg()),Os){if(p>=V.cps[ci]&&(Dr=V.cps[ci++]),Os.update(n,{speed:Math.hypot(S.vx,S.vz),steer:S.steer,drifting:S.drifting,braking:Ve.brake&&Math.hypot(S.vx,S.vz)>6},S,{touch:xi,auto:is,pad:mp}),Nt!=="race")return}else if(ci<V.cps.length&&p>=V.cps[ci]){if(Ue){Dr=V.cps[ci++],ir.push(we),fe(780);return}if(be){Dr=V.cps[ci++],ir.push(we),fe(780),!be.over&&be.told!==we&&fn(rM(ci-1)?"You are through!":"LAST CAR OUT NEXT",1.6);return}if(he){Dr=V.cps[ci++],ir.push(we);let U=Ag(he,V,de[0],ci);Jd(he,U),fn(`Checkpoint  +${U.toFixed(0)} s`),fe(780);return}Dr=V.cps[ci];let C=es?.splits?.[ci];ir.push(we),ci++,fn(`Checkpoint ${ci} \xB7 ${mo(kh())}`);let A=we-(C||de[0].times[Dr]),D=A<0;if(I("#split").textContent=`${D?"\u2212":"+"}${Math.abs(A).toFixed(2)}`,!C){let U=document.createElement("span");U.textContent=" to gold",I("#split").append(U)}I("#split").className=D?"gain":"loss",Zg=3,fe(D?780:560)}S.wrong=Math.abs(Le(S.h,y))>2&&Math.hypot(S.vx,S.vz)>3?S.wrong+n:0,S.wrong>1&&fn(xi?"WRONG WAY":`WRONG WAY  (${Vn("reset")[0]} to reset)`,.3);let w=Math.floor(we*20);for(;Br.length<=w;)Br.push([+S.x.toFixed(2),+S.y.toFixed(2),+S.z.toFixed(2),+dx().toFixed(3)]),Ap.push(c_(S,Xn,de));p>=V.finish&&(Os?zR():be?CM():Ue?eC():$R())}var Xh=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:n.biome.night?", night \u{1F319}":""),fa="",yp="";function $R(){if(ie)return sb(we);if(he)return KR();Nt="done",qh=1.5;let n=!es||we<es.time,t=1+(Vt?oa().filter(f=>f.time&&f.timeOn===V.id&&f.time<we).length:de.filter(f=>f.i>=V.finish).length);n&&dt.set(aa(V.id),{time:we,splits:ir,path:Br});let e=de.find(f=>we<=f.finishTime)?.medal,i=vt(we/de[2].finishTime,.6,1.6),s=dt.get("pace");dt.set("pace",+(s?Re(s,i,.4):i).toFixed(3)),kv(e,V.id),$e("races"),$e("in-"+V.biomeName),t===1&&$e("wins"),e&&$e("medals"),e==="Gold"&&$e("golds"),zh.crashes||$e("clean"),V.biome.storm&&$e("storm"),V.mirror&&$e("mirror"),V.id===mi()&&($e("daily"),dt.get("streak")?.day!==mi()&&$e("days"));let r=[...de].reverse().find(f=>f.finishTime<we);Ci=1.6,I("#resTitle").textContent=e&&!Pe?`${e} medal, ${mo(t)} place`:`${mo(t)} place`,I("#resTime").textContent=Wn(we);let o=es&&Math.abs(we-es.time)<.005;I("#resNote").textContent=o?`Exactly your best (${Wn(es.time)})`:n?es?`New best, ${(es.time-we).toFixed(2)} s faster`:"First finish on this track":`+${(we-es.time).toFixed(2)} s off your best (${Wn(es.time)})`,I("#resGoal").textContent=r?`Only ${(we-r.finishTime).toFixed(2)} s off the ${r.medal.toLowerCase()} time`:"You beat the gold time",I("#resMedals").replaceChildren(...de.map(f=>fx(f,we<=f.finishTime,`${f.medal}
${Wn(f.finishTime)}`)));let a=N_(ir,we,de,[...V.cps,V.finish]);I("#resPace").textContent=a.map(f=>Ko[f]).join(" "),I("#resPace").ariaLabel="Pace, part by part: "+a.map(f=>f.toLowerCase()||"slower than bronze").join(", "),I("#resWhere").textContent=`${Ce[V.biomeName].emoji} ${V.name}${Xh(V)}`,Pe&&t_(Pe,[{name:Zo,at:we},...de.map(f=>({name:f.name,at:we+(f.finishTime-f.clock)/f.form}))].sort((f,y)=>f.at-y.at).map(f=>f.name)),YR(),ZM();let l=D_(ir,we,es);I("#resSplits").replaceChildren(...l.map((f,y)=>{let m=document.createElement("li"),x=Math.abs(f)<.005;return m.className=x?"":f<0?"gain":"loss",m.textContent=`Part ${y+1}
${x?"even":(f<0?"\u2212":"+")+Math.abs(f).toFixed(2)}`,m})),I("#resSplits").hidden=!l.length;let c=V.id.startsWith("made-")&&!Pe;I("#rebuild").hidden=!c,c&&$e("built");let h=V.id===mi()?L_():0;I("#resStreak").textContent=h>1?`${h} days in a row on the daily track`:"";let d=ss?.id===V.id?we-ss.time:null;I("#resChallenge").textContent=d===null?"":d<0?`You beat their time by ${(-d).toFixed(2)} s. Send it back!`:`${d.toFixed(2)} s behind the time you were sent`;let p=pl(V.id,we);fa=F_({game:Ui.gameName,id:V.id,name:V.name,emoji:V.biome.emoji,time:we,medal:e,place:mo(t),pace:a,...zh,days:h,link:p});let u=(f,y)=>Object.keys(f).indexOf(y).toString(36);yp=V.id&&pl(V.id,we,`${u(Ai,Yn)}${u(qn,rr)}${B0(Br,we,V)}`),I("#shareGhost").textContent="Send my ghost",I("#shareGhost").hidden=!yp,I("#share").textContent="Share result",Vt&&Vt.done(V.id,+we.toFixed(2)),tx(),qe("results"),[523,659,784].forEach((f,y)=>setTimeout(()=>fe(f,.2),y*130))}var zg=0,rp=0,RM=0;function YM(n){if(Nt!=="race"||ke>0)return;let t=Math.hypot(S.vx,S.vz),e=t*n/1e3;if($e("km",e),$e("secs",n),V.roam&&$e("roamKm",e),er("top",t*3.6),S.drifting&&!S.air?(zg+=n,$e("drift",n),er("longDrift",zg)):S.drifting||(zg=0),S.air?(rp+=n,rp>.25&&$e("air",n),er("longAir",rp)):rp=0,(RM-=n)<0){RM=1;for(let i of ag())ys(`\u2B50 Goal done: ${i.text}`,!0)}}var Jg=0,ys=(n,t=!1)=>{I("#toast").textContent=n,Jg=4,t&&fe(1040,.18,.05)};function ZM(n="#resNews"){let t=[...ag().map(e=>`\u2B50 Goal done: ${e.text}`),...lg().map(e=>`${e.icon} New badge: ${e.name}`)];I(n).replaceChildren(...t.map(e=>{let i=document.createElement("li");return i.textContent=e,i})),I(n).hidden=!t.length,Cr()}var ln="",Ap=[],ox=[],po=null,qh=0,tn=h_(De);Bn&&(tn.shot="Chase");var JM=0;function KM(n,t={path:Br,tape:Ap,hits:ox,time:we}){if(n!=="photo"&&!po){if(t.path.length<40)return;JM=t.time,po={car:{...S},clocks:de.map(e=>e.clock),aside:de.map(e=>e.dodge)},tn.load({track:V,...t}),sn.clear(),$h(),Ci=0}ln=n}function Ul(){po&&(Object.assign(S,po.car),de.forEach((n,t)=>{n.clock=po.clocks[t],n.dodge=po.aside[t],V.roam||rh(n,V)}),sn.clear()),ln="",po=null,tn.paused=!1}function XR(n){tn.play(n)&&(sn.clear(),$h());let t=tn.pose(S,Xn);de.forEach((e,i)=>{e.clock=t?t[i]:tn.time,e.dodge=t?t[i+de.length]:0,rh(e,V)});for(let{hz:e,fly:i}of tn.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});ln==="watch"&&document.activeElement!==I("#filmAt")&&(I("#filmAt").value=tn.time),I("#filmTime").textContent=Wn(tn.time)}function ax(n,t){KM(n,t),ln===n&&(I("#film").dataset.how=n,I("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",I("#filmAt").max=tn.length,I("#filmNote").textContent="Drag the picture to look around",Yh(),qe("film"))}function lx(){if(ln==="photo")return ln="",qe("pause");if(Nt==="menu")return yo(),vb(),qe("records");Bn||Vt||ie?Ul():ln="back",qe("results")}function Yh(){I("#filmPlay").textContent=tn.paused?"Play":"Pause",I("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[tn.speed]}`,I("#filmShot").textContent=`Camera: ${tn.shot}`}var qR=()=>{ln==="watch"&&tn.shot!=="Free"&&(tn.shot="Free",tn.free.yaw=Math.atan2(De.position.x-S.x,De.position.z-S.z),Yh())},cp=(n,t,e=1)=>{qR();let i=tn.free;i.yaw+=n,i.up=vt(i.up+t,.02,1.45),i.far=vt(i.far*e,3.6,40)};function YR(){I("#resCup").hidden=!Pe,I("#again").textContent=Pe?al(Pe)?"To the podium":"Next race":"Race again",Pe&&(I("#resCupName").textContent=`${Yo(Pe).name}, ${al(Pe)?"final points":`after race ${Pe.race} of ${Yo(Pe).tracks.length}`}`,I("#resCupList").replaceChildren(...K0(Pe).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===Zo&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function jM(n){let t=Nd();if(Vt){I("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Pe=t?.k===n?t:J0(n,I("#cupLevel").value),xn(Dd(Pe))}function ZR(){let n=K0(Pe),t=1+n.findIndex(l=>l.name===Zo),{name:e,prize:i}=Yo(Pe),s=Jo()[e]===1,r=Pe.k===Ns;Ul();let o=e_(Pe,t);o&&$e("stars",ah),dt.set("cupLevel",Pe.level),sx(!1),Nt="podium";let a=Vh.show(V,n.map(l=>l.name===Zo?{me:!0}:{car:de.find(c=>c.name===l.name).car}));Object.assign(S,{x:a.x,y:a.y,z:a.z,h:a.h,i:V.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Il=0;for(let l in Xn)Xn[l]=0;sn.clear(),Ci=t<4?6:0,I("#podTitle").textContent=`${Pd[t]||"\u{1F3C1}"} ${mo(t)} in the ${e}`,I("#podText").textContent=r?o?`You won this week's cup and earned ${ah} stars for wheel colours. New tracks come on Monday.`:t===1?`You won it again, on ${Pe.level}.`:`Win it to earn ${ah} stars. ${n[0].name} took it this time. The tracks stay until Monday.`:t===1?s?`You won it again, on ${Pe.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,I("#podList").replaceChildren(...n.map(l=>{let c=document.createElement("li"),h=document.createElement("b");return l.name===Zo&&(c.className="you"),h.textContent=l.points,c.append(l.name+" ",h),c})),I("#podAgain").onclick=(l=>()=>jM(l))(Pe.k),Pe=null,fb(),qe("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((l,c)=>setTimeout(()=>fe(l,.3),c*170))}function QM(){I("#cupList").replaceChildren(...i_(jM)),I("#cupLevel").value=lh[dt.get("cupLevel")]?dt.get("cupLevel"):"Normal",I("#cupNote").textContent=Nd()?"You can carry on with the cup you started. Starting another one replaces it.":""}function Rp(){Vt&&Zh(),he=lM(),xn(he.id)}function JR(){de.forEach((n,t)=>{n.form=hM,n.clock=n.times[Math.min(V.finish,V.start+cM[t])],rh(n,V),n.ahead=!0}),Jd(he,Ag(he,V,de[0],0))}function KR(){let n=Math.hypot(S.vx,S.vz),{nitro:t}=S;he.metres=Kd(he,V,V.finish)*1e3,Tg(he),xn(he.id),xo(V.start),Object.assign(S,{vx:Math.sin(S.h)*n,vz:Math.cos(S.h)*n,nitro:t}),$e("races"),fe(660,.12),setTimeout(()=>fe(880,.2),120)}function jR(){let n=Kd(he,V,S.i),t=Se("marathonKm"),e=n>t;er("marathonKm",n),er("marathonStage",he.stage),e&&(Ci=1.6),Ip("Time's up",Qi(n,2),`You reached stage ${he.stage}, ${V.name}.`,e?t?`New best, ${Qi(n-t,2)} further`:"Your first marathon. Now try to beat it.":`Your best is ${Qi(t,2)}, on stage ${Se("marathonStage")}.`),fa=`${Ui.gameName} marathon: ${Qi(n,2)}, stage ${he.stage}
How far can you get?
${pl("",0).split("#")[0]}`,[523,440,392].forEach((i,s)=>setTimeout(()=>fe(i,.25),s*150))}function Cp(){Vt&&Zh(),be=iM(de,dt.get("pace")),xn(be.id)}function QR(n){if(S.i>=V.finish)return tC(),!0;let t=oM(be,V,S.i,de),e=(Zd(V,S.i)-S.i)*un;return kh()===Sh(be)&&e<320&&(_p-=n)<=0&&(_p=vt(e/260,.3,1),fe(150,.08,.06)),t?(be.told=we,t==="you"?(be.over=2,S.boost=0,fn("KNOCKED OUT",2),fe(196,.5,.1),!1):(fn(`${t.name} is out!`,1.6),fe(660,.12),setTimeout(()=>fe(880,.2),120),!1)):!1}function Ip(n,t,e,i){Nt="done",qh=1e9,gp.hide(),I("#overTitle").textContent=n,I("#overKm").textContent=t,I("#overStage").textContent=e,I("#overBest").textContent=i,I("#overAgain").textContent=be?.won?"Next round":"Go again",I("#overShare").hidden=!!be?.won,I("#overShare").textContent="Share result",I("#overMedals").replaceChildren(),I("#overTracks").hidden=!Ue,ZM("#overNews"),qe("over")}function tC(){let n=Se("knockRounds");be.won=!0,$e("races"),$e("wins"),$e("knockWins"),er("knockRounds",be.round),Ci=1.6,Ip(`Round ${be.round} won`,Wn(we),`The last car running on ${V.name}. The next round is a little faster.`,be.round>n?n?"That is your best knockout so far.":"":`Your best is ${n} ${n===1?"round":"rounds"}.`),[523,659,784].forEach((t,e)=>setTimeout(()=>fe(t,.2),e*130))}function CM(){let n=be.round-1,t=Se("knockRounds"),e=i=>`${i} ${i===1?"round":"rounds"}`;$e("races"),fa=`${Ui.gameName} knockout: ${e(n)} won
How long can you stay in?
${pl("",0).split("#")[0]}`,Ip("Knocked out",`${e(n)} won`,`You went out ${mo(Sh(be))} in round ${be.round}, on ${V.name}.`,t>n?`Your best is ${e(t)}.`:t?"That equals your best.":"Win a round and the next one is a little faster."),[523,440,392].forEach((i,s)=>setTimeout(()=>fe(i,.25),s*150))}function tb(n){Ue=eg(n),xn(n)}function Kg(){let n=A_(Ue);n&&(fn(`+${n.toLocaleString("en")}`,.9),fe(880,.1))}function eb(){if(!Ue||Nt!=="race")return;let n=R_(Ue);n&&(fn(`CHAIN LOST  \u2212${n.toLocaleString("en")}`,1.2),fe(150,.25))}function eC(){Kg();let n=dl()[Ue.id]||0,{score:t}=Ue,e=uh(t),i=[...fl].reverse().find(([,r])=>r>t),s=r=>r.toLocaleString("en");C_(Ue),er("driftScore",t),er("driftChain",Ue.top),$e("races"),Nt="done",qh=1e9,e&&t>n&&(Ci=1.6),Ip(e?`${e} drift medal`:"Drift run",s(t),`points on ${V.name}${Xh(V)}. ${Ue.top?`Your best chain was ${s(Ue.top)}.`:"Drift through the bends to score."}`,[t>n?n?`New best, ${s(t-n)} more.`:"":`Your best here is ${s(n)}.`,i&&`${s(i[1]-t)} more for ${i[0].toLowerCase()}.`].filter(Boolean).join(" ")),I("#overMedals").replaceChildren(...fl.map(([r,o])=>fx({medal:r},t>=o,`${r}
${s(o)}`))),fa=`${Ui.gameName} drift run: ${s(t)} points on ${V.name}${e?`, ${e.toLowerCase()} medal`:""}
Can you slide further?
${pl("",0).split("#")[0]}`,(e?[523,659,784]:[523,440]).forEach((r,o)=>setTimeout(()=>fe(r,.2),o*130))}function nb(n,t){cx(),yo(),ie=uM(n,t),rg(!0);for(let e of ie.seats){let i=tr(qn[e],!0,Yn);i.visible=!1,bn.add(i),Ur.set(e,i)}I("#restart").textContent="Skip this turn",hx("Get ready")}function cx(){if(ie){ie=null,rg(!1);for(let n of Ur.values())bn.remove(n);Ur.clear(),I("#restart").textContent="Restart",I("#podDone").hidden=!1,Or()}}function hx(n){let t=Ml(ie);if(Or(qn[t],"Plain"),V.id!==wh(ie)){Ep(wh(ie)),xo(V.start-3),we=0,sn.clear(),Nt="menu";for(let e of de)e.car.visible=!1}I("#turnTitle").textContent=`${t}, it's your turn`,I("#turnNews").textContent=n,I("#turnTrack").textContent=`${V.biome.emoji||Ce[V.biomeName].emoji} ${V.name}, track ${ie.race+1} of ${ie.tracks.length}`,ib(),I("#turnGo").textContent=`Start ${t}'s turn`,qe("turns")}function ib(){let n=(e,i,s="")=>{let r=document.createElement("li"),o=document.createElement("b");return o.textContent=i,r.append(e+s+" ",o),r};I("#turnTimes").replaceChildren(..._l(ie).map(e=>n(e.seat,e.time===null?"skipped":Wn(e.time),e.got===void 0?"":` (+${e.got})`))),I("#turnTimes").hidden=!ie.runs.length;let t=ie.tracks.length>1&&(ie.race>0||ie.turn>=ie.order.length);I("#turnPoints").hidden=I("#turnPointsName").hidden=!t,I("#turnPoints").replaceChildren(...jd(ie).map(e=>n(e.seat,e.points)))}function sb(n){let t=Ml(ie),e=Eh(ie),i=fM(ie,n===null?{time:n}:{time:n,splits:ir,path:Br});Nt="done",qh=1e9;let s=Eh(ie);n!==null&&(Ci=1.6,[523,659,784].forEach((o,a)=>setTimeout(()=>fe(o,.2),a*130)));let r=n===null?`${t} skipped a turn.`:e?s.seat===t?`${t} takes the lead by ${(e.time-n).toFixed(2)} s.`:`${t} finished ${(n-e.time).toFixed(2)} s behind ${e.seat}.`:`${t} finished in ${Wn(n)}.`;if(!i)return hx(r);I("#turnTitle").textContent=s?`${s.seat} wins ${V.name}`:"Nobody finished",I("#turnNews").textContent=r,I("#turnTrack").textContent=`Track ${ie.race+1} of ${ie.tracks.length} is done.`,ib(),I("#turnGo").textContent=Rg(ie)?"To the podium":"Next track",qe("turns")}function ux(){if(Nt==="podium")return;if(ie.turn<ie.order.length)return xn(wh(ie));if(!Rg(ie))return dM(ie),hx("The player in front drives first.");let n=jd(ie),t=n[0];Or(qn[t.seat],"Plain");for(let[i,s]of Ur){bn.remove(s);let r=tr(qn[i],!1,Yn);bn.add(r),ra&&Pp(r,ra),r.visible=!1,Ur.set(i,r)}Ul(),Nt="podium";let e=Vh.show(V,n.map((i,s)=>s?{car:Ur.get(i.seat)}:{me:!0}));Object.assign(S,{x:e.x,y:e.y,z:e.z,h:e.h,i:V.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Il=0;for(let i in Xn)Xn[i]=0;sn.clear(),Ci=6,I("#podTitle").textContent=t.points?`${t.seat} wins!`:"No winner this time",I("#podText").textContent="",I("#podList").replaceChildren(...n.map(i=>{let s=document.createElement("li"),r=document.createElement("b");return r.textContent=i.points,s.append(i.seat+" ",r),s})),I("#podDone").hidden=!0,I("#podAgain").onclick=((i,s)=>()=>nb(i,s))(ie.seats.length,ie.tracks.length),qe("podium"),[523,659,784,1047].forEach((i,s)=>setTimeout(()=>fe(i,.3),s*170))}function fx(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var dx=(n=S)=>n.h+(n.drifting?n.steer*.2:0);function Pp(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=Mn.settings.detail?1:0}function nC(n,t){let e=new Set;for(let a of ln&&ln!=="photo"?[]:oa()){let l=Fr.get(a.id),c=a.paint+a.pattern+a.second+a.rims;l&&l.userData.kind!==a.car&&(bn.remove(l),l=null),l||(l=tr(qn[a.paint],!1,a.car),l.userData.kind=a.car,bn.add(l),Fr.set(a.id,l),_d(l,!!V.night),ra&&Pp(l,ra),l.position.set(a.p[0],a.p[1],a.p[2])),l.userData.look!==c&&(l.userData.look=c,ih(l,qn[a.paint],a.pattern,qn[a.second]),(a.rims!=="Chrome"||l.userData.rimSkin)&&G0(l,Xo[a.rims][0]));let[h,d,p,u,f,y]=a.p,m=Math.min(.4,(t-a.seen)/1e3),x=h+f*m,v=p+y*m,E=Math.hypot(x-l.position.x,v-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Re(l.position.x,x,E),Re(l.position.y,d,E),Re(l.position.z,v,E)),l.rotation.y+=Le(l.rotation.y,u)*E;for(let M of l.userData.wheels)M.spin.rotation.x+=Math.hypot(f,y)*n/.52;e.add(a.id)}let i=Nt==="race"||Nt==="paused"||Nt==="done",s=zi?.car.visible?[{id:"ghost",name:"Their ghost",colour:Nh[zi.colour],x:zi.car.position.x,y:zi.car.position.y,z:zi.car.position.z,h:zi.car.rotation.y}]:[];if(An)for(let a of An.all)s.push({id:a.id,hot:Ge.it===a.id,name:(Ge.it===a.id?"IT: ":"")+a.name,colour:"#"+a.rival.paint.toString(16).padStart(6,"0"),x:a.x,y:a.y,z:a.z,h:a.h});if(ie)for(let[a,l]of Ur)l.visible&&s.push({id:a,name:a,colour:Nh[a],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y});let r=V.roam&&Nt==="race"&&(V.events.target||V.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];kR.update(i&&(!ln||ln==="photo")?oa().map(a=>{let l=Fr.get(a.id);return{id:a.id,hot:Ge.it===a.id,name:(Ge.it===a.id?"IT: ":"")+la(a),colour:Nh[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],S,n);for(let[a,l]of Fr)l.visible=e.has(a)&&Nt!=="menu",(Vt&&!Vt.peers.has(a)||!Vt)&&(bn.remove(l),Fr.delete(a))}function la(n){let t=i=>`${i.paint} ${i.car}`,e=Vt?[{id:Vt.id,paint:rr,car:Yn},...Vt.peers.values()].filter(i=>t(i)===t(n)).map(i=>i.id).sort():[];return t(n)+(e.length>1?` ${e.indexOf(n.id)+1}`:"")}function rb(){let n=document.createElement("li");n.textContent=`You: ${la({id:Vt?.id,paint:rr,car:Yn})}`;let t=Vt&&[...Vt.peers.values()].find(e=>e.k);I("#mpFollow").hidden=!t,I("#mpWins").textContent=px(),t&&(I("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),I("#mpList").replaceChildren(n,...Vt?[...Vt.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${la(e)}`,i}):[])}var go={},jg=0,Qg=0,px=()=>Vt&&Object.keys(go).length?`Wins so far: you: ${go.me||0}${[...Vt.peers.values()].map(n=>`, ${la(n)}: ${go[n.id]||0}`).join("")}`:"";function tx(){let n=Vt&&!V.roam?[...Vt.peers.values()].filter(e=>e.time&&e.timeOn===V.id):[];if(I("#resFriends").hidden=!n.length,!(Vt&&!V.roam&&Nt==="done"?oa().some(e=>!(e.time&&e.timeOn===V.id)):!0)&&n.length&&jg!==Qg&&!n.some(e=>e.counted)){jg=Qg;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+we.toFixed(2)?e.id:"me";go[i]=(go[i]||0)+1}I("#resWins").textContent=px();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!Vt;I("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${la(e)}: ${Wn(e.time)}`,i}))}var iC=(n=po?.car||S)=>({k:Nt==="menu"||!n?"":V.id,p:n?[n.x,n.y,n.z,dx(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function nr(n){let t=!!(Ui.multiplayer.url&&Ui.multiplayer.key),e=dt.get("mpAge");I("#mpWho").hidden=!t,I("#mpAge").hidden=!t||e!==null,I("#mpOut").hidden=!t||!!Vt||e!==!0,I("#mpIn").hidden=!Vt,I("#mpHere").hidden=!!Vt,I("#mpRoom").textContent=Vt?Vt.code:"",n!==void 0?I("#mpNote").textContent=n:t?e===!1&&(I("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):I("#mpNote").textContent="Playing with friends isn't switched on yet.",rb()}var IM=null,ex=0,Tl=null,sC=()=>IM||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{IM=null,e.remove(),t()},document.head.append(e)});async function ob(n){if(dt.get("mpAge")!==!0)return;Zh(),nr("Joining\u2026");let t=++ex,e;try{e=await sC()}catch{return nr("Can't load the friends part of the game. Check your connection and try again.")}t!==ex||Vt||(Vt=e.joinRoom(Ui.multiplayer,n,{paint:rr,car:Yn,pattern:Cl,second:Fh,rims:sa},{paint:Object.keys(qn),car:Object.keys(Ai),pattern:Object.keys(fo),second:Object.keys(qn),rims:Object.keys(Xo)},iC,{players(){rb()},go(i){Nt==="race"&&V.id===i&&!V.roam||xn(i)},done(){Nt==="done"&&tx()},tag(i,s){Ge.hear(s,i.id,V.roam&&Nt!=="menu"?V.id:"")},tagged(i,s){Ge.heard(s,i.id)},news(i,s){ys(`${la(i)} ${s==="in"?"joined":s==="out"?"left":`says: ${O0[s]}`}`),fe(s==="out"?330:740,.1,.05),Nt==="done"&&tx()},status(i){i==="full"?(Vt=null,nr(`That room is full (${4} players).`)):nr(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&Tl?ys("Connection to your friends lost. Trying again\u2026"):i==="in"&&Tl===!1&&ys("Back with your friends"),i==="in"?Tl=!0:Tl&&(Tl=!1)}}),nr("Joining\u2026"))}function Zh(){mx(),ex++,Tl=null,go={},jg=0;let n=Vt;Vt=null,n?.leave(),nr("")}var vp=0,_p=0,An=null,Ge=bv(n=>Vt?.tell(n),oC),mx=()=>{Ge.stop(),vp=0,An?.stop(),An=null},ns=()=>Vt?Vt.id:"me",Al=n=>n===ns()?"You":An?An.all.find(t=>t.id===n)?.name:Vt?.peers.has(n)?la(Vt.peers.get(n)):"Someone who left",ab=()=>Vt?[Vt.id,...Vt.peers.keys()]:["me",...de.map((n,t)=>"bot"+t)],lb=n=>[...V.roam&&Nt!=="menu"?[{id:ns(),x:S.x,y:S.y,z:S.z,vx:S.vx,vz:S.vz}]:[],...An?An.all.map(t=>({id:t.id,x:t.x,y:t.y,z:t.z,vx:Math.sin(t.h)*t.v,vz:Math.cos(t.h)*t.v})):[],...oa().filter(t=>n-t.seen<2e3).map(t=>{let e=Math.min(.4,(n-t.seen)/1e3);return{id:t.id,x:t.p[0]+t.p[4]*e,y:t.p[1],z:t.p[2]+t.p[5]*e,vx:t.p[4],vz:t.p[5]}})],rC=()=>{let n=Math.ceil(Ge.left),t=`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`;return Ge.it===ns()?`You're it! Touch another car  ${t}`:`${Al(Ge.it)} is it. Keep away!  ${t}`};function cb(n){let t="Nobody else is in your room yet. Tag needs at least one friend, or leave the room to play the rivals.";if(Vt&&!Vt.peers.size){I("#mpNote").textContent=I("#mapNote").textContent=t,Nt!=="menu"&&ys(t);return}Vd(),Ge.begin(typeof n=="string"?n:V.roam&&Nt!=="menu"?V.id:"roam",ab())}function oC(n,t){if(n==="go"){xn(t.k);let e=s=>ab().sort().indexOf(s)*Math.PI/2,i=e(ns());if(rx(Math.sin(i)*14,Math.cos(i)*14,i),!Vt){An=Sv(de,V);for(let s of An.all)An.line(s,e(s.id))}ke=t.it===ns()?ni.head:0,fn(ke?"YOU'RE IT!":"DRIVE AWAY!",2),ys(ke?"Count to five, then touch another car":`${Al(t.it)} is it`),qg([60,40,60])}else if(n==="it"){let e=t.id===ns();t.joined?ys(`A game of tag is on. ${e?"You are":`${Al(t.id)} is`} it`):t.by===ns()?(fn("GOT THEM!",1.4),xs(.8),$e("tagged"),[784,1047].forEach((i,s)=>setTimeout(()=>fe(i,.15),s*90))):e?(fn("YOU'RE IT!",2),gi=Math.max(gi,.35),fe(180,.4,.1),qg([80,40,80])):(ys(`${Al(t.id)} is it now`),fe(520,.1,.05))}else if(n==="time")fn("TIME'S UP",2),fe(196,.5,.1);else if(n==="off")ys("Nobody else is here, so the game of tag is over");else if(n==="end"){let e=r=>r===ns()?"me":r;if(Vt)for(let r of t)r.won&&(go[e(r.id)]=(go[e(r.id)]||0)+1);let i=t.find(r=>r.id===ns())?.won,s=t.filter(r=>r.won).map(r=>Al(r.id));if(i&&$e("tagWins"),Nt==="menu"||!V.roam)return;Nt==="race"&&Jh(),I("#tagTitle").textContent=i&&s.length===1?"You win!":s.length?`${s.join(" and ")} ${s.length>1?"win":"wins"}`:"Time's up",I("#tagRows").replaceChildren(...t.map(r=>{let o=document.createElement("li"),a=document.createElement("span"),l=document.createElement("b");return a.textContent=(r.won?"\u{1F3C6} ":"")+Al(r.id),l.textContent=r.late?"joined late":`${r.secs.toFixed(1)} s`,o.append(a,l),o})),I("#tagWins").textContent=px(),Ul(),qe("tagDone"),i&&(Ci=1.5,[523,659,784,1047].forEach((r,o)=>setTimeout(()=>fe(r,.25),o*130))),An?.stop(),An=null}}function hb(n,t){if(vp=0,!Ge.map||An&&Nt!=="race")return;let e=An?Math.min(.1,n):n,i=lb(t);if(Ge.step(e,ns(),i,!!An),An)for(let o of i)o.secs=Ge.timeOf(o.id);if(An?.step(e,i,Ge.it,Ge.ready,o=>Ge.chase(o,i)),!Ge.on)return;if(Ge.it===ns()){vp=Ge.ready?Ge.chase(ns(),i):0,Nt==="race"&&ke<=0&&(S.nitro=Math.min(1,S.nitro+e*.05));return}let s=i.find(o=>o.id===Ge.it),r=s?Math.hypot(s.x-S.x,s.z-S.z):999;r<70&&Nt==="race"&&(_p-=e)<=0&&(_p=vt(r/60,.3,1),fe(150,.08,.06))}for(let n of["#mpTag","#tagGo","#tagAgain"])I(n).onclick=cb;I("#tagRoam").onclick=()=>Nl();function Hg(n,t){let e=Math.max(0,we-Sp)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(Nt==="race"||Nt==="paused")&&ke<=0&&!!r,n.visible&&(n.position.set(Re(s[0],r[0],o),Re(s[1],r[1],o),Re(s[2],r[2],o)),n.rotation.y=s[3]+Le(s[3],r[3])*o)}function aC(n,t,e,i){if(V.roam)return Math.atan((V.heightAt(n+e*1.4,t+i*1.4)-V.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=V.S[Math.max(0,S.i-1)],r=V.S[Math.min(V.n,S.i+1)];return s.lift>r.lift+1?Uh:Math.atan((r.y-s.y)/(2*un))*(s.t.x*e+s.t.z*i)}function lC(n,t){if(!V.roam)for(let e of Oh()){let i=Math.abs(e.i-S.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&Nt==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Bn?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!Mn.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of GM)Math.random()<n*26&&sn.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,V.S[e.i].patch?V.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function Hh(n,t){let e=Math.hypot(S.vx,S.vz),i=Nt==="race"||!!ln,s=S.boost>0&&i,r=Math.sin(S.h),o=Math.cos(S.h),a=hi.userData;hi.position.set(S.x,S.y,S.z),hi.rotation.y=dx();let l=Bn?.5:1;a.body.rotation.z=vt(Xn.roll,-.15,.15)*l,a.body.rotation.x=vt(Xn.pitch+(S.air?-.06:0),-.12,.12)*l,a.body.position.y=vt(Xn.y,-.22,.1)*l;for(let R of V.hazards)R.fly&&R.hit&&Nt!=="paused"&&(R.mesh.position.x+=R.fly.x*n,R.mesh.position.y+=R.fly.y*n,R.mesh.position.z+=R.fly.z*n,R.fly.y-=24*n,R.mesh.rotation.x+=9*n,R.mesh.position.y<-60&&(R.fly=null));let c=Ve.brake&&Nt==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,Il=Re(Il,S.air?0:Math.atan(V.S[S.i].bank),Math.min(1,n*10)),hi.rotation.z=Il,Uh=Re(Uh,S.air?Math.atan(S.vy/Math.max(20,e))*.6:aC(S.x,S.z,r,o),Math.min(1,n*14)),hi.rotation.x=-Uh;for(let R of a.flames)R.visible=s,s&&R.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Bn?1:.75+Math.random()*.6);let{particles:h,shake:d}=Mn.settings,p=!!Fg(),u=!V.roam&&!!V.S[S.i].tunnel;ln&&ln!=="photo"&&(S.wheel=vt(S.steer*.15-(S.drifting?S.lead*.9:0),-.6,.6));for(let R of a.wheels)R.spin.rotation.x+=e*n/.52*(R.front?1:i&&S.hand?0:1+(S.spin||0)*1.5),R.front&&(R.hub.rotation.y=vt(S.wheel||0,-.6,.6));if(i&&!S.air&&ke<=0){let R=!S.drifting&&S.wide>.4&&e>14,j=!S.drifting&&S.spin>.3,$=!S.drifting&&Ve.brake&&e>14&&S.longG<-Oi*.7;if(GM.forEach((K,_t)=>{let at=S.x-r*1.32+o*K,ct=S.z-o*1.32-r*K,Et=S.y+Math.sin(Il)*K;(S.drifting||j||$)&&sn.mark(_t,at,Et,ct),h&&(S.drifting?(Math.random()<n*40&&sn.puff(at,Et+.35,ct,S.charge>2.4?16743092:S.charge>1.7?16755797:S.charge>=Ri.longDrift?8837375:16053752,-S.vx*.1,1.4,-S.vz*.1,.7,2.5,.7,.42),S.charge>=Ri.longDrift&&Math.random()<n*14&&sn.spark(at,Et+.1,ct,S.vx*.55,S.vz*.55)):p&&e>16&&!V.S[S.i].tunnel?Math.random()<n*e*.5&&sn.puff(at,Et+.25,ct,V.roam?V.weather.dust:V.biome.dust,S.vx*.35,1.6,S.vz*.35,.5,3,.4,.3):V.S[S.i].patch&&e>10?Math.random()<n*25&&sn.puff(at,Et+.3,ct,V.biome.dust,-S.vx*.08,1,-S.vz*.08):(R||j||$)&&Math.random()<n*(j?50:26)&&sn.puff(at,Et+.25,ct,14672874,S.vx*(j?.2:.6),.7,S.vz*(j?.2:.6),.4,2.6,j?.4:.26,.34))}),h&&!s&&(Ve.gas||is)&&!Ve.brake)for(let K of[-.55,.55])Math.random()<n*10&&sn.puff(S.x-r*2.45+o*K,S.y+.47,S.z-o*2.45-r*K,11449792,S.vx*.86,.4,S.vz*.86,.24,1.2,.2,.3)}if((!S.drifting||S.air||!i)&&sn.lift(),sn.streak(n,e,Bn||Nt!=="race"?0:Math.max(vt((e-38)/30,0,1)*.55,S.draft>.1?.8:0)),Ci>0&&!Bn&&h){Ci-=n;for(let R=0;R<3;R++)sn.puff(S.x+r*12+(Math.random()-.5)*14,S.y+6+Math.random()*3,S.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}sn.update(n),sn.drift(n,De.position,!u&&!Bn&&(h||!!Fg()),!h);let f=Nt==="race"||ln==="watch"&&!tn.paused;if(Y_(f||Nt==="menu"?Fg():"",u),p&&!V.roam&&h&&i&&ke<=0){for(let R of Oh())if(Math.abs(R.i-S.i)<45&&Math.random()<n*14){let j=V.S[R.i].t;sn.puff(R.x-j.x*1.6,R.car.position.y+.4,R.z-j.z*1.6,V.biome.dust,j.x*14,1.8,j.z*14,.55,3.4,.5,.3)}}if(Nt!=="paused"&&lC(n,i&&ke<=0),Hg(BM,ie?null:es?.path),zi&&Hg(zi.car,zi.path),ie)for(let[R,j]of Ur)Nt!=="podium"&&Hg(j,ie.runs.find($=>$.seat===R)?.path);let y=De.aspect<1?1.3:1,m=ia==="Far"?1.6:1,x=(8.4+(s&&!Bn?1.2:0))*y*m,v=S.drifting?S.h+Le(S.h,Math.atan2(S.vx,S.vz))*.5:S.h;if(Lh=Re(Lh,Bn||Nt!=="race"||S.air?0:vt(S.longG/Oi,-1,.8),Math.min(1,n*5)),Bn||Nt!=="race")Pr=v,Dh=0;else for(let R=n;R>0;R-=.01){let j=Math.min(.01,R);Dh+=(Le(Pr,v)*200-Dh*24)*j,Pr+=Dh*j}let E=new X(S.x-Math.sin(Pr)*(x+Lh*1.1),S.y+3.35*y*m,S.z-Math.cos(Pr)*(x+Lh*1.1));pp.lerp(E,1-Math.exp(-11*n)),De.position.copy(pp);let M=S.vx*o-S.vz*r,T=!Bn&&Nt==="race";for(let R=n;R>0;R-=.01){let j=Math.min(.01,R);lp+=(((T?vt(-M*.09,-1.7,1.7):0)-Ph)*55-lp*11)*j,Ph+=lp*j,Ih+=((S.y+(T?Xn.y*2.2:0)-El)*110-Ih*15)*j,El+=Ih*j}T||(El=S.y,Ih=0),De.position.x+=Math.cos(Pr)*Ph,De.position.z-=Math.sin(Pr)*Ph,De.position.y=El+3.35*y*m,mp&&d&&gi>EM+.04&&gM(gi*1.5,90+gi*350),EM=gi=Math.max(0,gi-n*1.6);let _=d?gi+(s?.06:0)+vt((e-42)/12,0,1)*.055:0;if(De.position.x+=(Math.random()-.5)*_,De.position.y+=(Math.random()-.5)*_,De.lookAt(S.x+r*6,Re(S.y,El,.5)+1.5,S.z+o*6),ia==="Bonnet"&&Nt!=="menu"){let R=Math.sin(v),j=Math.cos(v);De.position.set(S.x+R*.8,S.y+1.62,S.z+j*.8),De.position.x+=(Math.random()-.5)*_*.4,De.position.y+=(Math.random()-.5)*_*.4,De.lookAt(S.x+R*14,S.y+1.1,S.z+j*14)}if(Nt==="podium")Vh.film(De,n);else if(gx){Rl+=Bn?0:n*.35;let R=De.aspect<1?9.5:7.4;De.position.set(S.x+Math.sin(S.h+Rl)*R,S.y+2.3,S.z+Math.cos(S.h+Rl)*R),De.lookAt(S.x,S.y+.75,S.z)}else if(Nt==="menu"){Rl+=Bn?0:n*.13;let R=S.h+Math.sin(Rl)*.55-.35,j=De.aspect<1?17:13;De.position.set(S.x+r*3+Math.sin(R)*j,S.y+2.6,S.z+o*3+Math.cos(R)*j),De.lookAt(S.x+r*3,S.y+1.1,S.z+o*3)}pb(ln!=="watch"&&["podium","menu","done"].includes(Nt)),Ug=Re(Ug,Bn||Nt!=="race"?0:vt(Xn.roll,-.1,.1)*.45,Math.min(1,n*6)),De.rotateZ(-Ug);let g=Bn?64:62+vt(e/Ri.top,0,1.2)**1.5*17+(s?7+S.punch*9:0);if(De.fov=Re(De.fov,g,Math.min(1,n*(s&&S.punch>.5?10:5))),De.updateProjectionMatrix(),ln&&tn.film(S,n),nC(n,performance.now()),V.sky.position.set(De.position.x,0,De.position.z),!Bn&&Nt!=="paused"&&(Zc.value+=n),Mn.shafts(V.biome.storm||!V.roam&&V.S[S.i].tunnel||V.roam&&V.weather.kind?0:V.biome.night?.35:V.biome.stars?.3:1,V.biome.sun),V.roam?V.frame(S,Nt==="paused"?0:n,!!Vt||!!An,Mn.settings.level==="low",()=>{fe(392,.35,.05),fe(494,.35,.05)}):V.lights?.frame(S),V.roam){vs.intensity=3.3*(V.biome.dim||1)*V.weather.light;let R=V.weather.word();R&&Nt==="race"&&ys(R)}for(let R of de)R.car.visible&&V0(R.car,De);for(let R of Fr.values())R.visible&&V0(R,De);for(let R of V.slices)R.visible=R.userData.z-S.z>-350&&R.userData.z-S.z<750;vs.position.set(S.x-38,S.y+44,S.z-28),vs.target.position.set(S.x,S.y,S.z),I("#time").textContent=he?Math.max(0,he.left).toFixed(1):Wn(we),I("#clockChip").classList.toggle("hurry",!!he&&he.left<6);let w=Ge.on?rC():V.roam?V.events.line||V.traffic.line:"";I("#event").classList.toggle("hot",Ge.on&&Ge.it===ns()),I("#event").textContent!==w&&(I("#event").textContent=w),Zg>0&&(Zg-=n)<=0&&(I("#split").textContent="");let C=I("#lights"),A=Nt==="race"&&!V.roam&&!(he?.stage>1)&&we<.8?ke>0?String(3-Math.ceil(ke)+1):"go":"";C.dataset.n!==A&&(C.dataset.n=A),C.classList.toggle("now",ke>0&&ke<.7);let D=Math.round(e*3.6);I("#speed").textContent=Math.round(A0(e*3.6));let U=ln&&ln!=="photo"?{...jc(D,Ai[Yn].gears),pull:.8}:{gear:S.gear,rpm:S.rpm,pull:S.shift>0?0:Ve.gas||is&&!Ve.brake?1:.15};ke>0&&Nt==="race"&&(U.rpm=Ve.gas||is&&xi&&Ve.drift?.8+Math.sin(t*.03)*.06:.12),U.mass=Ai[Yn].mass,I("#gear").textContent=UR.draw(D,U,s,n),I("#place").textContent=V.roam?V.count():Ue?`${Ue.score.toLocaleString("en")} points`:he?`Stage ${he.stage}`:be?`${mo(kh())} of ${Sh(be)}`:mo(kh());let k=!!be&&Nt==="race"&&ke<=0&&kh()===Sh(be);I("#partsChip").classList.toggle("last",k),be&&Nt==="race"&&!be.over&&(I("#split").textContent=`${Zd(V,S.i)<V.finish?"Cut":"Finish"} in ${Ps(Math.max(0,Zd(V,S.i)-S.i)*un,10)}`,I("#split").className=k?"loss":"gain");let W=Ue&&Nt==="race"&&Ue.chain>=1;if(I("#chain").hidden=!W,W&&(I("#chainPoints").textContent=Math.round(Ue.chain).toLocaleString("en"),I("#chainTimes").textContent=`\xD7${ul(Ue)}`,I("#chain").dataset.n=ul(Ue),I("#chain").style.opacity=vt(1.15-Ue.gap/tg,.25,1)),Ue&&Nt==="race"){let R=[...fl].reverse().find(([,j])=>j>Ue.score);I("#split").textContent=R?`${R[0]} ${R[1].toLocaleString("en")}`:"Gold!",I("#split").className=R?"":"gain"}(wM-=n)<=0&&(wM=.2,I("#gap").textContent=Nt==="race"&&ke<=0&&!V.roam?HR():""),I("#progress").style.width=vt((S.i-V.start)/(V.finish-V.start),0,1)*100+"%";let q=S.nitro>=Xg-.001&&Nt==="race"&&ke<=0;I("#charge").style.width=S.nitro*100+"%",I("#meter").classList.toggle("ready",q),I("#tNitro").classList.toggle("ready",q);let ot=q?xi?"NITRO READY":mp?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${Vn("nitro")[0].toUpperCase()}`:"NITRO";I("#meterName").textContent!==ot&&(I("#meterName").textContent=ot),I("#rush").classList.toggle("on",s&&!Bn);let Z=0,pt=vt(Math.round(e*1.8/un),25,70);for(let R=S.i+8;R<Math.min(V.n,S.i+pt);R++)if(Math.abs(V.S[R].curve)>.016){Z=Math.sign(V.S[R].curve);break}(Nt!=="race"||ke>0)&&(Z=0);let P=!1;if(Z&&!V.roam)for(let R=S.i+3;R<Math.min(V.n-6,S.i+pt)&&!P;R+=2){let j=Math.abs(V.S[R].curve+V.S[R+2].curve+V.S[R+4].curve)/3,$=Math.sqrt(Oi*1.05*(V.biome.slick||1)/Math.max(j,1e-4));P=e>(kg?.98:1.06)*Math.sqrt($*$+34*(R-S.i)*un)}(Z!==Og||P!==kg)&&(Z&&Z!==Og?fe(Z>0?700:760,.07,.045):P&&fe(520,.12,.06),kg=P,I("#turn").classList.toggle("brake",P),Og=Z,I("#turn").textContent=Z?(P?"BRAKE! ":"")+(Z>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6"):""),Nt==="race"&&!Os?kr.update({counting:ke>0,bend:Z,fast:P,speed:e,drifting:S.drifting,ready:S.charge>=Ri.longDrift,nitro:q}):kr.hide(),kM.draw(S,Vt?oa().map(R=>({x:R.p[0],z:R.p[2],hot:Ge.it===R.id,paint:parseInt(Nh[R.paint].slice(1),16)})):ie?[...Ur].filter(([,R])=>R.visible).map(([R,j])=>({x:j.position.x,z:j.position.z,paint:parseInt(Nh[R].slice(1),16)})):An?An.all.map(R=>({x:R.x,z:R.z,paint:R.rival.paint,hot:Ge.it===R.id})):V.roam?V.traffic.dots:de,qn[ie&&Ml(ie)||rr]);let F=Math.max(S.spin*.6,e>12?S.wide*.45:0,Ve.brake&&e>10&&S.longG<-Oi*.7?.3:0,vt((Math.abs(S.latG)/Oi-.82)*1.6,0,.28)),st=S.air||Nt!=="race"&&!ln?0:S.drifting?vt(.35+Math.abs(Le(S.h,Math.atan2(S.vx,S.vz)))*1.2,0,1):ln?0:F*(V.S[S.i].patch?.3:1);$d(f,e,st,s,Nt==="race"&&S.scrape>0,U),cC(f&&ke<=0,n,r,o),ub()}var Rh=0;function cC(n,t,e,i){let s=99,r=null,o=Vt?[...Fr.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(S.vx,S.vz)})):An?An.all:V.roam?V.traffic.heard:de.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-S.x,c.z-S.z);h<s&&(s=h,r=c)}if(!r||!n){Wd(!1),Rh=0;return}let a=r.x-S.x,l=r.z-S.z;Wd(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,Rh&&t>0&&Math.abs(Rh-s)<6?(Rh-s)/t:0),Rh=s}var Ch=0;function ub(){let n=V.roam?.3:vt((S.i-V.start)/(V.finish-V.start),0,1),t=Nt==="podium"?.9:Nt==="paused"?Ch:Nt!=="race"?0:ke>0?.2:S.boost>0||S.charge>1?1:n>.8?.9:.4+n*.4;Ch+=(t-Ch)*(t>Ch?.05:.01),K_(V.roam?V.placeAt(S):V.biomeName,V.id,Ch,Nt==="paused")}function qe(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&I(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==gx&&dC(n==="garage"),n==="title"&&V&&hC()}function hC(){let n=dt.get(aa(V.id)),t=ss?.id===V.id,e=n&&de.find(r=>n.time<=r.finishTime)?.medal,i=Ce[V.biomeName];I("#trackName").textContent=`${i.emoji} ${V.id===mi()?"Today: ":""}${V.name}, ${i.label}${Xh(V)}`,I("#bestLine").textContent=n?`Your best on this track: ${Wn(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Beat these times to win a medal.",I("#titleMedals").replaceChildren(...de.map(r=>fx(r,n&&n.time<=r.finishTime,`${r.medal}
${Wn(r.finishTime)}`)));let s=ng();I("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",I("#challenge").hidden=!t,t&&(I("#challenge").textContent=`You've been challenged: beat ${Wn(ss.time)} on this track.${ss.ghost?" Their ghost will race you.":""}`),I("#daily").textContent=t?"Race the challenge":"Race today's track",I("#lessonOpen").hidden=t||Se("races")>0||!!dt.get("lesson"),I("#toToday").hidden=!t||V.id===mi()}function yo(){mx(),Ul(),Cr(),Nt="menu",Pe=null,he=be=Ue=null,gp.hide(),cx(),WM(!1),Vh.hide(),Ep(ss?.id||mi()),xo(V.start-3),we=0,sn.clear(),Id(de,V,0),$h(),Ci=0,qe("title")}var Jh=()=>{if(Nt==="race"){Cr(),Nt="paused";for(let n in Ve)Ve[n]=!1;I("#tagGo").hidden=!V.roam||Ge.on&&!!Vt,I("#tagGo").textContent=Ge.on?"New game of tag":"Play tag",I("#restart").hidden=Ge.on,I("#events").classList.toggle("off",Ge.on),qe("pause")}},Nl=()=>{Nt==="paused"&&(Nt="race",qe(null))};document.title=`${Ui.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Ui.gameName);var fb=()=>I("#paints").replaceChildren(...Object.entries(qn).map(([n,t])=>{let e=document.createElement("button"),i=wp(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===rr),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(Or(t),I("#paintNote").textContent=i?"":`Win the ${$g(n).name} to unlock ${n} paint.`,!!i){rr=n,dt.set("paint",n),Vt?.change({paint:n});for(let s of I("#paints").children)s.ariaPressed=String(s===e)}},e}));fb();var uC=()=>{let n=zM();I("#patterns").replaceChildren(...Object.entries(fo).map(([t,{need:e}])=>{let i=document.createElement("button"),s=n>=e;return i.type="button",i.className="carpick"+(s?"":" locked"),i.textContent=s?t:`\u{1F512} ${t}`,i.ariaPressed=String(t===Cl),i.onclick=()=>{if(Or(void 0,t),I("#patternNote").textContent=s?"":`${t} needs ${e} badges. You have ${n}. The record book lists them.`,!!s){Cl=t,dt.set("pattern",t),Vt?.change({pattern:Cl}),I("#seconds").hidden=t==="Plain";for(let r of I("#patterns").children)r.ariaPressed=String(r===i)}},i})),I("#seconds").hidden=Cl==="Plain",I("#seconds").replaceChildren(...Object.entries(qn).filter(([t])=>wp(t)).map(([t,e])=>{let i=document.createElement("button");return i.type="button",i.className="swatch",i.ariaLabel=`${t} pattern`,i.title=t,i.ariaPressed=String(t===Fh),i.style.background="#"+e.toString(16).padStart(6,"0"),i.onclick=()=>{Fh=t,dt.set("second",t),Or(),Vt?.change({second:Fh});for(let s of I("#seconds").children)s.ariaPressed=String(s===i)},i}))},sa=Xo[dt.get("rims")]&&jo()>=Xo[dt.get("rims")][1]?dt.get("rims"):"Chrome",Lp=n=>{(n!=="Chrome"||hi.userData.rimSkin)&&G0(hi,Xo[n][0])},fC=()=>I("#rims").replaceChildren(...Object.entries(Xo).map(([n,[t,e]])=>{let i=document.createElement("button"),s=jo()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===sa),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(Lp(n),I("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${jo()}. Daily goals and the Cup of the Week earn them.`,!!s){sa=n,dt.set("rims",n),Vt?.change({rims:sa});for(let r of I("#rims").children)r.ariaPressed=String(r===i)}},i}));Lp(sa);function db(){I("#cars").replaceChildren(...Object.entries(Ai).map(([n,t])=>{let e=document.createElement("button"),i=$0(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===Yn),e.onclick=()=>{if(!i){xx(n),PM(n),I("#carNote").textContent=zv(n);return}pC(n),db(),I("#cars [aria-pressed=true]").focus()},e})),PM(Yn)}function PM(n){let t=Ai[n];I("#carNote").textContent=t.about,I("#carStats").replaceChildren(...[[`Weight: ${cv(t.mass)}`,t.mass/270],["Speed",6+t.top],["Pull",(t.power-330)/13],["Grip",5+(t.grip-1)*40],["Quick to turn",10-(t.lazy-.75)*13],["Dirt, sand, ice",5+(t.loose-1)*11]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var gx=!1,Rl=0;function dC(n){gx=n,Rl=.6;for(let t of de)t.car.visible=!n&&!V?.roam&&!Vt&&!ie;n?(db(),fC(),uC(),I("#paintNote").textContent=I("#rimNote").textContent=I("#patternNote").textContent=""):(xx(Yn),Or(),Lp(sa))}function pb(n){if(!n){De.view?.enabled&&De.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=I(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return pb(!1);t>e?De.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):De.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function pC(n){xx(n),n!==Yn&&(Yn=n,dt.set("car",n),Vt?.change({car:n}))}var LM=Yn;function xx(n){if(n===LM)return;LM=n;let t=hi;hi=tr(qn[rr],!1,n),hi.position.copy(t.position),hi.rotation.copy(t.rotation),Or(),Lp(sa),bn.remove(t),bn.add(hi),ra&&Pp(hi,ra),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var hp=["Chase","Far","Bonnet"],ia=hp.includes(dt.get("view"))?dt.get("view"):"Chase",mb=()=>{I("#view").textContent=`Camera: ${ia}`};function gb(){ia=hp[(hp.indexOf(ia)+1)%hp.length],dt.set("view",ia),mb(),Nt==="race"&&fn(`${ia} camera`,.8)}I("#view").onclick=gb;mb();I("#daily").onclick=()=>xn(ss?.id||mi());var xb=()=>{I("#byDay").ariaPressed=String(!up),I("#byNight").ariaPressed=String(up)};for(let[n,t]of[["#byDay",!1],["#byNight",!0]])I(n).onclick=()=>{up=t,dt.set("night",t),xb()};I("#fickle").checked=fp;I("#fickle").onchange=n=>{fp=n.target.checked,dt.set("weather",fp)};xb();var yb=!1,mC=[I("#mapNote").textContent,'One car is "it" and has to touch another. After two minutes, whoever was it for the shortest time wins. Alone you play the three rivals, in a private room you play your friends.'];for(let[n,t]of[["#toExplore",!1],["#toTag",!0]])I(n).onclick=()=>{yb=t,I("#toExplore").ariaPressed=String(!t),I("#toTag").ariaPressed=String(t),I("#mapNote").textContent=mC[+t]};for(let[n,t]of[["#roam","roam"],["#isles","roam-isles"],["#frontier","roam-frontier"]])I(n).onclick=()=>yb?cb(t):xn(t);I("#tourOpen").onclick=()=>{Kh(),qe("tour")};I("#podDone").onclick=()=>{yo(),QM(),qe("cups")};I("#garageOpen").onclick=()=>qe("garage");I("#endlessOpen").onclick=()=>{let n=Se("marathonKm"),t=Se("knockRounds");qe("endless"),I("#endlessBest").textContent=[n&&`Your longest marathon is ${Qi(n,2)}.`,t&&`Your best knockout is ${t} ${t===1?"round":"rounds"}.`].filter(Boolean).join(" ")};I("#cupsOpen").onclick=()=>{QM(),qe("cups")};I("#cupLevel").append(...Object.keys(lh).map(n=>new Option(n,n)));I("#cupLevel").onchange=n=>dt.set("cupLevel",n.target.value);I("#recordsOpen").onclick=()=>{vb(),qe("records")};function vb(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};I("#starCount").textContent=`You have ${jo()} star${jo()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,I("#goalList").replaceChildren(...zd().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":a.far),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;I("#totals").replaceChildren(...[["Races",Se("races")],["First places",Se("wins")],["Distance",Qi(Se("km"),Se("km")<10?1:0)],["Time driving",e(Se("secs"))],["Top speed",Sr(Se("top"))],["Longest drift",`${Se("longDrift").toFixed(1)} s`],["Longest jump",`${Se("longAir").toFixed(1)} s`],["Near misses",Se("near")],["Rivals passed",Se("passed")],["Things knocked over",Se("smash")],["Strikes",Se("strike")],["Longest marathon",Qi(Se("marathonKm"))],["Best knockout",Se("knockRounds")],["Best drift run",Se("driftScore").toLocaleString("en")]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=dh();I("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,I("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won?"":a.far)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=dt.names().filter(a=>/^best5\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=qo(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];I("#bestNone").hidden=!!o.length,I("#bestRuns").replaceChildren(...o.map(a=>{let l=dt.get(aa(a)),c=ps(a),h=n("li",""),d=`${c.name}${Xh({mirror:c.mirror,biome:zo(c)})}`;h.append(n("span",`${Ce[c.place].emoji} ${d}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?Ko[W0(r[a])]+" ":""}${Wn(l.time)}`));let p=n("button","Race");if(p.ariaLabel=`Race ${d}`,p.onclick=()=>xn(a),h.append(p),l.path){let u=n("button","Watch");u.ariaLabel=`Watch ${d}`,u.onclick=()=>{Ep(a),xo(V.start),ax("watch",{path:l.path,time:l.time})},h.append(u)}return h}))}var Mp=!1,Ll="",Nr=!1,DM=()=>(Mp?"m":"")+Ll;I("#tourMirror").onclick=()=>{Mp=!Mp,Kh()};I("#tourDrift").onclick=()=>{Nr=!Nr,Kh()};I("#slideGo").onclick=I("#overTracks").onclick=()=>{Vt&&Zh(),Nr=!0,Kh(),qe("tour")};for(let[n,t]of[["#tourNight","n"],["#tourStorm","s"]])I(n).onclick=()=>{Ll=Ll===t?"":t,Kh()};function Kh(){Vt&&(Nr=!1),I("#tourDrift").hidden=!!Vt,I("#tourDrift").ariaPressed=String(Nr);let n=dl(),t=Nr?Object.fromEntries(Object.entries(n).map(([i,s])=>[i,Bv(uh(s))])):qo(),e=Object.fromEntries(Un.map((i,s)=>`tour-${s+1}${DM()}`).filter(i=>t[i]).map(i=>[i,t[i]]));I("#tourMirror").ariaPressed=String(Mp),I("#tourNight").ariaPressed=String(Ll==="n"),I("#tourStorm").ariaPressed=String(Ll==="s"),I("#tourCount").textContent=`Medals on ${Object.keys(e).length} of ${Un.length} tracks, ${Object.values(e).filter(i=>i===3).length} of them gold.${Nr?` Drive alone and slide for points: ${[...fl].reverse().map(([i,s])=>`${i.toLowerCase()} ${s.toLocaleString("en")}`).join(", ")}.`:""}`,I("#tourList").replaceChildren(...Un.map(([i,s],r)=>{let o=`tour-${r+1}${DM()}`,a=document.createElement("button"),l=dt.get(aa(o)),c=W0(e[o]),h=document.createElement("canvas"),d=document.createElement("span"),p=document.createElement("small");return h.width=h.height=96,h.ariaHidden="true",gC(h,o),d.textContent=`${zo({place:s,storm:Ll==="s"}).emoji} ${i}`,p.textContent=Nr?n[o]?`${c?Ko[c]+" ":""}${n[o].toLocaleString("en")}`:"No score yet":l?`${c?Ko[c]+" ":""}${Wn(l.time)}`:"Not raced yet",a.type="button",a.className="trackpick",a.append(h,d," ",p),a.ariaLabel=`${d.textContent} ${p.textContent}, ${Ce[s].label}${c?`, ${c.toLowerCase()} medal`:""}`,a.onclick=()=>{if(Nr)return tb(o);Ue=null,Vt?.go(o),xn(o)},a}))}function gC(n,t){let e=iv(t),i=n.getContext("2d"),s=e.map(y=>y.x),r=e.map(y=>y.z),o=n.width,a=9,[l,c,h,d]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],p=(o-a*2)/Math.max(c-l,d-h),u=y=>o/2-(y.x-(l+c)/2)*p,f=y=>o/2-(y.z-(h+d)/2)*p;i.lineJoin=i.lineCap="round";for(let[y,m]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=y,i.strokeStyle=m,i.beginPath(),i.moveTo(u(e[0]),f(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(u(e[x]),f(e[x]),(u(e[x])+u(e[x+1]))/2,(f(e[x])+f(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(u(e.at(-1))-5,f(e.at(-1))-5,10,10)}var Dp=nM({race:n=>{Vt?.go(n),xn(n)},best:n=>{let t=dt.get(aa(n));return t?Wn(t.time):""}});I("#buildOpen").onclick=()=>{Dp.refresh(),qe("build")};I("#rebuild").onclick=()=>{let{id:n}=V;yo(),Dp.edit(n),qe("build")};I("#mpOpen").onclick=()=>{let n=I("#mpTrack").value;Dp.offer(I("#mpTrack")),I("#mpTrack").value=n,I("#mpTrack").selectedIndex<0&&(I("#mpTrack").value=""),qe("mp"),nr(""),nr()};I("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));I("#ageGo").onclick=()=>{let n=+I("#ageMonth").value,t=+I("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){I("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);dt.set("mpAge",i>=13),I("#ageYear").value="",I("#ageMonth").value="",I("#mpNote").textContent="",nr(),I("#mp h2").focus()};I("#mpCreate").onclick=()=>ob(_v());var _b=()=>{let n=U0(I("#mpCode").value);n?ob(n):I("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};I("#mpJoin").onclick=_b;I("#mpCode").onkeydown=n=>{n.key==="Enter"&&_b()};I("#mpLeave").onclick=Zh;I("#mpFollow").onclick=()=>{let n=Vt&&[...Vt.peers.values()].find(t=>t.k);n&&xn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...O0.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(Vt){Vt.say(e),ys(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));I("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${Vt.code}`:Vt.code;try{await navigator.clipboard.writeText(t),I("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{I("#mpNote").textContent=t}};I("#mpTrack").append(new Option("Today's track",""),...Un.map(([n,t],e)=>new Option(`${Ce[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>I("#mpTrack").value.startsWith("made-")?I("#mpTrack").value:I("#mpTrack").value?I("#mpTrack").value+(I("#mpMirror").checked?"m":"")+I("#mpSky").value:mi()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"],["#mpFrontier",()=>"roam-frontier"]])I(n).onclick=()=>{let e=t();Vt?.go(e),xn(e)};addEventListener("pagehide",()=>{Cr(),Vt?.leave()});I("#toToday").onclick=()=>{ss=null,yo()};for(let n of document.querySelectorAll("[data-lesson]"))n.onclick=()=>xn("lesson");I("#taughtRace").onclick=()=>xn(mi());I("#random").onclick=()=>xn("practice-"+Math.random().toString(36).slice(2,8));var Np=()=>he?Rp():be?be.won?xn(wg(be).id):Cp():ie?ux():Pe?al(Pe)?ZR():xn(Dd(Pe)):(Vt?.go(V.id),xn(V.id));I("#again").onclick=Np;I("#marathonGo").onclick=()=>Rp();I("#knockGo").onclick=()=>Cp();I("#overAgain").onclick=Np;I("#overShare").onclick=n=>yx(n.currentTarget,fa);I("#turnGo").onclick=()=>ux();I("#partyGo").onclick=()=>nb(+I("#partySize").value,+I("#partyRaces").value);I("#restart").onclick=()=>ie?sb(null):he?Rp():be?Cp():xn(V.id);I("#resume").onclick=Nl;async function yx(n,t){if(xi&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{I("#resNote").textContent=t}}I("#watch").onclick=()=>{tn.paused=!1,ax("watch")};I("#events").onclick=()=>{xC(),qe("eventList")};I("#eventsBack").onclick=()=>qe("pause");function xC(){I("#eventRows").replaceChildren(...V.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{rx(n.x,n.z,n.h),Nl(),fn(n.name,1.6)},t.append(e,i,r),t}))}I("#photo").onclick=()=>{tn.shot="Free",tn.free.yaw=S.h+2.6,ax("photo")};I("#filmBack").onclick=lx;I("#filmPlay").onclick=()=>{tn.paused=!tn.paused,Yh()};I("#filmSpeed").onclick=()=>{tn.speed={1:.5,.5:.25,.25:1}[tn.speed],Yh()};I("#filmShot").onclick=()=>{tn.shot=Fd[(Fd.indexOf(tn.shot)+1)%Fd.length],Yh()};I("#filmAt").oninput=n=>{tn.seek(+n.target.value),sn.clear(),$h()};I("#filmSnap").onclick=async()=>{Mn.render();let n=[Ui.gameName,V.name+(V.mirror?" (mirrored)":""),ln==="watch"&&Wn(JM)].filter(Boolean).join(", ");I("#filmNote").textContent=await u_(zr.domElement,n,`boot-sprint-${V.id}.png`,xi)};{let n=new Map,t=I("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?cp(-r*.008,o*.006):n.size===2&&cp(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>cp(0,0,Math.exp(vt(i.deltaY,-120,120)*.002)),{passive:!0})}I("#share").onclick=n=>yx(n.currentTarget,fa);I("#shareGhost").onclick=n=>yx(n.currentTarget,yp);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?yo():qe(n.dataset.go));I("#mute").textContent=ki.muted?"Sound off":"Sound on";I("#mute").onclick=n=>{Gd({muted:!ki.muted}),n.currentTarget.textContent=ki.muted?"Sound off":"Sound on",n.currentTarget.blur()};var NM=document.querySelectorAll("input.vol");for(let n of NM)n.value=Math.round(ki.volume*100),n.oninput=()=>{Gd({volume:n.value/100});for(let t of NM)t.value=n.value},n.onchange=()=>fe(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(Qo.volume*100),n.oninput=()=>{bg(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,Vd,{capture:!0});I("#auto").checked=is;I("#matched").checked=dp;I("#miles").checked=av();I("#steerHelp").checked=Pl;I("#brakeDrift").checked=sr;I("#auto").onchange=n=>{vx(n.target.checked),dt.set("auto",is)};var Mb=()=>{I("#unit").textContent=T0()};I("#miles").onchange=n=>{lv(n.target.checked),Mb()};Mb();I("#matched").onchange=n=>{dp=n.target.checked,dt.set("matched",dp)};I("#steerHelp").onchange=n=>{Pl=n.target.checked,dt.set("help",Pl)};I("#brakeDrift").onchange=n=>{sr=n.target.checked,dt.set("brakeDrift",sr),kr.words(xi,is,sr)};function vx(n){is=n,I("#auto").checked=n,document.body.classList.toggle("auto",n),kr.words(xi,is,sr)}vx(is);I("#pauseBtn").onclick=n=>{n.currentTarget.blur(),Jh()};function Fp(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===Mn.match);for(let n of na)I("#gfx-"+n).checked=Mn.settings[n];I("#gfxAuto").hidden=!Mn.chosen,I("#gfxNote").textContent=Mn.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${Mn.settings.level[0].toUpperCase()+Mn.settings.level.slice(1)}. It steps down if the race runs slowly.`}var bb=()=>{Fp(),qe("gfx")},bp=()=>qe(Nt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=bb;I("#gfxBack").onclick=bp;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{Mn.pick(n.dataset.preset),Fp()};for(let n of na)I("#gfx-"+n).onchange=t=>{Mn.toggle(n,t.target.checked),Fp()};I("#gfxAuto").onclick=()=>{Mn.automatic(),Fp(),I("#gfxBack").focus()};var ca=null;function ha(n=""){I("#keyRows").replaceChildren(...Object.entries(ll).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=Vn(t).join(" or "),o.textContent=ca===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{ca=t,ha(`Press the new key for "${e}". Esc cancels.`),I(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),I("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=Vn(t.dataset.key).join(" or ");kr.words(xi,is,sr)}function yC(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=ca,e=ll[t][0];ca=null,n.code==="Escape"?ha("Nothing changed."):ha(p_(t,n.code)?`"${e}" is now ${Vn(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),I(`#keyRows [data-action=${t}]`).focus()}I("#keysOpen").onclick=()=>{ha(),qe("keys")};I("#keysReset").onclick=()=>{ca=null,m_(),ha("The keys are back to how they started.")};I("#keysBack").onclick=I("#savesBack").onclick=()=>{ca=null,bb()};ha();x_().then(()=>ha());var nx=!1;I("#savesOpen").onclick=()=>{nx=!1,I("#wipe").textContent="Delete everything saved",I("#saveNote").textContent="",I("#saveText").value="",qe("saves")};I("#saveCopy").onclick=async()=>{Cr();let n=await S_();I("#saveText").value=n;try{await navigator.clipboard.writeText(n),I("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{I("#saveText").select(),I("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};I("#saveLoad").onclick=async()=>{let n=await w_(I("#saveText").value);if(n<0)return void(I("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");I("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,og(),setTimeout(()=>location.reload(),1400)};I("#wipe").onclick=()=>{if(!nx){nx=!0,I("#wipe").textContent="Press again to delete it all",I("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}og(),dt.drop(()=>!0),location.reload()};var Sb=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(I("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?lx():e&&n.target!==I("#filmAt")?(n.preventDefault(),cp(...e)):n.code==="Space"&&ln==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),I("#filmPlay").click());return}if(ca)return void yC(n);if(n.code==="Escape")return I("#gfx").classList.contains("on")?bp():void(Nt==="paused"?Nl():Jh());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(Nt==="done")return Np();if(Nt==="menu"&&I("#title").classList.contains("on"))return xn(ss?.id||mi());if(I("#turns").classList.contains("on"))return ux()}if(Nt!=="race"&&Nt!=="done")return;let t=Ud(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!ie&&!(Pe&&Nt==="done"))return he?Rp():be?Cp():xn(V.id);if(Nt==="race"){if(t==="camera")return gb();if(t==="reset"&&ke<=0)return Tp();if(t==="nitro"){n.preventDefault(),n.repeat||Wh();return}Sb.includes(t)&&(Ve[t]=!0,n.preventDefault(),xi&&wb(!1),!n.repeat&&(t==="drift"||t==="brake"&&sr)&&(S.tap=.2))}}});addEventListener("keyup",n=>{let t=Ud(n.code);Sb.includes(t)&&(Ve[t]=!1)});addEventListener("blur",Jh);addEventListener("contextmenu",n=>{Nt==="race"&&n.preventDefault()});function wb(n){n===xi&&document.body.classList.contains("touch")===n||(xi=n,document.body.classList.toggle("touch",n),vx(dt.get("auto")??n))}xi&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&wb(!0)},{capture:!0});var vC=mM(Ve,n=>{if(I("#film").classList.contains("on")){(n==="ok"||n==="pause")&&lx();return}n==="pause"?I("#gfx").classList.contains("on")?bp():Nt==="paused"?Nl():Jh():n==="reset"&&Nt==="race"&&ke<=0?Tp():n==="nitro"&&Wh();let t=document.querySelector(".screen.on");if(!t)return;if(document.body.classList.add("pad"),["up","down","left","right"].includes(n))return Cg(t,n);let e=t.contains(document.activeElement)&&document.activeElement.matches("button, a, input")&&document.activeElement;n==="ok"&&(e?e.click():Nt==="done"?Np():t.id==="title"?xn(ss?.id||mi()):t.querySelector(".primary")?.click()),n==="back"&&!["title","results","podium","turns","over"].includes(t.id)&&(t.id==="pause"?Nl():t.id==="gfx"?bp():[...t.querySelectorAll("[data-go], #keysBack, #savesBack, #eventsBack, #tagRoam")].at(-1)?.click())});addEventListener("pointerdown",()=>document.body.classList.remove("pad"));document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),Ve[n.dataset.k]=e,e&&S&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&sr)&&(S.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var ua=I("#steer"),ix=ua.querySelectorAll("b"),Gh=null,Eb=n=>{let t=ua.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);Ve.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),ix[0].classList.toggle("on",Ve.axis>0),ix[1].classList.toggle("on",Ve.axis<0)},_C=n=>{if(n.pointerId===Gh){Gh=null,Ve.axis=0;for(let t of ix)t.classList.remove("on")}};ua.addEventListener("pointerdown",n=>{n.preventDefault(),Gh=n.pointerId,ua.setPointerCapture?.(Gh),Eb(n)});ua.addEventListener("pointermove",n=>{n.pointerId===Gh&&Eb(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])ua.addEventListener(n,_C);ua.addEventListener("contextmenu",n=>n.preventDefault());I("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),Wh()});I("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());I("#tNitro").onclick=n=>{n.detail===0&&Wh()};I("#tReset").onclick=()=>{Nt==="race"&&ke<=0&&Tp()};var op=0,ap=0;function MC(n){Nt==="race"&&(++op<=0||(ap+=Math.min(1,n),!(op<120&&ap<3)&&(op=Mn.report(op/ap)?-30:0,ap=0)))}var Dl=!!dt.get("fps"),Gg=0,Vg=performance.now();I("#fps").hidden=!Dl;I("#gfx-fps").checked=Dl;I("#gfx-fps").onchange=n=>{Dl=n.target.checked,dt.set("fps",Dl),I("#fps").hidden=!Dl};function bC(n){Gg++,!(n-Vg<500)&&(Dl&&(I("#fps").textContent=`${Math.round(Gg*1e3/(n-Vg))} fps`),Gg=0,Vg=n)}var Fl=1/120,FM=performance.now(),Bh=0,Sp=0,UM=0,Ir=null,Lr=de.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function SC(){Ir={P:S,x:S.x,y:S.y,z:S.z,h:S.h},de.forEach((n,t)=>Lr[t].from.copy(Lr[t].to)),qM(Fl),YM(Fl),de.forEach((n,t)=>{Lr[t].to.copy(n.car.position),Lr[t].from.distanceToSquared(Lr[t].to)>16&&Lr[t].from.copy(Lr[t].to)})}function wC(n,t){if(Nt!=="race"||Ir?.P!==S||Math.hypot(S.x-Ir.x,S.z-Ir.z)>4)return Sp=0,Hh(n,t);let e=Bh/Fl,{x:i,y:s,z:r,h:o}=S;Sp=Fl-Bh,S.x=Re(Ir.x,i,e),S.y=Re(Ir.y,s,e),S.z=Re(Ir.z,r,e),S.h=Ir.h+Le(Ir.h,o)*e,V.roam||de.forEach((a,l)=>a.car.position.lerpVectors(Lr[l].from,Lr[l].to,e)),Hh(n,t),Object.assign(S,{x:i,y:s,z:r,h:o})}function Tb(n){let t=(n-FM)/1e3,e=Math.min(.1,t);for(FM=n,Bh+=e,mp=vC(),MC(t),bC(n),hb(t,n);Bh>=Fl;)Nt==="race"&&SC(),Bh-=Fl;Nt==="done"&&!ln&&!Vt&&!Bn&&(qh-=e)<0&&KM("back"),ln==="photo"?(Hh(0,n),$d(!1,0)):ln?(XR(e),Hh(tn.paused?0:e*tn.speed,n)):Nt!=="paused"?wC(e,n):($d(!1,0),ub()),Yg>0&&(Yg-=e)<=0&&(I("#msg").textContent=""),Jg>0&&(Jg-=e)<=0&&(I("#toast").textContent=""),(Nt!=="paused"||ln||(UM-=e)<=0)&&(Mn.render(),UM=1/6),requestAnimationFrame(Tb)}H_();lg();yo();addEventListener("hashchange",()=>{(ig(location.hash)||location.hash.startsWith("#room="))&&location.reload()});var OM=location.hash.startsWith("#room=")&&U0(location.hash);OM&&(I("#mpCode").value=OM,qe("mp"),nr(Ui.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(Tb);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={get slides(){return Ue},startSlides:tb,times:ul,keys:Ve,step:n=>{qM(n),YM(n)},start:xn,rivals:de,nitro:Wh,get P(){return S},get track(){return V},get state(){return Nt},get clock(){return we},gfx:Mn,skip:()=>{ke=0},respawn:Tp,get share(){return fa},get ghostLink(){return yp},get guest(){return zi},get rec(){return Br},packGhost:B0,unpackGhost:z0,makeBand:Mg,get cup(){return Pe},add:$e,most:er,goals:zd,badges:dh,total:Se,stars:jo,reel:tn,get film(){return ln},get late(){return Sp},camera:De,renderer:zr,scene:bn,draw:Hh,moveFocus:Cg,tag:{get it(){return Ge.it},get on(){return Ge.on},get left(){return Ge.left},players:()=>lb(performance.now()),frame:n=>hb(n,performance.now())}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
