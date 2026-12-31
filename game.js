(()=>{var w1=0,Lm=1,E1=2;var Ho=1,T1=2,nl=3,oo=0,Pn=1,Be=2,vr=0,ao=1,Bn=2,Dm=3,Nm=4,A1=5;var Go=100,R1=101,C1=102,I1=103,P1=104,L1=200,D1=201,N1=202,F1=203,Fm=204,Om=205,O1=206,U1=207,k1=208,B1=209,z1=210,H1=211,G1=212,V1=213,W1=214,Xu=0,qu=1,Yu=2,Ha=3,Zu=4,Ju=5,Ku=6,ju=7,Af=0,$1=1,X1=2,js=0,kc=1,Bc=2,zc=3,Hc=4,Vo=5,Gc=6,Vc=7;var Um=300,_r=301,lo=302,Wc=303,$c=304,qs=1e3,$s=1001,Qu=1002,Cn=1003,Rf=1004;var km=1005;var mi=1006,q1=1007;var Wo=1008;var Zi=1009,Bm=1010,zm=1011,il=1012,Cf=1013,Rs=1014,Ui=1015,zn=1016,If=1017,Pf=1018,$o=1020,Hm=35902,Gm=35899,Vm=1021,Wm=1022,ns=1023,Ys=1026,Qs=1027,Lf=1028,Df=1029,co=1030,Nf=1031;var Ff=1033,Xc=33776,qc=33777,Yc=33778,Zc=33779,Of=35840,Uf=35841,kf=35842,Bf=35843,zf=36196,Hf=37492,Gf=37496,Vf=37488,Wf=37489,Jc=37490,$f=37491,Xf=37808,qf=37809,Yf=37810,Zf=37811,Jf=37812,Kf=37813,jf=37814,Qf=37815,td=37816,ed=37817,nd=37818,id=37819,sd=37820,rd=37821,od=36492,ad=36494,ld=36495,cd=36283,hd=36284,Kc=36285,ud=36286;var lc=2300,tf=2301,Wu=2302,vm=2303,_m=2400,Mm=2401,bm=2402;var Y1=3200;var jc=0,Z1=1,Mr="",Nn="srgb",Po="srgb-linear",cc="linear",tn="srgb";var $u=7680;var J1=519,K1=512,j1=513,Q1=514,$m=515,ty=516,ey=517,Xm=518,qm=519,Ym=35044;var Zm="300 es",fs=2e3,Ga=2001;function Wb(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var $b={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($b.Float16Array=Float16Array);function Xb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function hc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ny(){let n=hc("canvas");return n.style.display="block",n}var Nx={},Va=null;function uc(...n){let t="THREE."+n.shift();Va?Va("log",t,...n):console.log(t,...n)}function iy(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ce(...n){n=iy(n);let t="THREE."+n.shift();if(Va)Va("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function fe(...n){n=iy(n);let t="THREE."+n.shift();if(Va)Va("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ds(...n){let t=n.join(" ");t in Nx||(Nx[t]=!0,ce(...n))}function sy(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ry={[Xu]:Xu,[Yu]:Ku,[Zu]:Zu,[Ha]:Ju,[qu]:qu,[Ku]:Yu,[ju]:ju,[Ju]:Ha},Zs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fx=1234567,sc=Math.PI/180,Lo=180/Math.PI;function br(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Si[n&255]+Si[n>>8&255]+Si[n>>16&255]+Si[n>>24&255]+"-"+Si[t&255]+Si[t>>8&255]+"-"+Si[t>>16&15|64]+Si[t>>24&255]+"-"+Si[e&63|128]+Si[e>>8&255]+"-"+Si[e>>16&255]+Si[e>>24&255]+Si[i&255]+Si[i>>8&255]+Si[i>>16&255]+Si[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function Jm(n,t){return(n%t+t)%t}function qb(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Yb(n,t,e){return n!==t?(e-n)/(t-n):0}function rc(n,t,e){return(1-e)*n+e*t}function Zb(n,t,e,i){return rc(n,t,1-Math.exp(-e*i))}function Jb(n,t=1){return t-Math.abs(Jm(n,t*2)-t)}function Kb(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function jb(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Qb(n,t){return n+Math.floor(Math.random()*(t-n+1))}function tS(n,t){return n+Math.random()*(t-n)}function eS(n){return n*(.5-Math.random())}function nS(n){n!==void 0&&(Fx=n);let t=Fx+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function iS(n){return n*sc}function sS(n){return n*Lo}function rS(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function oS(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Qc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function aS(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),p=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),f=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*p,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*p,a*c);break;case"ZXZ":n.set(l*p,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*f,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*f,a*c);break;case"ZYZ":n.set(l*f,l*u,a*h,a*c);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Km(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=fd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function jm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=fd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ho={DEG2RAD:sc,RAD2DEG:Lo,generateUUID:br,clamp:Ce,euclideanModulo:Jm,mapLinear:qb,inverseLerp:Yb,lerp:rc,damp:Zb,pingpong:Jb,smoothstep:Kb,smootherstep:jb,randInt:Qb,randFloat:tS,randFloatSpread:eS,seededRandom:nS,degToRad:iS,radToDeg:sS,isPowerOfTwo:rS,ceilPowerOfTwo:oS,floorPowerOfTwo:Qc,setQuaternionFromProperEuler:aS,normalize:jm,denormalize:Km},Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$i=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],d=r[o+0],u=r[o+1],f=r[o+2],y=r[o+3];if(p!==y||l!==d||c!==u||h!==f){let m=l*d+c*u+h*f+p*y;m<0&&(d=-d,u=-u,f=-f,y=-y,m=-m);let x=1-a;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);x=Math.sin(x*v)/w,a=Math.sin(a*v)/w,l=l*x+d*a,c=c*x+u*a,h=h*x+f*a,p=p*x+y*a}else{l=l*x+d*a,c=c*x+u*a,h=h*x+f*a,p=p*x+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=v,c*=v,h*=v,p*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[o],d=r[o+1],u=r[o+2],f=r[o+3];return t[e]=a*f+h*p+l*u-c*d,t[e+1]=l*f+h*d+c*p-a*u,t[e+2]=c*f+h*u+a*d-l*p,t[e+3]=h*f-a*p-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),p=a(r/2),d=l(i/2),u=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=d*h*p+c*u*f,this._y=c*u*p-d*h*f,this._z=c*h*f+d*u*p,this._w=c*h*p-d*u*f;break;case"YXZ":this._x=d*h*p+c*u*f,this._y=c*u*p-d*h*f,this._z=c*h*f-d*u*p,this._w=c*h*p+d*u*f;break;case"ZXY":this._x=d*h*p-c*u*f,this._y=c*u*p+d*h*f,this._z=c*h*f+d*u*p,this._w=c*h*p-d*u*f;break;case"ZYX":this._x=d*h*p-c*u*f,this._y=c*u*p+d*h*f,this._z=c*h*f-d*u*p,this._w=c*h*p+d*u*f;break;case"YZX":this._x=d*h*p+c*u*f,this._y=c*u*p+d*h*f,this._z=c*h*f-d*u*p,this._w=c*h*p-d*u*f;break;case"XZY":this._x=d*h*p-c*u*f,this._y=c*u*p-d*h*f,this._z=c*h*f+d*u*p,this._w=c*h*p+d*u*f;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],d=i+a+p;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>p){let u=2*Math.sqrt(1+i-a-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>p){let u=2*Math.sqrt(1+a-i-p);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ox.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ox.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),p=2*(r*i-o*e);return this.x=e+l*c+o*p-a*h,this.y=i+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xp.copy(this).projectOnVector(t),this.sub(Xp)}reflect(t){return this.sub(Xp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xp=new Y,Ox=new $i,be=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],p=i[7],d=i[2],u=i[5],f=i[8],y=s[0],m=s[3],x=s[6],v=s[1],w=s[4],M=s[7],E=s[2],_=s[5],g=s[8];return r[0]=o*y+a*v+l*E,r[3]=o*m+a*w+l*_,r[6]=o*x+a*M+l*g,r[1]=c*y+h*v+p*E,r[4]=c*m+h*w+p*_,r[7]=c*x+h*M+p*g,r[2]=d*y+u*v+f*E,r[5]=d*m+u*w+f*_,r[8]=d*x+u*M+f*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,d=a*l-h*r,u=c*r-o*l,f=e*p+i*d+s*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return t[0]=p*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=u*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qp.makeScale(t,e)),this}rotate(t){return ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qp.makeRotation(-t)),this}translate(t,e){return ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qp.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qp=new be,Ux=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kx=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lS(){let n={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tn&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tn&&(s.r=za(s.r),s.g=za(s.g),s.b=za(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mr?cc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Po]:{primaries:t,whitePoint:i,transfer:cc,toXYZ:Ux,fromXYZ:kx,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:i,transfer:tn,toXYZ:Ux,fromXYZ:kx,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var Oe=lS();function mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function za(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ba,ef=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ba===void 0&&(ba=hc("canvas")),ba.width=t.width,ba.height=t.height;let s=ba.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ba}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mr(e[i]/255)*255):e[i]=mr(e[i]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cS=0,Wa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cS++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yp(s[o].image)):r.push(Yp(s[o]))}else r=Yp(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Yp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ef.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var hS=0,Zp=new Y,Fi=class n extends Zs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=$s,s=$s,r=mi,o=Wo,a=ns,l=Zi,c=n.DEFAULT_ANISOTROPY,h=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hS++}),this.uuid=br(),this.name="",this.source=new Wa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zp).x}get height(){return this.source.getSize(Zp).y}get depth(){return this.source.getSize(Zp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Um)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qs:t.x=t.x-Math.floor(t.x);break;case $s:t.x=t.x<0?0:1;break;case Qu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qs:t.y=t.y-Math.floor(t.y);break;case $s:t.y=t.y<0?0:1;break;case Qu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fi.DEFAULT_IMAGE=null;Fi.DEFAULT_MAPPING=Um;Fi.DEFAULT_ANISOTROPY=1;var mn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],d=l[1],u=l[5],f=l[9],y=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-y)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+y)<.1&&Math.abs(f+m)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(u+1)/2,E=(x+1)/2,_=(h+d)/4,g=(p+y)/4,S=(f+m)/4;return w>M&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=_/i,r=g/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=_/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=g/r,s=S/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-f)*(m-f)+(p-y)*(p-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(p-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nf=class extends Zs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new mn(0,0,t,e),this.scissorTest=!1,this.viewport=new mn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Fi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Wa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends nf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},fc=class extends Fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sf=class extends Fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var je=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,p,d,u,f,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,p,d,u,f,y,m)}set(t,e,i,s,r,o,a,l,c,h,p,d,u,f,y,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=p,x[14]=d,x[3]=u,x[7]=f,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Sa.setFromMatrixColumn(t,0).length(),r=1/Sa.setFromMatrixColumn(t,1).length(),o=1/Sa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*p,f=a*h,y=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=u+f*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=f+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*p,f=c*h,y=c*p;e[0]=d+y*a,e[4]=f*a-u,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=u*a-f,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*p,f=c*h,y=c*p;e[0]=d-y*a,e[4]=-o*p,e[8]=f+u*a,e[1]=u+f*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*p,f=a*h,y=a*p;e[0]=l*h,e[4]=f*c-u,e[8]=d*c+y,e[1]=l*p,e[5]=y*c+d,e[9]=u*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,f=a*l,y=a*c;e[0]=l*h,e[4]=y-d*p,e[8]=f*p+u,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*p+f,e[10]=d-y*p}else if(t.order==="XZY"){let d=o*l,u=o*c,f=a*l,y=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=d*p+y,e[5]=o*h,e[9]=u*p-f,e[2]=f*p-u,e[6]=a*h,e[10]=y*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uS,t,fS)}lookAt(t,e,i){let s=this.elements;return ji.subVectors(t,e),ji.lengthSq()===0&&(ji.z=1),ji.normalize(),qr.crossVectors(i,ji),qr.lengthSq()===0&&(Math.abs(i.z)===1?ji.x+=1e-4:ji.z+=1e-4,ji.normalize(),qr.crossVectors(i,ji)),qr.normalize(),cu.crossVectors(ji,qr),s[0]=qr.x,s[4]=cu.x,s[8]=ji.x,s[1]=qr.y,s[5]=cu.y,s[9]=ji.y,s[2]=qr.z,s[6]=cu.z,s[10]=ji.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],p=i[5],d=i[9],u=i[13],f=i[2],y=i[6],m=i[10],x=i[14],v=i[3],w=i[7],M=i[11],E=i[15],_=s[0],g=s[4],S=s[8],A=s[12],T=s[1],L=s[5],B=s[9],H=s[13],X=s[2],Z=s[6],rt=s[10],J=s[14],gt=s[3],N=s[7],k=s[11],nt=s[15];return r[0]=o*_+a*T+l*X+c*gt,r[4]=o*g+a*L+l*Z+c*N,r[8]=o*S+a*B+l*rt+c*k,r[12]=o*A+a*H+l*J+c*nt,r[1]=h*_+p*T+d*X+u*gt,r[5]=h*g+p*L+d*Z+u*N,r[9]=h*S+p*B+d*rt+u*k,r[13]=h*A+p*H+d*J+u*nt,r[2]=f*_+y*T+m*X+x*gt,r[6]=f*g+y*L+m*Z+x*N,r[10]=f*S+y*B+m*rt+x*k,r[14]=f*A+y*H+m*J+x*nt,r[3]=v*_+w*T+M*X+E*gt,r[7]=v*g+w*L+M*Z+E*N,r[11]=v*S+w*B+M*rt+E*k,r[15]=v*A+w*H+M*J+E*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],d=t[10],u=t[14],f=t[3],y=t[7],m=t[11],x=t[15],v=l*u-c*d,w=a*u-c*p,M=a*d-l*p,E=o*u-c*h,_=o*d-l*h,g=o*p-a*h;return e*(y*v-m*w+x*M)-i*(f*v-m*E+x*_)+s*(f*w-y*E+x*g)-r*(f*M-y*_+m*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],d=t[10],u=t[11],f=t[12],y=t[13],m=t[14],x=t[15],v=e*a-i*o,w=e*l-s*o,M=e*c-r*o,E=i*l-s*a,_=i*c-r*a,g=s*c-r*l,S=h*y-p*f,A=h*m-d*f,T=h*x-u*f,L=p*m-d*y,B=p*x-u*y,H=d*x-u*m,X=v*H-w*B+M*L+E*T-_*A+g*S;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/X;return t[0]=(a*H-l*B+c*L)*Z,t[1]=(s*B-i*H-r*L)*Z,t[2]=(y*g-m*_+x*E)*Z,t[3]=(d*_-p*g-u*E)*Z,t[4]=(l*T-o*H-c*A)*Z,t[5]=(e*H-s*T+r*A)*Z,t[6]=(m*M-f*g-x*w)*Z,t[7]=(h*g-d*M+u*w)*Z,t[8]=(o*B-a*T+c*S)*Z,t[9]=(i*T-e*B-r*S)*Z,t[10]=(f*_-y*M+x*v)*Z,t[11]=(p*M-h*_-u*v)*Z,t[12]=(a*A-o*L-l*S)*Z,t[13]=(e*L-i*A+s*S)*Z,t[14]=(y*w-f*E-m*v)*Z,t[15]=(h*E-p*w+d*v)*Z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,d=r*c,u=r*h,f=r*p,y=o*h,m=o*p,x=a*p,v=l*c,w=l*h,M=l*p,E=i.x,_=i.y,g=i.z;return s[0]=(1-(y+x))*E,s[1]=(u+M)*E,s[2]=(f-w)*E,s[3]=0,s[4]=(u-M)*_,s[5]=(1-(d+x))*_,s[6]=(m+v)*_,s[7]=0,s[8]=(f+w)*g,s[9]=(m-v)*g,s[10]=(1-(d+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Sa.set(s[0],s[1],s[2]).length(),a=Sa.set(s[4],s[5],s[6]).length(),l=Sa.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ss.copy(this);let c=1/o,h=1/a,p=1/l;return Ss.elements[0]*=c,Ss.elements[1]*=c,Ss.elements[2]*=c,Ss.elements[4]*=h,Ss.elements[5]*=h,Ss.elements[6]*=h,Ss.elements[8]*=p,Ss.elements[9]*=p,Ss.elements[10]*=p,e.setFromRotationMatrix(Ss),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=fs,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),f,y;if(l)f=r/(o-r),y=o*r/(o-r);else if(a===fs)f=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ga)f=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=fs,l=!1){let c=this.elements,h=2/(e-t),p=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),f,y;if(l)f=1/(o-r),y=o/(o-r);else if(a===fs)f=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ga)f=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Sa=new Y,Ss=new je,uS=new Y(0,0,0),fS=new Y(1,1,1),qr=new Y,cu=new Y,ji=new Y,Bx=new je,zx=new $i,ps=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bx,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zx.setFromEuler(this),this.setFromQuaternion(zx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ps.DEFAULT_ORDER="XYZ";var dc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dS=0,Hx=new Y,wa=new $i,hr=new je,hu=new Y,ql=new Y,pS=new Y,mS=new $i,Gx=new Y(1,0,0),Vx=new Y(0,1,0),Wx=new Y(0,0,1),$x={type:"added"},gS={type:"removed"},Ea={type:"childadded",child:null},Jp={type:"childremoved",child:null},Kp=!0,jp=!0,rn=class n extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dS++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Y,e=new ps,i=new $i,s=new Y(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new be}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Kp,this.matrixWorldAutoUpdate=jp,this.matrixWorldNeedsUpdate=!1,this.layers=new dc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wa.setFromAxisAngle(t,e),this.quaternion.multiply(wa),this}rotateOnWorldAxis(t,e){return wa.setFromAxisAngle(t,e),this.quaternion.premultiply(wa),this}rotateX(t){return this.rotateOnAxis(Gx,t)}rotateY(t){return this.rotateOnAxis(Vx,t)}rotateZ(t){return this.rotateOnAxis(Wx,t)}translateOnAxis(t,e){return Hx.copy(t).applyQuaternion(this.quaternion),this.position.add(Hx.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gx,t)}translateY(t){return this.translateOnAxis(Vx,t)}translateZ(t){return this.translateOnAxis(Wx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hu.copy(t):hu.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ql.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(ql,hu,this.up):hr.lookAt(hu,ql,this.up),this.quaternion.setFromRotationMatrix(hr),s&&(hr.extractRotation(s.matrixWorld),wa.setFromRotationMatrix(hr),this.quaternion.premultiply(wa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($x),Ea.child=t,this.dispatchEvent(Ea),Ea.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gS),Jp.child=t,this.dispatchEvent(Jp),Jp.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hr.multiply(t.parent.matrixWorld)),t.applyMatrix4(hr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($x),Ea.child=t,this.dispatchEvent(Ea),Ea.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ql,t,pS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ql,mS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),d=o(t.skeletons),u=o(t.animations),f=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),f.length>0&&(i.nodes=f)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ds('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kp}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ds('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kp=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ds('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ds('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jp=t}};rn.DEFAULT_UP=new Y(0,1,0);var Ve=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xS={type:"move"},$a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),x=this._getHandJoint(c,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),u=.02,f=.005;c.inputState.pinching&&d>u+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xS)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},oy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},To={h:0,s:0,l:0};function Qp(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var St=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Oe.workingColorSpace){if(t=Jm(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Qp(o,r,t+1/3),this.g=Qp(o,r,t),this.b=Qp(o,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let i=oy[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}copyLinearToSRGB(t){return this.r=za(t.r),this.g=za(t.g),this.b=za(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return Oe.workingToColorSpace(wi.copy(this),t),Math.round(Ce(wi.r*255,0,255))*65536+Math.round(Ce(wi.g*255,0,255))*256+Math.round(Ce(wi.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(wi.copy(this),e);let i=wi.r,s=wi.g,r=wi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(wi.copy(this),e),t.r=wi.r,t.g=wi.g,t.b=wi.b,t}getStyle(t=Nn){Oe.workingToColorSpace(wi.copy(this),t);let e=wi.r,i=wi.g,s=wi.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+e,ws.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ws),t.getHSL(To),ws.s===0&&(ws.h=To.h),To.s===0&&(To.h=ws.h);let i=rc(ws.h,To.h,e),s=rc(ws.s,To.s,e),r=rc(ws.l,To.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new St;St.NAMES=oy;var Do=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var No=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ps,this.environmentIntensity=1,this.environmentRotation=new ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Es=new Y,ur=new Y,tm=new Y,fr=new Y,Ta=new Y,Aa=new Y,Xx=new Y,em=new Y,nm=new Y,im=new Y,sm=new mn,rm=new mn,om=new mn,Xa=class n{constructor(t=new Y,e=new Y,i=new Y){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Es.subVectors(t,e),s.cross(Es);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Es.subVectors(s,e),ur.subVectors(i,e),tm.subVectors(t,e);let o=Es.dot(Es),a=Es.dot(ur),l=Es.dot(tm),c=ur.dot(ur),h=ur.dot(tm),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,u=(c*l-a*h)*d,f=(o*h-a*l)*d;return r.set(1-u-f,f,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,fr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fr.x),l.addScaledVector(o,fr.y),l.addScaledVector(a,fr.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return sm.setScalar(0),rm.setScalar(0),om.setScalar(0),sm.fromBufferAttribute(t,e),rm.fromBufferAttribute(t,i),om.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sm,r.x),o.addScaledVector(rm,r.y),o.addScaledVector(om,r.z),o}static isFrontFacing(t,e,i,s){return Es.subVectors(i,e),ur.subVectors(t,e),Es.cross(ur).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Es.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),Es.cross(ur).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ta.subVectors(s,i),Aa.subVectors(r,i),em.subVectors(t,i);let l=Ta.dot(em),c=Aa.dot(em);if(l<=0&&c<=0)return e.copy(i);nm.subVectors(t,s);let h=Ta.dot(nm),p=Aa.dot(nm);if(h>=0&&p<=h)return e.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Ta,o);im.subVectors(t,r);let u=Ta.dot(im),f=Aa.dot(im);if(f>=0&&u<=f)return e.copy(r);let y=u*c-l*f;if(y<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(i).addScaledVector(Aa,a);let m=h*f-u*p;if(m<=0&&p-h>=0&&u-f>=0)return Xx.subVectors(r,s),a=(p-h)/(p-h+(u-f)),e.copy(s).addScaledVector(Xx,a);let x=1/(m+y+d);return o=y*x,a=d*x,e.copy(i).addScaledVector(Ta,o).addScaledVector(Aa,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Js=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ts.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ts.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ts.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ts):Ts.fromBufferAttribute(r,o),Ts.applyMatrix4(t.matrixWorld),this.expandByPoint(Ts);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uu.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uu.copy(i.boundingBox)),uu.applyMatrix4(t.matrixWorld),this.union(uu)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ts),Ts.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Yl),fu.subVectors(this.max,Yl),Ra.subVectors(t.a,Yl),Ca.subVectors(t.b,Yl),Ia.subVectors(t.c,Yl),!am(yS,Ra,Ca,Ia,fu)))return!1;Yr.subVectors(Ca,Ra),Zr.subVectors(Ia,Ca),Ao.subVectors(Ra,Ia);let e=[0,-Yr.z,Yr.y,0,-Zr.z,Zr.y,0,-Ao.z,Ao.y,Yr.z,0,-Yr.x,Zr.z,0,-Zr.x,Ao.z,0,-Ao.x,-Yr.y,Yr.x,0,-Zr.y,Zr.x,0,-Ao.y,Ao.x,0];return am(e,Ra,Ca,Ia,fu)?(du.crossVectors(Yr,Zr),e=[du.x,du.y,du.z],am(e,Ra,Ca,Ia,fu)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ts).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ts).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(dr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},dr=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ts=new Y,uu=new Js,Ra=new Y,Ca=new Y,Ia=new Y,Yr=new Y,Zr=new Y,Ao=new Y,Yl=new Y,fu=new Y,du=new Y,Ro=new Y,yS=[1,0,0,0,1,0,0,0,1];function am(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ro.fromArray(n,r);let a=s.x*Math.abs(Ro.x)+s.y*Math.abs(Ro.y)+s.z*Math.abs(Ro.z),l=t.dot(Ro),c=e.dot(Ro),h=i.dot(Ro);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xn=new Y,pu=new Et,vS=0,un=class extends Zs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vS++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ym,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=t!==void 0?fd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pu.fromBufferAttribute(this,e),pu.applyMatrix3(t),this.setXY(e,pu.x,pu.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyMatrix3(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyMatrix4(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyNormalMatrix(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.transformDirection(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Km(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jm(t,this.array)}};var qa=class extends un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ya=class extends un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends un{constructor(t,e,i){super(new Float32Array(t),e,i)}},_S=new Js,Zl=new Y,lm=new Y,Ks=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):_S.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zl.subVectors(t,this.center);let e=Zl.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lm.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zl.copy(t.center).add(lm)),this.expandByPoint(Zl.copy(t.center).sub(lm))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},MS=0,us=new je,cm=new rn,Pa=new Y,Qi=new Js,Jl=new Js,Vs=new Y,mu=new Y,gu=new Y,_e=class n extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:MS++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wb(t)?Ya:qa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new be().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return us.makeRotationFromQuaternion(t),this.applyMatrix4(us),this}rotateX(t){return us.makeRotationX(t),this.applyMatrix4(us),this}rotateY(t){return us.makeRotationY(t),this.applyMatrix4(us),this}rotateZ(t){return us.makeRotationZ(t),this.applyMatrix4(us),this}translate(t,e,i){return us.makeTranslation(t,e,i),this.applyMatrix4(us),this}scale(t,e,i){return us.makeScale(t,e,i),this.applyMatrix4(us),this}lookAt(t){return cm.lookAt(t),cm.updateMatrix(),this.applyMatrix4(cm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pa).negate(),this.translate(Pa.x,Pa.y,Pa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Js);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Qi.setFromBufferAttribute(r),this.morphTargetsRelative?(mu.addVectors(this.boundingBox.min,Qi.min),gu.addVectors(this.boundingBox.max,Qi.max),this.boundingBox.expandByPoint(mu),this.boundingBox.expandByPoint(gu)):(this.boundingBox.expandByPoint(Qi.min),this.boundingBox.expandByPoint(Qi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let i=this.boundingSphere.center;if(Qi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Jl.setFromBufferAttribute(a),this.morphTargetsRelative?(mu.addVectors(Qi.min,Jl.min),gu.addVectors(Qi.max,Jl.max),Qi.expandByPoint(mu),Qi.expandByPoint(gu)):(Qi.expandByPoint(Jl.min),Qi.expandByPoint(Jl.max))}Qi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Vs.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Vs));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Vs.fromBufferAttribute(a,c),l&&(Pa.fromBufferAttribute(t,c),Vs.add(Pa)),s=Math.max(s,i.distanceToSquared(Vs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new Y,l[A]=new Y;let h=new Y,p=new Y,d=new Y,u=new Et,f=new Et,y=new Et,m=new Y,x=new Y;function v(A,T,L){c[A]=c[T]=c[L]=1,h.fromBufferAttribute(i,A),p.fromBufferAttribute(i,T),d.fromBufferAttribute(i,L),u.fromBufferAttribute(r,A),f.fromBufferAttribute(r,T),y.fromBufferAttribute(r,L),p.sub(h),d.sub(h),f.sub(u),y.sub(u);let B=1/(f.x*y.y-y.x*f.y);isFinite(B)&&(m.copy(p).multiplyScalar(y.y).addScaledVector(d,-f.y).multiplyScalar(B),x.copy(d).multiplyScalar(f.x).addScaledVector(p,-y.x).multiplyScalar(B),a[A].add(m),a[T].add(m),a[L].add(m),l[A].add(x),l[T].add(x),l[L].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,T=w.length;A<T;++A){let L=w[A],B=L.start,H=L.count;for(let X=B,Z=Math.min(t.count,B+H);X<Z;X+=3)v(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let M=new Y,E=new Y,_=new Y,g=new Y;function S(A){_.fromBufferAttribute(s,A),g.copy(_);let T=a[A];M.copy(T),M.sub(_.multiplyScalar(_.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),E.crossVectors(g,T);let B=E.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,B)}for(let A=0,T=i.count;A<T;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,h=new Y,p=new Y;if(t)for(let d=0,u=t.count;d<u;d+=3){let f=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Vs.fromBufferAttribute(t,e),Vs.normalize(),t.setXYZ(e,Vs.x,Vs.y,Vs.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,d=new c.constructor(l.length*h),u=0,f=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?u=l[y]*a.data.stride+a.offset:u=l[y]*h;for(let x=0;x<h;x++)d[f++]=c[u++]}return new un(d,h,p)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let d=c[h],u=t(d,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let u=c[p];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,u=p.length;d<u;d++)h.push(p[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ym,this.updateRanges=[],this.version=0,this.uuid=br()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=qx(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=qx(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function qx(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=br()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ni=new Y,Za=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?fd(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ni.fromBufferAttribute(this,e),Ni.applyMatrix4(t),this.setXYZ(e,Ni.x,Ni.y,Ni.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ni.fromBufferAttribute(this,e),Ni.applyNormalMatrix(t),this.setXYZ(e,Ni.x,Ni.y,Ni.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ni.fromBufferAttribute(this,e),Ni.transformDirection(t),this.setXYZ(e,Ni.x,Ni.y,Ni.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){uc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){uc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Km(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jm(t,this.data.array)}},hm=new Y,bS=new Y,SS=new be,As=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=hm.subVectors(i,e).cross(bS.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(hm),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||SS.getNormalMatrix(t),s=this.coplanarPoint(hm).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wS=0,ms=class extends Zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wS++}),this.uuid=br(),this.name="",this.type="Material",this.blending=ao,this.side=oo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fm,this.blendDst=Om,this.blendEquation=Go,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=J1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$u,this.stencilZFail=$u,this.stencilZPass=$u,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new As().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Et().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Oi=class extends ms{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},La,Kl=new Y,Da=new Y,Na=new Y,Fa=new Et,jl=new Et,ay=new je,xu=new Y,Ql=new Y,yu=new Y,Yx=new Et,um=new Et,Zx=new Et,Xi=class extends rn{constructor(t=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",La===void 0){La=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new pc(e,5);La.setIndex([0,1,2,0,2,3]),La.setAttribute("position",new Za(i,3,0,!1)),La.setAttribute("uv",new Za(i,2,3,!1))}this.geometry=La,this.material=t,this.center=new Et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Da.setFromMatrixScale(this.matrixWorld),ay.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Na.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Da.multiplyScalar(-Na.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;vu(xu.set(-.5,-.5,0),Na,o,Da,s,r),vu(Ql.set(.5,-.5,0),Na,o,Da,s,r),vu(yu.set(.5,.5,0),Na,o,Da,s,r),Yx.set(0,0),um.set(1,0),Zx.set(1,1);let a=t.ray.intersectTriangle(xu,Ql,yu,!1,Kl);if(a===null&&(vu(Ql.set(-.5,.5,0),Na,o,Da,s,r),um.set(0,1),a=t.ray.intersectTriangle(xu,yu,Ql,!1,Kl),a===null))return;let l=t.ray.origin.distanceTo(Kl);l<t.near||l>t.far||e.push({distance:l,point:Kl.clone(),uv:Xa.getInterpolation(Kl,xu,Ql,yu,Yx,um,Zx,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function vu(n,t,e,i,s,r){Fa.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(jl.x=r*Fa.x-s*Fa.y,jl.y=s*Fa.x+r*Fa.y):jl.copy(Fa),n.copy(t),n.x+=jl.x,n.y+=jl.y,n.applyMatrix4(ay)}var pr=new Y,fm=new Y,_u=new Y,Mu=new Y,Ja=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pr.copy(this.origin).addScaledVector(this.direction,e),pr.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){fm.copy(t).add(e).multiplyScalar(.5),_u.copy(e).sub(t).normalize(),Mu.copy(this.origin).sub(fm);let r=t.distanceTo(e)*.5,o=-this.direction.dot(_u),a=Mu.dot(this.direction),l=-Mu.dot(_u),c=Mu.lengthSq(),h=Math.abs(1-o*o),p,d,u,f;if(h>0)if(p=o*l-a,d=o*a-l,f=r*h,p>=0)if(d>=-f)if(d<=f){let y=1/h;p*=y,d*=y,u=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=r,p=Math.max(0,-(o*d+a)),u=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(o*d+a)),u=-p*p+d*(d+2*l)+c;else d<=-f?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+d*(d+2*l)+c):d<=f?(p=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+d*(d+2*l)+c);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),u=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(fm).addScaledVector(_u,d),u}intersectSphere(t,e){if(t.radius<0)return null;pr.subVectors(t.center,this.origin);let i=pr.dot(this.direction),s=pr.dot(pr)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,pr)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-o.x,d=t.y-o.y,u=t.z-o.z,f=e.x-o.x,y=e.y-o.y,m=e.z-o.z,x=i.x-o.x,v=i.y-o.y,w=i.z-o.z,M=Math.abs(l),E=Math.abs(c),_=Math.abs(h),g,S,A,T,L,B,H,X,Z,rt,J,gt;if(M>=E&&M>=_?(A=l,B=p,Z=f,gt=x,l>=0?(g=c,S=h,T=d,L=u,H=y,X=m,rt=v,J=w):(g=h,S=c,T=u,L=d,H=m,X=y,rt=w,J=v)):E>=_?(A=c,B=d,Z=y,gt=v,c>=0?(g=h,S=l,T=u,L=p,H=m,X=f,rt=w,J=x):(g=l,S=h,T=p,L=u,H=f,X=m,rt=x,J=w)):(A=h,B=u,Z=m,gt=w,h>=0?(g=l,S=c,T=p,L=d,H=f,X=y,rt=x,J=v):(g=c,S=l,T=d,L=p,H=y,X=f,rt=v,J=x)),A===0)return null;let N=g/A,k=S/A,nt=1/A,R=T-N*B,j=L-k*B,q=H-N*Z,Q=X-k*Z,vt=rt-N*gt,ut=J-k*gt,pt=vt*Q-ut*q,Mt=R*ut-j*vt,Rt=q*j-Q*R;if(s){if(pt<0||Mt<0||Rt<0)return null}else if((pt<0||Mt<0||Rt<0)&&(pt>0||Mt>0||Rt>0))return null;let Tt=pt+Mt+Rt;if(Tt===0)return null;let Wt=nt*(pt*B+Mt*Z+Rt*gt);return(Tt>0?Wt<0:Wt>0)?null:this.at(Wt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class extends ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ps,this.combine=Af,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jx=new je,Co=new Ja,bu=new Ks,Kx=new Y,Su=new Y,wu=new Y,Eu=new Y,jx=new Y,Qx=new Y,t1=new Y,Tu=new Et,Au=new Et,Ru=new Et,dm=new mn,Cu=new mn,e1=new Y,Iu=new Y,Zt=class extends rn{constructor(t=new _e,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Cu.setScalar(0);for(let c=0,h=o.length;c<h;c++){let p=l[c];p!==0&&(dm.fromBufferAttribute(o[c],e),a?Cu.addScaledVector(dm,p):Cu.addScaledVector(dm.sub(i),p))}i.add(Cu)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bu.copy(i.boundingSphere),bu.applyMatrix4(r),Co.copy(t.ray).recast(t.near),!(bu.containsPoint(Co.origin)===!1&&(Co.intersectSphere(bu,Kx)===null||Co.origin.distanceToSquared(Kx)>(t.far-t.near)**2))&&(Jx.copy(r).invert(),Co.copy(t.ray).applyMatrix4(Jx),!(i.boundingBox!==null&&Co.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Co)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,y=d.length;f<y;f++){let m=d[f],x=o[m.materialIndex],v=Math.max(m.start,u.start),w=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=v,E=w;M<E;M+=3){let _=a.getX(M),g=a.getX(M+1),S=a.getX(M+2);s=Pu(this,x,t,i,c,h,p,_,g,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let m=f,x=y;m<x;m+=3){let v=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);s=Pu(this,o,t,i,c,h,p,v,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,y=d.length;f<y;f++){let m=d[f],x=o[m.materialIndex],v=Math.max(m.start,u.start),w=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=v,E=w;M<E;M+=3){let _=M,g=M+1,S=M+2;s=Pu(this,x,t,i,c,h,p,_,g,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let m=f,x=y;m<x;m+=3){let v=m,w=m+1,M=m+2;s=Pu(this,o,t,i,c,h,p,v,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ES(n,t,e,i,s,r,o,a){let l;if(t.side===Pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===oo,a),l===null)return null;Iu.copy(a),Iu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Iu);return c<e.near||c>e.far?null:{distance:c,point:Iu.clone(),object:n}}function Pu(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Su),n.getVertexAttribute("position",l,wu),n.getVertexAttribute("position",c,Eu);let h=ES(n,t,e,i,Su,wu,Eu,e1);if(h){let p=new Y;Xa.getBarycoord(e1,Su,wu,Eu,p),s&&(n.getVertexAttribute("uv",a,Tu),n.getVertexAttribute("uv",l,Au),n.getVertexAttribute("uv",c,Ru),h.uv=new Et().addScaledVector(Tu,p.x).addScaledVector(Au,p.y).addScaledVector(Ru,p.z)),r&&(n.getVertexAttribute("uv1",a,Tu),n.getVertexAttribute("uv1",l,Au),n.getVertexAttribute("uv1",c,Ru),h.uv1=new Et().addScaledVector(Tu,p.x).addScaledVector(Au,p.y).addScaledVector(Ru,p.z)),o&&(n.getVertexAttribute("normal",a,jx),n.getVertexAttribute("normal",l,Qx),n.getVertexAttribute("normal",c,t1),h.normal=new Y().addScaledVector(jx,p.x).addScaledVector(Qx,p.y).addScaledVector(t1,p.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new Y,materialIndex:0};Xa.getNormal(Su,wu,Eu,d.normal),h.face=d,h.barycoord=p}return h}var Fo=class extends Fi{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Cn,h=Cn,p,d){super(null,o,a,l,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends un{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Oa=new je,n1=new je,Lu=[],i1=new Js,TS=new je,tc=new Zt,ec=new Ks,Ti=class extends Zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,TS)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Js),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Oa),i1.copy(t.boundingBox).applyMatrix4(Oa),this.boundingBox.union(i1)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Oa),ec.copy(t.boundingSphere).applyMatrix4(Oa),this.boundingSphere.union(ec)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(tc.geometry=this.geometry,tc.material=this.material,tc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ec.copy(this.boundingSphere),ec.applyMatrix4(i),t.ray.intersectsSphere(ec)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Oa),n1.multiplyMatrices(i,Oa),tc.matrixWorld=n1,tc.raycast(t,Lu);for(let o=0,a=Lu.length;o<a;o++){let l=Lu[o];l.instanceId=r,l.object=this,e.push(l)}Lu.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fo(new Float32Array(s*this.count),s,this.count,Lf,Ui));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Io=new Ks,AS=new Et(.5,.5),Du=new Y,jr=class{constructor(t=new As,e=new As,i=new As,s=new As,r=new As,o=new As){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=fs,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],d=r[6],u=r[7],f=r[8],y=r[9],m=r[10],x=r[11],v=r[12],w=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,u-h,x-f,E-v).normalize(),s[1].setComponents(c+o,u+h,x+f,E+v).normalize(),s[2].setComponents(c+a,u+p,x+y,E+w).normalize(),s[3].setComponents(c-a,u-p,x-y,E-w).normalize(),i)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,u-d,x-m,E-M).normalize();else if(s[4].setComponents(c-l,u-d,x-m,E-M).normalize(),e===fs)s[5].setComponents(c+l,u+d,x+m,E+M).normalize();else if(e===Ga)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Io.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Io.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Io)}intersectsSprite(t){Io.center.set(0,0,0);let e=AS.distanceTo(t.center);return Io.radius=.7071067811865476+e,Io.applyMatrix4(t.matrixWorld),this.intersectsSphere(Io)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Du.x=s.normal.x>0?t.max.x:t.min.x,Du.y=s.normal.y>0?t.max.y:t.min.y,Du.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Du)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},s1=new je,rf=class n{constructor(){this.coordinateSystem=fs,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];s1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new jr),i[s].setFromProjectionMatrix(s1,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new jr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Qr=class extends ms{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},of=new Y,af=new Y,r1=new je,nc=new Ja,Nu=new Ks,pm=new Y,o1=new Y,lf=class extends rn{constructor(t=new _e,e=new Qr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)of.fromBufferAttribute(e,s-1),af.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=of.distanceTo(af);t.setAttribute("lineDistance",new $t(i,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nu.copy(i.boundingSphere),Nu.applyMatrix4(s),Nu.radius+=r,t.ray.intersectsSphere(Nu)===!1)return;r1.copy(s).invert(),nc.copy(t.ray).applyMatrix4(r1);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let y=u,m=f-1;y<m;y+=c){let x=h.getX(y),v=h.getX(y+1),w=Fu(this,t,nc,l,x,v,y);w&&e.push(w)}if(this.isLineLoop){let y=h.getX(f-1),m=h.getX(u),x=Fu(this,t,nc,l,y,m,f-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let y=u,m=f-1;y<m;y+=c){let x=Fu(this,t,nc,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=Fu(this,t,nc,l,f-1,u,f-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fu(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(of.fromBufferAttribute(a,s),af.fromBufferAttribute(a,r),e.distanceSqToSegment(of,af,pm,o1)>i)return;pm.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(pm);if(!(c<t.near||c>t.far))return{distance:c,point:o1.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var a1=new Y,l1=new Y,Oo=class extends lf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)a1.fromBufferAttribute(e,s),l1.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+a1.distanceTo(l1);t.setAttribute("lineDistance",new $t(i,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var gr=class extends ms{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},c1=new je,Sm=new Ja,Ou=new Ks,Uu=new Y,to=class extends rn{constructor(t=new _e,e=new gr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ou.copy(i.boundingSphere),Ou.applyMatrix4(s),Ou.radius+=r,t.ray.intersectsSphere(Ou)===!1)return;c1.copy(s).invert(),Sm.copy(t.ray).applyMatrix4(c1);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,p=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let f=d,y=u;f<y;f++){let m=c.getX(f);Uu.fromBufferAttribute(p,m),h1(Uu,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(p.count,o.start+o.count);for(let f=d,y=u;f<y;f++)Uu.fromBufferAttribute(p,f),h1(Uu,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function h1(n,t,e,i,s,r,o){let a=Sm.distanceSqToPoint(n);if(a<e){let l=new Y;Sm.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var mc=class extends Fi{constructor(t=[],e=_r,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gs=class extends Fi{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xr=class extends Fi{constructor(t,e,i=Rs,s,r,o,a=Cn,l=Cn,c,h=Ys,p=1){if(h!==Ys&&h!==Qs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},gc=class extends xr{constructor(t,e=Rs,i=_r,s,r,o=Cn,a=Cn,l,c=Ys){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xc=class extends Fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},On=class n extends _e{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],d=0,u=0;f("z","y","x",-1,-1,i,e,t,o,r,0),f("z","y","x",1,-1,i,e,-t,o,r,1),f("x","z","y",1,1,t,i,e,s,o,2),f("x","z","y",1,-1,t,i,-e,s,o,3),f("x","y","z",1,-1,t,e,i,s,r,4),f("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(p,2));function f(y,m,x,v,w,M,E,_,g,S,A){let T=M/g,L=E/S,B=M/2,H=E/2,X=_/2,Z=g+1,rt=S+1,J=0,gt=0,N=new Y;for(let k=0;k<rt;k++){let nt=k*L-H;for(let R=0;R<Z;R++){let j=R*T-B;N[y]=j*v,N[m]=nt*w,N[x]=X,c.push(N.x,N.y,N.z),N[y]=0,N[m]=0,N[x]=_>0?1:-1,h.push(N.x,N.y,N.z),p.push(R/g),p.push(1-k/S),J+=1}}for(let k=0;k<S;k++)for(let nt=0;nt<g;nt++){let R=d+nt+Z*k,j=d+nt+Z*(k+1),q=d+(nt+1)+Z*(k+1),Q=d+(nt+1)+Z*k;l.push(R,j,Q),l.push(j,q,Q),gt+=6}a.addGroup(u,gt,A),u+=gt,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var eo=class n extends _e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new Y,h=new Et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=e;p++,d+=3){let u=i+p/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gi=class n extends _e{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],u=[],f=0,y=[],m=i/2,x=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(u,2));function v(){let M=new Y,E=new Y,_=0,g=(e-t)/i;for(let S=0;S<=r;S++){let A=[],T=S/r,L=T*(e-t)+t;for(let B=0;B<=s;B++){let H=B/s,X=H*l+a,Z=Math.sin(X),rt=Math.cos(X);E.x=L*Z,E.y=-T*i+m,E.z=L*rt,p.push(E.x,E.y,E.z),M.set(Z,g,rt).normalize(),d.push(M.x,M.y,M.z),u.push(H,1-T),A.push(f++)}y.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){let T=y[A][S],L=y[A+1][S],B=y[A+1][S+1],H=y[A][S+1];(t>0||A!==0)&&(h.push(T,L,H),_+=3),(e>0||A!==r-1)&&(h.push(L,B,H),_+=3)}c.addGroup(x,_,0),x+=_}function w(M){let E=f,_=new Et,g=new Y,S=0,A=M===!0?t:e,T=M===!0?1:-1;for(let B=1;B<=s;B++)p.push(0,m*T,0),d.push(0,T,0),u.push(.5,.5),f++;let L=f;for(let B=0;B<=s;B++){let X=B/s*l+a,Z=Math.cos(X),rt=Math.sin(X);g.x=A*rt,g.y=m*T,g.z=A*Z,p.push(g.x,g.y,g.z),d.push(0,T,0),_.x=Z*.5+.5,_.y=rt*.5*T+.5,u.push(_.x,_.y),f++}for(let B=0;B<s;B++){let H=E+B,X=L+B;M===!0?h.push(X,X+1,H):h.push(X+1,X,H),S+=3}c.addGroup(x,S,M===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},no=class n extends gi{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yc=class n extends _e{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new Y,M=new Y,E=new Y;for(let _=0;_<e.length;_+=3)u(e[_+0],w),u(e[_+1],M),u(e[_+2],E),l(w,M,E,v)}function l(v,w,M,E){let _=E+1,g=[];for(let S=0;S<=_;S++){g[S]=[];let A=v.clone().lerp(M,S/_),T=w.clone().lerp(M,S/_),L=_-S;for(let B=0;B<=L;B++)B===0&&S===_?g[S][B]=A:g[S][B]=A.clone().lerp(T,B/L)}for(let S=0;S<_;S++)for(let A=0;A<2*(_-S)-1;A++){let T=Math.floor(A/2);A%2===0?(d(g[S][T+1]),d(g[S+1][T]),d(g[S][T])):(d(g[S][T+1]),d(g[S+1][T+1]),d(g[S+1][T]))}}function c(v){let w=new Y;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(v),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let v=new Y;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let M=m(v)/2/Math.PI+.5,E=x(v)/Math.PI+.5;o.push(M,1-E)}f(),p()}function p(){for(let v=0;v<o.length;v+=6){let w=o[v+0],M=o[v+2],E=o[v+4],_=Math.max(w,M,E),g=Math.min(w,M,E);_>.9&&g<.1&&(w<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function u(v,w){let M=v*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function f(){let v=new Y,w=new Y,M=new Y,E=new Y,_=new Et,g=new Et,S=new Et;for(let A=0,T=0;A<r.length;A+=9,T+=6){v.set(r[A+0],r[A+1],r[A+2]),w.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),_.set(o[T+0],o[T+1]),g.set(o[T+2],o[T+3]),S.set(o[T+4],o[T+5]),E.copy(v).add(w).add(M).divideScalar(3);let L=m(E);y(_,T+0,v,L),y(g,T+2,w,L),y(S,T+4,M,L)}}function y(v,w,M,E){E<0&&v.x===1&&(o[w]=v.x-1),M.x===0&&M.z===0&&(o[w]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},hi=class n extends yc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ts=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new Y,s=[],r=[],o=[],a=new Y,l=new je;for(let u=0;u<=t;u++){let f=u/t;s[u]=this.getTangentAt(f,new Y)}r[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Ce(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,f))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ce(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],u*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ka=class extends ts{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*p+this.aX,c=d*p+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},cf=class extends Ka{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qm(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,p){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+p)+(l-a)/p;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var u1=new Y,f1=new Y,mm=new Qm,gm=new Qm,xm=new Qm,ja=class extends ts{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new Y){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(f1.subVectors(s[0],s[1]).add(s[0]),c=f1);let p=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(u1.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=u1),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(p),u),y=Math.pow(p.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);y<1e-4&&(y=1),f<1e-4&&(f=y),m<1e-4&&(m=y),mm.initNonuniformCatmullRom(c.x,p.x,d.x,h.x,f,y,m),gm.initNonuniformCatmullRom(c.y,p.y,d.y,h.y,f,y,m),xm.initNonuniformCatmullRom(c.z,p.z,d.z,h.z,f,y,m)}else this.curveType==="catmullrom"&&(mm.initCatmullRom(c.x,p.x,d.x,h.x,this.tension),gm.initCatmullRom(c.y,p.y,d.y,h.y,this.tension),xm.initCatmullRom(c.z,p.z,d.z,h.z,this.tension));return i.set(mm.calc(l),gm.calc(l),xm.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function d1(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function RS(n,t){let e=1-n;return e*e*t}function CS(n,t){return 2*(1-n)*n*t}function IS(n,t){return n*n*t}function oc(n,t,e,i){return RS(n,t)+CS(n,e)+IS(n,i)}function PS(n,t){let e=1-n;return e*e*e*t}function LS(n,t){let e=1-n;return 3*e*e*n*t}function DS(n,t){return 3*(1-n)*n*n*t}function NS(n,t){return n*n*n*t}function ac(n,t,e,i,s){return PS(n,t)+LS(n,e)+DS(n,i)+NS(n,s)}var vc=class extends ts{constructor(t=new Et,e=new Et,i=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ac(t,s.x,r.x,o.x,a.x),ac(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hf=class extends ts{constructor(t=new Y,e=new Y,i=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Y){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ac(t,s.x,r.x,o.x,a.x),ac(t,s.y,r.y,o.y,a.y),ac(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_c=class extends ts{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uf=class extends ts{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mc=class extends ts{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(oc(t,s.x,r.x,o.x),oc(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ff=class extends ts{constructor(t=new Y,e=new Y,i=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Y){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(oc(t,s.x,r.x,o.x),oc(t,s.y,r.y,o.y),oc(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bc=class extends ts{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return i.set(d1(a,l.x,c.x,h.x,p.x),d1(a,l.y,c.y,h.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},wm=Object.freeze({__proto__:null,ArcCurve:cf,CatmullRomCurve3:ja,CubicBezierCurve:vc,CubicBezierCurve3:hf,EllipseCurve:Ka,LineCurve:_c,LineCurve3:uf,QuadraticBezierCurve:Mc,QuadraticBezierCurve3:ff,SplineCurve:bc}),df=class extends ts{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wm[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new wm[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Sc=class extends df{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new _c(this.currentPoint.clone(),new Et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Mc(this.currentPoint.clone(),new Et(t,e),new Et(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new vc(this.currentPoint.clone(),new Et(t,e),new Et(i,s),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new bc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Ka(t,e,i,s,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qi=class extends Sc{constructor(t){super(t),this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Sc().fromJSON(s))}return this}};function FS(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ly(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=zS(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,p=l;for(let d=e;d<s;d+=e){let u=n[d],f=n[d+1];u<a&&(a=u),f<l&&(l=f),u>h&&(h=u),f>p&&(p=f)}c=Math.max(h-a,p-l),c=c!==0?32767/c:0}return wc(r,o,e,a,l,c,0),o}function ly(n,t,e,i,s){let r;if(s===KS(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=p1(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=p1(o/i|0,n[o],n[o+1],r);return r&&Qa(r,r.next)&&(Tc(r),r=r.next),r}function Uo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Qa(e,e.next)||Rn(e.prev,e,e.next)===0)){if(Tc(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function wc(n,t,e,i,s,r,o){if(!n)return;!o&&r&&$S(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?US(n,i,s,r):OS(n)){t.push(l.i,n.i,c.i),Tc(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=kS(Uo(n),t),wc(n,t,e,i,s,r,2)):o===2&&BS(n,t,e,i,s,r):wc(Uo(n),t,e,i,s,r,1);break}}}function OS(n){let t=n.prev,e=n,i=n.next;if(Rn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),p=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),f=i.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=p&&f.y<=u&&ic(s,a,r,l,o,c,f.x,f.y)&&Rn(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function US(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Rn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,p=r.y,d=o.y,u=Math.min(a,l,c),f=Math.min(h,p,d),y=Math.max(a,l,c),m=Math.max(h,p,d),x=Em(u,f,t,e,i),v=Em(y,m,t,e,i),w=n.prevZ,M=n.nextZ;for(;w&&w.z>=x&&M&&M.z<=v;){if(w.x>=u&&w.x<=y&&w.y>=f&&w.y<=m&&w!==s&&w!==o&&ic(a,h,l,p,c,d,w.x,w.y)&&Rn(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=u&&M.x<=y&&M.y>=f&&M.y<=m&&M!==s&&M!==o&&ic(a,h,l,p,c,d,M.x,M.y)&&Rn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=x;){if(w.x>=u&&w.x<=y&&w.y>=f&&w.y<=m&&w!==s&&w!==o&&ic(a,h,l,p,c,d,w.x,w.y)&&Rn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=v;){if(M.x>=u&&M.x<=y&&M.y>=f&&M.y<=m&&M!==s&&M!==o&&ic(a,h,l,p,c,d,M.x,M.y)&&Rn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function kS(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Qa(i,s)&&hy(i,e,e.next,s)&&Ec(i,s)&&Ec(s,i)&&(t.push(i.i,e.i,s.i),Tc(e),Tc(e.next),e=n=s),e=e.next}while(e!==n);return Uo(e)}function BS(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&YS(o,a)){let l=uy(o,a);o=Uo(o,o.next),l=Uo(l,l.next),wc(o,t,e,i,s,r,0),wc(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function zS(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=ly(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(qS(c))}s.sort(HS);for(let r=0;r<s.length;r++)e=GS(s[r],e);return e}function HS(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function GS(n,t){let e=VS(n,t);if(!e)return t;let i=uy(e,n);return Uo(i,i.next),Uo(e,e.next)}function VS(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Qa(n,e))return e;do{if(Qa(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=i&&p>r&&(r=p,o=e.x<e.next.x?e:e.next,p===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&cy(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let p=Math.abs(s-e.y)/(i-e.x);Ec(e,n)&&(p<h||p===h&&(e.x>o.x||e.x===o.x&&WS(o,e)))&&(o=e,h=p)}e=e.next}while(e!==a);return o}function WS(n,t){return Rn(n.prev,n,t.prev)<0&&Rn(t.next,n,n.next)<0}function $S(n,t,e,i){let s=n;do s.z===0&&(s.z=Em(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,XS(s)}function XS(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Em(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function qS(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function cy(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ic(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&cy(n,t,e,i,s,r,o,a)}function YS(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ZS(n,t)&&(Ec(n,t)&&Ec(t,n)&&JS(n,t)&&(Rn(n.prev,n,t.prev)||Rn(n,t.prev,t))||Qa(n,t)&&Rn(n.prev,n,n.next)>0&&Rn(t.prev,t,t.next)>0)}function Rn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Qa(n,t){return n.x===t.x&&n.y===t.y}function hy(n,t,e,i){let s=Bu(Rn(n,t,e)),r=Bu(Rn(n,t,i)),o=Bu(Rn(e,i,n)),a=Bu(Rn(e,i,t));return!!(s!==r&&o!==a||s===0&&ku(n,e,t)||r===0&&ku(n,i,t)||o===0&&ku(e,n,i)||a===0&&ku(e,t,i))}function ku(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Bu(n){return n>0?1:n<0?-1:0}function ZS(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&hy(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ec(n,t){return Rn(n.prev,n,n.next)<0?Rn(n,t,n.next)>=0&&Rn(n,n.prev,t)>=0:Rn(n,t,n.prev)<0||Rn(n,n.next,t)<0}function JS(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function uy(n,t){let e=Tm(n.i,n.x,n.y),i=Tm(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function p1(n,t,e,i){let s=Tm(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Tc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Tm(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function KS(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Am=class{static triangulate(t,e,i=2){return FS(t,e,i)}},Xs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];m1(t),g1(i,t);let o=t.length;e.forEach(m1);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,g1(i,e[l]);let a=Am.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function m1(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function g1(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var yr=class n extends _e{constructor(t=new qi([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:jS,w,M=!1,E,_,g,S;if(x){w=x.getSpacedPoints(h),M=!0,d=!1;let bt=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,bt),_=new Y,g=new Y,S=new Y}d||(m=0,u=0,f=0,y=0);let A=a.extractPoints(c),T=A.shape,L=A.holes;!Xs.isClockWise(T)&&(T=T.reverse());for(let bt=0,Ct=L.length;bt<Ct;bt++){let It=L[bt];Xs.isClockWise(It)&&(L[bt]=It.reverse())}function H(bt){let It=10000000000000001e-36,Bt=bt[0];for(let Dt=1;Dt<=bt.length;Dt++){let ae=Dt%bt.length,qt=bt[ae],ie=qt.x-Bt.x,Ae=qt.y-Bt.y,Re=ie*ie+Ae*Ae,tt=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Bt.x),Math.abs(Bt.y)),$e=It*tt*tt;if(Re<=$e){bt.splice(ae,1),Dt--;continue}Bt=qt}}H(T),L.forEach(H);let X=L.length,Z=T;for(let bt=0;bt<X;bt++){let Ct=L[bt];T=T.concat(Ct)}function rt(bt,Ct,It){return Ct||fe("ExtrudeGeometry: vec does not exist"),bt.clone().addScaledVector(Ct,It)}let J=T.length;function gt(bt,Ct,It){let Bt,Dt,ae,qt=bt.x-Ct.x,ie=bt.y-Ct.y,Ae=It.x-bt.x,Re=It.y-bt.y,tt=qt*qt+ie*ie,$e=qt*Re-ie*Ae;if(Math.abs($e)>Number.EPSILON){let Me=Math.sqrt(tt),ke=Math.sqrt(Ae*Ae+Re*Re),Ot=Ct.x-ie/Me,on=Ct.y+qt/Me,Qt=It.x-Re/ke,le=It.y+Ae/ke,G=((Qt-Ot)*Re-(le-on)*Ae)/(qt*Re-ie*Ae);Bt=Ot+qt*G-bt.x,Dt=on+ie*G-bt.y;let I=Bt*Bt+Dt*Dt;if(I<=2)return new Et(Bt,Dt);ae=Math.sqrt(I/2)}else{let Me=!1;qt>Number.EPSILON?Ae>Number.EPSILON&&(Me=!0):qt<-Number.EPSILON?Ae<-Number.EPSILON&&(Me=!0):Math.sign(ie)===Math.sign(Re)&&(Me=!0),Me?(Bt=-ie,Dt=qt,ae=Math.sqrt(tt)):(Bt=qt,Dt=ie,ae=Math.sqrt(tt/2))}return new Et(Bt/ae,Dt/ae)}let N=[];for(let bt=0,Ct=Z.length,It=Ct-1,Bt=bt+1;bt<Ct;bt++,It++,Bt++)It===Ct&&(It=0),Bt===Ct&&(Bt=0),N[bt]=gt(Z[bt],Z[It],Z[Bt]);let k=[],nt,R=N.concat();for(let bt=0,Ct=X;bt<Ct;bt++){let It=L[bt];nt=[];for(let Bt=0,Dt=It.length,ae=Dt-1,qt=Bt+1;Bt<Dt;Bt++,ae++,qt++)ae===Dt&&(ae=0),qt===Dt&&(qt=0),nt[Bt]=gt(It[Bt],It[ae],It[qt]);k.push(nt),R=R.concat(nt)}let j;if(m===0)j=Xs.triangulateShape(Z,L);else{let bt=[],Ct=[];for(let It=0;It<m;It++){let Bt=It/m,Dt=u*Math.cos(Bt*Math.PI/2),ae=f*Math.sin(Bt*Math.PI/2)+y;for(let qt=0,ie=Z.length;qt<ie;qt++){let Ae=rt(Z[qt],N[qt],ae);Mt(Ae.x,Ae.y,-Dt),Bt===0&&bt.push(Ae)}for(let qt=0,ie=X;qt<ie;qt++){let Ae=L[qt];nt=k[qt];let Re=[];for(let tt=0,$e=Ae.length;tt<$e;tt++){let Me=rt(Ae[tt],nt[tt],ae);Mt(Me.x,Me.y,-Dt),Bt===0&&Re.push(Me)}Bt===0&&Ct.push(Re)}}j=Xs.triangulateShape(bt,Ct)}let q=j.length,Q=f+y;for(let bt=0;bt<J;bt++){let Ct=d?rt(T[bt],R[bt],Q):T[bt];M?(g.copy(E.normals[0]).multiplyScalar(Ct.x),_.copy(E.binormals[0]).multiplyScalar(Ct.y),S.copy(w[0]).add(g).add(_),Mt(S.x,S.y,S.z)):Mt(Ct.x,Ct.y,0)}for(let bt=1;bt<=h;bt++)for(let Ct=0;Ct<J;Ct++){let It=d?rt(T[Ct],R[Ct],Q):T[Ct];M?(g.copy(E.normals[bt]).multiplyScalar(It.x),_.copy(E.binormals[bt]).multiplyScalar(It.y),S.copy(w[bt]).add(g).add(_),Mt(S.x,S.y,S.z)):Mt(It.x,It.y,p/h*bt)}for(let bt=m-1;bt>=0;bt--){let Ct=bt/m,It=u*Math.cos(Ct*Math.PI/2),Bt=f*Math.sin(Ct*Math.PI/2)+y;for(let Dt=0,ae=Z.length;Dt<ae;Dt++){let qt=rt(Z[Dt],N[Dt],Bt);Mt(qt.x,qt.y,p+It)}for(let Dt=0,ae=L.length;Dt<ae;Dt++){let qt=L[Dt];nt=k[Dt];for(let ie=0,Ae=qt.length;ie<Ae;ie++){let Re=rt(qt[ie],nt[ie],Bt);M?Mt(Re.x,Re.y+w[h-1].y,w[h-1].x+It):Mt(Re.x,Re.y,p+It)}}}vt(),ut();function vt(){let bt=s.length/3;if(d){let Ct=0,It=J*Ct;for(let Bt=0;Bt<q;Bt++){let Dt=j[Bt];Rt(Dt[2]+It,Dt[1]+It,Dt[0]+It)}Ct=h+m*2,It=J*Ct;for(let Bt=0;Bt<q;Bt++){let Dt=j[Bt];Rt(Dt[0]+It,Dt[1]+It,Dt[2]+It)}}else{for(let Ct=0;Ct<q;Ct++){let It=j[Ct];Rt(It[2],It[1],It[0])}for(let Ct=0;Ct<q;Ct++){let It=j[Ct];Rt(It[0]+J*h,It[1]+J*h,It[2]+J*h)}}i.addGroup(bt,s.length/3-bt,0)}function ut(){let bt=s.length/3,Ct=0;pt(Z,Ct),Ct+=Z.length;for(let It=0,Bt=L.length;It<Bt;It++){let Dt=L[It];pt(Dt,Ct),Ct+=Dt.length}i.addGroup(bt,s.length/3-bt,1)}function pt(bt,Ct){let It=bt.length;for(;--It>=0;){let Bt=It,Dt=It-1;Dt<0&&(Dt=bt.length-1);for(let ae=0,qt=h+m*2;ae<qt;ae++){let ie=J*ae,Ae=J*(ae+1),Re=Ct+Bt+ie,tt=Ct+Dt+ie,$e=Ct+Dt+Ae,Me=Ct+Bt+Ae;Tt(Re,tt,$e,Me)}}}function Mt(bt,Ct,It){l.push(bt),l.push(Ct),l.push(It)}function Rt(bt,Ct,It){Wt(bt),Wt(Ct),Wt(It);let Bt=s.length/3,Dt=v.generateTopUV(i,s,Bt-3,Bt-2,Bt-1);ne(Dt[0]),ne(Dt[1]),ne(Dt[2])}function Tt(bt,Ct,It,Bt){Wt(bt),Wt(Ct),Wt(Bt),Wt(Ct),Wt(It),Wt(Bt);let Dt=s.length/3,ae=v.generateSideWallUV(i,s,Dt-6,Dt-3,Dt-2,Dt-1);ne(ae[0]),ne(ae[1]),ne(ae[3]),ne(ae[1]),ne(ae[2]),ne(ae[3])}function Wt(bt){s.push(l[bt*3+0]),s.push(l[bt*3+1]),s.push(l[bt*3+2])}function ne(bt){r.push(bt.x),r.push(bt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return QS(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wm[s.type]().fromJSON(s)),new n(i,t.options)}},jS={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Et(r,o),new Et(a,l),new Et(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],p=t[i*3+2],d=t[s*3],u=t[s*3+1],f=t[s*3+2],y=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-p),new Et(d,1-f),new Et(y,1-x)]:[new Et(a,1-l),new Et(h,1-p),new Et(u,1-f),new Et(m,1-x)]}};function QS(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xs=class n extends yc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ac=class n extends _e{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ce(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,p=new Y,d=new Et,u=new Y,f=new Y,y=new Y,m=0,x=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,u.x=x*1,u.y=-m,u.z=x*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,u.x=x*1,u.y=-m,u.z=x*0,f.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(f)}for(let v=0;v<=e;v++){let w=i+v*h*s,M=Math.sin(w),E=Math.cos(w);for(let _=0;_<=t.length-1;_++){p.x=t[_].x*M,p.y=t[_].y,p.z=t[_].x*E,o.push(p.x,p.y,p.z),d.x=v/e,d.y=_/(t.length-1),a.push(d.x,d.y);let g=l[3*_+0]*M,S=l[3*_+1],A=l[3*_+0]*E;c.push(g,S,A)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let M=w+v*t.length,E=M,_=M+t.length,g=M+t.length+1,S=M+1;r.push(E,_,S),r.push(g,S,_)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ni=class n extends _e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,p=t/a,d=e/l,u=[],f=[],y=[],m=[];for(let x=0;x<h;x++){let v=x*d-o;for(let w=0;w<c;w++){let M=w*p-r;f.push(M,-v,0),y.push(0,0,1),m.push(w/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let w=v+c*x,M=v+c*(x+1),E=v+1+c*(x+1),_=v+1+c*x;u.push(w,M,_),u.push(M,E,_)}this.setIndex(u),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Rc=class n extends _e{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],p=t,d=(e-t)/s,u=new Y,f=new Et;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let x=r+m/i*o;u.x=p*Math.cos(x),u.y=p*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),f.x=(u.x/e+1)/2,f.y=(u.y/e+1)/2,h.push(f.x,f.y)}p+=d}for(let y=0;y<s;y++){let m=y*(i+1);for(let x=0;x<i;x++){let v=x+m,w=v,M=v+i+1,E=v+i+2,_=v+1;a.push(w,M,_),a.push(M,E,_)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ko=class n extends _e{constructor(t=new qi([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(o,2));function c(h){let p=s.length/3,d=h.extractPoints(e),u=d.shape,f=d.holes;Xs.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,x=f.length;m<x;m++){let v=f[m];Xs.isClockWise(v)===!0&&(f[m]=v.reverse())}let y=Xs.triangulateShape(u,f);for(let m=0,x=f.length;m<x;m++){let v=f[m];u=u.concat(v)}for(let m=0,x=u.length;m<x;m++){let v=u[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,x=y.length;m<x;m++){let v=y[m],w=v[0]+p,M=v[1]+p,E=v[2]+p;i.push(w,M,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return tw(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function tw(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Un=class n extends _e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new Y,d=new Y,u=[],f=[],y=[],m=[];for(let x=0;x<=i;x++){let v=[],w=x/i,M=o+w*a,E=t*Math.cos(M),_=Math.sqrt(t*t-E*E),g=0;x===0&&o===0?g=.5/e:x===i&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let A=S/e,T=s+A*r;p.x=-_*Math.cos(T),p.y=E,p.z=_*Math.sin(T),f.push(p.x,p.y,p.z),d.copy(p).normalize(),y.push(d.x,d.y,d.z),m.push(A+g,1-w),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<e;v++){let w=h[x][v+1],M=h[x][v],E=h[x+1][v],_=h[x+1][v+1];(x!==0||o>0)&&u.push(w,M,_),(x!==i-1||l<Math.PI)&&u.push(M,E,_)}this.setIndex(u),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ii=class n extends _e{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],p=[],d=new Y,u=new Y,f=new Y;for(let y=0;y<=i;y++){let m=o+y/i*a;for(let x=0;x<=s;x++){let v=x/s*r;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),f.subVectors(u,d).normalize(),h.push(f.x,f.y,f.z),p.push(x/s),p.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let x=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,w=(s+1)*(y-1)+m,M=(s+1)*y+m;l.push(x,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Xo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(x1(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(x1(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ai(n){let t={};for(let e=0;e<n.length;e++){let i=Xo(n[e]);for(let s in i)t[s]=i[s]}return t}function x1(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ew(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function t0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var Sr={clone:Xo,merge:Ai},nw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nw,this.fragmentShader=iw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xo(t.uniforms),this.uniformsGroups=ew(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new St().setHex(s.value);break;case"v2":this.uniforms[i].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[i].value=new mn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new be().fromArray(s.value);break;case"m4":this.uniforms[i].value=new je().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},tl=class extends kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yi=class extends ms{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ps,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Cc=class extends Yi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var xi=class extends ms{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ps,this.combine=Af,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pf=class extends ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Y1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mf=class extends ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ua(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function zu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var io=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gf=class extends io{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_m,endingEnd:_m}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mm:r=t,a=2*e-i;break;case bm:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mm:o=t,l=2*i-e;break;case bm:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(i-e)/(s-e),y=f*f,m=y*f,x=-d*m+2*d*y-d*f,v=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*f+1,w=(-1-u)*m+(1.5+u)*y+.5*f,M=u*m-u*y;for(let E=0;E!==a;++E)r[E]=x*o[h+E]+v*o[c+E]+w*o[l+E]+M*o[p+E];return r}},xf=class extends io{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),p=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[l+d]*h;return r}},yf=class extends io{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vf=class extends io{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let f=(i-e)/(s-e),y=1-f;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*f;return r}let d=a*2,u=t-1;for(let f=0;f!==a;++f){let y=o[c+f],m=o[l+f],x=u*d+f*2,v=p[x],w=p[x+1],M=t*d+f*2,E=h[M],_=h[M+1],g=rw(i,e,v,E,s);r[f]=fy(g,y,w,_,m)}return r}};function fy(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function sw(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function rw(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=fy(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=sw(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var es=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ua(e,this.TimeBufferType),this.values=Ua(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ua(t.times,Array),values:Ua(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),zu(t.settings)&&(i.settings={inTangents:Ua(t.settings.inTangents,Array),outTangents:Ua(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vf(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lc:e=this.InterpolantFactoryMethodDiscrete;break;case tf:e=this.InterpolantFactoryMethodLinear;break;case Wu:e=this.InterpolantFactoryMethodSmooth;break;case vm:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ce("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lc;case this.InterpolantFactoryMethodLinear:return tf;case this.InterpolantFactoryMethodSmooth:return Wu;case this.InterpolantFactoryMethodBezier:return vm}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;zu(this.settings)&&(y1(this.settings.inTangents,t),y1(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;zu(this.settings)&&(v1(this.settings.inTangents,t),v1(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){fe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Xb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wu,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*i,d=p-i,u=p+i;for(let f=0;f!==i;++f){let y=e[p+f];if(y!==e[d+f]||y!==e[u+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[p+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,zu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function y1(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function v1(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}es.prototype.ValueTypeName="";es.prototype.TimeBufferType=Float32Array;es.prototype.ValueBufferType=Float32Array;es.prototype.DefaultInterpolation=tf;var so=class extends es{constructor(t,e,i){super(t,e,i)}};so.prototype.ValueTypeName="bool";so.prototype.ValueBufferType=Array;so.prototype.DefaultInterpolation=lc;so.prototype.InterpolantFactoryMethodLinear=void 0;so.prototype.InterpolantFactoryMethodSmooth=void 0;var _f=class extends es{constructor(t,e,i,s){super(t,e,i,s)}};_f.prototype.ValueTypeName="color";var Mf=class extends es{constructor(t,e,i,s){super(t,e,i,s)}};Mf.prototype.ValueTypeName="number";var bf=class extends io{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)$i.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ic=class extends es{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new bf(this.times,this.values,this.getValueSize(),t)}};Ic.prototype.ValueTypeName="quaternion";Ic.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends es{constructor(t,e,i){super(t,e,i)}};ro.prototype.ValueTypeName="string";ro.prototype.ValueBufferType=Array;ro.prototype.DefaultInterpolation=lc;ro.prototype.InterpolantFactoryMethodLinear=void 0;ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Sf=class extends es{constructor(t,e,i,s){super(t,e,i,s)}};Sf.prototype.ValueTypeName="vector";var wf=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let u=c[p],f=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dy=new wf,Ef=class{constructor(t){this.manager=t!==void 0?t:dy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ef.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bo=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Pc=class extends Bo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ym=new je,_1=new Y,M1=new Y,Lc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Zi,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new mn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;_1.setFromMatrixPosition(t.matrixWorld),e.position.copy(_1),M1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(M1),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ym.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ym,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ga||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(ym)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Hu=new Y,Gu=new $i,Ws=new Y,Dc=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=fs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hu,Gu,Ws),Ws.x===1&&Ws.y===1&&Ws.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hu,Gu,Ws.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Hu,Gu,Ws),Ws.x===1&&Ws.y===1&&Ws.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hu,Gu,Ws.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Jr=new Y,b1=new Et,S1=new Et,Ei=class extends Dc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jr.x,Jr.y).multiplyScalar(-t/Jr.z),Jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Jr.x,Jr.y).multiplyScalar(-t/Jr.z)}getViewSize(t,e){return this.getViewBounds(t,b1,S1),e.subVectors(S1,b1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Rm=class extends Lc{constructor(){super(new Ei(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Lo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Nc=class extends Bo{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Rm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var zo=class extends Dc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cm=class extends Lc{constructor(){super(new zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fc=class extends Bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Cm}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Oc=class extends Bo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ka=-90,Ba=1,el=class extends rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ei(ka,Ba,t,e);s.layers=this.layers,this.add(s);let r=new Ei(ka,Ba,t,e);r.layers=this.layers,this.add(r);let o=new Ei(ka,Ba,t,e);o.layers=this.layers,this.add(o);let a=new Ei(ka,Ba,t,e);a.layers=this.layers,this.add(a);let l=new Ei(ka,Ba,t,e);l.layers=this.layers,this.add(l);let c=new Ei(ka,Ba,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===fs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,d,u),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Tf=class extends Ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Uc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=ow.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ow(){this._document.hidden===!1&&this.reset()}var e0="\\[\\]\\.:\\/",aw=new RegExp("["+e0+"]","g"),n0="[^"+e0+"]",lw="[^"+e0.replace("\\.","")+"]",cw=/((?:WC+[\/:])*)/.source.replace("WC",n0),hw=/(WCOD+)?/.source.replace("WCOD",lw),uw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",n0),fw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",n0),dw=new RegExp("^"+cw+hw+uw+fw+"$"),pw=["material","materials","bones","map"],Vu=["__proto__","constructor","prototype"],Im=class{constructor(t,e,i){let s=i||Mn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Mn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(aw,"")}static parseTrackName(t){let e=dw.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);pw.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vu.includes(i)||Vu.includes(e.objectIndex)||Vu.includes(s)||Vu.includes(r)){fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mn.Composite=Im;Mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mn.prototype.GetterByBindingType=[Mn.prototype._getValue_direct,Mn.prototype._getValue_array,Mn.prototype._getValue_arrayElement,Mn.prototype._getValue_toArray];Mn.prototype.SetterByBindingTypeAndVersioning=[[Mn.prototype._setValue_direct,Mn.prototype._setValue_direct_setNeedsUpdate,Mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_array,Mn.prototype._setValue_array_setNeedsUpdate,Mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_arrayElement,Mn.prototype._setValue_arrayElement_setNeedsUpdate,Mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_fromArray,Mn.prototype._setValue_fromArray_setNeedsUpdate,Mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VC=new Float32Array(1);var Pm=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function i0(n,t,e,i){let s=mw(i);switch(e){case Vm:return n*t;case Lf:return n*t/s.components*s.byteLength;case Df:return n*t/s.components*s.byteLength;case co:return n*t*2/s.components*s.byteLength;case Nf:return n*t*2/s.components*s.byteLength;case Wm:return n*t*3/s.components*s.byteLength;case ns:return n*t*4/s.components*s.byteLength;case Ff:return n*t*4/s.components*s.byteLength;case Xc:case qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yc:case Zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uf:case Bf:return Math.max(n,16)*Math.max(t,8)/4;case Of:case kf:return Math.max(n,8)*Math.max(t,8)/2;case zf:case Hf:case Vf:case Wf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gf:case Jc:case $f:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qf:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Yf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zf:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qf:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case td:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ed:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nd:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case id:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sd:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rd:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case od:case ad:case ld:return Math.ceil(n/4)*Math.ceil(t/4)*16;case cd:case hd:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Kc:case ud:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mw(n){switch(n){case Zi:case Bm:return{byteLength:1,components:1};case il:case zm:case zn:return{byteLength:2,components:1};case If:case Pf:return{byteLength:2,components:4};case Rs:case Cf:case Ui:return{byteLength:4,components:1};case Hm:case Gm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fy(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _w(n){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,d=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,p),l.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let p=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,p);else{d.sort(s);let u=0;for(let f=1;f<d.length;f++){let y=d[u],m=d[f];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++u,d[u]=m)}d.length=u+1;for(let f=0,y=d.length;f<y;f++){let m=d[f];n.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Mw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bw=`#ifdef USE_ALPHAHASH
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
#endif`,Sw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ww=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ew=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Aw=`#ifdef USE_AOMAP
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
#endif`,Rw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cw=`#ifdef USE_BATCHING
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
#endif`,Iw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nw=`#ifdef USE_IRIDESCENCE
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
#endif`,Fw=`#ifdef USE_BUMPMAP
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
#endif`,Ow=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ww=`#define PI 3.141592653589793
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
} // validated`,$w=`vec3 transformedNormal = objectNormal;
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
#endif`,Xw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jw=`#ifdef USE_ENVMAP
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
#endif`,Qw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tE=`#ifdef USE_ENVMAP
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
#endif`,eE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nE=`#ifdef USE_ENVMAP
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
#endif`,iE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,aE=`#ifdef USE_GRADIENTMAP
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
}`,lE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fE=`#ifdef USE_ANISOTROPY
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
#endif`,dE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xE=`PhysicalMaterial material;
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
#endif`,yE=`uniform sampler2D dfgLUT;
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
}`,vE=`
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
#endif`,_E=`#if defined( RE_IndirectDiffuse )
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
#endif`,ME=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,SE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,AE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,RE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,CE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,IE=`#if defined( USE_POINTS_UV )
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
#endif`,PE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,LE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NE=`#if defined( USE_MORPHCOLORS )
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
#endif`,FE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OE=`#ifdef USE_MORPHTARGETS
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
#endif`,UE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,BE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,VE=`#ifdef USE_NORMALMAP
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
#endif`,WE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$E=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,XE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,YE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ZE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,JE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,KE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r2=`float getShadowMask() {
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
}`,o2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a2=`#ifdef USE_SKINNING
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
#endif`,l2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c2=`#ifdef USE_SKINNING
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
#endif`,h2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p2=`#ifdef USE_TRANSMISSION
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
#endif`,m2=`#ifdef USE_TRANSMISSION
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
#endif`,g2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M2=`uniform sampler2D t2D;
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
}`,b2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S2=`uniform float backgroundBlurriness;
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
}`,w2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T2=`#include <common>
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
}`,A2=`#if DEPTH_PACKING == 3200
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
}`,R2=`#define DISTANCE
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
}`,C2=`#define DISTANCE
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
}`,I2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L2=`uniform float scale;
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
}`,D2=`uniform vec3 diffuse;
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
}`,N2=`#include <common>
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
}`,F2=`uniform vec3 diffuse;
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
}`,O2=`#define LAMBERT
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
}`,U2=`#define LAMBERT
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
}`,k2=`#define MATCAP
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
}`,B2=`#define MATCAP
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
}`,z2=`#define NORMAL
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
}`,H2=`#define NORMAL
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
}`,G2=`#define PHONG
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
}`,V2=`#define PHONG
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
}`,W2=`#define STANDARD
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
}`,$2=`#define STANDARD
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
}`,X2=`#define TOON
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
}`,q2=`#define TOON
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
}`,Y2=`uniform float size;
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
}`,Z2=`uniform vec3 diffuse;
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
}`,J2=`#include <common>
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
}`,K2=`uniform vec3 color;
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
}`,j2=`uniform float rotation;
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
}`,Q2=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:Mw,alphahash_pars_fragment:bw,alphamap_fragment:Sw,alphamap_pars_fragment:ww,alphatest_fragment:Ew,alphatest_pars_fragment:Tw,aomap_fragment:Aw,aomap_pars_fragment:Rw,batching_pars_vertex:Cw,batching_vertex:Iw,begin_vertex:Pw,beginnormal_vertex:Lw,bsdfs:Dw,iridescence_fragment:Nw,bumpmap_pars_fragment:Fw,clipping_planes_fragment:Ow,clipping_planes_pars_fragment:Uw,clipping_planes_pars_vertex:kw,clipping_planes_vertex:Bw,color_fragment:zw,color_pars_fragment:Hw,color_pars_vertex:Gw,color_vertex:Vw,common:Ww,defaultnormal_vertex:$w,displacementmap_pars_vertex:Xw,displacementmap_vertex:qw,emissivemap_fragment:Yw,emissivemap_pars_fragment:Zw,colorspace_fragment:Jw,colorspace_pars_fragment:Kw,envmap_fragment:jw,envmap_common_pars_fragment:Qw,envmap_pars_fragment:tE,envmap_pars_vertex:eE,envmap_physical_pars_fragment:fE,envmap_vertex:nE,fog_vertex:iE,fog_pars_vertex:sE,fog_fragment:rE,fog_pars_fragment:oE,gradientmap_pars_fragment:aE,lightmap_pars_fragment:lE,lights_lambert_fragment:cE,lights_lambert_pars_fragment:hE,lights_pars_begin:uE,lights_toon_fragment:dE,lights_toon_pars_fragment:pE,lights_phong_fragment:mE,lights_phong_pars_fragment:gE,lights_physical_fragment:xE,lights_physical_pars_fragment:yE,lights_fragment_begin:vE,lights_fragment_maps:_E,lights_fragment_end:ME,lightprobes_pars_fragment:bE,logdepthbuf_fragment:SE,logdepthbuf_pars_fragment:wE,logdepthbuf_pars_vertex:EE,logdepthbuf_vertex:TE,map_fragment:AE,map_pars_fragment:RE,map_particle_fragment:CE,map_particle_pars_fragment:IE,metalnessmap_fragment:PE,metalnessmap_pars_fragment:LE,morphinstance_vertex:DE,morphcolor_vertex:NE,morphnormal_vertex:FE,morphtarget_pars_vertex:OE,morphtarget_vertex:UE,normal_fragment_begin:kE,normal_fragment_maps:BE,normal_pars_fragment:zE,normal_pars_vertex:HE,normal_vertex:GE,normalmap_pars_fragment:VE,clearcoat_normal_fragment_begin:WE,clearcoat_normal_fragment_maps:$E,clearcoat_pars_fragment:XE,iridescence_pars_fragment:qE,opaque_fragment:YE,packing:ZE,premultiplied_alpha_fragment:JE,project_vertex:KE,dithering_fragment:jE,dithering_pars_fragment:QE,roughnessmap_fragment:t2,roughnessmap_pars_fragment:e2,shadowmap_pars_fragment:n2,shadowmap_pars_vertex:i2,shadowmap_vertex:s2,shadowmask_pars_fragment:r2,skinbase_vertex:o2,skinning_pars_vertex:a2,skinning_vertex:l2,skinnormal_vertex:c2,specularmap_fragment:h2,specularmap_pars_fragment:u2,tonemapping_fragment:f2,tonemapping_pars_fragment:d2,transmission_fragment:p2,transmission_pars_fragment:m2,uv_pars_fragment:g2,uv_pars_vertex:x2,uv_vertex:y2,worldpos_vertex:v2,background_vert:_2,background_frag:M2,backgroundCube_vert:b2,backgroundCube_frag:S2,cube_vert:w2,cube_frag:E2,depth_vert:T2,depth_frag:A2,distance_vert:R2,distance_frag:C2,equirect_vert:I2,equirect_frag:P2,linedashed_vert:L2,linedashed_frag:D2,meshbasic_vert:N2,meshbasic_frag:F2,meshlambert_vert:O2,meshlambert_frag:U2,meshmatcap_vert:k2,meshmatcap_frag:B2,meshnormal_vert:z2,meshnormal_frag:H2,meshphong_vert:G2,meshphong_frag:V2,meshphysical_vert:W2,meshphysical_frag:$2,meshtoon_vert:X2,meshtoon_frag:q2,points_vert:Y2,points_frag:Z2,shadow_vert:J2,shadow_frag:K2,sprite_vert:j2,sprite_frag:Q2},nh=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new mc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new On(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Xo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:vr});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===Wo&&(e.minFilter=mi),new el(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},md=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new el(1,10,null),this._boxMesh=new Zt(new On(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===_r||t.mapping===lo?(this._cubemapMaterial===null&&(this._cubemapMaterial=my(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=py(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=my(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=py(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gd(n,t,e){return new nh(n,{minFilter:Wo,generateMipmaps:t,type:zn,colorSpace:Po,depthBuffer:e})}function ol(n,t,e){return new kn({name:n,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:Pn,blending:vr,depthTest:!1,depthWrite:!1})}function py(n){return ol(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function my(n){return ol(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tT=256,gy=256,eT=512,o0=class{constructor(t){this._cubeMapGenerator=new md(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Qc(6/r),16),tT),a=Math.min(2*o,gy),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=gd(o,!1,!1),i.texture.minFilter=mi);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=nT());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(p.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===_r||t.mapping===lo?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Qc(s),gy),eT);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gd(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function nT(){return ol("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},er={basic:{uniforms:Ai([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Ai([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Ai([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Ai([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Ai([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new St(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Ai([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Ai([Xt.points,Xt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Ai([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Ai([Xt.common,Xt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Ai([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Ai([Xt.sprite,Xt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Ai([Xt.common,Xt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Ai([Xt.lights,Xt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};er.physical={uniforms:Ai([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var dd={r:0,b:0,g:0},iT=new je,Oy=new be;Oy.set(-1,0,0,0,1,0,0,0,1);function sT(n,t,e,i,s,r){let o=new St(0),a=s===!0?0:1,l,c,h=null,p=0,d=null,u=new WeakMap,f=null;function y(E){let _=E.isScene===!0?E.background:null;if(_&&_.isTexture){let g=_.mapping;(g===_r||g===lo||g===Wc||g===$c)&&E.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(E):_=t.get(_)}return _}function m(E){let _=E.background,g=u.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},u.set(E,g));let S=E.backgroundBlurriness;if(g.texture!==_||g.version!==_.pmremVersion||g.blurriness!==S){let A=_.image;if(!(A&&(_.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;f===null&&(f=new o0(n)),g.renderTarget=f.fromTexture(_,S,g.renderTarget),g.texture!==_&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),_.addEventListener("dispose",g.onTextureDispose),g.texture=_),g.version=_.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function x(E){let _=!1,g=y(E);g===null?w(o,a):g&&g.isColor&&(w(g,1),_=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,_){let g=y(_);g&&g.isCubeTexture?(c===void 0&&(c=new Zt(new On(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Xo(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(iT.makeRotationFromEuler(_.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Oy),c.material.toneMapped=Oe.getTransfer(g.colorSpace)!==tn,(h!==g||p!==g.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,p=g.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Zt(new ni(2,2),new kn({name:"BackgroundMaterial",uniforms:Xo(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:oo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(g.colorSpace)!==tn,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||p!==g.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,p=g.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,_){E.getRGB(dd,t0(n)),e.buffers.color.setClear(dd.r,dd.g,dd.b,_,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(E,_=1){o.set(E),a=_,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,w(o,a)},render:x,addToRenderList:v,dispose:M}}function rT(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(L,B,H,X,Z){let rt=!1,J=p(L,X,H,B);r!==J&&(r=J,c(r.object)),rt=u(L,X,H,Z),rt&&f(L,X,H,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(rt||o)&&(o=!1,M(L,B,H,X),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function p(L,B,H,X){let Z=X.wireframe===!0,rt=i[B.id];rt===void 0&&(rt={},i[B.id]=rt);let J=L.isInstancedMesh===!0?L.id:0,gt=rt[J];gt===void 0&&(gt={},rt[J]=gt);let N=gt[H.id];N===void 0&&(N={},gt[H.id]=N);let k=N[Z];return k===void 0&&(k=d(l()),N[Z]=k),k}function d(L){let B=[],H=[],X=[];for(let Z=0;Z<e;Z++)B[Z]=0,H[Z]=0,X[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:H,attributeDivisors:X,object:L,attributes:{},index:null}}function u(L,B,H,X){let Z=r.attributes,rt=B.attributes,J=0,gt=H.getAttributes();for(let N in gt)if(gt[N].location>=0){let nt=Z[N],R=rt[N];if(R===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(R=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(R=L.instanceColor)),nt===void 0||nt.attribute!==R||R&&nt.data!==R.data)return!0;J++}return r.attributesNum!==J||r.index!==X}function f(L,B,H,X){let Z={},rt=B.attributes,J=0,gt=H.getAttributes();for(let N in gt)if(gt[N].location>=0){let nt=rt[N];nt===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(nt=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(nt=L.instanceColor));let R={};R.attribute=nt,nt&&nt.data&&(R.data=nt.data),Z[N]=R,J++}r.attributes=Z,r.attributesNum=J,r.index=X}function y(){let L=r.newAttributes;for(let B=0,H=L.length;B<H;B++)L[B]=0}function m(L){x(L,0)}function x(L,B){let H=r.newAttributes,X=r.enabledAttributes,Z=r.attributeDivisors;H[L]=1,X[L]===0&&(n.enableVertexAttribArray(L),X[L]=1),Z[L]!==B&&(n.vertexAttribDivisor(L,B),Z[L]=B)}function v(){let L=r.newAttributes,B=r.enabledAttributes;for(let H=0,X=B.length;H<X;H++)B[H]!==L[H]&&(n.disableVertexAttribArray(H),B[H]=0)}function w(L,B,H,X,Z,rt,J){J===!0?n.vertexAttribIPointer(L,B,H,Z,rt):n.vertexAttribPointer(L,B,H,X,Z,rt)}function M(L,B,H,X){y();let Z=X.attributes,rt=H.getAttributes(),J=B.defaultAttributeValues;for(let gt in rt){let N=rt[gt];if(N.location>=0){let k=Z[gt];if(k===void 0&&(gt==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),gt==="instanceColor"&&L.instanceColor&&(k=L.instanceColor)),k!==void 0){let nt=k.normalized,R=k.itemSize,j=t.get(k);if(j===void 0)continue;let q=j.buffer,Q=j.type,vt=j.bytesPerElement,ut=Q===n.INT||Q===n.UNSIGNED_INT||k.gpuType===Cf;if(k.isInterleavedBufferAttribute){let pt=k.data,Mt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Rt=k.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Tt=0;Tt<N.locationSize;Tt++)x(N.location+Tt,pt.meshPerAttribute);L.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Tt=0;Tt<N.locationSize;Tt++)m(N.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Tt=0;Tt<N.locationSize;Tt++)w(N.location+Tt,R/N.locationSize,Q,nt,Mt*vt,(Rt+R/N.locationSize*Tt)*vt,ut)}else{if(k.isInstancedBufferAttribute){for(let pt=0;pt<N.locationSize;pt++)x(N.location+pt,k.meshPerAttribute);L.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let pt=0;pt<N.locationSize;pt++)m(N.location+pt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let pt=0;pt<N.locationSize;pt++)w(N.location+pt,R/N.locationSize,Q,nt,R*vt,R/N.locationSize*pt*vt,ut)}}else if(J!==void 0){let nt=J[gt];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(N.location,nt);break;case 3:n.vertexAttrib3fv(N.location,nt);break;case 4:n.vertexAttrib4fv(N.location,nt);break;default:n.vertexAttrib1fv(N.location,nt)}}}}v()}function E(){A();for(let L in i){let B=i[L];for(let H in B){let X=B[H];for(let Z in X){let rt=X[Z];for(let J in rt)h(rt[J].object),delete rt[J];delete X[Z]}}delete i[L]}}function _(L){if(i[L.id]===void 0)return;let B=i[L.id];for(let H in B){let X=B[H];for(let Z in X){let rt=X[Z];for(let J in rt)h(rt[J].object),delete rt[J];delete X[Z]}}delete i[L.id]}function g(L){for(let B in i){let H=i[B];for(let X in H){let Z=H[X];if(Z[L.id]===void 0)continue;let rt=Z[L.id];for(let J in rt)h(rt[J].object),delete rt[J];delete Z[L.id]}}}function S(L){for(let B in i){let H=i[B],X=L.isInstancedMesh===!0?L.id:0,Z=H[X];if(Z!==void 0){for(let rt in Z){let J=Z[rt];for(let gt in J)h(J[gt].object),delete J[gt];delete Z[rt]}delete H[X],Object.keys(H).length===0&&delete i[B]}}}function A(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:_,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function oT(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function aT(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ns&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Zi&&g!==Ui&&!S&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:E,samples:_}}function lT(n){let t=this,e=null,i=0,s=!1,r=!1,o=new As,a=new be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let u=p.length!==0||d||i!==0||s;return s=d,i=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=h(p,d,0)},this.setState=function(p,d,u){let f=p.clippingPlanes,y=p.clipIntersection,m=p.clipShadows,x=n.get(p);if(!s||f===null||f.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,w=v*4,M=x.clippingState||null;l.value=M,M=h(f,d,w,u);for(let E=0;E!==w;++E)M[E]=e[E];x.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,d,u,f){let y=p!==null?p.length:0,m=null;if(y!==0){if(m=l.value,f!==!0||m===null){let x=u+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,M=u;w!==y;++w,M+=4)o.copy(p[w]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var xy=256,cT=3,hT=20,Uy=256,ky=16,uT=3,fT=new Y,dT=new St,rl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new md(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=fT}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,f=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(dT));let m=new el(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=f,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xy,Qc(t))}_fromTexture(t,e){t.mapping===_r||t.mapping===lo?this._setSize(t.image.length===0?xy:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=gd(t,!1,!1),i=Math.log2(t)-cT;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=gd(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pT(),this._integrationMaterial=mT());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ky);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-uT)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Uy*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gT());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function pT(){return ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uy}u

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
	`)}function mT(){return ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ky}},`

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
	`)}function gT(){return ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hT}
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
	`)}function xT(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Wc||u===$c)if(t.has(d)){let f=t.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let y=new nh(f.height);return y.fromEquirectangularTexture(n,d),t.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,f=u===Wc||u===$c,y=u===_r||u===lo;if(f||y){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new rl(n)),m=f?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return f&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new rl(n)),m=f?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,u){return u===Wc?d.mapping=_r:u===$c&&(d.mapping=lo),d}function l(d){let u=0,f=6;for(let y=0;y<f;y++)d[y]!==void 0&&u++;return u===f}function c(d){let u=d.target;u.removeEventListener("dispose",c);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function yT(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ds("WebGLRenderer: "+i+" extension not supported."),s}}}function vT(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let y=r.get(f);y&&(t.remove(y),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(f){let y=f.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function p(f){let y=f.index,m=f.attributes.position,x=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,w=m.count>=65535?Ya:qa,M=new w(Math.ceil(v/3)*6,1),E=M.array;if(y!==null){let g=y.array;x=y.version;for(let S=0,A=0;S<v;S+=3){let T=g[S+0],L=g[S+1],B=g[S+2];E[A++]=T,E[A++]=L,E[A++]=L,E[A++]=B,E[A++]=B,E[A++]=T}}else{x=m.version;for(let g=0,S=0;g<v;g+=3){let A=g+0,T=g+1,L=g+2;E[S++]=A,E[S++]=T,E[S++]=T,E[S++]=L,E[S++]=L,E[S++]=A}}M.version=x;let _=r.get(f);_&&t.remove(_),r.set(f,M)}function d(f){let y=r.get(f);if(y){let m=f.index;m!==null&&y.version<m.version&&p(f)}else p(f);return r.get(f)}function u(){for(let f in s){let y=s[f].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function _T(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*o),e.update(d,i,1)}function c(p,d,u){u!==0&&(n.drawElementsInstanced(i,d,r,p*o,u),e.update(d,i,u))}function h(p,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,u);let y=0;for(let m=0;m<u;m++)y+=d[m];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function MT(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:fe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function bT(n,t,e){let i=new WeakMap,s=new mn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==p){let A=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;u===!0&&(w=1),f===!0&&(w=2),y===!0&&(w=3);let M=a.attributes.position.count*w,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*E*4*p),g=new fc(_,M,E,p);g.type=Ui,g.needsUpdate=!0;let S=w*4;for(let T=0;T<p;T++){let L=m[T],B=x[T],H=v[T],X=M*E*4*T;for(let Z=0;Z<L.count;Z++){let rt=Z*S;u===!0&&(s.fromBufferAttribute(L,Z),_[X+rt+0]=s.x,_[X+rt+1]=s.y,_[X+rt+2]=s.z,_[X+rt+3]=0),f===!0&&(s.fromBufferAttribute(B,Z),_[X+rt+4]=s.x,_[X+rt+5]=s.y,_[X+rt+6]=s.z,_[X+rt+7]=0),y===!0&&(s.fromBufferAttribute(H,Z),_[X+rt+8]=s.x,_[X+rt+9]=s.y,_[X+rt+10]=s.z,_[X+rt+11]=H.itemSize===4?s.w:1)}}d={count:p,texture:g,size:new Et(M,E)},i.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let f=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function ST(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,d=t.get(c,p);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var wT={[kc]:"LINEAR_TONE_MAPPING",[Bc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[Gc]:"AGX_TONE_MAPPING",[Vc]:"NEUTRAL_TONE_MAPPING",[Vo]:"CUSTOM_TONE_MAPPING"};function ET(n,t,e,i,s,r){let o=new In(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new _e;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let p=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Zt(h,p),u=new zo(-1,1,1,-1,0,1),f=null,y=null,m=!1,x,v=null,w=[],M=!1,E=performance.now();this.setSize=function(_,g){o.setSize(_,g),a!==null&&a.setSize(_,g),l!==null&&l.setSize(_,g);for(let S=0;S<w.length;S++){let A=w[S];A.setSize&&A.setSize(_,g)}},this.setEffects=function(_){w=_,M=w.length>0&&w[0].isRenderPass===!0;let g=o.width,S=o.height;w.length>0&&a===null&&(a=new In(g,S,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new In(g,S,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&w.some(T=>T.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new xr(g,S),r===!0&&(c.format=Qs,c.type=$o)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let T=0;T<w.length;T++){let L=w[T];L.setSize&&L.setSize(g,S),A&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(_,g){if(m||_.toneMapping===js&&w.length===0)return!1;if(v=g,g!==null){let S=g.width,A=g.height;(o.width!==S||o.height!==A)&&this.setSize(S,A)}return M===!1&&_.setRenderTarget(o),x=_.toneMapping,_.toneMapping=js,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=x,m=!0;let g=performance.now(),S=(g-E)/1e3;E=g;let A=o,T=a;for(let L=0;L<w.length;L++){let B=w[L];B.enabled!==!1&&(B.render(_,T,A,S),B.needsSwap!==!1&&(A=T,T=T===a?l:a))}if(f!==_.outputColorSpace||y!==_.toneMapping){f=_.outputColorSpace,y=_.toneMapping,p.defines={},Oe.getTransfer(f)===tn&&(p.defines.SRGB_TRANSFER="");let L=wT[y];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=A.texture,_.setRenderTarget(v),_.render(d,u),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var By=new Fi,zy=new xr(1,1),Hy=new gc(1),Gy=new fc,Vy=new sf,Wy=new mc,yy=[],vy=[],_y=new Float32Array(16),My=new Float32Array(9),by=new Float32Array(4);function al(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=yy[s];if(r===void 0&&(r=new Float32Array(s),yy[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function si(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ri(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function yd(n,t){let e=vy[t];e===void 0&&(e=new Int32Array(t),vy[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function TT(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function AT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;n.uniform2fv(this.addr,t),ri(e,t)}}function RT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(si(e,t))return;n.uniform3fv(this.addr,t),ri(e,t)}}function CT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;n.uniform4fv(this.addr,t),ri(e,t)}}function IT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;by.set(i),n.uniformMatrix2fv(this.addr,!1,by),ri(e,i)}}function PT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;My.set(i),n.uniformMatrix3fv(this.addr,!1,My),ri(e,i)}}function LT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;_y.set(i),n.uniformMatrix4fv(this.addr,!1,_y),ri(e,i)}}function DT(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function NT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;n.uniform2iv(this.addr,t),ri(e,t)}}function FT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(si(e,t))return;n.uniform3iv(this.addr,t),ri(e,t)}}function OT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;n.uniform4iv(this.addr,t),ri(e,t)}}function UT(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function kT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;n.uniform2uiv(this.addr,t),ri(e,t)}}function BT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(si(e,t))return;n.uniform3uiv(this.addr,t),ri(e,t)}}function zT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;n.uniform4uiv(this.addr,t),ri(e,t)}}function vd(n){return n.version===0&&(n.compareFunction=qm,n.needsUpdate=!0),n}function HT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=vd(zy):r=By,e.setTexture2D(t||r,s)}function GT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Vy,s)}function VT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=vd(Hy):r=Wy,e.setTextureCube(t||r,s)}function WT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Gy,s)}function $T(n){switch(n){case 5126:return TT;case 35664:return AT;case 35665:return RT;case 35666:return CT;case 35674:return IT;case 35675:return PT;case 35676:return LT;case 5124:case 35670:return DT;case 35667:case 35671:return NT;case 35668:case 35672:return FT;case 35669:case 35673:return OT;case 5125:return UT;case 36294:return kT;case 36295:return BT;case 36296:return zT;case 35678:case 36198:case 36298:case 36306:case 35682:return HT;case 35679:case 36299:case 36307:return GT;case 35680:case 36300:case 36308:case 36293:return VT;case 36289:case 36303:case 36311:case 36292:return WT}}function XT(n,t){n.uniform1fv(this.addr,t)}function qT(n,t){let e=al(t,this.size,2);n.uniform2fv(this.addr,e)}function YT(n,t){let e=al(t,this.size,3);n.uniform3fv(this.addr,e)}function ZT(n,t){let e=al(t,this.size,4);n.uniform4fv(this.addr,e)}function JT(n,t){let e=al(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function KT(n,t){let e=al(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function jT(n,t){let e=al(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function QT(n,t){n.uniform1iv(this.addr,t)}function tA(n,t){n.uniform2iv(this.addr,t)}function eA(n,t){n.uniform3iv(this.addr,t)}function nA(n,t){n.uniform4iv(this.addr,t)}function iA(n,t){n.uniform1uiv(this.addr,t)}function sA(n,t){n.uniform2uiv(this.addr,t)}function rA(n,t){n.uniform3uiv(this.addr,t)}function oA(n,t){n.uniform4uiv(this.addr,t)}function aA(n,t,e){let i=this.cache,s=t.length,r=yd(e,s);si(i,r)||(n.uniform1iv(this.addr,r),ri(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=vd(zy):o=By;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function lA(n,t,e){let i=this.cache,s=t.length,r=yd(e,s);si(i,r)||(n.uniform1iv(this.addr,r),ri(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vy,r[o])}function cA(n,t,e){let i=this.cache,s=t.length,r=yd(e,s);si(i,r)||(n.uniform1iv(this.addr,r),ri(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=vd(Hy):o=Wy;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function hA(n,t,e){let i=this.cache,s=t.length,r=yd(e,s);si(i,r)||(n.uniform1iv(this.addr,r),ri(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gy,r[o])}function uA(n){switch(n){case 5126:return XT;case 35664:return qT;case 35665:return YT;case 35666:return ZT;case 35674:return JT;case 35675:return KT;case 35676:return jT;case 5124:case 35670:return QT;case 35667:case 35671:return tA;case 35668:case 35672:return eA;case 35669:case 35673:return nA;case 5125:return iA;case 36294:return sA;case 36295:return rA;case 36296:return oA;case 35678:case 36198:case 36298:case 36306:case 35682:return aA;case 35679:case 36299:case 36307:return lA;case 35680:case 36300:case 36308:case 36293:return cA;case 36289:case 36303:case 36311:case 36292:return hA}}var a0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$T(e.type)}},l0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uA(e.type)}},c0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},s0=/(\w+)(\])?(\[|\.)?/g;function Sy(n,t){n.seq.push(t),n.map[t.id]=t}function fA(n,t,e){let i=n.name,s=i.length;for(s0.lastIndex=0;;){let r=s0.exec(i),o=s0.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sy(e,c===void 0?new a0(a,n,t):new l0(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new c0(a),Sy(e,p)),e=p}}}var sl=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);fA(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function wy(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var dA=37297,pA=0;function mA(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ey=new be;function gA(n){Oe._getMatrix(Ey,Oe.workingColorSpace,n);let t=`mat3( ${Ey.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(n)){case cc:return[t,"LinearTransferOETF"];case tn:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ty(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+mA(n.getShaderSource(t),a)}else return r}function xA(n,t){let e=gA(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yA={[kc]:"Linear",[Bc]:"Reinhard",[zc]:"Cineon",[Hc]:"ACESFilmic",[Gc]:"AgX",[Vc]:"Neutral",[Vo]:"Custom"};function vA(n,t){let e=yA[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pd=new Y;function _A(){Oe.getLuminanceCoefficients(pd);let n=pd.x.toFixed(4),t=pd.y.toFixed(4),e=pd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eh).join(`
`)}function bA(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function SA(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function eh(n){return n!==""}function Ay(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ry(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wA=/^[ \t]*#include +<([\w\d./]+)>/gm;function h0(n){return n.replace(wA,EA)}function EA(n,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return h0(e)}var TA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cy(n){return n.replace(TA,AA)}function AA(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Iy(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var RA={[Ho]:"SHADOWMAP_TYPE_PCF",[nl]:"SHADOWMAP_TYPE_VSM"};function CA(n){return RA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IA={[lo]:"ENVMAP_MODE_REFRACTION"};function PA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":IA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var LA={[Af]:"ENVMAP_BLENDING_MULTIPLY",[$1]:"ENVMAP_BLENDING_MIX",[X1]:"ENVMAP_BLENDING_ADD"};function DA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":LA[n.combine]||"ENVMAP_BLENDING_NONE"}function NA(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=CA(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=PA(e),p=DA(e),d=MA(e),u=bA(r),f=s.createProgram(),y,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(eh).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(eh).join(`
`),m.length>0&&(m+=`
`)):(y=[Iy(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eh).join(`
`),m=[Iy(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==js?"#define TONE_MAPPING":"",e.toneMapping!==js?ve.tonemapping_pars_fragment:"",e.toneMapping!==js?vA("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,xA("linearToOutputTexel",e.outputColorSpace),_A(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(eh).join(`
`)),o=h0(o),o=Ay(o,e),o=Ry(o,e),a=h0(a),a=Ay(a,e),a=Ry(a,e),o=Cy(o),a=Cy(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Zm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+y+o,w=x+m+a,M=wy(s,s.VERTEX_SHADER,v),E=wy(s,s.FRAGMENT_SHADER,w);s.attachShader(f,M),s.attachShader(f,E),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function _(T){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(f)||"",B=s.getShaderInfoLog(M)||"",H=s.getShaderInfoLog(E)||"",X=L.trim(),Z=B.trim(),rt=H.trim(),J=!0,gt=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,M,E);else{let N=Ty(s,M,"vertex"),k=Ty(s,E,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+X+`
`+N+`
`+k)}else X!==""?ce("WebGLProgram: Program Info Log:",X):(Z===""||rt==="")&&(gt=!1);gt&&(T.diagnostics={runnable:J,programLog:X,vertexShader:{log:Z,prefix:y},fragmentShader:{log:rt,prefix:m}})}s.deleteShader(M),s.deleteShader(E),g=new sl(s,f),S=SA(s,f)}let g;this.getUniforms=function(){return g===void 0&&_(this),g};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(f,dA)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pA++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=E,this}var FA=0,u0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new f0(t),e.set(t,i)),i}},f0=class{constructor(t){this.id=FA++,this.code=t,this.usedTimes=0}};function OA(n){return n===co||n===Jc||n===Kc}function UA(n,t,e,i,s,r){let o=new dc,a=new u0,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function f(g,S,A,T,L,B){let H=T.fog,X=L.geometry,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,rt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,J=t.get(g.envMap||Z,rt),gt=d[g.type],N=i.precision;g.precision!==null&&(N=i.getMaxPrecision(g.precision),N!==g.precision&&ce("WebGLProgram.getParameters:",g.precision,"not supported, using",N,"instead."));let k=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,nt=k!==void 0?k.length:0,R=0;X.morphAttributes.position!==void 0&&(R=1),X.morphAttributes.normal!==void 0&&(R=2),X.morphAttributes.color!==void 0&&(R=3);let j,q,Q,vt;if(gt){let ht=er[gt];j=ht.vertexShader,q=ht.fragmentShader}else{j=g.vertexShader,q=g.fragmentShader;let ht=a.getVertexShaderStage(g),Ft=a.getFragmentShaderStage(g);a.update(g,ht,Ft),Q=ht.id,vt=Ft.id}let ut=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),Mt=L.isInstancedMesh===!0,Rt=L.isBatchedMesh===!0,Tt=!!g.map,Wt=!!g.matcap,ne=!!J,bt=ne&&J.isPMREMTexture===!0,Ct=!!g.aoMap,It=!!g.lightMap,Bt=!!g.bumpMap&&g.wireframe===!1,Dt=!!g.normalMap,ae=!!g.displacementMap,qt=!!g.emissiveMap,ie=!!g.metalnessMap,Ae=!!g.roughnessMap,Re=g.anisotropy>0,tt=g.clearcoat>0,$e=g.diffuseRoughness>0,Me=g.dispersion>0,ke=g.retroreflectivity>0,Ot=g.iridescence>0,on=g.sheen>0,Qt=g.transmission>0,le=Re&&!!g.anisotropyMap,G=tt&&!!g.clearcoatMap,I=tt&&!!g.clearcoatNormalMap,ft=tt&&!!g.clearcoatRoughnessMap,At=$e&&!!g.diffuseRoughnessMap,wt=Ot&&!!g.iridescenceMap,Nt=Ot&&!!g.iridescenceThicknessMap,Ut=on&&!!g.sheenColorMap,O=on&&!!g.sheenRoughnessMap,W=!!g.specularMap,K=!!g.specularColorMap,ot=!!g.specularIntensityMap,F=Qt&&!!g.transmissionMap,et=Qt&&!!g.thicknessMap,st=!!g.gradientMap,at=!!g.alphaMap,C=g.alphaTest>0,U=!!g.alphaHash,V=!!g.extensions,z=js;g.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(z=n.toneMapping);let ct=bt?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,lt={shaderID:gt,shaderType:g.type,shaderName:g.name,vertexShader:j,fragmentShader:q,defines:g.defines,customVertexShaderID:Q,customFragmentShaderID:vt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:N,batching:Rt,batchingColor:Rt&&L._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&L.instanceColor!==null,instancingMorph:Mt&&L.morphTexture!==null,outputColorSpace:ut===null?n.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Tt,matcap:Wt,envMap:ne,envMapMode:ne&&J.mapping,envMapPMREM:bt,envMapMaxLod:bt?ct.length-1:null,envMapSize:bt?ct[0].width:null,aoMap:Ct,lightMap:It,bumpMap:Bt,normalMap:Dt,displacementMap:ae,emissiveMap:qt,normalMapObjectSpace:Dt&&g.normalMapType===Z1,normalMapTangentSpace:Dt&&g.normalMapType===jc,packedNormalMap:Dt&&g.normalMapType===jc&&OA(g.normalMap.format),metalnessMap:ie,roughnessMap:Ae,anisotropy:Re,anisotropyMap:le,clearcoat:tt,clearcoatMap:G,clearcoatNormalMap:I,clearcoatRoughnessMap:ft,diffuseRoughness:$e,diffuseRoughnessMap:At,dispersion:Me,retroreflection:ke,iridescence:Ot,iridescenceMap:wt,iridescenceThicknessMap:Nt,sheen:on,sheenColorMap:Ut,sheenRoughnessMap:O,specularMap:W,specularColorMap:K,specularIntensityMap:ot,transmission:Qt,transmissionMap:F,thicknessMap:et,gradientMap:st,opaque:g.transparent===!1&&g.blending===ao&&g.alphaToCoverage===!1,alphaMap:at,alphaTest:C,alphaHash:U,combine:g.combine,mapUv:Tt&&u(g.map.channel),aoMapUv:Ct&&u(g.aoMap.channel),lightMapUv:It&&u(g.lightMap.channel),bumpMapUv:Bt&&u(g.bumpMap.channel),normalMapUv:Dt&&u(g.normalMap.channel),displacementMapUv:ae&&u(g.displacementMap.channel),emissiveMapUv:qt&&u(g.emissiveMap.channel),metalnessMapUv:ie&&u(g.metalnessMap.channel),roughnessMapUv:Ae&&u(g.roughnessMap.channel),anisotropyMapUv:le&&u(g.anisotropyMap.channel),clearcoatMapUv:G&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:I&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:wt&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:O&&u(g.sheenRoughnessMap.channel),specularMapUv:W&&u(g.specularMap.channel),specularColorMapUv:K&&u(g.specularColorMap.channel),specularIntensityMapUv:ot&&u(g.specularIntensityMap.channel),transmissionMapUv:F&&u(g.transmissionMap.channel),thicknessMapUv:et&&u(g.thicknessMap.channel),alphaMapUv:at&&u(g.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Dt||Re),vertexNormals:!!X.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!X.attributes.uv&&(Tt||at),fog:!!H,useFog:g.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||X.attributes.normal===void 0&&Dt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:pt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:R,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(ht=>ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:z,decodeVideoTexture:Tt&&g.map.isVideoTexture===!0&&Oe.getTransfer(g.map.colorSpace)===tn,decodeVideoTextureEmissive:qt&&g.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(g.emissiveMap.colorSpace)===tn,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Be,flipSided:g.side===Pn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:V&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(V&&g.extensions.multiDraw===!0||Rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function y(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)S.push(A),S.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(m(S,g),x(S,g)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function x(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let S=d[g.type],A;if(S){let T=er[S];A=Sr.clone(T.uniforms)}else A=g.uniforms;return A}function w(g,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new NA(n,S,g,s),c.push(A),h.set(S,A)),A}function M(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){a.remove(g)}function _(){a.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:_}}function kA(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function BA(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Py(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ly(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,f,y,m,x){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:u,material:f,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:x},n[t]=v):(v.id=d.id,v.object=d,v.geometry=u,v.material=f,v.materialVariant=o(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=m,v.group=x),t++,v}function l(d,u,f,y,m,x,v){v.reversedDepth===!0&&(m=-m);let w=a(d,u,f,y,m,x);f.transmission>0?i.push(w):f.transparent===!0?s.push(w):e.push(w)}function c(d,u,f,y,m,x){let v=a(d,u,f,y,m,x);f.transmission>0?i.unshift(v):f.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,u){e.length>1&&e.sort(d||BA),i.length>1&&i.sort(u||Py),s.length>1&&s.sort(u||Py)}function p(){for(let d=t,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function zA(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ly,n.set(i,[o])):s>=r.length?(o=new Ly,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function HA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new St};break;case"SpotLight":e={position:new Y,direction:new Y,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[t.id]=e,e}}}function GA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var VA=0;function WA(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $A(n){let t=new HA,e=GA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new je,o=new je;function a(c){let h=0,p=0,d=0,u=0,f=0,y=0,m=0,x=0,v=0,w=0,M=0,E=0,_=0,g=0,S=0,A=0;c.sort(WA);for(let L=0,B=c.length;L<B;L++){let H=c[L],X=H.color,Z=H.intensity,rt=H.distance,J=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===co?J=H.shadow.map.texture:J=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)h+=X.r*Z,p+=X.g*Z,d+=X.b*Z;else if(H.isSunLight){let gt=t.get(H);if(gt.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let N=H.shadow,k=e.get(H);k.shadowIntensity=N.intensity,k.shadowBias=N.bias,k.shadowNormalBias=N.normalBias,k.shadowRadius=N.radius,k.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),i.sunShadow[f]=k,i.sunShadowMap[f]=J;let nt=N.getViewportCount();for(let R=0;R<nt;R++)i.sunShadowMatrix[y+R]=N.getMatrix(R),i.sunShadowCascade[y+R]=N._cascadeData[R];y+=nt,f++}i.sun[u]=gt,u++}else if(H.isDirectionalLight){let gt=t.get(H);if(gt.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let N=H.shadow,k=e.get(H);k.shadowIntensity=N.intensity,k.shadowBias=N.bias,k.shadowNormalBias=N.normalBias,k.shadowRadius=N.radius,k.shadowMapSize=N.mapSize,i.directionalShadow[m]=k,i.directionalShadowMap[m]=J,i.directionalShadowMatrix[m]=H.shadow.matrix,E++}i.directional[m]=gt,m++}else if(H.isSpotLight){let gt=t.get(H);gt.position.setFromMatrixPosition(H.matrixWorld),gt.color.copy(X).multiplyScalar(Z),gt.distance=rt,gt.coneCos=Math.cos(H.angle),gt.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),gt.decay=H.decay,i.spot[v]=gt;let N=H.shadow;if(H.map&&(i.spotLightMap[S]=H.map,S++,N.updateMatrices(H),H.castShadow&&A++),i.spotLightMatrix[v]=N.matrix,H.castShadow){let k=e.get(H);k.shadowIntensity=N.intensity,k.shadowBias=N.bias,k.shadowNormalBias=N.normalBias,k.shadowRadius=N.radius,k.shadowMapSize=N.mapSize,i.spotShadow[v]=k,i.spotShadowMap[v]=J,g++}v++}else if(H.isRectAreaLight){let gt=t.get(H);gt.color.copy(X).multiplyScalar(Z),gt.halfWidth.set(H.width*.5,0,0),gt.halfHeight.set(0,H.height*.5,0),i.rectArea[w]=gt,w++}else if(H.isPointLight){let gt=t.get(H);if(gt.color.copy(H.color).multiplyScalar(H.intensity),gt.distance=H.distance,gt.decay=H.decay,H.castShadow){let N=H.shadow,k=e.get(H);k.shadowIntensity=N.intensity,k.shadowBias=N.bias,k.shadowNormalBias=N.normalBias,k.shadowRadius=N.radius,k.shadowMapSize=N.mapSize,k.shadowCameraNear=N.camera.near,k.shadowCameraFar=N.camera.far,i.pointShadow[x]=k,i.pointShadowMap[x]=J,i.pointShadowMatrix[x]=H.shadow.matrix,_++}i.point[x]=gt,x++}else if(H.isHemisphereLight){let gt=t.get(H);gt.skyColor.copy(H.color).multiplyScalar(Z),gt.groundColor.copy(H.groundColor).multiplyScalar(Z),i.hemi[M]=gt,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xt.LTC_FLOAT_1,i.rectAreaLTC2=Xt.LTC_FLOAT_2):(i.rectAreaLTC1=Xt.LTC_HALF_1,i.rectAreaLTC2=Xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=d;let T=i.hash;(T.sunLength!==u||T.directionalLength!==m||T.pointLength!==x||T.spotLength!==v||T.rectAreaLength!==w||T.hemiLength!==M||T.numSunShadows!==f||T.numDirectionalShadows!==E||T.numPointShadows!==_||T.numSpotShadows!==g||T.numSpotMaps!==S)&&(i.sun.length=u,i.directional.length=m,i.spot.length=v,i.rectArea.length=w,i.point.length=x,i.hemi.length=M,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,T.sunLength=u,T.directionalLength=m,T.pointLength=x,T.spotLength=v,T.rectAreaLength=w,T.hemiLength=M,T.numSunShadows=f,T.numDirectionalShadows=E,T.numPointShadows=_,T.numSpotShadows=g,T.numSpotMaps=S,i.version=VA++)}function l(c,h){let p=0,d=0,u=0,f=0,y=0,m=0,x=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let M=c[v];if(M.isSunLight){let E=i.sun[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(x),p++}else if(M.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),d++}else if(M.isSpotLight){let E=i.spot[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),f++}else if(M.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(x),u++}else if(M.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:i}}function Dy(n){let t=new $A(n),e=[],i=[],s=[];function r(p){h.camera=p,e.length=0,i.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){i.push(p)}function l(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function XA(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Dy(n),t.set(s,[a])):r>=o.length?(a=new Dy(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var qA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YA=`uniform sampler2D shadow_pass;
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
}`,ZA=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],JA=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Ny=new je,th=new Y,r0=new Y;function KA(n,t,e){let i=new jr,s=new Et,r=new Et,o=new mn,a=new pf,l=new mf,c={},h=e.maxTextureSize,p={[oo]:Pn,[Pn]:oo,[Be]:Be},d=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:qA,fragmentShader:YA}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let f=new _e;f.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Zt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ho;let x=this.type;this.render=function(_,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===T1&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ho);let A=n.getRenderTarget(),T=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),B=n.state;B.setBlending(vr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let H=x!==this.type;H&&g.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(Z=>Z.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,Z=_.length;X<Z;X++){let rt=_[X],J=rt.shadow;if(J===void 0){ce("WebGLShadowMap:",rt,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let gt=J.getFrameExtents();s.multiply(gt),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/gt.x),s.x=r.x*gt.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/gt.y),s.y=r.y*gt.y,J.mapSize.y=r.y));let N=n.state.buffers.depth.getReversed();if(J.camera._reversedDepth=N,J.map===null||H===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===nl){if(rt.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new In(s.x,s.y,{format:co,type:zn,minFilter:mi,magFilter:mi,generateMipmaps:!1}),J.map.texture.name=rt.name+".shadowMap",J.map.depthTexture=new xr(s.x,s.y,Ui),J.map.depthTexture.name=rt.name+".shadowMapDepth",J.map.depthTexture.format=Ys,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Cn,J.map.depthTexture.magFilter=Cn}else rt.isPointLight?(J.map=new nh(s.x),J.map.depthTexture=new gc(s.x,Rs)):(J.map=new In(s.x,s.y),J.map.depthTexture=new xr(s.x,s.y,Rs)),J.map.depthTexture.name=rt.name+".shadowMap",J.map.depthTexture.format=Ys,this.type===Ho?(J.map.depthTexture.compareFunction=N?Xm:$m,J.map.depthTexture.minFilter=mi,J.map.depthTexture.magFilter=mi):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Cn,J.map.depthTexture.magFilter=Cn);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let k=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();rt.isPointLight!==!0&&J.updateMatrices(rt,S);let nt=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:S.layers;for(let R=0;R<k;R++){let j=J.getCamera(R);if(rt.isPointLight){let q=J.camera,Q=J.matrix,vt=rt.distance||q.far;vt!==q.far&&(q.far=vt,q.updateProjectionMatrix()),th.setFromMatrixPosition(rt.matrixWorld),q.position.copy(th),r0.copy(q.position),r0.add(ZA[R]),q.up.copy(JA[R]),q.lookAt(r0),q.updateMatrixWorld(),Q.makeTranslation(-th.x,-th.y,-th.z),Ny.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Ny,q.coordinateSystem,q.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)n.setRenderTarget(J.map,R),n.clear();else{R===0&&(n.setRenderTarget(J.map),n.clear());let q=J.getViewport(R);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),B.viewport(o)}i=J.getFrustum(R),M(g,S,j,rt,nt,this.type)}J.isPointLightShadow!==!0&&this.type===nl&&v(J,S),J.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(A,T,L)};function v(_,g){let S=t.update(y);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,u.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),_.mapPass===null?_.mapPass=new In(s.x,s.y,{format:co,type:zn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(g,null,S,d,y,null),u.uniforms.shadow_pass.value=_.mapPass.texture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(g,null,S,u,y,null)}function w(_,g,S,A){let T=null,L=S.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(L!==void 0)T=L;else if(T=S.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=T.uuid,H=g.uuid,X=c[B];X===void 0&&(X={},c[B]=X);let Z=X[H];Z===void 0&&(Z=T.clone(),X[H]=Z,g.addEventListener("dispose",E)),T=Z}if(T.visible=g.visible,T.wireframe=g.wireframe,A===nl?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:p[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let B=n.properties.get(T);B.light=S}return T}function M(_,g,S,A,T,L){if(_.visible===!1)return;if(_.layers.test(T)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&L===nl)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,_.matrixWorld);let X=t.update(_),Z=_.material;if(Array.isArray(Z)){let rt=X.groups;for(let J=0,gt=rt.length;J<gt;J++){let N=rt[J],k=Z[N.materialIndex];if(k&&k.visible){let nt=w(_,k,A,L);_.onBeforeShadow(n,_,g,S,X,nt,N),n.renderBufferDirect(S,null,X,nt,_,N),_.onAfterShadow(n,_,g,S,X,nt,N)}}}else if(Z.visible){let rt=w(_,Z,A,L);_.onBeforeShadow(n,_,g,S,X,rt,null),n.renderBufferDirect(S,null,X,rt,_,null),_.onAfterShadow(n,_,g,S,X,rt,null)}}let H=_.children;for(let X=0,Z=H.length;X<Z;X++)M(H[X],g,S,A,T,L)}function E(_){_.target.removeEventListener("dispose",E);for(let S in c){let A=c[S],T=_.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function jA(n,t){function e(){let F=!1,et=new mn,st=null,at=new mn(0,0,0,0);return{setMask:function(C){st!==C&&!F&&(n.colorMask(C,C,C,C),st=C)},setLocked:function(C){F=C},setClear:function(C,U,V,z,ct){ct===!0&&(C*=z,U*=z,V*=z),et.set(C,U,V,z),at.equals(et)===!1&&(n.clearColor(C,U,V,z),at.copy(et))},reset:function(){F=!1,st=null,at.set(-1,0,0,0)}}}function i(){let F=!1,et=!1,st=null,at=null,C=null;return{setReversed:function(U){if(et!==U){let V=t.get("EXT_clip_control");U?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT),et=U;let z=C;C=null,this.setClear(z)}},getReversed:function(){return et},setTest:function(U){U?pt(n.DEPTH_TEST):Mt(n.DEPTH_TEST)},setMask:function(U){st!==U&&!F&&(n.depthMask(U),st=U)},setFunc:function(U){if(et&&(U=ry[U]),at!==U){switch(U){case Xu:n.depthFunc(n.NEVER);break;case qu:n.depthFunc(n.ALWAYS);break;case Yu:n.depthFunc(n.LESS);break;case Ha:n.depthFunc(n.LEQUAL);break;case Zu:n.depthFunc(n.EQUAL);break;case Ju:n.depthFunc(n.GEQUAL);break;case Ku:n.depthFunc(n.GREATER);break;case ju:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=U}},setLocked:function(U){F=U},setClear:function(U){C!==U&&(C=U,et&&(U=1-U),n.clearDepth(U))},reset:function(){F=!1,st=null,at=null,C=null,et=!1}}}function s(){let F=!1,et=null,st=null,at=null,C=null,U=null,V=null,z=null,ct=null;return{setTest:function(lt){F||(lt?pt(n.STENCIL_TEST):Mt(n.STENCIL_TEST))},setMask:function(lt){et!==lt&&!F&&(n.stencilMask(lt),et=lt)},setFunc:function(lt,ht,Ft){(st!==lt||at!==ht||C!==Ft)&&(n.stencilFunc(lt,ht,Ft),st=lt,at=ht,C=Ft)},setOp:function(lt,ht,Ft){(U!==lt||V!==ht||z!==Ft)&&(n.stencilOp(lt,ht,Ft),U=lt,V=ht,z=Ft)},setLocked:function(lt){F=lt},setClear:function(lt){ct!==lt&&(n.clearStencil(lt),ct=lt)},reset:function(){F=!1,et=null,st=null,at=null,C=null,U=null,V=null,z=null,ct=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},p={},d={},u=new WeakMap,f=[],y=null,m=!1,x=null,v=null,w=null,M=null,E=null,_=null,g=null,S=new St(0,0,0),A=0,T=!1,L=null,B=null,H=null,X=null,Z=null,rt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,gt=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(N)[1]),J=gt>=1):N.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),J=gt>=2);let k=null,nt={},R=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),q=new mn().fromArray(R),Q=new mn().fromArray(j);function vt(F,et,st,at){let C=new Uint8Array(4),U=n.createTexture();n.bindTexture(F,U),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let V=0;V<st;V++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,C):n.texImage2D(et+V,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,C);return U}let ut={};ut[n.TEXTURE_2D]=vt(n.TEXTURE_2D,n.TEXTURE_2D,1),ut[n.TEXTURE_CUBE_MAP]=vt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[n.TEXTURE_2D_ARRAY]=vt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ut[n.TEXTURE_3D]=vt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(n.DEPTH_TEST),o.setFunc(Ha),Dt(!1),ae(Lm),pt(n.CULL_FACE),It(vr);function pt(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Mt(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Rt(F,et){return F===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===et&&d[n.READ_FRAMEBUFFER]===et?!1:(n.bindFramebuffer(n.FRAMEBUFFER,et),d[n.DRAW_FRAMEBUFFER]=et,d[n.READ_FRAMEBUFFER]=et,!0):d[F]===et?!1:(n.bindFramebuffer(F,et),d[F]=et,!0)}function Tt(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),d[F]||null}function Wt(F,et){let st=f,at=!1;if(F){st=u.get(et),st===void 0&&(st=[],u.set(et,st));let C=F.textures;if(st.length!==C.length||st[0]!==n.COLOR_ATTACHMENT0){for(let U=0,V=C.length;U<V;U++)st[U]=n.COLOR_ATTACHMENT0+U;st.length=C.length,at=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,at=!0);at&&n.drawBuffers(st)}function ne(F){return y!==F?(n.useProgram(F),y=F,!0):!1}let bt={[Go]:n.FUNC_ADD,[R1]:n.FUNC_SUBTRACT,[C1]:n.FUNC_REVERSE_SUBTRACT};bt[I1]=n.MIN,bt[P1]=n.MAX;let Ct={[L1]:n.ZERO,[D1]:n.ONE,[N1]:n.SRC_COLOR,[Fm]:n.SRC_ALPHA,[z1]:n.SRC_ALPHA_SATURATE,[k1]:n.DST_COLOR,[O1]:n.DST_ALPHA,[F1]:n.ONE_MINUS_SRC_COLOR,[Om]:n.ONE_MINUS_SRC_ALPHA,[B1]:n.ONE_MINUS_DST_COLOR,[U1]:n.ONE_MINUS_DST_ALPHA,[H1]:n.CONSTANT_COLOR,[G1]:n.ONE_MINUS_CONSTANT_COLOR,[V1]:n.CONSTANT_ALPHA,[W1]:n.ONE_MINUS_CONSTANT_ALPHA};function It(F,et,st,at,C,U,V,z,ct,lt){if(F===vr){m===!0&&(Mt(n.BLEND),m=!1);return}if(m===!1&&(pt(n.BLEND),m=!0),F!==A1){if(F!==x||lt!==T){if((v!==Go||E!==Go)&&(n.blendEquation(n.FUNC_ADD),v=Go,E=Go),lt)switch(F){case ao:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFunc(n.ONE,n.ONE);break;case Dm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:fe("WebGLState: Invalid blending: ",F);break}else switch(F){case ao:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dm:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nm:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",F);break}w=null,M=null,_=null,g=null,S.set(0,0,0),A=0,x=F,T=lt}return}C=C||et,U=U||st,V=V||at,(et!==v||C!==E)&&(n.blendEquationSeparate(bt[et],bt[C]),v=et,E=C),(st!==w||at!==M||U!==_||V!==g)&&(n.blendFuncSeparate(Ct[st],Ct[at],Ct[U],Ct[V]),w=st,M=at,_=U,g=V),(z.equals(S)===!1||ct!==A)&&(n.blendColor(z.r,z.g,z.b,ct),S.copy(z),A=ct),x=F,T=!1}function Bt(F,et){F.side===Be?Mt(n.CULL_FACE):pt(n.CULL_FACE);let st=F.side===Pn;et&&(st=!st),Dt(st),F.blending===ao&&F.transparent===!1?It(vr):It(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let at=F.stencilWrite;a.setTest(at),at&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ie(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):Mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(F){L!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),L=F)}function ae(F){F!==w1?(pt(n.CULL_FACE),F!==B&&(F===Lm?n.cullFace(n.BACK):F===E1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Mt(n.CULL_FACE),B=F}function qt(F){F!==H&&(J&&n.lineWidth(F),H=F)}function ie(F,et,st){F?(pt(n.POLYGON_OFFSET_FILL),(X!==et||Z!==st)&&(X=et,Z=st,o.getReversed()&&(et=-et,st=-st),n.polygonOffset(et,st))):Mt(n.POLYGON_OFFSET_FILL)}function Ae(F){F?pt(n.SCISSOR_TEST):Mt(n.SCISSOR_TEST)}function Re(F){F===void 0&&(F=n.TEXTURE0+rt-1),k!==F&&(n.activeTexture(F),k=F)}function tt(F,et,st){st===void 0&&(k===null?st=n.TEXTURE0+rt-1:st=k);let at=nt[st];at===void 0&&(at={type:void 0,texture:void 0},nt[st]=at),(at.type!==F||at.texture!==et)&&(k!==st&&(n.activeTexture(st),k=st),n.bindTexture(F,et||ut[F]),at.type=F,at.texture=et)}function $e(){let F=nt[k];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Me(){try{n.compressedTexImage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function ke(){try{n.compressedTexImage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function Ot(){try{n.texSubImage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function on(){try{n.texSubImage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function Qt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function le(){try{n.compressedTexSubImage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function G(){try{n.texStorage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function I(){try{n.texStorage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function ft(){try{n.texImage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function At(){try{n.texImage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function wt(F){return p[F]!==void 0?p[F]:n.getParameter(F)}function Nt(F,et){p[F]!==et&&(n.pixelStorei(F,et),p[F]=et)}function Ut(F){q.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),q.copy(F))}function O(F){Q.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Q.copy(F))}function W(F,et){let st=c.get(et);st===void 0&&(st=new WeakMap,c.set(et,st));let at=st.get(F);at===void 0&&(at=n.getUniformBlockIndex(et,F.name),n.uniformBlockBinding(et,at,at),st.set(F,at))}function K(F,et,st){let C=c.get(et).get(F);l[C]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,C,st),l[C]=st)}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},k=null,nt={},d={},l={},u=new WeakMap,f=[],y=null,m=!1,x=null,v=null,w=null,M=null,E=null,_=null,g=null,S=new St(0,0,0),A=0,T=!1,L=null,B=null,H=null,X=null,Z=null,q.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Mt,bindFramebuffer:Rt,getBoundFramebuffer:Tt,drawBuffers:Wt,useProgram:ne,setBlending:It,setMaterial:Bt,setFlipSided:Dt,setCullFace:ae,setLineWidth:qt,setPolygonOffset:ie,setScissorTest:Ae,activeTexture:Re,bindTexture:tt,unbindTexture:$e,compressedTexImage2D:Me,compressedTexImage3D:ke,texImage2D:ft,texImage3D:At,pixelStorei:Nt,getParameter:wt,updateUBOMapping:W,uniformBlockBinding:K,texStorage2D:G,texStorage3D:I,texSubImage2D:Ot,texSubImage3D:on,compressedTexSubImage2D:Qt,compressedTexSubImage3D:le,scissor:Ut,viewport:O,reset:ot}}function QA(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,p=new Set,d,u=new WeakMap,f=new Set,y=new FinalizationRegistry(G=>f.delete(G)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(G,I){return m?new OffscreenCanvas(G,I):hc("canvas")}function v(G,I,ft){let At=1,wt=le(G);if((wt.width>ft||wt.height>ft)&&(At=ft/Math.max(wt.width,wt.height)),At<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let Nt=Math.floor(At*wt.width),Ut=Math.floor(At*wt.height);d===void 0&&(d=x(Nt,Ut));let O=I?x(Nt,Ut):d;return O.width=Nt,O.height=Ut,O.getContext("2d").drawImage(G,0,0,Nt,Ut),ce("WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+Nt+"x"+Ut+")."),O}else return"data"in G&&ce("WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),G;return G}function w(G){return G.type===Ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:G.generateMipmaps}function M(G){n.generateMipmap(G)}function E(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(G,I,ft,At,wt,Nt=!1){if(G!==null){if(n[G]!==void 0)return n[G];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Ut;At&&(Ut=t.get("EXT_texture_norm16"),Ut||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=I;if(I===n.RED&&(ft===n.FLOAT&&(O=n.R32F),ft===n.HALF_FLOAT&&(O=n.R16F),ft===n.UNSIGNED_BYTE&&(O=n.R8),ft===n.UNSIGNED_SHORT&&Ut&&(O=Ut.R16_EXT),ft===n.SHORT&&Ut&&(O=Ut.R16_SNORM_EXT)),I===n.RED_INTEGER&&(ft===n.UNSIGNED_BYTE&&(O=n.R8UI),ft===n.UNSIGNED_SHORT&&(O=n.R16UI),ft===n.UNSIGNED_INT&&(O=n.R32UI),ft===n.BYTE&&(O=n.R8I),ft===n.SHORT&&(O=n.R16I),ft===n.INT&&(O=n.R32I)),I===n.RG&&(ft===n.FLOAT&&(O=n.RG32F),ft===n.HALF_FLOAT&&(O=n.RG16F),ft===n.UNSIGNED_BYTE&&(O=n.RG8),ft===n.UNSIGNED_SHORT&&Ut&&(O=Ut.RG16_EXT),ft===n.SHORT&&Ut&&(O=Ut.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(ft===n.UNSIGNED_BYTE&&(O=n.RG8UI),ft===n.UNSIGNED_SHORT&&(O=n.RG16UI),ft===n.UNSIGNED_INT&&(O=n.RG32UI),ft===n.BYTE&&(O=n.RG8I),ft===n.SHORT&&(O=n.RG16I),ft===n.INT&&(O=n.RG32I)),I===n.RGB_INTEGER&&(ft===n.UNSIGNED_BYTE&&(O=n.RGB8UI),ft===n.UNSIGNED_SHORT&&(O=n.RGB16UI),ft===n.UNSIGNED_INT&&(O=n.RGB32UI),ft===n.BYTE&&(O=n.RGB8I),ft===n.SHORT&&(O=n.RGB16I),ft===n.INT&&(O=n.RGB32I)),I===n.RGBA_INTEGER&&(ft===n.UNSIGNED_BYTE&&(O=n.RGBA8UI),ft===n.UNSIGNED_SHORT&&(O=n.RGBA16UI),ft===n.UNSIGNED_INT&&(O=n.RGBA32UI),ft===n.BYTE&&(O=n.RGBA8I),ft===n.SHORT&&(O=n.RGBA16I),ft===n.INT&&(O=n.RGBA32I)),I===n.RGB&&(ft===n.UNSIGNED_SHORT&&Ut&&(O=Ut.RGB16_EXT),ft===n.SHORT&&Ut&&(O=Ut.RGB16_SNORM_EXT),ft===n.UNSIGNED_INT_5_9_9_9_REV&&(O=n.RGB9_E5),ft===n.UNSIGNED_INT_10F_11F_11F_REV&&(O=n.R11F_G11F_B10F)),I===n.RGBA){let W=Nt?cc:Oe.getTransfer(wt);ft===n.FLOAT&&(O=n.RGBA32F),ft===n.HALF_FLOAT&&(O=n.RGBA16F),ft===n.UNSIGNED_BYTE&&(O=W===tn?n.SRGB8_ALPHA8:n.RGBA8),ft===n.UNSIGNED_SHORT&&Ut&&(O=Ut.RGBA16_EXT),ft===n.SHORT&&Ut&&(O=Ut.RGBA16_SNORM_EXT),ft===n.UNSIGNED_SHORT_4_4_4_4&&(O=n.RGBA4),ft===n.UNSIGNED_SHORT_5_5_5_1&&(O=n.RGB5_A1)}return(O===n.R16F||O===n.R32F||O===n.RG16F||O===n.RG32F||O===n.RGBA16F||O===n.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function g(G,I){let ft;return G?I===null||I===Rs||I===$o?ft=n.DEPTH24_STENCIL8:I===Ui?ft=n.DEPTH32F_STENCIL8:I===il&&(ft=n.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Rs||I===$o?ft=n.DEPTH_COMPONENT24:I===Ui?ft=n.DEPTH_COMPONENT32F:I===il&&(ft=n.DEPTH_COMPONENT16),ft}function S(G,I){return w(G)===!0||G.isFramebufferTexture&&G.minFilter!==Cn&&G.minFilter!==mi?Math.log2(Math.max(I.width,I.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?I.mipmaps.length:1}function A(G){let I=new WeakRef(G);i.get(G).__ref=I,f.add(I),y.register(G,I,I)}function T(G){let I=i.get(G).__ref;I!==void 0&&(f.delete(I),y.unregister(I))}function L(G){H(G.target)}function B(G){X(G.target)}function H(G){G.removeEventListener("dispose",L),T(G),rt(G),G.isVideoTexture&&h.delete(G),G.isHTMLTexture&&p.delete(G)}function X(G){G.removeEventListener("dispose",B),T(G),gt(G)}function Z(){for(let G of f){let I=G.deref();I!==void 0&&(I.isRenderTarget===!0?X(I):H(I))}f.clear(),p.clear()}function rt(G){let I=i.get(G);if(I.__webglInit===void 0)return;let ft=G.source,At=u.get(ft);if(At){let wt=At[I.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&J(G),Object.keys(At).length===0&&u.delete(ft)}i.remove(G)}function J(G){let I=i.get(G);n.deleteTexture(I.__webglTexture);let ft=G.source,At=u.get(ft);delete At[I.__cacheKey],o.memory.textures--}function gt(G){let I=i.get(G);I.__depthDisposeCallback&&I.__depthDisposeCallback();let ft=G.depthTexture;if(ft&&ft.renderTarget===G&&H(ft),G.isWebGLCubeRenderTarget)for(let wt=0;wt<6;wt++){if(Array.isArray(I.__webglFramebuffer[wt]))for(let Nt=0;Nt<I.__webglFramebuffer[wt].length;Nt++)n.deleteFramebuffer(I.__webglFramebuffer[wt][Nt]);else n.deleteFramebuffer(I.__webglFramebuffer[wt]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[wt])}else{if(Array.isArray(I.__webglFramebuffer))for(let wt=0;wt<I.__webglFramebuffer.length;wt++)n.deleteFramebuffer(I.__webglFramebuffer[wt]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let wt=0;wt<I.__webglColorRenderbuffer.length;wt++)I.__webglColorRenderbuffer[wt]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[wt]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let At=G.textures;for(let wt=0,Nt=At.length;wt<Nt;wt++){let Ut=i.get(At[wt]);Ut.__webglTexture&&(n.deleteTexture(Ut.__webglTexture),o.memory.textures--),i.remove(At[wt])}i.remove(G)}let N=0;function k(){N=0}function nt(){return N}function R(G){N=G}function j(){let G=N;return G>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,G}function q(G){let I=[];return I.push(G.wrapS),I.push(G.wrapT),I.push(G.wrapR||0),I.push(G.magFilter),I.push(G.minFilter),I.push(G.anisotropy),I.push(G.internalFormat),I.push(G.format),I.push(G.type),I.push(G.generateMipmaps),I.push(G.mipmapsAutoUpdate),I.push(G.premultiplyAlpha),I.push(G.flipY),I.push(G.unpackAlignment),I.push(G.colorSpace),I.join()}function Q(G,I){let ft=i.get(G);if(G.isVideoTexture&&on(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&ft.__version!==G.version){let At=G.image;if(At===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{It(ft,G,I);return}}else G.isExternalTexture&&(ft.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,ft.__webglTexture,n.TEXTURE0+I)}function vt(G,I){let ft=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ft.__version!==G.version){It(ft,G,I);return}else G.isExternalTexture&&(ft.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,ft.__webglTexture,n.TEXTURE0+I)}function ut(G,I){let ft=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ft.__version!==G.version){It(ft,G,I);return}e.bindTexture(n.TEXTURE_3D,ft.__webglTexture,n.TEXTURE0+I)}function pt(G,I){let ft=i.get(G);if(G.version>0&&ft.__version!==G.version){Bt(ft,G,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,ft.__webglTexture,n.TEXTURE0+I)}let Mt={[qs]:n.REPEAT,[$s]:n.CLAMP_TO_EDGE,[Qu]:n.MIRRORED_REPEAT},Rt={[Cn]:n.NEAREST,[Rf]:n.NEAREST_MIPMAP_NEAREST,[km]:n.NEAREST_MIPMAP_LINEAR,[mi]:n.LINEAR,[q1]:n.LINEAR_MIPMAP_NEAREST,[Wo]:n.LINEAR_MIPMAP_LINEAR},Tt={[K1]:n.NEVER,[qm]:n.ALWAYS,[j1]:n.LESS,[$m]:n.LEQUAL,[Q1]:n.EQUAL,[Xm]:n.GEQUAL,[ty]:n.GREATER,[ey]:n.NOTEQUAL};function Wt(G,I){let ft=I.magFilter,At=I.minFilter;if(I.type===Ui&&I.format!==Ys&&I.format!==Qs&&t.has("OES_texture_float_linear")===!1&&((ft!==Cn||At!==Cn&&At!==Rf)&&ds("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ft=Cn,At=At!==Cn&&At!==mi&&I.mipmaps.length>0?Rf:Cn),n.texParameteri(G,n.TEXTURE_WRAP_S,Mt[I.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,Mt[I.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,Mt[I.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,Rt[ft]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,Rt[At]),I.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,Tt[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Cn||I.minFilter!==km&&I.minFilter!==Wo||I.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let wt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(G,wt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function ne(G,I){let ft=!1;G.__webglInit===void 0&&(G.__webglInit=!0,I.addEventListener("dispose",L),A(I));let At=I.source,wt=u.get(At);wt===void 0&&(wt={},u.set(At,wt));let Nt=q(I);if(Nt!==G.__cacheKey){wt[Nt]===void 0&&(wt[Nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ft=!0),wt[Nt].usedTimes++;let Ut=wt[G.__cacheKey];Ut!==void 0&&(wt[G.__cacheKey].usedTimes--,Ut.usedTimes===0&&J(I)),G.__cacheKey=Nt,G.__webglTexture=wt[Nt].texture}return ft}function bt(G,I,ft){return Math.floor(Math.floor(G/ft)/I)}function Ct(G,I,ft,At){let Nt=G.updateRanges;if(Nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,ft,At,I.data);else{Nt.sort((ot,F)=>ot.start-F.start);let Ut=0;for(let ot=1;ot<Nt.length;ot++){let F=Nt[Ut],et=Nt[ot],st=F.start+F.count,at=bt(et.start,I.width,4),C=bt(F.start,I.width,4);et.start<=st+1&&at===C&&bt(et.start+et.count-1,I.width,4)===at?F.count=Math.max(F.count,et.start+et.count-F.start):(++Ut,Nt[Ut]=et)}Nt.length=Ut+1;let O=e.getParameter(n.UNPACK_ROW_LENGTH),W=e.getParameter(n.UNPACK_SKIP_PIXELS),K=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let ot=0,F=Nt.length;ot<F;ot++){let et=Nt[ot],st=Math.floor(et.start/4),at=Math.ceil(et.count/4),C=st%I.width,U=Math.floor(st/I.width),V=at,z=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,C),e.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,C,U,V,z,ft,At,I.data)}G.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,O),e.pixelStorei(n.UNPACK_SKIP_PIXELS,W),e.pixelStorei(n.UNPACK_SKIP_ROWS,K)}}function It(G,I,ft){let At=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(At=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(At=n.TEXTURE_3D);let wt=ne(G,I),Nt=I.source;e.bindTexture(At,G.__webglTexture,n.TEXTURE0+ft);let Ut=i.get(Nt);if(Nt.version!==Ut.__version||wt===!0){if(e.activeTexture(n.TEXTURE0+ft),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let z=Oe.getPrimaries(Oe.workingColorSpace),ct=I.colorSpace===Mr?null:Oe.getPrimaries(I.colorSpace),lt=I.colorSpace===Mr||z===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let W=v(I.image,!1,s.maxTextureSize);W=Qt(I,W);let K=r.convert(I.format,I.colorSpace),ot=r.convert(I.type),F=_(I.internalFormat,K,ot,I.normalized,I.colorSpace,I.isVideoTexture);Wt(At,I);let et,st=I.mipmaps,at=I.isVideoTexture!==!0,C=Ut.__version===void 0||wt===!0,U=Nt.dataReady,V=S(I,W);if(I.isDepthTexture)F=g(I.format===Qs,I.type),C&&(at?e.texStorage2D(n.TEXTURE_2D,1,F,W.width,W.height):e.texImage2D(n.TEXTURE_2D,0,F,W.width,W.height,0,K,ot,null));else if(I.isDataTexture)if(st.length>0){at&&C&&e.texStorage2D(n.TEXTURE_2D,V,F,st[0].width,st[0].height);for(let z=0,ct=st.length;z<ct;z++)et=st[z],at?U&&e.texSubImage2D(n.TEXTURE_2D,z,0,0,et.width,et.height,K,ot,et.data):e.texImage2D(n.TEXTURE_2D,z,F,et.width,et.height,0,K,ot,et.data);I.generateMipmaps=!1}else at?(C&&e.texStorage2D(n.TEXTURE_2D,V,F,W.width,W.height),U&&Ct(I,W,K,ot)):e.texImage2D(n.TEXTURE_2D,0,F,W.width,W.height,0,K,ot,W.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){at&&C&&e.texStorage3D(n.TEXTURE_2D_ARRAY,V,F,st[0].width,st[0].height,W.depth);for(let z=0,ct=st.length;z<ct;z++)if(et=st[z],I.format!==ns)if(K!==null)if(at){if(U)if(I.layerUpdates.size>0){let lt=i0(et.width,et.height,I.format,I.type);for(let ht of I.layerUpdates){let Ft=et.data.subarray(ht*lt/et.data.BYTES_PER_ELEMENT,(ht+1)*lt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,ht,et.width,et.height,1,K,Ft)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,0,et.width,et.height,W.depth,K,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,z,F,et.width,et.height,W.depth,0,et.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,0,et.width,et.height,W.depth,K,ot,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,z,F,et.width,et.height,W.depth,0,K,ot,et.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{at&&C&&e.texStorage2D(n.TEXTURE_2D,V,F,st[0].width,st[0].height);for(let z=0,ct=st.length;z<ct;z++)et=st[z],I.format!==ns?K!==null?at?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,z,0,0,et.width,et.height,K,et.data):e.compressedTexImage2D(n.TEXTURE_2D,z,F,et.width,et.height,0,et.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?U&&e.texSubImage2D(n.TEXTURE_2D,z,0,0,et.width,et.height,K,ot,et.data):e.texImage2D(n.TEXTURE_2D,z,F,et.width,et.height,0,K,ot,et.data)}else if(I.isDataArrayTexture)if(at){if(C&&e.texStorage3D(n.TEXTURE_2D_ARRAY,V,F,W.width,W.height,W.depth),U)if(I.layerUpdates.size>0){let z=i0(W.width,W.height,I.format,I.type);for(let ct of I.layerUpdates){let lt=W.data.subarray(ct*z/W.data.BYTES_PER_ELEMENT,(ct+1)*z/W.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,W.width,W.height,1,K,ot,lt)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,K,ot,W.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,F,W.width,W.height,W.depth,0,K,ot,W.data);else if(I.isData3DTexture)at?(C&&e.texStorage3D(n.TEXTURE_3D,V,F,W.width,W.height,W.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,K,ot,W.data)):e.texImage3D(n.TEXTURE_3D,0,F,W.width,W.height,W.depth,0,K,ot,W.data);else if(I.isFramebufferTexture){if(C)if(at)e.texStorage2D(n.TEXTURE_2D,V,F,W.width,W.height);else{let z=W.width,ct=W.height;for(let lt=0;lt<V;lt++)e.texImage2D(n.TEXTURE_2D,lt,F,z,ct,0,K,ot,null),z>>=1,ct>>=1}}else if(I.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let z=n.canvas;if(z.getAttribute("content")!=="drawable"&&z.setAttribute("content","drawable"),W.hasAttribute("drawable")||W.setAttribute("drawable",""),W.parentNode!==z){z.appendChild(W),p.add(I),z.onpaint=Ft=>{let kt=Ft.changedElements;for(let re of p)kt.includes(re.image)&&(re.needsUpdate=!0)},z.requestPaint();return}let ct;try{ct=z.getElementImageDefaultSize(W)}catch(Ft){if(Ft.name!=="InvalidStateError")throw Ft;z.requestPaint();return}let lt=Math.ceil(ct.width),ht=Math.ceil(ct.height);if(lt===0||ht===0)return;(C||G.__width!==lt||G.__height!==ht)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,lt,ht,0,n.RGBA,n.UNSIGNED_BYTE,null),G.__width=lt,G.__height=ht),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,W,{width:lt,height:ht}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(at&&C){let z=le(st[0]);e.texStorage2D(n.TEXTURE_2D,V,F,z.width,z.height)}for(let z=0,ct=st.length;z<ct;z++)et=st[z],at?U&&e.texSubImage2D(n.TEXTURE_2D,z,0,0,K,ot,et):e.texImage2D(n.TEXTURE_2D,z,F,K,ot,et);I.generateMipmaps=!1}else if(at){if(C){let z=le(W);e.texStorage2D(n.TEXTURE_2D,V,F,z.width,z.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,K,ot,W)}else e.texImage2D(n.TEXTURE_2D,0,F,K,ot,W);w(I)&&I.mipmapsAutoUpdate===!0&&M(At),Ut.__version=Nt.version,I.onUpdate&&I.onUpdate(I)}G.__version=I.version}function Bt(G,I,ft){if(I.image.length!==6)return;let At=ne(G,I),wt=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+ft);let Nt=i.get(wt);if(wt.version!==Nt.__version||At===!0){e.activeTexture(n.TEXTURE0+ft);let Ut=Oe.getPrimaries(Oe.workingColorSpace),O=I.colorSpace===Mr?null:Oe.getPrimaries(I.colorSpace),W=I.colorSpace===Mr||Ut===O?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let K=I.isCompressedTexture||I.image[0].isCompressedTexture,ot=I.image[0]&&I.image[0].isDataTexture,F=[];for(let ht=0;ht<6;ht++)!K&&!ot?F[ht]=v(I.image[ht],!0,s.maxCubemapSize):F[ht]=ot?I.image[ht].image:I.image[ht],F[ht]=Qt(I,F[ht]);let et=F[0],st=r.convert(I.format,I.colorSpace),at=r.convert(I.type),C=_(I.internalFormat,st,at,I.normalized,I.colorSpace),U=I.isVideoTexture!==!0,V=Nt.__version===void 0||At===!0,z=wt.dataReady,ct=S(I,et);Wt(n.TEXTURE_CUBE_MAP,I);let lt;if(I.isDepthTexture){if(C=g(I.format===Qs,I.type),V)if(U)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,C,et.width,et.height);else for(let ht=0;ht<6;ht++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,C,et.width,et.height,0,st,at,null)}else if(K){U&&V&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ct,C,et.width,et.height);for(let ht=0;ht<6;ht++){lt=F[ht].mipmaps;for(let Ft=0;Ft<lt.length;Ft++){let kt=lt[Ft];I.format!==ns?st!==null?U?z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft,0,0,kt.width,kt.height,st,kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft,C,kt.width,kt.height,0,kt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft,0,0,kt.width,kt.height,st,at,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft,C,kt.width,kt.height,0,st,at,kt.data)}}}else{if(lt=I.mipmaps,U&&V){lt.length>0&&ct++;let ht=le(F[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ct,C,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(ot){U?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,F[ht].width,F[ht].height,st,at,F[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,C,F[ht].width,F[ht].height,0,st,at,F[ht].data);for(let Ft=0;Ft<lt.length;Ft++){let re=lt[Ft].image[ht].image;U?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft+1,0,0,re.width,re.height,st,at,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft+1,C,re.width,re.height,0,st,at,re.data)}}else{U?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,st,at,F[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,C,st,at,F[ht]);for(let Ft=0;Ft<lt.length;Ft++){let kt=lt[Ft];U?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft+1,0,0,st,at,kt.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ft+1,C,st,at,kt.image[ht])}}}w(I)&&I.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Nt.__version=wt.version,I.onUpdate&&I.onUpdate(I)}G.__version=I.version}function Dt(G,I,ft,At,wt,Nt){let Ut=r.convert(ft.format,ft.colorSpace),O=r.convert(ft.type),W=_(ft.internalFormat,Ut,O,ft.normalized,ft.colorSpace),K=i.get(I),ot=i.get(ft);if(ot.__renderTarget=I,!K.__hasExternalTextures){let F=Math.max(1,I.width>>Nt),et=Math.max(1,I.height>>Nt);wt===n.TEXTURE_3D||wt===n.TEXTURE_2D_ARRAY?e.texImage3D(wt,Nt,W,F,et,I.depth,0,Ut,O,null):e.texImage2D(wt,Nt,W,F,et,0,Ut,O,null)}e.bindFramebuffer(n.FRAMEBUFFER,G),Ot(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,wt,ot.__webglTexture,0,ke(I)):(wt===n.TEXTURE_2D||wt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,At,wt,ot.__webglTexture,Nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(G,I,ft){if(n.bindRenderbuffer(n.RENDERBUFFER,G),I.depthBuffer){let At=I.depthTexture,wt=At&&At.isDepthTexture?At.type:null,Nt=g(I.stencilBuffer,wt),Ut=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ot(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(I),Nt,I.width,I.height):ft?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(I),Nt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,G)}else{let At=I.textures;for(let wt=0;wt<At.length;wt++){let Nt=At[wt],Ut=r.convert(Nt.format,Nt.colorSpace),O=r.convert(Nt.type),W=_(Nt.internalFormat,Ut,O,Nt.normalized,Nt.colorSpace);Ot(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(I),W,I.width,I.height):ft?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(I),W,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,W,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt(G,I,ft){let At=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,G),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let wt=i.get(I.depthTexture);wt.__renderTarget=I;let Nt=At?I.depthTexture.image[0]:I.depthTexture.image;(!wt.__webglTexture||Nt.width!==I.width||Nt.height!==I.height)&&(Nt.width=I.width,Nt.height=I.height,I.depthTexture.needsUpdate=!0),At?pt(I.depthTexture,0):Q(I.depthTexture,0);let Ut=wt.__webglTexture,O=ke(I),W=At?n.TEXTURE_CUBE_MAP_POSITIVE_X+ft:n.TEXTURE_2D,K=I.depthTexture.format===Qs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===Ys)Ot(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,W,Ut,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,K,W,Ut,0);else if(I.depthTexture.format===Qs)Ot(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,W,Ut,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,K,W,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(G){let I=i.get(G),ft=G.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==G.depthTexture){let At=G.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),At){let wt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,At.removeEventListener("dispose",wt)};At.addEventListener("dispose",wt),I.__depthDisposeCallback=wt}I.__boundDepthTexture=At}if(G.depthTexture&&!I.__autoAllocateDepthBuffer)if(ft)for(let At=0;At<6;At++)qt(I.__webglFramebuffer[At],G,At);else G.texture.mipmaps.length>0?qt(I.__webglFramebuffer[0],G,0):qt(I.__webglFramebuffer,G,0);else if(ft){I.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[At]),I.__webglDepthbuffer[At]===void 0)I.__webglDepthbuffer[At]=n.createRenderbuffer(),ae(I.__webglDepthbuffer[At],G,!1);else{let wt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=I.__webglDepthbuffer[At];n.bindRenderbuffer(n.RENDERBUFFER,Nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,Nt)}}else if(G.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),ae(I.__webglDepthbuffer,G,!1);else{let wt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,Nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(G,I,ft){let At=i.get(G);I!==void 0&&Dt(At.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ft!==void 0&&ie(G)}function Re(G){let I=G.texture,ft=i.get(G),At=i.get(I);G.addEventListener("dispose",B),A(G);let wt=G.textures,Nt=G.isWebGLCubeRenderTarget===!0,Ut=wt.length>1;if(Ut||(At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture()),At.__version=I.version,o.memory.textures++),Nt){ft.__webglFramebuffer=[];for(let O=0;O<6;O++)if(I.mipmaps.length>0){ft.__webglFramebuffer[O]=[];for(let W=0;W<I.mipmaps.length;W++)ft.__webglFramebuffer[O][W]=n.createFramebuffer()}else ft.__webglFramebuffer[O]=n.createFramebuffer()}else{if(I.mipmaps.length>0){ft.__webglFramebuffer=[];for(let O=0;O<I.mipmaps.length;O++)ft.__webglFramebuffer[O]=n.createFramebuffer()}else ft.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let O=0,W=wt.length;O<W;O++){let K=i.get(wt[O]);K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture(),o.memory.textures++)}if(G.samples>0&&Ot(G)===!1){ft.__webglMultisampledFramebuffer=n.createFramebuffer(),ft.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer);for(let O=0;O<wt.length;O++){let W=wt[O];ft.__webglColorRenderbuffer[O]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ft.__webglColorRenderbuffer[O]);let K=r.convert(W.format,W.colorSpace),ot=r.convert(W.type),F=_(W.internalFormat,K,ot,W.normalized,W.colorSpace,G.isXRRenderTarget===!0),et=ke(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,F,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,ft.__webglColorRenderbuffer[O])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(ft.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(ft.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(n.TEXTURE_CUBE_MAP,At.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,I);for(let O=0;O<6;O++)if(I.mipmaps.length>0)for(let W=0;W<I.mipmaps.length;W++)Dt(ft.__webglFramebuffer[O][W],G,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,W);else Dt(ft.__webglFramebuffer[O],G,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);w(I)?M(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let O=0,W=wt.length;O<W;O++){let K=wt[O],ot=i.get(K),F=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(F=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(F,ot.__webglTexture),Wt(F,K),Dt(ft.__webglFramebuffer,G,K,n.COLOR_ATTACHMENT0+O,F,0),w(K)&&M(F)}e.unbindTexture()}else{let O=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(O=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,At.__webglTexture),Wt(O,I),I.mipmaps.length>0)for(let W=0;W<I.mipmaps.length;W++)Dt(ft.__webglFramebuffer[W],G,I,n.COLOR_ATTACHMENT0,O,W);else Dt(ft.__webglFramebuffer,G,I,n.COLOR_ATTACHMENT0,O,0);w(I)?M(O):I.mipmaps.length>0&&n.texParameteri(O,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}G.depthBuffer&&ie(G)}function tt(G){let I=G.textures;for(let ft=0,At=I.length;ft<At;ft++){let wt=I[ft];if(w(wt)&&wt.mipmapsAutoUpdate===!0){let Nt=E(G),Ut=i.get(wt).__webglTexture;e.bindTexture(Nt,Ut),M(Nt),e.unbindTexture()}}}let $e=[];function Me(G){if(G.samples>0){if(Ot(G)===!1){let I=G.textures,ft=G.width,At=G.height,wt=n.COLOR_BUFFER_BIT,Nt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(G),O=I.length>1;if(O)for(let K=0;K<I.length;K++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let K=0;K<I.length;K++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(wt|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(wt|=n.STENCIL_BUFFER_BIT)),O){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[K]);let ot=i.get(I[K]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,ft,At,0,0,ft,At,wt,n.NEAREST),l===!0&&($e.length=0,$e.push(n.COLOR_ATTACHMENT0+K),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&$e.push(Nt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),O)for(let K=0;K<I.length;K++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[K]);let ot=i.get(I[K]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&l){let I=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function ke(G){return Math.min(s.maxSamples,G.samples)}function Ot(G){let I=i.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function on(G){let I=o.render.frame;h.get(G)!==I&&(h.set(G,I),G.update())}function Qt(G,I){let ft=G.colorSpace,At=G.format,wt=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||ft!==Po&&ft!==Mr&&(Oe.getTransfer(ft)===tn?(At!==ns||wt!==Zi)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",ft)),I}function le(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=k,this.getTextureUnits=nt,this.setTextureUnits=R,this.setTexture2D=Q,this.setTexture2DArray=vt,this.setTexture3D=ut,this.setTextureCube=pt,this.rebindTextures=Ae,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Ot,this.dispose=Z}function t3(n,t){function e(i,s=Mr){let r,o=Oe.getTransfer(s);if(i===Zi)return n.UNSIGNED_BYTE;if(i===If)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bm)return n.BYTE;if(i===zm)return n.SHORT;if(i===il)return n.UNSIGNED_SHORT;if(i===Cf)return n.INT;if(i===Rs)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===Vm)return n.ALPHA;if(i===Wm)return n.RGB;if(i===ns)return n.RGBA;if(i===Ys)return n.DEPTH_COMPONENT;if(i===Qs)return n.DEPTH_STENCIL;if(i===Lf)return n.RED;if(i===Df)return n.RED_INTEGER;if(i===co)return n.RG;if(i===Nf)return n.RG_INTEGER;if(i===Ff)return n.RGBA_INTEGER;if(i===Xc||i===qc||i===Yc||i===Zc)if(o===tn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Of||i===Uf||i===kf||i===Bf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Of)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zf||i===Hf||i===Gf||i===Vf||i===Wf||i===Jc||i===$f)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zf||i===Hf)return o===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gf)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vf)return r.COMPRESSED_R11_EAC;if(i===Wf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Jc)return r.COMPRESSED_RG11_EAC;if(i===$f)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xf||i===qf||i===Yf||i===Zf||i===Jf||i===Kf||i===jf||i===Qf||i===td||i===ed||i===nd||i===id||i===sd||i===rd)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xf)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qf)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yf)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zf)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jf)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kf)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jf)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qf)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===td)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ed)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nd)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===id)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sd)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rd)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===od||i===ad||i===ld)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===od)return o===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ad)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ld)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cd||i===hd||i===Kc||i===ud)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===cd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ud)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$o?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var e3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n3=`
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

}`,d0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new xc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new kn({vertexShader:e3,fragmentShader:n3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},p0=class extends Zs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,d=null,u=null,f=null,y=typeof XRWebGLBinding<"u",m=new d0,x={},v=e.getContextAttributes(),w=null,M=null,E=[],_=[],g=new Et,S=null,A=null,T=new Ei;T.viewport=new mn;let L=new Ei;L.viewport=new mn;let B=[T,L],H=new Tf,X=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=E[q];return Q===void 0&&(Q=new $a,E[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=E[q];return Q===void 0&&(Q=new $a,E[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=E[q];return Q===void 0&&(Q=new $a,E[q]=Q),Q.getHandSpace()};function rt(q){let Q=_.indexOf(q.inputSource);if(Q===-1)return;let vt=E[Q];vt!==void 0&&(vt.update(q.inputSource,q.frame,c||o),vt.dispatchEvent({type:q.type,data:q.inputSource}))}function J(){s.removeEventListener("select",rt),s.removeEventListener("selectstart",rt),s.removeEventListener("selectend",rt),s.removeEventListener("squeeze",rt),s.removeEventListener("squeezestart",rt),s.removeEventListener("squeezeend",rt),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",gt);for(let q=0;q<E.length;q++){let Q=_[q];Q!==null&&(_[q]=null,E[q].disconnect(Q))}X=null,Z=null,m.reset();for(let q in x)delete x[q];if(t.setRenderTarget(w),u=null,d=null,p=null,s=null,M=null,j.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),A!==null){let q=A.camera;q.fov=A.fov,q.zoom=A.zoom,q.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",rt),s.addEventListener("selectstart",rt),s.addEventListener("selectend",rt),s.addEventListener("squeeze",rt),s.addEventListener("squeezestart",rt),s.addEventListener("squeezeend",rt),s.addEventListener("end",J),s.addEventListener("inputsourceschange",gt),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,ut=null,pt=null;v.depth&&(pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?Qs:Ys,ut=v.stencil?$o:Rs);let Mt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new In(d.textureWidth,d.textureHeight,{format:ns,type:Zi,depthTexture:new xr(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new In(u.framebufferWidth,u.framebufferHeight,{format:ns,type:Zi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function gt(q){for(let Q=0;Q<q.removed.length;Q++){let vt=q.removed[Q],ut=_.indexOf(vt);ut>=0&&(_[ut]=null,E[ut].disconnect(vt))}for(let Q=0;Q<q.added.length;Q++){let vt=q.added[Q],ut=_.indexOf(vt);if(ut===-1){for(let Mt=0;Mt<E.length;Mt++)if(Mt>=_.length){_.push(vt),ut=Mt;break}else if(_[Mt]===null){_[Mt]=vt,ut=Mt;break}if(ut===-1)break}let pt=E[ut];pt&&pt.connect(vt)}}function N(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Q=q.near,vt=q.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),H.near=L.near=T.near=Q,H.far=L.far=T.far=vt,(X!==H.near||Z!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),X=H.near,Z=H.far),H.layers.mask=q.layers.mask|6,T.layers.mask=H.layers.mask&-5,L.layers.mask=H.layers.mask&-3;let ut=q.parent,pt=H.cameras;N(H,ut);for(let Mt=0;Mt<pt.length;Mt++)N(pt[Mt],ut);H.projectionMatrix.copy(T.projectionMatrix),H.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&q.isPerspectiveCamera&&(A={camera:q,fov:q.fov,zoom:q.zoom}),k(q,H,ut)};function k(q,Q,vt){vt===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(vt.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Lo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(q){return x[q]};let nt=null;function R(q,Q){if(h=Q.getViewerPose(c||o),f=Q,h!==null){let vt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let ut=!1;vt.length!==H.cameras.length&&(H.cameras.length=0,ut=!0);for(let Tt=0;Tt<vt.length;Tt++){let Wt=vt[Tt],ne=null;if(u!==null)ne=u.getViewport(Wt);else{let Ct=p.getViewSubImage(d,Wt);ne=Ct.viewport,Tt===0&&(t.setRenderTargetTextures(M,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(M))}let bt=B[Tt];bt===void 0&&(bt=new Ei,bt.layers.enable(Tt),bt.viewport=new mn,B[Tt]=bt),bt.matrix.fromArray(Wt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Wt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(ne.x,ne.y,ne.width,ne.height),Tt===0&&(H.matrix.copy(bt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ut===!0&&H.cameras.push(bt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=i.getBinding();let Tt=p.getDepthInformation(vt[0]);Tt&&Tt.isValid&&Tt.texture&&m.init(Tt,s.renderState)}if(pt&&pt.includes("camera-access")&&y){t.state.unbindTexture(),p=i.getBinding();for(let Tt=0;Tt<vt.length;Tt++){let Wt=vt[Tt].camera;if(Wt){let ne=x[Wt];ne||(ne=new xc,x[Wt]=ne);let bt=p.getCameraImage(Wt);ne.sourceTexture=bt}}}}for(let vt=0;vt<E.length;vt++){let ut=_[vt],pt=E[vt];ut!==null&&pt!==void 0&&pt.update(ut,Q,c||o)}nt&&nt(q,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),f=null}let j=new Fy;j.setAnimationLoop(R),this.setAnimationLoop=function(q){nt=q},this.dispose=function(){}}},i3=new je,$y=new be;$y.set(-1,0,0,0,1,0,0,0,1);function s3(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,t0(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,v,w,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),p(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&u(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),f(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),y(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,v,w):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Pn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Pn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=t.get(x),w=v.envMap,M=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(i3.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($y),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=w*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function p(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function u(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Pn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let v=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function r3(n,t,e,i){let s={},r={};function o(v,w){let M=w.program;i.uniformBlockBinding(v,M,s[v.id])}function a(v,w){let M=s[v.id];M===void 0&&(f(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let E=w.program;i.updateUBOMapping(v,E);let _=t.render.frame;r[v.id]!==_&&(c(v),r[v.id]=_)}function l(v){let w=n.createBuffer(),M=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],M=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let _=0,g=M.length;_<g;_++){let S=M[_];if(Array.isArray(S))for(let A=0,T=S.length;A<T;A++)h(S[A],_,A,E);else h(S,_,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,w,M,E){if(d(v,w,M,E)===!0){let _=v.__offset,g=v.value;if(Array.isArray(g)){let S=0;for(let A=0;A<g.length;A++){let T=g[A],L=y(T,!0);p(T,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,v.__data)}}function p(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function d(v,w,M,E){let _=v.value,g=w+"_"+M;if(Array.isArray(_)){E[g]===void 0&&(E[g]=[]);let S=E[g],A=!1;for(let T=0;T<_.length;T++)u(_[T],S,T)===!0&&(A=!0);return A}return u(_,E,g)}function u(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{let E=w[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function f(v){let w=v.uniforms,M=0,E=16;for(let g=0,S=w.length;g<S;g++){let A=Array.isArray(w[g])?w[g]:[w[g]];for(let T=0,L=A.length;T<L;T++){let B=A[T],H=Array.isArray(B.value)?B.value:[B.value],X=Array.isArray(w[g])||Array.isArray(B.value),Z=M;for(let J=0,gt=H.length;J<gt;J++){let N=H[J],k=y(N,X),nt=M%E,R=nt%k.boundary,j=nt+R;M+=R,j!==0&&E-j<k.storage&&(M+=E-j),J===0&&(Z=M),M+=k.storage}let rt=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new rt((M-Z)/Float32Array.BYTES_PER_ELEMENT),B.__offset=Z}}let _=M%E;return _>0&&(M+=E-_),v.__size=M,v.__cache={},this}function y(v,w){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let w=v.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var o3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tr=null;function a3(){return tr===null&&(tr=new Fo(o3,16,16,co,zn),tr.name="DFG_LUT",tr.minFilter=mi,tr.magFilter=mi,tr.wrapS=$s,tr.wrapT=$s,tr.generateMipmaps=!1,tr.needsUpdate=!0),tr}var xd=class{constructor(t={}){let{canvas:e=ny(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Zi}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let y=u,m=new Set([Ff,Nf,Df]),x=new Set([Zi,Rs,il,$o,If,Pf]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,_=null,g=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=js,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,L=!1,B=null,H=null,X=null,Z=null;this._outputColorSpace=Nn;let rt=0,J=0,gt=null,N=-1,k=null,nt=new mn,R=new mn,j=null,q=new St(0),Q=0,vt=e.width,ut=e.height,pt=1,Mt=null,Rt=null,Tt=new mn(0,0,vt,ut),Wt=new mn(0,0,vt,ut),ne=!1,bt=new jr,Ct=new rf,It=!1,Bt=!1,Dt=new je,ae=new Y,qt=new mn,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function Re(){return gt===null?pt:1}let tt=i;function $e(D,it){return e.getContext(D,it)}let Me,ke,Ot,on,Qt,le,G,I,ft,At,wt,Nt,Ut,O,W,K,ot,F,et,st,at,C,U;try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),tt===null){let it="webgl2";if(tt=$e(it,D),tt===null)throw $e(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}V()}catch(D){throw e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),fe("WebGLRenderer: "+D.message),D}function V(){Me=new yT(tt),Me.init(),at=new t3(tt,Me),ke=new aT(tt,Me,t,at),Ot=new jA(tt,Me),ke.reversedDepthBuffer&&d&&Ot.buffers.depth.setReversed(!0),H=tt.createFramebuffer(),X=tt.createFramebuffer(),Z=tt.createFramebuffer(),on=new MT(tt),Qt=new kA,le=new QA(tt,Me,Ot,Qt,ke,at,on),G=new xT(T),I=new _w(tt),C=new rT(tt,I),ft=new vT(tt,I,on,C),At=new ST(tt,ft,I,C,on),F=new bT(tt,ke,le),W=new lT(Qt),wt=new UA(T,G,Me,ke,C,W),Nt=new s3(T,Qt),Ut=new zA,O=new XA(Me),ot=new sT(T,G,Ot,At,f,l),K=new KA(T,At,ke),U=new r3(tt,on,ke,Ot),et=new oT(tt,Me,on),st=new _T(tt,Me,on),on.programs=wt.programs,T.capabilities=ke,T.extensions=Me,T.properties=Qt,T.renderLists=Ut,T.shadowMap=K,T.state=Ot,T.info=on}y!==Zi&&(A=new ET(y,e.width,e.height,a,s,r));let z=new p0(T,tt);this.xr=z,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let D=Me.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Me.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(D){D===void 0||D===pt||(pt=D,this.setSize(vt,ut,!1))},this.getSize=function(D){return D.set(vt,ut)},this.setSize=function(D,it,_t=!0){if(z.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=D,ut=it,e.width=Math.floor(D*pt),e.height=Math.floor(it*pt),_t===!0&&(e.style.width=D+"px",e.style.height=it+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,D,it)},this.getDrawingBufferSize=function(D){return D.set(vt*pt,ut*pt).floor()},this.setDrawingBufferSize=function(D,it,_t){vt=D,ut=it,pt=_t,e.width=Math.floor(D*_t),e.height=Math.floor(it*_t),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,D,it)},this.setEffects=function(D){if(y===Zi){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let it=0;it<D.length;it++)if(D[it].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(nt)},this.getViewport=function(D){return D.copy(Tt)},this.setViewport=function(D,it,_t,dt){D.isVector4?Tt.set(D.x,D.y,D.z,D.w):Tt.set(D,it,_t,dt),Ot.viewport(nt.copy(Tt).multiplyScalar(Re()).round())},this.getScissor=function(D){return D.copy(Wt)},this.setScissor=function(D,it,_t,dt){D.isVector4?Wt.set(D.x,D.y,D.z,D.w):Wt.set(D,it,_t,dt),Ot.scissor(R.copy(Wt).multiplyScalar(Re()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(D){Ot.setScissorTest(ne=D)},this.setOpaqueSort=function(D){Mt=D},this.setTransparentSort=function(D){Rt=D},this.getClearColor=function(D){return D.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(D=!0,it=!0,_t=!0){let dt=0;if(D){let mt=!1;if(gt!==null){let Ht=gt.texture.format;mt=m.has(Ht)}if(mt){let Ht=gt.texture.type,Kt=x.has(Ht),Gt=ot.getClearColor(),Yt=ot.getClearAlpha(),oe=Gt.r,ye=Gt.g,Ge=Gt.b;Kt?(v[0]=oe,v[1]=ye,v[2]=Ge,v[3]=Yt,tt.clearBufferuiv(tt.COLOR,0,v)):(w[0]=oe,w[1]=ye,w[2]=Ge,w[3]=Yt,tt.clearBufferiv(tt.COLOR,0,w))}else dt|=tt.COLOR_BUFFER_BIT}it&&(dt|=tt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(dt|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),dt!==0&&tt.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),B=D},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),A!==null&&A.dispose(),ot.dispose(),Ut.dispose(),O.dispose(),le.dispose(),Qt.dispose(),G.dispose(),At.dispose(),ft.dispose(),C.dispose(),U.dispose(),wt.dispose(),z.dispose(),z.removeEventListener("sessionstart",$n),z.removeEventListener("sessionend",Fn),Tn.stop()};function ct(D){D.preventDefault(),uc("WebGLRenderer: Context Lost."),L=!0}function lt(){uc("WebGLRenderer: Context Restored."),L=!1;let D=on.autoReset,it=K.enabled,_t=K.autoUpdate,dt=K.needsUpdate,mt=K.type;V(),on.autoReset=D,K.enabled=it,K.autoUpdate=_t,K.needsUpdate=dt,K.type=mt}function ht(D){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ft(D){let it=D.target;it.removeEventListener("dispose",Ft),kt(it)}function kt(D){re(D),Qt.remove(D)}function re(D){let it=Qt.get(D).programs;it!==void 0&&(it.forEach(function(_t){wt.releaseProgram(_t)}),(D.isShaderMaterial||D.isNodeMaterial)&&wt.releaseShaderCache(D))}this.renderBufferDirect=function(D,it,_t,dt,mt,Ht){it===null&&(it=ie);let Kt=mt.isMesh&&mt.matrixWorld.determinantAffine()<0,Gt=Xl(D,it,_t,dt,mt);Ot.setMaterial(dt,Kt);let Yt=_t.index,oe=1;if(dt.wireframe===!0){if(Yt=ft.getWireframeAttribute(_t),Yt===void 0)return;oe=2}let ye=_t.drawRange,Ge=_t.attributes.position,te=ye.start*oe,Fe=(ye.start+ye.count)*oe;Ht!==null&&(te=Math.max(te,Ht.start*oe),Fe=Math.min(Fe,(Ht.start+Ht.count)*oe)),Yt!==null?(te=Math.max(te,0),Fe=Math.min(Fe,Yt.count)):Ge!=null&&(te=Math.max(te,0),Fe=Math.min(Fe,Ge.count));let Dn=Fe-te;if(Dn<0||Dn===1/0)return;C.setup(mt,dt,Gt,_t,Yt);let yn,pn=et;if(Yt!==null&&(yn=I.get(Yt),pn=st,pn.setIndex(yn)),mt.isMesh)dt.wireframe===!0?(Ot.setLineWidth(dt.wireframeLinewidth*Re()),pn.setMode(tt.LINES)):pn.setMode(tt.TRIANGLES);else if(mt.isLine){let Mi=dt.linewidth;Mi===void 0&&(Mi=1),Ot.setLineWidth(Mi*Re()),mt.isLineSegments?pn.setMode(tt.LINES):mt.isLineLoop?pn.setMode(tt.LINE_LOOP):pn.setMode(tt.LINE_STRIP)}else mt.isPoints?pn.setMode(tt.POINTS):mt.isSprite&&pn.setMode(tt.TRIANGLES);if(mt.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))pn.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else{let Mi=mt._multiDrawStarts,jt=mt._multiDrawCounts,Di=mt._multiDrawCount,sn=Yt?I.get(Yt).bytesPerElement:1,wo=Qt.get(dt).currentProgram.getUniforms();for(let bi=0;bi<Di;bi++)wo.setValue(tt,"_gl_DrawID",bi),pn.render(Mi[bi]/sn,jt[bi])}else if(mt.isInstancedMesh)pn.renderInstances(te,Dn,mt.count);else if(_t.isInstancedBufferGeometry){let Mi=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,jt=Math.min(_t.instanceCount,Mi);pn.renderInstances(te,Dn,jt)}else pn.render(te,Dn)};function qe(D,it,_t,dt){B!==null&&D.isNodeMaterial&&B.setObject(dt,D),It===!0&&W.setState(D,_t,!1),D.transparent===!0&&D.side===Be&&D.forceSinglePass===!1?(D.side=Pn,D.needsUpdate=!0,wn(D,it,dt),D.side=oo,D.needsUpdate=!0,wn(D,it,dt),D.side=Be):wn(D,it,dt)}this.compile=function(D,it,_t=null){_t===null&&(_t=D),B!==null&&B.renderStart(D,it,_t),_=O.get(_t),_.init(it),S.push(_),_t.traverseVisible(function(mt){mt.isLight&&mt.layers.test(it.layers)&&(_.pushLight(mt),mt.castShadow&&_.pushShadow(mt))}),D!==_t&&D.traverseVisible(function(mt){mt.isLight&&mt.layers.test(it.layers)&&(_.pushLight(mt),mt.castShadow&&_.pushShadow(mt))}),_.setupLights(),B!==null&&B.updateLights(_.state.lightsArray),Bt=this.localClippingEnabled,It=W.init(this.clippingPlanes,Bt),It===!0&&W.setGlobalState(this.clippingPlanes,it),B!==null&&K.render(_.state.shadowsArray,_t,it);let dt=new Set;return D.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let Ht=mt.material;if(Ht)if(Array.isArray(Ht))for(let Kt=0;Kt<Ht.length;Kt++){let Gt=Ht[Kt];qe(Gt,_t,it,mt),dt.add(Gt)}else qe(Ht,_t,it,mt),dt.add(Ht)}),_=S.pop(),B!==null&&B.renderEnd(),dt},this.compileAsync=function(D,it,_t=null){let dt=this.compile(D,it,_t);return new Promise(mt=>{function Ht(){if(dt.forEach(function(Kt){let Yt=Qt.get(Kt).currentProgram;(Yt===void 0||Yt.isReady())&&dt.delete(Kt)}),dt.size===0){mt(D);return}setTimeout(Ht,10)}Me.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let an=null;function pi(D){an&&an(D)}function $n(){Tn.stop()}function Fn(){Tn.start()}let Tn=new Fy;Tn.setAnimationLoop(pi),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(D){an=D,z.setAnimationLoop(D),D===null?Tn.stop():Tn.start()},z.addEventListener("sessionstart",$n),z.addEventListener("sessionend",Fn),this.render=function(D,it){if(it!==void 0&&it.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(D,it);let _t=z.enabled===!0&&z.isPresenting===!0,dt=A!==null&&(gt===null||_t)&&A.begin(T,gt);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(it),it=z.getCamera()),D.isScene===!0&&D.onBeforeRender(T,D,it,gt),_=O.get(D,S.length),_.init(it),_.state.textureUnits=le.getTextureUnits(),S.push(_),Dt.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?Ct.setFromArrayCamera(it):bt.setFromProjectionMatrix(Dt,fs,it.reversedDepth),Bt=this.localClippingEnabled,It=W.init(this.clippingPlanes,Bt),E=Ut.get(D,g.length),E.init(),g.push(E),this.info.render.frame++,z.enabled===!0&&z.isPresenting===!0){let Kt=T.xr.getDepthSensingMesh();Kt!==null&&ue(Kt,it,-1/0,T.sortObjects)}ue(D,it,0,T.sortObjects),E.finish(),B!==null&&B.updateLights(_.state.lightsArray),T.sortObjects===!0&&E.sort(Mt,Rt),Ae=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,Ae&&ot.addToRenderList(E,D),this.info.autoReset===!0&&this.info.reset(),It===!0&&W.beginShadows();let mt=_.state.shadowsArray;if(K.render(mt,D,it),It===!0&&W.endShadows(),(dt&&A.hasRenderPass())===!1){let Kt=E.opaque,Gt=E.transmissive;if(_.setupLights(),it.isArrayCamera){let Yt=it.cameras;if(Gt.length>0)for(let oe=0,ye=Yt.length;oe<ye;oe++){let Ge=Yt[oe];hn(Kt,Gt,D,Ge)}Ae&&ot.render(D);for(let oe=0,ye=Yt.length;oe<ye;oe++){let Ge=Yt[oe];me(E,D,Ge,Ge.viewport)}}else Gt.length>0&&hn(Kt,Gt,D,it),Ae&&ot.render(D),me(E,D,it)}gt!==null&&J===0&&(le.updateMultisampleRenderTarget(gt),le.updateRenderTargetMipmap(gt)),dt&&A.end(T),D.isScene===!0&&D.onAfterRender(T,D,it),C.resetDefaultState(),N=-1,k=null,S.pop(),S.length>0?(_=S[S.length-1],le.setTextureUnits(_.state.textureUnits),It===!0&&W.setGlobalState(T.clippingPlanes,_.state.camera)):_=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,B!==null&&B.renderEnd()};function ue(D,it,_t,dt){if(D.visible===!1)return;if(D.layers.test(it.layers)){if(D.isGroup)_t=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(it);else if(D.isLight)_.pushLight(D),D.castShadow&&_.pushShadow(D);else if(D.isSprite){let Kt=it.isArrayCamera?Ct:bt;if(!D.frustumCulled||D.intersectsFrustum(Kt)){dt&&qt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Dt);let Gt=At.update(D),Yt=D.material;Yt.visible&&E.push(D,Gt,Yt,_t,qt.z,null,it)}}else if(D.isMesh||D.isLine||D.isPoints){let Kt=it.isArrayCamera?Ct:bt;if(!D.frustumCulled||D.intersectsFrustum(Kt)){let Gt=At.update(D),Yt=D.material;if(dt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),qt.copy(D.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),qt.copy(Gt.boundingSphere.center)),qt.applyMatrix4(D.matrixWorld).applyMatrix4(Dt)),Array.isArray(Yt)){let oe=Gt.groups;for(let ye=0,Ge=oe.length;ye<Ge;ye++){let te=oe[ye],Fe=Yt[te.materialIndex];Fe&&Fe.visible&&E.push(D,Gt,Fe,_t,qt.z,te,it)}}else Yt.visible&&E.push(D,Gt,Yt,_t,qt.z,null,it)}}}let Ht=D.children;for(let Kt=0,Gt=Ht.length;Kt<Gt;Kt++)ue(Ht[Kt],it,_t,dt)}function me(D,it,_t,dt){let{opaque:mt,transmissive:Ht,transparent:Kt}=D;_.setupLightsView(_t),It===!0&&W.setGlobalState(T.clippingPlanes,_t),dt&&Ot.viewport(nt.copy(dt)),mt.length>0&&ln(mt,it,_t),Ht.length>0&&ln(Ht,it,_t),Kt.length>0&&ln(Kt,it,_t),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function hn(D,it,_t,dt){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[dt.id]===void 0){let te=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[dt.id]=new In(1,1,{generateMipmaps:!0,type:te?zn:Zi,minFilter:Wo,samples:Math.max(4,ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let Ht=_.state.transmissionRenderTarget[dt.id],Kt=dt.viewport||nt;Ht.setSize(Kt.z*T.transmissionResolutionScale,Kt.w*T.transmissionResolutionScale);let Gt=T.getRenderTarget(),Yt=T.getActiveCubeFace(),oe=T.getActiveMipmapLevel();T.setRenderTarget(Ht),T.getClearColor(q),Q=T.getClearAlpha(),Q<1&&T.setClearColor(16777215,.5),T.clear(),Ae&&ot.render(_t);let ye=T.toneMapping;T.toneMapping=js;let Ge=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),_.setupLightsView(dt),It===!0&&W.setGlobalState(T.clippingPlanes,dt),ln(D,_t,dt),le.updateMultisampleRenderTarget(Ht),le.updateRenderTargetMipmap(Ht),Me.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Fe=0,Dn=it.length;Fe<Dn;Fe++){let yn=it[Fe],{object:pn,geometry:Mi,material:jt,group:Di}=yn;if(jt.side===Be&&pn.layers.test(dt.layers)){let sn=jt.side;jt.side=Pn,jt.needsUpdate=!0,An(pn,_t,dt,Mi,jt,Di),jt.side=sn,jt.needsUpdate=!0,te=!0}}te===!0&&(le.updateMultisampleRenderTarget(Ht),le.updateRenderTargetMipmap(Ht))}T.setRenderTarget(Gt,Yt,oe),T.setClearColor(q,Q),Ge!==void 0&&(dt.viewport=Ge),T.toneMapping=ye}function ln(D,it,_t){let dt=it.isScene===!0?it.overrideMaterial:null;for(let mt=0,Ht=D.length;mt<Ht;mt++){let Kt=D[mt],{object:Gt,geometry:Yt,group:oe}=Kt,ye=Kt.material;ye.allowOverride===!0&&dt!==null&&(ye=dt),Gt.layers.test(_t.layers)&&An(Gt,it,_t,Yt,ye,oe)}}function An(D,it,_t,dt,mt,Ht){B!==null&&mt.isNodeMaterial&&B.setObject(D,mt),D.onBeforeRender(T,it,_t,dt,mt,Ht),D.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),mt.onBeforeRender(T,it,_t,dt,D,Ht),mt.transparent===!0&&mt.side===Be&&mt.forceSinglePass===!1?(mt.side=Pn,mt.needsUpdate=!0,T.renderBufferDirect(_t,it,dt,mt,D,Ht),mt.side=oo,mt.needsUpdate=!0,T.renderBufferDirect(_t,it,dt,mt,D,Ht),mt.side=Be):T.renderBufferDirect(_t,it,dt,mt,D,Ht),D.onAfterRender(T,it,_t,dt,mt,Ht)}function Sn(D){let it=0;for(let _t of D)_t.texture!==null&&it++;return it}function wn(D,it,_t){it.isScene!==!0&&(it=ie);let dt=Qt.get(D),mt=_.state.lights,Ht=_.state.shadowsArray,Kt=mt.state.version,Gt=wt.getParameters(D,mt.state,Ht,it,_t,_.state.lightProbeGridArray),Yt=wt.getProgramCacheKey(Gt),oe=dt.programs;dt.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?it.environment:null,dt.fog=it.fog;let ye=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;dt.envMap=G.get(D.envMap||dt.environment,ye),dt.envMapRotation=dt.environment!==null&&D.envMap===null?it.environmentRotation:D.envMapRotation,oe===void 0&&(D.addEventListener("dispose",Ft),oe=new Map,dt.programs=oe,dt.programVariants=new Map);let Ge=oe.get(Yt);if(Ge!==void 0){if(dt.currentProgram===Ge&&dt.lightsStateVersion===Kt)return Hs(D,Gt),Ge}else Gt.uniforms=wt.getUniforms(D),B!==null&&D.isNodeMaterial&&B.build(D,_t,Gt),D.onBeforeCompile(Gt,T),Ge=wt.acquireProgram(Gt,Yt),oe.set(Yt,Ge),dt.uniforms=Gt.uniforms;let te=dt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(te.clippingPlanes=W.uniform),Hs(D,Gt),dt.needsLights=Vb(D),dt.lightsStateVersion=Kt,dt.needsLights&&(te.ambientLightColor.value=mt.state.ambient,te.sunLights.value=mt.state.sun,te.sunLightShadows.value=mt.state.sunShadow,te.directionalLights.value=mt.state.directional,te.directionalLightShadows.value=mt.state.directionalShadow,te.spotLights.value=mt.state.spot,te.spotLightShadows.value=mt.state.spotShadow,te.rectAreaLights.value=mt.state.rectArea,te.ltc_1.value=mt.state.rectAreaLTC1,te.ltc_2.value=mt.state.rectAreaLTC2,te.pointLights.value=mt.state.point,te.pointLightShadows.value=mt.state.pointShadow,te.hemisphereLights.value=mt.state.hemi,te.sunShadowMatrix.value=mt.state.sunShadowMatrix,te.sunShadowCascade.value=mt.state.sunShadowCascade,te.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,te.spotLightMatrix.value=mt.state.spotLightMatrix,te.spotLightMap.value=mt.state.spotLightMap,te.pointShadowMatrix.value=mt.state.pointShadowMatrix),dt.numLightProbeGrids=Sn(_.state.lightProbeGridArray),dt.currentProgram=Ge,dt.uniformsList=null,Ge}function zs(D,it,_t,dt,mt){let Ht=Qt.get(D),Kt=Ht.currentProgram.id+","+dt+","+mt,Gt=Ht.programVariants.get(Kt);return Gt===void 0?(Gt=wn(D,it,_t),Ht.programVariants.set(Kt,Gt)):(Ht.currentProgram=Gt,Ht.uniformsList=null,Ht.outputColorSpace=dt,Ht.toneMapping=mt),Gt}function li(D){if(D.uniformsList===null){let it=D.currentProgram.getUniforms();D.uniformsList=sl.seqWithValue(it.seq,D.uniforms)}return D.uniformsList}function Hs(D,it){let _t=Qt.get(D);_t.outputColorSpace=it.outputColorSpace,_t.batching=it.batching,_t.batchingColor=it.batchingColor,_t.instancing=it.instancing,_t.instancingColor=it.instancingColor,_t.instancingMorph=it.instancingMorph,_t.skinning=it.skinning,_t.morphTargets=it.morphTargets,_t.morphNormals=it.morphNormals,_t.morphColors=it.morphColors,_t.morphTargetsCount=it.morphTargetsCount,_t.numClippingPlanes=it.numClippingPlanes,_t.numIntersection=it.numClipIntersection,_t.vertexAlphas=it.vertexAlphas,_t.vertexTangents=it.vertexTangents,_t.toneMapping=it.toneMapping}function Xl(D,it,_t,dt,mt){it.isScene!==!0&&(it=ie),le.resetTextureUnits();let Ht=it.fog,Kt=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial?it.environment:null,Gt=gt===null?T.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Oe.workingColorSpace,Yt=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial&&!dt.envMap||dt.isMeshPhongMaterial&&!dt.envMap,oe=G.get(dt.envMap||Kt,Yt),ye=dt.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,Ge=!!_t.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),te=!!_t.morphAttributes.position,Fe=!!_t.morphAttributes.normal,Dn=!!_t.morphAttributes.color,yn=js;dt.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(yn=T.toneMapping);let pn=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,Mi=pn!==void 0?pn.length:0,jt=Qt.get(dt),Di=_.state.lights;if(It===!0&&(Bt===!0||D!==k)){let _n=D===k&&dt.id===N;W.setState(dt,D,_n)}let sn=!1,wo=!1;dt.version===jt.__version?jt.needsLights&&jt.lightsStateVersion!==Di.state.version||mt.isBatchedMesh&&jt.batching===!1||!mt.isBatchedMesh&&jt.batching===!0||mt.isBatchedMesh&&jt.batchingColor===!0&&mt._colorsTexture===null||mt.isBatchedMesh&&jt.batchingColor===!1&&mt._colorsTexture!==null||mt.isInstancedMesh&&jt.instancing===!1||!mt.isInstancedMesh&&jt.instancing===!0||mt.isSkinnedMesh&&jt.skinning===!1||!mt.isSkinnedMesh&&jt.skinning===!0||mt.isInstancedMesh&&jt.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&jt.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&jt.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&jt.instancingMorph===!1&&mt.morphTexture!==null||jt.envMap!==oe||dt.fog===!0&&jt.fog!==Ht||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==W.numPlanes||jt.numIntersection!==W.numIntersection)||jt.vertexAlphas!==ye||jt.vertexTangents!==Ge||jt.morphTargets!==te||jt.morphNormals!==Fe||jt.morphColors!==Dn||jt.morphTargetsCount!==Mi||jt.numLightProbeGrids!==Sn(_.state.lightProbeGridArray)?sn=!0:(jt.outputColorSpace!==Gt||jt.toneMapping!==yn)&&(wo=!0):(sn=!0,jt.__version=dt.version);let bi=jt.currentProgram;(sn===!0||wo===!0)&&(bi=wo===!0?zs(dt,it,mt,Gt,yn):wn(dt,it,mt),B&&dt.isNodeMaterial&&B.onUpdateProgram(dt,bi,jt));let lu=!1,Xr=!1,Eo=!1,Ke=bi.getUniforms(),ci=jt.uniforms;if(Ot.useProgram(bi.program)&&(lu=!0,Xr=!0,Eo=!0),dt.id!==N&&(N=dt.id,Xr=!0),lu||k!==D){Ot.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ke.setValue(tt,"projectionMatrix",D.projectionMatrix),Ke.setValue(tt,"viewMatrix",D.matrixWorldInverse);let ei=Ke.map.cameraPosition;ei!==void 0&&ei.setValue(tt,ae.setFromMatrixPosition(D.matrixWorld)),ke.logarithmicDepthBuffer&&Ke.setValue(tt,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Ke.setValue(tt,"isOrthographic",D.isOrthographicCamera===!0),k!==D&&(k=D,Xr=!0,Eo=!0)}if(jt.needsLights&&(Di.state.sunShadowMap.length>0&&Ke.setValue(tt,"sunShadowMap",Di.state.sunShadowMap,le),Di.state.directionalShadowMap.length>0&&Ke.setValue(tt,"directionalShadowMap",Di.state.directionalShadowMap,le),Di.state.spotShadowMap.length>0&&Ke.setValue(tt,"spotShadowMap",Di.state.spotShadowMap,le),Di.state.pointShadowMap.length>0&&Ke.setValue(tt,"pointShadowMap",Di.state.pointShadowMap,le)),mt.isSkinnedMesh){Ke.setOptional(tt,mt,"bindMatrix"),Ke.setOptional(tt,mt,"bindMatrixInverse");let _n=mt.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Ke.setValue(tt,"boneTexture",_n.boneTexture,le))}mt.isBatchedMesh&&(Ke.setOptional(tt,mt,"batchingTexture"),Ke.setValue(tt,"batchingTexture",mt._matricesTexture,le),Ke.setOptional(tt,mt,"batchingIdTexture"),Ke.setValue(tt,"batchingIdTexture",mt._indirectTexture,le),Ke.setOptional(tt,mt,"batchingColorTexture"),mt._colorsTexture!==null&&Ke.setValue(tt,"batchingColorTexture",mt._colorsTexture,le));let bs=_t.morphAttributes;if((bs.position!==void 0||bs.normal!==void 0||bs.color!==void 0)&&F.update(mt,_t,bi),(Xr||jt.receiveShadow!==mt.receiveShadow)&&(jt.receiveShadow=mt.receiveShadow,Ke.setValue(tt,"receiveShadow",mt.receiveShadow)),(dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial)&&dt.envMap===null&&it.environment!==null&&(ci.envMapIntensity.value=it.environmentIntensity),ci.dfgLUT!==void 0&&(ci.dfgLUT.value=a3()),Xr){if(Ke.setValue(tt,"toneMappingExposure",T.toneMappingExposure),jt.needsLights&&$p(ci,Eo),Ht&&dt.fog===!0&&Nt.refreshFogUniforms(ci,Ht),Nt.refreshMaterialUniforms(ci,dt,pt,ut,_.state.transmissionRenderTarget[D.id]),jt.needsLights&&jt.numLightProbeGrids>0){let _n=M,ei=0;for(let Gs of _.state.lightProbeGridArray)Gs.texture!==null&&(_n.textures[ei]=Gs.texture,_n.min[ei]=Gs.boundingBox.min,_n.max[ei]=Gs.boundingBox.max,_n.resolution[ei]=Gs.resolution,_n.intensity[ei]=Gs.intensity,ei++);for(let Gs in _n)_n[Gs].length=ei;ci.probesSH.value=_n.textures,ci.probesMin.value=_n.min,ci.probesMax.value=_n.max,ci.probesResolution.value=_n.resolution,ci.probesIntensity.value=_n.intensity}sl.upload(tt,li(jt),ci,le)}if(dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(sl.upload(tt,li(jt),ci,le),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Ke.setValue(tt,"center",mt.center),Ke.setValue(tt,"modelViewMatrix",mt.modelViewMatrix),Ke.setValue(tt,"normalMatrix",mt.normalMatrix),Ke.setValue(tt,"modelMatrix",mt.matrixWorld),dt.uniformsGroups!==void 0){let _n=dt.uniformsGroups;for(let ei=0,Gs=_n.length;ei<Gs;ei++){let Dx=_n[ei];U.update(Dx,bi),U.bind(Dx,bi)}}return bi}function $p(D,it){D.ambientLightColor.needsUpdate=it,D.sunLights.needsUpdate=it,D.sunLightShadows.needsUpdate=it,D.directionalLights.needsUpdate=it,D.directionalLightShadows.needsUpdate=it,D.pointLights.needsUpdate=it,D.pointLightShadows.needsUpdate=it,D.spotLights.needsUpdate=it,D.spotLightShadows.needsUpdate=it,D.rectAreaLights.needsUpdate=it,D.hemisphereLights.needsUpdate=it}function Vb(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return rt},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return gt},this.setRenderTargetTextures=function(D,it,_t){let dt=Qt.get(D);dt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),Qt.get(D.texture).__webglTexture=it,Qt.get(D.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:_t,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,it){let _t=Qt.get(D);_t.__webglFramebuffer=it,_t.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(D,it=0,_t=0){gt=D,rt=it,J=_t;let dt=null,mt=!1,Ht=!1;if(D){let Gt=Qt.get(D);if(Gt.__useDefaultFramebuffer!==void 0){Ot.bindFramebuffer(tt.FRAMEBUFFER,Gt.__webglFramebuffer),nt.copy(D.viewport),R.copy(D.scissor),j=D.scissorTest,Ot.viewport(nt),Ot.scissor(R),Ot.setScissorTest(j),N=-1;return}else if(Gt.__webglFramebuffer===void 0)le.setupRenderTarget(D);else if(Gt.__hasExternalTextures)le.rebindTextures(D,Qt.get(D.texture).__webglTexture,Qt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let ye=D.depthTexture;if(Gt.__boundDepthTexture!==ye){if(ye!==null&&Qt.has(ye)&&(D.width!==ye.image.width||D.height!==ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(D)}}let Yt=D.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Ht=!0);let oe=Qt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(oe[it])?dt=oe[it][_t]:dt=oe[it],mt=!0):D.samples>0&&le.useMultisampledRTT(D)===!1?dt=Qt.get(D).__webglMultisampledFramebuffer:Array.isArray(oe)?dt=oe[_t]:dt=oe,nt.copy(D.viewport),R.copy(D.scissor),j=D.scissorTest}else nt.copy(Tt).multiplyScalar(pt).round(),R.copy(Wt).multiplyScalar(pt).round(),j=ne;if(_t!==0&&(dt=H),Ot.bindFramebuffer(tt.FRAMEBUFFER,dt)&&Ot.drawBuffers(D,dt),Ot.viewport(nt),Ot.scissor(R),Ot.setScissorTest(j),mt){let Gt=Qt.get(D.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+it,Gt.__webglTexture,_t)}else if(Ht){let Gt=it;for(let Yt=0;Yt<D.textures.length;Yt++){let oe=Qt.get(D.textures[Yt]);tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0+Yt,oe.__webglTexture,_t,Gt)}}else if(D!==null&&_t!==0){let Gt=Qt.get(D.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Gt.__webglTexture,_t)}N=-1};function Lx(D){let it=Qt.get(D);return(it.__readFormat!==D.format||it.__readType!==D.type)&&(it.__readFormat=D.format,it.__readType=D.type,it.__formatReadable=ke.textureFormatReadable(D.format),it.__typeReadable=ke.textureTypeReadable(D.type)),it}this.readRenderTargetPixels=function(D,it,_t,dt,mt,Ht,Kt,Gt=0){if(!(D&&D.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=Qt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Kt!==void 0&&(Yt=Yt[Kt]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt){let oe=Ot.getBoundFramebuffer(tt.READ_FRAMEBUFFER);Ot.bindFramebuffer(tt.READ_FRAMEBUFFER,Yt);try{let ye=D.textures[Gt],Ge=ye.format,te=ye.type;D.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+Gt);let Fe=Lx(ye);if(Fe.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=D.width-dt&&_t>=0&&_t<=D.height-mt&&tt.readPixels(it,_t,dt,mt,at.convert(Ge),at.convert(te),Ht)}finally{Ot.bindFramebuffer(tt.READ_FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(D,it,_t,dt,mt,Ht,Kt,Gt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=Qt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Kt!==void 0&&(Yt=Yt[Kt]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt)if(it>=0&&it<=D.width-dt&&_t>=0&&_t<=D.height-mt){let oe=Ot.getBoundFramebuffer(tt.READ_FRAMEBUFFER);Ot.bindFramebuffer(tt.READ_FRAMEBUFFER,Yt);let ye=D.textures[Gt],Ge=ye.format,te=ye.type;D.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+Gt);let Fe=Lx(ye);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dn=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,Dn),tt.bufferData(tt.PIXEL_PACK_BUFFER,Ht.byteLength,tt.STREAM_READ),tt.readPixels(it,_t,dt,mt,at.convert(Ge),at.convert(te),0),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),Ot.bindFramebuffer(tt.READ_FRAMEBUFFER,oe);let yn=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await sy(tt,yn,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,Dn),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,Ht),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),tt.deleteBuffer(Dn),tt.deleteSync(yn),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,it=null,_t=0){let dt=Math.pow(2,-_t),mt=Math.floor(D.image.width*dt),Ht=Math.floor(D.image.height*dt),Kt=it!==null?it.x:0,Gt=it!==null?it.y:0;le.setTexture2D(D,0),Ot.activeTexture(tt.TEXTURE0),tt.copyTexSubImage2D(tt.TEXTURE_2D,_t,0,0,Kt,Gt,mt,Ht),Ot.unbindTexture()},this.copyTextureToTexture=function(D,it,_t=null,dt=null,mt=0,Ht=0){let Kt,Gt,Yt,oe,ye,Ge,te,Fe,Dn,yn=D.isCompressedTexture?D.mipmaps[Ht]:D.image;if(_t!==null)Kt=_t.max.x-_t.min.x,Gt=_t.max.y-_t.min.y,Yt=_t.isBox3?_t.max.z-_t.min.z:1,oe=_t.min.x,ye=_t.min.y,Ge=_t.isBox3?_t.min.z:0;else{let Ke=Math.pow(2,-mt);Kt=Math.floor(D.width*Ke),Gt=Math.floor(D.height*Ke),D.isDataArrayTexture?Yt=yn.depth:D.isData3DTexture?Yt=Math.floor(yn.depth*Ke):Yt=1,oe=0,ye=0,Ge=0}dt!==null?(te=dt.x,Fe=dt.y,Dn=dt.z):(te=0,Fe=0,Dn=0);let pn=at.convert(it.format),Mi=at.convert(it.type),jt;it.isData3DTexture?(le.setTexture3D(it,0),jt=tt.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(le.setTexture2DArray(it,0),jt=tt.TEXTURE_2D_ARRAY):(le.setTexture2D(it,0),jt=tt.TEXTURE_2D),Ot.activeTexture(tt.TEXTURE0),Ot.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,it.flipY),Ot.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),Ot.pixelStorei(tt.UNPACK_ALIGNMENT,it.unpackAlignment);let Di=Ot.getParameter(tt.UNPACK_ROW_LENGTH),sn=Ot.getParameter(tt.UNPACK_IMAGE_HEIGHT),wo=Ot.getParameter(tt.UNPACK_SKIP_PIXELS),bi=Ot.getParameter(tt.UNPACK_SKIP_ROWS),lu=Ot.getParameter(tt.UNPACK_SKIP_IMAGES);Ot.pixelStorei(tt.UNPACK_ROW_LENGTH,yn.width),Ot.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,yn.height),Ot.pixelStorei(tt.UNPACK_SKIP_PIXELS,oe),Ot.pixelStorei(tt.UNPACK_SKIP_ROWS,ye),Ot.pixelStorei(tt.UNPACK_SKIP_IMAGES,Ge);let Xr=D.isDataArrayTexture||D.isData3DTexture,Eo=it.isDataArrayTexture||it.isData3DTexture;if(D.isDepthTexture){let Ke=Qt.get(D),ci=Qt.get(it),bs=Qt.get(Ke.__renderTarget),_n=Qt.get(ci.__renderTarget);Ot.bindFramebuffer(tt.READ_FRAMEBUFFER,bs.__webglFramebuffer),Ot.bindFramebuffer(tt.DRAW_FRAMEBUFFER,_n.__webglFramebuffer);for(let ei=0;ei<Yt;ei++)Xr&&(tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Qt.get(D).__webglTexture,mt,Ge+ei),tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Qt.get(it).__webglTexture,Ht,Dn+ei)),tt.blitFramebuffer(oe,ye,oe+Kt,ye+Gt,te,Fe,te+Kt,Fe+Gt,tt.DEPTH_BUFFER_BIT,tt.NEAREST);Ot.bindFramebuffer(tt.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else if(mt!==0||D.isRenderTargetTexture||Qt.has(D)){let Ke=Qt.get(D),ci=Qt.get(it);Ot.bindFramebuffer(tt.READ_FRAMEBUFFER,X),Ot.bindFramebuffer(tt.DRAW_FRAMEBUFFER,Z);for(let bs=0;bs<Yt;bs++)Xr?tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Ke.__webglTexture,mt,Ge+bs):tt.framebufferTexture2D(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Ke.__webglTexture,mt),Eo?tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,ci.__webglTexture,Ht,Dn+bs):tt.framebufferTexture2D(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,ci.__webglTexture,Ht),mt!==0?tt.blitFramebuffer(oe,ye,oe+Kt,ye+Gt,te,Fe,te+Kt,Fe+Gt,tt.COLOR_BUFFER_BIT,tt.NEAREST):Eo?tt.copyTexSubImage3D(jt,Ht,te,Fe,Dn+bs,oe,ye,Kt,Gt):tt.copyTexSubImage2D(jt,Ht,te,Fe,oe,ye,Kt,Gt);Ot.bindFramebuffer(tt.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else Eo?D.isDataTexture||D.isData3DTexture?tt.texSubImage3D(jt,Ht,te,Fe,Dn,Kt,Gt,Yt,pn,Mi,yn.data):it.isCompressedArrayTexture?tt.compressedTexSubImage3D(jt,Ht,te,Fe,Dn,yn.width,yn.height,Yt,pn,yn.data):tt.texSubImage3D(jt,Ht,te,Fe,Dn,Kt,Gt,Yt,pn,Mi,yn):D.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,Ht,te,Fe,Kt,Gt,pn,Mi,yn.data):D.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,Ht,te,Fe,yn.width,yn.height,pn,yn.data):tt.texSubImage2D(tt.TEXTURE_2D,Ht,te,Fe,Kt,Gt,pn,Mi,yn);Ot.pixelStorei(tt.UNPACK_ROW_LENGTH,Di),Ot.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,sn),Ot.pixelStorei(tt.UNPACK_SKIP_PIXELS,wo),Ot.pixelStorei(tt.UNPACK_SKIP_ROWS,bi),Ot.pixelStorei(tt.UNPACK_SKIP_IMAGES,lu),Ht===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&tt.generateMipmap(jt),Ot.unbindTexture()},this.initRenderTarget=function(D){Qt.get(D).__webglFramebuffer===void 0&&le.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?le.setTextureCube(D,0):D.isData3DTexture?le.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?le.setTexture2DArray(D,0):le.setTexture2D(D,0),Ot.unbindTexture()},this.resetState=function(){rt=0,J=0,gt=null,Ot.reset(),C.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var ki={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var P=n=>document.querySelector(n),yt=(n,t,e)=>Math.max(t,Math.min(e,n)),Ie=(n,t,e)=>n+(t-n)*e,De=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),xt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},m0=new Map;function _d(n,t){let e=n+JSON.stringify(t||{});return m0.has(e)||m0.set(e,new xi({color:n,flatShading:!0,...t})),m0.get(e)}function Ri(n,t,e,i,s=0,r=0,o=0,a){let l=new Zt(new On(n,t,e),_d(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function Xy(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var qy=n=>{let t=new gs(n);return t.colorSpace=Nn,new xe({map:t})},Yy="#10141c",Zy="#ffffff";function uo(n,t,e,i=Yy,s=Zy){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),Xy(r.getContext("2d"),0,0,r.height,n,i,s),new Zt(new ni(t,e),qy(r))}function ll(n){let t=new Zt(n.geometry,n.material);return t.rotation.y=Math.PI,t.position.z=-.02,n.add(t),n}function Jy(){let n=new Map,t=[];return{sign(e,i,s,r=Yy,o=Zy){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new Zt(new ni(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())Xy(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=qy(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function ze(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function en(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var g0=null;function Ky(){if(g0)return g0;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let i=0;i<=12;i++){let s=i/12;e.addColorStop(s,`rgba(255,255,255,${((1-s)**2.4).toFixed(3)})`)}return t.fillStyle=e,t.fillRect(0,0,128,128),g0=new gs(n)}var x0=null;function Cs(){if(x0)return x0;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),x0=new gs(n)}var Is=new Y(190,115,600).normalize(),l3=new Y(190,27,600).normalize(),qo=n=>n.low?l3:Is,wr=n=>n.toFixed(4),y0=(...n)=>`vec3( ${n.map(wr).join(", ")} )`,Md={shade:[.975,.99,1.045],light:[1.045,1.005,.94],rich:1.05,punch:.16};ve.tonemapping_pars_fragment=ve.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`
vec3 CustomToneMapping( vec3 color ) {
	color = ACESFilmicToneMapping( color );
	float bright = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) );
	color *= mix( ${y0(...Md.shade)}, ${y0(...Md.light)}, smoothstep( 0.0, 0.6, bright ) );
	color = max( vec3( 0.0 ), mix( vec3( bright ), color, ${wr(Md.rich)} ) );
	color = min( color, vec3( 1.0 ) );
	return mix( color, color * color * ( 3.0 - 2.0 * color ), ${wr(Md.punch)} );
}`);var c3=-6,jy=.06,h3=.8,u3=45;ve.fog_pars_vertex=`
#ifdef USE_FOG
	varying float vFogDepth;
	varying vec3 vFogRay;
#endif`;ve.fog_vertex=`
#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
	vFogRay = ( vec4( mvPosition.xyz, 0.0 ) * viewMatrix ).xyz;
#endif`;ve.fog_pars_fragment=ve.fog_pars_fragment.replace("varying float vFogDepth;",`varying float vFogDepth;
	varying vec3 vFogRay;`);ve.fog_fragment=`
#ifdef USE_FOG
	#ifdef FOG_EXP2
		float far = max( 0.0, length( vFogRay ) - ${wr(u3)} ), climb = vFogRay.y * ${wr(jy)};
		float mist = fogDensity * ${wr(h3)} * exp( clamp( - ( cameraPosition.y - ${wr(c3)} ) * ${wr(jy)}, -4.0, 1.2 ) ) * far * ( abs( climb ) < 0.001 ? 1.0 : ( 1.0 - exp( - climb ) ) / climb );
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth - min( mist, 4.0 ) );
		vec3 air = fogColor + fogColor * vec3( 0.42, 0.27, 0.1 ) * pow( max( dot( normalize( vFogRay ), ${y0(Is.x,Is.y,Is.z)} ), 0.0 ), 6.0 );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
		vec3 air = fogColor;
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, air, fogFactor );
#endif`;var ih={value:0};function Qy(n,t=.12){return n.onBeforeCompile=e=>{e.uniforms.uWind=ih,e.vertexShader=`uniform float uWind;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	#ifdef USE_INSTANCING
		vec2 foot = vec2( instanceMatrix[3].x, instanceMatrix[3].z );
	#else
		vec2 foot = vec2( position.x, position.z );
	#endif
	float gust = sin( uWind * 1.7 + foot.x * 0.11 + foot.y * 0.07 ) + 0.5 * sin( uWind * 3.9 + foot.x * 0.6 + foot.y * 0.4 );
	transformed.xz += vec2( gust, gust * 0.6 ) * ${wr(t)} * position.y * position.y;`)},n.customProgramCacheKey=()=>"sway"+t,n}function bd(n,{color:t,clouds:e=null,shore:i=0,calm:s=1,sun:r=Is}={}){let[o,a,l]=n.sky.map(d=>new St(d)),c=n.night?.2:n.storm?.6:n.dim||1,h={uWind:ih,uTop:{value:o},uMid:{value:a},uLow:{value:l},uClouds:{value:e},uToSun:{value:r},uSun:{value:new St(n.sun).multiplyScalar(n.storm?0:n.night?.35:1.6)},uVeil:{value:new St},uThick:{value:0}},p=new xe({color:new St(t).multiplyScalar(c),side:Be});return p.onBeforeCompile=d=>{Object.assign(d.uniforms,h),d.fragmentShader=`uniform float uWind, uThick; uniform vec3 uTop, uMid, uLow, uSun, uToSun, uVeil; ${e?"uniform sampler2D uClouds;":""}
      // How much the water leans here: four rows of waves crossing each other.
      vec2 waves( vec2 p, float t, float fine ) {
        p += 0.35 * sin( p.yx * 0.6 + t * 0.3 );
        return vec2( 0.8, 0.6 ) * cos( dot( p, vec2( 0.8, 0.6 ) ) * 1.1 + t * 1.3 ) + vec2( 0.2, -0.98 ) * cos( dot( p, vec2( 0.2, -0.98 ) ) * 0.63 + t * 0.9 )
          + fine * ${s>.5?"1.0":"1.6"} * ( vec2( -0.5, 0.87 ) * cos( dot( p, vec2( -0.5, 0.87 ) ) * 2.7 - t * 2.0 ) + vec2( -0.95, 0.3 ) * cos( dot( p, vec2( -0.95, 0.3 ) ) * 4.9 + t * 2.7 ) );
      }
      vec3 skyAt( vec3 way ) {
        ${e?"return texture2D( uClouds, vec2( atan( way.x, way.z ) * 0.1591549 + 0.5, sqrt( clamp( way.y, 0.0, 1.0 ) ) ) ).rgb;":"return way.y < 0.145 ? mix( uLow, uMid, max( way.y, 0.0 ) / 0.145 ) : mix( uMid, uTop, min( ( way.y - 0.145 ) / 0.342, 1.0 ) );"}
      }
      `+d.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`).replace("#include <fog_fragment>",`gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, ${s>.5?"0.85":"0.35"} * ( 1.0 - exp( - 0.5 * fogDensity * fogDensity * vFogDepth * vFogDepth ) ) );`)},p.customProgramCacheKey=()=>`water ${!!e} ${i} ${s}`,p.userData={own:!0,veil(d,u){h.uVeil.value.copy(d),h.uThick.value=u}},p}var cl=1024,Sd=256,nr=(n,t,e)=>n+(t-n)*e,tv=(n,t,e)=>{let i=yt((e-n)/(t-n),0,1);return i*i*(3-2*i)},sh=256,f3=(()=>{let n=ze(en("clouds")),t=new Float32Array(sh*sh);for(let e=0;e<t.length;e++)t[e]=n();return t})();function nv(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r),l=(c,h)=>f3[(c&sh-1)+(h&sh-1)*sh];return nr(nr(l(e,i),l(e+1,i),o),nr(l(e,i+1),l(e+1,i+1),o),a)}var ev=(n,t,e=5)=>{let i=0,s=.5,r=1;for(let o=0;o<e;o++)i+=nv(n*r+o*17,t*r+o*9)*s,s*=.52,r*=2.07;return i},v0=new Map;function rh(n){let t=JSON.stringify(n);if(v0.has(t))return v0.get(t);let e=y=>{let m=new St().setHex(y,Po);return[m.r*255,m.g*255,m.b*255]},[i,s]=n.gap.map(e),[r,o]=n.dark.map(e),[a,l]=n.fire.map(e),c=e(n.hot),h=Math.atan2(Is.x,Is.z),p=Math.sin(h),d=Math.cos(h),u=new Uint8Array(cl*Sd*4);for(let y=0;y<Sd;y++){let m=(y/(Sd-1))**2,x=Math.sqrt(1-m*m),v=Math.exp(-m*5),w=nr(.5,.31,tv(.03,.26,m)),M=1.5/(m+.11);for(let E=0;E<cl;E++){let _=(E/cl-.5)*Math.PI*2,g=Math.sin(_)*x*M,S=Math.cos(_)*x*M,A=Math.max(0,Math.cos(_-h)),T=.3+.7*A*A,L=nv(g*.6+40,S*.6)*1.1,B=ev(g+L,S*1.25-L),H=tv(w,w+.24,B),X=yt((B-ev(g+L+p*.32,S*1.25-L+d*.32,4))*5+.12,0,1)*T,Z=v*T,rt=Math.exp(-m*21)*(.3+.7*A**1.5);for(let J=0;J<3;J++){let gt=nr(nr(i[J],s[J],v*T),c[J],rt),N=nr(r[J],o[J],yt(v*1.15-.1,0,1)*(.35+.65*T)),k=nr(a[J],l[J],Z);u[(y*cl+E)*4+J]=yt(nr(gt,nr(N,k,yt(X*(.4+1.1*v),0,1)),H*(1-rt*.75)),0,255)}u[(y*cl+E)*4+3]=255}}let f=new Fo(u,cl,Sd,ns);return f.colorSpace=Nn,f.wrapS=qs,f.minFilter=f.magFilter=mi,f.needsUpdate=!0,v0.set(t,f),f}var d3="vec2( atan( way.x, way.z ) * 0.1591549 + 0.5, sqrt( clamp( way.y, 0.0, 1.0 ) ) )";function iv(n){let t=new xe({side:Pn,fog:!1,depthWrite:!1});return t.onBeforeCompile=e=>{e.uniforms.uSky={value:n},e.vertexShader=`varying vec3 vWay;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	vWay = position;`),e.fragmentShader=`varying vec3 vWay; uniform sampler2D uSky;
`+e.fragmentShader.replace("#include <map_fragment>",`vec3 way = normalize( vWay ); diffuseColor.rgb = texture2D( uSky, ${d3} ).rgb * 1.12;`)},t.customProgramCacheKey=()=>"cloudy",t}function fo(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new _e;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let p=n[h],d=0,u=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in p.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(p.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in p.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[f].length!==n[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(p.morphAttributes[f]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=p.index.count;else if(p.attributes.position!==void 0)f=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,p=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let f=0;f<u.count;++f)p.push(u.getX(f)+h);h+=n[d].attributes.position.count}l.setIndex(p)}for(let h in r){let p=sv(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in o){let p=o[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<p;++d){let u=[];for(let y=0;y<o[h].length;++y)u.push(o[h][y][d]);let f=sv(u);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function sv(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=h.isInterleavedBufferAttribute?Ui:h.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new un(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let p=l/e;for(let d=0,u=h.count;d<u;d++)for(let f=0;f<e;f++){let y=h.getComponent(d,f);a.setComponent(d+p,f,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var p3=new Float64Array(1),G5=new Int32Array(p3.buffer);var ys={b:{name:"Straight",turn:[0,0,0]},c:{name:"Bend left",turn:[.21,.21,.21]},d:{name:"Bend right",turn:[-.21,-.21,-.21]},f:{name:"Sharp left",turn:[.8,.4,0]},g:{name:"Sharp right",turn:[-.8,-.4,0]},h:{name:"Left, then right",turn:[.6,-1.1,.5]},j:{name:"Right, then left",turn:[-.6,1.1,-.5]},k:{name:"Climb",climb:[5,7,4],icon:"\u26F0\uFE0F"},l:{name:"Drop",climb:[-5,-7,-4],icon:"\u{1F3A2}"},m:{name:"Jump",has:"ramp",icon:"\u{1F680}"},n:{name:"Tunnel",has:"tunnel",icon:"\u{1F687}"},p:{name:"Loose ground",has:"patch",icon:"\u{1F7E4}"}},ov=6,_0=20,rv=1.31,m3=-20,g3=36;function x3(n){let t=0,e=0;for(let i of n){for(let s of ys[i].turn||[])t+=s;for(let s of ys[i].climb||[])e+=s}return{h:t,y:e}}function hl(n,t){if(n.length>=_0)return"The track is as long as it can be.";let{h:e,y:i}=x3([...n,t]);return e>rv?"The road points as far left as it can. Turn right first.":e<-rv?"The road points as far right as it can. Turn left first.":i>g3?"That is as high as the road goes. Add a drop first.":i<m3?"That is as low as the road goes. Add a climb first.":""}function Ps(n){let t=/^made-([0-9])([sz]?)([b-df-hj-np]{6,20})$/.exec(n);if(!t)return null;let e=[];for(let i of t[3]){if(hl(e,i))return null;e.push(i)}return{place:+t[1],sky:t[2],pieces:t[3]}}var oh=(n,t,e)=>`made-${n}${t}${e.join("")}`;function wd(n){let t=0,e=0,i=0,s=70,r=[];for(let o of n)for(let a=0;a<3;a++)t+=ys[o].turn?.[a]||0,i+=ys[o].climb?.[a]||0,e+=Math.sin(t)*62,s+=Math.cos(t)*62,r.push({x:e,y:i,z:s});return{out:r,h:t}}function Ed(n=Math.random){let t=[],e="bccddffgghhjjkkllmmnp",i=11+Math.floor(n()*5);for(let s=0;t.length<i&&s<400;s++){let r=e[Math.floor(n()*e.length)];r===t.at(-1)||!t.length&&ys[r].has||hl(t,r)||t.push(r)}return t}var Se={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,lawn:[6,.8],tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,lawn:[.8,.6],tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,lawn:[.6,.5],tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,lawn:[5,.75],tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,lawn:[6,.75],tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,lawn:[7,1.2],tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}},lake:{label:"Sunset Lake",emoji:"\u{1F305}",names:[["Heron","Marsh","Amber","Reed","Dusky","Stillwater"],["Shore","Causeway","Bay","Dash","Run","Point"]],sky:[3882054,9392996,16757844],sun:16753731,light:16753254,fill:[13081248,4864564],fog:10247242,dim:.85,cloud:4867152,ground:4673580,hills:[4861754,2759718],road:5791858,patch:7033400,patchName:"mud",grip:3.7,dust:9072722,lawn:[9,1.15],tuft:[6119986,12163660],air:"fireflies",thick:[.6,1.5,.5],sea:{near:4.6,color:1450028,calm:.34,shore:.5},reeds:!0,treeline:!0,low:!0,clouds:{gap:[8021108,16748376],dark:[3355198,9058901],fire:[14256742,16738898],hot:16764741}}},cv={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},y3={count:38,gap:74,sweep:.8,limit:1.25,hill:7,low:-6,high:10,ramps:0,tunnels:0,plain:!0},v3={ramps:0,tunnels:0},_3={count:39,gap:74,bend:1.9,limit:1.25,hill:4,low:-1,high:5,ramps:4,tunnels:0},S0=n=>n==="lesson"?y3:n==="shore"?_3:n==="made"?v3:cv[n],Ci=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"],["Heron Causeway","lake","shore"],["Last Light Drive","lake","shore"]],po={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},w0={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"},Td={rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"};function E0(n){let t=w0[n]||"rain",e=Se[n],i=po[t],s=e.dim?.6:1,r=(o,a)=>new St(o).lerp(new St(a).multiplyScalar(s),i.mix).getHex();return{...e,clouds:null,low:!1,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new St(o).lerp(new St(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new St(e.ground).lerp(new St(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}var M0=n=>new St(n).lerp(new St(791860),.78).getHex(),T0=n=>({...n,clouds:null,low:!1,hills:n.hills.map(M0),peak:n.peak&&{...n.peak,color:M0(n.peak.color),top:n.peak.glow?n.peak.top:M0(n.peak.top)},sky:[330270,1187911,3360636],sun:15265535,light:11518719,fill:[4873372,2041408],fog:1515842,dim:.3,cloud:2503002,stars:!0,night:!0}),Yo=n=>n.storm?E0(n.place):n.night?T0(Se[n.place]):Se[n.place],hv="2027-01-08",b0=9;function M3(n){let t=Math.round((Date.parse(n)-Date.parse(hv))/864e5),e=Math.floor(t/b0),i=r=>{let o=ze(en("places "+r)),a=Object.keys(Se).slice(0,b0),l=[];for(;a.length;)l.push(...a.splice(Math.floor(o()*a.length),1));return l},s=i(e);return e&&s[0]===i(e-1).at(-1)&&([s[0],s[1]]=[s[1],s[0]]),s[t%b0]}function vs(n){let t=/^tour-(\d{1,2})(m?)([sn]?)$/.exec(n),e=Ci[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:t[3]==="s",night:t[3]==="n",base:`tour-${t[1]}`};if(n==="lesson")return{name:"Driving lesson",place:"coast",layout:"lesson",old:!1,mirror:!1,storm:!1,base:n};let i=Ps(n);if(i){let w=ze(en(n+"name")),M=Object.keys(Se)[i.place],[E,_]=Se[M].names,g=S=>S[Math.floor(w()*S.length)];return{name:`${g(E)} ${g(_)}`,place:M,layout:"made",old:!1,mirror:!1,storm:i.sky==="s",night:i.sky==="z",base:n,pieces:i.pieces}}let s=/^\d{4}-/.test(n)&&n<"2027-01-01",r=/^\d{4}-\d\d-\d\d$/.test(n)&&n>=hv&&!isNaN(Date.parse(n)),o=r||/^practice-.{6}/.test(n),a=ze(en(n))(),l=Object.keys(Se).slice(0,s?3:o?9:7),c=r?M3(n):l[Math.floor(a*l.length)],h=ze(en(n+"name")),[p,d]=Se[c].names,u=w=>w[Math.floor(h()*w.length)],f=`${u(p)} ${u(d)}`,y=Object.keys(cv),m=s?"classic":y[Math.floor(h()*y.length)],x=!s&&h()<.2,v=r&&!x&&ze(en(n+"night"))()<.25;return{name:f,place:c,layout:m,old:s,mirror:!1,storm:x,night:v,base:n}}function Jt(n){return fo(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new St(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let p=0;p<c;p++)h.set([l.r,l.g,l.b],p*3);return a.setAttribute("color",new un(h,3)),a}))}function Er(n,t=.5){n.computeBoundingBox();let{min:e,max:i}=n.boundingBox,s=n.attributes.position,r=n.attributes.color,o=Math.max(i.x,i.z,.01),a=i.y-Math.max(0,e.y)||1;for(let l=0;l<s.count;l++){let c=Math.min(1,Math.max(0,s.getY(l)/a)),h=Math.min(1,Math.hypot(s.getX(l),s.getZ(l))/o),p=t+(1.12-t)*Math.min(1,c*.75+h*.45);r.setXYZ(l,r.getX(l)*p,r.getY(l)*p,r.getZ(l)*p*(1.06-c*.08))}return n}function ul(n,t,e=9,i=1){let s=[],r=[],o=new St(n).multiplyScalar(.7),a=new St(t),l=ze(31);for(let p=0;p<e;p++){let d=p/e*6.283+l(),u=l()*.55,f=i*(.55+l()*.45),y=.12+l()*.3,m=Math.sin(d)*u,x=Math.cos(d)*u,v=.07+l()*.05;s.push(m+Math.cos(d)*v,0,x-Math.sin(d)*v,m-Math.cos(d)*v,0,x+Math.sin(d)*v,m+Math.sin(d)*y*f,f,x+Math.cos(d)*y*f);let w=a.clone().multiplyScalar(1+l()*.35);r.push(o.r,o.g,o.b,o.r,o.g,o.b,w.r,w.g,w.b)}let c=new _e,h=new Float32Array(e*9);for(let p=1;p<h.length;p+=3)h[p]=1;return c.setAttribute("position",new $t(s,3)),c.setAttribute("color",new $t(r,3)),c.setAttribute("normal",new un(h,3)),c}var zt=(n,t,e,i=7)=>new gi(n,t,e,i),Qe=(n,t,e=8)=>new no(n,t,e),Pt=(n,t,e)=>new On(n,t,e),qn=(n,t=0)=>new xs(n,t),Bi=(n,t)=>{let e=new Un(n,10,5);return e.scale(1,t/n*2,1),e},av=(n,t,e,i)=>{let s=new no(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},lv=(n,t,e)=>{let i=new qi([new Et(-n/2,0),new Et(n/2,0),new Et(0,t)]),s=new yr(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},b3=()=>{let n=new qi([new Et(-2.1,0),new Et(.2,0),new Et(.2,5.6)]),t=new yr(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},Ls=new xe({vertexColors:!0}),is=n=>{let t=Jt(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},ah={woods:()=>[Jt([[zt(.3,.45,2),7030572,0,1],[Qe(2.7,3.6),2256956,0,3.3],[Qe(2.1,3.2),2918471,0,4.9],[Qe(1.4,2.6),4629589,0,6.4]]),Jt([[zt(.28,.4,2.6),7030572,0,1.3],[new xs(2.1,0),6989882,0,3.9],[new xs(1.5,0),9223234,1.1,4.8],[new xs(1.3,0),5216828,-1.2,3.4]]),Jt([[new hi(1.5),9147012,0,.6]])],desert:()=>[Jt([[zt(.55,.65,5,8),4160850,0,2.5],[new Un(.55,8,4),4160850,0,5],[zt(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[zt(.36,.36,1.8),4951388,1.6,3.2],[new Un(.36,7,4),4951388,1.6,4.1],[zt(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[zt(.33,.33,1.3),4951388,-1.35,3.8]]),Jt([[zt(1.9,2.4,3.2,7),11558975,0,1.6],[zt(1.4,1.75,2.2,7),12875082,.2,4.2],[zt(1.1,1.3,.7,7),9324084,.2,5.6]]),Jt([[new hi(1.6),11888703,0,.5],[new hi(.8),13206614,1.7,.2]])],highlands:()=>[Jt([[zt(.25,.35,1.4),5917252,0,.7],[Qe(2.2,4.2,7),3036240,0,3],[Qe(1.6,3.2,7),3893344,0,4.9],[Qe(.95,2,7),15922943,0,6.2]]),Jt([[Qe(2.6,4.6,5),7831708,0,2.3],[Qe(1.15,2,5),16054271,0,3.75]]),Jt([[new hi(1.7),9410476,0,.6],[new hi(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([zt(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([av(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[Jt([...n,...t,[qn(.26),7031340,e(6)-.3,7.45,.2],[qn(.26),7031340,e(6)+.15,7.4,-.25]]),Jt([[qn(1.3,1),5085768,0,.7],[qn(1,1),7189070,1.1,.5],[qn(.3),16740241,.3,1.9,.5],[qn(.26),16765788,1.3,1.4,.3],[qn(.26),16740241,-.6,1.5,-.6]]),Jt([[new hi(1.4),13218956,0,.4],[new hi(.8),14469538,1.4,.1]])]},city:()=>[Jt([[Pt(1.8,.8,1.8),5857656,0,.4],[zt(.16,.2,2.4,6),5522236,0,1.9],[qn(1.35,1),4164188,0,3.8],[qn(.9,1),5217644,.8,4.5]]),Jt([[zt(.12,.16,6,6),3817560,0,3],[Pt(.5,3.2,1.5),1448492,0,5.2]]),Jt([[Pt(3.2,1.1,1.3),5660280,0,.5],[Pt(3.4,.2,1.5),8094882,0,1.1]]),is([[Pt(.6,2.7,.12),16727972,0,5.2,.55],[Pt(.6,2.7,.12),3135743,0,5.2,-.55],[Pt(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[Jt([[zt(.26,.42,2.8,6),5980216,0,1.4],[qn(1.9,1),15967936,0,3.9],[qn(1.4,1),16368597,1.4,4.3,.4],[qn(1.35,1),15239854,-1.4,3.6,-.3],[qn(1.1,1),16504803,.1,5.2,-.5]]),Jt([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[zt(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[Qe(.55,1.5,4),9420894,t*1.2,i,e],[Qe(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),Jt([[Pt(1,.3,1),10133664,0,.15],[zt(.2,.26,1.1,6),9080976,0,.8],[Pt(.8,.16,.8),10133664,0,1.4],[Pt(.14,.5,.14),9080976,.27,1.7,.27],[Pt(.14,.5,.14),9080976,-.27,1.7,.27],[Pt(.14,.5,.14),9080976,.27,1.7,-.27],[Pt(.14,.5,.14),9080976,-.27,1.7,-.27],[Qe(.85,.5,4),8225924,0,2.2]]),null,is([[Pt(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[Jt([[zt(.16,.4,4.6,6),2826790,0,2.3],[zt(.07,.14,2,5),3484206,.75,3.5,0,-.9],[zt(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[zt(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),Jt([[zt(.85,.95,4.6,6),4866896,0,2.3],[zt(.75,.85,3.3,6),3946050,1.35,1.6,.4],[zt(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[zt(.65,.75,1.6,6),4537930,.4,.8,1.4]]),Jt([[new hi(1.5),3813432,0,.5],[new hi(.75),4865092,1.6,.2]]),null,is([[Bi(2.5,.14),16734740,.3,.02],[Bi(1.5,.2),16752688,.5,.03]])],moon:()=>[Jt([[new hi(1.7),9277854,0,.7],[new hi(1.05),10725299,1.9,.35,.5],[new hi(.7),7633030,-1.5,.25,.9]]),Jt([[Qe(.7,3.4,5),5925532,0,1.6],[Qe(.5,2.3,5),7044272,.8,1,.3,-.35],[Qe(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new hi(.9),7633030,0,.1,.6]]),Jt([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[Qe(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[Bi(2.6,.1),5001310,0,.12]]),is([[Qe(.3,1.45,5),8381439,0,2.62],[Qe(.2,.9,5),12033023,1.16,1.95,.3,-.35],[Qe(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[Jt([[zt(.34,.75,6.4,7),6967094,0,3.2],[Qe(1,1.3,5),5915184,.4,.5,.3],[Bi(3.4,1),2323514,0,6.6],[Bi(2.6,.9),3117128,.7,7.6,.4],[Bi(1.7,.8),5615694,-.4,8.5,-.3],[zt(.05,.05,3,4),5216828,2.2,5,.6],[zt(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[zt(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),Jt([[zt(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[av(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[Qe(.24,.9,5),16734794,0,2.7]]),Jt([[Pt(1.5,1.1,1.5),10132614,0,.5],[zt(.55,.62,2.6,8),11184527,.1,2.2],[Pt(1.4,.4,1.4),9145976,.1,3.6],[Pt(1.1,.8,.9),9145976,1.8,.3,.5,.3],[Bi(.95,.2),6266954,.1,3.82],[Bi(.8,.16),6266954,1.8,.72,.5]])],lake:()=>[Jt([[zt(.24,.4,4.2,6),3877926,0,2.1],[zt(.18,.25,3.6,6),4469289,.16,5.8,0,-.09],[zt(.12,.18,2.6,6),4469289,.2,8.6,0,.07],[zt(.05,.09,2.2,5),3877926,-.75,6.6,.1,1.05],[zt(.05,.09,1.7,5),3877926,1,8.1,0,-.95],[zt(.04,.06,1.4,4),3877926,.3,5,.5,-1.2],[Bi(2.5,.55),2832934,.1,10],[Bi(1.8,.5),3623468,.9,10.7,.3],[Bi(1.5,.45),2503455,-1.2,10.5,-.4],[Bi(1.1,.35),3293994,-1.8,7.3,.1],[Bi(.95,.3),2832934,1.8,8.7,.1],[Bi(1.1,.4),4412719,.1,11.4]]),Jt([[qn(1.7,1),3095842,0,1],[qn(1.4,1),3820072,1.5,.8,.3],[qn(1.2,1),2503196,-1.4,.7,-.2],[qn(1,1),4609324,.4,2.3,-.3],...[0,1,2,3,4].map(n=>[zt(.02,.05,2.4,4),3352095,Math.sin(n*2.2)*1.1,2.7,Math.cos(n*2.2)*.8,Math.sin(n*3.1)*.5])]),Jt([0,1,2,3,4,5,6,7].flatMap(n=>{let t=Math.sin(n*2.4)*(.3+n*.09),e=Math.cos(n*2.4)*(.3+n*.09),i=2.1+n*37%5*.22,s=Math.sin(n*1.7)*.12;return[[zt(.03,.05,i,4),n%2?8223292:6645807,t,i/2,e,s],...n%3?[[zt(.1,.1,.5,6),5911584,t-Math.sin(s)*i/2,i,e,s]]:[]]}))]},Ad={woods:()=>({solid:Jt([[zt(2.1,3.3,13,8),15327954,0,6.5],[zt(2.5,2.5,.5,8),8016440,0,12.8],[Qe(2.6,3,8),10829871,0,14.6],[Pt(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Pt(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Pt(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:Jt([[zt(3.4,5,10,8),11031866,0,5],[zt(2.2,3,6,8),12875082,0,13],[new hi(4.2),11558975,.4,19],[zt(4.6,6,8,9),12083778,11,4,-3],[zt(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:Jt([[Pt(9,4,7),8015412,0,2],[Pt(9.2,.5,7.2),6109734,0,4.1],[lv(10.4,3.6,8.6),15922943,0,4.3],[Pt(1.1,3.4,1.1),7171964,2.8,7,-1],[Pt(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:is([[Pt(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Pt(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:Jt([[zt(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[zt(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[zt(2.3,2.3,.4,12),3095116,0,18.4],[Qe(1.7,1.7,12),13184820,0,21.4]]),glow:is([[zt(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:Jt([[new ii(13,.35,6,40),8423592,0,17],[Pt(1,19,1),5857656,-4,8.6,1.6,-.42],[Pt(1,19,1),5857656,4,8.6,1.6,.42],[Pt(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Pt(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:is([[new ii(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Pt(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:Jt([[Pt(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Pt(t,2.4,t),n%2?15852752:15325376,0,e],[Qe(t*1.06,1.3,4),4020840,0,e+1.75],[Pt(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[zt(.1,.16,3,5),14066748,0,18]]),glow:is([0,1,2,3].map(n=>[Pt(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:Jt([[Qe(4.6,22,6),3090224,0,10.5],[Qe(3.4,14,6),3879484,5.6,6.6,1.5],[Qe(2.8,10,6),2761258,-4.6,4.6,2]]),glow:is([[Bi(7.4,.3),16734740,.6,.1,.6],[Pt(.34,7,.3),16742946,.7,5,3.05,.12],[Pt(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:Jt([[new Un(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[zt(6.3,6.6,1.2,14),9146790,0,.4],[new Un(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[zt(3.8,4,1,12),9146790,9.4,.3,1.5],[zt(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new Un(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[zt(3,3.2,.9,12),9146790,-8.6,.3,2],[zt(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[zt(.18,.34,15,6),10133942,-3,7.5,-6.5],[Pt(2.6,.16,.16),10133942,-3,11.5,-6.5],[zt(.25,.35,5,6),10133942,12.6,2.5,-5],[zt(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:is([...[-2,-1,0,1,2].map(n=>[Pt(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Pt(1.5,.7,.3),8381439,9.4,1.8,4.9],[Pt(1.2,.6,.3),8381439,-8.6,1.6,4.6],[qn(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:Jt([...[0,1,2,3,4].map(n=>[Pt(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Pt(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Pt(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Pt(4.6,3.4,4.2),10132614,0,16.6],[Pt(5.4,.7,5),11907993,0,18.6],[Pt(1.6,2.4,.3),3095092,0,16.2,2.1],[zt(.5,.7,1.6,7),9145976,-4.6,.9,12],[zt(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:is([[Qe(.5,1.3,6),16752688,-4.6,2.3,12],[Qe(.5,1.3,6),16752688,4.6,2.3,12],[Pt(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3}),lake:()=>({solid:Jt([...[-3,3].flatMap(n=>[-3,0,3].map(t=>[zt(.2,.24,5,6),3352095,n,-.6,t])),[Pt(8.4,.35,8.4),5914672,0,1.9],[Pt(6,3.2,5.6),7158318,0,3.6,-.6],[lv(7.4,2.6,7),3813432,0,5.1],[Pt(1.3,2.3,.2),3352095,-1.4,3.2,2.25],[Pt(1.9,.25,17),7032120,2.6,1.8,-12],...[0,1,2,3,4].flatMap(n=>[[zt(.12,.14,5,5),3352095,1.8,0,-5.5-n*3.6],[zt(.12,.14,5,5),3352095,3.4,0,-5.5-n*3.6]]),[zt(.07,.09,3,5),3352095,3.4,3.4,-20],[zt(.07,.09,3,5),3352095,-3.8,3.4,3.8]]),glow:is([[Pt(1.5,1.2,.12),16761450,1.4,3.9,2.22],[qn(.32),16765066,3.4,5.1,-20],[qn(.32),16765066,-3.8,5.1,3.8]]),off:25,grow:1.25})},uv=()=>Jt([[Pt(1.6,.7,4.6),16250094,0,.3],[Pt(1.7,.2,4.7),3108804,0,.62],[zt(.07,.09,6.4,5),9071176,0,3.8,.3],[b3(),16777215,0,1]]);function Rd(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=ze(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new gs(n);r.wrapS=r.wrapT=qs,r.colorSpace=Nn;let o=Object.assign(new xi({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let p=new On(l,c+24,h),d=p.attributes.uv,u=p.attributes.normal;for(let y=0;y<d.count;y++)d.setXY(y,u.getY(y)?.01:d.getX(y)*l/16,u.getY(y)?.01:d.getY(y)*(c+24)/32);p.translate(0,c/2-12,0);let f=y=>is([[Pt(l+.5,.35,.3),y,0,c-.6,h/2+.1],[Pt(l+.5,.35,.3),y,0,c-.6,-h/2-.1],[Pt(.3,.35,h+.5),y,l/2+.1,c-.6],[Pt(.3,.35,h+.5),y,-l/2-.1,c-.6],[Pt(.4,c*.55,.4),y,l/2+.05,c*.7,h/2+.05]]);return{geo:p,material:o,frames:[16727972,3135743,16763210].map(f)}})}var fv=52,S3=2.4,w3=1.25,E3=130,R0=n=>Object.assign(n,{userData:{own:!0}}),T3=new St(1318204),dv=n=>n.lerp(T3,.86),fl=(n,t)=>R0(new xe({map:Cs(),color:n,transparent:!0,opacity:t,blending:Bn,depthWrite:!1,fog:!1}));function C0(n){let t=new Nc(16773590,62,130,.52,.8,.6);n.add(t,t.target);let e=[-.62,.62].map(i=>{let s=new Xi(R0(new Oi({map:Cs(),color:16773590,transparent:!0,blending:Bn,depthWrite:!1})));return s.scale.setScalar(.9),s.userData.side=i,s.userData.moving=!0,n.add(s),s});return{frame(i){let s=Math.sin(i.h),r=Math.cos(i.h);t.position.set(i.x+s*2.4,i.y+5,i.z+r*2.4),t.target.position.set(i.x+s*24,i.y-.5,i.z+r*24);for(let o of e)o.position.set(i.x+s*2.12+r*o.userData.side,i.y+.62,i.z+r*2.12-s*o.userData.side)}}}var A0=null;function Cd(n,t){t&&!n.userData.ahead&&(A0||={geo:new ni(6,17).rotateX(-Math.PI/2).translate(0,.1,10),mat:fl(16773324,.3)},n.add(n.userData.ahead=new Zt(A0.geo,A0.mat))),n.userData.ahead&&(n.userData.ahead.visible=t)}function pv(n,t){let e=[],i=t.spokes,s=t.half+S3,r=(v,w,M,E)=>{t.clear(v,w)&&e.push({x:v,z:w,face:Math.atan2(-E,M),lean:0,spin:0,way:0,down:!1})};for(let v of t.rings)for(let w=0,M=Math.round(Math.PI*2*v/fv/2)*2;w<M;w++){let E=(w+.5)/M*Math.PI*2,_=w%2?1:-1,g=Math.sin(E),S=Math.cos(E);i.every(A=>Math.abs(Math.atan2(Math.sin(E-A),Math.cos(E-A)))*v>20)&&r(g*(v+s*_),S*(v+s*_),g*_,S*_)}for(let v of i)for(let w=44,M=0;w<t.ring-20;w+=fv,M++){if(t.rings.some(S=>Math.abs(S-w)<20))continue;let E=M%2?1:-1,_=Math.cos(v)*E,g=-Math.sin(v)*E;r(Math.sin(v)*w+_*s,Math.cos(v)*w+g*s,_,g)}let o=(v,w)=>{let M=new Ti(v,w,e.length);return M.frustumCulled=!1,n.add(M),M},a=o(Jt([[zt(.09,.15,6.4,8),5857914,0,3.2],[Pt(2.3,.12,.12),5857914,-1.1,6.3],[Pt(1,.16,.4),3949398,-2.1,6.27]]),Gn);a.castShadow=!0;let l=o(Jt([[Pt(.84,.06,.3),16777215,-2.1,6.17]]),R0(new xe({color:t.night?new St(16765066).multiplyScalar(3):15986658}))),c=new ni(26,26).rotateX(-Math.PI/2).translate(-3.6,.075,0),h=t.night?o(c,fl(16762490,.55)):null,p=new rn,d=new Y,u=new Y(0,1,0),f=new $i;function y(v,w){p.position.set(v.x,0,v.z),p.scale.setScalar(1),f.setFromAxisAngle(u,v.face),p.quaternion.setFromAxisAngle(d.set(Math.cos(v.way),0,-Math.sin(v.way)),v.lean).multiply(f),p.updateMatrix(),a.setMatrixAt(w,p.matrix),a.instanceMatrix.needsUpdate=!0,p.scale.setScalar(v.down?0:1),p.updateMatrix(),l.setMatrixAt(w,p.matrix),l.instanceMatrix.needsUpdate=!0,h&&(h.setMatrixAt(w,p.matrix),h.instanceMatrix.needsUpdate=!0)}e.forEach(y);let m=t.night?C0(n):null,x=0;return{posts:e,count(){let v=x;return x=0,v},update(v,w){let M=Math.hypot(v.vx,v.vz),E=Math.sin(v.h),_=Math.cos(v.h);e.forEach((g,S)=>{let A=g.x-v.x,T=g.z-v.z,L=Math.abs(A)+Math.abs(T);if(g.down&&g.spin&&(g.spin+=Math.sin(Math.max(.2,g.lean))*9*w,g.lean+=g.spin*w,g.lean>1.53&&(g.lean=1.53,g.spin=g.spin>1.2?-g.spin*.22:0),g.moved=!0),g.down){L>E3*1.4&&(g.down=!1,g.lean=g.spin=0,g.moved=!0);return}if(L>4||M<2||v.y>5)return;let B=Math.max(-1.2,Math.min(1.2,A*E+T*_));Math.hypot(A-E*B,T-_*B)>w3||(Object.assign(g,{down:!0,moved:!0,way:Math.atan2(v.vx,v.vz),spin:1.6+M*.07}),x++,v.vx*=.985,v.vz*=.985)})},frame(v){e.forEach((w,M)=>{w.moved&&(y(w,M),w.moved=!1)}),m?.frame(v)}}}var ee=8,gn=2,dl=Y,I0=200,Yn=(n,t)=>n.bank*yt(t,-ee-1,ee+1),mv=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function A3(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=ze(7),s=o=>(o+ee)/(ee*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let p=0;p<5;p++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new gs(t);return r.wrapS=r.wrapT=qs,r.colorSpace=Nn,r}var Tr=A3(),Jo=new Yi({color:14673132,metalness:.8,roughness:.38,side:Be}),Gn=new xi({vertexColors:!0,flatShading:!0}),R3=new St,L0=(n,t,e)=>{let i=(n*7.31+t*3.17)%1,s=(n*1.73+t*9.41)%1;return R3.setRGB(1+i*e,1+s*e*.6,1-Math.abs(i)*e*.7).multiplyScalar(1-Math.abs(s)*e*.8)},Zo=Qy(new xi({vertexColors:!0,side:Be})),P0=new xe({color:new St(16767392).multiplyScalar(2.4)});function D0(n,t){let e=new Ve,i=y=>Object.assign(y,{userData:{own:!0}}),s=new Un(760,32,40),r=[],o=new St,[a,l,c]=n.sky.map(y=>new St(y)),h=s.attributes.position;for(let y=0;y<h.count;y++){let m=h.getY(y);m<110?o.lerpColors(c,l,yt(m/110,0,1)):o.lerpColors(l,a,yt((m-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new $t(r,3)),e.add(new Zt(s,i(n.clouds?iv(rh(n.clouds)):new xe({vertexColors:!0,side:Pn,fog:!1,depthWrite:!1,toneMapped:!0}))));let p=qo(n).clone().multiplyScalar(640),d=new Xi(i(new Oi({map:Ky(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.night?.2:n.stars?.3:.75,blending:Bn,depthWrite:!1})));d.position.copy(p),d.scale.set(...n.clear||n.night?[230,230,1]:[760,540,1]),e.add(d);let u=new Zt(new eo(30,32),i(new xe({color:new St(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1,transparent:!0,depthWrite:!1})));u.position.copy(p),u.lookAt(0,0,0),n.storm||e.add(u);for(let y=0;y<(n.clear||n.clouds?0:12);y++){let m=y/12*Math.PI*2+t()*.3,x=560,v=90+t()*150,w=new Xi(i(new Oi({map:Cs(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));w.position.set(Math.sin(m)*x,v,Math.cos(m)*x),w.scale.set(160+t()*180,18+t()*30,1),e.add(w)}if(n.stars){let y=[];for(let v=0;v<260;v++){let w=t()*Math.PI*2,M=.25+t()*1.2,E=740;y.push(Math.sin(w)*Math.cos(M)*E,Math.sin(M)*E,Math.cos(w)*Math.cos(M)*E)}let m=new _e;m.setAttribute("position",new $t(y,3));let x=new to(m,i(new gr({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let y=document.createElement("canvas");y.width=y.height=256;let m=y.getContext("2d"),x=ze(5);m.beginPath(),m.arc(128,128,120,0,7),m.clip(),m.fillStyle="#2a6fd0",m.fillRect(0,0,256,256);for(let E=0;E<9;E++){m.fillStyle=E%3?"#4fa564":"#c2a765",m.beginPath();let _=x()*256,g=x()*256;for(let S=0;S<9;S++){let A=S/9*6.283,T=14+x()*32;m.lineTo(_+Math.cos(A)*T*1.3,g+Math.sin(A)*T)}m.fill()}m.strokeStyle="rgba(255,255,255,.75)",m.lineCap="round";for(let E=0;E<16;E++){m.lineWidth=3+x()*8;let _=x()*256,g=x()*256;m.beginPath(),m.moveTo(_,g),m.quadraticCurveTo(_+24,g-10,_+30+x()*44,g+4),m.stroke()}let v=m.createRadialGradient(168,96,30,128,128,128);v.addColorStop(0,"rgba(4,6,16,0)"),v.addColorStop(.62,"rgba(4,6,16,.18)"),v.addColorStop(1,"rgba(4,6,16,.94)"),m.fillStyle=v,m.fillRect(0,0,256,256);let w=new gs(y);w.colorSpace=Nn;let M=new Xi(Object.assign(new Oi({map:w,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[w]}}));M.position.set(-190,205,610),M.scale.setScalar(150),e.add(M)}if(n.peak){let{x:y,r:m,h:x,color:v,top:w,glow:M}=n.peak,E=.72,_=T=>new St(T).lerp(c,M?.14:.32),g=(T,L,B,H,X,Z=1)=>{let rt=new Zt(new gi(L,T,H-B,18,1,!0),i(new xe({color:M&&Z>1?new St(X).multiplyScalar(Z):_(X),fog:!1})));rt.position.set(y,(B+H)/2-45,590),e.add(rt)},S=M?26:8,A=T=>m+(S-m)*(1-(1-T)**1.7);for(let T=0;T<6;T++)g(A(T/6),A((T+1)/6),x*T/6,x*(T+1)/6,!M&&(T+1)/6>E?w:v);if(M){g(S-1,S-5,x-1,x+3,w,2.4);let T=new Xi(i(new Oi({map:Cs(),color:w,fog:!1,transparent:!0,opacity:.55,blending:Bn,depthWrite:!1})));T.position.set(y,x-30,560),T.scale.set(230,170,1),e.add(T)}}function f(y,m,x,v){let w=[],M=[],E=[],_=[],S=(H,X,Z,rt)=>{w.push(Math.sin(H)*Z,X,Math.cos(H)*Z),M.push(rt.r,rt.g,rt.b)};for(let H=0;H<84;H++){let X=H/84*Math.PI*2,Z=X+Math.PI*2/84*(.7+t()*.3),rt=m*(.3+t()**2*.7)-25;S(X,-70,y,v),S(Z,-70,y,v),S(Z,rt,y,x),S(X,-70,y,v),S(Z,rt,y,x),S(X,rt,y,x);for(let J=0;J<9;J++){let gt=X+(Z-X)*(.12+t()*.76),N=-20+t()*(rt+14);if(N>rt-5)continue;E.push(Math.sin(gt)*(y-3),N,Math.cos(gt)*(y-3));let k=new St(t()<.7?16765066:t()<.5?8378623:16748496);_.push(k.r,k.g,k.b)}}let A=new _e;A.setAttribute("position",new $t(w,3)),A.setAttribute("color",new $t(M,3));let T=new Zt(A,i(new xe({vertexColors:!0,fog:!1,side:Be})));T.frustumCulled=!1,e.add(T);let L=new _e;L.setAttribute("position",new $t(E,3)),L.setAttribute("color",new $t(_,3));let B=new to(L,i(new gr({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));B.frustumCulled=!1,e.add(B)}return n.treeline?(n.hills.forEach((y,m)=>{let x=650-m*90,v=520,w=[],M=new St(y).lerp(c,m?.04:.2),E=Array.from({length:v},(A,T)=>{let L=T/v*Math.PI*2,B=m?2.5*Math.sin(L*3+1.2)+1.6*Math.sin(L*7)-.4:3.4+1.2*Math.sin(L*5)+.8*Math.sin(L*11+2);return B<0?-9:B+(2+7*t()**2.5)*(.6+.4*Math.sin(L*9+m))}),_=(A,T)=>{let L=A/v*Math.PI*2;return[Math.sin(L)*x,T,Math.cos(L)*x]};for(let A=0;A<v;A++){let T=(A+1)%v;w.push(..._(A,-40),..._(A+1,-40),..._(A+1,E[T]),..._(A,-40),..._(A+1,E[T]),..._(A,E[A]))}let g=new _e;g.setAttribute("position",new $t(w,3));let S=new Zt(g,i(new xe({color:M,fog:!1,side:Be})));S.frustumCulled=!1,e.add(S)}),e):(n.hills.forEach((y,m)=>{let x=660-m*55,v=96,w=[],M=[],E=new St(y).lerp(c,[.5,.28,.08][m]),_=n.patchName==="ice"?new St(16180978).lerp(c,[.35,.2,.05][m]):null,g=(n.tall||[150,100,55])[m],S=[];if(n.skyline)return f(x,g,E,E.clone().lerp(c,.3));for(let L=0;L<v;L++)S.push((L%2?.35+t()*.3:.65+t()*.35)*g*(.75+.25*Math.sin(L*.37+m*2)));for(let L=0;L<v;L++){let B=L/v*Math.PI*2,H=(L+1)/v*Math.PI*2,X=S[L],Z=S[(L+1)%v],rt=(nt,R)=>[Math.sin(nt)*x,R,Math.cos(nt)*x],J=(nt,R)=>nt.forEach((j,q)=>{w.push(...j),M.push(R[q].r,R[q].g,R[q].b)}),gt=E.clone().lerp(c,.35);J([rt(B,-70),rt(H,-70),rt(H,Z-25)],[gt,gt,E]),J([rt(B,-70),rt(H,Z-25),rt(B,X-25)],[gt,E,E]);let N=S[(L+v-1)%v],k=H-B;if(_&&X>g*.62&&X>=N&&X>=Z){let nt=(R,j)=>[Math.sin(R)*(x-2),j,Math.cos(R)*(x-2)];J([nt(B,X-25),nt(B-k*.55,X+(N-X)*.55-25),nt(B+k*.55,X+(Z-X)*.55-25)],[_,_,_])}}let A=new _e;A.setAttribute("position",new $t(w,3)),A.setAttribute("color",new $t(M,3));let T=new Zt(A,i(new xe({vertexColors:!0,fog:!1,side:Be})));T.frustumCulled=!1,e.add(T)}),e)}function C3(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([P0,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new Y;for(let h of i){let p=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();p.deleteAttribute("uv"),p.applyMatrix4(h.matrixWorld);let d=h.material.color,u=p.attributes.position.count,f=new Float32Array(u*3);for(let m=0;m<u;m++)f.set([d.r,d.g,d.b],m*3);p.setAttribute("color",new un(f,3));let y=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(y)||a.set(y,[]),a.get(y).push(p),h.geometry.dispose(),h.removeFromParent()}for(let[h,p]of a){let d=new Zt(fo(p),Gn);d.castShadow=!0,h.add(d),p.forEach(u=>u.dispose())}let c=new Map;for(let h of r){let p=t(l.setFromMatrixPosition(h.matrixWorld).z),d=p.id+"|"+h.material.id;c.has(d)||c.set(d,{into:p,material:h.material,list:[]}),c.get(d).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:p,list:d}of c.values())h.add(new Zt(fo(d),p)),d.forEach(u=>u.dispose())}function N0(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==Tr&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function gv(n,t){let e=[new dl(0,0,-60),new dl(0,0,0),new dl(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=t.sweep?Math.sin(o*t.sweep)*t.limit:yt(i+(n()-.5)*t.bend,-t.limit,t.limit),s=yt(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}function xv(n){let{out:t,h:e}=wd(n),i=t.at(-1),s=[[0,0,-60],[0,0,0],[0,0,70],...t.map(r=>[r.x,r.y,r.z])];for(let r=1;r<=3;r++)s.push([i.x+Math.sin(e)*55*r,i.y,i.z+Math.cos(e)*55*r]);return s.map(r=>new dl(...r))}var yv=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},vv=391;function _v(n){let{base:t,layout:e,mirror:i,pieces:s}=vs(n);if(s)return xv(s);let r=ze(en(t));for(let o=0;o<vv;o++)r();return yv(gv(r,S0(e)),i)}function Mv(n,t,e){N0(n,e);let i=new Ve,s=new Ve;i.add(s),n.add(i);let r=new Map,o=(C,U=i)=>{let V=(U===s?"x":"w")+Math.floor(C/I0);if(!r.has(V)){let z=new Ve;z.userData.z=(Math.floor(C/I0)+.5)*I0,U.add(z),r.set(V,z)}return r.get(V)},{name:a,place:l,layout:c,old:h,mirror:p,base:d,pieces:u}=vs(t),f=Yo(vs(t)),y=S0(c),m=ze(en(d)),x=ze(en(d+"scenery")),v=ze(en(d+"features"));for(let C=0;C<vv;C++)m();let w=D0(f,x);n.add(w),n.fog=new Do(f.fog,f.haze||.0023);let M=u?xv(u):yv(gv(m,y),p),E=new ja(M,!1,"centripetal"),_=Math.floor(E.getLength()/gn),g=[];for(let C=0;C<=_;C++){let U=C/_,V=E.getPointAt(U),z=E.getTangentAt(U).setY(0).normalize();g.push({pos:V,t:z,r:new dl(z.z,0,-z.x),patch:!1,lift:0,curve:0,bank:0})}for(let C=3;C<_-3;C++)g[C].curve=De(Math.atan2(g[C-3].t.x,g[C-3].t.z),Math.atan2(g[C+3].t.x,g[C+3].t.z))/(6*gn);let S=24,A=_-40,T=A-S,L=C=>Math.floor(S+T*C);for(let C=0;C<6&&!y.plain&&!u;C++){let U=L(.08+C*.15+m()*.05);for(let V=U;V<U+30;V++)g[V]&&(g[V].patch=!0)}for(let C=0;C<y.ramps;C++){let U=L(.14+C*.9/y.ramps+m()*.03);for(let V=0;V<8;V++)g[U+V].lift=2.6*(V+1)/8}let B=[],H=C=>{let U=0,V=1/0;return g.forEach((z,ct)=>{let lt=(z.pos.x-C.x)**2+(z.pos.z-C.z)**2;lt<V&&(V=lt,U=ct)}),U};[...u||""].forEach((C,U)=>{let V=ys[C].has,z=V&&H(M[2+U*3]),ct=V&&H(M[5+U*3]),lt=Math.round((z+ct)/2);if(V==="ramp")for(let ht=0;ht<8;ht++)g[lt+ht].lift=2.6*(ht+1)/8;if(V==="patch")for(let ht=z+12;ht<ct-12;ht++)g[ht].patch=!0;if(V==="tunnel"){B.push({a:z+14,b:ct-12});for(let ht=z+14;ht<=ct-12;ht++)g[ht].tunnel=!0}}),g.forEach(C=>C.y=C.pos.y+C.lift);let X=C=>g.slice(C-12,C+12).every(U=>!U.lift&&!U.tunnel),Z=[1,2,3,4].map(C=>{let U=L(C/5)+10;for(let V=0;u&&V<90;V++){if(X(U+V))return U+V;if(X(U-V))return U-V}return U});for(let C=0;C<60&&!h&&B.length<y.tunnels;C++){let U=L(.07+v()*.8),V=U+34+Math.floor(v()*26);if(!(V>A-40||Z.some(z=>z>U-10&&z<V+10)||B.some(z=>U<z.b+70&&V>z.a-70))&&!g.slice(U-14,V+20).some(z=>z.lift||Math.abs(z.curve)>.02)){B.push({a:U,b:V});for(let z=U;z<=V;z++)g[z].tunnel=!0}}let rt=(C,U=0)=>B.some(V=>C>V.a-U&&C<V.b+U),J=[];if(f.river)for(let C=0;C<4;C++){let U=L(.03+C*.24+v()*.05);J.push({from:U,to:Math.min(_-4,U+70+Math.floor(v()*70)),side:v()<.5?1:-1})}let gt=(C,U,V)=>V>12&&V<24&&J.some(z=>z.side===U&&C>z.from-3&&C<z.to+3),N=(C,U)=>C.map((V,z)=>{let ct=0,lt=0;for(let ht=Math.max(0,z-U);ht<=Math.min(_,z+U);ht++)ct+=C[ht],lt++;return ct/lt}),k=N(g.map(C=>C.curve),8).map((C,U)=>g.slice(Math.max(0,U-6),U+12).some(V=>V.lift)||U<S+10?0:yt(-C*6.5,-.12,.12));N(k,5).forEach((C,U)=>g[U].bank=C);let nt=(C,U,V,z,ct,lt,ht,Ft=!0,kt=0,re=_)=>{let qe=[],an=[],pi=[],$n=new St,Fn=ht===Tr;for(let me=kt;me<re;me++){let hn=g[me],ln=g[me+1],An=(li,Hs,Xl)=>[li.pos.x+li.r.x*Hs,(lt&&!(ln.lift<hn.lift)?li.y:li.pos.y)+Yn(li,Hs)+Xl,li.pos.z+li.r.z*Hs],Sn=[An(hn,C,V),An(hn,U,z),An(ln,U,z),An(hn,C,V),An(ln,U,z),An(ln,C,V)];$n.set(ct(me));for(let li of Sn)qe.push(...li),an.push($n.r,$n.g,$n.b);let wn=me*gn/(ee*2),zs=(me+1)*gn/(ee*2);pi.push(0,wn,1,wn,1,zs,0,wn,1,zs,0,zs)}let Tn=new _e;Tn.setAttribute("position",new $t(qe,3)),Tn.setAttribute("color",new $t(an,3)),Tn.setAttribute("uv",new $t(pi,2)),Tn.computeVertexNormals();let ue=new Zt(Tn,ht?.isMaterial?ht:Object.assign(new xi({vertexColors:!0,side:Be,map:Fn?Tr:null}),{userData:{own:!Fn}}));Fn&&(ue.material.userData.own=!0),ue.receiveShadow=Ft,ue.frustumCulled=!1,i.add(ue)},R=f.storm==="rain"?Object.assign(new Yi({vertexColors:!0,side:Be,map:Tr,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,j=C=>R?new St(C).multiplyScalar(.62):C;nt(ee,-ee,0,0,C=>j(g[C].lift?4033535:g[C].patch?f.patch:f.road),!0,R||Tr),nt(.16,-.16,.03,.03,C=>C%6<3&&!g[C].patch&&!g[C].lift?16774872:g[C].patch?f.patch:f.road,!0);for(let C of[-1,1]){let U=(ht,Ft,kt,re,qe,an=!0)=>C>0?nt(Ft,ht,re,kt,qe,an):nt(-ht,-Ft,kt,re,qe,an);U(ee-.5,ee-.2,.035,.035,ht=>g[ht].patch?f.patch:15922423);let V=ht=>ht%2?16250094:14689836;U(ee-.05,ee+.2,.02,.18,V),U(ee+.2,ee+.62,.18,.18,V),U(ee+.62,ee+.82,.18,0,V),U(ee+.82,ee+1.3,-.02,-.02,()=>3948359);let z=new St(f.ground),ct=new St,lt=(ht,Ft)=>kt=>ct.copy(z).multiplyScalar(1+.07*Math.sin(kt*ht+Ft+C)+.05*Math.sin(kt*ht*2.7+Ft*3));U(ee+1.3,26,-.05,-3,lt(.05,0),!1),U(26,80,-3,-28,lt(.03,2),!1),U(80,130,-28,-52,()=>f.ground,!1);for(let[ht,Ft]of[[.42,.62],[.74,.94]])nt(C*(ee+.98),C*(ee+.98),ht,Ft,()=>16777215,!0,Jo,!1)}let q=f.sea?f.sea.y??Math.min(...g.map(C=>C.pos.y))-f.sea.near:-58,Q=f.sea&&bd(f,{...f.sea,clouds:f.clouds&&rh(f.clouds),sun:qo(f)}),vt=new Zt(new ni(6e3,6e3),Q||_d(f.ground));vt.rotation.x=-Math.PI/2,vt.position.set(0,q,1200),vt.userData.keep=!0,i.add(vt);let ut=C=>Object.assign(new xe({color:new St(f.river.color).multiplyScalar(f.river.glow*C),side:Be}),{userData:{own:!0}});for(let{from:C,to:U,side:V}of J){let z=ct=>-.05-(ct-ee-1.3)/16.7*2.95;nt(V*14.5,V*21.5,z(14.5)+.06,z(21.5)+.06,()=>16777215,!1,ut(.55),!1,C,U),nt(V*16,V*20,z(16)+.1,z(20)+.1,()=>16777215,!1,ut(1),!1,C,U)}for(let{a:C,b:U}of B){for(let ue of[-1,1])nt(ue*(ee+.8),ue*10.6,.01,.01,()=>4870504,!1,null,!0,C,U);let V=12,z=[],ct=[],lt=new St,ht=(ue,me,hn,ln,An,Sn=0)=>{let wn=g[ue],zs=me/V*Math.PI,li=Math.cos(zs)*(hn+Sn),Hs=wn.pos.y+An+Math.sin(zs)*(ln+Sn);return[wn.pos.x+wn.r.x*li,Hs,wn.pos.z+wn.r.z*li]},Ft=(ue,me,hn,ln,An)=>{z.push(...ue,...me,...hn,...ue,...hn,...ln),lt.set(An);for(let Sn=0;Sn<6;Sn++)ct.push(lt.r,lt.g,lt.b)},kt=Array.from({length:U-C+3},()=>Array.from({length:V+1},()=>v()*2.6)),re=new St(f.ground).multiplyScalar(f.dim?1.25:.82),qe=re.clone().multiplyScalar(.86);for(let ue=C;ue<U;ue+=2)for(let me=0;me<V;me++){let hn=Math.min(U,ue+2),ln=ue-C,An=hn-C;Ft(ht(ue,me,10.4,9.5,-1.2),ht(ue,me+1,10.4,9.5,-1.2),ht(hn,me+1,10.4,9.5,-1.2),ht(hn,me,10.4,9.5,-1.2),ln/2%6<1?9147832:5857919),Ft(ht(ue,me,16,14.5,-4,kt[ln][me]),ht(ue,me+1,16,14.5,-4,kt[ln][me+1]),ht(hn,me+1,16,14.5,-4,kt[An][me+1]),ht(hn,me,16,14.5,-4,kt[An][me]),(ln/2+me)%2?re:qe)}for(let ue of[C,U])for(let me=0;me<V;me++)Ft(ht(ue,me,10.4,9.5,-1.2),ht(ue,me+1,10.4,9.5,-1.2),ht(ue,me+1,16,14.5,-4,kt[ue-C][me+1]),ht(ue,me,16,14.5,-4,kt[ue-C][me]),4870248);let an=new _e;an.setAttribute("position",new $t(z,3)),an.setAttribute("color",new $t(ct,3)),an.computeVertexNormals();let pi=new Zt(an,Object.assign(new xi({vertexColors:!0,side:Be}),{userData:{own:!0}}));pi.castShadow=!0,i.add(pi);let $n=[],Fn=(ue,me,hn,ln,An)=>{let Sn=(Xl,$p)=>ht(Xl,$p,An,An-.9,-1.2),wn=Sn(ue,me),zs=Sn(ue,ln),li=Sn(hn,ln),Hs=Sn(hn,me);$n.push(...wn,...zs,...li,...wn,...li,...Hs)};for(let ue=C;ue<U;ue+=2)for(let[me,hn]of[[2.6,2.7],[V-2.7,V-2.6]])Fn(ue,me,Math.min(U,ue+2),hn,10.25);for(let ue of[C,U]){let me=g[ue],hn=ue===C?-.08:.08;for(let ln=0;ln<V;ln++){let An=wn=>(wn[0]+=me.t.x*hn,wn[2]+=me.t.z*hn,wn),Sn=[ht(ue,ln,10.4,9.5,-1.2),ht(ue,ln+1,10.4,9.5,-1.2),ht(ue,ln+1,10.8,9.9,-1.2),ht(ue,ln,10.8,9.9,-1.2)].map(An);$n.push(...Sn[0],...Sn[1],...Sn[2],...Sn[0],...Sn[2],...Sn[3])}}let Tn=new _e;Tn.setAttribute("position",new $t($n,3)),i.add(new Zt(Tn,Object.assign(new xe({color:new St(l==="city"?3135743:16763274).multiplyScalar(1.7),side:Be}),{userData:{own:!0}})))}let pt=new rn,Mt=(C,U,V,{parent:z=i,shadow:ct=!1,vary:lt=0}={})=>{let ht=new Map;for(let Ft of V){let kt=o(Ft.v.z,z);ht.has(kt)||ht.set(kt,[]),ht.get(kt).push(Ft)}for(let[Ft,kt]of ht){let re=new Ti(C,U,kt.length);kt.forEach((qe,an)=>{pt.position.copy(qe.v),pt.rotation.set(0,qe.rot||0,0),pt.scale.setScalar(qe.sc||1),pt.updateMatrix(),re.setMatrixAt(an,pt.matrix),lt&&re.setColorAt(an,L0(qe.v.x,qe.v.z,lt))}),re.castShadow=ct,re.computeBoundingSphere(),Ft.add(re)}},Rt=(C,U,V)=>C.pos.y+Yn(C,V*Math.min(U,ee+1))-(U<26?.05+(U-ee-1.3)/16.7*2.95:U<80?3+(U-26)/54*25:28+(U-80)/50*24),Tt=(C,U=ee+5)=>g.every((V,z)=>z%4||(V.pos.x-C.x)**2+(V.pos.z-C.z)**2>(V.tunnel?Math.max(U,21):U)**2),Wt=C=>!f.sea||C.y>q+(f.reeds?.6:1.5),ne=[];for(let C=0;C<_;C+=3)for(let U of[-1,1]){if(m()<.25)continue;let V=13+m()*40,z=g[C],ct=z.pos.clone().addScaledVector(z.r,U*V);if(!Tt(ct))continue;ct.y=Rt(z,V,U);let lt={v:ct,sc:.7+m()*.8,rot:m()*7};Wt(ct)&&!gt(C,U,V)&&ne.push(lt)}let[bt,Ct,It,Bt,Dt]=ah[l]();Er(bt),Er(Ct),Er(It,.6);let ae=ne.filter((C,U)=>U%5);Mt(bt,Gn,ae.filter((C,U)=>U%3),{shadow:!0,vary:.22}),Mt(Ct,Gn,ae.filter((C,U)=>!(U%3)),{shadow:!0,vary:.22}),Mt(It,Gn,ne.filter((C,U)=>!(U%5))),Bt&&Mt(Bt,Ls,ae.filter((C,U)=>!(U%3))),Dt&&Mt(Dt,Ls,ne.filter((C,U)=>!(U%5)));let qt=[];for(let C=0;C<_;C+=2)for(let U of[-1,1]){let V=34+x()*60,z=g[C],ct=z.pos.clone().addScaledVector(z.r,U*V).addScaledVector(z.t,x()*4);if(!Tt(ct))continue;ct.y=Rt(z,V,U);let lt={v:ct,sc:.9+x()*1.1,rot:x()*7};Wt(ct)&&!f.towers&&qt.push(lt)}if(Mt(bt,Gn,qt.filter((C,U)=>U%3),{parent:s,vary:.22}),Mt(Ct,Gn,qt.filter((C,U)=>!(U%3)),{parent:s,vary:.22}),Bt&&Mt(Bt,Ls,qt.filter((C,U)=>!(U%3)),{parent:s}),f.towers){let C=[[],[],[]],U=z=>Math.min(...g.map((ct,lt)=>lt%3?1/0:Math.hypot(ct.pos.x-z.x,ct.pos.z-z.z))),V=[];for(let z=4;z<_;z+=9)for(let ct of[-1,1])for(let lt of[25,48,72]){let ht=g[z],Ft=lt+v()*9,kt=ht.pos.clone().addScaledVector(ht.r,ct*Ft);if(v()<.12||U(kt)<21||V.some(qe=>(qe.x-kt.x)**2+(qe.z-kt.z)**2<400))continue;kt.y=Rt(ht,Ft,ct),V.push(kt);let re=lt===25?v()<.75?0:1:Math.floor(v()*3);C[re].push({v:kt,rot:Math.atan2(ht.t.x,ht.t.z),tone:Math.floor(v()*3),far:lt>60})}Rd().forEach(({geo:z,material:ct,frames:lt},ht)=>{Mt(z,ct,C[ht].filter(Ft=>!Ft.far)),Mt(z,ct,C[ht].filter(Ft=>Ft.far),{parent:s}),lt.forEach((Ft,kt)=>Mt(Ft,Ls,C[ht].filter(re=>re.tone===kt)))})}let ie=Ad[l](),Ae=[];for(let C=0;C<24&&Ae.length<3;C++){let U=L(.06+C%3*.3+v()*.24),V=v()<.5?1:-1,z=g[U],ct=ie.off+v()*6,lt=z.pos.clone().addScaledVector(z.r,V*ct);lt.y=Rt(z,ct,V)-.6,!(!Tt(lt,ie.off-12)||!Wt(lt)||Ae.some(ht=>ht.v.distanceTo(lt)<250))&&Ae.push({v:lt,rot:Math.atan2(-z.r.x*V,-z.r.z*V),sc:ie.grow||1})}if(Mt(ie.solid,Gn,Ae,{shadow:!0}),ie.glow&&Mt(ie.glow,Ls,Ae),f.sea){let C=[];for(let U=10;U<_;U+=26)for(let V of[-1,1]){let z=g[U],ct=z.pos.clone().addScaledVector(z.r,V*(105+v()*90));ct.y=q;let lt={v:ct,rot:v()*7,sc:1.2+v()*1.4};Tt(ct,95)&&C.push(lt)}Mt(uv(),Gn,C)}let Re=[];for(let C=0;C<_;C+=2)for(let U of[-1,1]){let V=ee+2.4+x()*5,z=g[C],ct=z.pos.clone().addScaledVector(z.r,U*V).addScaledVector(z.t,x()*4);ct.y=Rt(z,V,U);let lt={v:ct,sc:.22+x()*.3,rot:x()*7};!rt(C,3)&&!gt(C,U,V)&&Re.push(lt)}if(Mt(Jt([[Qe(.9,1.6,5),f.tuft[0],0,.7],[Qe(.7,1.1,5),f.tuft[1],.7,.5]]),Gn,Re,{parent:s}),f.lawn){let[C,U]=f.lawn,V=ze(en(d+"grass")),z=[];for(let ct=0;ct<_;ct+=2)for(let lt of[-1,1])for(let ht=C*(.4+V()*.9);ht>V();ht--){let Ft=ee+1.7+V()**1.8*13,kt=g[ct],re=kt.pos.clone().addScaledVector(kt.r,lt*Ft).addScaledVector(kt.t,V()*4);re.y=Rt(kt,Ft,lt)-.05,!rt(ct,4)&&!gt(ct,lt,Ft)&&Wt(re)&&z.push({v:re,sc:.7+V()*.7,rot:V()*7})}z.sort((ct,lt)=>ct.rot-lt.rot),Mt(ul(f.ground,f.tuft[1],9,U),Zo,z,{parent:s,vary:.2})}if(f.reeds){let C=ze(en(d+"reeds")),U=[];for(let V=0;V<_;V++)for(let z of[-1,1])if(Math.sin(V*.021+z)+C()*1.4>.5)for(let ct=0;ct<2;ct++){let lt=g[V],ht=lt.pos.y+Yn(lt,z*(ee+1))-q,Ft=ht<3?ee+1.3+(ht-.05)/2.95*16.7:26+(ht-3)/25*54,kt=Ft+C()*7-4,re=lt.pos.clone().addScaledVector(lt.r,z*kt).addScaledVector(lt.t,C()*3);Tt(re,ee+3)&&(re.y=Math.max(q-.3,Rt(lt,kt,z)-.1),U.push({v:re,sc:.7+C()*.7,rot:C()*7}))}U.sort((V,z)=>V.rot-z.rot),Mt(ul(2106906,f.tuft[1],11,2.5),Zo,U,{parent:s,vary:.25})}let tt=[],$e=[],Me=[],ke=[];for(let C=8;C<_-4;C+=15){if(rt(C,2))continue;let U=g[C],V=C/15%2<1?1:-1,z=Math.atan2(U.t.x,U.t.z)+(V>0?0:Math.PI),ct=U.pos.clone().addScaledVector(U.r,V*(ee+2.1));ct.y=U.y-U.lift+Yn(U,V*(ee+1))-.1,tt.push([C,V,3]),ke.push([C,V]),$e.push({v:ct,rot:z}),Me.push({v:ct.clone().addScaledVector(U.r,-V*1.7).add(new dl(0,6.35,0)),rot:z})}if(Mt(Jt([[zt(.1,.16,6.5,6),4870236,0,3.25],[Pt(1.9,.1,.1),4870236,-.9,6.5],[Pt(.66,.12,.36),2895928,-1.7,6.46]]),Gn,$e),Mt(Pt(.5,.07,.26),P0,Me),f.night){let C=[],U=[],V=ee-.6,z=6;for(let[ht,Ft]of ke)for(let kt=-z;kt<z;kt++){let re=g[ht+kt],qe=g[ht+kt+1];if(!re||!qe||re.tunnel||qe.tunnel)continue;let an=(Fn,Tn,ue)=>{C.push(Fn.pos.x+Fn.r.x*Tn,(qe.lift<re.lift?Fn.pos.y:Fn.y)+Yn(Fn,Tn)+.05,Fn.pos.z+Fn.r.z*Tn),U.push(.5+(Tn-Ft*4)/22,ue)},pi=.5+kt/(z*2),$n=.5+(kt+1)/(z*2);an(re,V,pi),an(re,-V,pi),an(qe,-V,$n),an(re,V,pi),an(qe,-V,$n),an(qe,V,$n)}let ct=new _e;ct.setAttribute("position",new $t(C,3)),ct.setAttribute("uv",new $t(U,2));let lt=new Zt(ct,fl(16762490,.4));lt.material.side=Be,lt.frustumCulled=!1,lt.userData.moving=!0,i.add(lt)}let Ot=[];for(let C=0;C<=_;C+=2)for(let U of[-1,1]){let V=g[C],z=V.pos.clone().addScaledVector(V.r,U*(ee+1.04));z.y=(C&&g[C-1].lift>V.lift?V.pos.y:V.y)+Yn(V,U*(ee+1))+.42,Ot.push({v:z,rot:Math.atan2(V.t.x,V.t.z)})}Mt(Pt(.12,1.06,.16),_d(5660009),Ot);let on=Jy(),Qt=(C,U,V,z=7.6)=>{let ct=g[C],lt=new Ve,ht=ee+1.7;tt.push([C,1,3],[C,-1,3]);for(let kt of[-ht,ht])Ri(.55,z+3,.55,5857648,kt,(z-3)/2,0,lt),Ri(1.2,.5,1.2,2764600,kt,.1,0,lt);for(let kt of[z-.2,z+2.1])Ri(ht*2+.55,.22,.3,5857648,0,kt,.12,lt);for(let kt=-ht+1.2;kt<ht-1;kt+=2.4){let re=Ri(.12,2.6,.12,7634317,kt,z+.95,.2,lt);re.rotation.z=Math.round(kt/2.4)%2?.75:-.75}let Ft=on.sign(U,ee*2-1,2.1,"#11141d","#ffffff");Ft.position.set(0,z+.95,-.14),Ft.rotation.y=Math.PI,lt.add(Ft),Ri(ee*2-.7,.22,.12,V,0,z+2,-.14,lt),Ri(ee*2-.7,.22,.12,V,0,z-.1,-.14,lt);for(let kt of[-6,-2,2,6]){let re=new Zt(new On(.5,.14,.2),P0);re.position.set(kt,z-.38,-.1),lt.add(re)}lt.position.set(ct.pos.x,ct.y,ct.pos.z),lt.lookAt(lt.position.clone().add(ct.t)),i.add(lt)};for(let C=150,U=0;C<_-60;C+=190,U++){if(g[C].lift||rt(C,8)||Z.some(ct=>Math.abs(ct-C)<30))continue;let[V,z]=mv[U%mv.length];Qt(C,V,z)}let le=[],G=[S+6,S+20,A-20,A-6];for(let C of G)for(let U of[-1,1]){let V=g[C],z=new Ve;tt.push([C,U,8]);for(let lt=0;lt<5;lt++)Ri(1.7,1+lt*.8,14,lt%2?10134453:8555680,U*lt*1.7,(1+lt*.8)/2,0,z);for(let lt of[-7,0,7])Ri(.22,9,.22,5857648,U*8.2,4.5,lt,z);let ct=Ri(7.6,.24,15,C<S+14?4033535:15025467,U*5,9,0,z);ct.rotation.z=U*.12,z.position.copy(V.pos).addScaledVector(V.r,U*(ee+3.6)),z.position.y-=1,z.rotation.y=Math.atan2(V.t.x,V.t.z),i.add(z);for(let lt=0;lt<3;lt++)for(let ht=-6;ht<=6;ht+=1.5){let Ft=V.pos.clone().addScaledVector(V.r,U*(ee+3.6+lt*2)).addScaledVector(V.t,ht+m()*.5);Ft.y=V.pos.y+1+lt,le.push({v:Ft,sc:1,rot:m()*7,row:lt})}}let I=[15025467,4033535,15906852,15922423].map(C=>Jt([[Pt(.36,.48,.24),C,0,.24],[new xs(.15,0),13209446,0,.64]])),ft=[];for(let C of G)for(let U of[-1,1])for(let V=0;V<5;V++)for(let z=-6.6;z<=6.6;z+=.8){if(x()<.25)continue;let ct=g[C],lt=ct.pos.clone().addScaledVector(ct.r,U*(ee+3.6+V*1.7)).addScaledVector(ct.t,z);lt.y=ct.pos.y+V*.8,ft.push({v:lt,rot:Math.atan2(ct.t.x,ct.t.z),shirt:Math.floor(x()*4)})}I.forEach((C,U)=>Mt(C,Gn,ft.filter(V=>V.shirt===U),{parent:U<2?i:s}));let At=[],wt=[];for(let C=30;C<_-30;C+=4){let U=g[C];if(Math.abs(U.curve)<.014||rt(C,4))continue;let V=U.curve>0?-1:1,z=U.pos.clone().addScaledVector(U.r,V*(ee+2.4));z.y=U.y+Yn(U,V*(ee+1))-.2,At.push({v:z}),tt.push([C,V,3]),C%12<4&&wt.push({i:C,outside:V})}let Nt=()=>{let C=new ii(.55,.24,5,9);return C.rotateX(Math.PI/2),C};Mt(Jt([[Nt(),1513759,0,.25],[Nt(),15264752,0,.72],[Nt(),1513759,0,1.19]]),Gn,At,{shadow:!0});for(let{i:C,outside:U}of wt){let V=g[C],z=on.sign(V.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");z.position.copy(V.pos).addScaledVector(V.r,U*(ee+3.3)),z.position.y+=2.2+Yn(V,U*(ee+1)),z.rotation.y=Math.atan2(V.t.x,V.t.z)+Math.PI,i.add(z)}let Ut=[ki.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let C=55,U=0;C<A-10;C+=85,U++){if(rt(C,6))continue;let V=g[C],z=U%2?1:-1,ct=new Ve;Ri(.3,4,.3,2764600,-4,2,0,ct),Ri(.3,4,.3,2764600,4,2,0,ct);let lt=on.sign(Ut[U%Ut.length],10,2.8);lt.position.set(0,5.2,-.02),lt.rotation.y=Math.PI,ct.add(lt),Ri(10.2,3,.1,2764600,0,5.2,.07,ct),ct.position.copy(V.pos).addScaledVector(V.r,z*(ee+7)),ct.position.y-=1.2,ct.lookAt(ct.position.clone().add(V.t)),i.add(ct),tt.push([C,z,5])}Qt(S,ki.gameName.toUpperCase(),"#3d8bff"),Z.forEach((C,U)=>Qt(C,"CHECKPOINT "+(U+1),"#ff7a1a")),Qt(A,"FINISH","#3d8bff");let O=(C,U,V,z)=>{let ct=g[U];C.position.copy(ct.pos).addScaledVector(ct.r,V),C.position.y=Math.max(ct.y,g[U+2].y)+Yn(ct,V)+z,C.rotation.order="YXZ",C.rotation.set(0,Math.atan2(ct.t.x,ct.t.z),Math.atan(ct.bank)),i.add(C)},W=new qi([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(C=>new Et(...C))),K=[],ot=Object.assign(new xe({color:new St(3528447).multiplyScalar(2.4),side:Be}),{userData:{own:!0}});for(let C=0;C<9;C++){let U=L(.05+C*.105+m()*.03),V=g[U];if(V.lift||g[U+6].lift)continue;let z=yt(V.curve*260,-4,4),ct=new Ve;for(let lt=0;lt<3;lt++){let ht=new Zt(new ko(W),ot);ht.rotation.x=Math.PI/2,ht.position.z=lt*2-2,ct.add(ht)}O(ct,U,z,.12),K.push({i:U,x:ct.position.x,z:ct.position.z})}let F=[.65,1.3].flatMap(C=>[0,1,2,3,4,5].map(U=>[Pt(.4,.42,.2),U%2?16250094:14689836,-1+U*.4,C,0])),et=[-1,1].flatMap(C=>[[Pt(.14,1.55,.14),2764600,C,.78,.14],[Pt(.3,.1,.8),2764600,C,.05,.14],[Pt(.22,.22,.22),16757279,C,1.66,.14]]),st=[],at=Jt([...F,...et]);for(let C=0;C<10&&!y.plain;C++){let U=L(.1+C*.088+m()*.02),V=g[U];if(g.slice(U-25,U+8).some(lt=>lt.lift||lt.tunnel)||Z.some(lt=>Math.abs(lt-U)<8))continue;let z=(V.curve>0?-1:V.curve<0||m()<.5?1:-1)*(2.5+m()*3),ct=new Zt(at,Gn);ct.castShadow=!0,ct.position.copy(V.pos).addScaledVector(V.r,z),ct.position.y=V.y+Yn(V,z),ct.rotation.y=Math.atan2(V.t.x,V.t.z),ct.userData.moving=!0,i.add(ct),st.push({i:U,x:ct.position.x,z:ct.position.z,y:ct.position.y,off:z,mesh:ct})}return on.paint(),C3(i,o,[ot,on.surface]),{id:t,name:a,layout:c,S:g,n:_,start:S,finish:A,cps:Z,pads:K,hazards:st,tunnels:B,biome:f,biomeName:l,mirror:p,wet:R,night:!!f.night,lights:f.night?C0(i):null,beside:tt,world:i,sky:w,extra:s,slices:[...r.values()]}}var I3=[15,25,36,47,60,80],bv=Math.PI*.75,P3=Math.PI*2.25;function lh(n,t=I3){let e=n/3.6,i=1;for(;i<t.length&&e>=t[i-1]*.97;)i++;return{gear:i,rpm:Math.min(1,Math.max(.1,e/t[i-1]))}}function Sv(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,{gear:a,rpm:l},c,h){r+=(Math.min(1,l)-r)*Math.min(1,h*22);let p=i/2,d=s/2,u=Math.min(i,s)/2-9,f=m=>bv+(P3-bv)*m;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(p,d,u+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=c?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let m=0;m<30;m++){let x=m/30,v=x<r;t.beginPath(),t.arc(p,d,u,f(x),f(x+.025)),t.lineWidth=9,t.strokeStyle=v?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=v?c?14:6:0,t.stroke()}t.shadowBlur=0;let y=f(r);return t.beginPath(),t.moveTo(p+Math.cos(y)*u*.68,d+Math.sin(y)*u*.68),t.lineTo(p+Math.cos(y)*(u+5),d+Math.sin(y)*(u+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(a)}}}var F0=.621371,L3=3.28084,D3=()=>/-(US|GB|LR)$/i.test(navigator.language||""),ir=xt.get("miles")??D3(),wv=()=>ir;function Ev(n){ir=n,xt.set("miles",n)}var O0=()=>ir?"mph":"km/h",U0=n=>n*(ir?F0:1),Ar=n=>`${Math.round(U0(n))} ${O0()}`,ss=(n,t=1)=>`${(n*(ir?F0:1)).toFixed(t)} ${ir?"miles":"km"}`,Ko=n=>ir?`${+(n*F0).toFixed(n<50?1:0)} miles`:`${n} km`,Ds=(n,t=1)=>`${Math.round(n*(ir?L3:1)/t)*t} ${ir?"ft":"m"}`,Tv=n=>ir?`${(Math.round(n*2.20462/10)*10).toLocaleString("en")} lb`:`${n.toLocaleString("en")} kg`;var B0=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,ch=["","Bronze","Silver","Gold"],N3=["","\u{1F949}","\u{1F948}","\u{1F947}"],Id=3528447,F3=11889663,O3=16761375,z0={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:B0},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:Ar},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>Ds(n)}},k0=(n,t)=>t==null||!t?0:n.medals.filter(e=>z0[n.kind].low?t<=e:t>=e).length;function Av(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(R,j)=>[Math.sin(R)*j,Math.cos(R)*j],h=(R,j,q,Q)=>Array.from({length:Q},(vt,ut)=>c(j+(q-j)*(ut+1)/Q,R)),p=(R,j,q,Q)=>Array.from({length:Q},(vt,ut)=>c(s[R],j+(q-j)*(ut+1)/Q));function d(R,j,q){let Q=[],vt=R;for(let ut=0;ut<q;ut++){vt+=.2;let pt=c(vt,j);for(let Mt=0;Mt<40;Mt++){let[Rt,Tt]=c(vt+t.random()*.06,j+(ut%2?1:-1)*(12+t.random()*34));if(r(Rt,Tt,9)){pt=[Rt,Tt];break}}Q.push(pt)}return Q}let u=t.trials({arc:h,spoke:p,wild:d,ring:e,S:s,TURN:l}).map((R,j)=>({id:`trial${j}`,kind:"trial",...R}));for(let R of u){let[j,q]=R.route[0],[Q,vt]=R.from,ut=Math.atan2(j-Q,q-vt),pt=[Q,vt];t:for(let Mt=0;Mt<60;Mt+=4)for(let Rt of R.open?[0,6,-6]:[i+4.5,-i-4.5]){let Tt=Q-Math.sin(ut)*Mt+Math.cos(ut)*Rt,Wt=vt-Math.cos(ut)*Mt-Math.sin(ut)*Rt;if(r(Tt,Wt,5)){pt=[Tt,Wt];break t}}[R.px,R.pz]=pt,R.h=Math.atan2(j-R.px,q-R.pz),R.x=R.px-Math.sin(R.h)*14,R.z=R.pz-Math.cos(R.h)*14}t.zones.forEach(([R,j,q=e],Q)=>{let[vt,ut]=c(R-34/q,q);u.push({id:`drift${Q}`,kind:"drift",name:t.zoneNames[Q],medals:t.driftMedals,from:R,to:j,r:q,x:vt,z:ut,h:R-34/q+Math.PI/2});for(let pt of[-i+.5,i-.5])o(Array.from({length:21},(Mt,Rt)=>c(R+(j-R)*Rt/20,q+pt)),.4,.07,F3);for(let pt of[R,j])m("DRIFT ZONE",...c(pt,q),pt+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((R,j)=>{let[q,Q]=c(R.a,40);u.push({id:`trap${j}`,kind:"trap",name:t.trapNames[j],medals:[180,210,235],x:q,z:Q,h:R.a})});{let R=t.ramp;u.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:R.x-Math.sin(R.dir)*70,z:R.z-Math.cos(R.dir)*70,h:R.dir})}let f=R=>Object.assign(R,{userData:{own:!0}}),y=(R,j=1)=>f(new xe({color:new St(R).multiplyScalar(1.6),transparent:j<1,opacity:j,depthWrite:j>=1,side:Be}));function m(R,j,q,Q,vt,ut,pt,Mt){let Rt=new Ve,Tt=t.steel,Wt=vt/2-.3;for(let bt of[-Wt,Wt]){let Ct=new Zt(new On(Mt?.5:.16,ut,Mt?.5:.16),Tt);Ct.position.set(bt,ut/2,0),Rt.add(Ct)}let ne=uo(R,vt,Mt?2:1.1,"#11141d",pt);ne.position.y=ut,Rt.add(ll(ne)),Rt.position.set(j,0,q),Rt.rotation.y=Q+Math.PI,n.add(Rt)}let x=new Rc(3.1,4,36),v=new gi(.5,.5,26,8,1,!0),w=y(Id),M=y(Id,.2);for(let R of u)if(R.kind==="trial"){let j=new Zt(x,w),q=new Zt(v,M);j.rotation.x=-Math.PI/2,j.position.set(R.px,.08,R.pz),q.position.set(R.px,13,R.pz),n.add(j,q),m("TIME TRIAL",R.px+Math.sin(R.h)*5,R.pz+Math.cos(R.h)*5,R.h,4.4,3.4,"#35d6ff")}let E=new ii(i-.6,.26,8,40),_=new gi(.6,.6,60,8,1,!0),g=[1,.3].map((R,j)=>{let q=new Ve,Q=y(Id,R);return q.add(new Zt(E,Q)),j||q.add(new Zt(_,M)),q.children[0].position.y=1.6,q.visible=!1,q.userData.skin=Q,n.add(q),q});function S(){g.forEach((R,j)=>{let q=L&&L.route[B+j];if(R.visible=!!q,!q)return;let Q=L.route[B+j-1]||[L.px,L.pz];R.position.set(q[0],0,q[1]),R.rotation.y=Math.atan2(q[0]-Q[0],q[1]-Q[1]),R.userData.skin.color.set(B+j===L.route.length-1?O3:Id).multiplyScalar(1.6)})}let A=()=>{let R=xt.get("events"+a);return R&&typeof R=="object"?R:{}},T=R=>R.kind==="trap"?xt.get(`trap${a}${R.id.slice(4)}`):R.kind==="jump"?xt.get("jump"+a):A()[R.id],L=null,B=0,H=0,X=null,Z=0,rt=null,J={};function gt(){let R=xt.get("eventWins")||{},j=Object.fromEntries(u.map(q=>[t.id+"/"+q.id,k0(q,J[q.id])]).filter(([q,Q])=>Q>(R[q]||0)));Object.keys(j).length&&xt.set("eventWins",{...R,...j})}J=Object.fromEntries(u.map(R=>[R.id,T(R)])),gt();let N=R=>Math.max(k0(R,J[R.id]),xt.get("eventWins")?.[t.id+"/"+R.id]||0);function k(R,j){let q=J[R.id],Q=z0[R.kind],vt=!q||(Q.low?j<q:j>q),ut=k0(R,j),pt=N(R);vt&&((R.kind==="trial"||R.kind==="drift")&&xt.set("events"+a,{...A(),[R.id]:+j.toFixed(2)}),J[R.id]=j,gt());let Mt=ut<3?`${ch[ut+1]} is ${Q.show(R.medals[ut])}`:"";return{text:`${N3[ut]} ${Q.show(j)}${vt&&q?"  NEW BEST":""}`.trim(),more:`${R.name}. ${ut?`${ch[ut]} medal. `:""}${Mt}`,secs:2.4,tone:ut?1040:520,medal:ut,fresh:ut>pt}}let nt=()=>{L=null,X=null,S()};return{events:u,stop:nt,get target(){return L?{x:L.route[B][0],z:L.route[B][1],name:B===L.route.length-1?"Finish":`Gate ${B+1}`}:null},get line(){if(L){let R=[...L.medals].reverse().find(j=>H<=j);return`\u23F1\uFE0F ${B0(H)}   Gate ${B+1} of ${L.route.length}${R?`   ${ch[L.medals.indexOf(R)+1]} ${B0(R)}`:""}`}if(X){let R=X.medals.find(j=>Z<j);return`\u{1F300} ${Math.round(Z)} points${R?`   ${ch[X.medals.indexOf(R)+1]} ${R}`:"   Gold!"}`}return""},table:()=>u.map(R=>{let j=J[R.id],q=N(R),Q=z0[R.kind];return{...R,icon:Q.icon,word:Q.word,medal:q,best:j?Q.show(j):"",want:q<3?`${ch[q+1]}: ${Q.show(R.medals[q])}`:"Gold won"}}),won:()=>u.filter(N).length,record(R,j){let q=u.find(vt=>vt.id===R);return k(q,j)},update(R,j,q){if(q)return null;let Q=u.find(Rt=>Rt.kind==="trial"&&Math.hypot(R.x-Rt.px,R.z-Rt.pz)<4.2)||null,vt=Q&&Q!==rt;if(rt=Q,vt)return L=Q,B=0,H=0,X=null,S(),{text:Q.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(L){H+=j;let[Rt,Tt]=L.route[B];if(Math.hypot(R.x-Rt,R.z-Tt)<i+1){if(B++,B<L.route.length)return S(),{tone:700+B*20};let Wt=L,ne=H;return nt(),k(Wt,ne)}return H>L.medals[0]*1.6+8?(nt(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let ut=Math.hypot(R.x,R.z),pt=(Math.atan2(R.x,R.z)+l*2)%l,Mt=u.find(Rt=>Rt.kind==="drift"&&Math.abs(ut-Rt.r)<i+6&&((pt-Rt.from)%l+l)%l<Rt.to-Rt.from)||null;if(Mt&&!X)return X=Mt,Z=0,{text:"DRIFT ZONE",more:"Swing left and right to stay sideways",secs:1,tone:880};if(X&&Mt===X)R.drifting&&!R.air&&(Z+=Math.abs(Math.sin(yt(R.lead,-1.2,1.2)))*Math.hypot(R.vx,R.vz)*j*12);else if(X){let Rt=X,Tt=Z;if(X=null,Tt>20)return k(Rt,Tt)}return null}}}var Rv=3.4,U3=26,Cv=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],Ns={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},k3={"Apex Annie":56,"Dusty Miles":52,"Backfire Bob":47.5},H0=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=zt(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),Pd=(n,t,e)=>[[Pt(1.5,.18,.06),16774088,0,e,n],[Pt(1.5,.18,.06),16726576,0,e,-t]],B3=[()=>Jt([[Pt(1.8,.62,4),16777215,0,.72],[Pt(1.6,.58,2.2),1778224,0,1.3,-.35],[Pt(1.5,.12,1.8),16777215,0,1.62,-.4],...Pd(2.02,2.02,.78),...H0(.82,1.25)]),()=>Jt([[Pt(1.95,1.75,4.6),16777215,0,1.4],[Pt(1.75,.62,.1),1778224,0,1.75,2.3],[Pt(1.99,.5,1),1778224,0,1.75,1.35],...Pd(2.33,2.33,.8),...H0(.86,1.5)]),()=>Jt([[Pt(1.9,.6,4.9),16777215,0,.85],[Pt(1.7,.75,1.6),1778224,0,1.45,.45],[Pt(1.6,.12,1.4),16777215,0,1.86,.4],[Pt(1.5,.1,1.9),2764602,0,1.17,-1.4],...Pd(2.47,2.47,.9),...H0(.86,1.55)])];function G0(n,t,e,i){let{car:s}=n,r=s.userData;s.visible=t.size>.02,s.position.set(t.x,0,t.z),s.scale.setScalar(Math.max(.02,t.size)),s.rotation.set(0,t.h,0),n.v=t.v,r.body.rotation.z=yt(t.v*t.turn/42,-1,1)*.085,r.body.rotation.x=-yt(t.push/36,-1,1)*.065;let o=t.push<-7;r.halo.visible=o,r.brake.emissiveIntensity=o?3.4:2;for(let a of r.wheels)a.spin.rotation.x+=t.v*e/.52,a.front&&(a.hub.rotation.y=yt(t.turn*.5,-.4,.4));for(let a of r.flames)a.visible=i,i&&a.scale.set(1,1,.7+Math.random()*.5)}function Iv(n,t,e){let i=Math.PI*2,s=(N,k)=>[Math.sin(N)*k,Math.cos(N)*k],r=(N,k,nt)=>{let R=Math.ceil(Math.abs(nt-k)*N/3);return Array.from({length:R},(j,q)=>s(k+(nt-k)*q/R,N))},o=(N,k,nt)=>{let R=Math.ceil(Math.abs(nt-k)/3);return Array.from({length:R},(j,q)=>s(N,k+(nt-k)*q/R))};function a(N){let k=N.length,nt=vt=>N[(vt+k)%k],R=N.map((vt,ut)=>{let[pt,Mt]=nt(ut-1),[Rt,Tt]=nt(ut+1),Wt=Math.hypot(Rt-pt,Tt-Mt)||1;return[vt[0]-(Tt-Mt)/Wt*Rv,vt[1]+(Rt-pt)/Wt*Rv]});for(let vt=0;vt<3;vt++)R=R.map((ut,pt)=>{let Mt=[0,0];for(let Rt=-3;Rt<=3;Rt++){let Tt=R[(pt+Rt+k)%k];Mt[0]+=Tt[0]/7,Mt[1]+=Tt[1]/7}return Mt});let j=R.map((vt,ut)=>Math.hypot(R[(ut+1)%k][0]-vt[0],R[(ut+1)%k][1]-vt[1])||.01),q=R.map((vt,ut)=>Math.atan2(R[(ut+1)%k][0]-vt[0],R[(ut+1)%k][1]-vt[1])),Q=q.map((vt,ut)=>Math.abs(De(q[(ut+k-2)%k],q[(ut+2)%k]))/(j[ut]*4));return{pts:R,len:j,h:q,bend:Q,N:k}}let l=t.spokes,c=[];for(let N of t.rings)c.push(a(r(N,0,i)),a(r(N,i,0)));l.forEach((N,k)=>{let nt=l[k+1]??l[0]+i,R=[...o(N,0,t.ring),...r(t.ring,N,nt),...o(nt,t.ring,0)];c.push(a(R),a([...R].reverse()))});let h=t.random,p=new rn,d=21,u=B3.map(N=>{let k=new Ti(N(),Gn,d/3);return k.castShadow=!0,k.frustumCulled=!1,n.add(k),k}),f=N=>new ni(6,17).rotateX(-Math.PI/2).translate(0,.085,N+8),y=t.night&&fl(16773324,.3),m=(N,k,nt,R)=>{let j=new Ti(N,k,R);return j.instanceMatrix=nt,j.frustumCulled=!1,n.add(j),j},x=new Kr(new Float32Array(48),16);if(t.night){let N=Object.assign(new xe({vertexColors:!0,color:new St(2.2,2.2,2.2)}),{userData:{own:!0}});[[2.06,.78],[2.37,.8],[2.51,.9]].forEach(([k,nt],R)=>{m(Jt(Pd(k,k,nt)),N,u[R].instanceMatrix,d/3),m(f(k),y,u[R].instanceMatrix,d/3)}),m(f(2),y,x,3)}let v=Array.from({length:d},(N,k)=>{let nt=k%3,R=Math.floor(k/3),j=c[k%c.length];return u[nt].setColorAt(R,new St(Cv[Math.floor(h()*Cv.length)])),{kind:nt,slot:R,road:j,at:h()*j.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9}}),w=e.map((N,k)=>({rival:N,road:c[k*2%c.length],at:(k+.5)/3*c[k*2%c.length].N,v:0,top:24+k*2,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9,calm:0,near:0})),M=[...v,...w],E=(N,k)=>{for(;k>0;){let nt=Math.floor(N.at)%N.road.N,R=(1-N.at%1)*N.road.len[nt];if(k<R){N.at+=k/N.road.len[nt];break}k-=R,N.at=Math.floor(N.at)+1,N.at>=N.road.N&&(N.at-=N.road.N)}};function _(N){let{pts:k,h:nt,N:R}=N.road,j=Math.floor(N.at)%R,q=N.at%1,Q=k[j],vt=k[(j+1)%R];N.x=Ie(Q[0],vt[0],q)+N.knock[0],N.z=Ie(Q[1],vt[1],q)+N.knock[1],N.h=nt[j]+De(nt[j],nt[(j+1)%R])*q}for(let N of M)_(N);let g=(N,k)=>{let nt=Math.floor(N.at),R=99;for(let j=0;j<14;j++)R=Math.min(R,Math.sqrt(k/Math.max(1e-4,N.road.bend[(nt+j)%N.road.N])+j*3*14));return R},S=null,A=null,T=4,L=!1,B=new Ve;{let N=(R,j)=>Object.assign(new xe({color:new St(16761375).multiplyScalar(j),transparent:R<1,opacity:R,depthWrite:R>=1,side:Be}),{userData:{own:!0}}),k=new Zt(new ii(6.4,.26,8,40),N(1,1.6)),nt=new Zt(new gi(.7,.7,70,8,1,!0),N(.22,1.4));k.position.y=1.6,nt.position.y=35,B.add(k,nt),B.visible=!1,n.add(B)}function H(N){let{road:k}=N,nt=[],R=Math.floor(N.at),j=0;for(;nt.length<Ns.rings;)j+=k.len[R%k.N],R++,j>=Ns.length*(nt.length+1)/Ns.rings&&nt.push({x:k.pts[R%k.N][0],z:k.pts[R%k.N][1],h:k.h[R%k.N],after:j});for(let q of nt)q.after=j-q.after;S={c:N,count:3,clock:0,route:nt,next:0,left:j,mine:j},X(),A={text:`DUEL: ${N.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let X=()=>{let N=S.route[S.next];B.position.set(N.x,0,N.z),B.rotation.y=N.h,B.visible=!0};function Z(N){S=null,B.visible=!1,T=Ns.rest,A=N||A}function rt(N,k,nt){let R=S?.c===N&&S.count<=0,j=Math.sin(N.h),q=Math.cos(N.h);if(R)return Math.min(g(N,24),k3[N.rival.name]*(1-yt((S.mine-S.left)/1400,-.05,.07)));let Q=Math.min(N.top,g(N,9));if(S?.c===N)return Math.min(g(N,18),Math.max(Q,Math.min(38,nt)));let vt=!1;for(let ut of[...M,{x:k.x,z:k.z,v:nt,h:k.h,me:!0}]){if(ut===N||ut.size<.5)continue;let pt=ut.x-N.x,Mt=ut.z-N.z,Rt=pt*j+Mt*q;if(Rt<0||Rt>U3||Math.abs(pt*q-Mt*j)>2.3)continue;let Tt=Math.cos(De(N.h,ut.h));!ut.me&&Tt<.4||(Q=Math.min(Q,Math.max(0,ut.v*Tt)+Math.max(0,Rt-8)*.9),ut.me&&Rt<12&&nt<3&&(vt=!0))}return N.blocked=vt,J(N,k,nt)?0:Q}function J(N,k,nt){if(nt<8||N.v<.1&&N.calm||Math.abs(N.x-k.x)>160||Math.abs(N.z-k.z)>160||Math.abs(Math.cos(De(N.h,Math.atan2(k.vx,k.vz))))>.75)return!1;let R=N.x-k.x,j=N.z-k.z;if(Math.abs(R*k.vz-j*k.vx)/nt<4.2)return!1;let Q=Math.max(N.v,7),vt=Math.sin(N.h)*Q,ut=Math.cos(N.h)*Q;for(let pt=.1;pt<2.1;pt+=.1)if(Math.hypot(R+(vt-k.vx)*pt,j+(ut-k.vz)*pt)<6.5)return!0;return!1}function gt(N,k){t.night&&(p.position.set(k.x,0,k.z),p.rotation.set(0,k.h,0),p.scale.setScalar(Math.max(.001,k.size)),p.updateMatrix(),p.matrix.toArray(x.array,N*16),x.needsUpdate=!0)}return{beam:gt,solids:(N,k)=>M.filter(nt=>nt.size>.9&&Math.abs(nt.x-N)<14&&Math.abs(nt.z-k)<14).map(nt=>({x:nt.x,z:nt.z,r:1.15,car:nt})),bump(N,k,nt){N.shove[0]=yt(N.shove[0]-k*.9,-2,2),N.shove[1]=yt(N.shove[1]-nt*.9,-2,2),N.calm||(N.v*=.7),N.calm=2},get target(){if(!S)return null;let{x:N,z:k}=S.route[S.next];return{x:N,z:k,name:S.next===Ns.rings-1?"Finish":`Ring ${S.next+1}`}},get line(){if(!S)return"";if(S.count>0)return`\u{1F3C1} Duel with ${S.c.rival.name}`;let N=Math.round(S.left-S.mine);return`\u{1F3C1} ${Ds(S.mine,5)} to go, ${N<0?"behind":"ahead"} by ${Ds(Math.abs(N))}`},get busy(){return!!S||T>Ns.rest-3},get duel(){return S},cars:v,cruisers:w,get dots(){return e[0].car.visible&&!L?w.map(N=>({x:N.x,z:N.z,paint:N.rival.paint})):[]},get heard(){return M.filter(N=>N.size>.5)},lend(N){L=N;for(let k of w)k.size=0,k.rival.car.visible=!1},stop:()=>{S&&Z({text:"",more:"Duel called off",tone:300})},summon(N,k){let nt=w[N],R=0,j=1e9;return nt.road.pts.forEach((q,Q)=>{let vt=(q[0]-k.x)**2+(q[1]-k.z)**2;vt<j&&(j=vt,R=Q)}),nt.at=R,_(nt),T=0,nt},update(N,k,nt){let R=Math.hypot(N.vx,N.vz),j=Math.sin(N.h),q=Math.cos(N.h),Q=!1;for(let ut of M){let pt=ut.x-N.x,Mt=ut.z-N.z;if(Math.abs(pt)>20||Math.abs(Mt)>20||ut.size<.9){ut.side=9;continue}let Rt=pt*j+Mt*q,Tt=Math.abs(pt*q-Mt*j);ut.side>0&&ut.side<9&&Rt<=0&&Tt<3.5&&Tt>1.9&&!ut.calm&&R>27&&R-ut.v*Math.cos(De(N.h,ut.h))>14&&(Q=!0),ut.side=Rt>0?Math.min(8,Rt):0,Rt<0&&(ut.side=-1)}if(S){let ut=S,pt=Math.ceil(ut.count),Mt=ut.route[ut.next],Rt=Math.hypot(N.x-Mt.x,N.z-Mt.z);if(ut.mine=Rt+Mt.after,ut.count>0)ut.count-=k,ut.count<=0?A={text:"GO",secs:.8,tone:990}:Math.ceil(ut.count)<pt&&(A={text:String(Math.ceil(ut.count)),secs:.8,tone:440});else{ut.clock+=k;let Tt=ut.c.rival.name;Rt<Ns.reach&&ut.next<Ns.rings-1?(ut.next++,X(),A={tone:700+ut.next*60}):Rt<Ns.reach?Z({text:"YOU WIN!",more:`You beat ${Tt} by ${Ds(Math.max(1,ut.left))}`,secs:2.2,tone:1040,won:!0}):ut.left<=0?Z({text:`${Tt.toUpperCase()} WINS`,more:`You were ${Ds(ut.mine)} away. Catch them again for another go.`,secs:2.2,tone:330}):(Rt>700||ut.clock>90)&&Z({text:"",more:`${Tt} drove off`,tone:300})}}else if(nt){T=Math.max(0,T-k);for(let ut of w){let pt=Math.hypot(ut.x-N.x,ut.z-N.z);if(ut.near=!T&&ut.size>.9&&pt<Ns.near&&R>9&&Math.abs(De(ut.h,N.h))<1?ut.near+k:0,ut.near>Ns.wait){ut.near=0,H(ut);break}}}let vt=A;return A=null,vt||(Q?{near:!0}:null)},frame(N,k,nt,R,j){let q=Math.hypot(N.vx,N.vz);for(let Q of M){let vt=nt(Q)&&!(R&&Q.slot>3),ut=Math.hypot(Q.x-N.x,Q.z-N.z);vt&&Q.size<.05&&ut<60&&k||(Q.size=yt(Q.size+(vt?1:-1)*k*3,0,1));let pt=rt(Q,N,q),Mt=S?.c===Q&&S.count<=0;Q.calm=Math.max(0,(Q.calm||0)-k);let Rt=Q.calm&&!Mt?Math.min(pt,3):pt;Q.push=yt((Rt-Q.v)*3,-22,Mt?13*Math.max(.1,1-(Q.v/60)**1.5)+1:6),Q.v=Math.max(0,Q.v+Q.push*k),E(Q,Q.v*k),Mt&&(S.left-=Q.v*k);for(let Wt of[0,1])Q.shove[Wt]*=Math.exp(-k*.9),Q.knock[Wt]+=(Q.shove[Wt]-Q.knock[Wt])*Math.min(1,k*16);let Tt=Q.h;if(_(Q),Q.turn=k?De(Tt,Q.h)/k:0,Q.blocked&&ut<14?(Q.stuck+=k,Q.stuck>1.6&&(Q.stuck=-5,j())):Q.stuck>0?Q.stuck=0:Q.stuck=Math.min(0,Q.stuck+k),!Q.rival){p.position.set(Q.x,0,Q.z),p.rotation.set(0,Q.h,0),p.scale.setScalar(Math.max(.001,Q.size)),p.updateMatrix(),u[Q.kind].setMatrixAt(Q.slot,p.matrix);continue}L||(gt(w.indexOf(Q),Q),G0(Q.rival,Q,k,Mt&&Q.push>5))}for(let Q of u)Q.instanceMatrix.needsUpdate=!0;B.children[0].rotation.y+=k*.8}}}var hh={pins:{h:2.4,r:.42,flat:.42,spring:.3,make:()=>Jt([[zt(.3,.22,.5,10),16251131,0,-.95],[zt(.42,.3,.5,10),16251131,0,-.45],[zt(.2,.42,.8,10),16251131,0,.2],[zt(.22,.2,.22,10),14689836,0,.64],[new Un(.27,10,7),16251131,0,.95]])},crates:{h:1.3,r:.72,flat:.65,spring:.25,make:()=>Jt([[Pt(1.24,1.24,1.24),13208906],[Pt(1.3,.16,1.3),10118448,0,.57],[Pt(1.3,.16,1.3),10118448,0,-.57],[Pt(1.3,.16,1.3),14725232]])},barrels:{h:1.3,r:.55,flat:.5,spring:.4,make:()=>Jt([[zt(.5,.5,1.3,12),3112182],[zt(.53,.53,.1,12),16054011,0,.3],[zt(.53,.53,.1,12),16054011,0,-.3]])},cones:{h:1.1,r:.4,flat:.3,spring:.35,make:()=>Jt([[Qe(.36,1.1,10),16738842],[zt(.17,.24,.2,10),16777215,0,.1],[Pt(.85,.08,.85),16738842,0,-.51]])}},V0=(n,t,e,i)=>n.flatMap((s,r)=>Array.from({length:s},(o,a)=>[(a-(s-1)/2)*t,r*i,r*e])),z3={pins:V0([1,2,3,4],1.7,0,1.5),crates:V0([4,3,2],1.36,1.3,0),barrels:V0([3,2,1],1.12,1.3,0),cones:Array.from({length:8},(n,t)=>[t%2?1.2:-1.2,t*3.4,0])},H3=["pins","crates","barrels","pins","cones","crates"],G3=26,V3=130;function Pv(n,t){let e=t.random,i=[],s={pins:[],crates:[],barrels:[],cones:[]};t.spokes.forEach(d=>H3.forEach(u=>{for(let f=0;f<400;f++){let y=d+(e()-.5)*2,m=60+e()*300,x=Math.sin(y)*m,v=Math.cos(y)*m,w=t.near(x,v);if(w.d<24||w.d>46||!t.clear(x,v)||i.some(T=>Math.hypot(T.x-x,T.z-v)<48))continue;let M=Math.atan2(x-w.x,v-w.z),E=Math.sin(M),_=Math.cos(M),g=u==="cones"?24:5,S=t.free(x,v,6);for(let T=-w.d+9;S&&T<=g;T+=5)S=t.free(x+E*T,v+_*T,3.4);if(!S)continue;let A={kind:u,x,z:v,h:M,items:[],awake:!1,down:0,clock:0};i.push(A);for(let[T,L,B]of z3[u]){let X={home:{x:x+_*T+E*L,y:B+hh[u].h/2,z:v-E*T+_*L,face:M},n:s[u].length};s[u].push(X),A.items.push(X),r(X)}return}}));function r(d){Object.assign(d,{...d.home,vx:0,vy:0,vz:0,roll:0,spin:0,hit:!1,moving:!1,tip:!1})}let o=new rn;o.rotation.order="YXZ";let a=Object.fromEntries(Object.entries(hh).map(([d,u])=>{let f=new Ti(u.make(),Gn,Math.max(1,s[d].length));return f.castShadow=!0,f.frustumCulled=!1,n.add(f),s[d].forEach(y=>l(f,y)),[d,f]}));function l(d,u){o.position.set(u.x,u.y,u.z),o.rotation.set(u.roll,u.face,0),o.updateMatrix(),d.setMatrixAt(u.n,o.matrix),d.instanceMatrix.needsUpdate=!0}let c=0;function h(d,u,f,y,m){u.hit||(u.hit=!0,d.down++,c++),Object.assign(u,{vx:f,vz:y,vy:Math.max(u.vy,m),moving:!0,tip:!1});let x=Math.hypot(f,y);x>.5&&(u.face=Math.atan2(f,y),u.spin=Math.min(14,1.5+x/hh[d.kind].h*.8)),d.awake=!0}function p(d,u,f){let y=hh[d.kind],m=()=>y.h/2+(y.flat-y.h/2)*Math.abs(Math.sin(u.roll));if(u.tip){let w=Math.PI/2,M=d.kind==="crates"?Math.round(u.roll/w)*w:(Math.floor(u.roll/Math.PI)+.5)*Math.PI;u.roll+=(M-u.roll)*Math.min(1,f*9),Math.abs(M-u.roll)<.02&&(u.roll=M,u.moving=!1),u.y=m();return}if(u.vy-=G3*f,u.x+=u.vx*f,u.y+=u.vy*f,u.z+=u.vz*f,u.roll+=u.spin*f,u.y<1.6){let w=Math.exp(-f*1.3);u.vx*=w,u.vz*=w,u.spin*=w}let x=m();if(u.y>x)return;u.y=x,u.vy=u.vy<-2?-u.vy*y.spring:0;let v=Math.exp(-f*2.2);u.vx*=v,u.vz*=v,u.spin=Math.min(u.spin,1+Math.hypot(u.vx,u.vz)/y.flat*.5),Math.hypot(u.vx,u.vz)<1&&u.vy<=0&&(u.vx=u.vz=u.spin=0,u.tip=!0)}return{sites:i,count(){let d=c;return c=0,d},update(d,u){let f=null,y=Math.sin(d.h),m=Math.cos(d.h),x=Math.hypot(d.vx,d.vz);for(let v of i){let w=Math.hypot(d.x-v.x,d.z-v.z);if(w>V3){if(v.down&&!v.awake){for(let E of v.items)r(E),l(a[v.kind],E);v.down=0}}else if(w<60&&x>1.5&&d.y<1.6){let{r:E}=hh[v.kind],_=!v.down;for(let g of v.items){if(g.y-d.y>2.1||g.moving&&g.hit&&g.vy>0)continue;let S=g.x-d.x,A=g.z-d.z,T=yt(S*y+A*m,-1.2,1.2),L=S-y*T,B=A-m*T,H=Math.hypot(L,B);if(H>E+.95)continue;let X=.8+Math.random()*.35,Z=(1+x*.07)/Math.max(.3,H);h(v,g,d.vx*X+L*Z,d.vz*X+B*Z,Math.min(7,1+x*.09)*(.6+Math.random()*.5)),d.vx*=.994,d.vz*=.994}if(_&&v.down){if(v.clock=0,v.kind==="crates"||v.kind==="barrels"){for(let g of v.items)if(!g.hit){let S=.25+Math.random()*.45;h(v,g,d.vx*S+Math.random()*4-2,d.vz*S+Math.random()*4-2,Math.random()*3)}}v.kind!=="pins"&&(f={text:"SMASH!",secs:.8,tone:150,nitro:.3})}}if(!v.awake)continue;v.awake=!1;for(let E of v.items)if(E.moving&&(p(v,E,u),v.awake=v.awake||E.moving,E.moved=!0,v.kind==="pins"&&Math.hypot(E.vx,E.vz)>1.2&&E.y<2.4)){for(let _ of v.items)if(!_.hit&&Math.hypot(_.x-E.x,_.z-E.z)<1.05){let g=Math.hypot(_.x-E.x,_.z-E.z)||1;h(v,_,E.vx*.55+(_.x-E.x)/g*1.6,E.vz*.55+(_.z-E.z)/g*1.6,1)}}let M=v.clock;v.clock+=u,v.kind==="pins"&&M<1.5&&v.clock>=1.5&&(f=v.down===10?{text:"STRIKE!",more:"All 10 pins down",secs:2,tone:1040,nitro:1,strike:!0}:{text:`${v.down} PIN${v.down===1?"":"S"}`,more:"Drive away and they stand up again",secs:1.6,tone:620,nitro:v.down*.06}),v.kind==="pins"&&v.clock<1.5&&(v.awake=!0)}return f},frame(d){for(let u of i)for(let f of u.items)f.moved&&(l(a[u.kind],f),f.moved=!1);for(let u in a)a[u].visible=i.some(f=>f.kind===u&&Math.hypot(f.x-d.x,f.z-d.z)<260)}}}var W0=150,Lv=20,W3=.36;function $3(n,t,e){let i=Math.floor(e/W0),s=e-i*W0,r=o=>ze(en(`${n} weather ${o} ${t}`))()<W3;return r(i)?Math.min(1,r(i-1)?1:s/Lv,r(i+1)?1:(W0-s)/Lv):0}function Dv(n,t,e,i,s=1){let r=new Un(545,24,24),o=new $t(new Float32Array(r.attributes.position.count*3),3);r.setAttribute("color",o);let a=Object.assign(new xe({vertexColors:!0,side:Pn,fog:!1,depthWrite:!1,transparent:!0,opacity:0}),{userData:{own:!0}}),l=new Zt(r,a);l.visible=!1,l.renderOrder=-1,n.traverse(x=>{x.renderOrder=-2}),n.add(l);let c=i?.16:1,h=x=>new St(x).multiplyScalar(c),p="",d=0,u="",f=null,y=new St;function m(x){p=x;let[v,w,M]=po[x].sky.map(h),E=new St,_=r.attributes.position;y=h(po[x].fog);for(let g=0;g<_.count;g++){let S=_.getY(g);S<80?E.lerpColors(M,w,yt(S/80,0,1)):E.lerpColors(w,v,yt((S-80)/200,0,1)),o.setXYZ(g,E.r,E.g,E.b)}o.needsUpdate=!0}return{on:!0,get kind(){return d>.3?p:""},get level(){return d},get fog(){return y},get dust(){return po[p].dust},force(x){f=x},word(){let x=u;return u="",x},frame(x,v){let w=f===null?w0[e[x]]||"rain":f.kind,M=this.on?f===null?$3(t,x,Date.now()/1e3)*s:f.level:0,E=p&&w!==p?0:M;d<.02&&M>.02&&w!==p&&m(w);let _=d;d+=yt((w===p?M:E)-d,-v*.4,v*.4),_<=.1&&d>.1&&M>.1&&(u=`${po[p].emoji} ${{rain:"Rain",snow:"A snowstorm",sand:"A sandstorm",ash:"Falling ash",meteors:"A meteor shower"}[p]} over ${Se[e[x]].label}`),l.visible=d>.01,a.opacity=d*.86},haze(x){return d>0&&p?x.lerp(y,d*.85):x},thick:x=>p?x+(po[p].haze*.8-x)*d:x,get light(){return p?1-(1-po[p].dim)*d*.85:1}}}var Fs=520,oi=300,Ji=7,uh=160,Nv=.0023,zi=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),jo={roam:{names:["woods","desert","highlands"],sky:()=>Se.desert,seed:"free-roam",save:"",rings:[oi],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...Se.coast,peak:Se.volcano.peak}),seed:"isles",save:"-isles",rings:[oi,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:Se.coast.sea.color},"roam-frontier":{names:["moon","city","jungle"],sky:()=>({...Se.moon,sky:[1053756,5523354,15900832],light:15129855,fill:[12170495,5063784],fog:9269150,dim:.8,hills:[7167132,5524102,4143724]}),haze:.55,towers:!0,seed:"frontier",save:"-frontier",rings:[oi,200,100],ramps:[[222,32,0],[140,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:2,turn:.5,far:250,r:34,place:"jungle",word:"wet",grip:2.6,color:3523248}},"roam-lake":{names:["lake","blossom","woods"],sky:()=>Se.lake,haze:.7,seed:"lakeside",save:"-lake",rings:[oi,215],ramps:[[238,34,0],[204,-46,Math.PI],[395,18,Math.PI/2]],lake:{region:0,turn:0,far:0,r:172,wide:!0,place:"lake",word:"wet",grip:2.9,color:Se.lake.sea.color}}},$0=n=>172+12*Math.sin(n*3+.6)+7*Math.sin(n*7+1),mo=n=>46+4*Math.sin(n*2+1)+2*Math.sin(n*5),go=Ji+4,Ld=16761375,xo=Math.PI*2/3,X0={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[42,34,30]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[58,50,45]}],zones:[0,1,2].map(n=>[n*xo+.38,n*xo+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[72,64,58]}],zones:[0,1,2].map(n=>[n*xo+.38,n*xo+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]},"roam-frontier":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Frontier Lap",from:n(i,s[2],s[2]+.08,1)[0],route:n(i,s[2]+.1,s[2]+r,15),medals:[56,45,39]},{name:"Spider's Web",from:t(1,40,42,1)[0],route:[...t(1,50,90,1),...n(100,s[1]+.2,s[2]-.15,3),...t(2,110,190,2),...n(200,s[2]+.1,s[0]+r-.1,4),...t(0,210,i-10,2),...n(i,s[0]+r+.08,s[1]+r,4)],medals:[70,58,51]},{name:"Moonwalk",from:n(250,s[0]-.95,s[0]-.9,1)[0],open:!0,route:e(s[0]-.9,250,8),medals:[50,43,39]}],zones:[0,1,2].map(n=>[n*xo+.38,n*xo+.92]),zoneNames:["Stardust Slide","Neon Slide","Canopy Slide"],trapNames:["Orbit Trap","Downtown Trap","Ruins Trap"],jumpMedals:[50,80,105]},"roam-lake":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Shoreline Lap",from:n(215,s[0],s[0]+.1,1)[0],route:n(215,s[0]+.14,s[0]+r,13),medals:[58,50,40]},{name:"Three Causeways",from:t(1,60,62,1)[0],route:[...t(1,70,200,3),...n(215,s[1]+.12,s[2]-.12,4),...t(2,200,20,3),...t(0,30,200,3),...n(215,s[0]+.12,s[1]-.12,4)],medals:[62,52,45]},{name:"Reeds and Roots",from:n(256,s[0]-.95,s[0]-.9,1)[0],open:!0,route:e(s[0]-.9,256,8),medals:[52,44,39]}],zones:[0,1,2].map(n=>[n*xo+.38,n*xo+.92]),zoneNames:["Reed Slide","Garden Slide","Timber Slide"],trapNames:["Marsh Trap","Garden Trap","Timber Trap"]}},Fv=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),Rr=(n,t)=>Math.floor(Fv(n,t)/(Math.PI*2/3))%3;function X3(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of zi){let a=yt(t*Math.sin(o)+e*Math.cos(o),0,oi),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var q3=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=zi[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),ui={len:16,width:10,high:3,soft:2.5};function Y3(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>ui.len+ui.soft||a>ui.width/2+ui.soft)continue;let l=o<=ui.len?o/ui.len:1-(o-ui.len)/ui.soft;return ui.high*l*yt((ui.width/2+ui.soft-a)/ui.soft,0,1)}return 0}function Ov(n,t,e="roam",i=()=>{},s=[],r=!1){N0(n,t);let o=jo[e]||jo.roam,a=o.names,l=q3(o),c=o.save,h=(O,W)=>X3(o.rings,O,W),p=(O,W)=>Y3(l,O,W),d=zi[o.lake.region]+o.lake.turn,u={x:Math.sin(d)*o.lake.far,z:Math.cos(d)*o.lake.far,r:o.lake.r,wide:o.lake.wide},f=(O,W,K=0)=>Math.hypot(O-u.x,W-u.z)<(u.wide?$0(Math.atan2(O,W)):u.r)+K,y=(O,W)=>f(O,W)&&(!u.wide||Math.hypot(O,W)>mo(Math.atan2(O,W))&&!zi.some(K=>O*Math.sin(K)+W*Math.cos(K)>0&&Math.abs(O*Math.cos(K)-W*Math.sin(K))<go)),m=new Ve,x=new Ve;m.add(x),n.add(m);let v=ze(en(o.seed)),w=r?T0(o.sky()):o.sky(),M=(O,W)=>(O.set(Se[a[W]].fog),o.haze&&O.lerp(E,o.haze),r?dv(O):O),E=new St(w.fog),_=D0(w,ze(5));n.add(_),n.fog=new Do(w.fog,Nv);let g=Dv(_,o.save.slice(1)||"lands",a,r,o.lake.wide?.42:1),S=[],A=O=>{let W=bd(w,{clouds:w.clouds&&rh(w.clouds),sun:qo(w),...O});return S.push(W),W},T=O=>Object.assign(O,{userData:{own:!0}}),L=(O,W,K=!1)=>{let ot=new Zt(O,W);return ot.receiveShadow=K,m.add(ot),ot},B=(O,W,K,ot)=>{let F=new _e;return F.setAttribute("position",new $t(O,3)),F.setAttribute("color",new $t(W,3)),K&&F.setAttribute("uv",new $t(K,2)),F.computeVertexNormals(),L(F,T(new xi({vertexColors:!0,side:Be,map:ot||null})),!0)},H=new St(Se.lake.ground),X=O=>{let W=new St(Se[O].ground);return u.wide?W.lerp(H,.55):W};{let O=[],W=[],K=a.map(C=>X(C)),ot=new St,F=180,et=[0,40,90,150,220,290,360,440,530,o.sea?560:720],st=C=>{let U=(C/(Math.PI*2/3)%3+3)%3,V=Math.floor(U),z=U-V;return ot.copy(K[V]),z<.06?ot.lerp(K[(V+2)%3],.5-z/.12):z>.94&&ot.lerp(K[(V+1)%3],.5-(1-z)/.12),[ot.r,ot.g,ot.b]},at=(C,U)=>{let V=o.lake.wide?Math.max(U,$0(C)):U;return[Math.sin(C)*V,-.02,Math.cos(C)*V]};for(let C=0;C<F;C++){let U=C/F*Math.PI*2,V=(C+1)/F*Math.PI*2;for(let z=0;z<et.length-1;z++)for(let[ct,lt]of[[U,et[z]],[V,et[z+1]],[V,et[z]],[U,et[z]],[U,et[z+1]],[V,et[z+1]]])O.push(...at(ct,lt)),W.push(...st(ct))}if(B(O,W),o.sea){let C=L(new eo(3e3,40),A({color:o.sea}));C.rotation.x=-Math.PI/2,C.position.y=-1.2}}let Z=(O,W,K,ot,F)=>{let et=[],st=[],at=[],C=new St(ot),U=O.length,V=0,z=U>3&&Math.hypot(O[0][0]-O[U-1][0],O[0][1]-O[U-1][1])<.01,ct=O.map(([lt,ht],Ft)=>{let[kt,re]=O[Ft?Ft-1:z?U-2:0],[qe,an]=O[Ft<U-1?Ft+1:z?1:Ft],pi=Math.hypot(qe-kt,an-re),$n=(an-re)/pi*W,Fn=-(qe-kt)/pi*W;return[lt+$n,ht+Fn,lt-$n,ht-Fn]});for(let lt=0;lt<U-1;lt++){let[ht,Ft]=O[lt],[kt,re]=O[lt+1],qe=Math.hypot(kt-ht,re-Ft),[an,pi,$n,Fn]=ct[lt],[Tn,ue,me,hn]=ct[lt+1];for(let[ln,An,Sn,wn]of[[an,pi,0,V],[$n,Fn,1,V],[me,hn,1,V+qe],[an,pi,0,V],[me,hn,1,V+qe],[Tn,ue,0,V+qe]])et.push(ln,K,An),st.push(C.r,C.g,C.b),at.push(Sn,wn/16);V+=qe}B(et,st,at,F)},rt=o.rings.map(O=>Array.from({length:145},(W,K)=>[Math.sin(K/144*Math.PI*2)*O,Math.cos(K/144*Math.PI*2)*O])),J=[...rt,...zi.map(O=>[[0,0],[Math.sin(O)*oi,Math.cos(O)*oi]])];J.forEach((O,W)=>{if(Z(O,Ji,.02+W*.002,5858432,Tr),W>=rt.length)for(let K=14;K<oi-14;K+=9){let[ot,F]=O[1],et=K/oi,st=(K+4)/oi;Z([[ot*et,F*et],[ot*st,F*st]],.16,.05,16774872)}});for(let O of rt)Z(O,.16,.05,16774872);let gt=o.lake.word==="ice",N=L(new eo(u.wide?200:u.r,48),gt?T(new Yi({color:Se[o.lake.place].patch,roughness:.15,metalness:.4})):A({...Se.lake.sea,color:o.lake.color}),!0);if(N.rotation.x=-Math.PI/2,N.position.set(u.x,u.wide?-.09:.04,u.z),u.wide){let O=[],W=[],K=new St,ot=(st,at,C,U)=>{O.push(st,at,C),K.copy(X(a[Rr(st,C)])).multiplyScalar(U),W.push(K.r,K.g,K.b)},F=(st,at,C,U,V,z)=>{ot(...st,V),ot(...at,z),ot(...C,z),ot(...st,V),ot(...C,z),ot(...U,V)},et=(st,at,C)=>[Math.sin(st)*at,C,Math.cos(st)*at];for(let st=0;st<72;st++){let at=st/72*Math.PI*2,C=(st+1)/72*Math.PI*2;F(et(at,0,-.01),et(at,mo(at),-.01),et(C,mo(C),-.01),et(C,0,-.01),1,1),F(et(at,mo(at),-.01),et(at,mo(at)+2,-.3),et(C,mo(C)+2,-.3),et(C,mo(C),-.01),1,.5)}for(let st of zi)for(let at=30;at<200;at+=5)for(let C of[-1,1]){let U=(V,z,ct)=>[Math.sin(st)*V+Math.cos(st)*z*C,ct,Math.cos(st)*V-Math.sin(st)*z*C];F(U(at,0,-.012),U(at,go,-.012),U(at+5,go,-.012),U(at+5,0,-.012),1,1),F(U(at,go,-.012),U(at,go+1.6,-.3),U(at+5,go+1.6,-.3),U(at+5,go,-.012),1,.5)}B(O,W)}let k=new Map,nt=new Map,R=new rn,j=(O,W,K)=>Math.floor(O/K)+","+Math.floor(W/K),q=(O,W,K,ot=0)=>{let F=(K===x?"x":"w")+ot+j(O,W,uh);if(!k.has(F)){let et=new Ve;et.userData={near:ot,x:(Math.floor(O/uh)+.5)*uh,z:(Math.floor(W/uh)+.5)*uh},K.add(et),k.set(F,et)}return k.get(F)},Q=(O,W,{parent:K=m,shadow:ot=!1,material:F=Gn,vary:et=0,near:st=0}={})=>{let at=new Map;for(let C of W){let U=q(C.x,C.z,K,st);at.has(U)||at.set(U,[]),at.get(U).push(C)}for(let[C,U]of at){let V=new Ti(O,F,U.length);U.forEach((z,ct)=>{R.position.set(z.x,0,z.z),R.rotation.set(0,z.rot||0,0),R.scale.setScalar(z.sc||1),R.updateMatrix(),V.setMatrixAt(ct,R.matrix),et&&V.setColorAt(ct,L0(z.x,z.z,et))}),V.castShadow=ot,V.computeBoundingSphere(),C.add(V)}},vt=a.map(()=>[[],[],[],[]]),ut=a.map(O=>Se[O].thick),pt=(O,W)=>l.some(K=>Math.hypot(O-K.x-Math.sin(K.dir)*24,W-K.z-Math.cos(K.dir)*24)<52),Mt=[],Rt=[[],[],[]];if(o.towers){let O=ze(en(o.seed+" towers"));for(let W of[68,132,168,232,268,334,372,412])a.forEach((K,ot)=>{if(K!=="city")return;let F=Math.floor(W*Math.PI*2/3/34);for(let et=0;et<F;et++){let st=ot*Math.PI*2/3+(et+.5)/F*Math.PI*2/3,at=Math.sin(st)*W,C=Math.cos(st)*W,U=Math.floor(O()*3),V=Math.floor(O()*3);if(O()<.3||h(at,C).d<Ji+13||pt(at,C))continue;Mt.push({x:at,z:C}),Rt[U].push({x:at,z:C,rot:st,tone:V});let z=j(at,C,20);nt.has(z)||nt.set(z,[]),nt.get(z).push({x:at,z:C,r:9})}});Rd().forEach(({geo:W,material:K,frames:ot},F)=>{Q(W,Rt[F],{shadow:!0,material:K}),ot.forEach((et,st)=>Q(et,Rt[F].filter(at=>at.tone===st),{material:Ls}))})}for(let O=-Fs;O<Fs;O+=21)for(let W=-Fs;W<Fs;W+=21){let K=O+v()*17,ot=W+v()*17,F=Math.hypot(K,ot),et=v(),st=.7+v()*.7,at=v()*7;if(F>Fs-8||F<36||h(K,ot).d<Ji+7||f(K,ot,5)||pt(K,ot)||et<.3||Mt.some(z=>Math.hypot(z.x-K,z.z-ot)<14))continue;let C=Rr(K,ot),U=et<.55?3:et<.72?0:et<.88?1:2;if(vt[C][U].push({x:K,z:ot,sc:st,rot:at}),U===3)continue;let V=j(K,ot,20);nt.has(V)||nt.set(V,[]),nt.get(V).push({x:K,z:ot,r:ut[C][U]*st})}a.forEach((O,W)=>{let[K,ot,F,et,st]=ah[O](),at={shadow:!0,vary:.22};Er(K),Er(ot),Er(F,.6);let C=vt[W][3].filter(V=>Math.hypot(V.x,V.z)<oi),U=vt[W][3].filter(V=>Math.hypot(V.x,V.z)>=oi);for(let V of C){let z=j(V.x,V.z,20);nt.has(z)||nt.set(z,[]),nt.get(z).push({x:V.x,z:V.z,r:ut[W][0]*V.sc})}Q(K,[...vt[W][0],...C],at),Q(K,U,{parent:x,vary:.22}),Q(ot,vt[W][1],at),Q(F,vt[W][2]),et&&Q(et,vt[W][1],{material:Ls}),st&&Q(st,vt[W][2],{material:Ls})});let Tt=ze(en(o.seed+" grass")),Wt=a.map(()=>[]),ne=(O,W)=>{let{lawn:K}=Se[a[Rr(O,W)]];K&&Tt()*7<K[0]&&h(O,W).d>Ji+1.2&&!pt(O,W)&&!y(O,W)&&Wt[Rr(O,W)].push({x:O,z:W,sc:.7+Tt()*.7,rot:Tt()*7})},bt=()=>(Ji+1.4+Tt()**1.8*12)*(Tt()<.5?-1:1);for(let O of o.rings)for(let W=0;W<Math.PI*2*O;W+=.7){let K=W/O,ot=O+bt();ne(Math.sin(K)*ot,Math.cos(K)*ot)}for(let O of zi)for(let W=40;W<oi;W+=.7){let K=bt();ne(Math.sin(O)*W+Math.cos(O)*K,Math.cos(O)*W-Math.sin(O)*K)}if(Wt.forEach((O,W)=>{let K=Se[a[W]];O.length&&Q(ul(X(a[W]),K.tuft[1],9,K.lawn[1]),O.sort((ot,F)=>ot.rot-F.rot),{parent:x,material:Zo,vary:.2,near:150})}),u.wide){let O=[],W=(ot,F)=>{let et=Math.sin(ot)*F,st=Math.cos(ot)*F;h(et,st).d>Ji+2&&!pt(et,st)&&O.push({x:et,z:st,sc:.7+Tt()*.7,rot:Tt()*7})};for(let ot=0;ot<1500;ot++){let F=Tt()*Math.PI*2;Math.sin(F*5)+Tt()*1.6>.5&&W(F,$0(F)+Tt()*9-7),ot%4===0&&W(F,mo(F)+Tt()*4-1)}for(let ot of zi)for(let F=48;F<170;F+=.8)if(Math.sin(F*.09+ot)+Tt()>.7){let et=(go+Tt()*2.5)*(Tt()<.5?-1:1);W(ot+Math.atan2(et,F),Math.hypot(F,et))}Q(ul(2106906,Se.lake.tuft[1],11,2.1),O.sort((ot,F)=>ot.rot-F.rot),{parent:x,material:Zo,vary:.25,near:260});let K=[.62,.93,2.5,3,4.75,5.2].map((ot,F)=>({x:Math.sin(ot)*(27+F%3*5),z:Math.cos(ot)*(27+F%3*5),sc:1+F%3*.18,rot:ot*3}));Q(Er(ah.lake()[0]),K,{shadow:!0,vary:.2});for(let ot of K){let F=j(ot.x,ot.z,20);nt.has(F)||nt.set(F,[]),nt.get(F).push({x:ot.x,z:ot.z,r:.7})}}let Ct=Array.from({length:360},(O,W)=>({x:Math.sin(W/360*Math.PI*2)*(Fs+2),z:Math.cos(W/360*Math.PI*2)*(Fs+2),rot:W/360*Math.PI*2}));Q(Jt([[Pt(.4,1.4,.4),14689836,0,.7],[Pt(9,.2,.1),16250094,0,1]]),Ct);for(let O of l){let W=ui.width+ui.soft*2,K=ui.len+ui.soft,ot=new ni(W,K,Math.round(W/1.25),Math.round(K/1.25)).toNonIndexed(),F=ot.attributes.position,et=[];for(let st=0;st<F.count;st++){let at=F.getX(st),C=F.getY(st)+K/2,U=O.x+Math.sin(O.dir)*C+Math.cos(O.dir)*at,V=O.z+Math.cos(O.dir)*C-Math.sin(O.dir)*at;F.setXYZ(st,U,p(U,V)+.06,V);let z=new St(Math.abs(at)>ui.width/2||C>ui.len?16742938:4033535);et.push(z.r,z.g,z.b)}ot.setAttribute("color",new $t(et,3)),ot.computeVertexNormals(),L(ot,T(new xi({vertexColors:!0,side:Be})),!0)}let It=zi.map((O,W)=>{let K=new Ve,ot=185;for(let et of[-Ji-1.2,Ji+1.2]){let st=new Zt(new On(.6,8,.6),Jo);st.position.set(et,4,0),K.add(st)}let F=uo("SPEED TRAP",Ji*2+3,2.2,"#11141d","#ffd21f");return F.position.y=8,K.add(ll(F)),K.position.set(Math.sin(O)*ot,0,Math.cos(O)*ot),K.rotation.y=O+Math.PI,m.add(K),{k:W,a:O,far:ot}}),Bt=new Set((xt.get("wheels"+c)||[]).filter(O=>Number.isInteger(O))),Dt=[];for(let[O,W]of zi.entries()){Dt.push([Math.sin(W)*80,Math.cos(W)*80,1.3],[Math.sin(W)*265,Math.cos(W)*265,1.3]);let K=W+Math.PI/3;Dt.push([Math.sin(K)*oi,Math.cos(K)*oi,1.3]);let ot=l[O*o.ramps.length];Dt.push([ot.x+Math.sin(ot.dir)*30,ot.z+Math.cos(ot.dir)*30,3.6])}for(Dt.push(u.wide?[Math.sin(1.9)*118,Math.cos(1.9)*118,1.3]:[u.x,u.z,1.3]);Dt.length<24;){let O=v()*Math.PI*2,W=90+v()*(Fs-140),K=Math.sin(O)*W,ot=Math.cos(O)*W;h(K,ot).d>25&&!pt(K,ot)&&!(nt.get(j(K,ot,20))||[]).some(F=>Math.hypot(F.x-K,F.z-ot)<F.r+4)&&Dt.push([K,ot,1.3])}a.forEach((O,W)=>{let K=Ad[O]();for(let ot=0;ot<200;ot++){let F=zi[W]+(v()-.5)*1.7,et=70+v()*190,st=Math.sin(F)*et,at=Math.cos(F)*et,C=h(st,at),U=C.d>24&&!pt(st,at)&&!f(st,at,14)&&!Dt.some(([ct,lt])=>Math.hypot(ct-st,lt-at)<18);for(let ct=-1;ct<=1&&U;ct++)for(let lt=-1;lt<=1;lt++)(nt.get(j(st+ct*20,at+lt*20,20))||[]).some(ht=>Math.hypot(ht.x-st,ht.z-at)<9+ht.r)&&(U=!1);if(!U&&ot<199)continue;let V=[{x:st,z:at,rot:Math.atan2(C.x-st,C.z-at)}];Q(K.solid,V,{shadow:!0}),K.glow&&Q(K.glow,V,{material:Ls});let z=j(st,at,20);nt.has(z)||nt.set(z,[]),nt.get(z).push({x:st,z:at,r:5});break}});let ae=new gi(.35,.35,30,8,1,!0),qt=Jt([[new ii(.8,.22,8,20),Ld],[new Un(.22,8,6),Ld],...[0,1,2,3,4].map(O=>{let W=O/5*Math.PI*2,K=Pt(.14,.75,.14);return K.rotateZ(W),[K,Ld,-Math.sin(W)*.38,Math.cos(W)*.38]})]),ie=T(new xe({color:new St(1.8,1.8,1.8),vertexColors:!0})),Ae=T(new xe({color:Ld,transparent:!0,opacity:.22,depthWrite:!1,blending:Bn,side:Be})),Re=Dt.map(([O,W,K],ot)=>{let F=new Ve,et=new Zt(qt.clone(),ie),st=new Zt(ae,Ae);return et.position.y=K,st.position.y=K+17,F.add(et,st),F.position.set(O,0,W),F.visible=!Bt.has(ot),m.add(F),{n:ot,x:O,y:K,z:W,group:F,spinner:et}});qt.dispose();let tt=(O,W,K)=>{if(Math.hypot(O,W)>Fs-12||pt(O,W))return!1;for(let ot=-1;ot<=1;ot++)for(let F=-1;F<=1;F++)if((nt.get(j(O+ot*20,W+F*20,20))||[]).some(et=>Math.hypot(et.x-O,et.z-W)<et.r+K))return!1;return!0},$e=Av(m,{...X0[jo[e]?e:"roam"],id:jo[e]?e:"roam",ring:oi,half:Ji,spokes:zi,free:tt,pave:Z,steel:Jo,save:c,random:ze(en(o.seed+" events")),traps:It,ramp:l[0],driftMedals:[120,260,400],jumpMedals:X0[jo[e]?e:"roam"].jumpMedals||[25,40,55]}),Me=Pv(m,{spokes:zi,near:h,free:tt,random:ze(en(o.seed+" smash")),clear:(O,W)=>Math.hypot(O,W)<Fs-40&&!f(O,W,12)&&!Dt.some(([K,ot])=>Math.hypot(K-O,ot-W)<16)&&!$e.events.some(K=>Math.hypot(K.x-O,K.z-W)<22||K.px!==void 0&&Math.hypot(K.px-O,K.pz-W)<22)}),ke=Iv(m,{rings:o.rings,ring:oi,spokes:zi,random:ze(en(o.seed+" traffic")),night:r},s),Ot=X0[jo[e]?e:"roam"].zones,on=(O,W)=>Math.abs(Math.hypot(O,W)-oi)<20&&Ot.some(([K,ot])=>{let F=Fv(O,W);return F>K-.06&&F<ot+.06}),Qt=pv(m,{rings:o.rings,ring:oi,spokes:zi,half:Ji,night:r,clear:(O,W)=>!pt(O,W)&&!on(O,W)&&!f(O,W,4)&&!It.some(K=>Math.hypot(Math.sin(K.a)*K.far-O,Math.cos(K.a)*K.far-W)<18)}),le={pos:new Y,t:new Y(0,0,1),r:new Y(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},G={...w},I=new St,ft=0,At=null,wt=null,Nt=0,Ut=null;return{id:jo[e]?e:"roam",roam:!0,S:[le],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:G,biomeName:a[0],placeAt:O=>a[Rr(O.x,O.z)],world:m,sky:_,extra:x,wheels:Re,found:Bt,roads:J,lake:u,edge:Fs,heightAt:p,events:$e,traffic:ke,smash:Me,lamps:Qt,night:r,weather:g,fallen:()=>Me.count()+Qt.count(),count:()=>`${Bt.size}/${Re.length} wheels, ${$e.won()}/${$e.events.length} events`,surface(O){ft=Rr(O.x,O.z);let W=y(O.x,O.z),K=Se[a[ft]];le.patch=W||h(O.x,O.z).d>Ji+.5&&Math.hypot(O.x,O.z)>18,G.grip=W?o.lake.grip:K.patchName==="ice"?4.2:K.grip,G.patchName=W?o.lake.word:K.patchName==="ice"?"snow":K.patchName,G.dust=W&&!gt?12175826:K.dust,G.gravity=K.gravity},near(O,W){let K=[],ot=Math.floor(O/20),F=Math.floor(W/20);for(let et=-1;et<=1;et++)for(let st=-1;st<=1;st++){let at=nt.get(`${ot+et},${F+st}`);at&&K.push(...at)}return K.push(...ke.solids(O,W)),K},nearestRoad:(O,W)=>h(O,W),update(O,W,K){let ot=K?null:$e.update(O,W,ke.busy),F=ke.update(O,W,!K&&!$e.line);ot=ot||F,Qt.update(O,W);let et=Me.update(O,W);et&&!ot&&(ot=$e.line?{nitro:et.nitro,strike:et.strike}:et);for(let at of Re)!Bt.has(at.n)&&Math.hypot(at.x-O.x,at.z-O.z)<3.2&&Math.abs(O.y+1-at.y)<3&&(Bt.add(at.n),xt.set("wheels"+c,[...Bt]),at.group.visible=!1,ot={text:Bt.size===Re.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${Bt.size}/${Re.length}`,secs:2,tone:880});let st=Math.round(Math.hypot(O.vx,O.vz)*3.6);for(let at of It){let C=O.x*Math.sin(at.a)+O.z*Math.cos(at.a),U=Math.abs(O.x*Math.cos(at.a)-O.z*Math.sin(at.a));if(At&&U<Ji+1&&(At[at.k]-at.far)*(C-at.far)<0&&st>40){let V=xt.get("trap"+c+at.k)||0;st>V&&xt.set("trap"+c+at.k,st),ot=$e.record("trap"+at.k,st)}}if(At=It.map(at=>O.x*Math.sin(at.a)+O.z*Math.cos(at.a)),O.air&&!wt&&(wt={x:O.x,z:O.z,t:0}),wt&&O.air&&(wt.t+=W),wt&&!O.air){let at=Math.round(Math.hypot(O.x-wt.x,O.z-wt.z));if(wt.t>.45&&at>=5){let C=xt.get("jump"+c)||0;at>C&&xt.set("jump"+c,at),ot=$e.record("jump",at)}wt=null}return ot},moved(){At=null,wt=null,$e.stop(),ke.stop()},frame(O,W,K,ot,F){ke.frame(O,W,()=>!K&&!$e.target,ot,F),Me.frame(O),Qt.frame(O),Nt+=W,g.frame(Rr(O.x,O.z),W);let et=Td[g.kind]||Se[a[Rr(O.x,O.z)]].air;et!==Ut&&(Ut=et,i(et));for(let st of Re)st.spinner.rotation.y=Nt*2+st.n;for(let st of k.values())st.visible=Math.hypot(st.userData.x-O.x,st.userData.z-O.z)<(st.userData.near||430);n.fog.color.lerp(g.haze(M(I,Rr(O.x,O.z))),Math.min(1,W*1.5)),n.fog.density=g.thick(Nv);for(let st of S)st.userData.veil(g.fog,g.level*.8)}}}var Z3="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Uv=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>Z3[n%32]).join(""),q0=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,Y0=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],fh="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d|20)m?[sn]?|practice-[a-z0-9]{1,8}|made-[0-9][sz]?[b-df-hj-np]{6,20}",Z0=["roam","roam-isles","roam-frontier","roam-lake"],Cr=Z0.map(n=>n.slice(4)),VL=new RegExp(`^(?:${Z0.join("|")})$`),WL=new RegExp(`^(?:${Z0.join("|")}|${fh})$`);var Qo=40,J3=.045;function kv(n,t,e){let i=new Map,s=new Y;function r(l){let c=document.createElement("div"),h=document.createElement("i"),p=document.createElement("span");c.className="tag",c.append(h,p),e.append(c);let d=new Float32Array(Qo*12),u=new Float32Array(Qo*16),f=[];for(let v=0;v<Qo-1;v++)for(let w of[0,2]){let M=v*4+w;f.push(M,M+1,M+5,M,M+5,M+4)}let y=new _e;y.setIndex(f),y.setAttribute("position",new un(d,3)),y.setAttribute("color",new un(u,4));let m=new Zt(y,new xe({vertexColors:!0,transparent:!0,depthWrite:!1,side:Be,fog:!1}));m.frustumCulled=!1,n.add(m);let x={tag:c,dot:h,text:p,ribbon:m,geo:y,pos:d,col:u,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let p=l.trail.at(-1);p&&Math.hypot(p.x-c.x,p.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=J3,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>Qo-1&&l.trail.shift());let d=[...l.trail,c],u=new St(c.colour);for(let f=0;f<Qo;f++){let y=d[Math.max(0,f-(Qo-d.length))],m=yt((f-(Qo-d.length))/d.length,0,1),x=2.2,v=y.x-Math.sin(y.h)*x,w=y.z-Math.cos(y.h)*x,M=.3+m*.55,E=Math.cos(y.h)*M,_=-Math.sin(y.h)*M;l.pos.set([v-E,y.y+.75,w-_,v+E,y.y+.75,w+_,v,y.y+.45,w,v,y.y+1.15,w],f*12);for(let g=0;g<4;g++)l.col.set([u.r,u.g,u.b,m*.8],(f*4+g)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let u of i.keys())l.some(f=>f.id===u)||o(u);if(!l.length)return;t.updateMatrixWorld();let p=Math.tan(t.fov*Math.PI/360),d=[];for(let u of l){let f=i.get(u.id)||r(u.id);a(f,u,h),s.set(u.x,u.y+2.7,u.z).applyMatrix4(t.matrixWorldInverse);let y=s.z>-1,m=Math.max(1,Math.abs(s.z)),x=s.x/(m*p*t.aspect),v=y?-1:s.y/(m*p),w=y?"\u25BC ":x<-.92?"\u25C0 ":x>.92?"\u25B6 ":"";x=yt(x,-.86,.86),v=yt(v,innerHeight>innerWidth?-.42:-.62,.7);let M=Math.hypot(u.x-c.x,u.z-c.z),E=`${w}${u.name} ${Ds(M,M<100?1:10)}`;E!==f.said&&(f.said=E,f.text.textContent=E);let _=Math.min(innerWidth/2,E.length*3.9+20),g=innerWidth-(innerHeight>innerWidth||v>-.2?0:175),S=yt((x+1)/2*innerWidth,_,g-_),A=(1-v)/2*innerHeight;for(let T of d)Math.abs(T.px-S)<T.half+_&&Math.abs(T.py-A)<26&&(A=T.py+(v<-.4?27:-27));d.push({px:S,py:A,half:_}),f.tag.style.transform=`translate(-50%,-100%) translate(${S.toFixed(1)}px,${A.toFixed(1)}px)`,f.dot.style.background=u.colour,f.tag.classList.toggle("hot",!!u.hot),f.tag.style.opacity=M<9&&!w?.35:1}}}}var ai={round:120,head:5,rest:3,reach:4.6,tell:2,gone:4,alone:12},Dd=n=>Math.round(n*10)/10;function Bv(n,t){let e=null,i=(o,a=ai.round)=>({k:o.k,r:o.r,n:o.n,it:o.it,left:a,rest:ai.rest,times:{},told:{},late:{},missed:ai.round-a,over:0,lost:0,alone:0,wait:ai.tell}),s=o=>n({t:"tag",k:e.k,r:e.r,n:e.n,it:e.it,left:Dd(Math.max(0,e.left)),go:o}),r=(o,a)=>{e.it=o,e.n++,e.rest=ai.rest,e.lost=0,e.wait=ai.tell,t("it",{id:o,by:a})};return{get on(){return!!e&&!e.over},get map(){return e?.k},get it(){return e&&!e.over?e.it:null},get left(){return e?Math.max(0,e.left):0},timeOf:o=>e?.times[o]||0,get ready(){return!!e&&e.rest<=0},begin(o,a){e=i({k:o,r:1+Math.floor(Math.random()*1e9),n:0,it:a[Math.floor(Math.random()*a.length)]}),e.rest=ai.head+1,s(!0),t("go",e)},stop(){e=null},hear(o,a,l){if(o.go)return e&&!e.over&&e.r!==o.r&&e.left>ai.round-3&&e.r>o.r?void 0:(e=i(o),e.rest=ai.head+1,t("go",e));if(!e||e.r!==o.r)return l!==o.k||e&&!e.over||o.left<3?void 0:(e=i(o,o.left),t("it",{id:o.it,joined:!0}));if(!e.over){if(o.n>e.n||o.n===e.n&&o.it<e.it){let c=e.it;e.it=o.it,e.n=o.n,e.rest=ai.rest,e.lost=0,e.wait=ai.tell,t("it",{id:o.it,by:c})}a===e.it&&Math.abs(o.left-e.left)>.7&&(e.left=o.left)}},heard({r:o,secs:a,late:l},c){e?.r===o&&(e.times[c]=a,e.told[c]=!0,l&&(e.late[c]=!0))},step(o,a,l,c){if(!e)return;if(e.over){let u=e.over;e.over+=o,u<2.5&&(e.over>=2.5||e.over>1&&(c||l.every(f=>e.told[f.id])))&&(e.over=3,t("end",this.table()));return}e.left-=o,e.rest-=o,e.times[e.it]=(e.times[e.it]||0)+o;let h=c?e.it:a,p=l.filter(u=>u.id!==h),d=l.find(u=>u.id===h);if((e.alone=p.length?0:e.alone+o)>ai.alone)return e=null,t("off");if((e.lost=l.some(u=>u.id===e.it)?0:e.lost+o)>ai.gone+(e.n?0:ai.head)&&l.length&&(r(l.map(u=>u.id).sort()[0],null),e.it===a&&s(!1)),e.it===h&&d){let u=p.map(f=>({id:f.id,d:Math.hypot(f.x-d.x,f.z-d.z),up:Math.abs(f.y-d.y)})).filter(f=>f.up<2.6).sort((f,y)=>f.d-y.d)[0];e.rest<=0&&u?.d<ai.reach?(r(u.id,h),s(!1)):(e.wait-=o)<=0&&(e.wait=ai.tell,s(!1))}if(e.left<=0&&e.alone>3)return e=null,t("off");if(e.left<=0){e.over=.001,e.told[a]=!0;let u=e.missed>ai.round/3;if(u&&(e.late[a]=!0),c)for(let f of l)e.told[f.id]=!0,e.times[f.id]=Dd(e.times[f.id]||0);e.times[a]=Dd(e.times[a]||0),n({t:"tagged",r:e.r,secs:e.times[a],late:u}),t("time")}},chase(o,a){if(!e||e.over||e.it!==o)return 0;let l=a.find(h=>h.id===o),c=Math.min(...a.filter(h=>h.id!==o).map(h=>l?Math.hypot(h.x-l.x,h.z-l.z):0));return Number.isFinite(c)?5+Math.min(10,Math.max(0,(c-20)/14)):0},table(){let o=Object.keys({...e.told,...e.times}).map(l=>({id:l,secs:Dd(e.times[l]||0),late:!!e.late[l]})),a=Math.min(...o.filter(l=>!l.late).map(l=>l.secs));return o.map(l=>({...l,won:!l.late&&l.secs===a})).sort((l,c)=>l.late-c.late||l.secs-c.secs)}}}var K3={"Apex Annie":[50,53.5],"Dusty Miles":[47.5,52.5],"Backfire Bob":[45,51.5]},j3=13,Q3=130;function zv(n,t){t.traffic.lend(!0);let e=n.map((r,o)=>({id:"bot"+o,rival:r,name:r.name,x:0,y:0,z:0,h:0,v:0,vy:0,turn:0,push:0,size:1,mood:o*2.1,scare:0,bend:0,after:"",tired:"",effort:0,ground:0}));function i(r,o,a,l,c,h){let p=o.find(y=>y.id===a),d=r.h,u=K3[r.name][a===r.id?1:0];if(a===r.id){let y=x=>Math.hypot(x.x-r.x,x.z-r.z)+x.secs*4+(x.id===r.tired?400:0),m=o.filter(x=>x.id!==r.id).map(x=>({p:x,d:y(x)})).sort((x,v)=>x.d-v.d)[0];if(m&&l&&(m.p.id!==r.after?(r.after=m.p.id,r.effort=0):(r.effort+=h)>j3&&(r.tired=r.after,r.after="")),m){let x=Math.min(1.1,Math.hypot(m.p.x-r.x,m.p.z-r.z)/60);d=Math.atan2(m.p.x+m.p.vx*x-r.x,m.p.z+m.p.vz*x-r.z)}u=l?u+c:12}else if(p&&Math.hypot(p.x-r.x,p.z-r.z)<Q3){let y=Math.hypot(p.x-r.x,p.z-r.z);(r.scare-=h)<=0&&(r.scare=1.2+Math.random()*1.6,r.bend=(Math.random()-.5)*1.1),d=Math.atan2(r.x-p.x,r.z-p.z)+(r.bend||0)}else r.mood+=h*.35,u=30,d=Math.hypot(r.x,r.z)>220?Math.atan2(-r.x,-r.z)+Math.sin(r.mood)*.7:r.h+Math.sin(r.mood)*.5;let f=Math.hypot(r.x,r.z);if(f>t.edge-90){let y=Math.atan2(r.x,r.z),m=De(y,d);Math.abs(m)<1.9&&(d=y+(m<0?-1:1)*(1.45+yt((f-t.edge+90)/90,0,1)*.8))}return{way:d,pace:u,hunts:a===r.id}}function s(r,o,a){let l=Math.sin(r.h),c=Math.cos(r.h),{way:h,pace:p}=a,d=Math.max(12,r.v*.8),u=[...t.near(r.x+l*18,r.z+c*18),...t.near(r.x,r.z)],f=null;for(let E of u){let _=E.x-r.x,g=E.z-r.z,S=_*l+g*c,A=_*c-g*l,T=E.r+2;S>0&&S<d&&Math.abs(A)<T&&(!f||S<f.ahead)&&(f={ahead:S,aside:A,need:T});let L=Math.hypot(_,g),B=E.r+1.1;L<B&&L>.01&&r.y<2.5&&(r.x-=_/L*(B-L),r.z-=g/L*(B-L),r.v*=Math.exp(-o*2.5))}let y=De(r.h,h);f&&(y=(f.aside>0?-1:1)*Math.max(.35,Math.atan2(f.need-Math.abs(f.aside),f.ahead)*2.2));let m=Math.min((a.hunts?2.2:1.7)*Math.min(1,r.v/12+.3),(a.hunts?29:25)/Math.max(5,r.v)),x=yt(y*4,-m,m);r.turn+=(x-r.turn)*Math.min(1,o*7),r.y<=r.ground+.1&&(r.h+=r.turn*o);let v=p*(1-Math.min(.5,Math.max(0,Math.abs(y)-(a.hunts?.4:.6))*.45));r.push=yt((v-r.v)*3,-22,15*Math.max(.15,1-(r.v/62)**1.5)),r.v=Math.max(0,r.v+r.push*o),r.x+=Math.sin(r.h)*r.v*o,r.z+=Math.cos(r.h)*r.v*o;let w=Math.hypot(r.x,r.z);w>t.edge-1&&(r.x*=(t.edge-1)/w,r.z*=(t.edge-1)/w);let M=r.ground;r.ground=t.heightAt(r.x,r.z),r.y>r.ground+.05?(r.vy-=24*o,r.y=Math.max(r.ground,r.y+r.vy*o)):(r.vy=yt((r.ground-M)/o,0,14),r.y=r.ground,r.ground<M-.3&&(r.y=M+r.vy*o))}return{all:e,line(r,o){Object.assign(r,{x:Math.sin(o)*14,z:Math.cos(o)*14,h:o,v:0,y:0,vy:0,turn:0,ground:0})},step(r,o,a,l,c){for(let h=Math.min(r,.1);h>1e-4;h-=1/40){let p=Math.min(h,.025);for(let d of e)s(d,p,i(d,o,a,l,a===d.id?c(d.id):0,p))}e.forEach((h,p)=>{G0(h.rival,h,r,a===h.id&&l&&h.push>5),h.rival.car.position.y=h.y,t.traffic.beam(p,h)})},stop(){t.traffic.lend(!1)}}}var Hv="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Gv=280,Ir={go:.15,side:.25,turn:.06,high:.3};function J0(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(Gv,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),p=n[Math.floor(h)],d=n[Math.min(n.length-1,Math.floor(h)+1)],u=h%1,f=Ie(p[0],d[0],u),y=Ie(p[1],d[1],u),m=Ie(p[2],d[2],u),x=p[3]+De(p[3],d[3])*u,v=1/0,w=o;for(let L=Math.max(0,o-10);L<=Math.min(i.length-1,o+45);L++){let B=(i[L].pos.x-f)**2+(i[L].pos.z-m)**2;B<v&&(v=B,w=L)}o=w;let M=i[o],E=f-M.pos.x,_=m-M.pos.z,g=E*M.r.x+_*M.r.z,S=yt(Math.round(((o-s)*gn+E*M.t.x+_*M.t.z-a)/Ir.go),0,255);a+=S*Ir.go;let A=y-M.pos.y-Yn(M,g)-(E*M.t.x+_*M.t.z)*tR(i,o),T=S*65536+yt(Math.round(g/Ir.side)+32,0,63)*1024+yt(Math.round(De(Math.atan2(M.t.x,M.t.z),x)/Ir.turn)+16,0,31)*32+yt(Math.round(A/Ir.high),0,31);for(let L of[262144,4096,64,1])l+=Hv[Math.floor(T/L)%64]}return l}var tR=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/gn:0;function K0(n,t,e){if(n.length%4||n.length<40||n.length>Gv*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,p)=>h*64+Hv.indexOf(p),0);o+=Math.floor(c/65536)*Ir.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*Ir.side,turn:(Math.floor(c/32)%32-16)*Ir.turn,high:c%32*Ir.high})}let a=(l,c,h)=>{let[p,d,u,f]=[c-1,c,c+1,c+2].map(y=>r[yt(y,0,r.length-1)][l]);return d+.5*h*(u-p+h*(2*p-5*d+4*u-f+h*(3*(d-u)+f-p)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),p=Math.floor(h),d=h-p,u=yt(s+a("gone",p,d)/gn,0,i.length-1.001),f=Math.floor(u),y=u-f,m=i[f],x=i[f+1],v=yt(a("side",p,d),-8,8),w=Math.atan2(m.t.x,m.t.z),M=E=>Ie(m.pos[E]+m.r[E]*v,x.pos[E]+x.r[E]*v,y);return[M("x"),Ie(m.pos.y,x.pos.y,y)+Yn(m,v)+Math.max(0,Ie(r[p].high,r[p+1].high,d)),M("z"),w+De(w,Math.atan2(x.t.x,x.t.z))*y+Ie(r[p].turn,r[p+1].turn,d)]})}var yo={Plain:{need:0,look:()=>0,glsl:"0.0"},Stripes:{need:0,look:n=>Math.abs(n)>.09&&Math.abs(n)<.3?1:0,glsl:"within( abs( p.x ), .09, .3 )"},"Two-tone":{need:2,look:(n,t)=>t<.68?1:0,glsl:"1.0 - soft( p.y, .68 )"},Flash:{need:4,look:(n,t,e)=>Math.abs(n)>.55&&Math.abs(t-.7-e*.035)<.15*(1-(e+2.2)/4.8)?1:0,glsl:"soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )"},Fade:{need:6,look:(n,t,e)=>ho.smoothstep(e,-1.2,1.7),glsl:"smoothstep( -1.2, 1.7, p.z )"},Slash:{need:9,look:(n,t,e)=>{let i=(e+t*.8+1.5)/.42;return i>0&&i<3&&i%1<.55?1:0},glsl:"within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )"},Checks:{need:12,look:(n,t,e)=>e<-.35&&(Math.floor(n/.22)+Math.floor(t/.22)+Math.floor(e/.22))%2?1:0,glsl:"( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )"}},j0=Object.keys(yo),eR=`
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${j0.slice(1).map((n,t)=>`  if ( uPattern == ${t+1} ) return ${yo[n].glsl};`).join(`
`)}
  return 0.0;
}
`,Nd="1.5",Vv=n=>n.setRGB(n.r**Nd,n.g**Nd,n.b**Nd);function Wv(n){let t={uPattern:{value:0},uSecond:{value:new St(16777215)}},e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBody;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBody = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+eR).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );
diffuseColor.rgb = pow( diffuseColor.rgb, vec3( `+Nd+" ) );")},t}var $v=(n,t,e)=>{n.uPattern.value=Math.max(0,j0.indexOf(t)),n.uSecond.value.set(e)},Xv=(n,t,e,i)=>yo[j0[n.uPattern.value]].look(t,e,i);var nR=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float most = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
if ( most > .5 ) outgoingLight *= ( .5 + .62 * ( 1. - exp( ( .5 - most ) / .62 ) ) ) / most;
#include <opaque_fragment>`)},Ud=n=>Object.assign(new Cc(n),{onBeforeCompile:nR}),iR=(n,t)=>new xe({color:new St(n).multiplyScalar(t)}),qv=Ud({color:857638,metalness:.7,roughness:.06,clearcoat:1}),Fd=Ud({color:14278374,metalness:1,roughness:.18}),sR=new Yi({color:1316379,metalness:.2,roughness:.6}),Yv=new Yi({color:1052948,roughness:.85}),rR=iR(16773583,2.3),oR=new Yi({color:14100014,roughness:.4});function Od(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],p=ho.clamp((t-r)/(a-r),0,1),d=a-r,u=(l-s)/Math.max(.001,a-i)*d,f=(h-o)/Math.max(.001,c-r)*d,y=p*p,m=y*p;return(2*m-3*y+1)*o+(m-2*y+p)*u+(-2*m+3*y)*l+(m-y)*f}}var Pe=-2.16,fn=2.3,jv={Comet:{width:[[Pe,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[fn,.8]],shoulder:[[Pe,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[fn,.47]],deck:[[Pe,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[fn,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Pe,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[fn,.96]],shoulder:[[Pe,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[fn,.72]],deck:[[Pe,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[fn,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Pe,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[fn,.6]],shoulder:[[Pe,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[fn,.4]],deck:[[Pe,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[fn,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Pe,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[fn,1]],shoulder:[[Pe,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[fn,.8]],deck:[[Pe,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[fn,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Pe,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[fn,.72]],shoulder:[[Pe,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[fn,.52]],deck:[[Pe,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[fn,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9},Pebble:{width:[[Pe,.8],[-1.9,1.02],[-1.3,1.18],[-.7,1.16],[-.15,1.14],[.55,1.14],[1.35,1.16],[1.9,1],[fn,.74]],shoulder:[[Pe,.86],[-1.9,1.02],[-1.3,1.12],[-.7,1.08],[-.15,1.04],[.55,1.02],[1.35,1.08],[1.9,.96],[fn,.74]],deck:[[Pe,.94],[-1.9,1.08],[-1.3,1.16],[-.7,1.16],[-.15,1.14],[.55,1.12],[1.35,1.06],[1.9,.94],[fn,.74]],roof:[[-1.8,1.08],[-1.3,1.62],[-.6,1.94],[.1,1.94],[.75,1.62],[1.4,1.04]],from:-1.8,front:1.4,glassTail:-1.2,lift:0,wheel:.96,spokes:6,size:.8},Mammoth:{width:[[Pe,1.08],[-1.9,1.1],[-1.3,1.12],[-.7,1.1],[-.15,1.08],[.55,1.08],[1.35,1.12],[1.9,1.1],[fn,1]],shoulder:[[Pe,.9],[-1.9,.92],[-1.3,.94],[-.75,.95],[-.5,1.02],[.55,1.04],[1.35,1.06],[1.9,1.02],[fn,.9]],deck:[[Pe,.9],[-1.9,.9],[-1.3,.9],[-.75,.92],[-.5,1.06],[.55,1.08],[1.35,1.06],[1.9,1.02],[fn,.9]],roof:[[-.62,1],[-.5,1.62],[-.1,1.76],[.35,1.72],[1.05,1.08]],from:-.62,front:1.05,glassTail:-.48,lift:.26,wheel:1.34,spokes:6}},aR=n=>({width:Od(n.width),shoulder:Od(n.shoulder),deck:Od(n.deck)}),Pr=.46,ml=[[1.36,.99],[-1.32,1.05]];function lR(n){let t=.32;for(let[e]of ml){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,Pr+Math.sqrt(s*s-i*i)))}return t}function cR({width:n,shoulder:t,deck:e},i){let s=n(i),r=lR(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function pl(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((p,d)=>{for(let u=e;u<=i;u++)r.push(n[d][u][0]*c,n[d][u][1],p)});for(let p=0;p<t.length-1;p++)if(s((t[p]+t[p+1])/2))for(let d=0;d<a-1;d++){let u=h+p*a+d,f=u+1,y=u+a,m=y+1;c>0?o.push(u,f,y,f,m,y):o.push(u,y,f,f,y,m)}}let l=new _e;return l.setAttribute("position",new $t(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function Zv(n,t,e){let i=new qi([...n.map(([r,o])=>new Et(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new Et(-r,o))]),s=new ko(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function Jv(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new je().compose(new Y(i,s,r),new $i().setFromEuler(new ps(o,a,l)),new Y(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,fo(e)]))}}}var ge=(n,t,e)=>new On(n,t,e),Vn=(n,t,e=16,i=n)=>new gi(n,i,t,e),hR={};function uR(n){let t=jv[n],e=aR(t),{width:i,deck:s}=e,r=Jv(),o=[];for(let _=0;_<=72;_++)o.push(Pe+(fn-Pe)*_/72);let a=o.map(_=>cR(e,_));r.add("trim",pl(a,o,0,3)),r.add("paint",pl(a,o,3,9)),r.add("paint",Zv(a[0],Pe,!1)),r.add("paint",Zv(a.at(-1),fn,!0));let l=Od(t.roof),c=[];for(let _=0;_<=40;_++)c.push(t.from+(t.front-t.from)*_/40);let h=c.map(_=>{let g=l(_),S=s(_)-.02,A=Math.max(0,g-S),T=Math.min(1,A/.5);return[[.86-.06*T,S],[.84-.26*T,S+A*.9],[(.84-.26*T)*.86,S+A*.975],[0,S+A]]});r.add("glass",pl(h,c,0,1)),r.add("paint",pl(h,c,1,2));let p=t.front-.72;r.add("paint",pl(h,c,2,3,_=>_>t.glassTail&&_<p)),r.add("glass",pl(h,c,2,3,_=>_<=t.glassTail||_>=p));for(let _ of[-1,1]){let g=Math.max(t.glassTail+.1,-.62),S=s(g);r.add("paint",ge(.05,l(g)-S,.11),_*.71,(l(g)+S)/2-.02,g,0,0,_*.42);for(let A of[-.62,.62])r.add("trim",ge(.012,.42,.018),_*(i(A)+.003),.66,A,0,0,_*-.04);r.add("chrome",ge(.03,.03,.16),_*(i(-.42)+.005),.78,-.42)}let d=i(2.2),u=s(fn)-.43;if(r.add("trim",ge(d*1.85,.05,.24),0,.29,2.2),r.add("trim",ge(d*1.1,.1+u*.7,.05),0,.38+u*.3,2.31),n==="Pebble"){for(let _ of[-1,1])r.add("chrome",Vn(.2,.1,20),_*.56,.82,2.14,Math.PI/2-.12),r.add("head",Vn(.155,.1,20),_*.56,.825,2.16,Math.PI/2-.12);r.add("chrome",ge(.5,.03,.03),0,.62,2.32),r.add("chrome",ge(.38,.03,.03),0,.54,2.32)}else if(["Badger","Thumper","Mammoth"].includes(n)){r.add("trim",ge(d*1.8,.2,.04),0,s(fn)-.13,2.3);for(let _ of n!=="Thumper"?[-.66,.66]:[-.76,-.5,.5,.76])r.add("chrome",Vn(.115,.05,18),_,s(fn)-.13,2.32,Math.PI/2),r.add("head",Vn(.09,.05,18),_,s(fn)-.13,2.335,Math.PI/2);for(let _ of[-.2,-.13,-.06])r.add("chrome",ge(.74,.014,.03),0,s(fn)+_,2.325)}else if(n==="Wisp")r.add("head",ge(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let _ of[-.54,.54])r.add("trim",ge(.56,.04,.24),_*d/.85,s(2.04)+.012,2.04,.36,_>0?.14:-.14),r.add("head",ge(.46,.045,.085),_*d/.85,s(2.07)+.032,2.07,.36,_>0?.14:-.14);for(let _ of[-1,1]){if(r.add("trim",ge(.12,.1,1.5),_*1,.33,0),n==="Comet"||n==="Arrow")for(let A=0;A<3;A++)r.add("trim",ge(.05,.035,.5),_*(i(-.9)-.06+A*.012),.56+A*.085,-.9,.12);let g=s(t.front-.28)+.1,S=i(t.front-.28);r.add("trim",ge(.2,.035,.05),_*(S-.14),g-.03,t.front-.28),r.add("paint",ge(.14,.085,.1),_*S,g,t.front-.28,0,_*.2)}let f=i(Pe),y=s(Pe)-.16;if(r.add("trim",ge(f*1.8,.26,.05),0,y-.02,Pe-.015),n==="Badger"||n==="Pebble")for(let _ of[-1,1])for(let g of[0,.15])r.add("brake",Vn(.075,.05,16),_*(f-.2),y-.08+g,Pe-.04,Math.PI/2);else if(n==="Thumper")for(let _ of[-1,1])for(let g=0;g<3;g++)r.add("brake",ge(.15,.16,.04),_*(f-.2-g*.2),y,Pe-.045);else{if(r.add("brake",ge(f*1.67,.085,.04),0,y+.02,Pe-.045),n==="Comet")for(let _ of[-.72,.72])r.add("brake",ge(.3,.05,.04),_,y-.08,Pe-.045);if(n==="Arrow")for(let _ of[-1,1])r.add("brake",Vn(.07,.05,16),_*.62,y-.1,Pe-.04,Math.PI/2)}r.add("chrome",ge(.44,.12,.02),0,y-.085,Pe-.05),r.add("trim",ge(.34,.05,.02),0,y-.085,Pe-.055),r.add("trim",ge(1.7,.14,.3),0,.36,Pe+.08,-.25);for(let _ of[-.24,0,.24])r.add("trim",ge(.035,.13,.36),_,.31,Pe);for(let _ of[-.55,.55])r.add("chrome",Vn(.095,.2),_,.47,Pe-.04,Math.PI/2),r.add("trim",Vn(.068,.02),_,.47,Pe-.145,Math.PI/2);for(let[_,g]of ml)for(let S of[-1,1])r.add("trim",Vn(.25,.04,20),S*(g+.08),Pr,_,0,0,Math.PI/2),r.add("caliper",ge(.07,.14,.2),S*(g+.125),Pr+.15,_);if(n==="Comet"){let _=new qi;_.moveTo(-.22,0),_.quadraticCurveTo(.02,.09,.22,.02),_.quadraticCurveTo(0,-.02,-.22,0);let g=new yr(_,{depth:2.08,bevelEnabled:!1,curveSegments:6});g.translate(0,0,-1.04),g.rotateY(-Math.PI/2),r.add("paint",g,0,1.27,-1.93,-.08);for(let S of[-1,1])r.add("trim",ge(.05,.2,.46),S*1.05,1.3,-1.93),r.add("trim",ge(.07,.3,.16),S*.66,1.11,-1.89,-.2);for(let S=0;S<5;S++)r.add("trim",ge(.9,.03,.06),0,s(-1.34-S*.12)+.03,-1.34-S*.12)}else if(n==="Badger"){r.add("paint",ge(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",ge(1,.05,.09),0,1.57,.02);for(let g of[-.36,-.12,.12,.36])r.add("trim",ge(.19,.14,.09),g,1.65,.02),r.add("head",ge(.14,.09,.02),g,1.65,.07);for(let g of[-1,1])r.add("trim",ge(.36,.32,.04),g*1.02,.3,-1.92);let _=new ii(.62,.055,6,16,Math.PI);_.rotateY(Math.PI/2);for(let[g]of ml)for(let S of[-1,1])r.add("trim",_,S*(i(g)-.01),Pr-.02,g)}else if(n==="Thumper"){let _=(g,S,A)=>{for(let T of[-1,1])for(let L=0;L<16;L++){let B=g+(S-g)*L/16,H=g+(S-g)*(L+1)/16,X=A(B),Z=A(H);r.add("trim",ge(.2,.012,Math.hypot(H-B,Z-X)+.012),T*.2,(X+Z)/2+.034,(B+H)/2,-Math.atan2(Z-X,H-B))}};_(t.front,fn-.06,s),_(t.glassTail,p,g=>l(g)-.03),r.add("paint",ge(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",ge(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",ge(2,.07,.26),0,s(Pe)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",ge(1.7,.045,.3),0,1.16,-2,-.1);for(let _ of[-1,1])r.add("paint",ge(.045,.32,.3),_*.84,1.02,-1.98,-.15),r.add("trim",ge(.03,.1,1.1),_*(i(1.36)-.02),.4,.55)}else if(n==="Pebble"){for(let _ of[-1,1])r.add("chrome",ge(.04,.04,.9),_*.42,1.98,-.3);for(let _ of[-.62,0])r.add("chrome",ge(.88,.03,.04),0,2,_);r.add("caliper",ge(.66,.22,.44),0,2.12,-.32);for(let _ of[-1,1])r.add("trim",ge(.05,.235,.455),_*.2,2.12,-.32);r.add("trim",Vn(.012,.7,6),.6,1.75,-1.4,-.3),r.add("head",new xs(.055,1),.6,2.1,-1.51)}else if(n==="Mammoth"){for(let g of[-1,1])r.add("paint",ge(.1,.34,1.5),g*1.03,1.05,-1.38),r.add("trim",ge(.13,.04,1.52),g*1.03,1.235,-1.38);r.add("paint",ge(2,.34,.09),0,1.05,-2.1),r.add("trim",ge(1.94,.03,1.42),0,.925,-1.38);for(let g of[-1,1])r.add("trim",Vn(.05,.72,10),g*.82,1.52,-.86),r.add("trim",Vn(.045,.95,10),g*.82,1.45,-1.18,.72);r.add("trim",Vn(.05,1.7,10),0,1.86,-.86,0,0,Math.PI/2);for(let g of[-.54,-.18,.18,.54])r.add("trim",Vn(.12,.1,14),g,1.98,-.86,Math.PI/2),r.add("head",Vn(.095,.1,14),g,1.98,-.84,Math.PI/2);for(let g of[-.42,.42])r.add("chrome",Vn(.04,.62,10),g,.62,2.44);for(let g of[.4,.66,.92])r.add("chrome",Vn(.04,g>.9?.9:1.5,10),0,g,2.45,0,0,Math.PI/2);r.add("trim",Vn(.05,.95,10),1,1.42,.78),r.add("trim",ge(.13,.13,.16),1,1.9,.82);let _=new ii(.64,.07,6,16,Math.PI);_.rotateY(Math.PI/2);for(let[g]of ml)for(let S of[-1,1])r.add("trim",_,S*(i(g)-.01),Pr-.02,g);r.add("caliper",Vn(.3,.16,16),-.35,1.03,-1.5),r.add("rubber",new ii(.36,.14,8,18),-.35,1.06,-1.5,Math.PI/2)}else{let _=new qi;_.moveTo(-.5,0),_.lineTo(.45,0),_.lineTo(-.4,.42),_.lineTo(-.55,.4);let g=new yr(_,{depth:.05,bevelEnabled:!1});g.translate(0,0,-.025),g.rotateY(-Math.PI/2);for(let S of[-1,1])r.add("paint",g,S*.9,.96,-1.65),r.add("paint",Vn(.04,.75,12,.2),S*.42,1.02,-1.45,-Math.PI/2+.2)}let m=[[.27,-.2],[.4,-.22],[.455,-.17],[Pr,-.08],[Pr,.08],[.455,.17],[.4,.22],[.27,.2]].map(([_,g])=>new Et(_,g)),x=new Ac(m,24);x.rotateZ(Math.PI/2);let v=Jv(),w=t.spokes,M=new ii(.29,.035,8,24);M.rotateY(Math.PI/2);for(let _ of[-1,1]){v.add("rim",M,_*.19);for(let g=0;g<w*2;g++){let S=(Math.floor(g/2)/w+(g%2?.2:-.2)/w)*Math.PI*2;v.add("rim",ge(.035,.27,.15/w+.006),_*.19,Math.cos(S)*.15,Math.sin(S)*.15,S)}v.add("rim",Vn(.085,.05,12),_*.2,0,0,0,0,Math.PI/2)}let E=(_,g)=>{let S=new no(_,g,12,1,!0);return S.translate(0,g/2,0),S.rotateX(-Math.PI/2),S};return{lamp:y,body:r.merged(),tyre:x,rim:v.merged().rim,flameOuter:E(.2,2),flameInner:E(.11,1.1)}}var Qv=(n,t)=>new xe({color:new St(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:Bn,depthWrite:!1,side:Be}),fR=Qv(16738836,1.15),dR=Qv(3120383,1.25),pR=new Oi({map:Cs(),color:16722462,transparent:!0,opacity:0,blending:Bn,depthWrite:!1});function Q0(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=Ud({color:t,metalness:.75,roughness:.24,envMap:Fd.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var Kv=85,mR=new xi({vertexColors:!0});function gR(n,t,e,i){let s=i.uSecond.value,r=new St,o={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462,caliper:14100014,rubber:1052948},a=[],l=new St,c=(p,d,u=0,f=0,y=0,m=1)=>{let x=p.index?p.toNonIndexed():p.clone(),v=x.attributes.position.count,w=new Float32Array(v*3);l.set(d);for(let M=0;M<v;M++)l.toArray(w,M*3);if(d===e)for(let M=0,E=x.attributes.position;M<v;M++)Vv(r.copy(l).lerp(s,Xv(i,E.getX(M),E.getY(M),E.getZ(M)))).toArray(w,M*3);x.deleteAttribute("uv"),x.scale(m,m,m),x.translate(u,f,y),x.setAttribute("color",new un(w,3)),a.push(x)};for(let[p,d]of Object.entries(n.body))o[p]!==void 0&&c(d,o[p],0,t.lift,0);for(let[p,d]of ml)for(let u of[-1,1]){let f=[u*d,Pr*t.wheel,p,t.wheel];c(n.tyre,1052948,...f),c(n.rim,13225430,...f)}let h=new Zt(fo(a).scale(t.size||1,t.size||1,t.size||1),mR);return h.castShadow=!0,h.visible=!1,a.forEach(p=>p.dispose()),h}function tg(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?Kv-10:Kv);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function dh(n,t,e="Plain",i=16777215){let s=n.userData;if(s.skin.color.set(t),$v(s.art,e,i),s.far){s.far.geometry.dispose(),s.far.removeFromParent(),s.far=null,s.body.visible=!0;for(let r of s.wheels)r.hub.visible=!0}}function sr(n=15659509,t=!1,e="Comet"){let i=jv[e],s=hR[e]||=uR(e),r=new Ve,o=new Ve,a=i.size||1;r.add(o);let l=new Ve;l.position.y=i.lift,l.scale.setScalar(a),o.add(l),r.rotation.order="YXZ";let c=Ud({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),h=Wv(c),p=new Yi({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),d={paint:c,trim:sR,glass:qv,chrome:Fd,head:rR,brake:p,caliper:oR,rubber:Yv};for(let[x,v]of Object.entries(s.body)){let w=new Zt(v,d[x]);w.castShadow=x==="paint"||x==="trim",w.receiveShadow=x==="paint",l.add(w)}let u=[],f=[];for(let[x,v]of ml)for(let w of[-1,1]){let M=new Ve,E=new Ve;M.position.set(w*v*a,Pr*i.wheel*a,x*a),M.scale.setScalar(i.wheel*a),M.add(E);let _=new Zt(s.tyre,Yv);_.castShadow=!0;let g=new Zt(s.rim,Fd);f.push(g),E.add(_,g),r.add(M),u.push({hub:M,spin:E,front:x>0})}let y=[];for(let x of[-.55,.55]){let v=new Ve;v.position.set(x,.47,Pe-.14),v.visible=!1,v.add(new Zt(s.flameOuter,fR),new Zt(s.flameInner,dR)),l.add(v),y.push(v)}let m=new Xi(pR.clone());if(m.position.set(0,s.lamp,Pe-.12),m.scale.set(2.6,.7,1),m.visible=!1,l.add(m),t){let x=new xe({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(v=>{v.isMesh&&(v.material=x,v.castShadow=v.receiveShadow=!1)})}return r.userData={art:h,makeFar:()=>gR(s,i,c.color,h),body:o,wheels:u,rims:f,flames:y,halo:m,skin:c,brake:p,shiny:[c,qv,Fd]},r}var ta={mass:1250,power:400,top:0,gears:[15,25,36,47,60,80],shift:.2,rear:1,front:.48,base:2.6,tall:.5,lag:.13,lazy:1,swing:1.05,grip:1.02,loose:1,tail:.96,soft:1,fill:1,drag:9e-4,glide:.2},Ii={Comet:{...ta,about:"All-rounder coupe: balanced, rear-wheel drive",need:null},Badger:{...ta,about:"Rally hatch: four-wheel drive, soft springs, at home on loose ground",mass:1180,power:395,top:-2,rear:.55,front:.55,base:2.5,tall:.58,lag:.17,loose:1.35,soft:1.35,need:{medal:1,wheels:3}},Arrow:{...ta,about:"Speedster: engine behind you, quick to turn and quick to slide",mass:1080,power:440,top:3,gears:[16,27,39,51,64,82],shift:.11,front:.42,base:2.55,tall:.4,lag:.09,lazy:.88,swing:.92,grip:1.01,loose:.9,tail:.9,soft:.65,need:{medal:3,wheels:8}},Thumper:{...ta,about:"Muscle car: huge pull, heavy nose, long slides",mass:1720,power:450,top:1,gears:[18,32,47,62,82],shift:.3,front:.55,base:2.8,tall:.55,lag:.18,lazy:1.18,swing:1.2,grip:.98,tail:.9,soft:1.3,need:{medals:4,wheels:14}},Wisp:{...ta,about:"Featherweight: sticks to corners, runs out of speed on straights",mass:760,power:360,top:-3,shift:.14,front:.47,base:2.35,tall:.4,lag:.08,lazy:.82,swing:.9,grip:1.1,loose:.85,soft:.6,need:{golds:5,wheels:24}},Pebble:{...ta,about:"Tiny bubble car: front-wheel drive, light, fills its nitro fast",mass:690,power:360,top:-3,gears:[14,23,33,44,57,78],shift:.18,rear:0,front:.6,base:2.05,tall:.55,lag:.12,lazy:.9,swing:1,grip:1.06,soft:1.25,fill:1.4,need:{medals:7,wheels:18}},Mammoth:{...ta,about:"Monster pickup: two and a half tonnes, slow to turn, shrugs off barriers",mass:2600,power:385,top:-1,gears:[15,27,41,57,78],shift:.32,rear:.5,front:.54,base:3.2,tall:.85,lag:.25,lazy:1.35,swing:1.25,grip:.97,loose:1.4,tail:1,soft:1.7,need:{medals:11,wheels:32}}},t_=n=>yt(1-.45*(1250/n.mass)**1.3,.38,.85),ea={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},kd={Bronze:1,Silver:2,Gold:3},na=()=>{let n=xt.get("tour");return n&&typeof n=="object"?n:{}},e_=(n,t)=>{let e=kd[n]||0;e>(xt.get("rank")||0)&&xt.set("rank",e);let i=na();t.startsWith("tour-")&&e>(i[t]||0)&&xt.set("tour",{...i,[t]:e})},n_=n=>kd[n]||0,eg=n=>Object.keys(kd).find(t=>kd[t]===n)||"",xR=()=>Cr.reduce((n,t)=>n+(xt.get("wheels"+t)?.length||0),0),ng=n=>{let t=Ii[n].need;if(!t)return!0;let e=Object.values(na());return xR()>=t.wheels||t.medal&&(xt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},i_=n=>{let t=Ii[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var Hi=26,sg=.115,s_=.74,ig=.6,r_=1,yR=15,a_=16,o_=n=>{let t=Math.abs(n)/sg;return Math.sign(n)*(t<1?t*(1.5-.5*t*t):s_+(1-s_)/(1+(t-1)**2*.9))},vR=n=>yt(.62+1.25*n-1.02*n*n,.3,1),l_=n=>({front:n.front,wheel:0,yaw:0,steer:0,lead:0,spin:0,wide:0,gear:1,rpm:.1,shift:0,load:1,felt:0,feltSide:0});function c_(n,t,e,i,s){let r=Math.sin(n.h),o=Math.cos(n.h),a=n.vx*r+n.vz*o,l=n.vx*o-n.vz*r,c=Math.hypot(a,l),h=t.base*(1-t.front),p=t.base*t.front,d=t.gears,u=d.length;n.shift>0?n.shift-=s:n.gear<u&&n.rpm>.97&&a>d[n.gear-1]*.9?(n.gear++,n.shift=t.shift):n.gear>1&&a<d[n.gear-2]*(e.gas?.72:.8)&&(n.gear--,n.shift=t.shift*.5);let f=Math.max(0,a)/d[n.gear-1]*(1+n.spin*.5);n.rpm+=(yt(n.shift>0?f*.8:Math.max(f,e.gas?.22:.1),0,1.04)-n.rpm)*(1-Math.exp(-s*16));let y=0;e.gas&&n.shift<=0&&a>-.5&&(y=t.power/d[n.gear-1]*vR(n.rpm)*yt((e.top+1.5-a)/3,0,1));let m=e.gas?0:1.1+1.6*n.rpm;n.front+=(yt(t.front-n.felt/Hi*t.tall/t.base,.12,.9)-n.front)*(1-Math.exp(-s/t.lag));let x=t.grip*i.grip,v=n.front*n.load,w=(1-n.front)*n.load,M=x*Hi*v*(1-.22*(v/t.front-1)),E=x*Hi*w*(1-.22*(w/(1-t.front)-1)),_=0,g=0;e.gas&&(a<-.5?(_=M*.9,g=E*.9):(_=y*(1-t.rear),g=y*t.rear)),e.brake&&(a>1?(_-=M*.92,g-=E*.8):a>-11&&(_-=4,g-=4));let S=Math.max(0,g/Math.max(.1,E)-1),A=Math.max(0,_/Math.max(.1,M)-1);n.spin+=(yt(Math.max(S,A*.7)*1.6,0,1)-n.spin)*(1-Math.exp(-s*14)),_=yt(_,-M,M*.92),g=yt(g,-E,E*.92);let T=Math.sqrt(1-(_/Math.max(.1,M))**2*.8),L=Math.sqrt(1-(g/Math.max(.1,E))**2*.8),B=Math.sign(e.steer)!==Math.sign(n.steer)||!e.steer?7.5:Ie(7,3.7,yt(c/55,0,1));n.steer+=yt(e.steer-n.steer,-B*s/t.lazy,B*s/t.lazy);let H=Math.max(Math.abs(a),5),X=Math.atan2(l+h*n.yaw,H);n.lead=Math.abs(a)>5?-Math.atan2(l,Math.abs(a)):0;let Z=n.steer,rt=n.yaw-n.feltSide/Math.max(8,c),J=n.lead+rt*.16,gt=yt((Math.abs(J)-(e.drift?.3:.13))/(e.drift?.22:.16),0,2)*(e.help?1:.6);a>8&&Math.sign(Z)!==-Math.sign(J)&&(Z-=Math.sign(J)*gt);let N=Ie(ig*.8,sg*1.12,yt((Math.abs(a)-3)/15,0,1)),k=yt((a>3?X:0)+yt(Z,-1,1)*N,Math.abs(n.lead)>.2?-r_:-ig,Math.abs(n.lead)>.2?r_:ig);n.wheel+=yt(k-n.wheel,-7*s,7*s);let nt=n.wheel-X,R=-Math.atan2(l-p*n.yaw,H),j=e.hand&&a>8?.34:e.drift?t.tail:1-n.spin*.35*t.rear,q=M*T*o_(nt),Q=E*1.06*L*j*o_(R);n.wide=yt((Math.abs(nt)/sg-1)*2,0,1);let vt=_*Math.cos(n.wheel)+g-q*Math.sin(n.wheel);e.hand&&a>8&&(vt-=E*.16),e.gas&&a>-.5&&(vt+=((e.nitro?yR:0)+(e.push||0))*yt((e.top-a)/6,0,1)),vt-=Math.sign(a)*(t.drag*a*a+(Math.abs(a)>.3?.35+m:0))+i.slope*9+(e.nitro?0:i.drag*a),a>e.top&&(vt-=(a-e.top)*1.4);let ut=q*Math.cos(n.wheel)+Q+i.bank,pt=(h*q-p*Q)/(t.swing*t.base*t.base*.25),Mt=yt((Math.abs(a)-2.5)/4,0,1);if(n.yaw+=(pt-rt*(e.drift?3:e.help?7:4.5))*s*Mt,n.yaw=Ie(a*Math.tan(n.wheel)/t.base,n.yaw,Mt),n.h+=n.yaw*s,n.vx+=(vt*r+ut*o)*s,n.vz+=(vt*o-ut*r)*s,Mt<1){let Tt=Math.sin(n.h),Wt=Math.cos(n.h),ne=n.vx*Tt+n.vz*Wt,bt=(n.vx*Wt-n.vz*Tt)*Mt;n.vx=ne*Tt+bt*Wt,n.vz=ne*Wt-bt*Tt,!e.gas&&!e.brake&&Math.abs(ne)<.25&&(n.vx=n.vz=0)}let Rt=Math.hypot(n.vx,n.vz);if(e.drift&&Rt>1&&Math.abs(n.lead)>.08){let Tt=Math.abs(ut*Math.sin(n.lead))*t.glide*s;n.vx+=n.vx/Rt*Tt,n.vz+=n.vz/Rt*Tt}n.felt=vt,n.feltSide=ut}var rg=[{name:"Apex Annie",medal:"Gold",ease:1.08,body:"Arrow",paint:15906852,art:"Flash",second:2303534,top:58,corner:26,accel:16,lane:3.6},{name:"Dusty Miles",medal:"Silver",ease:1.18,body:"Thumper",paint:10135480,art:"Stripes",second:2572395,top:56,corner:22,accel:14,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",ease:1.36,body:"Badger",paint:13201727,art:"Two-tone",second:15853264,top:51,corner:18,accel:12,lane:0}];function h_(n){return rg.map(t=>{let e=sr(t.paint,!1,t.body);return dh(e,t.paint,t.art,t.second),n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function u_({S:n,start:t,biome:e},{top:i,corner:s,brake:r,accel:o}){let a=e.slick||1,l=ph(n.map(h=>h.curve),7),c=n.map((h,p)=>Math.min(i,Math.sqrt(s*a*(h.patch?.8:1)/Math.max(Math.abs(l[p]),1e-4))));for(let h=c.length-2;h>=0;h--)c[h]=Math.min(c[h],Math.sqrt(c[h+1]**2+2*r*a*gn));c[t]=0;for(let h=t+1;h<c.length;h++)c[h]=Math.min(c[h],Math.sqrt(c[h-1]**2+2*o*Math.max(.05,1-(c[h-1]/(i+3))**1.5)*gn));return c}function f_({S:n,start:t},e){let i=new Array(n.length).fill(0);for(let s=t+1;s<n.length;s++)i[s]=i[s-1]+gn/Math.max(3,(e[s]+e[s-1])/2);return i}var _R=n=>f_(n,u_(n,{top:57,corner:26,brake:14,accel:15}))[n.finish]*.994;function d_(n,t){let{finish:e}=t,i=_R(t);for(let s of n){let r=u_(t,{...s,brake:16}),o=t.biome.slick||1;s.times=f_(t,r);let a=i*s.ease/s.times[e],l=r.map(c=>c/a);s.times=s.times.map(c=>c*a),s.finishTime=s.times[e],bR(s,t,l,o/a/a)}}var MR={Gold:.955,Silver:.985,Bronze:1.035};function p_(n,t,e){let i=n.find(r=>r.medal==="Bronze").finishTime,s=Math.min(t*i,e?e*1.03:1/0);for(let r of n)r.form=Math.min(1,r.finishTime/(s*MR[r.medal]))}var ph=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function bR(n,t,e,i){let{S:s}=t,r=s.length,o=ph(s.map((u,f)=>yt(n.lane*(1-Math.min(1,n.times[f]/6)*.6)+u.curve*180,-5.5,5.5)),3);for(let u of t.hazards){let f=o[u.i]>=u.off?1:-1,y=3.2;if(Math.abs(o[u.i]-u.off)>y)continue;let m=Math.abs(u.off+f*y)<6?u.off+f*y:u.off-f*y;for(let x=-30;x<=22;x++){let v=u.i+x;if(v<0||v>=r)continue;let w=yt(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[v]=Ie(o[v],m,w*w*(3-2*w))}}let a=s.map((u,f)=>[u.pos.x+u.r.x*o[f],u.pos.z+u.r.z*o[f]]),l=a.map((u,f)=>{let y=a[Math.min(f,r-2)],m=a[Math.min(f,r-2)+1];return Math.atan2(m[0]-y[0],m[1]-y[1])}),c=ph(l.map((u,f)=>f?De(l[f-1],u)/gn:0),3),h=ph(c.map((u,f)=>Math.sign(u)*.34*yt((e[f]*e[f]*Math.abs(u)/(n.corner*i)-.62)/.3,0,1)),5),p=ph(e.map((u,f)=>f<r-1?(e[f+1]**2-u*u)/(2*gn):0),2),d=[];for(let u=1;u<r-1;u++)s[u].lift-s[u+1].lift>1&&d.push({at:n.times[u],y:s[u].y,up:(s[u].y-s[u-1].y)/gn*e[u]});n.plan={line:o,h:l,bend:c,slip:h,push:p,v:e,jumps:d,pull:t.biome.gravity||30}}function Bd(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=yt((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1,h.out=0;else if(h.out){let p=h.plan.line[h.i],d=p+h.dodge<0?-6:6;h.out+=e,h.chasing=!1,h.clock+=e*Math.max(0,1-h.out/2.4)*(h.form||1),h.dodge+=(d-p-h.dodge)*Math.min(1,e*1.6)}else{let p=(h.i-i)*gn,d=Math.sign(p)*yt((Math.abs(p)-30)/1500,0,.06);h.clock+=e*(1-d*a)*(h.form||1),h.chasing=d*a<-.02;let u=0,f=h.plan.line[h.i];for(let y of s?[c,...n]:[]){let m=y===c?y.side:y.plan.line[y.i]+y.dodge,x=f+h.dodge-m;y!==h&&Math.abs(h.i-y.i)*gn<5.5&&Math.abs(x)<2.7&&(u+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=yt(h.dodge+(u?u*5:-h.dodge*.8)*e,-6-f,6-f)}mh(h,t)}}function mh(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=m=>Ie(m[s],m[s+1],c),c=yt((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,p=n.car.userData;n.x=Ie(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Ie(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v)*(n.out?Math.max(0,1-n.out/2.4):1):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let d=Ie(r.y,o.lift<r.lift-1?r.y:o.y,c)+Yn(r,h),u=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/gn;n.air=!1;for(let m of a.jumps){let x=i-m.at,v=m.y+m.up*x-a.pull/2*x*x;x>0&&x<4&&v>d&&(d=v,u=(m.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,d,n.z);let f=a.h[s]+De(a.h[s],a.h[s+1])*c,y=l(a.bend);n.car.rotation.set(-Math.atan(u),f+n.slip,n.air?0:Math.atan(r.bank)),p.body.rotation.z=yt(n.v*n.v*y/Hi,-1,1)*.08,p.body.rotation.x=-yt(n.push/Hi,-1,1)*.06,n.braking=n.push<-7,p.brake.emissiveIntensity=n.braking?3.4:2,p.halo.visible=n.braking;for(let m of p.wheels)m.spin.rotation.x=i*40,m.front&&(m.hub.rotation.y=yt(y*9-n.slip*1.1,-.5,.5))}var Us=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"},{name:"Moonlight Cup",emoji:"\u{1F319}",tracks:[8,10,13,18],how:"n",prize:"Navy"}],Os="week",xh=2;function gh(n=new Date){let t=new Date(n.getFullYear(),n.getMonth(),n.getDate()-(n.getDay()+6)%7);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}var og=null;function Hd(n=gh()){if(og?.week===n)return og;let t=ze(en("week "+n)),e=ze(en("week nights "+n)),i=[0,1,2,3,4,5,6,7,8],s=[];for(;s.length<3;)s.push(oh(i.splice(Math.floor(t()*i.length),1)[0],t()<.25?"s":n>"2026-12-28"&&e()<.3?"z":"",Ed(t)));return og={name:"Cup of the Week",emoji:"\u{1F4C5}",week:n,tracks:s}}var ia=n=>n.k===Os?Hd(n.week):Us[n.k],yh={Relaxed:.93,Normal:1,Expert:1.05},m_=[10,7,5,3],sa="You",ag=(n,t)=>({k:n,...n===Os&&{week:gh()},level:t,race:0,points:Object.fromEntries([sa,...rg.map(e=>e.name)].map(e=>[e,0])),last:[]}),Gd=n=>n.k===Os?ia(n).tracks[n.race]:`tour-${Us[n.k].tracks[n.race]}${Us[n.k].how||""}`,gl=n=>n.race>=ia(n).tracks.length,SR={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function g_(n,t){let[e,i]=SR[t.medal],s=ze(en(`cup ${n.k}${n.week||""} ${n.race} ${t.name}`))();return(e+(i-e)*s)*yh[n.level]}function x_(n,t){t.forEach((e,i)=>{n.points[e]+=m_[i]}),n.last=t,n.race++,xt.set("cupNow",gl(n)?null:n)}var lg=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:m_[n.last.indexOf(t)]||0})),ra=()=>{let n=xt.get("cups");return n&&typeof n=="object"?n:{}};function y_(n,t){if(n.k===Os){let s=v_(),r=t===1&&s.place!==1;return n.week<s.week?!1:(xt.set("week",{week:n.week,place:Math.min(t,s.week===n.week&&s.place||9),won:s.won+(r?1:0)}),r)}let e=ra(),i=Us[n.k].name;t<(e[i]||9)&&xt.set("cups",{...e,[i]:t})}function v_(){let n=xt.get("week"),t=Number.isInteger(n?.won)&&n.won>0?n.won:0;return n?.week===gh()?{week:n.week,place:n.place,won:t}:{week:gh(),place:0,won:t}}function Vd(){let n=xt.get("cupNow"),t=n&&(Us[n.k]||n.k===Os&&n.week===gh())&&yh[n.level]&&ag(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||gl(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var zd={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function __(n){let t=ra(),e=Vd(),i=v_(),s=r=>["1st","2nd","3rd","4th"][r-1];return[[Os,Hd()],...Us.entries()].map(([r,o])=>{let a=document.createElement("button"),l=document.createElement("strong"),c=document.createElement("span"),h=document.createElement("small");l.textContent=`${o.emoji} ${o.name}`,c.textContent=r===Os?o.tracks.map(f=>{let y=vs(f);return`${Yo(y).emoji} ${y.name}${y.night?" \u{1F319}":""}`}).join(", "):o.tracks.map(f=>`${(o.how==="s"?E0(Ci[f-1][1]):Se[Ci[f-1][1]]).emoji} ${Ci[f-1][0]}`).join(", ");let p=t[o.name],d=p?`${zd[p]||""} Best: ${s(p)}`:`Win it for ${o.prize} paint`,u=`${i.place?`${zd[i.place]||""} This week: ${s(i.place)}`:`New tracks every Monday. Win it for ${xh} stars`}${i.won?`. Weeks won: ${i.won}`:""}`;return h.textContent=e?.k===r?`Continue: race ${e.race+1} of ${o.tracks.length}`:r===Os?u:d,a.type="button",a.className="cuppick"+(r===Os?" week":""),a.append(l," ",c," ",h),a.onclick=()=>n(r),a})}var M_=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],wR=[14723374,12174550,12154431];function b_(n){let t=null,e=0,i=new Y;function s(){t=new Ve,M_.slice(0,3).forEach(({x:o,h:a},l)=>{Ri(3.7,a,5.6,1778227,o,a/2,0,t),Ri(3.8,.12,5.7,wR[l],o,a-.04,0,t);let c=uo(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:p,car:d},u)=>{let{x:f,h:y,z:m=0}=M_[u],x=new Y(f,y+.02,m).applyAxisAngle(new Y(0,1,0),c).add(t.position);p?h={x:x.x,y:x.y,z:x.z,h:c}:(d.position.copy(x),d.rotation.set(0,c,0),d.visible=!0,r(d.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var vh=20,Wd=["TV","Chase","Low","Above","Free"],S_=["roadside","low","roadside","above","front","roadside","chase","circle"],T_=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],w_=10,E_=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function A_(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,p=0,d=0,u=0,f=new Y,y=new Y;function m(M,E,_){let g=Math.max(0,E),S=1/0;for(let A=g;A<=Math.min(t.n,_);A++){let T=t.S[A].pos,L=(T.x-M[0])**2+(T.z-M[2])**2;L<S&&(S=L,g=A)}return g}let x=(M,E=M.i)=>{let _=t.S[E];return(M.x-_.pos.x)*_.r.x+(M.z-_.pos.z)*_.r.z};function v(M){let E=n.position,_=m([E.x,0,E.z],M.i-10,M.i+10),g=t.S[_],S=x(E,_),A=S-yt(S,-ee-.3,ee+.3);E.x-=g.r.x*A,E.z-=g.r.z*A,E.y=Math.max(E.y,g.y+Yn(g,S)+.5)}function w(M,E,_){h-=_;let g=c==="roadside"&&M.i>u&&Math.hypot(f.x-M.x,f.z-M.z)>46;if(h>0&&!g)return c;let S=A=>t.S.slice(M.i,M.i+A).some(T=>T.tunnel);if(c=S_[l++%S_.length],h=4.2+l*7%5*.4,p=M.h,c==="roadside"){let A=M.i+Math.round(yt(E*1.5,24,88)/gn),T=l%4<2?1:-1,L=0,B=0;for(let H=0;H<24&&!B;H++){let X=A+(H>>1)*2,Z=H%2?-T:T;!t.beside.some(([rt,J,gt])=>J===Z&&Math.abs(rt-X)<=gt)&&!t.S.slice(Math.max(0,X-30),X+4).some(rt=>rt.lift)&&(L=X,B=Z)}if(!B||L>t.n-3||S(L-M.i+14))c="low";else{let H=t.S[L],X=B*(ee+2.6);f.set(H.pos.x+H.r.x*X,H.pos.y+Yn(H,X)+1.8+l%3*.9,H.pos.z+H.r.z*X),u=L,h=7}}else(c==="above"||c==="circle")&&S(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/vh)},load(M){({track:t,path:e,tape:i=null,hits:s=[]}=M),l=0,this.seek(0)},seek(M){r=yt(M,0,this.length),a=0,h=0;let E=Math.floor(r*vh);o=i?i[E][0]:m(e[E],0,t.n)},play(M){return this.paused?!1:r>=this.length?(a+=M)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+M*this.speed),!1)},pose(M,E){let _=Math.min(e.length-2,Math.floor(r*vh)),g=yt(r*vh-_,0,1),S=gt=>e[yt(gt,0,e.length-1)],[A,T,L,B]=[_-1,_,_+1,_+2].map(S),H=Math.hypot(L[0]-T[0],L[2]-T[2])>12;M.x=H?T[0]:E_(A[0],T[0],L[0],B[0],g),M.z=H?T[2]:E_(A[2],T[2],L[2],B[2],g),M.y=H?T[1]:Ie(T[1],L[1],g),M.h=T[3]+De(T[3],L[3])*g;let X=r>=this.length||H?0:vh;if(M.vx=(L[0]-T[0])*X,M.vz=(L[2]-T[2])*X,M.vy=(L[1]-T[1])*X,!i)return M.i=o=m(T,o-2,o+12),M.drifting=M.air=!1,M.boost=M.steer=M.charge=0,null;let Z=i[_],rt=i[_+1]||Z,J=gt=>Ie(Z[gt],rt[gt],g);return M.i=Z[0],M.drifting=!!Z[1],M.boost=Z[2],M.air=!!Z[3],M.steer=J(4),M.charge=Z[5],M.lead=J(6),E.roll=J(7),E.pitch=J(8),E.y=J(9),M.drifting&&(M.h-=M.steer*.2),Z.slice(w_).map((gt,N)=>J(w_+N))},hitsSoFar:()=>s.filter(M=>M.at<=r),film(M,E){let _=Math.hypot(M.vx,M.vz),g=n.aspect<1?1.35:1;p+=De(p,M.h)*(1-Math.exp(-7*E)),d+=E*.3;let S=(L,B,H)=>n.position.set(M.x+Math.sin(L)*B*g,M.y+H,M.z+Math.cos(L)*B*g),A=50;y.set(M.x,M.y+.8,M.z);let T=this.shot==="TV"?w(M,_,E):this.shot.toLowerCase();if(T==="roadside")n.position.copy(f),A=yt(Math.atan(5.5*g/Math.max(4,f.distanceTo(y)))*115,12,62);else if(T==="chase")S(p+Math.PI,7.4,2.7),y.y+=.5,A=62;else if(T==="low")S(p+Math.PI*(x(M)>0?1.2:.8),5,.75),y.x+=Math.sin(M.h)*3,y.z+=Math.cos(M.h)*3,A=66;else if(T==="front")S(p+.35,6.4,1.3),A=56;else if(T==="above")S(p+Math.PI*.85,19,15),A=44;else if(T==="circle")S(d,9.5,2.6),A=52;else{let{yaw:L,up:B,far:H}=this.free,X=Math.cos(B)*H;n.position.set(M.x+Math.sin(L)*X,M.y+.7+Math.sin(B)*H,M.z+Math.cos(L)*X)}["chase","low","front","circle"].includes(T)&&v(M),n.lookAt(y),n.fov=A,n.updateProjectionMatrix()}}}async function R_(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)return"The photo could not be made.";let p=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[p]}))try{return await navigator.share({files:[p]}),""}catch(u){if(u.name==="AbortError")return""}let d=document.createElement("a");return d.href=URL.createObjectURL(h),d.download=e,d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),1e4),"Photo saved to your downloads."}var xl={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},C_=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,I_=()=>Object.fromEntries(Object.entries(xl).map(([n,[,t]])=>[n,[...t]])),rs=I_();{let n=xt.get("keys");n&&Object.keys(xl).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>C_.test(e)))&&(rs=Object.fromEntries(Object.keys(xl).map(t=>[t,n[t].slice(0,2)])))}var $d=n=>Object.keys(rs).find(t=>rs[t].includes(n));function P_(n,t){if(!C_.test(t))return!1;let e=rs[n][0],i=$d(t);return i===n?rs[n].sort((s,r)=>(r===t)-(s===t)):(i&&(rs[i]=rs[i].filter(s=>s!==t),rs[i].length||(rs[i]=[e])),rs[n][0]=t),xt.set("keys",rs),!0}function L_(){rs=I_(),xt.drop(n=>n==="keys")}var D_=null,N_=async()=>{try{D_=await navigator.keyboard?.getLayoutMap?.()}catch{}},cg={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},ER=n=>(!cg[n]||cg[n].length===1&&!n.startsWith("Arrow"))&&D_?.get(n)?.toUpperCase()||cg[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),Zn=n=>[...new Set(rs[n].map(ER))];var O_="BOOTSPRINT1.",Lr=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,_h=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},yl=(n,t,e=()=>!1)=>{let i={..._h(n)};for(let[s,r]of Object.entries(_h(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&Lr(r)&&(i[s]=Lr(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},hg=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),vl={tour:yl,drifts:yl,stats:yl,eventWins:yl,cups:(n,t)=>yl(n,t,()=>!0),week:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.week)||!Lr(t.won)||!Lr(t.place)?n:{...!n||t.week>n.week||t.week===n.week&&t.place&&t.place<(n.place||9)?{week:t.week,place:t.place}:{week:n.week,place:n.place},won:Math.max(n?.won||0,t.won)},made:(n,t)=>hg(n,t,e=>typeof e=="string"&&!!Ps(e)).slice(0,8),badges:(n,t)=>hg(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!Lr(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of Cr)vl["events"+n]=(t,e)=>yl(t,e,i=>i.startsWith("trial")),vl["wheels"+n]=(t,e)=>hg(t,e,i=>Number.isInteger(i)&&i>=0&&i<24);for(let n of["rank",...Cr.flatMap(t=>["jump"+t,...[0,1,2].map(e=>"trap"+t+e)])])vl[n]=(t,e)=>Lr(e)?Lr(t)?Math.max(t,e):e:t;var TR=new RegExp(`^(?:${fh})$`),Xd=2,U_=n=>Object.fromEntries(Object.entries(_h(n)).filter(([t])=>!t.startsWith("trial")));function k_(){if(xt.get("drive")!==Xd){xt.set("drive",Xd),xt.drop(n=>n==="pace"||/^best[2-4]?\./.test(n));for(let n of Cr){let t=xt.get("events"+n);t&&xt.set("events"+n,U_(t))}}}async function B_(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var F_=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},AR=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function z_(){let n={drive:Xd,best:{}};for(let e in vl){let i=xt.get(e);i!==null&&(n[e]=i)}for(let e of xt.names())if(e.startsWith("best5.")&&!e.includes("practice")){let i=xt.get(e);Lr(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return O_+(typeof CompressionStream=="function"?"z"+F_(await B_(t,new CompressionStream("deflate-raw"))):"p"+F_(t))}async function H_(n){let t=new RegExp(`${O_.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=AR(t[2]);if(t[1]==="z"&&(s=await B_(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=_h(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}if(e.drive!==Xd){e.best={};for(let s of Cr)e["events"+s]=U_(e["events"+s])}for(let s in vl)if(e[s]!==void 0&&e[s]!==null){let r=vl[s](xt.get(s),e[s]);r!=null&&xt.set(s,r)}let i=0;for(let[s,r]of Object.entries(_h(e.best)).slice(0,1e3)){if(!TR.test(s)||!Array.isArray(r)||!r.every(Lr)||r[0]<12||r.length>8)continue;let o=xt.get("best5."+s);o&&o.time<=r[0]||(xt.set("best5."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var RR=80,CR=5,ug=60,G_=60,fg=n=>({id:n,score:0,chain:0,metres:0,gap:0,far:0,top:0}),_l=n=>Math.min(CR,1+Math.floor(n.metres/RR));function V_(n,t,e){let i=Math.hypot(t.vx,t.vz),s=t.i>=n.far-2;n.far=Math.max(n.far,t.i),t.drifting&&!t.air?(s&&(n.chain+=Math.sin(yt(Math.abs(t.lead),0,1.2))*i*e*14*yt(i/45,.4,1.2),n.metres+=i*e),n.gap=0):n.chain&&!t.air&&(n.gap+=Math.max(5,i)*e)}function W_(n){let t=Math.round(n.chain*_l(n));return n.score+=t,n.top=Math.max(n.top,t),n.chain=n.metres=n.gap=0,t>=G_?t:0}function $_(n){let t=Math.round(n.chain*_l(n));return n.chain=n.metres=n.gap=0,t>=G_?t:0}var Ml=[["Gold",9e3],["Silver",5500],["Bronze",2500]],Mh=n=>Ml.find(([,t])=>n>=t)?.[0]||"",bl=()=>{let n=xt.get("drifts");return n&&typeof n=="object"?n:{}};function X_(n){let t=bl();n.score>(t[n.id]||0)&&xt.set("drifts",{...t,[n.id]:n.score})}var Jn=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),Y_=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,yi=()=>Y_(new Date),IR=()=>{let n=new Date;return n.setDate(n.getDate()-1),Y_(n)};function dg(){let n=xt.get("streak");return n&&(n.day===yi()||n.day===IR())?n.n|0:0}function Z_(){let n=xt.get("streak");if(n?.day===yi())return n.n|0;let t=dg()+1;return xt.set("streak",{day:yi(),n:t}),t}function J_(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function pg(n){let t=new RegExp(`^#race=(${fh}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t?.[1].startsWith("made-")&&!Ps(t[1])?null:t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function Sl(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function K_(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var oa={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},q_=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function j_({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:p}){let d=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":/n$/.test(t)?", night":""}`:t.startsWith("made-")?" built track":" practice",u=[`\u{1F525} ${q_(l,"drift boost")}`,c?`\u{1F4A5} ${q_(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+d,`${i} ${e}`,`${oa[r||""]} ${Jn(s)}, ${o} place`,a.map(f=>oa[f]).join(""),u.join("  "),p&&`Beat my time: ${p}`].filter(Boolean).join(`
`)}var iM=n=>{let t=xt.get(n);return t&&typeof t=="object"?t:{}},wl=iM("stats"),qd=iM("goals"),El=!1;function Yd(){let n=yi();return qd.day!==n&&(qd={day:n,n:{},done:[]}),qd}var mg=!1,gg=n=>{mg=n};function Ye(n,t=1){if(mg)return;let e=Yd();wl[n]=(wl[n]||0)+t,e.n[n]=(e.n[n]||0)+t,El=!0}function rr(n,t){if(mg)return;let e=Yd();t>(wl[n]||0)&&(wl[n]=t,El=!0),t>(e.n[n]||0)&&(e.n[n]=t,El=!0)}function Nr(){!El||Nr.off||(El=!1,xt.set("stats",wl),xt.set("goals",qd))}function xg(){El=!1,Nr.off=!0}var Ee=n=>wl[n]||0,Dr=n=>n===1?"":"s",Q_=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${Dr(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${Dr(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${Dr(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${Dr(n)}`,[1,2]],["km",n=>`Drive ${Ko(n)}`,[6,9,15]],["roamKm",n=>`Drive ${Ko(n)} in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${Dr(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${Dr(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${Dr(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${Dr(n)} in free roam`,[1,2]],...Object.entries(Se).slice(0,9).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${Dr(e)} in ${t.label}`,[1,2]])];function Zd(){let n=Yd(),t=ze(en("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[s,r,o]=Q_[Math.floor(t()*Q_.length)];e.some(a=>a[0]===s)||e.push([s,r,o[Math.floor(t()*o.length)]])}let i=(s,r)=>{let o=Math.min(r,n.n[s]||0);return/km$/i.test(s)?`${ss(o).split(" ")[0]} of ${Ko(r)}`:`${Math.floor(o*10)/10} of ${r}`};return e.map(([s,r,o],a)=>({text:r(o),far:i(s,o),n:o,have:Math.min(o,n.n[s]||0),done:n.done.includes(a)}))}function yg(){let n=Zd().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)Yd().done.push(t.i),Ye("stars");return n.length&&Nr(),n}var aa=()=>Math.floor(Ee("stars")),tM=()=>Cr.reduce((n,t)=>n+(xt.get("wheels"+t)?.length||0),0),bh=(n,t=1)=>Object.entries(na()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,eM=()=>Object.values(ra()).filter(n=>n===1).length,nM=n=>Ko(Math.floor(n)),PR=[["\u{1F3C1}","First Finish","Finish a race",()=>Ee("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>Ee("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>Ee("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>Ee("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>Ee("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>Ee("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>Ee("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>Ee("passed"),100],["\u{1F680}","Flat Out",()=>`Reach ${Ar(285)}`,()=>Ee("top"),285,Ar],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>Ee("clean"),10],["\u{1F6E3}\uFE0F","Road Trip",()=>`Drive ${Ko(500)}`,()=>Ee("km"),500,nM],["\u{1F949}","Medal Wall","Win a medal on 18 tracks",()=>bh(""),18],["\u{1F947}","Golden","Win gold on 18 tracks",()=>bh("",3),18],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>bh("s$"),7],["\u{1F989}","Night Owl","Win medals on 7 night tracks",()=>bh("n$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>bh("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",eM,1],["\u{1F451}","Clean Sweep",`Win all ${Us.length} cups`,eM,Us.length],["\u{1F6DE}","Explorer","Find 48 gold wheels in the open maps",tM,48],["\u{1F5FA}\uFE0F","Open Road","Win medals in 20 events in the open maps",()=>Object.keys(xt.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>Ee("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>Ee("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>Ee("duels"),10],["\u{1F3B3}","Strike","Knock over all 10 pins in one go in an open map",()=>Ee("strike"),1],["\u{1F528}","Wrecking Ball","Knock over 300 things in the open maps",()=>Ee("smash"),300],["\u{1F3C3}","Long Haul",()=>`Drive ${Ko(15)} in one marathon`,()=>Ee("marathonKm"),15,nM],["\u{1F94A}","Last One Standing","Win 5 rounds in one knockout",()=>Ee("knockRounds"),5],["\u{1F32A}\uFE0F","Slide Show","Win a drift medal on 6 tracks",()=>Object.values(bl()).filter(Mh).length,6],["\u{1F3D7}\uFE0F","Road Builder","Finish a track built from pieces",()=>Ee("built"),1],["\u{1F3F7}\uFE0F","Untouchable","Win a game of tag",()=>Ee("tagWins"),1],["\u{1F6F8}","Pathfinder","Find 72 gold wheels in the open maps",tM,72]],Sh=()=>PR.map(([n,t,e,i,s,r=Math.floor])=>({far:s===1?"":` (${String(r(Math.min(s,i()))).split(" ")[0]} of ${r(s)})`,icon:n,name:t,how:e.call?e():e,n:s,have:Math.min(s,i()),won:i()>=s}));function vg(){let n=xt.get("badges")||[],t=Sh().filter(e=>e.won&&!n.includes(e.name));return t.length&&xt.set("badges",[...n,...t.map(e=>e.name)]),t}function sM(){let n=[...xt.get("made")||[],...Hd().tracks];xt.drop(i=>/^best5\.practice-/.test(i)||/^best5\.made-/.test(i)&&!n.includes(i.slice(6)));let t=new Date;t.setDate(t.getDate()-14);let e=t.toISOString().slice(0,10);for(let i of xt.names())if(/^best5\.\d{4}-/.test(i)&&i.slice(6)<e){let s=xt.get(i);s?.path&&xt.set(i,{time:s.time,splits:s.splits})}}var LR={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},wh=[56,20,56],rM={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},DR=rM.rain.drops,NR=120,_g=30,Mg=1400;function oM(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(N,k)=>{let nt=Math.random()*Math.PI*2,R=4+Math.random()*7;i.set([Math.cos(nt)*R,Math.sin(nt)*R*.65,k],N*3)};for(let N=0;N<70;N++)r(N,-5-Math.random()*40);let o=new _e;o.setAttribute("position",new un(s,3));let a=new Qr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new Oo(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:NR},()=>{let N=new Xi(new Oi({map:Cs(),transparent:!0,depthWrite:!1}));return N.visible=!1,n.add(N),{m:N,life:0,max:1,v:new Y,grow:0,alpha:1}}),h=new ni(.38,1);h.rotateX(-Math.PI/2);let p=new Ti(h,new xe({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Mg);p.frustumCulled=!1,p.count=0,n.add(p);let d=[null,null],u=new rn,f=new Y,y=new Float32Array(_g*6),m=new _e;m.setAttribute("position",new un(y,3));let x=new Oo(m,new Qr({color:new St(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:Bn}));x.frustumCulled=!1,n.add(x);let v=Array.from({length:_g},()=>({p:new Y,v:new Y,life:0})),w=0,M=0,E=0,_=420,g=Float32Array.from({length:_*4},()=>Math.random()),S=new Float32Array(_*3),A=new _e;A.setAttribute("position",new un(S,3));let T=new gr({map:Cs(),transparent:!0,depthWrite:!1,opacity:.85}),L=new to(A,T);L.frustumCulled=!1,L.visible=!1,n.add(L);let B=null,H=0,X=new Float32Array(DR*6),Z=new _e;Z.setAttribute("position",new un(X,3));let rt=new Oo(Z,new Qr({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));rt.frustumCulled=!1,rt.visible=!1,n.add(rt);let J=null,gt=(N,k)=>(N%k+k)%k;return{air(N){if(J=rM[N]||null,J&&rt.material.color.set(J.color).multiplyScalar(J.bright),B=LR[N]||null,!B)return;let[k,nt,,,R,j]=B;T.color.set(k).multiplyScalar(j?2:1),T.size=nt*2,T.blending=j?Bn:ao,T.needsUpdate=!0,A.setDrawRange(0,R)},drift(N,k,nt,R){if(rt.visible=!!J&&nt,H+=N,rt.visible){let{box:pt,up:Mt,speed:Rt,drift:Tt,tail:Wt}=J,ne=Math.floor(J.drops*(R?.4:1)),bt=[k.x,k.y+Mt,k.z];Z.setDrawRange(0,ne*2);for(let Ct=0;Ct<ne;Ct++){let It=g[Ct*2%g.length],Bt=g[(Ct*2+1)%g.length],Dt=g[Ct*3%g.length],ae=Rt*(1+It*.32),qt=[It*97*pt[0]/44+H*Tt[0],Bt*61*pt[1]/22-H*ae,Dt*83*pt[2]/44+H*Tt[1]];for(let ie=0;ie<3;ie++)qt[ie]=bt[ie]+gt(qt[ie]-bt[ie],pt[ie])-pt[ie]/2;X.set([qt[0],qt[1],qt[2],qt[0]+Wt[0],qt[1]+Wt[1],qt[2]+Wt[2]],Ct*6)}Z.attributes.position.needsUpdate=!0}if(L.visible=!!B&&nt,!L.visible)return;let[,,j,q,Q,,vt=0]=B,ut=[k.x,k.y+2,k.z];for(let pt=0;pt<Q;pt++){let Mt=g[pt*4],Rt=g[pt*4+1],Tt=g[pt*4+2],Wt=.7+g[pt*4+3]*.6,ne=[Mt*wh[0]+H*vt*Wt+Math.sin(H*Wt+Mt*40)*q,Rt*wh[1]-H*j*Wt,Tt*wh[2]+Math.cos(H*Wt*.8+Tt*40)*q];for(let bt=0;bt<3;bt++)S[pt*3+bt]=ut[bt]+gt(ne[bt]-ut[bt],wh[bt])-wh[bt]/2}A.attributes.position.needsUpdate=!0},puff(N,k,nt,R,j=0,q=1,Q=0,vt=.7,ut=2,pt=.6,Mt=.65){let Rt=c[w++%c.length];Rt.m.position.set(N,k,nt),Rt.m.scale.setScalar(pt),Rt.m.material.color.set(R),Rt.m.visible=!0,Rt.v.set(j,q,Q),Rt.life=Rt.max=vt,Rt.grow=ut,Rt.alpha=Mt},mark(N,k,nt,R){f.set(k,nt+.06,R);let j=d[N];if(!j||j.distanceTo(f)>6){d[N]=f.clone();return}let q=j.distanceTo(f);q<.7||(u.position.copy(j).lerp(f,.5),u.lookAt(f),u.scale.set(1,1,q*1.05),u.updateMatrix(),p.setMatrixAt(M++%Mg,u.matrix),p.count=Math.min(M,Mg),p.instanceMatrix.needsUpdate=!0,j.copy(f))},lift(){d[0]=d[1]=null},spark(N,k,nt,R,j){let q=v[E++%_g];q.p.set(N,k,nt),q.v.set(R+(Math.random()-.5)*9,2+Math.random()*5,j+(Math.random()-.5)*9),q.life=.25+Math.random()*.3},clear(){c.forEach(N=>{N.life=0,N.m.visible=!1}),v.forEach(N=>N.life=0),M=p.count=0,this.lift()},streak(N,k,nt){if(a.opacity=nt,l.visible=nt>.01,!!l.visible){for(let R=0;R<70;R++){i[R*3+2]+=k*N*1.4,i[R*3+2]>-3&&r(R,-35-Math.random()*10);let j=i[R*3],q=i[R*3+1],Q=i[R*3+2];s.set([j,q,Q,j,q,Q-k*.06],R*6)}o.attributes.position.needsUpdate=!0}},update(N){for(let k of c)k.life<=0||(k.life-=N,k.m.position.addScaledVector(k.v,N),k.m.scale.addScalar(k.grow*N),k.m.material.opacity=Math.max(0,k.life/k.max)*k.alpha,k.m.visible=k.life>0);v.forEach((k,nt)=>{k.life>0&&(k.life-=N,k.v.y-=22*N,k.p.addScaledVector(k.v,N));let R=k.life>0?.025:0;y.set([k.p.x,k.p.y,k.p.z,k.p.x-k.v.x*R,k.p.y-k.v.y*R,k.p.z-k.v.z*R],nt*6)}),m.attributes.position.needsUpdate=!0}}}function aM(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,p=(u,f,y,m)=>{t.save(),t.translate(u,f),t.rotate(-y),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+m.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function d(u,f,y){let m=w=>i/2-(w-u.x)*h,x=w=>s/2-(w-u.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(m(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill(),c.lake.wide&&(t.fillStyle="rgba(20,24,34,.55)",t.beginPath(),t.arc(m(0),x(0),46*h,0,Math.PI*2),t.fill());for(let[w,M]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=w,t.strokeStyle=M;for(let E of c.roads)t.beginPath(),E.forEach(([_,g],S)=>S?t.lineTo(m(_),x(g)):t.moveTo(m(_),x(g))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(m(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let w of c.events.events){let M=m(w.px??w.x),E=x(w.pz??w.z);if(t.lineWidth=2.4,w.kind==="trial"&&M>-5&&M<i+5&&E>-5&&E<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(M,E,5,0,Math.PI*2),t.stroke()),w.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let _=0;_<=8;_++){let g=w.from+(w.to-w.from)*_/8;t.lineTo(m(Math.sin(g)*w.r),x(Math.cos(g)*w.r))}t.stroke()}}t.fillStyle="#ffffff";for(let w of c.smash.sites){let M=m(w.x),E=x(w.z);M>0&&M<i&&E>0&&E<s&&t.fillRect(M-2,E-2,4,4)}let v=c.events.target;v&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(yt(m(v.x),7,i-7),yt(x(v.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let w of c.wheels)if(!c.found.has(w.n)){let M=yt(m(w.x),5,i-5),E=yt(x(w.z),5,s-5),_=M===m(w.x)&&E===x(w.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(M,E,_?3.6:2,0,Math.PI*2),t.fill()}for(let w of y){let M=yt(m(w.x),9,i-9),E=yt(x(w.z),9,s-9);t.fillStyle="#"+w.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(M,E,5,0,Math.PI*2),t.fill(),t.stroke(),w.hot&&(t.strokeStyle="#ff3b4e",t.lineWidth=3,t.beginPath(),t.arc(M,E,8,0,Math.PI*2),t.stroke())}p(i/2,s/2,u.h,f)}return{load(u){if(c=u.roam?u:null,c)return;let f=u.S.slice(u.start,u.finish).map(S=>S.pos),y=f.map(S=>S.x),m=f.map(S=>S.z),x=Math.min(...y),v=Math.max(...y),w=Math.min(...m),M=Math.max(...m),E=Math.min((i-r*2)/Math.max(1,v-x),(s-r*2)/Math.max(1,M-w));a=S=>i/2-(S.x-(x+v)/2)*E,l=S=>s/2-(S.z-(w+M)/2)*E;let _=e.getContext("2d");_.setTransform(o,0,0,o,0,0),_.clearRect(0,0,i,s),_.lineJoin=_.lineCap="round";for(let[S,A]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])_.lineWidth=S,_.strokeStyle=A,_.beginPath(),f.forEach((T,L)=>L?_.lineTo(a(T),l(T)):_.moveTo(a(T),l(T))),_.stroke();let g=f.at(-1);_.fillStyle="#ffd21f",_.fillRect(a(g)-5,l(g)-3,10,6)},draw(u,f,y){if(c)return d(u,y,f);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let m of f)t.beginPath(),t.arc(a(m),l(m),4.5,0,Math.PI*2),t.fillStyle="#"+m.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();p(a(u),l(u),u.h,y)}}}var Ze,Ki,Tl,Th,Ah,Rh,bg,Sg,wg,Ch,Eg,Tg,Ag,Rg,Cg,Ih,Ph,Jd,Gi={muted:!!xt.get("muted"),volume:yt(xt.get("volume")??.7,0,1)};function Kd(n){Object.assign(Gi,n),xt.set("muted",Gi.muted),xt.set("volume",Gi.volume),Ki&&(Ki.gain.value=Gi.muted?0:Gi.volume*1.4)}var Kn=(n,t,...e)=>{let i=n==="gain"?Ze.createGain():Ze.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},Eh=()=>{let n=Ze.createBufferSource();return n.buffer=Tl,n.loop=!0,n.start(),n};function jd(){if(Ze)return void(Ze.state==="suspended"&&Ze.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ze=new n,Ki=Kn("gain",{}),Ki.connect(Ze.destination),Kd({}),Rh=Kn("lowpass",{frequency:600}),bg=Kn("gain",{gain:0}),Rh.connect(bg).connect(Ki),Th=Ze.createOscillator(),Th.type="sawtooth",Th.connect(Rh),Th.start(),Ah=Ze.createOscillator(),Ah.type="square";let t=Kn("gain",{gain:.35});Ah.connect(t).connect(Rh),Ah.start(),Ih=Ze.createOscillator(),Ih.type="sawtooth",Ph=Kn("gain",{gain:0}),Jd=Ze.createStereoPanner?.(),Ih.connect(Kn("lowpass",{frequency:900})).connect(Ph),(Jd?Ph.connect(Jd):Ph).connect(Ki),Ih.start(),Tl=Ze.createBuffer(1,Ze.sampleRate,Ze.sampleRate);let e=Tl.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;Sg=Kn("bandpass",{frequency:1250,Q:14}),wg=Kn("bandpass",{frequency:2100,Q:18}),Ch=Kn("gain",{gain:0}),Eh().connect(Sg).connect(Ch),Eh().connect(wg).connect(Ch),Ch.connect(Ki),Eg=Kn("gain",{gain:0}),Eh().connect(Kn("highpass",{frequency:2600})).connect(Eg).connect(Ki),Ag=Kn("bandpass",{frequency:500,Q:.7}),Tg=Kn("gain",{gain:0}),Eh().connect(Ag).connect(Tg).connect(Ki),Cg=Kn("bandpass",{frequency:2400,Q:.4}),Rg=Kn("gain",{gain:0}),Eh().connect(Cg).connect(Rg).connect(Ki)}var lM=()=>({ac:Ze,master:Ki,noise:Tl,silent:Gi.muted||!Gi.volume});function de(n,t=.15,e=.08){if(!Ze||Gi.muted)return;let i=Ze.createOscillator(),s=Kn("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,Ze.currentTime),s.gain.exponentialRampToValueAtTime(.001,Ze.currentTime+t),i.connect(s).connect(Ki),i.start(),i.stop(Ze.currentTime+t)}function cM(){if(!Ze||Gi.muted)return;let n=Ze.currentTime,t=Ze.createBufferSource(),e=Kn("bandpass",{Q:1.3}),i=Kn("gain",{gain:0});t.buffer=Tl,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Ki),t.start(n),t.stop(n+.95)}function hM(n=1){if(!Ze||Gi.muted)return;let t=Ze.currentTime,e=Ze.createBufferSource(),i=Kn("lowpass",{frequency:700+Math.random()*900}),s=Kn("gain",{gain:0});e.buffer=Tl,e.playbackRate.value=.6+Math.random()*.5,s.gain.setValueAtTime(Math.min(.5,.16+n*.05),t),s.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(i).connect(s).connect(Ki),e.start(t,Math.random()*.5),e.stop(t+.25)}function Qd(n,t=99,e=0,i=0,s=0){if(!Ze)return;let r=Ze.currentTime,{gear:o,rpm:a}=lh(i*3.6);Ih.frequency.setTargetAtTime((50+a*128+o*6)*yt(1+s/160,.75,1.3),r,.05),Ph.gain.setTargetAtTime(n?.085*yt(1-t/38,0,1)**2:0,r,.06),Jd?.pan.setTargetAtTime(yt(e,-1,1)*.8,r,.06)}function uM(n,t){Ze&&(Cg.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,Ze.currentTime,.1),Rg.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,Ze.currentTime,.15))}function tp(n,t=0,e=0,i=!1,s=!1,{gear:r,rpm:o,mass:a=1250,pull:l=1}=lh(t*3.6)){if(!Ze)return;n||Qd(!1);let c=Ze.currentTime,h=(d,u,f=.04)=>d.setTargetAtTime(u,c,f),p=(34+o*132+r*5+(i?16:0))*yt((1250/a)**.3,.78,1.22);h(Th.frequency,p,.025),h(Ah.frequency,p*.5,.025),h(Rh.frequency,260+o*(420+620*l)),h(bg.gain,n?.026+o*.012+l*.024:0),h(Sg.frequency,1150+e*250+Math.random()*120),h(wg.frequency,2e3+Math.random()*220),h(Ch.gain,n?e*.5:0,.05),h(Eg.gain,n&&s?.07:0,.02),h(Ag.frequency,400+t*10),h(Tg.gain,n?i?.09:t*6e-4:0,.08)}var Lh=[0,2,3,5,7,8,10],fM=[0,2,4,5,7,9,11],Ig=[0,2,3,5,7,9,10],ep={woods:{bpm:124,key:45,scale:Lh,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:Ig,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:Lh,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:fM,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:Lh,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:fM,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:Lh,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:Ig,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:Lh,chords:[0,6,3,4],warm:1,swing:.12},lake:{bpm:110,key:44,scale:Ig,chords:[0,3,5,4],warm:.95,swing:.06}},FR=n=>440*2**((n-69)/12);function Dg(n,t,e){let i=(m,x)=>{let v=n.createGain();return v.gain.value=m,x&&v.connect(x),v},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(m,x,v,w,M,E,_,g=0,S=0,A=.006)=>{let T=n.createOscillator(),L=n.createBiquadFilter(),B=i(0);if(T.type=m,T.frequency.value=x,T.detune.value=S,L.type="lowpass",L.Q.value=1.2,L.frequency.automationRate="k-rate",L.frequency.setValueAtTime(E,v),L.frequency.exponentialRampToValueAtTime(Math.max(90,E*.35),v+w),B.gain.setValueAtTime(1e-4,v),B.gain.linearRampToValueAtTime(M,v+A),B.gain.setValueAtTime(M,v+Math.max(A,w*.55)),B.gain.exponentialRampToValueAtTime(1e-4,v+w),T.connect(L).connect(B).connect(_),g){let H=i(g,a);B.connect(H)}T.start(v),T.stop(v+w+.02)},p=(m,x,v,w,M)=>{let E=n.createBufferSource(),_=n.createBiquadFilter(),g=i(0);E.buffer=e,_.type=w,_.frequency.value=M,g.gain.setValueAtTime(v,m),g.gain.exponentialRampToValueAtTime(1e-4,m+x),E.connect(_).connect(g).connect(o),E.start(m,m*7.3%.5),E.stop(m+x+.02)},d=(m,x)=>{let v=n.createOscillator(),w=i(0);v.frequency.setValueAtTime(150,m),v.frequency.exponentialRampToValueAtTime(46,m+.11),w.gain.setValueAtTime(x,m),w.gain.exponentialRampToValueAtTime(1e-4,m+.24),v.connect(w).connect(o),v.start(m),v.stop(m+.26),r.gain.setValueAtTime(.5,m),r.gain.linearRampToValueAtTime(1,m+.2)},u=null,f="";function y(m){let x=ze(en("tune "+m)),v=()=>{let E=2+Math.floor(x()*4);return Array.from({length:16},(_,g)=>x()>(g%4===0?.85:g%2===0?.5:.14)?null:(E=yt(E+Math.floor(x()*5)-2,0,9),E))},[w,M]=[v(),v()];u=[w,w,M,w],f=m,u.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(m,x,v,w,M){w!==f&&y(w);let E=ep[v]||ep.woods,_=60/E.bpm,g=m%16,S=Math.floor(m/16),A=E.chords[S%4];a.delayTime.setValueAtTime(_*.75,x),g%2&&(x+=E.swing*_/4);let T=(H,X=0)=>FR(E.key+12*X+E.scale[(H%7+7)%7]+12*Math.floor(H/7)),L=[0,2,4,5,7,9,11];if(g===0)for(let H of[0,2,4])for(let X of[-7,7])h("sawtooth",T(A+H,1),x,_*3.95,.022,620*E.warm+M*700,r,0,X,.12);(M>.1||g%2===0)&&h("square",T(A+[0,2,4,7][u.picks[g]],2),x,_*.3,M>.1?.024:.016,(900+M*1500)*E.warm,r,.5),M>.1&&(g%2===0&&h("sawtooth",T(A,g%8===6?1:0),x,_*.42,.1,340+M*260,r),p(x,g%4===2?.09:.03,g%4===2?.05:.022,"highpass",8200)),M>.3&&(g%4===0&&d(x,.42),g%8===4&&(p(x,.15,.12,"bandpass",1900),p(x,.06,.06,"highpass",4200)),S%4===3&&g>12&&p(x,.08,.04+(g-12)*.02,"bandpass",1500));let B=u[S%4][g];if(M>.6&&B!==null&&S%8<4+(M>.85?4:0)){let H=T(A+L[B%7]%7+(B>6?7:0),2);h("triangle",H,x,_*.85,.06,2600,s,.45),h("sawtooth",H,x,_*.7,.014,1900*E.warm,s,.3,6)}},beat:m=>60/(ep[m]||ep.woods).bpm/4}}var la={volume:yt(xt.get("music")??.5,0,1)},np=null,ip=null,Al=null,Pg=0,Rl=0,Lg={place:"woods",seed:"",heat:0,muffled:!1};function Ng(n){la.volume=yt(n,0,1),xt.set("music",la.volume),ip&&(ip.gain.value=la.volume*1.1)}function dM(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=lM();if(s){if(np||(Al=s.createBiquadFilter(),Al.type="lowpass",Al.frequency.value=12e3,ip=s.createGain(),Al.connect(ip).connect(r),np=Dg(s,Al,o),Ng(la.volume)),Lg.muffled!==i&&Al.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),Lg.place!==n&&(Pg=Math.ceil(Pg/16)*16),Lg={place:n,seed:t,heat:e,muffled:i},a||!la.volume||document.hidden||s.state!=="running"){Rl=0;return}for(Rl<s.currentTime&&(Rl=s.currentTime+.05);Rl<s.currentTime+.2;)np.step(Pg++,Rl,n,t,e),Rl+=np.beat(n)}}function pM(n){let t=xt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",brake:"Hold Brake before a sharp bend",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${Zn("gas").join(" or ")} just before GO`,brake:`Hold ${Zn("brake").join(" or ")} to brake before a sharp bend`,drift:`Tap ${Zn("drift")[0]}${l?` or ${Zn("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${Zn("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,P("#tip").textContent=o?i[o]:"",P("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,fast:l,speed:c,drifting:h,ready:p,nitro:d}){r(o?!t.start&&"start"||"":h&&p?"release":!t.nitro&&d&&!h?"nitro":!t.brake&&a&&l?"brake":!t.drift&&a&&c>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,xt.set("learned2",t))},hide:()=>r("")}}var ca=[{title:"Speed up",keys:()=>`Hold ${Zn("gas").join(" or ")} to accelerate.`,touch:"Hold Gas to accelerate.",pad:"Hold the right trigger to accelerate.",auto:"Your car accelerates by itself. Just steer.",need:n=>n.speed>24},{title:"Steer",keys:()=>`Steer left with ${Zn("left").join(" or ")} and right with ${Zn("right").join(" or ")}. Try both.`,touch:"Slide your thumb on the arrows, left and right. Try both.",pad:"Push the left stick left and right. Try both.",need:(n,t)=>t.left>.4&&t.right>.4},{title:"Brake",keys:()=>`Your car is heavy, so slow down before a sharp bend, not in it. Hold ${Zn("brake").join(" or ")} now.`,touch:"Your car is heavy, so slow down before a sharp bend, not in it. Hold Brake now.",pad:"Your car is heavy, so slow down before a sharp bend, not in it. Hold the left trigger now.",need:(n,t)=>t.brake>.5},{title:"Drift",keys:()=>`Steer and hold ${Zn("drift")[0]}. The back of the car slides out.`,touch:"Steer and hold Drift. The back of the car slides out.",pad:"Steer and hold X. The back of the car slides out.",help:()=>`Go faster than ${Ar(80)} first, and keep steering the same way.`,need:(n,t)=>t.drift>.5},{title:"Drift boost",all:"Drift until your smoke turns blue, then let go of the steering for a boost.",help:"Keep steering into the slide for a full second before you let go.",need:(n,t)=>t.boost>0},{title:"Nitro",keys:()=>`Drifting fills the nitro bar. It is full now: press ${Zn("nitro")[0]}.`,touch:"Drifting fills the nitro bar. It is full now: tap Nitro.",pad:"Drifting fills the nitro bar. It is full now: press LB or RB.",begin:n=>{n.nitro=1},need:(n,t)=>t.nitro>0},{title:"Back on track",keys:()=>`Stuck or facing the wrong way? Press ${Zn("reset")[0]}. Try it now.`,touch:"Stuck or facing the wrong way? Tap \u21BA. Try it now.",pad:"Stuck or facing the wrong way? Press Y. Try it now.",need:(n,t)=>t.reset>0}],OR=14,UR=1.3;function mM({done:n,over:t}){let e=-1,i=null,s=0,r="",o=l=>{let c=ca[e],h=c.all||l.auto&&c.auto||c[l.pad?"pad":l.touch?"touch":"keys"];return typeof h=="function"?h():h},a=l=>{e++,i={left:0,right:0,brake:0,drift:0,boost:0,nitro:0,reset:0,secs:0},ca[e]?.begin?.(l)};return{get at(){return e},steps:ca.length,did(l){i&&i[l]++},update(l,c,h,p){if(e<0&&a(h),e>=ca.length)return;if(s>0)if((s-=l)<=0){if(a(h),e>=ca.length)return t()}else return;i.secs+=l,c.steer>.3&&(i.left+=l),c.steer<-.3&&(i.right+=l),c.drifting&&(i.drift+=l),c.braking&&(i.brake+=l);let d=ca[e],u=d.need(c,i)&&i.secs>1.2,f=u?"Nice!":o(p)+(d.help&&i.secs>OR?" "+(d.help.call?d.help():d.help):"");f!==r&&(r=f,P("#lesson").className=u?"good":"",P("#lessonStep").textContent=`${e+1} of ${ca.length}: ${d.title}`,P("#lessonText").textContent=f),u&&(s=UR,n(e))}}}var kR=8,gM=Object.keys(Se).slice(0,10),xM=[["#buildDay",""],["#buildNight","z"],["#buildStorm","s"]],BR={ramp:"#ff8a3d",tunnel:"#9fb0d0",patch:"#c08a55"};function Fg(n,t,{wide:e=5,extras:i=!0,room:s=16}={}){let r=n.getContext("2d"),o=n.width,a=n.height,l=[{x:0,y:0,z:i?0:40},{x:0,y:0,z:70},...wd(t).out],c=l.map(M=>M.x),h=l.map(M=>M.z),p=Math.min(...c),d=Math.max(...c),u=Math.min(...h),f=Math.max(...h),y=Math.min((o-s*2)/Math.max(d-p,1),(a-s*2)/Math.max(f-u,1),i?.5:.2),m=M=>o/2-(M.x-(p+d)/2)*y,x=M=>a/2-(M.z-(u+f)/2)*y,v=(M,E,_,g)=>{r.lineWidth=_,r.strokeStyle=g,r.beginPath(),r.moveTo(m(l[M]),x(l[M]));for(let S=M;S<E;S++){let[A,T,L,B]=[l[Math.max(0,S-1)],l[S],l[S+1],l[Math.min(l.length-1,S+2)]];r.bezierCurveTo(m(T)+(m(L)-m(A))/6,x(T)+(x(L)-x(A))/6,m(L)-(m(B)-m(T))/6,x(L)-(x(B)-x(T))/6,m(L),x(L))}r.stroke()};r.clearRect(0,0,o,a),r.lineJoin=r.lineCap="round";let w=l.length-1;v(0,w,e+6,"rgba(8,11,20,.8)"),v(0,w,e,"#ffffff"),i&&([...t].forEach((M,E)=>{let _=BR[ys[M].has];_&&v(1+E*3,4+E*3,e,_)}),t.length&&v(w-3,w,e,"#ffd21f"),r.fillStyle="#5ad27a",r.beginPath(),r.arc(m(l[0]),x(l[0]),e+1,0,7),r.fill())}function yM({race:n,best:t}){let e=String(xt.get("draft")||"").split("."),i=[...e[2]||""].filter((h,p,d)=>ys[h]&&!hl(d.slice(0,p),h)),s=Math.min(8,Math.max(0,Math.floor(+e[0])||0)),r=["s","z"].includes(e[1])?e[1]:"",o=()=>(xt.get("made")||[]).filter(h=>typeof h=="string"&&Ps(h)),a=Object.entries(ys).map(([h,p])=>{let d=document.createElement("button"),u=document.createElement("span"),f;return p.icon?(f=document.createElement("i"),f.textContent=p.icon):(f=document.createElement("canvas"),f.width=f.height=64,Fg(f,h,{wide:7,extras:!1,room:9})),f.ariaHidden="true",u.textContent=p.name,d.type="button",d.append(f,u),d.onclick=()=>{let y=hl(i,h);if(y){P("#buildInfo").textContent=y;return}i.push(h),l()},[h,d]});P("#pieceList").replaceChildren(...a.map(([,h])=>h)),P("#buildPlace").append(...gM.map((h,p)=>new Option(`${Se[h].emoji} ${Se[h].label}`,p)));function l(){xt.set("draft",`${s}.${r}.${i.join("")}`),P("#buildPlace").value=s;for(let[u,f]of xM)P(u).ariaPressed=String(f===r);Fg(P("#buildMap"),i.join(""));let h=ov-i.length,p=(i.length*186+230)/1e3;P("#buildMap").ariaLabel=i.length?`Map of your track: ${i.map(u=>ys[u].name.toLowerCase()).join(", ")}`:"Map of your track, still empty",P("#buildInfo").textContent=h>0?`${i.length?"":"Start with any piece. "}${h} more piece${h===1?"":"s"} and you can race it.`:`${vs(oh(s,r,i)).name}: ${ss(p)}, ${i.length} of ${_0} pieces.`;for(let[u,f]of a)f.ariaDisabled=String(!!hl(i,u));P("#buildGo").disabled=h>0,P("#buildUndo").disabled=P("#buildClear").disabled=!i.length;let d=o();P("#madeHead").hidden=P("#madeNote").hidden=!d.length,P("#madeList").replaceChildren(...d.map(u=>{let{pieces:f}=Ps(u),y=vs(u),m=document.createElement("button"),x=document.createElement("canvas"),v=document.createElement("span"),w=document.createElement("small");return x.width=x.height=96,x.ariaHidden="true",Fg(x,f,{wide:4,room:10}),v.textContent=`${Se[y.place].emoji} ${y.name}`,w.textContent=t(u)||"Not finished yet",m.type="button",m.className="trackpick",m.append(x,v," ",w),m.onclick=()=>{c(u),P("#buildGo").focus()},m}))}function c(h){let p=Ps(h);p&&(s=p.place,r=p.sky,i=[...p.pieces],l())}P("#buildPlace").onchange=h=>{s=+h.target.value,l()};for(let[h,p]of xM)P(h).onclick=()=>{r=p,l()};return P("#buildUndo").onclick=()=>{i.pop(),l(),i.length||a[0][1].focus()},P("#buildClear").onclick=()=>{i=[],l(),a[0][1].focus()},P("#buildLuck").onclick=()=>{i=Ed(),s=Math.floor(Math.random()*gM.length),l()},P("#buildGo").onclick=()=>n(oh(s,r,i)),{refresh:l,edit:c,offer(h){h.querySelector("optgroup")?.remove();let p=o();if(!p.length)return;let d=document.createElement("optgroup");d.label="Built tracks",h.append(d),d.append(...p.map(u=>{let f=vs(u);return new Option(`${Se[f.place].emoji} ${f.name}${f.storm?", storm":f.night?", night":""}`,u)}))},remember(h){Ps(h)&&xt.set("made",[h,...o().filter(p=>p!==h)].slice(0,kR))}}}var ha=[1,3],zR=1.3,HR=1.65,GR=.965,VR=[1,1.012,1.03];function vM(n,t){let e=Math.max(...n.map(s=>s.ease)),i={round:0,first:Math.min(HR,Math.max(zR,(t||1.1)*e*1.02)),bag:[],id:""};return Og(i)}function Og(n){n.bag.length||(n.bag=Ci.map((i,s)=>s+1).sort(()=>Math.random()-.5)),n.round++,n.cut=n.over=0,n.won=!1;let t=n.bag.pop(),e=(i,s)=>n.round>=i&&Math.random()<s;return n.id=`tour-${t}${e(3,.5)?"m":""}${e(6,.4)?"s":e(4,.4)?"n":""}`,n}function _M(n,t){let e=[...VR].sort(()=>Math.random()-.5),i=n.first*GR**(n.round-1);t.forEach((s,r)=>{s.out=0,s.form=s.ease/(i*e[r])})}var MM=n=>ha.includes(n),sp=(n,t)=>ha.map(e=>n.cps[e]).find(e=>e>t)??n.finish,Dh=n=>ha.length+2-n.cut;function bM(n,t,e,i){let s=n.cut<ha.length?t.cps[ha[n.cut]]:t.finish,r=i.filter(l=>!l.out),o=r.filter(l=>l.i<s);if(e<s)return o.length?null:"you";if(o.length>1)return null;n.cut++;let a=o[0]||r.sort((l,c)=>l.i-c.i)[0];return a.out=.001,a}function SM(n){let t=null;return{show(e){t||(t=ha.map(()=>{let i=ll(uo("LAST CAR OUT",ee*1.5,1.5,"#c0281f"));return i.material.color.setScalar(1.25),n.add(i),i})),t.forEach((i,s)=>{let{pos:r,y:o,t:a}=e.S[e.cps[ha[s]]];i.position.set(r.x-a.x*.2,o+6.55,r.z-a.z*.2),i.rotation.y=Math.atan2(-a.x,-a.z),i.visible=!0})},hide(){for(let e of t||[])e.visible=!1}}}var WR=2,Ug=2,$R=45,XR=5,qR=n=>1.54*.885**(n-1);function wM(){let n={stage:0,left:XR,metres:0,out:0,id:"",bag:[]};return kg(n),n}function kg(n){n.bag.length||(n.bag=Ci.map((e,i)=>i+1).sort(()=>Math.random()-.5)),n.stage++;let t=n.bag.pop();n.id=`tour-${t}${n.stage>3&&Math.random()<.5?"m":""}${n.stage>5&&Math.random()<.5?"s":n.stage>2&&Math.random()<.4?"n":""}`}function Bg(n,t,e,i){let s=[t.start,...t.cps,t.finish];return(e.times[s[i+1]]-e.times[s[i]])/e.ease*qR(n.stage)}function rp(n,t){n.left=Math.min($R,Math.max(0,n.left)+t),n.out=0}var op=(n,t,e)=>(n.metres+Math.max(0,Math.min(e,t.finish)-t.start)*WR)/1e3,EM=[330,190,75],TM=.8;var YR=["Red","Blue","White","Lime"],ZR=[5,3,2,1];function AM(n,t){let e=YR.slice(0,n),i=Ci.map((r,o)=>`tour-${o+1}`),s=[];for(;s.length<t;)s.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);return{seats:e,tracks:s,race:0,order:[...e],turn:0,runs:[],points:Object.fromEntries(e.map(r=>[r,0]))}}var Nh=n=>n.tracks[n.race],Il=n=>n.order[n.turn],Cl=n=>[...n.runs].sort((t,e)=>(t.time??1e9)-(e.time??1e9)),Fh=n=>Cl(n).find(t=>t.time!==null)||null;function RM(n,t){return n.runs.push({seat:Il(n),...t}),n.turn++,n.turn<n.order.length?!1:(Cl(n).forEach((e,i)=>{e.got=e.time===null?0:ZR[i],n.points[e.seat]+=e.got}),!0)}var zg=n=>n.race===n.tracks.length-1&&n.turn>=n.order.length;function CM(n){n.order=ap(n).map(t=>t.seat),n.race++,n.turn=0,n.runs=[]}var ap=n=>n.seats.map(t=>({seat:t,points:n.points[t]})).sort((t,e)=>e.points-t.points||Cl(n).findIndex(i=>i.seat===t.seat)-Cl(n).findIndex(i=>i.seat===e.seat));var IM=null;function PM(n,t){let e={},i="",s=0;return function(o=performance.now()){let a=IM=[...navigator.getGamepads?.()||[]].find(Boolean)||null;if(!a)return!1;let l=y=>(a.buttons[y]?.value||0)>.3,c=a.axes[0]||0,h={gas:l(7)||l(0),brake:l(6)||l(1),drift:l(2),left:l(14),right:l(15),axis:Math.abs(c)<.14?0:-Math.sign(c)*Math.min(1,(Math.abs(c)-.14)/.72)**1.25};h.axis!==(e.axis||0)&&(n.axis=h.axis,e.axis=h.axis),delete h.axis;for(let y in h)h[y]!==!!e[y]&&(n[y]=h[y],e[y]=h[y]);for(let[y,m]of[["ok",0],["back",1],["reset",3],["nitro",4],["nitro",5],["pause",9]])l(m)&&!e[m]&&t(y),e[m]=l(m);let p=a.axes[0]||0,d=a.axes[1]||0,u=Math.max(Math.abs(p),Math.abs(d))>.6,f=l(12)?"up":l(13)?"down":l(14)?"left":l(15)?"right":u?Math.abs(d)>=Math.abs(p)?d<0?"up":"down":p<0?"left":"right":"";return f&&(f!==i||o>s)&&(s=o+(f===i?130:380),t(f)),i=f,!0}}function LM(n,t){let e=Math.min(1,n);try{IM?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6})?.catch?.(()=>{})}catch{}}var JR="button, a[href], select, input, textarea";function Hg(n,t){let e=[...n.querySelectorAll(JR)].filter(o=>!o.disabled&&o.offsetParent),i=document.activeElement;if(!e.length)return;let s=t==="left"?-1:t==="right"?1:0;if(s&&i.tagName==="SELECT"&&e.includes(i)){let o=i.selectedIndex+s;o>=0&&o<i.options.length&&(i.selectedIndex=o,i.dispatchEvent(new Event("change",{bubbles:!0})));return}if(s&&i.type==="range"&&e.includes(i)){s>0?i.stepUp():i.stepDown();for(let o of["input","change"])i.dispatchEvent(new Event(o,{bubbles:!0}));return}let r=null;if(!e.includes(i))r=e.find(o=>o.classList.contains("primary"))||e[0];else{let o=i.getBoundingClientRect(),a=o.left+o.width/2,l=o.top+o.height/2,c=1e9;for(let h of e){if(h===i)continue;let p=h.getBoundingClientRect(),d=p.left+p.width/2-a,u=p.top+p.height/2-l,f=t==="up"?o.top-p.bottom:t==="down"?p.top-o.bottom:t==="left"?o.left-p.right:p.left-o.right;if(f<-4)continue;let y=s?Math.max(0,Math.abs(u)-(o.height+p.height)/2)*3+Math.abs(u)*.2:Math.max(0,p.left-o.right,o.left-p.right)+Math.abs(d)*.2;f+y<c&&(c=f+y,r=h)}}if(r)r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest"});else if(!s)for(let o of[n,n.firstElementChild])o.scrollBy(0,t==="up"?-160:160)}var Pl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},KR=new zo(-1,1,1,-1,0,1),Gg=class extends _e{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}},jR=new Gg,ks=class{constructor(t){this._mesh=new Zt(jR,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,KR)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var lp=class extends Vi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof kn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Sr.clone(t.uniforms),this.material=new kn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ks(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Oh=class extends Vi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},cp=class extends Vi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var hp=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Et);this._width=i.width,this._height=i.height,e=new In(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new lp(Pl),this.copyPass.material.blending=vr,this.timer=new Uc}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Oh!==void 0&&(o instanceof Oh?i=!0:o instanceof cp&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var up=class extends Vi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new St}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var DM={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ll=class n extends Vi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new Et(t.x,t.y):new Et(256,256),this.clearColor=new St(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new In(r,o,{type:zn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new In(r,o,{type:zn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let d=new In(r,o,{type:zn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=DM;this.highPassUniforms=Sr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new kn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Et(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Sr.clone(Pl.uniforms),this.blendMaterial=new kn({uniforms:this.copyUniforms,vertexShader:Pl.vertexShader,fragmentShader:Pl.fragmentShader,premultipliedAlpha:!0,blending:Bn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new St,this._oldClearAlpha=1,this._basic=new xe,this._fsQuad=new ks(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Et(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new kn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Et(.5,.5)},direction:{value:new Et(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new kn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ll.BlurDirectionX=new Et(1,0);Ll.BlurDirectionY=new Et(0,1);var Uh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var fp=class extends Vi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Sr.clone(Uh.uniforms),this.material=new tl({name:Uh.name,uniforms:this.uniforms,vertexShader:Uh.vertexShader,fragmentShader:Uh.fragmentShader}),this._fsQuad=new ks(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Oe.getTransfer(this._outputColorSpace)===tn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===kc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Vo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Vg=22,NM="varying vec2 at; void main() { at = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",Wg=class extends Vi{constructor(t){super(),this.needsSwap=!1,this.camera=t,this.power=0,this.small=new In(1,1,{type:zn}),this.smear=new ks(new kn({uniforms:{picture:{value:null},sun:{value:new Et},wide:{value:1}},vertexShader:NM,fragmentShader:`varying vec2 at; uniform sampler2D picture; uniform vec2 sun; uniform float wide;
        void main() {
          vec2 step = ( sun - at ) / float( ${Vg} ) * 0.92, spot = at + step * fract( sin( dot( at, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
          float beam = 0.0, fade = 1.0;
          for ( int i = 0; i < ${Vg}; i ++ ) {
            vec3 c = min( texture2D( picture, spot ).rgb, vec3( 3.0 ) ); vec2 d = ( spot - sun ) * vec2( wide, 1.0 );
            beam += smoothstep( 0.75, 1.7, max( c.r, max( c.g, c.b ) ) ) * smoothstep( 0.34, 0.02, length( d ) ) * fade; fade *= 0.955; spot += step;
          }
          gl_FragColor = vec4( vec3( beam / float( ${Vg} ) ), 1.0 );
        }`,depthTest:!1,depthWrite:!1})),this.add=new ks(new kn({uniforms:{beams:{value:this.small.texture},colour:{value:new St},dot:{value:new Et}},vertexShader:NM,fragmentShader:`varying vec2 at; uniform sampler2D beams; uniform vec3 colour; uniform vec2 dot;
        // Four neighbours together, so the grain of the small copy doesn't show.
        void main() { gl_FragColor = vec4( colour * 0.25 * ( texture2D( beams, at + dot ).r + texture2D( beams, at - dot ).r + texture2D( beams, at + dot * vec2( 1.0, -1.0 ) ).r + texture2D( beams, at - dot * vec2( 1.0, -1.0 ) ).r ), 1.0 ); }`,blending:Bn,transparent:!0,depthTest:!1,depthWrite:!1}))}setSize(t,e){this.small.setSize(Math.max(1,t>>2),Math.max(1,e>>2)),this.smear.material.uniforms.wide.value=t/e,this.add.material.uniforms.dot.value.set(4/t,4/e)}aim(t,e,i=Is){this.power=t,this.colour=e,this.sun=i}render(t,e,i){if(!this.power||this.sun.clone().transformDirection(this.camera.matrixWorldInverse).z>-.25)return;let r=this.sun.clone().multiplyScalar(640).add(this.camera.position);r.y-=this.camera.position.y,r.project(this.camera);let o=Math.max(Math.abs(r.x),Math.abs(r.y)),a=this.power*ho.clamp((1.7-o)/.7,0,1);if(!a)return;let l=this.smear.material.uniforms;l.picture.value=i.texture,l.sun.value.set(r.x/2+.5,r.y/2+.5);let c=t.autoClear;t.autoClear=!1,t.setRenderTarget(this.small),this.smear.render(t),this.add.material.uniforms.colour.value.set(this.colour).multiplyScalar(a*.85),t.setRenderTarget(this.renderToScreen?null:i),this.add.render(t),t.autoClear=c}dispose(){this.small.dispose(),this.smear.material.dispose(),this.smear.dispose(),this.add.material.dispose(),this.add.dispose()}},FM=n=>new Wg(n);var $g=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],OM=n=>$g.filter(([t,e],i)=>!i||$g[i-1][0]!==t||Math.min(n,$g[i-1][1])!==Math.min(n,e));function UM(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var dp={low:{sharp:1,shadowSize:1024,lawn:0,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,lawn:.5,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:2048,lawn:1,detail:!0,shadows:!0,glow:!0,particles:!0}},ua=["shadows","glow","shake","particles"];function kM(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function BM({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=E=>({level:E,...dp[E],shake:s}),o=xt.get("gfx"),a=o&&dp[o.level]&&ua.every(E=>typeof o[E]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(ua.map(E=>[E,o[E]]))}:r(kM()),h=null,p=()=>Math.floor(Date.now()/864e5),d=7,u=null;function f(){let E=OM(devicePixelRatio||1),_=xt.get("autogfx"),g=_&&p()-_.day<d?E.findIndex(([T,L])=>T===_.level&&L===_.sharp):-1,S=g>=0?g:E.findIndex(T=>T[0]===kM()),A=([T,L])=>Object.assign(c,r(T),{sharp:L});A(E[S]),u=g>=0&&_.settled?null:UM(E,S,(T,L)=>{A(T),xt.set("autogfx",{level:T[0],sharp:T[1],settled:L,day:p()}),w()})}a||f();let y=null,m=null,x=null;function v(){y=new hp(n,new In(1,1,{type:zn,samples:4}));let E=new Ll(new Et(256,256),.42,.62,1.75),_=E.materialHighPassFilter;_.fragmentShader=_.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),_.fragmentShader=_.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),x=FM(e),y.addPass(new up(t,e)),y.addPass(x),y.addPass(E),y.addPass(new fp)}function w(){let E=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(E),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!y&&v(),y&&(y.setPixelRatio(E),y.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",w),w();let M=()=>{l=!0,xt.set("gfx",Object.fromEntries(["level",...ua].map(E=>[E,c[E]])))};return{settings:c,watch(E){h=E,E(c)},get chosen(){return l},get match(){return ua.every(E=>E==="shake"||c[E]===dp[c.level][E])?c.level:""},pick(E){Object.assign(c,dp[E],{level:E}),M(),w()},toggle(E,_){c[E]=_,M(),w()},automatic(){l=!1,xt.set("gfx",null),xt.set("autogfx",null),f(),w()},report(E){return!l&&!!u?.report(E)},reflections(E){let _=new No,[g,S,A]=E.sky.map(N=>new St(N)),T=new St(E.ground),L=new St,B=new Un(20,32,24),H=B.attributes.position,X=[];for(let N=0;N<H.count;N++){let k=H.getY(N)/20;k<0?L.copy(T).multiplyScalar(.45):k<.25?L.lerpColors(A,S,k*4):L.lerpColors(S,g,Math.min(1,(k-.25)*2)),X.push(L.r,L.g,L.b)}B.setAttribute("color",new $t(X,3)),_.add(new Zt(B,new xe({vertexColors:!0,side:Pn})));let Z=(N,k)=>new xe({color:new St(N).multiplyScalar(k)}),rt=new Zt(new Un(2.6,12,8),Z(E.sun,6));rt.position.set(8,6,16),_.add(rt);for(let N of[-12,12]){let k=new Zt(new On(.5,1.6,22),Z(16777215,2));k.position.set(N,9,0),_.add(k)}let J=new rl(n),gt=J.fromScene(_,.02);return J.dispose(),_.traverse(N=>{N.geometry?.dispose(),N.material?.dispose()}),m?.dispose(),m=gt,m.texture},shafts(E,_,g){x&&c.glow&&x.aim(E,_,g)},render(){c.glow?y.render():n.render(t,e)}}}var Pi={top:57,driftFrom:20,longDrift:1,fill:.3,railHit:[.7,.07],railMost:.62,railDrag:6,railSpeed:17},Xg={roll:[80,9],pitch:[92,9.5],heave:[170,12]},$r;try{$r=new xd({canvas:P("#game"),antialias:!0})}catch(n){throw P("#nogl").hidden=!1,n}$r.shadowMap.enabled=!0;$r.shadowMap.type=Ho;$r.toneMapping=Vo;$r.toneMappingExposure=1;Tr.anisotropy=$r.capabilities.getMaxAnisotropy();var En=new No,Ne=new Ei(62,1,.5,1600),nx=new Pc(14478591,5591103,2.3);En.add(nx);En.add(new Oc(16765600,.35));var ls=new Fc(16763024,3.3);Object.assign(ls.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});ls.shadow.bias=-4e-4;ls.shadow.normalBias=.03;ls.shadow.radius=1.5;En.add(ls,ls.target);var bn=BM({renderer:$r,scene:En,camera:Ne,sun:ls}),Wn=matchMedia("(prefers-reduced-motion: reduce)").matches,tb=aM(P("#map")),tC=Sv(P("#tach")),ti=Ii[xt.get("car")]&&ng(xt.get("car"))?xt.get("car"):"Comet",di=sr(16777215,!1,ti);di.rotation.order="YXZ";var eb=sr(16777215,!0);En.add(di,eb);var pe=h_(En),cn=oM(En,Ne),Qn={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779,Navy:2307455},Wh={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},ix=n=>Us.find(t=>t.prize===n),Dp=n=>!ix(n)||ra()[ix(n).name]===1,cr=Qn[xt.get("paint")]&&Dp(xt.get("paint"))?xt.get("paint"):"White",nb=()=>Sh().filter(n=>n.won).length,eC=n=>nb()>=yo[n].need,kl=yo[xt.get("pattern")]&&eC(xt.get("pattern"))?xt.get("pattern"):"Plain",$h=Qn[xt.get("second")]&&Dp(xt.get("second"))?xt.get("second"):"Blue",Gr=(n=Qn[cr],t=kl,e=Qn[$h])=>dh(di,n,t,e);Gr();var Xe={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},sx=1/3,_i=matchMedia("(pointer: coarse)").matches,Vr=pM(_i),rx=n=>{_i&&!Wn&&navigator.vibrate?.(n)},cs=xt.get("auto")??_i,_p=!!xt.get("night"),Mp=xt.get("weather")!==!1,qg=()=>$.roam?$.weather.kind:$.biome.storm,bp=xt.get("matched")??!0,zl=xt.get("help")??!0,lr=xt.get("brakeDrift")??!1,hs=pg(location.hash),$=null,Lt="menu",Jh={boosts:0,crashes:0},b,Wr,ar,os,Te=0,He=0,fi=0,kr=0,ox=0,vi=0,Dl=null,Sp=new Y,jn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},Nl=0,zh=0,Hh=0,xp=0,Gh=0,Yg=0,zM=0,Or=0,Vh=0,Bl=0,Xh=0,Zg=0,Jg=!1,wp=!1,HM=0,Vt=null,pa=null,zr=new Map,nC=kv(En,Ne,P("#tags")),Bs=null,se=null,Hr=new Map,he=null,we=null,Ep=SM(En),Ue=null,ib=()=>!!(Vt||Bs||se||Ue),qh=()=>ib()?[]:pe,ma=()=>Vt?[...Vt.peers.values()].filter(n=>n.p&&n.k===$.id):[],ax=0,xn=(n,t=1.4)=>{P("#msg").textContent=n,ox=t},ga=n=>"best5."+n;k_();var sb=[-1.05,1.05],gx=(n=!!$.night)=>{for(let t of pe)Cd(t.car,n&&!$.roam);for(let t of zr.values())Cd(t,n)};function Np(n){let t=n.startsWith("roam")&&_p;if($?.id===n&&!!$.night===t)return;$=n.startsWith("roam")?Ov(En,$,n,i=>cn.air(i),pe,t):Mv(En,n,$),cn.air(Td[$.biome.storm]||$.biome.air),$.roam&&($.weather.on=Mp),$.roam||d_(pe,$);for(let i of pe)i.car.visible=!$.roam&&!Vt&&!se,i.car.scale.setScalar(1);document.body.classList.toggle("roam",!!$.roam),tb.load($),ls.color.set($.biome.light),nx.color.set($.biome.fill[0]),nx.groundColor.set($.biome.fill[1]),ls.intensity=3.3*($.biome.dim||1);let e=pa=bn.reflections($.biome);for(let i of zr.values())zp(i,e);for(let i of[di,...pe.map(s=>s.car)])for(let s of i.userData.shiny)s.envMap=e,s.envMapIntensity=.95,s.needsUpdate=!0;Jo.envMap=e,Jo.needsUpdate=!0,$.wet&&($.wet.envMap=e,$.wet.envMapIntensity=.8),rb(bn.settings),gx()}function rb({detail:n,lawn:t}){$&&($.extra.visible=n),$?.extra.traverse(e=>{e.material===Zo&&(e.userData.all??=e.count,e.count=Math.ceil(e.userData.all*t))});for(let e of[di,...pe.map(i=>i.car)])e.userData.skin.clearcoat=n?1:0}bn.watch(rb);function bo(n){let t=$.S[n];b={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,latG:0,longG:0,...l_(Ii[ti])};for(let e in jn)jn[e]=0;Xh=0,Sp.set(b.x-t.t.x*9,b.y+4.2,b.z-t.t.z*9),Or=b.h,Vh=0,Nl=b.y,zh=Hh=xp=Gh=0}var Le=null,Qh=b_(En),Wi=null;function iC(){let n=!Ue&&hs?.id===$.id?hs.ghost:null,t=Object.keys(Ii)[n?.car],e=Object.keys(Qn)[n?.paint];Wi&&(En.remove(Wi.car),Wi=null);let i=t&&e&&K0(n.run,hs.time,$);i&&(Wi={path:i,colour:e,car:sr(Qn[e],!0,t)},En.add(Wi.car))}function vn(n){jd(),Np(n),gx(),Le&&n!==Gd(Le)&&(Le=null),n.startsWith("made-")&&!Le&&Gp.remember(n),se&&n!==Nh(se)&&Mx(),he&&n!==he.id&&(he=null),we&&n!==we.id&&(we=null),Ue&&(Ue=n===Ue.id?fg(n):null),n!==We.map&&Ax();for(let t of pe)t.form=Le?g_(Le,t):1;!Le&&!he&&!we&&!$.roam&&bp&&p_(pe,xt.get("pace")??1.2,xt.get(ga(n))?.time),Qh.hide(),iC(),$l(),ux++,ob(n==="lesson"),os=$.roam||he||we||Ue?null:se?Fh(se):xt.get(ga(n)),Jh={boosts:0,crashes:0},P("#split").textContent="",Wr=[],Op=[],yx=[],ar=[],Te=0,He=$.roam||Bs||he?.stage>1?0:3,fi=0,kr=$.start,Dl=null,vi=0,bo($.roam?0:$.start-3),cn.clear(),$.roam||Bd(pe,$,0),eu(),Li=0;for(let t of pe)$.roam||(t.car.visible=!ib()),t.ahead=!1;Lt="race",Je(null),P("#where").textContent=$.roam?"":(Le?`Race ${Le.race+1} of ${ia(Le).tracks.length}: `:we?`Round ${we.round}: `:Ue?"Drift run: ":se?`${Il(se)}'s turn: `:"")+$.name+nu($),$.roam?($.moved(),xn("Find the gold wheels",2.2)):he?.stage>1?xn(`Stage ${he.stage}`,1.6):Bs||xn("3",1),he&&pC(),we?(_M(we,pe),Ep.show($)):Ep.hide(),de(440)}function ob(n){document.body.classList.toggle("lesson",n),Bs=n?mM({done:()=>{de(660,.12),de(880,.25)},over:()=>{xt.set("lesson",!0),So(),Je("taught")}}):null}function sC(){let n=Math.hypot(b.vx,b.vz),{nitro:t}=b;bo($.start),Object.assign(b,{vx:Math.sin(b.h)*n,vz:Math.cos(b.h)*n,nitro:t}),fi=0,kr=$.start,Wr=[],Op=[],Te=0,xn("Round again",1)}function xx(n,t,e){let{nitro:i}=b;bo(0),Object.assign(b,{x:n,z:t,h:e,nitro:i}),Or=e,Sp.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),$.moved(),cn.clear()}function Fp(){let{nitro:n,x:t,z:e}=b;if(xb(),$.roam){let i=$.nearestRoad(t,e);xx(i.x,i.z,i.h)}else bo(kr);b.nitro=n,Bs?.did("reset"),de(220),xn($.roam?"Back on the road":"Back to checkpoint")}var _s=(n,t="")=>{b.boost=Math.max(b.boost,n),b.punch=1,t&&xn(t,.9),GM[t]&&Ye(GM[t]),cM()},GM={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function tu(){if(!(Lt!=="race"||He>0||we?.over)){if(b.nitro<sx-.001){xn("DRIFT TO FILL NITRO",.7),de(150,.08);return}b.nitro=Math.max(0,b.nitro-sx),Vr.learn("nitro"),Bs?.did("nitro"),_s(Math.min(2.6,Math.max(0,b.boost)+1.3),"NITRO")}}function Tp(n){let t=b.charge;b.drifting=!1,b.charge=0,b.latch=0,!(!n||t<Pi.longDrift)&&(Vr.learn("drift"),Bs?.did("boost"),Jh.boosts++,t>2.4?_s(1.7,"MEGA BOOST"):t>1.7?_s(1.2,"SUPER BOOST"):_s(.8,"BOOST"))}function eu(){for(let n of $.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2($.S[n.i].t.x,$.S[n.i].t.z),0)}var Li=0,Yh=()=>1+(se?se.runs.filter(n=>fi&&n.splits?.[fi-1]<ar[fi-1]).length:Vt?ma().filter(n=>n.p[6]>b.i).length:pe.filter(n=>n.i>b.i).length),_o=n=>n+(["th","st","nd","rd"][n]||"th");function rC(){if(Vt||Ue)return"";if(he)return ss(op(he,$,b.i));if(se){let i=Fh(se);return i?`${i.seat}: ${Jn(i.time)}`:""}let n=pe.filter(i=>i.i>b.i).sort((i,s)=>i.i-s.i)[0],t=n||pe.filter(i=>!i.out).sort((i,s)=>s.i-i.i)[0],e=(Math.abs(t.clock-t.times[b.i])/t.form).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function Kg(n,t,e,[i,s],r){jn[t]+=((e-jn[n])*i-jn[t]*(Wn?2*Math.sqrt(i):s))*r,jn[n]+=jn[t]*r}function ab(n,t,e){if($.roam&&b.vy>2&&b.y+b.vy*n>t+.008||b.y>t+.25||b.air&&b.y+b.vy*n>t){b.air=!0,b.airTime+=n,b.vy-=($.biome.gravity||30)*n,b.y=Math.max(t,b.y+b.vy*n);return}if(b.air&&b.airTime>.25){if(bn.settings.particles)for(let r=0;r<10;r++)cn.spark(b.x,b.y+.2,b.z,b.vx*.6,b.vz*.6);de(90,.2),vi=.35,jn.yV-=Math.min(3.4,-b.vy*.22),jn.pitchV+=Math.min(.7,-b.vy*.05),Math.abs(De(b.h,e))<.25&&b.airTime>.45&&_s(.6,"CLEAN LANDING")}let s=yt((t-b.y)/n,-20,15);b.load+=(yt(1+(s-b.vy)/n/Hi*.5,.3,1.8)-b.load)*Math.min(1,n*7),b.air=!1,b.airTime=0,b.vy=s,b.y=t}function lb(n){let{soft:t}=Ii[ti],e=([r,o])=>[r/t,o/Math.sqrt(t)];Kg("roll","rollV",yt(b.latG/Hi,-1.1,1.1)*.095*t,e(Xg.roll),n),Kg("pitch","pitchV",-yt(b.longG/Hi,-1.1,1.1)*.07*t,e(Xg.pitch),n);let s=(b.kerb&&!b.air?Math.sin(Te*95)*.03*Math.min(1,Math.hypot(b.vx,b.vz)/25):0)+(!b.air&&$.S[b.i].patch?Math.min(1,Math.hypot(b.vx,b.vz)/30)*(Math.random()-.5)*.05*t:0);Kg("y","yV",b.air?.06:(1-b.load)*.09*t+s,e(Xg.heave),n)}function oC(n,t,e,i,s){let r=Math.sin(n.h)*n.v,o=Math.cos(n.h)*n.v,a=b.vx-r,l=b.vz-o,c=Math.hypot(a,l);if(c>12&&n.calm>1.5)return;let h=c>8?-(a*t+l*e)/c:0,p=t,d=e;if(h>.7){let u=a*e-l*t>0?1:-1,f=a/c,y=l/c;p=y*u*2.2,d=-f*u*2.2,t=-f*.7+y*u*.714,e=-y*.7-f*u*.714}b.vx=a,b.vz=l,s(t,e,i,yt((1250/Ii[ti].mass)**.8,.5,1.5)),b.vx+=r,$.traffic.bump(n,p,d)}function aC(n,t){let e=(o,a,l,c=1)=>{b.x+=o*l,b.z+=a*l;let h=b.vx*o+b.vz*a;if(h>=0)return;let p=Math.hypot(b.vx,b.vz);b.vx-=o*h,b.vz-=a*h;let d=Math.hypot(b.vx,b.vz),u=p*(1-yt((-h-3)/50,0,.55)*c);d>1&&d<u&&(b.vx*=u/d,b.vz*=u/d),(t||p>8)&&(b.h+=Math.sign(De(b.h,Math.atan2(d>1?b.vx:a,d>1?b.vz:-o)))*3*n),-h>9&&b.scrape<=0&&(de(110,.12),vi=Math.min(.5,-h/40),b.scrape=.25)};for(let o of $.near(b.x,b.z)){let a=b.x-o.x,l=b.z-o.z,c=Math.hypot(a,l),h=o.r+1.1;if(c<h&&c>.01&&b.y<2.5){if(!o.car){e(a/c,l/c,h-c);continue}oC(o.car,a/c,l/c,h-c,e)}}let i=Math.hypot(b.x,b.z);i>$.edge&&e(-b.x/i,-b.z/i,i-$.edge),ab(n,$.heightAt(b.x,b.z),Math.atan2(b.vx,b.vz)),lb(n);let s=$.update(b,n,We.on),r=$.fallen();if(r&&(Ye("smash",r),hM(r),vi=Math.max(vi,.12),bn.settings.particles))for(let o=0;o<4;o++)cn.spark(b.x+Math.sin(b.h)*2,b.y+.8,b.z+Math.cos(b.h)*2,b.vx*.7,b.vz*.7);s?.nitro&&(b.nitro=Math.min(1,b.nitro+s.nitro)),s?.strike&&(Ye("strike"),Li=1.2),s?.near?_s(.45,"NEAR MISS"):s&&(s.text&&xn(s.text,s.secs),s.more&&Ms(s.more),s.tone&&de(s.tone,.2),s.medal&&Ye("events"),s.won&&(Ye("duels"),Li=1.2,_s(1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>de(o,.18),120+a*110))),s.fresh&&(s.medal===3&&(Li=1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>de(o,.18),120+a*110)))),b.wrong=0}function lC(n,t,e){let{S:i,biome:s,roam:r}=$,o=i[b.i],a=Ii[ti],l=b.boost>0,c=b.draft>.3,h=yt((Xe.left?1:0)-(Xe.right?1:0)+(Xe.axis||0),-1,1),p=Math.abs(h)>.2?Math.sign(h):0;if(b.air){b.steer+=(h-b.steer)*Math.min(1,n*6),b.yaw+=(b.steer*.6-b.yaw)*Math.min(1,n*5),b.h+=b.yaw*n,b.lead=b.spin=b.wide=0,b.rpm+=((t?1:.3)-b.rpm)*Math.min(1,n*4),b.load+=(.5-b.load)*Math.min(1,n*12);return}!b.drifting&&(Xe.drift||Xe.brake&&lr||b.tap>0)&&p&&e>Pi.driftFrom&&VM(p,.6),b.sliding=Math.abs(b.lead)>.2&&e>Pi.driftFrom?(b.sliding||0)+n:0,!b.drifting&&b.sliding>.12&&VM(Math.sign(b.lead),0);let d=!1;if(Xe.brake&&e>20&&!(lr&&p)&&Vr.learn("brake"),b.drifting&&(b.kick-=n,b.kick>0&&(b.lead*b.latch>.2||!p)&&(b.kick=0),b.kick>0&&(b.yaw+=b.latch*2.4*n),d=b.kick>0||Xe.drift&&p!==0&&b.lead*p<.16,Xe.drift&&p&&(b.latch=p),b.loose=Math.abs(b.lead)<.09&&b.kick<-.1?b.loose+n:0,e<12?Tp(!1):b.loose>(Xe.drift?.5:.22)&&Tp(!0)),b.drifting&&Math.abs(b.lead)>.1){let y=n*yt(Math.abs(b.lead)/.26,.5,1.3),m=b.charge;b.charge+=y,b.nitro=Math.min(1,b.nitro+y*Pi.fill*a.fill),m<Pi.longDrift&&b.charge>=Pi.longDrift&&de(990,.09,.05)}if(!r){let y=i[Math.min($.n,b.i+5+Math.round(e*.06))].t,m=De(Math.atan2(y.x,y.z),b.h-(b.drifting?b.lead:0));zl&&Math.sign(m)===p&&Math.abs(m)<1.5&&(h*=yt(1-(Math.abs(m)-.26)/.34,0,1))}let u=o.patch?Math.min(1,Math.sqrt(s.grip/7.5)*a.loose):1;b.hand=d,c_(b,a,{gas:t,brake:Xe.brake,hand:d,steer:h,nitro:l,push:c?5:0,help:zl,drift:b.drifting,top:Pi.top+a.top+(l?a_:0)+(c?6:0)+Rp},{grip:u*(s.slick||1),drag:o.patch&&s.patchName!=="ice"&&!l?.09:0,slope:r?0:(i[Math.min($.n,b.i+2)].pos.y-o.pos.y)/4*Math.sign(o.t.x*Math.sin(b.h)+o.t.z*Math.cos(b.h)),bank:r?0:-(o.bank||0)*20},n);let f=r?0:De(Math.atan2(o.t.x,o.t.z),b.h);zl&&b.drifting&&Math.abs(f)>1.05&&Math.sign(b.yaw)===Math.sign(f)&&(b.yaw*=1-Math.min(1,n*14))}function VM(n,t){b.drifting=!0,b.latch=n,b.kick=t,b.loose=0,b.charge=0}function cb(n){if(He>0){let A=Xe.gas||cs&&_i&&Xe.drift;A&&Dl===null&&(Dl=He),A||(Dl=null);let T=Math.ceil(He);He-=n,Math.ceil(He)<T&&(xn(He>0?String(Math.ceil(He)):"GO",.8),de(He>0?440:880,.25),He<=0&&Dl!==null&&Dl<.7&&(_s(1.1,"PERFECT START"),Vr.learn("start")));return}if(Te+=n,b.hurt-=n,b.boost-=n,b.scrape-=n,b.tap-=n,b.punch=Math.max(0,b.punch-n*2.5),he&&(he.left-=n)<=0){if(he.out||(xn("TIME'S UP",2),de(196,.5,.1),b.boost=0),he.out+=n,he.out>7||he.out>1&&Math.hypot(b.vx,b.vz)<4)return gC()}else he&&he.left<5&&Math.ceil(he.left)!==Math.ceil(he.left+n)&&de(620,.08);if(we?.over&&(we.over-=n)<=0)return $M();let t=!(he?.left<=0)&&!we?.over&&(Xe.gas||cs&&!Xe.brake);$.roam&&$.surface(b);let{S:e,roam:i}=$,s=Math.sin(b.h),r=Math.cos(b.h),o=b.vx*s+b.vz*r,a=Math.hypot(b.vx,b.vz),l=Math.atan2(b.vx,b.vz);lC(n,t,o),b.x+=b.vx*n,b.z+=b.vz*n;let c=Math.hypot(b.vx,b.vz),h=b.air||He>0?0:yt((c-a)/n,-45,45),p=b.air||a<3?0:yt(c*De(l,Math.atan2(b.vx,b.vz))/n,-45,45);if(b.longG+=(h-b.longG)*Math.min(1,n*14),b.latG+=(p-b.latG)*Math.min(1,n*14),i)return aC(n,t);let d=b.i,u=1/0;for(let A=Math.max(0,b.i-8);A<=Math.min($.n,b.i+12);A++){let T=(e[A].pos.x-b.x)**2+(e[A].pos.z-b.z)**2;T<u&&(u=T,d=A)}b.i=d;let f=e[d],y=Math.atan2(f.t.x,f.t.z),m=(b.x-f.pos.x)*f.r.x+(b.z-f.pos.z)*f.r.z,x=(b.x-f.pos.x)*f.t.x+(b.z-f.pos.z)*f.t.z,v=ee-.55;if(b.kerb=!b.air&&Math.abs(m)>ee-1,b.rub=Math.max(0,b.rub-n*.6),Math.abs(m)>v){let A=Math.sign(m),T=m-A*v;b.x-=f.r.x*T,b.z-=f.r.z*T;let L=b.vx*f.r.x+b.vz*f.r.z;if(L*A>0){let B=Math.hypot(b.vx,b.vz),H=Math.abs(L),X=b.vx*f.t.x+b.vz*f.t.z,Z=Math.sign(X)||(Math.cos(De(b.h,y))<0?-1:1);X=Z*Math.max(Math.abs(X)-Math.max(0,H-1.5)*Pi.railHit[0]-H*H*Pi.railHit[1],B*(1-Pi.railMost)),b.rub=Math.min(1,b.rub+n*4+Math.max(0,H-4)*.012),X-=Z*Math.max(0,Math.abs(X)-Pi.railSpeed)*b.rub**1.5*Pi.railDrag*n,b.vx=f.t.x*X,b.vz=f.t.z*X;let rt=y+(Z<0&&B>12?Math.PI:0),J=De(b.h,rt),gt=A*(Math.sin(b.h)*f.r.x+Math.cos(b.h)*f.r.z)>.05;H>7&&gt?(b.h+=J*.7,b.yaw*=.3):(gt||B<8)&&(t||B>8)&&(b.h+=Math.sign(J)*Math.min(Math.abs(J),2.8*n)),H>7&&Ue&&cx(),H>9&&b.scrape<=0&&(de(110,.12),vi=Math.min(.5,H/40)),H>16&&b.drifting&&Tp(!1)}Math.hypot(b.vx,b.vz)>8&&(b.scrape=.12,bn.settings.particles&&Math.random()<n*90&&cn.spark(b.x+f.r.x*A*.9,b.y+.5,b.z+f.r.z*A*.9,b.vx*.5,b.vz*.5)),m=A*v}if(d===0&&x<0){b.x-=f.t.x*x,b.z-=f.t.z*x,b.vx=b.vz=0;let A=De(b.h,y);t&&(b.h+=Math.sign(A)*Math.min(Math.abs(A),2.8*n))}let w=e[yt(d+(x>=0?1:-1),0,$.n)],M=yt(Math.abs(x)/gn,0,1),E=(Math.abs(w.lift-f.lift)>1?f.y:f.y+(w.y-f.y)*M)+Yn({bank:f.bank+(w.bank-f.bank)*M},m);ab(n,E,y),lb(n);for(let A of $.pads)!b.air&&Math.hypot(A.x-b.x,A.z-b.z)<3&&b.boost<.9&&_s(1.1,"BOOST PAD");for(let A of $.hazards){let T=Math.hypot(A.x-b.x,A.z-b.z),L=b.y-A.y<1.6;if(!A.hit&&L&&T<2.3){A.hit=!0,A.fly={x:b.vx*.7,y:9,z:b.vz*.7},yx.push({at:Te,hz:A,fly:{...A.fly}});let B=t_(Ii[ti]);b.vx*=B,b.vz*=B,b.hurt=1,b.boost=0,Tp(!1),vi=.6,Jh.crashes++,xn("CRASH!"),de(70,.35,.14),rx(60),xb()}else if(!A.hit&&!A.passed&&b.i>A.i&&(A.passed=!0,L&&T<4.2&&Math.hypot(b.vx,b.vz)>30&&(_s(.45,"NEAR MISS"),bn.settings.particles)))for(let B=0;B<9;B++)cn.spark((b.x+A.x)/2,b.y+.5+Math.random(),(b.z+A.z)/2,b.vx*.7,b.vz*.7)}Bd(pe,$,n,b.i,Vt?null:b);for(let A of qh())A.i>b.i+2?A.ahead=!0:A.ahead&&b.i>A.i+2&&(A.ahead=!1,Ye("passed"),he&&rp(he,Ug),xn(he?`Passed ${A.name}  +${Ug} s`:`Passed ${A.name}!`,.9),de(600,.12));let _=!1;for(let A of qh()){let T=(A.x-b.x)*s+(A.z-b.z)*r,L=Math.abs((A.x-b.x)*r-(A.z-b.z)*s);T>3&&T<18&&L<2.2&&o>30&&(_=!0)}let g=b.draft;b.draft=_?b.draft+n:Math.max(0,b.draft-n*2),g<=.3&&b.draft>.3&&xn("SLIPSTREAM",.8),b.draft>1.6&&(_s(.9,"SLINGSHOT"),b.draft=0);for(let A of qh()){let T=b.x-A.x,L=b.z-A.z,B=Math.hypot(T,L);if(B<2.5&&B>.01&&Math.abs(b.y-A.car.position.y)<2){let H=(2.5-B)*.5;b.x+=T/B*H,b.z+=L/B*H,vi=Math.max(vi,.12)}}if(we&&!we.over&&xC(n))return;if(Ue&&(V_(Ue,b,n),Ue.gap>ug&&cx()),Bs){if(d>=$.cps[fi]&&(kr=$.cps[fi++]),Bs.update(n,{speed:Math.hypot(b.vx,b.vz),steer:b.steer,drifting:b.drifting,braking:Xe.brake&&Math.hypot(b.vx,b.vz)>6},b,{touch:_i,auto:cs,pad:wp}),Lt!=="race")return}else if(fi<$.cps.length&&d>=$.cps[fi]){if(Ue){kr=$.cps[fi++],ar.push(Te),de(780);return}if(we){kr=$.cps[fi++],ar.push(Te),de(780),!we.over&&we.told!==Te&&xn(MM(fi-1)?"You are through!":"LAST CAR OUT NEXT",1.6);return}if(he){kr=$.cps[fi++],ar.push(Te);let B=Bg(he,$,pe[0],fi);rp(he,B),xn(`Checkpoint  +${B.toFixed(0)} s`),de(780);return}kr=$.cps[fi];let A=os?.splits?.[fi];ar.push(Te),fi++,xn(`Checkpoint ${fi} \xB7 ${_o(Yh())}`);let T=Te-(A||pe[0].times[kr]),L=T<0;if(P("#split").textContent=`${L?"\u2212":"+"}${Math.abs(T).toFixed(2)}`,!A){let B=document.createElement("span");B.textContent=" to gold",P("#split").append(B)}P("#split").className=L?"gain":"loss",ax=3,de(L?780:560)}b.wrong=Math.abs(De(b.h,y))>2&&Math.hypot(b.vx,b.vz)>3?b.wrong+n:0,b.wrong>1&&xn(_i?"WRONG WAY":`WRONG WAY  (${Zn("reset")[0]} to reset)`,.3);let S=Math.floor(Te*20);for(;Wr.length<=S;)Wr.push([+b.x.toFixed(2),+b.y.toFixed(2),+b.z.toFixed(2),+Ex().toFixed(3)]),Op.push(T_(b,jn,pe));d>=$.finish&&(Bs?sC():we?$M():Ue?vC():cC())}var nu=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:n.biome.night?", night \u{1F319}":""),Ma="",Ap="";function cC(){if(se)return _b(Te);if(he)return mC();Lt="done",iu=1.5;let n=!os||Te<os.time,t=1+(Vt?ma().filter(f=>f.time&&f.timeOn===$.id&&f.time<Te).length:pe.filter(f=>f.i>=$.finish).length);n&&xt.set(ga($.id),{time:Te,splits:ar,path:Wr});let e=pe.find(f=>Te<=f.finishTime)?.medal,i=yt(Te/pe[2].finishTime,.6,1.6),s=xt.get("pace");xt.set("pace",+(s?Ie(s,i,.4):i).toFixed(3)),e_(e,$.id),Ye("races"),Ye("in-"+$.biomeName),t===1&&Ye("wins"),e&&Ye("medals"),e==="Gold"&&Ye("golds"),Jh.crashes||Ye("clean"),$.biome.storm&&Ye("storm"),$.mirror&&Ye("mirror"),$.id===yi()&&(Ye("daily"),xt.get("streak")?.day!==yi()&&Ye("days"));let r=[...pe].reverse().find(f=>f.finishTime<Te);Li=1.6,P("#resTitle").textContent=e&&!Le?`${e} medal, ${_o(t)} place`:`${_o(t)} place`,P("#resTime").textContent=Jn(Te);let o=os&&Math.abs(Te-os.time)<.005;P("#resNote").textContent=o?`Exactly your best (${Jn(os.time)})`:n?os?`New best, ${(os.time-Te).toFixed(2)} s faster`:"First finish on this track":`+${(Te-os.time).toFixed(2)} s off your best (${Jn(os.time)})`,P("#resGoal").textContent=r?`Only ${(Te-r.finishTime).toFixed(2)} s off the ${r.medal.toLowerCase()} time`:"You beat the gold time",P("#resMedals").replaceChildren(...pe.map(f=>wx(f,Te<=f.finishTime,`${f.medal}
${Jn(f.finishTime)}`)));let a=K_(ar,Te,pe,[...$.cps,$.finish]);P("#resPace").textContent=a.map(f=>oa[f]).join(" "),P("#resPace").ariaLabel="Pace, part by part: "+a.map(f=>f.toLowerCase()||"slower than bronze").join(", "),P("#resWhere").textContent=`${Se[$.biomeName].emoji} ${$.name}${nu($)}`,Le&&x_(Le,[{name:sa,at:Te},...pe.map(f=>({name:f.name,at:Te+(f.finishTime-f.clock)/f.form}))].sort((f,y)=>f.at-y.at).map(f=>f.name)),fC(),ub();let l=J_(ar,Te,os);P("#resSplits").replaceChildren(...l.map((f,y)=>{let m=document.createElement("li"),x=Math.abs(f)<.005;return m.className=x?"":f<0?"gain":"loss",m.textContent=`Part ${y+1}
${x?"even":(f<0?"\u2212":"+")+Math.abs(f).toFixed(2)}`,m})),P("#resSplits").hidden=!l.length;let c=$.id.startsWith("made-")&&!Le;P("#rebuild").hidden=!c,c&&Ye("built");let h=$.id===yi()?Z_():0;P("#resStreak").textContent=h>1?`${h} days in a row on the daily track`:"";let p=hs?.id===$.id?Te-hs.time:null;P("#resChallenge").textContent=p===null?"":p<0?`You beat their time by ${(-p).toFixed(2)} s. Send it back!`:`${p.toFixed(2)} s behind the time you were sent`;let d=Sl($.id,Te);Ma=j_({game:ki.gameName,id:$.id,name:$.name,emoji:$.biome.emoji,time:Te,medal:e,place:_o(t),pace:a,...Jh,days:h,link:d});let u=(f,y)=>Object.keys(f).indexOf(y).toString(36);Ap=$.id&&Sl($.id,Te,`${u(Ii,ti)}${u(Qn,cr)}${J0(Wr,Te,$)}`),P("#shareGhost").textContent="Send my ghost",P("#shareGhost").hidden=!Ap,P("#share").textContent="Share result",Vt&&Vt.done($.id,+Te.toFixed(2)),fx(),Je("results"),[523,659,784].forEach((f,y)=>setTimeout(()=>de(f,.2),y*130))}var jg=0,pp=0,WM=0;function hb(n){if(Lt!=="race"||He>0)return;let t=Math.hypot(b.vx,b.vz),e=t*n/1e3;if(Ye("km",e),Ye("secs",n),$.roam&&Ye("roamKm",e),rr("top",t*3.6),b.drifting&&!b.air?(jg+=n,Ye("drift",n),rr("longDrift",jg)):b.drifting||(jg=0),b.air?(pp+=n,pp>.25&&Ye("air",n),rr("longAir",pp)):pp=0,(WM-=n)<0){WM=1;for(let i of yg())Ms(`\u2B50 Goal done: ${i.text}`,!0)}}var lx=0,Ms=(n,t=!1)=>{P("#toast").textContent=n,lx=4,t&&de(1040,.18,.05)};function ub(n="#resNews"){let t=[...yg().map(e=>`\u2B50 Goal done: ${e.text}`),...vg().map(e=>`${e.icon} New badge: ${e.name}`)];P(n).replaceChildren(...t.map(e=>{let i=document.createElement("li");return i.textContent=e,i})),P(n).hidden=!t.length,Nr()}var dn="",Op=[],yx=[],vo=null,iu=0,nn=A_(Ne);Wn&&(nn.shot="Chase");var fb=0;function db(n,t={path:Wr,tape:Op,hits:yx,time:Te}){if(n!=="photo"&&!vo){if(t.path.length<40)return;fb=t.time,vo={car:{...b},clocks:pe.map(e=>e.clock),aside:pe.map(e=>e.dodge)},nn.load({track:$,...t}),cn.clear(),eu(),Li=0}dn=n}function $l(){vo&&(Object.assign(b,vo.car),pe.forEach((n,t)=>{n.clock=vo.clocks[t],n.dodge=vo.aside[t],$.roam||mh(n,$)}),cn.clear()),dn="",vo=null,nn.paused=!1}function hC(n){nn.play(n)&&(cn.clear(),eu());let t=nn.pose(b,jn);pe.forEach((e,i)=>{e.clock=t?t[i]:nn.time,e.dodge=t?t[i+pe.length]:0,mh(e,$)});for(let{hz:e,fly:i}of nn.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});dn==="watch"&&document.activeElement!==P("#filmAt")&&(P("#filmAt").value=nn.time),P("#filmTime").textContent=Jn(nn.time)}function vx(n,t){db(n,t),dn===n&&(P("#film").dataset.how=n,P("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",P("#filmAt").max=nn.length,P("#filmNote").textContent="Drag the picture to look around",su(),Je("film"))}function _x(){if(dn==="photo")return dn="",Je("pause");if(Lt==="menu")return So(),Fb(),Je("records");Wn||Vt||se?$l():dn="back",Je("results")}function su(){P("#filmPlay").textContent=nn.paused?"Play":"Pause",P("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[nn.speed]}`,P("#filmShot").textContent=`Camera: ${nn.shot}`}var uC=()=>{dn==="watch"&&nn.shot!=="Free"&&(nn.shot="Free",nn.free.yaw=Math.atan2(Ne.position.x-b.x,Ne.position.z-b.z),su())},yp=(n,t,e=1)=>{uC();let i=nn.free;i.yaw+=n,i.up=yt(i.up+t,.02,1.45),i.far=yt(i.far*e,3.6,40)};function fC(){P("#resCup").hidden=!Le,P("#again").textContent=Le?gl(Le)?"To the podium":"Next race":"Race again",Le&&(P("#resCupName").textContent=`${ia(Le).name}, ${gl(Le)?"final points":`after race ${Le.race} of ${ia(Le).tracks.length}`}`,P("#resCupList").replaceChildren(...lg(Le).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===sa&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function pb(n){let t=Vd();if(Vt){P("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Le=t?.k===n?t:ag(n,P("#cupLevel").value),vn(Gd(Le))}function dC(){let n=lg(Le),t=1+n.findIndex(l=>l.name===sa),{name:e,prize:i}=ia(Le),s=ra()[e]===1,r=Le.k===Os;$l();let o=y_(Le,t);o&&Ye("stars",xh),xt.set("cupLevel",Le.level),gx(!1),Lt="podium";let a=Qh.show($,n.map(l=>l.name===sa?{me:!0}:{car:pe.find(c=>c.name===l.name).car}));Object.assign(b,{x:a.x,y:a.y,z:a.z,h:a.h,i:$.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Bl=0;for(let l in jn)jn[l]=0;cn.clear(),Li=t<4?6:0,P("#podTitle").textContent=`${zd[t]||"\u{1F3C1}"} ${_o(t)} in the ${e}`,P("#podText").textContent=r?o?`You won this week's cup and earned ${xh} stars for wheel colours. New tracks come on Monday.`:t===1?`You won it again, on ${Le.level}.`:`Win it to earn ${xh} stars. ${n[0].name} took it this time. The tracks stay until Monday.`:t===1?s?`You won it again, on ${Le.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,P("#podList").replaceChildren(...n.map(l=>{let c=document.createElement("li"),h=document.createElement("b");return l.name===sa&&(c.className="you"),h.textContent=l.points,c.append(l.name+" ",h),c})),P("#podAgain").onclick=(l=>()=>pb(l))(Le.k),Le=null,Rb(),Je("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((l,c)=>setTimeout(()=>de(l,.3),c*170))}function mb(){P("#cupList").replaceChildren(...__(pb)),P("#cupLevel").value=yh[xt.get("cupLevel")]?xt.get("cupLevel"):"Normal",P("#cupNote").textContent=Vd()?"You can carry on with the cup you started. Starting another one replaces it.":""}function Up(){Vt&&ru(),he=wM(),vn(he.id)}function pC(){pe.forEach((n,t)=>{n.form=TM,n.clock=n.times[Math.min($.finish,$.start+EM[t])],mh(n,$),n.ahead=!0}),rp(he,Bg(he,$,pe[0],0))}function mC(){let n=Math.hypot(b.vx,b.vz),{nitro:t}=b;he.metres=op(he,$,$.finish)*1e3,kg(he),vn(he.id),bo($.start),Object.assign(b,{vx:Math.sin(b.h)*n,vz:Math.cos(b.h)*n,nitro:t}),Ye("races"),de(660,.12),setTimeout(()=>de(880,.2),120)}function gC(){let n=op(he,$,b.i),t=Ee("marathonKm"),e=n>t;rr("marathonKm",n),rr("marathonStage",he.stage),e&&(Li=1.6),Bp("Time's up",ss(n,2),`You reached stage ${he.stage}, ${$.name}.`,e?t?`New best, ${ss(n-t,2)} further`:"Your first marathon. Now try to beat it.":`Your best is ${ss(t,2)}, on stage ${Ee("marathonStage")}.`),Ma=`${ki.gameName} marathon: ${ss(n,2)}, stage ${he.stage}
How far can you get?
${Sl("",0).split("#")[0]}`,[523,440,392].forEach((i,s)=>setTimeout(()=>de(i,.25),s*150))}function kp(){Vt&&ru(),we=vM(pe,xt.get("pace")),vn(we.id)}function xC(n){if(b.i>=$.finish)return yC(),!0;let t=bM(we,$,b.i,pe),e=(sp($,b.i)-b.i)*gn;return Yh()===Dh(we)&&e<320&&(Cp-=n)<=0&&(Cp=yt(e/260,.3,1),de(150,.08,.06)),t?(we.told=Te,t==="you"?(we.over=2,b.boost=0,xn("KNOCKED OUT",2),de(196,.5,.1),!1):(xn(`${t.name} is out!`,1.6),de(660,.12),setTimeout(()=>de(880,.2),120),!1)):!1}function Bp(n,t,e,i){Lt="done",iu=1e9,Ep.hide(),P("#overTitle").textContent=n,P("#overKm").textContent=t,P("#overStage").textContent=e,P("#overBest").textContent=i,P("#overAgain").textContent=we?.won?"Next round":"Go again",P("#overShare").hidden=!!we?.won,P("#overShare").textContent="Share result",P("#overMedals").replaceChildren(),P("#overTracks").hidden=!Ue,ub("#overNews"),Je("over")}function yC(){let n=Ee("knockRounds");we.won=!0,Ye("races"),Ye("wins"),Ye("knockWins"),rr("knockRounds",we.round),Li=1.6,Bp(`Round ${we.round} won`,Jn(Te),`The last car running on ${$.name}. The next round is a little faster.`,we.round>n?n?"That is your best knockout so far.":"":`Your best is ${n} ${n===1?"round":"rounds"}.`),[523,659,784].forEach((t,e)=>setTimeout(()=>de(t,.2),e*130))}function $M(){let n=we.round-1,t=Ee("knockRounds"),e=i=>`${i} ${i===1?"round":"rounds"}`;Ye("races"),Ma=`${ki.gameName} knockout: ${e(n)} won
How long can you stay in?
${Sl("",0).split("#")[0]}`,Bp("Knocked out",`${e(n)} won`,`You went out ${_o(Dh(we))} in round ${we.round}, on ${$.name}.`,t>n?`Your best is ${e(t)}.`:t?"That equals your best.":"Win a round and the next one is a little faster."),[523,440,392].forEach((i,s)=>setTimeout(()=>de(i,.25),s*150))}function gb(n){Ue=fg(n),vn(n)}function cx(){let n=W_(Ue);n&&(xn(`+${n.toLocaleString("en")}`,.9),de(880,.1))}function xb(){if(!Ue||Lt!=="race")return;let n=$_(Ue);n&&(xn(`CHAIN LOST  \u2212${n.toLocaleString("en")}`,1.2),de(150,.25))}function vC(){cx();let n=bl()[Ue.id]||0,{score:t}=Ue,e=Mh(t),i=[...Ml].reverse().find(([,r])=>r>t),s=r=>r.toLocaleString("en");X_(Ue),rr("driftScore",t),rr("driftChain",Ue.top),Ye("races"),Lt="done",iu=1e9,e&&t>n&&(Li=1.6),Bp(e?`${e} drift medal`:"Drift run",s(t),`points on ${$.name}${nu($)}. ${Ue.top?`Your best chain was ${s(Ue.top)}.`:"Drift through the bends to score."}`,[t>n?n?`New best, ${s(t-n)} more.`:"":`Your best here is ${s(n)}.`,i&&`${s(i[1]-t)} more for ${i[0].toLowerCase()}.`].filter(Boolean).join(" ")),P("#overMedals").replaceChildren(...Ml.map(([r,o])=>wx({medal:r},t>=o,`${r}
${s(o)}`))),Ma=`${ki.gameName} drift run: ${s(t)} points on ${$.name}${e?`, ${e.toLowerCase()} medal`:""}
Can you slide further?
${Sl("",0).split("#")[0]}`,(e?[523,659,784]:[523,440]).forEach((r,o)=>setTimeout(()=>de(r,.2),o*130))}function yb(n,t){Mx(),So(),se=AM(n,t),gg(!0);for(let e of se.seats){let i=sr(Qn[e],!0,ti);i.visible=!1,En.add(i),Hr.set(e,i)}P("#restart").textContent="Skip this turn",bx("Get ready")}function Mx(){if(se){se=null,gg(!1);for(let n of Hr.values())En.remove(n);Hr.clear(),P("#restart").textContent="Restart",P("#podDone").hidden=!1,Gr()}}function bx(n){let t=Il(se);if(Gr(Qn[t],"Plain"),$.id!==Nh(se)){Np(Nh(se)),bo($.start-3),Te=0,cn.clear(),Lt="menu";for(let e of pe)e.car.visible=!1}P("#turnTitle").textContent=`${t}, it's your turn`,P("#turnNews").textContent=n,P("#turnTrack").textContent=`${$.biome.emoji||Se[$.biomeName].emoji} ${$.name}, track ${se.race+1} of ${se.tracks.length}`,vb(),P("#turnGo").textContent=`Start ${t}'s turn`,Je("turns")}function vb(){let n=(e,i,s="")=>{let r=document.createElement("li"),o=document.createElement("b");return o.textContent=i,r.append(e+s+" ",o),r};P("#turnTimes").replaceChildren(...Cl(se).map(e=>n(e.seat,e.time===null?"skipped":Jn(e.time),e.got===void 0?"":` (+${e.got})`))),P("#turnTimes").hidden=!se.runs.length;let t=se.tracks.length>1&&(se.race>0||se.turn>=se.order.length);P("#turnPoints").hidden=P("#turnPointsName").hidden=!t,P("#turnPoints").replaceChildren(...ap(se).map(e=>n(e.seat,e.points)))}function _b(n){let t=Il(se),e=Fh(se),i=RM(se,n===null?{time:n}:{time:n,splits:ar,path:Wr});Lt="done",iu=1e9;let s=Fh(se);n!==null&&(Li=1.6,[523,659,784].forEach((o,a)=>setTimeout(()=>de(o,.2),a*130)));let r=n===null?`${t} skipped a turn.`:e?s.seat===t?`${t} takes the lead by ${(e.time-n).toFixed(2)} s.`:`${t} finished ${(n-e.time).toFixed(2)} s behind ${e.seat}.`:`${t} finished in ${Jn(n)}.`;if(!i)return bx(r);P("#turnTitle").textContent=s?`${s.seat} wins ${$.name}`:"Nobody finished",P("#turnNews").textContent=r,P("#turnTrack").textContent=`Track ${se.race+1} of ${se.tracks.length} is done.`,vb(),P("#turnGo").textContent=zg(se)?"To the podium":"Next track",Je("turns")}function Sx(){if(Lt==="podium")return;if(se.turn<se.order.length)return vn(Nh(se));if(!zg(se))return CM(se),bx("The player in front drives first.");let n=ap(se),t=n[0];Gr(Qn[t.seat],"Plain");for(let[i,s]of Hr){En.remove(s);let r=sr(Qn[i],!1,ti);En.add(r),pa&&zp(r,pa),r.visible=!1,Hr.set(i,r)}$l(),Lt="podium";let e=Qh.show($,n.map((i,s)=>s?{car:Hr.get(i.seat)}:{me:!0}));Object.assign(b,{x:e.x,y:e.y,z:e.z,h:e.h,i:$.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Bl=0;for(let i in jn)jn[i]=0;cn.clear(),Li=6,P("#podTitle").textContent=t.points?`${t.seat} wins!`:"No winner this time",P("#podText").textContent="",P("#podList").replaceChildren(...n.map(i=>{let s=document.createElement("li"),r=document.createElement("b");return r.textContent=i.points,s.append(i.seat+" ",r),s})),P("#podDone").hidden=!0,P("#podAgain").onclick=((i,s)=>()=>yb(i,s))(se.seats.length,se.tracks.length),Je("podium"),[523,659,784,1047].forEach((i,s)=>setTimeout(()=>de(i,.3),s*170))}function wx(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var Ex=(n=b)=>n.h+(n.drifting?n.steer*.2:0);function zp(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=bn.settings.detail?1:0}function _C(n,t){let e=new Set;for(let a of dn&&dn!=="photo"?[]:ma()){let l=zr.get(a.id),c=a.paint+a.pattern+a.second+a.rims;l&&l.userData.kind!==a.car&&(En.remove(l),l=null),l||(l=sr(Qn[a.paint],!1,a.car),l.userData.kind=a.car,En.add(l),zr.set(a.id,l),Cd(l,!!$.night),pa&&zp(l,pa),l.position.set(a.p[0],a.p[1],a.p[2])),l.userData.look!==c&&(l.userData.look=c,dh(l,Qn[a.paint],a.pattern,Qn[a.second]),(a.rims!=="Chrome"||l.userData.rimSkin)&&Q0(l,ea[a.rims][0]));let[h,p,d,u,f,y]=a.p,m=Math.min(.4,(t-a.seen)/1e3),x=h+f*m,v=d+y*m,w=Math.hypot(x-l.position.x,v-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Ie(l.position.x,x,w),Ie(l.position.y,p,w),Ie(l.position.z,v,w)),l.rotation.y+=De(l.rotation.y,u)*w;for(let M of l.userData.wheels)M.spin.rotation.x+=Math.hypot(f,y)*n/.52;e.add(a.id)}let i=Lt==="race"||Lt==="paused"||Lt==="done",s=Wi?.car.visible?[{id:"ghost",name:"Their ghost",colour:Wh[Wi.colour],x:Wi.car.position.x,y:Wi.car.position.y,z:Wi.car.position.z,h:Wi.car.rotation.y}]:[];if(Ln)for(let a of Ln.all)s.push({id:a.id,hot:We.it===a.id,name:(We.it===a.id?"IT: ":"")+a.name,colour:"#"+a.rival.paint.toString(16).padStart(6,"0"),x:a.x,y:a.y,z:a.z,h:a.h});if(se)for(let[a,l]of Hr)l.visible&&s.push({id:a,name:a,colour:Wh[a],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y});let r=$.roam&&Lt==="race"&&($.events.target||$.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];nC.update(i&&(!dn||dn==="photo")?ma().map(a=>{let l=zr.get(a.id);return{id:a.id,hot:We.it===a.id,name:(We.it===a.id?"IT: ":"")+xa(a),colour:Wh[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],b,n);for(let[a,l]of zr)l.visible=e.has(a)&&Lt!=="menu",(Vt&&!Vt.peers.has(a)||!Vt)&&(En.remove(l),zr.delete(a))}function xa(n){let t=i=>`${i.paint} ${i.car}`,e=Vt?[{id:Vt.id,paint:cr,car:ti},...Vt.peers.values()].filter(i=>t(i)===t(n)).map(i=>i.id).sort():[];return t(n)+(e.length>1?` ${e.indexOf(n.id)+1}`:"")}function Mb(){let n=document.createElement("li");n.textContent=`You: ${xa({id:Vt?.id,paint:cr,car:ti})}`;let t=Vt&&[...Vt.peers.values()].find(e=>e.k);P("#mpFollow").hidden=!t,P("#mpWins").textContent=Tx(),t&&(P("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),P("#mpList").replaceChildren(n,...Vt?[...Vt.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${xa(e)}`,i}):[])}var Mo={},hx=0,ux=0,Tx=()=>Vt&&Object.keys(Mo).length?`Wins so far: you: ${Mo.me||0}${[...Vt.peers.values()].map(n=>`, ${xa(n)}: ${Mo[n.id]||0}`).join("")}`:"";function fx(){let n=Vt&&!$.roam?[...Vt.peers.values()].filter(e=>e.time&&e.timeOn===$.id):[];if(P("#resFriends").hidden=!n.length,!(Vt&&!$.roam&&Lt==="done"?ma().some(e=>!(e.time&&e.timeOn===$.id)):!0)&&n.length&&hx!==ux&&!n.some(e=>e.counted)){hx=ux;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+Te.toFixed(2)?e.id:"me";Mo[i]=(Mo[i]||0)+1}P("#resWins").textContent=Tx();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!Vt;P("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${xa(e)}: ${Jn(e.time)}`,i}))}var MC=(n=vo?.car||b)=>({k:Lt==="menu"||!n?"":$.id,p:n?[n.x,n.y,n.z,Ex(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function or(n){let t=!!(ki.multiplayer.url&&ki.multiplayer.key),e=xt.get("mpAge");P("#mpWho").hidden=!t,P("#mpAge").hidden=!t||e!==null,P("#mpOut").hidden=!t||!!Vt||e!==!0,P("#mpIn").hidden=!Vt,P("#mpHere").hidden=!!Vt,P("#mpRoom").textContent=Vt?Vt.code:"",n!==void 0?P("#mpNote").textContent=n:t?e===!1&&(P("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):P("#mpNote").textContent="Playing with friends isn't switched on yet.",Mb()}var XM=null,dx=0,Fl=null,bC=()=>XM||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{XM=null,e.remove(),t()},document.head.append(e)});async function bb(n){if(xt.get("mpAge")!==!0)return;ru(),or("Joining\u2026");let t=++dx,e;try{e=await bC()}catch{return or("Can't load the friends part of the game. Check your connection and try again.")}t!==dx||Vt||(Vt=e.joinRoom(ki.multiplayer,n,{paint:cr,car:ti,pattern:kl,second:$h,rims:da},{paint:Object.keys(Qn),car:Object.keys(Ii),pattern:Object.keys(yo),second:Object.keys(Qn),rims:Object.keys(ea)},MC,{players(){Mb()},go(i){Lt==="race"&&$.id===i&&!$.roam||vn(i)},done(){Lt==="done"&&fx()},tag(i,s){We.hear(s,i.id,$.roam&&Lt!=="menu"?$.id:"")},tagged(i,s){We.heard(s,i.id)},news(i,s){Ms(`${xa(i)} ${s==="in"?"joined":s==="out"?"left":`says: ${Y0[s]}`}`),de(s==="out"?330:740,.1,.05),Lt==="done"&&fx()},status(i){i==="full"?(Vt=null,or(`That room is full (${4} players).`)):or(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&Fl?Ms("Connection to your friends lost. Trying again\u2026"):i==="in"&&Fl===!1&&Ms("Back with your friends"),i==="in"?Fl=!0:Fl&&(Fl=!1)}}),or("Joining\u2026"))}function ru(){Ax(),dx++,Fl=null,Mo={},hx=0;let n=Vt;Vt=null,n?.leave(),or("")}var Rp=0,Cp=0,Ln=null,We=Bv(n=>Vt?.tell(n),wC),Ax=()=>{We.stop(),Rp=0,Ln?.stop(),Ln=null},as=()=>Vt?Vt.id:"me",Ol=n=>n===as()?"You":Ln?Ln.all.find(t=>t.id===n)?.name:Vt?.peers.has(n)?xa(Vt.peers.get(n)):"Someone who left",Sb=()=>Vt?[Vt.id,...Vt.peers.keys()]:["me",...pe.map((n,t)=>"bot"+t)],wb=n=>[...$.roam&&Lt!=="menu"?[{id:as(),x:b.x,y:b.y,z:b.z,vx:b.vx,vz:b.vz}]:[],...Ln?Ln.all.map(t=>({id:t.id,x:t.x,y:t.y,z:t.z,vx:Math.sin(t.h)*t.v,vz:Math.cos(t.h)*t.v})):[],...ma().filter(t=>n-t.seen<2e3).map(t=>{let e=Math.min(.4,(n-t.seen)/1e3);return{id:t.id,x:t.p[0]+t.p[4]*e,y:t.p[1],z:t.p[2]+t.p[5]*e,vx:t.p[4],vz:t.p[5]}})],SC=()=>{let n=Math.ceil(We.left),t=`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`;return We.it===as()?`You're it! Touch another car  ${t}`:`${Ol(We.it)} is it. Keep away!  ${t}`};function Eb(n){let t="Nobody else is in your room yet. Tag needs at least one friend, or leave the room to play the rivals.";if(Vt&&!Vt.peers.size){P("#mpNote").textContent=P("#mapNote").textContent=t,Lt!=="menu"&&Ms(t);return}jd(),We.begin(typeof n=="string"?n:$.roam&&Lt!=="menu"?$.id:"roam",Sb())}function wC(n,t){if(n==="go"){vn(t.k);let e=s=>Sb().sort().indexOf(s)*Math.PI/2,i=e(as());if(xx(Math.sin(i)*14,Math.cos(i)*14,i),!Vt){Ln=zv(pe,$);for(let s of Ln.all)Ln.line(s,e(s.id))}He=t.it===as()?ai.head:0,xn(He?"YOU'RE IT!":"DRIVE AWAY!",2),Ms(He?"Count to five, then touch another car":`${Ol(t.it)} is it`),rx([60,40,60])}else if(n==="it"){let e=t.id===as();t.joined?Ms(`A game of tag is on. ${e?"You are":`${Ol(t.id)} is`} it`):t.by===as()?(xn("GOT THEM!",1.4),_s(.8),Ye("tagged"),[784,1047].forEach((i,s)=>setTimeout(()=>de(i,.15),s*90))):e?(xn("YOU'RE IT!",2),vi=Math.max(vi,.35),de(180,.4,.1),rx([80,40,80])):(Ms(`${Ol(t.id)} is it now`),de(520,.1,.05))}else if(n==="time")xn("TIME'S UP",2),de(196,.5,.1);else if(n==="off")Ms("Nobody else is here, so the game of tag is over");else if(n==="end"){let e=r=>r===as()?"me":r;if(Vt)for(let r of t)r.won&&(Mo[e(r.id)]=(Mo[e(r.id)]||0)+1);let i=t.find(r=>r.id===as())?.won,s=t.filter(r=>r.won).map(r=>Ol(r.id));if(i&&Ye("tagWins"),Lt==="menu"||!$.roam)return;Lt==="race"&&ou(),P("#tagTitle").textContent=i&&s.length===1?"You win!":s.length?`${s.join(" and ")} ${s.length>1?"win":"wins"}`:"Time's up",P("#tagRows").replaceChildren(...t.map(r=>{let o=document.createElement("li"),a=document.createElement("span"),l=document.createElement("b");return a.textContent=(r.won?"\u{1F3C6} ":"")+Ol(r.id),l.textContent=r.late?"joined late":`${r.secs.toFixed(1)} s`,o.append(a,l),o})),P("#tagWins").textContent=Tx(),$l(),Je("tagDone"),i&&(Li=1.5,[523,659,784,1047].forEach((r,o)=>setTimeout(()=>de(r,.25),o*130))),Ln?.stop(),Ln=null}}function Tb(n,t){if(Rp=0,!We.map||Ln&&Lt!=="race")return;let e=Ln?Math.min(.1,n):n,i=wb(t);if(We.step(e,as(),i,!!Ln),Ln)for(let o of i)o.secs=We.timeOf(o.id);if(Ln?.step(e,i,We.it,We.ready,o=>We.chase(o,i)),!We.on)return;if(We.it===as()){Rp=We.ready?We.chase(as(),i):0,Lt==="race"&&He<=0&&(b.nitro=Math.min(1,b.nitro+e*.05));return}let s=i.find(o=>o.id===We.it),r=s?Math.hypot(s.x-b.x,s.z-b.z):999;r<70&&Lt==="race"&&(Cp-=e)<=0&&(Cp=yt(r/60,.3,1),de(150,.08,.06))}for(let n of["#mpTag","#tagGo","#tagAgain"])P(n).onclick=Eb;P("#tagRoam").onclick=()=>Vl();function Qg(n,t){let e=Math.max(0,Te-Lp)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(Lt==="race"||Lt==="paused")&&He<=0&&!!r,n.visible&&(n.position.set(Ie(s[0],r[0],o),Ie(s[1],r[1],o),Ie(s[2],r[2],o)),n.rotation.y=s[3]+De(s[3],r[3])*o)}function EC(n,t,e,i){if($.roam)return Math.atan(($.heightAt(n+e*1.4,t+i*1.4)-$.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=$.S[Math.max(0,b.i-1)],r=$.S[Math.min($.n,b.i+1)];return s.lift>r.lift+1?Xh:Math.atan((r.y-s.y)/(2*gn))*(s.t.x*e+s.t.z*i)}function TC(n,t){if(!$.roam)for(let e of qh()){let i=Math.abs(e.i-b.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&Lt==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Wn?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!bn.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of sb)Math.random()<n*26&&cn.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,$.S[e.i].patch?$.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function Kh(n,t){let e=Math.hypot(b.vx,b.vz),i=Lt==="race"||!!dn,s=b.boost>0&&i,r=Math.sin(b.h),o=Math.cos(b.h),a=di.userData;di.position.set(b.x,b.y,b.z),di.rotation.y=Ex();let l=Wn?.5:1;a.body.rotation.z=yt(jn.roll,-.15,.15)*l,a.body.rotation.x=yt(jn.pitch+(b.air?-.06:0),-.12,.12)*l,a.body.position.y=yt(jn.y,-.22,.1)*l;for(let R of $.hazards)R.fly&&R.hit&&Lt!=="paused"&&(R.mesh.position.x+=R.fly.x*n,R.mesh.position.y+=R.fly.y*n,R.mesh.position.z+=R.fly.z*n,R.fly.y-=24*n,R.mesh.rotation.x+=9*n,R.mesh.position.y<-60&&(R.fly=null));let c=Xe.brake&&Lt==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,Bl=Ie(Bl,b.air?0:Math.atan($.S[b.i].bank),Math.min(1,n*10)),di.rotation.z=Bl,Xh=Ie(Xh,b.air?Math.atan(b.vy/Math.max(20,e))*.6:EC(b.x,b.z,r,o),Math.min(1,n*14)),di.rotation.x=-Xh;for(let R of a.flames)R.visible=s,s&&R.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Wn?1:.75+Math.random()*.6);let{particles:h,shake:p}=bn.settings,d=!!qg(),u=!$.roam&&!!$.S[b.i].tunnel;dn&&dn!=="photo"&&(b.wheel=yt(b.steer*.15-(b.drifting?b.lead*.9:0),-.6,.6));for(let R of a.wheels)R.spin.rotation.x+=e*n/.52*(R.front?1:i&&b.hand?0:1+(b.spin||0)*1.5),R.front&&(R.hub.rotation.y=yt(b.wheel||0,-.6,.6));if(i&&!b.air&&He<=0){let R=!b.drifting&&b.wide>.4&&e>14,j=!b.drifting&&b.spin>.3,q=!b.drifting&&Xe.brake&&e>14&&b.longG<-Hi*.7;if(sb.forEach((Q,vt)=>{let ut=b.x-r*1.32+o*Q,pt=b.z-o*1.32-r*Q,Mt=b.y+Math.sin(Bl)*Q;(b.drifting||j||q)&&cn.mark(vt,ut,Mt,pt),h&&(b.drifting?(Math.random()<n*40&&cn.puff(ut,Mt+.35,pt,b.charge>2.4?16743092:b.charge>1.7?16755797:b.charge>=Pi.longDrift?8837375:16053752,-b.vx*.1,1.4,-b.vz*.1,.7,2.5,.7,.42),b.charge>=Pi.longDrift&&Math.random()<n*14&&cn.spark(ut,Mt+.1,pt,b.vx*.55,b.vz*.55)):d&&e>16&&!$.S[b.i].tunnel?Math.random()<n*e*.5&&cn.puff(ut,Mt+.25,pt,$.roam?$.weather.dust:$.biome.dust,b.vx*.35,1.6,b.vz*.35,.5,3,.4,.3):$.S[b.i].patch&&e>10?Math.random()<n*25&&cn.puff(ut,Mt+.3,pt,$.biome.dust,-b.vx*.08,1,-b.vz*.08):(R||j||q)&&Math.random()<n*(j?50:26)&&cn.puff(ut,Mt+.25,pt,14672874,b.vx*(j?.2:.6),.7,b.vz*(j?.2:.6),.4,2.6,j?.4:.26,.34))}),h&&!s&&(Xe.gas||cs)&&!Xe.brake)for(let Q of[-.55,.55])Math.random()<n*10&&cn.puff(b.x-r*2.45+o*Q,b.y+.47,b.z-o*2.45-r*Q,11449792,b.vx*.86,.4,b.vz*.86,.24,1.2,.2,.3)}if((!b.drifting||b.air||!i)&&cn.lift(),cn.streak(n,e,Wn||Lt!=="race"?0:Math.max(yt((e-38)/30,0,1)*.55,b.draft>.1?.8:0)),Li>0&&!Wn&&h){Li-=n;for(let R=0;R<3;R++)cn.puff(b.x+r*12+(Math.random()-.5)*14,b.y+6+Math.random()*3,b.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}cn.update(n),cn.drift(n,Ne.position,!u&&!Wn&&(h||!!qg()),!h);let f=Lt==="race"||dn==="watch"&&!nn.paused;if(uM(f||Lt==="menu"?qg():"",u),d&&!$.roam&&h&&i&&He<=0){for(let R of qh())if(Math.abs(R.i-b.i)<45&&Math.random()<n*14){let j=$.S[R.i].t;cn.puff(R.x-j.x*1.6,R.car.position.y+.4,R.z-j.z*1.6,$.biome.dust,j.x*14,1.8,j.z*14,.55,3.4,.5,.3)}}if(Lt!=="paused"&&TC(n,i&&He<=0),Qg(eb,se?null:os?.path),Wi&&Qg(Wi.car,Wi.path),se)for(let[R,j]of Hr)Lt!=="podium"&&Qg(j,se.runs.find(q=>q.seat===R)?.path);let y=Ne.aspect<1?1.3:1,m=fa==="Far"?1.6:1,x=(8.4+(s&&!Wn?1.2:0))*y*m,v=b.drifting?b.h+De(b.h,Math.atan2(b.vx,b.vz))*.5:b.h;if(Gh=Ie(Gh,Wn||Lt!=="race"||b.air?0:yt(b.longG/Hi,-1,.8),Math.min(1,n*5)),Wn||Lt!=="race")Or=v,Vh=0;else for(let R=n;R>0;R-=.01){let j=Math.min(.01,R);Vh+=(De(Or,v)*200-Vh*24)*j,Or+=Vh*j}let w=new Y(b.x-Math.sin(Or)*(x+Gh*1.1),b.y+3.35*y*m,b.z-Math.cos(Or)*(x+Gh*1.1));Sp.lerp(w,1-Math.exp(-11*n)),Ne.position.copy(Sp);let M=b.vx*o-b.vz*r,E=!Wn&&Lt==="race";for(let R=n;R>0;R-=.01){let j=Math.min(.01,R);xp+=(((E?yt(-M*.09,-1.7,1.7):0)-Hh)*55-xp*11)*j,Hh+=xp*j,zh+=((b.y+(E?jn.y*2.2:0)-Nl)*110-zh*15)*j,Nl+=zh*j}E||(Nl=b.y,zh=0),Ne.position.x+=Math.cos(Or)*Hh,Ne.position.z-=Math.sin(Or)*Hh,Ne.position.y=Nl+3.35*y*m,wp&&p&&vi>HM+.04&&LM(vi*1.5,90+vi*350),HM=vi=Math.max(0,vi-n*1.6);let _=p?vi+(s?.06:0)+yt((e-42)/12,0,1)*.055:0;if(Ne.position.x+=(Math.random()-.5)*_,Ne.position.y+=(Math.random()-.5)*_,Ne.lookAt(b.x+r*6,Ie(b.y,Nl,.5)+1.5,b.z+o*6),fa==="Bonnet"&&Lt!=="menu"){let R=Math.sin(v),j=Math.cos(v);Ne.position.set(b.x+R*.8,b.y+1.62,b.z+j*.8),Ne.position.x+=(Math.random()-.5)*_*.4,Ne.position.y+=(Math.random()-.5)*_*.4,Ne.lookAt(b.x+R*14,b.y+1.1,b.z+j*14)}if(Lt==="podium")Qh.film(Ne,n);else if(Rx){Ul+=Wn?0:n*.35;let R=Ne.aspect<1?9.5:7.4;Ne.position.set(b.x+Math.sin(b.h+Ul)*R,b.y+2.3,b.z+Math.cos(b.h+Ul)*R),Ne.lookAt(b.x,b.y+.75,b.z)}else if(Lt==="menu"){Ul+=Wn?0:n*.13;let R=b.h+Math.sin(Ul)*.55-.35,j=Ne.aspect<1?17:13;Ne.position.set(b.x+r*3+Math.sin(R)*j,b.y+2.6,b.z+o*3+Math.cos(R)*j),Ne.lookAt(b.x+r*3,b.y+1.1,b.z+o*3)}Ib(dn!=="watch"&&["podium","menu","done"].includes(Lt)),Yg=Ie(Yg,Wn||Lt!=="race"?0:yt(jn.roll,-.1,.1)*.45,Math.min(1,n*6)),Ne.rotateZ(-Yg);let g=Wn?64:62+yt(e/Pi.top,0,1.2)**1.5*17+(s?7+b.punch*9:0);if(Ne.fov=Ie(Ne.fov,g,Math.min(1,n*(s&&b.punch>.5?10:5))),Ne.updateProjectionMatrix(),dn&&nn.film(b,n),_C(n,performance.now()),$.sky.position.set(Ne.position.x,0,Ne.position.z),!Wn&&Lt!=="paused"&&(ih.value+=n),bn.shafts($.biome.storm||!$.roam&&$.S[b.i].tunnel||$.roam&&$.weather.kind?0:$.biome.night?.35:$.biome.stars?.3:1,$.biome.sun,qo($.biome)),$.roam?$.frame(b,Lt==="paused"?0:n,!!Vt||!!Ln,bn.settings.level==="low",()=>{de(392,.35,.05),de(494,.35,.05)}):$.lights?.frame(b),$.roam){ls.intensity=3.3*($.biome.dim||1)*$.weather.light;let R=$.weather.word();R&&Lt==="race"&&Ms(R)}for(let R of pe)R.car.visible&&tg(R.car,Ne);for(let R of zr.values())R.visible&&tg(R,Ne);for(let R of $.slices)R.visible=R.userData.z-b.z>-350&&R.userData.z-b.z<750;$.biome.low?ls.position.set(b.x+15,b.y+27,b.z+46):ls.position.set(b.x-38,b.y+44,b.z-28),ls.target.position.set(b.x,b.y,b.z),P("#time").textContent=he?Math.max(0,he.left).toFixed(1):Jn(Te),P("#clockChip").classList.toggle("hurry",!!he&&he.left<6);let S=We.on?SC():$.roam?$.events.line||$.traffic.line:"";P("#event").classList.toggle("hot",We.on&&We.it===as()),P("#event").textContent!==S&&(P("#event").textContent=S),ax>0&&(ax-=n)<=0&&(P("#split").textContent="");let A=P("#lights"),T=Lt==="race"&&!$.roam&&!(he?.stage>1)&&Te<.8?He>0?String(3-Math.ceil(He)+1):"go":"";A.dataset.n!==T&&(A.dataset.n=T),A.classList.toggle("now",He>0&&He<.7);let L=Math.round(e*3.6);P("#speed").textContent=Math.round(U0(e*3.6));let B=dn&&dn!=="photo"?{...lh(L,Ii[ti].gears),pull:.8}:{gear:b.gear,rpm:b.rpm,pull:b.shift>0?0:Xe.gas||cs&&!Xe.brake?1:.15};He>0&&Lt==="race"&&(B.rpm=Xe.gas||cs&&_i&&Xe.drift?.8+Math.sin(t*.03)*.06:.12),B.mass=Ii[ti].mass,P("#gear").textContent=tC.draw(L,B,s,n),P("#place").textContent=$.roam?$.count():Ue?`${Ue.score.toLocaleString("en")} points`:he?`Stage ${he.stage}`:we?`${_o(Yh())} of ${Dh(we)}`:_o(Yh());let H=!!we&&Lt==="race"&&He<=0&&Yh()===Dh(we);P("#partsChip").classList.toggle("last",H),we&&Lt==="race"&&!we.over&&(P("#split").textContent=`${sp($,b.i)<$.finish?"Cut":"Finish"} in ${Ds(Math.max(0,sp($,b.i)-b.i)*gn,10)}`,P("#split").className=H?"loss":"gain");let X=Ue&&Lt==="race"&&Ue.chain>=1;if(P("#chain").hidden=!X,X&&(P("#chainPoints").textContent=Math.round(Ue.chain).toLocaleString("en"),P("#chainTimes").textContent=`\xD7${_l(Ue)}`,P("#chain").dataset.n=_l(Ue),P("#chain").style.opacity=yt(1.15-Ue.gap/ug,.25,1)),Ue&&Lt==="race"){let R=[...Ml].reverse().find(([,j])=>j>Ue.score);P("#split").textContent=R?`${R[0]} ${R[1].toLocaleString("en")}`:"Gold!",P("#split").className=R?"":"gain"}(zM-=n)<=0&&(zM=.2,P("#gap").textContent=Lt==="race"&&He<=0&&!$.roam?rC():""),P("#progress").style.width=yt((b.i-$.start)/($.finish-$.start),0,1)*100+"%";let Z=b.nitro>=sx-.001&&Lt==="race"&&He<=0;P("#charge").style.width=b.nitro*100+"%",P("#meter").classList.toggle("ready",Z),P("#tNitro").classList.toggle("ready",Z);let rt=Z?_i?"NITRO READY":wp?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${Zn("nitro")[0].toUpperCase()}`:"NITRO";P("#meterName").textContent!==rt&&(P("#meterName").textContent=rt),P("#rush").classList.toggle("on",s&&!Wn);let J=0,gt=yt(Math.round(e*1.8/gn),25,70);for(let R=b.i+8;R<Math.min($.n,b.i+gt);R++)if(Math.abs($.S[R].curve)>.016){J=Math.sign($.S[R].curve);break}(Lt!=="race"||He>0)&&(J=0);let N=!1;if(J&&!$.roam)for(let R=b.i+3;R<Math.min($.n-6,b.i+gt)&&!N;R+=2){let j=Math.abs($.S[R].curve+$.S[R+2].curve+$.S[R+4].curve)/3,q=Math.sqrt(Hi*1.05*($.biome.slick||1)/Math.max(j,1e-4));N=e>(Jg?.98:1.06)*Math.sqrt(q*q+34*(R-b.i)*gn)}(J!==Zg||N!==Jg)&&(J&&J!==Zg?de(J>0?700:760,.07,.045):N&&de(520,.12,.06),Jg=N,P("#turn").classList.toggle("brake",N),Zg=J,P("#turn").textContent=J?(N?"BRAKE! ":"")+(J>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6"):""),Lt==="race"&&!Bs?Vr.update({counting:He>0,bend:J,fast:N,speed:e,drifting:b.drifting,ready:b.charge>=Pi.longDrift,nitro:Z}):Vr.hide(),tb.draw(b,Vt?ma().map(R=>({x:R.p[0],z:R.p[2],hot:We.it===R.id,paint:parseInt(Wh[R.paint].slice(1),16)})):se?[...Hr].filter(([,R])=>R.visible).map(([R,j])=>({x:j.position.x,z:j.position.z,paint:parseInt(Wh[R].slice(1),16)})):Ln?Ln.all.map(R=>({x:R.x,z:R.z,paint:R.rival.paint,hot:We.it===R.id})):$.roam?$.traffic.dots:pe,Qn[se&&Il(se)||cr]);let k=Math.max(b.spin*.6,e>12?b.wide*.45:0,Xe.brake&&e>10&&b.longG<-Hi*.7?.3:0,yt((Math.abs(b.latG)/Hi-.82)*1.6,0,.28)),nt=b.air||Lt!=="race"&&!dn?0:b.drifting?yt(.35+Math.abs(De(b.h,Math.atan2(b.vx,b.vz)))*1.2,0,1):dn?0:k*($.S[b.i].patch?.3:1);tp(f,e,nt,s,Lt==="race"&&b.scrape>0,B),AC(f&&He<=0,n,r,o),Ab()}var kh=0;function AC(n,t,e,i){let s=99,r=null,o=Vt?[...zr.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(b.vx,b.vz)})):Ln?Ln.all:$.roam?$.traffic.heard:pe.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-b.x,c.z-b.z);h<s&&(s=h,r=c)}if(!r||!n){Qd(!1),kh=0;return}let a=r.x-b.x,l=r.z-b.z;Qd(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,kh&&t>0&&Math.abs(kh-s)<6?(kh-s)/t:0),kh=s}var Bh=0;function Ab(){let n=$.roam?.3:yt((b.i-$.start)/($.finish-$.start),0,1),t=Lt==="podium"?.9:Lt==="paused"?Bh:Lt!=="race"?0:He>0?.2:b.boost>0||b.charge>1?1:n>.8?.9:.4+n*.4;Bh+=(t-Bh)*(t>Bh?.05:.01),dM($.roam?$.placeAt(b):$.biomeName,$.id,Bh,Lt==="paused")}function Je(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&P(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==Rx&&PC(n==="garage"),n==="title"&&$&&RC()}function RC(){let n=xt.get(ga($.id)),t=hs?.id===$.id,e=n&&pe.find(r=>n.time<=r.finishTime)?.medal,i=Se[$.biomeName];P("#trackName").textContent=`${i.emoji} ${$.id===yi()?"Today: ":""}${$.name}, ${i.label}${nu($)}`,P("#bestLine").textContent=n?`Your best on this track: ${Jn(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Beat these times to win a medal.",P("#titleMedals").replaceChildren(...pe.map(r=>wx(r,n&&n.time<=r.finishTime,`${r.medal}
${Jn(r.finishTime)}`)));let s=dg();P("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",P("#challenge").hidden=!t,t&&(P("#challenge").textContent=`You've been challenged: beat ${Jn(hs.time)} on this track.${hs.ghost?" Their ghost will race you.":""}`),P("#daily").textContent=t?"Race the challenge":"Race today's track",P("#lessonOpen").hidden=t||Ee("races")>0||!!xt.get("lesson"),P("#toToday").hidden=!t||$.id===yi()}function So(){Ax(),$l(),Nr(),Lt="menu",Le=null,he=we=Ue=null,Ep.hide(),Mx(),ob(!1),Qh.hide(),Np(hs?.id||yi()),bo($.start-3),Te=0,cn.clear(),Bd(pe,$,0),eu(),Li=0,Je("title")}var ou=()=>{if(Lt==="race"){Nr(),Lt="paused";for(let n in Xe)Xe[n]=!1;P("#tagGo").hidden=!$.roam||We.on&&!!Vt,P("#tagGo").textContent=We.on?"New game of tag":"Play tag",P("#restart").hidden=We.on,P("#events").classList.toggle("off",We.on),Je("pause")}},Vl=()=>{Lt==="paused"&&(Lt="race",Je(null))};document.title=`${ki.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=ki.gameName);var Rb=()=>P("#paints").replaceChildren(...Object.entries(Qn).map(([n,t])=>{let e=document.createElement("button"),i=Dp(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===cr),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(Gr(t),P("#paintNote").textContent=i?"":`Win the ${ix(n).name} to unlock ${n} paint.`,!!i){cr=n,xt.set("paint",n),Vt?.change({paint:n});for(let s of P("#paints").children)s.ariaPressed=String(s===e)}},e}));Rb();var CC=()=>{let n=nb();P("#patterns").replaceChildren(...Object.entries(yo).map(([t,{need:e}])=>{let i=document.createElement("button"),s=n>=e;return i.type="button",i.className="carpick"+(s?"":" locked"),i.textContent=s?t:`\u{1F512} ${t}`,i.ariaPressed=String(t===kl),i.onclick=()=>{if(Gr(void 0,t),P("#patternNote").textContent=s?"":`${t} needs ${e} badges. You have ${n}. The record book lists them.`,!!s){kl=t,xt.set("pattern",t),Vt?.change({pattern:kl}),P("#seconds").hidden=t==="Plain";for(let r of P("#patterns").children)r.ariaPressed=String(r===i)}},i})),P("#seconds").hidden=kl==="Plain",P("#seconds").replaceChildren(...Object.entries(Qn).filter(([t])=>Dp(t)).map(([t,e])=>{let i=document.createElement("button");return i.type="button",i.className="swatch",i.ariaLabel=`${t} pattern`,i.title=t,i.ariaPressed=String(t===$h),i.style.background="#"+e.toString(16).padStart(6,"0"),i.onclick=()=>{$h=t,xt.set("second",t),Gr(),Vt?.change({second:$h});for(let s of P("#seconds").children)s.ariaPressed=String(s===i)},i}))},da=ea[xt.get("rims")]&&aa()>=ea[xt.get("rims")][1]?xt.get("rims"):"Chrome",Hp=n=>{(n!=="Chrome"||di.userData.rimSkin)&&Q0(di,ea[n][0])},IC=()=>P("#rims").replaceChildren(...Object.entries(ea).map(([n,[t,e]])=>{let i=document.createElement("button"),s=aa()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===da),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(Hp(n),P("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${aa()}. Daily goals and the Cup of the Week earn them.`,!!s){da=n,xt.set("rims",n),Vt?.change({rims:da});for(let r of P("#rims").children)r.ariaPressed=String(r===i)}},i}));Hp(da);function Cb(){P("#cars").replaceChildren(...Object.entries(Ii).map(([n,t])=>{let e=document.createElement("button"),i=ng(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===ti),e.onclick=()=>{if(!i){Cx(n),qM(n),P("#carNote").textContent=i_(n);return}LC(n),Cb(),P("#cars [aria-pressed=true]").focus()},e})),qM(ti)}function qM(n){let t=Ii[n];P("#carNote").textContent=t.about,P("#carStats").replaceChildren(...[[`Weight: ${Tv(t.mass)}`,t.mass/270],["Speed",6+t.top],["Pull",(t.power-330)/13],["Grip",5+(t.grip-1)*40],["Quick to turn",10-(t.lazy-.75)*13],["Dirt, sand, ice",5+(t.loose-1)*11]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var Rx=!1,Ul=0;function PC(n){Rx=n,Ul=.6;for(let t of pe)t.car.visible=!n&&!$?.roam&&!Vt&&!se;n?(Cb(),IC(),CC(),P("#paintNote").textContent=P("#rimNote").textContent=P("#patternNote").textContent=""):(Cx(ti),Gr(),Hp(da))}function Ib(n){if(!n){Ne.view?.enabled&&Ne.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=P(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return Ib(!1);t>e?Ne.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Ne.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function LC(n){Cx(n),n!==ti&&(ti=n,xt.set("car",n),Vt?.change({car:n}))}var YM=ti;function Cx(n){if(n===YM)return;YM=n;let t=di;di=sr(Qn[cr],!1,n),di.position.copy(t.position),di.rotation.copy(t.rotation),Gr(),Hp(da),En.remove(t),En.add(di),pa&&zp(di,pa),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var vp=["Chase","Far","Bonnet"],fa=vp.includes(xt.get("view"))?xt.get("view"):"Chase",Pb=()=>{P("#view").textContent=`Camera: ${fa}`};function Lb(){fa=vp[(vp.indexOf(fa)+1)%vp.length],xt.set("view",fa),Pb(),Lt==="race"&&xn(`${fa} camera`,.8)}P("#view").onclick=Lb;Pb();P("#daily").onclick=()=>vn(hs?.id||yi());var Db=()=>{P("#byDay").ariaPressed=String(!_p),P("#byNight").ariaPressed=String(_p)};for(let[n,t]of[["#byDay",!1],["#byNight",!0]])P(n).onclick=()=>{_p=t,xt.set("night",t),Db()};P("#fickle").checked=Mp;P("#fickle").onchange=n=>{Mp=n.target.checked,xt.set("weather",Mp)};Db();var Nb=!1,DC=[P("#mapNote").textContent,'One car is "it" and has to touch another. After two minutes, whoever was it for the shortest time wins. Alone you play the three rivals, in a private room you play your friends.'];for(let[n,t]of[["#toExplore",!1],["#toTag",!0]])P(n).onclick=()=>{Nb=t,P("#toExplore").ariaPressed=String(!t),P("#toTag").ariaPressed=String(t),P("#mapNote").textContent=DC[+t]};for(let[n,t]of[["#roam","roam"],["#isles","roam-isles"],["#frontier","roam-frontier"],["#lakeside","roam-lake"]])P(n).onclick=()=>Nb?Eb(t):vn(t);P("#tourOpen").onclick=()=>{au(),Je("tour")};P("#podDone").onclick=()=>{So(),mb(),Je("cups")};P("#garageOpen").onclick=()=>Je("garage");P("#endlessOpen").onclick=()=>{let n=Ee("marathonKm"),t=Ee("knockRounds");Je("endless"),P("#endlessBest").textContent=[n&&`Your longest marathon is ${ss(n,2)}.`,t&&`Your best knockout is ${t} ${t===1?"round":"rounds"}.`].filter(Boolean).join(" ")};P("#cupsOpen").onclick=()=>{mb(),Je("cups")};P("#cupLevel").append(...Object.keys(yh).map(n=>new Option(n,n)));P("#cupLevel").onchange=n=>xt.set("cupLevel",n.target.value);P("#recordsOpen").onclick=()=>{Fb(),Je("records")};function Fb(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};P("#starCount").textContent=`You have ${aa()} star${aa()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,P("#goalList").replaceChildren(...Zd().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":a.far),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;P("#totals").replaceChildren(...[["Races",Ee("races")],["First places",Ee("wins")],["Distance",ss(Ee("km"),Ee("km")<10?1:0)],["Time driving",e(Ee("secs"))],["Top speed",Ar(Ee("top"))],["Longest drift",`${Ee("longDrift").toFixed(1)} s`],["Longest jump",`${Ee("longAir").toFixed(1)} s`],["Near misses",Ee("near")],["Rivals passed",Ee("passed")],["Things knocked over",Ee("smash")],["Strikes",Ee("strike")],["Longest marathon",ss(Ee("marathonKm"))],["Best knockout",Ee("knockRounds")],["Best drift run",Ee("driftScore").toLocaleString("en")]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=Sh();P("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,P("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won?"":a.far)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=xt.names().filter(a=>/^best5\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=na(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];P("#bestNone").hidden=!!o.length,P("#bestRuns").replaceChildren(...o.map(a=>{let l=xt.get(ga(a)),c=vs(a),h=n("li",""),p=`${c.name}${nu({mirror:c.mirror,biome:Yo(c)})}`;h.append(n("span",`${Se[c.place].emoji} ${p}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?oa[eg(r[a])]+" ":""}${Jn(l.time)}`));let d=n("button","Race");if(d.ariaLabel=`Race ${p}`,d.onclick=()=>vn(a),h.append(d),l.path){let u=n("button","Watch");u.ariaLabel=`Watch ${p}`,u.onclick=()=>{Np(a),bo($.start),vx("watch",{path:l.path,time:l.time})},h.append(u)}return h}))}var Ip=!1,Hl="",Br=!1,ZM=()=>(Ip?"m":"")+Hl;P("#tourMirror").onclick=()=>{Ip=!Ip,au()};P("#tourDrift").onclick=()=>{Br=!Br,au()};P("#slideGo").onclick=P("#overTracks").onclick=()=>{Vt&&ru(),Br=!0,au(),Je("tour")};for(let[n,t]of[["#tourNight","n"],["#tourStorm","s"]])P(n).onclick=()=>{Hl=Hl===t?"":t,au()};function au(){Vt&&(Br=!1),P("#tourDrift").hidden=!!Vt,P("#tourDrift").ariaPressed=String(Br);let n=bl(),t=Br?Object.fromEntries(Object.entries(n).map(([i,s])=>[i,n_(Mh(s))])):na(),e=Object.fromEntries(Ci.map((i,s)=>`tour-${s+1}${ZM()}`).filter(i=>t[i]).map(i=>[i,t[i]]));P("#tourMirror").ariaPressed=String(Ip),P("#tourNight").ariaPressed=String(Hl==="n"),P("#tourStorm").ariaPressed=String(Hl==="s"),P("#tourCount").textContent=`Medals on ${Object.keys(e).length} of ${Ci.length} tracks, ${Object.values(e).filter(i=>i===3).length} of them gold.${Br?` Drive alone and slide for points: ${[...Ml].reverse().map(([i,s])=>`${i.toLowerCase()} ${s.toLocaleString("en")}`).join(", ")}.`:""}`,P("#tourList").replaceChildren(...Ci.map(([i,s],r)=>{let o=`tour-${r+1}${ZM()}`,a=document.createElement("button"),l=xt.get(ga(o)),c=eg(e[o]),h=document.createElement("canvas"),p=document.createElement("span"),d=document.createElement("small");return h.width=h.height=96,h.ariaHidden="true",NC(h,o),p.textContent=`${Yo({place:s,storm:Hl==="s"}).emoji} ${i}`,d.textContent=Br?n[o]?`${c?oa[c]+" ":""}${n[o].toLocaleString("en")}`:"No score yet":l?`${c?oa[c]+" ":""}${Jn(l.time)}`:"Not raced yet",a.type="button",a.className="trackpick",a.append(h,p," ",d),a.ariaLabel=`${p.textContent} ${d.textContent}, ${Se[s].label}${c?`, ${c.toLowerCase()} medal`:""}`,a.onclick=()=>{if(Br)return gb(o);Ue=null,Vt?.go(o),vn(o)},a}))}function NC(n,t){let e=_v(t),i=n.getContext("2d"),s=e.map(y=>y.x),r=e.map(y=>y.z),o=n.width,a=9,[l,c,h,p]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],d=(o-a*2)/Math.max(c-l,p-h),u=y=>o/2-(y.x-(l+c)/2)*d,f=y=>o/2-(y.z-(h+p)/2)*d;i.lineJoin=i.lineCap="round";for(let[y,m]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=y,i.strokeStyle=m,i.beginPath(),i.moveTo(u(e[0]),f(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(u(e[x]),f(e[x]),(u(e[x])+u(e[x+1]))/2,(f(e[x])+f(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(u(e.at(-1))-5,f(e.at(-1))-5,10,10)}var Gp=yM({race:n=>{Vt?.go(n),vn(n)},best:n=>{let t=xt.get(ga(n));return t?Jn(t.time):""}});P("#buildOpen").onclick=()=>{Gp.refresh(),Je("build")};P("#rebuild").onclick=()=>{let{id:n}=$;So(),Gp.edit(n),Je("build")};P("#mpOpen").onclick=()=>{let n=P("#mpTrack").value;Gp.offer(P("#mpTrack")),P("#mpTrack").value=n,P("#mpTrack").selectedIndex<0&&(P("#mpTrack").value=""),Je("mp"),or(""),or()};P("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));P("#ageGo").onclick=()=>{let n=+P("#ageMonth").value,t=+P("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){P("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);xt.set("mpAge",i>=13),P("#ageYear").value="",P("#ageMonth").value="",P("#mpNote").textContent="",or(),P("#mp h2").focus()};P("#mpCreate").onclick=()=>bb(Uv());var Ob=()=>{let n=q0(P("#mpCode").value);n?bb(n):P("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};P("#mpJoin").onclick=Ob;P("#mpCode").onkeydown=n=>{n.key==="Enter"&&Ob()};P("#mpLeave").onclick=ru;P("#mpFollow").onclick=()=>{let n=Vt&&[...Vt.peers.values()].find(t=>t.k);n&&vn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...Y0.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(Vt){Vt.say(e),Ms(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));P("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${Vt.code}`:Vt.code;try{await navigator.clipboard.writeText(t),P("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{P("#mpNote").textContent=t}};P("#mpTrack").append(new Option("Today's track",""),...Ci.map(([n,t],e)=>new Option(`${Se[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>P("#mpTrack").value.startsWith("made-")?P("#mpTrack").value:P("#mpTrack").value?P("#mpTrack").value+(P("#mpMirror").checked?"m":"")+P("#mpSky").value:yi()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"],["#mpFrontier",()=>"roam-frontier"],["#mpLake",()=>"roam-lake"]])P(n).onclick=()=>{let e=t();Vt?.go(e),vn(e)};addEventListener("pagehide",()=>{Nr(),Vt?.leave()});P("#toToday").onclick=()=>{hs=null,So()};for(let n of document.querySelectorAll("[data-lesson]"))n.onclick=()=>vn("lesson");P("#taughtRace").onclick=()=>vn(yi());P("#random").onclick=()=>vn("practice-"+Math.random().toString(36).slice(2,8));var Vp=()=>he?Up():we?we.won?vn(Og(we).id):kp():se?Sx():Le?gl(Le)?dC():vn(Gd(Le)):(Vt?.go($.id),vn($.id));P("#again").onclick=Vp;P("#marathonGo").onclick=()=>Up();P("#knockGo").onclick=()=>kp();P("#overAgain").onclick=Vp;P("#overShare").onclick=n=>Ix(n.currentTarget,Ma);P("#turnGo").onclick=()=>Sx();P("#partyGo").onclick=()=>yb(+P("#partySize").value,+P("#partyRaces").value);P("#restart").onclick=()=>se?_b(null):he?Up():we?kp():vn($.id);P("#resume").onclick=Vl;async function Ix(n,t){if(_i&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{P("#resNote").textContent=t}}P("#watch").onclick=()=>{nn.paused=!1,vx("watch")};P("#events").onclick=()=>{FC(),Je("eventList")};P("#eventsBack").onclick=()=>Je("pause");function FC(){P("#eventRows").replaceChildren(...$.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{xx(n.x,n.z,n.h),Vl(),xn(n.name,1.6)},t.append(e,i,r),t}))}P("#photo").onclick=()=>{nn.shot="Free",nn.free.yaw=b.h+2.6,vx("photo")};P("#filmBack").onclick=_x;P("#filmPlay").onclick=()=>{nn.paused=!nn.paused,su()};P("#filmSpeed").onclick=()=>{nn.speed={1:.5,.5:.25,.25:1}[nn.speed],su()};P("#filmShot").onclick=()=>{nn.shot=Wd[(Wd.indexOf(nn.shot)+1)%Wd.length],su()};P("#filmAt").oninput=n=>{nn.seek(+n.target.value),cn.clear(),eu()};P("#filmSnap").onclick=async()=>{bn.render();let n=[ki.gameName,$.name+($.mirror?" (mirrored)":""),dn==="watch"&&Jn(fb)].filter(Boolean).join(", ");P("#filmNote").textContent=await R_($r.domElement,n,`boot-sprint-${$.id}.png`,_i)};{let n=new Map,t=P("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?yp(-r*.008,o*.006):n.size===2&&yp(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>yp(0,0,Math.exp(yt(i.deltaY,-120,120)*.002)),{passive:!0})}P("#share").onclick=n=>Ix(n.currentTarget,Ma);P("#shareGhost").onclick=n=>Ix(n.currentTarget,Ap);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?So():Je(n.dataset.go));P("#mute").textContent=Gi.muted?"Sound off":"Sound on";P("#mute").onclick=n=>{Kd({muted:!Gi.muted}),n.currentTarget.textContent=Gi.muted?"Sound off":"Sound on",n.currentTarget.blur()};var JM=document.querySelectorAll("input.vol");for(let n of JM)n.value=Math.round(Gi.volume*100),n.oninput=()=>{Kd({volume:n.value/100});for(let t of JM)t.value=n.value},n.onchange=()=>de(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(la.volume*100),n.oninput=()=>{Ng(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,jd,{capture:!0});P("#auto").checked=cs;P("#matched").checked=bp;P("#miles").checked=wv();P("#steerHelp").checked=zl;P("#brakeDrift").checked=lr;P("#auto").onchange=n=>{Px(n.target.checked),xt.set("auto",cs)};var Ub=()=>{P("#unit").textContent=O0()};P("#miles").onchange=n=>{Ev(n.target.checked),Ub()};Ub();P("#matched").onchange=n=>{bp=n.target.checked,xt.set("matched",bp)};P("#steerHelp").onchange=n=>{zl=n.target.checked,xt.set("help",zl)};P("#brakeDrift").onchange=n=>{lr=n.target.checked,xt.set("brakeDrift",lr),Vr.words(_i,cs,lr)};function Px(n){cs=n,P("#auto").checked=n,document.body.classList.toggle("auto",n),Vr.words(_i,cs,lr)}Px(cs);P("#pauseBtn").onclick=n=>{n.currentTarget.blur(),ou()};function Wp(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===bn.match);for(let n of ua)P("#gfx-"+n).checked=bn.settings[n];P("#gfxAuto").hidden=!bn.chosen,P("#gfxNote").textContent=bn.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${bn.settings.level[0].toUpperCase()+bn.settings.level.slice(1)}. It steps down if the race runs slowly.`}var kb=()=>{Wp(),Je("gfx")},Pp=()=>Je(Lt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=kb;P("#gfxBack").onclick=Pp;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{bn.pick(n.dataset.preset),Wp()};for(let n of ua)P("#gfx-"+n).onchange=t=>{bn.toggle(n,t.target.checked),Wp()};P("#gfxAuto").onclick=()=>{bn.automatic(),Wp(),P("#gfxBack").focus()};var ya=null;function va(n=""){P("#keyRows").replaceChildren(...Object.entries(xl).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=Zn(t).join(" or "),o.textContent=ya===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{ya=t,va(`Press the new key for "${e}". Esc cancels.`),P(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),P("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=Zn(t.dataset.key).join(" or ");Vr.words(_i,cs,lr)}function OC(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=ya,e=xl[t][0];ya=null,n.code==="Escape"?va("Nothing changed."):va(P_(t,n.code)?`"${e}" is now ${Zn(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),P(`#keyRows [data-action=${t}]`).focus()}P("#keysOpen").onclick=()=>{va(),Je("keys")};P("#keysReset").onclick=()=>{ya=null,L_(),va("The keys are back to how they started.")};P("#keysBack").onclick=P("#savesBack").onclick=()=>{ya=null,kb()};va();N_().then(()=>va());var px=!1;P("#savesOpen").onclick=()=>{px=!1,P("#wipe").textContent="Delete everything saved",P("#saveNote").textContent="",P("#saveText").value="",Je("saves")};P("#saveCopy").onclick=async()=>{Nr();let n=await z_();P("#saveText").value=n;try{await navigator.clipboard.writeText(n),P("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{P("#saveText").select(),P("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};P("#saveLoad").onclick=async()=>{let n=await H_(P("#saveText").value);if(n<0)return void(P("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");P("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,xg(),setTimeout(()=>location.reload(),1400)};P("#wipe").onclick=()=>{if(!px){px=!0,P("#wipe").textContent="Press again to delete it all",P("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}xg(),xt.drop(()=>!0),location.reload()};var Bb=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(P("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?_x():e&&n.target!==P("#filmAt")?(n.preventDefault(),yp(...e)):n.code==="Space"&&dn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),P("#filmPlay").click());return}if(ya)return void OC(n);if(n.code==="Escape")return P("#gfx").classList.contains("on")?Pp():void(Lt==="paused"?Vl():ou());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(Lt==="done")return Vp();if(Lt==="menu"&&P("#title").classList.contains("on"))return vn(hs?.id||yi());if(P("#turns").classList.contains("on"))return Sx()}if(Lt!=="race"&&Lt!=="done")return;let t=$d(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!se&&!(Le&&Lt==="done"))return he?Up():we?kp():vn($.id);if(Lt==="race"){if(t==="camera")return Lb();if(t==="reset"&&He<=0)return Fp();if(t==="nitro"){n.preventDefault(),n.repeat||tu();return}Bb.includes(t)&&(Xe[t]=!0,n.preventDefault(),_i&&zb(!1),!n.repeat&&(t==="drift"||t==="brake"&&lr)&&(b.tap=.2))}}});addEventListener("keyup",n=>{let t=$d(n.code);Bb.includes(t)&&(Xe[t]=!1)});addEventListener("blur",ou);addEventListener("contextmenu",n=>{Lt==="race"&&n.preventDefault()});function zb(n){n===_i&&document.body.classList.contains("touch")===n||(_i=n,document.body.classList.toggle("touch",n),Px(xt.get("auto")??n))}_i&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&zb(!0)},{capture:!0});var UC=PM(Xe,n=>{if(P("#film").classList.contains("on")){(n==="ok"||n==="pause")&&_x();return}n==="pause"?P("#gfx").classList.contains("on")?Pp():Lt==="paused"?Vl():ou():n==="reset"&&Lt==="race"&&He<=0?Fp():n==="nitro"&&tu();let t=document.querySelector(".screen.on");if(!t)return;if(document.body.classList.add("pad"),["up","down","left","right"].includes(n))return Hg(t,n);let e=t.contains(document.activeElement)&&document.activeElement.matches("button, a, input")&&document.activeElement;n==="ok"&&(e?e.click():Lt==="done"?Vp():t.id==="title"?vn(hs?.id||yi()):t.querySelector(".primary")?.click()),n==="back"&&!["title","results","podium","turns","over"].includes(t.id)&&(t.id==="pause"?Vl():t.id==="gfx"?Pp():[...t.querySelectorAll("[data-go], #keysBack, #savesBack, #eventsBack, #tagRoam")].at(-1)?.click())});addEventListener("pointerdown",()=>document.body.classList.remove("pad"));document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),Xe[n.dataset.k]=e,e&&b&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&lr)&&(b.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var _a=P("#steer"),mx=_a.querySelectorAll("b"),jh=null,Hb=n=>{let t=_a.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);Xe.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),mx[0].classList.toggle("on",Xe.axis>0),mx[1].classList.toggle("on",Xe.axis<0)},kC=n=>{if(n.pointerId===jh){jh=null,Xe.axis=0;for(let t of mx)t.classList.remove("on")}};_a.addEventListener("pointerdown",n=>{n.preventDefault(),jh=n.pointerId,_a.setPointerCapture?.(jh),Hb(n)});_a.addEventListener("pointermove",n=>{n.pointerId===jh&&Hb(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])_a.addEventListener(n,kC);_a.addEventListener("contextmenu",n=>n.preventDefault());P("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),tu()});P("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());P("#tNitro").onclick=n=>{n.detail===0&&tu()};P("#tReset").onclick=()=>{Lt==="race"&&He<=0&&Fp()};var mp=0,gp=0;function BC(n){Lt==="race"&&(++mp<=0||(gp+=Math.min(1,n),!(mp<120&&gp<3)&&(mp=bn.report(mp/gp)?-30:0,gp=0)))}var Gl=!!xt.get("fps"),tx=0,ex=performance.now();P("#fps").hidden=!Gl;P("#gfx-fps").checked=Gl;P("#gfx-fps").onchange=n=>{Gl=n.target.checked,xt.set("fps",Gl),P("#fps").hidden=!Gl};function zC(n){tx++,!(n-ex<500)&&(Gl&&(P("#fps").textContent=`${Math.round(tx*1e3/(n-ex))} fps`),tx=0,ex=n)}var Wl=1/120,KM=performance.now(),Zh=0,Lp=0,jM=0,Fr=null,Ur=pe.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function HC(){Fr={P:b,x:b.x,y:b.y,z:b.z,h:b.h},pe.forEach((n,t)=>Ur[t].from.copy(Ur[t].to)),cb(Wl),hb(Wl),pe.forEach((n,t)=>{Ur[t].to.copy(n.car.position),Ur[t].from.distanceToSquared(Ur[t].to)>16&&Ur[t].from.copy(Ur[t].to)})}function GC(n,t){if(Lt!=="race"||Fr?.P!==b||Math.hypot(b.x-Fr.x,b.z-Fr.z)>4)return Lp=0,Kh(n,t);let e=Zh/Wl,{x:i,y:s,z:r,h:o}=b;Lp=Wl-Zh,b.x=Ie(Fr.x,i,e),b.y=Ie(Fr.y,s,e),b.z=Ie(Fr.z,r,e),b.h=Fr.h+De(Fr.h,o)*e,$.roam||pe.forEach((a,l)=>a.car.position.lerpVectors(Ur[l].from,Ur[l].to,e)),Kh(n,t),Object.assign(b,{x:i,y:s,z:r,h:o})}function Gb(n){let t=(n-KM)/1e3,e=Math.min(.1,t);for(KM=n,Zh+=e,wp=UC(),BC(t),zC(n),Tb(t,n);Zh>=Wl;)Lt==="race"&&HC(),Zh-=Wl;Lt==="done"&&!dn&&!Vt&&!Wn&&(iu-=e)<0&&db("back"),dn==="photo"?(Kh(0,n),tp(!1,0)):dn?(hC(e),Kh(nn.paused?0:e*nn.speed,n)):Lt!=="paused"?GC(e,n):(tp(!1,0),Ab()),ox>0&&(ox-=e)<=0&&(P("#msg").textContent=""),lx>0&&(lx-=e)<=0&&(P("#toast").textContent=""),(Lt!=="paused"||dn||(jM-=e)<=0)&&(bn.render(),jM=1/6),requestAnimationFrame(Gb)}sM();vg();So();addEventListener("hashchange",()=>{(pg(location.hash)||location.hash.startsWith("#room="))&&location.reload()});var QM=location.hash.startsWith("#room=")&&q0(location.hash);QM&&(P("#mpCode").value=QM,Je("mp"),or(ki.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(Gb);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={get slides(){return Ue},startSlides:gb,times:_l,keys:Xe,step:n=>{cb(n),hb(n)},start:vn,rivals:pe,nitro:tu,get P(){return b},get track(){return $},get state(){return Lt},get clock(){return Te},gfx:bn,skip:()=>{He=0},respawn:Fp,get share(){return Ma},get ghostLink(){return Ap},get guest(){return Wi},get rec(){return Wr},packGhost:J0,unpackGhost:K0,makeBand:Dg,get cup(){return Le},add:Ye,most:rr,goals:Zd,badges:Sh,total:Ee,stars:aa,reel:nn,get film(){return dn},get late(){return Lp},camera:Ne,renderer:$r,scene:En,draw:Kh,moveFocus:Hg,tag:{get it(){return We.it},get on(){return We.on},get left(){return We.left},players:()=>wb(performance.now()),frame:n=>Tb(n,performance.now())}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
