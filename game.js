(()=>{var Ax=0,Zp=1,Rx=2;var Mo=1,Cx=2,Ua=3,Wr=0,In=1,$e=2,rr=0,$r=1,Vn=2,Jp=3,Kp=4,Ix=5;var bo=100,Px=101,Lx=102,Dx=103,Nx=104,Ux=200,Ox=201,Fx=202,kx=203,jp=204,Qp=205,Bx=206,zx=207,Hx=208,Gx=209,Vx=210,Wx=211,$x=212,Xx=213,qx=214,uu=0,fu=1,du=2,va=3,pu=4,mu=5,gu=6,xu=7,mc=0,Yx=1,Zx=2,Gs=0,gc=1,xc=2,yc=3,So=4,_c=5,vc=6,Mc=7;var tm=300,or=301,Xr=302,bc=303,Sc=304,Nr=1e3,Os=1001,yu=1002,_n=1003,$u=1004;var em=1005;var Ei=1006,Jx=1007;var wo=1008;var Bi=1009,nm=1010,im=1011,Oa=1012,Xu=1013,vs=1014,Ri=1015,Wn=1016,qu=1017,Yu=1018,Eo=1020,sm=35902,rm=35899,om=1021,am=1022,Ms=1023,ks=1026,Vs=1027,Zu=1028,Ju=1029,qr=1030,Ku=1031;var ju=1033,wc=33776,Ec=33777,Tc=33778,Ac=33779,Qu=35840,tf=35841,ef=35842,nf=35843,sf=36196,rf=37492,of=37496,af=37488,lf=37489,Rc=37490,cf=37491,hf=37808,uf=37809,ff=37810,df=37811,pf=37812,mf=37813,gf=37814,xf=37815,yf=37816,_f=37817,vf=37818,Mf=37819,bf=37820,Sf=37821,wf=36492,Ef=36494,Tf=36495,Af=36283,Rf=36284,Cc=36285,Cf=36286;var Fl=2300,_u=2301,cu=2302,Op=2303,Fp=2400,kp=2401,Bp=2402;var Kx=3200;var Fa=0,jx=1,ar="",Nn="srgb",kl="srgb-linear",Bl="linear",qe="srgb";var hu=7680;var Qx=519,ty=512,ey=513,ny=514,lm=515,iy=516,sy=517,cm=518,hm=519,um=35044;var fm="300 es",ns=2e3,Ma=2001;function gM(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var xM={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xM.Float16Array=Float16Array);function yM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function zl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ry(){let n=zl("canvas");return n.style.display="block",n}var Fg={},ba=null;function Hl(...n){let t="THREE."+n.shift();ba?ba("log",t,...n):console.log(t,...n)}function oy(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ae(...n){n=oy(n);let t="THREE."+n.shift();if(ba)ba("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ce(...n){n=oy(n);let t="THREE."+n.shift();if(ba)ba("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function is(...n){let t=n.join(" ");t in Fg||(Fg[t]=!0,ae(...n))}function ay(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ly={[uu]:uu,[du]:gu,[pu]:pu,[va]:mu,[fu]:fu,[gu]:du,[xu]:xu,[mu]:va},Bs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kg=1234567,Dl=Math.PI/180,uo=180/Math.PI;function lr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pi[n&255]+pi[n>>8&255]+pi[n>>16&255]+pi[n>>24&255]+"-"+pi[t&255]+pi[t>>8&255]+"-"+pi[t>>16&15|64]+pi[t>>24&255]+"-"+pi[e&63|128]+pi[e>>8&255]+"-"+pi[e>>16&255]+pi[e>>24&255]+pi[i&255]+pi[i>>8&255]+pi[i>>16&255]+pi[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function dm(n,t){return(n%t+t)%t}function _M(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function vM(n,t,e){return n!==t?(e-n)/(t-n):0}function Nl(n,t,e){return(1-e)*n+e*t}function MM(n,t,e,i){return Nl(n,t,1-Math.exp(-e*i))}function bM(n,t=1){return t-Math.abs(dm(n,t*2)-t)}function SM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function wM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function EM(n,t){return n+Math.floor(Math.random()*(t-n+1))}function TM(n,t){return n+Math.random()*(t-n)}function AM(n){return n*(.5-Math.random())}function RM(n){n!==void 0&&(kg=n);let t=kg+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function CM(n){return n*Dl}function IM(n){return n*uo}function PM(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function LM(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Ic(n){return Math.pow(2,Math.floor(Math.log2(n)))}function DM(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),p=o((t-i)/2),u=r((i-t)/2),d=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*p,a*c);break;case"YZY":n.set(l*p,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*p,a*h,a*c);break;case"XZX":n.set(a*h,l*d,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*d,a*c);break;case"ZYZ":n.set(l*d,l*u,a*h,a*c);break;default:ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function If(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=If(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function mm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=If(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ka={DEG2RAD:Dl,RAD2DEG:uo,generateUUID:lr,clamp:Se,euclideanModulo:dm,mapLinear:_M,inverseLerp:vM,lerp:Nl,damp:MM,pingpong:bM,smoothstep:SM,smootherstep:wM,randInt:EM,randFloat:TM,randFloatSpread:AM,seededRandom:RM,degToRad:CM,radToDeg:IM,isPowerOfTwo:PM,ceilPowerOfTwo:LM,floorPowerOfTwo:Ic,setQuaternionFromProperEuler:DM,normalize:mm,denormalize:pm},wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ui=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],p=r[o+0],u=r[o+1],d=r[o+2],y=r[o+3];if(f!==y||l!==p||c!==u||h!==d){let g=l*p+c*u+h*d+f*y;g<0&&(p=-p,u=-u,d=-d,y=-y,g=-g);let x=1-a;if(g<.9995){let _=Math.acos(g),S=Math.sin(_);x=Math.sin(x*_)/S,a=Math.sin(a*_)/S,l=l*x+p*a,c=c*x+u*a,h=h*x+d*a,f=f*x+y*a}else{l=l*x+p*a,c=c*x+u*a,h=h*x+d*a,f=f*x+y*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],p=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+h*f+l*u-c*p,t[e+1]=l*d+h*p+c*f-a*u,t[e+2]=c*d+h*u+a*p-l*f,t[e+3]=h*d-a*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),p=l(i/2),u=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f-p*u*d;break;case"YXZ":this._x=p*h*f+c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f+p*u*d;break;case"ZXY":this._x=p*h*f-c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f-p*u*d;break;case"ZYX":this._x=p*h*f-c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f+p*u*d;break;case"YZX":this._x=p*h*f+c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f-p*u*d;break;case"XZY":this._x=p*h*f-c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f+p*u*d;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=i+a+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cp.copy(this).projectOnVector(t),this.sub(cp)}reflect(t){return this.sub(cp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cp=new X,Bg=new Ui,xe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],u=i[5],d=i[8],y=s[0],g=s[3],x=s[6],_=s[1],S=s[4],v=s[7],E=s[2],M=s[5],m=s[8];return r[0]=o*y+a*_+l*E,r[3]=o*g+a*S+l*M,r[6]=o*x+a*v+l*m,r[1]=c*y+h*_+f*E,r[4]=c*g+h*S+f*M,r[7]=c*x+h*v+f*m,r[2]=p*y+u*_+d*E,r[5]=p*g+u*S+d*M,r[8]=p*x+u*v+d*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,p=a*l-h*r,u=c*r-o*l,d=e*f+i*p+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/d;return t[0]=f*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=p*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=u*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hp.makeScale(t,e)),this}rotate(t){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hp.makeRotation(-t)),this}translate(t,e){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hp.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hp=new xe,zg=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hg=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function NM(){let n={enabled:!0,workingColorSpace:kl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===qe&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qe&&(s.r=_a(s.r),s.g=_a(s.g),s.b=_a(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ar?Bl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[kl]:{primaries:t,whitePoint:i,transfer:Bl,toXYZ:zg,fromXYZ:Hg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:i,transfer:qe,toXYZ:zg,fromXYZ:Hg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var De=NM();function er(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _a(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ea,vu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ea===void 0&&(ea=zl("canvas")),ea.width=t.width,ea.height=t.height;let s=ea.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ea}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=er(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(er(e[i]/255)*255):e[i]=er(e[i]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},UM=0,Sa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:UM++}),this.uuid=lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(up(s[o].image)):r.push(up(s[o]))}else r=up(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function up(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var OM=0,fp=new X,Ti=class n extends Bs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Os,s=Os,r=Ei,o=wo,a=Ms,l=Bi,c=n.DEFAULT_ANISOTROPY,h=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:OM++}),this.uuid=lr(),this.name="",this.source=new Sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fp).x}get height(){return this.source.getSize(fp).y}get depth(){return this.source.getSize(fp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case Os:t.x=t.x<0?0:1;break;case yu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case Os:t.y=t.y<0?0:1;break;case yu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ti.DEFAULT_IMAGE=null;Ti.DEFAULT_MAPPING=tm;Ti.DEFAULT_ANISOTROPY=1;var an=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],d=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-y)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+y)<.1&&Math.abs(d+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(u+1)/2,E=(x+1)/2,M=(h+p)/4,m=(f+y)/4,b=(d+g)/4;return S>v&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=m/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=m/r,s=b/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-d)*(g-d)+(f-y)*(f-y)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(g-d)/_,this.y=(f-y)/_,this.z=(p-h)/_,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mu=class extends Bs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new an(0,0,t,e),this.scissorTest=!1,this.viewport=new an(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ti({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Mu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Gl=class extends Ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bu=class extends Ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var We=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,p,u,d,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,p,u,d,y,g)}set(t,e,i,s,r,o,a,l,c,h,f,p,u,d,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=p,x[3]=u,x[7]=d,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/na.setFromMatrixColumn(t,0).length(),r=1/na.setFromMatrixColumn(t,1).length(),o=1/na.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,u=o*f,d=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+d*c,e[5]=p-y*c,e[9]=-a*l,e[2]=y-p*c,e[6]=d+u*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,d=c*h,y=c*f;e[0]=p+y*a,e[4]=d*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-d,e[6]=y+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,d=c*h,y=c*f;e[0]=p-y*a,e[4]=-o*f,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*h,e[9]=y-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,u=o*f,d=a*h,y=a*f;e[0]=l*h,e[4]=d*c-u,e[8]=p*c+y,e[1]=l*f,e[5]=y*c+p,e[9]=u*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,u=o*c,d=a*l,y=a*c;e[0]=l*h,e[4]=y-p*f,e[8]=d*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+d,e[10]=p-y*f}else if(t.order==="XZY"){let p=o*l,u=o*c,d=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+y,e[5]=o*h,e[9]=u*f-d,e[2]=d*f-u,e[6]=a*h,e[10]=y*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(FM,t,kM)}lookAt(t,e,i){let s=this.elements;return Vi.subVectors(t,e),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),Ir.crossVectors(i,Vi),Ir.lengthSq()===0&&(Math.abs(i.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),Ir.crossVectors(i,Vi)),Ir.normalize(),Rh.crossVectors(Vi,Ir),s[0]=Ir.x,s[4]=Rh.x,s[8]=Vi.x,s[1]=Ir.y,s[5]=Rh.y,s[9]=Vi.y,s[2]=Ir.z,s[6]=Rh.z,s[10]=Vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],u=i[13],d=i[2],y=i[6],g=i[10],x=i[14],_=i[3],S=i[7],v=i[11],E=i[15],M=s[0],m=s[4],b=s[8],L=s[12],A=s[1],N=s[5],k=s[9],F=s[13],H=s[2],K=s[6],st=s[10],B=s[14],G=s[3],R=s[7],U=s[11],D=s[15];return r[0]=o*M+a*A+l*H+c*G,r[4]=o*m+a*N+l*K+c*R,r[8]=o*b+a*k+l*st+c*U,r[12]=o*L+a*F+l*B+c*D,r[1]=h*M+f*A+p*H+u*G,r[5]=h*m+f*N+p*K+u*R,r[9]=h*b+f*k+p*st+u*U,r[13]=h*L+f*F+p*B+u*D,r[2]=d*M+y*A+g*H+x*G,r[6]=d*m+y*N+g*K+x*R,r[10]=d*b+y*k+g*st+x*U,r[14]=d*L+y*F+g*B+x*D,r[3]=_*M+S*A+v*H+E*G,r[7]=_*m+S*N+v*K+E*R,r[11]=_*b+S*k+v*st+E*U,r[15]=_*L+S*F+v*B+E*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],d=t[3],y=t[7],g=t[11],x=t[15],_=l*u-c*p,S=a*u-c*f,v=a*p-l*f,E=o*u-c*h,M=o*p-l*h,m=o*f-a*h;return e*(y*_-g*S+x*v)-i*(d*_-g*E+x*M)+s*(d*S-y*E+x*m)-r*(d*v-y*M+g*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],d=t[12],y=t[13],g=t[14],x=t[15],_=e*a-i*o,S=e*l-s*o,v=e*c-r*o,E=i*l-s*a,M=i*c-r*a,m=s*c-r*l,b=h*y-f*d,L=h*g-p*d,A=h*x-u*d,N=f*g-p*y,k=f*x-u*y,F=p*x-u*g,H=_*F-S*k+v*N+E*A-M*L+m*b;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/H;return t[0]=(a*F-l*k+c*N)*K,t[1]=(s*k-i*F-r*N)*K,t[2]=(y*m-g*M+x*E)*K,t[3]=(p*M-f*m-u*E)*K,t[4]=(l*A-o*F-c*L)*K,t[5]=(e*F-s*A+r*L)*K,t[6]=(g*v-d*m-x*S)*K,t[7]=(h*m-p*v+u*S)*K,t[8]=(o*k-a*A+c*b)*K,t[9]=(i*A-e*k-r*b)*K,t[10]=(d*M-y*v+x*_)*K,t[11]=(f*v-h*M-u*_)*K,t[12]=(a*L-o*N-l*b)*K,t[13]=(e*N-i*L+s*b)*K,t[14]=(y*S-d*E-g*_)*K,t[15]=(h*E-f*S+p*_)*K,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,p=r*c,u=r*h,d=r*f,y=o*h,g=o*f,x=a*f,_=l*c,S=l*h,v=l*f,E=i.x,M=i.y,m=i.z;return s[0]=(1-(y+x))*E,s[1]=(u+v)*E,s[2]=(d-S)*E,s[3]=0,s[4]=(u-v)*M,s[5]=(1-(p+x))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(d+S)*m,s[9]=(g-_)*m,s[10]=(1-(p+y))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=na.set(s[0],s[1],s[2]).length(),a=na.set(s[4],s[5],s[6]).length(),l=na.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ps.copy(this);let c=1/o,h=1/a,f=1/l;return ps.elements[0]*=c,ps.elements[1]*=c,ps.elements[2]*=c,ps.elements[4]*=h,ps.elements[5]*=h,ps.elements[6]*=h,ps.elements[8]*=f,ps.elements[9]*=f,ps.elements[10]*=f,e.setFromRotationMatrix(ps),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ns,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),d,y;if(l)d=r/(o-r),y=o*r/(o-r);else if(a===ns)d=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ma)d=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ns,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),u=-(i+s)/(i-s),d,y;if(l)d=1/(o-r),y=o/(o-r);else if(a===ns)d=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ma)d=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},na=new X,ps=new We,FM=new X(0,0,0),kM=new X(1,1,1),Ir=new X,Rh=new X,Vi=new X,Gg=new We,Vg=new Ui,$i=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gg,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vg.setFromEuler(this),this.setFromQuaternion(Vg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var Vl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},BM=0,Wg=new X,ia=new Ui,Js=new We,Ch=new X,bl=new X,zM=new X,HM=new Ui,$g=new X(1,0,0),Xg=new X(0,1,0),qg=new X(0,0,1),Yg={type:"added"},GM={type:"removed"},sa={type:"childadded",child:null},dp={type:"childremoved",child:null},pp=!0,mp=!0,Ke=class n extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:BM++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new $i,i=new Ui,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new xe}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=pp,this.matrixWorldAutoUpdate=mp,this.matrixWorldNeedsUpdate=!1,this.layers=new Vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ia.setFromAxisAngle(t,e),this.quaternion.multiply(ia),this}rotateOnWorldAxis(t,e){return ia.setFromAxisAngle(t,e),this.quaternion.premultiply(ia),this}rotateX(t){return this.rotateOnAxis($g,t)}rotateY(t){return this.rotateOnAxis(Xg,t)}rotateZ(t){return this.rotateOnAxis(qg,t)}translateOnAxis(t,e){return Wg.copy(t).applyQuaternion(this.quaternion),this.position.add(Wg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($g,t)}translateY(t){return this.translateOnAxis(Xg,t)}translateZ(t){return this.translateOnAxis(qg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Js.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ch.copy(t):Ch.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),bl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Js.lookAt(bl,Ch,this.up):Js.lookAt(Ch,bl,this.up),this.quaternion.setFromRotationMatrix(Js),s&&(Js.extractRotation(s.matrixWorld),ia.setFromRotationMatrix(Js),this.quaternion.premultiply(ia.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yg),sa.child=t,this.dispatchEvent(sa),sa.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(GM),dp.child=t,this.dispatchEvent(dp),dp.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Js.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Js.multiply(t.parent.matrixWorld)),t.applyMatrix4(Js),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yg),sa.child=t,this.dispatchEvent(sa),sa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,t,zM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,HM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return is('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pp}static set DEFAULT_MATRIX_AUTO_UPDATE(t){is('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pp=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return is('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){is('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mp=t}};Ke.DEFAULT_UP=new X(0,1,0);var Fe=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},VM={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,d=.005;c.inputState.pinching&&p>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(VM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},cy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},oo={h:0,s:0,l:0};function gp(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var At=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=i,De.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=De.workingColorSpace){if(t=dm(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=gp(o,r,t+1/3),this.g=gp(o,r,t),this.b=gp(o,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let i=cy[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}copyLinearToSRGB(t){return this.r=_a(t.r),this.g=_a(t.g),this.b=_a(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return De.workingToColorSpace(mi.copy(this),t),Math.round(Se(mi.r*255,0,255))*65536+Math.round(Se(mi.g*255,0,255))*256+Math.round(Se(mi.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(mi.copy(this),e);let i=mi.r,s=mi.g,r=mi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(mi.copy(this),e),t.r=mi.r,t.g=mi.g,t.b=mi.b,t}getStyle(t=Nn){De.workingToColorSpace(mi.copy(this),t);let e=mi.r,i=mi.g,s=mi.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ms),this.setHSL(ms.h+t,ms.s+e,ms.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ms),t.getHSL(oo),ms.s===0&&(ms.h=oo.h),oo.s===0&&(oo.h=ms.h);let i=Nl(ms.h,oo.h,e),s=Nl(ms.s,oo.s,e),r=Nl(ms.l,oo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new At;At.NAMES=cy;var fo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var po=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gs=new X,Ks=new X,xp=new X,js=new X,ra=new X,oa=new X,Zg=new X,yp=new X,_p=new X,vp=new X,Mp=new an,bp=new an,Sp=new an,Ea=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),gs.subVectors(t,e),s.cross(gs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){gs.subVectors(s,e),Ks.subVectors(i,e),xp.subVectors(t,e);let o=gs.dot(gs),a=gs.dot(Ks),l=gs.dot(xp),c=Ks.dot(Ks),h=Ks.dot(xp),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-a*h)*p,d=(o*h-a*l)*p;return r.set(1-u-d,d,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,js)===null?!1:js.x>=0&&js.y>=0&&js.x+js.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,js)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,js.x),l.addScaledVector(o,js.y),l.addScaledVector(a,js.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Mp.setScalar(0),bp.setScalar(0),Sp.setScalar(0),Mp.fromBufferAttribute(t,e),bp.fromBufferAttribute(t,i),Sp.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Mp,r.x),o.addScaledVector(bp,r.y),o.addScaledVector(Sp,r.z),o}static isFrontFacing(t,e,i,s){return gs.subVectors(i,e),Ks.subVectors(t,e),gs.cross(Ks).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gs.subVectors(this.c,this.b),Ks.subVectors(this.a,this.b),gs.cross(Ks).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ra.subVectors(s,i),oa.subVectors(r,i),yp.subVectors(t,i);let l=ra.dot(yp),c=oa.dot(yp);if(l<=0&&c<=0)return e.copy(i);_p.subVectors(t,s);let h=ra.dot(_p),f=oa.dot(_p);if(h>=0&&f<=h)return e.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(ra,o);vp.subVectors(t,r);let u=ra.dot(vp),d=oa.dot(vp);if(d>=0&&u<=d)return e.copy(r);let y=u*c-l*d;if(y<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(oa,a);let g=h*d-u*f;if(g<=0&&f-h>=0&&u-d>=0)return Zg.subVectors(r,s),a=(f-h)/(f-h+(u-d)),e.copy(s).addScaledVector(Zg,a);let x=1/(g+y+p);return o=y*x,a=p*x,e.copy(i).addScaledVector(ra,o).addScaledVector(oa,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zs=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xs):xs.fromBufferAttribute(r,o),xs.applyMatrix4(t.matrixWorld),this.expandByPoint(xs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ih.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ih.copy(i.boundingBox)),Ih.applyMatrix4(t.matrixWorld),this.union(Ih)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,xs),xs.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Sl),Ph.subVectors(this.max,Sl),aa.subVectors(t.a,Sl),la.subVectors(t.b,Sl),ca.subVectors(t.c,Sl),!wp(WM,aa,la,ca,Ph)))return!1;Pr.subVectors(la,aa),Lr.subVectors(ca,la),ao.subVectors(aa,ca);let e=[0,-Pr.z,Pr.y,0,-Lr.z,Lr.y,0,-ao.z,ao.y,Pr.z,0,-Pr.x,Lr.z,0,-Lr.x,ao.z,0,-ao.x,-Pr.y,Pr.x,0,-Lr.y,Lr.x,0,-ao.y,ao.x,0];return wp(e,aa,la,ca,Ph)?(Lh.crossVectors(Pr,Lr),e=[Lh.x,Lh.y,Lh.z],wp(e,aa,la,ca,Ph)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qs=[new X,new X,new X,new X,new X,new X,new X,new X],xs=new X,Ih=new zs,aa=new X,la=new X,ca=new X,Pr=new X,Lr=new X,ao=new X,Sl=new X,Ph=new X,Lh=new X,lo=new X,WM=[1,0,0,0,1,0,0,0,1];function wp(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){lo.fromArray(n,r);let a=s.x*Math.abs(lo.x)+s.y*Math.abs(lo.y)+s.z*Math.abs(lo.z),l=t.dot(lo),c=e.dot(lo),h=i.dot(lo);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Dn=new X,Dh=new wt,$M=0,sn=class extends Bs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$M++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=um,this.updateRanges=[],this.gpuType=Ri,this.version=0,this._normalizationScale=t!==void 0?If(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Dh.fromBufferAttribute(this,e),Dh.applyMatrix3(t),this.setXY(e,Dh.x,Dh.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix3(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mm(t,this.array)}};var Ta=class extends sn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Aa=class extends sn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Zt=class extends sn{constructor(t,e,i){super(new Float32Array(t),e,i)}},XM=new zs,wl=new X,Ep=new X,Hs=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):XM.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wl.subVectors(t,this.center);let e=wl.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(wl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ep.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wl.copy(t.center).add(Ep)),this.expandByPoint(wl.copy(t.center).sub(Ep))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qM=0,es=new We,Tp=new Ke,ha=new X,Wi=new zs,El=new zs,Ns=new X,Nh=new X,Uh=new X,_e=class n extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qM++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gM(t)?Aa:Ta)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new xe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return es.makeRotationFromQuaternion(t),this.applyMatrix4(es),this}rotateX(t){return es.makeRotationX(t),this.applyMatrix4(es),this}rotateY(t){return es.makeRotationY(t),this.applyMatrix4(es),this}rotateZ(t){return es.makeRotationZ(t),this.applyMatrix4(es),this}translate(t,e,i){return es.makeTranslation(t,e,i),this.applyMatrix4(es),this}scale(t,e,i){return es.makeScale(t,e,i),this.applyMatrix4(es),this}lookAt(t){return Tp.lookAt(t),Tp.updateMatrix(),this.applyMatrix4(Tp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Wi.setFromBufferAttribute(r),this.morphTargetsRelative?(Nh.addVectors(this.boundingBox.min,Wi.min),Uh.addVectors(this.boundingBox.max,Wi.max),this.boundingBox.expandByPoint(Nh),this.boundingBox.expandByPoint(Uh)):(this.boundingBox.expandByPoint(Wi.min),this.boundingBox.expandByPoint(Wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(Wi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];El.setFromBufferAttribute(a),this.morphTargetsRelative?(Nh.addVectors(Wi.min,El.min),Uh.addVectors(Wi.max,El.max),Wi.expandByPoint(Nh),Wi.expandByPoint(Uh)):(Wi.expandByPoint(El.min),Wi.expandByPoint(El.max))}Wi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ns.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ns));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ns.fromBufferAttribute(a,c),l&&(ha.fromBufferAttribute(t,c),Ns.add(ha)),s=Math.max(s,i.distanceToSquared(Ns))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new X,l[L]=new X;let h=new X,f=new X,p=new X,u=new wt,d=new wt,y=new wt,g=new X,x=new X;function _(L,A,N){c[L]=c[A]=c[N]=1,h.fromBufferAttribute(i,L),f.fromBufferAttribute(i,A),p.fromBufferAttribute(i,N),u.fromBufferAttribute(r,L),d.fromBufferAttribute(r,A),y.fromBufferAttribute(r,N),f.sub(h),p.sub(h),d.sub(u),y.sub(u);let k=1/(d.x*y.y-y.x*d.y);isFinite(k)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(p,-d.y).multiplyScalar(k),x.copy(p).multiplyScalar(d.x).addScaledVector(f,-y.x).multiplyScalar(k),a[L].add(g),a[A].add(g),a[N].add(g),l[L].add(x),l[A].add(x),l[N].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,A=S.length;L<A;++L){let N=S[L],k=N.start,F=N.count;for(let H=k,K=Math.min(t.count,k+F);H<K;H+=3)_(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let v=new X,E=new X,M=new X,m=new X;function b(L){M.fromBufferAttribute(s,L),m.copy(M);let A=a[L];v.copy(A),v.sub(M.multiplyScalar(M.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(m.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(m,v).normalize()),E.crossVectors(m,A);let k=E.dot(l[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,k)}for(let L=0,A=i.count;L<A;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,f=new X;if(t)for(let p=0,u=t.count;p<u;p+=3){let d=t.getX(p+0),y=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ns.fromBufferAttribute(t,e),Ns.normalize(),t.setXYZ(e,Ns.x,Ns.y,Ns.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),u=0,d=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?u=l[y]*a.data.stride+a.offset:u=l[y]*h;for(let x=0;x<h;x++)p[d++]=c[u++]}return new sn(p,h,f)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=um,this.updateRanges=[],this.version=0,this.uuid=lr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Jg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=lr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var wi=new X,Ra=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?If(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)wi.fromBufferAttribute(this,e),wi.applyMatrix4(t),this.setXYZ(e,wi.x,wi.y,wi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)wi.fromBufferAttribute(this,e),wi.applyNormalMatrix(t),this.setXYZ(e,wi.x,wi.y,wi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)wi.fromBufferAttribute(this,e),wi.transformDirection(t),this.setXYZ(e,wi.x,wi.y,wi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Hl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Hl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mm(t,this.data.array)}},Ap=new X,YM=new X,ZM=new xe,ys=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ap.subVectors(i,e).cross(YM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ap),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ZM.getNormalMatrix(t),s=this.coplanarPoint(Ap).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},JM=0,Xi=class extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:JM++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=$r,this.side=Wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jp,this.blendDst=Qp,this.blendEquation=bo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hu,this.stencilZFail=hu,this.stencilZPass=hu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new At().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ys().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ai=class extends Xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ua,Tl=new X,fa=new X,da=new X,pa=new wt,Al=new wt,hy=new We,Oh=new X,Rl=new X,Fh=new X,Kg=new wt,Rp=new wt,jg=new wt,Oi=class extends Ke{constructor(t=new Ai){if(super(),this.isSprite=!0,this.type="Sprite",ua===void 0){ua=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Wl(e,5);ua.setIndex([0,1,2,0,2,3]),ua.setAttribute("position",new Ra(i,3,0,!1)),ua.setAttribute("uv",new Ra(i,2,3,!1))}this.geometry=ua,this.material=t,this.center=new wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ce('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fa.setFromMatrixScale(this.matrixWorld),hy.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),da.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fa.multiplyScalar(-da.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;kh(Oh.set(-.5,-.5,0),da,o,fa,s,r),kh(Rl.set(.5,-.5,0),da,o,fa,s,r),kh(Fh.set(.5,.5,0),da,o,fa,s,r),Kg.set(0,0),Rp.set(1,0),jg.set(1,1);let a=t.ray.intersectTriangle(Oh,Rl,Fh,!1,Tl);if(a===null&&(kh(Rl.set(-.5,.5,0),da,o,fa,s,r),Rp.set(0,1),a=t.ray.intersectTriangle(Oh,Fh,Rl,!1,Tl),a===null))return;let l=t.ray.origin.distanceTo(Tl);l<t.near||l>t.far||e.push({distance:l,point:Tl.clone(),uv:Ea.getInterpolation(Tl,Oh,Rl,Fh,Kg,Rp,jg,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function kh(n,t,e,i,s,r){pa.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Al.x=r*pa.x-s*pa.y,Al.y=s*pa.x+r*pa.y):Al.copy(pa),n.copy(t),n.x+=Al.x,n.y+=Al.y,n.applyMatrix4(hy)}var tr=new X,Cp=new X,Bh=new X,zh=new X,Ca=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,tr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=tr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(tr.copy(this.origin).addScaledVector(this.direction,e),tr.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Cp.copy(t).add(e).multiplyScalar(.5),Bh.copy(e).sub(t).normalize(),zh.copy(this.origin).sub(Cp);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Bh),a=zh.dot(this.direction),l=-zh.dot(Bh),c=zh.lengthSq(),h=Math.abs(1-o*o),f,p,u,d;if(h>0)if(f=o*l-a,p=o*a-l,d=r*h,f>=0)if(p>=-d)if(p<=d){let y=1/h;f*=y,p*=y,u=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p<=-d?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=d?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Cp).addScaledVector(Bh,p),u}intersectSphere(t,e){if(t.radius<0)return null;tr.subVectors(t.center,this.origin);let i=tr.dot(this.direction),s=tr.dot(tr)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,tr)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,p=t.y-o.y,u=t.z-o.z,d=e.x-o.x,y=e.y-o.y,g=e.z-o.z,x=i.x-o.x,_=i.y-o.y,S=i.z-o.z,v=Math.abs(l),E=Math.abs(c),M=Math.abs(h),m,b,L,A,N,k,F,H,K,st,B,G;if(v>=E&&v>=M?(L=l,k=f,K=d,G=x,l>=0?(m=c,b=h,A=p,N=u,F=y,H=g,st=_,B=S):(m=h,b=c,A=u,N=p,F=g,H=y,st=S,B=_)):E>=M?(L=c,k=p,K=y,G=_,c>=0?(m=h,b=l,A=u,N=f,F=g,H=d,st=S,B=x):(m=l,b=h,A=f,N=u,F=d,H=g,st=x,B=S)):(L=h,k=u,K=g,G=S,h>=0?(m=l,b=c,A=f,N=p,F=d,H=y,st=x,B=_):(m=c,b=l,A=p,N=f,F=y,H=d,st=_,B=x)),L===0)return null;let R=m/L,U=b/L,D=1/L,V=A-R*k,it=N-U*k,Y=F-R*K,nt=H-U*K,dt=st-R*G,ot=B-U*G,ut=dt*nt-ot*Y,Et=V*ot-it*dt,Bt=Y*it-nt*V;if(s){if(ut<0||Et<0||Bt<0)return null}else if((ut<0||Et<0||Bt<0)&&(ut>0||Et>0||Bt>0))return null;let Ut=ut+Et+Bt;if(Ut===0)return null;let Xt=D*(ut*k+Et*K+Bt*G);return(Ut>0?Xt<0:Xt>0)?null:this.at(Xt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qg=new We,co=new Ca,Hh=new Hs,tx=new X,Gh=new X,Vh=new X,Wh=new X,ex=new X,nx=new X,ix=new X,$h=new wt,Xh=new wt,qh=new wt,Ip=new an,Yh=new an,sx=new X,Zh=new X,Kt=class extends Ke{constructor(t=new _e,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Yh.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Ip.fromBufferAttribute(o[c],e),a?Yh.addScaledVector(Ip,f):Yh.addScaledVector(Ip.sub(i),f))}i.add(Yh)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hh.copy(i.boundingSphere),Hh.applyMatrix4(r),co.copy(t.ray).recast(t.near),!(Hh.containsPoint(co.origin)===!1&&(co.intersectSphere(Hh,tx)===null||co.origin.distanceToSquared(tx)>(t.far-t.near)**2))&&(Qg.copy(r).invert(),co.copy(t.ray).applyMatrix4(Qg),!(i.boundingBox!==null&&co.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,co)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,y=p.length;d<y;d++){let g=p[d],x=o[g.materialIndex],_=Math.max(g.start,u.start),S=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let v=_,E=S;v<E;v+=3){let M=a.getX(v),m=a.getX(v+1),b=a.getX(v+2);s=Jh(this,x,t,i,c,h,f,M,m,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let g=d,x=y;g<x;g+=3){let _=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);s=Jh(this,o,t,i,c,h,f,_,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,y=p.length;d<y;d++){let g=p[d],x=o[g.materialIndex],_=Math.max(g.start,u.start),S=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let v=_,E=S;v<E;v+=3){let M=v,m=v+1,b=v+2;s=Jh(this,x,t,i,c,h,f,M,m,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let g=d,x=y;g<x;g+=3){let _=g,S=g+1,v=g+2;s=Jh(this,o,t,i,c,h,f,_,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function KM(n,t,e,i,s,r,o,a){let l;if(t.side===In?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Wr,a),l===null)return null;Zh.copy(a),Zh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Zh);return c<e.near||c>e.far?null:{distance:c,point:Zh.clone(),object:n}}function Jh(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Gh),n.getVertexAttribute("position",l,Vh),n.getVertexAttribute("position",c,Wh);let h=KM(n,t,e,i,Gh,Vh,Wh,sx);if(h){let f=new X;Ea.getBarycoord(sx,Gh,Vh,Wh,f),s&&(n.getVertexAttribute("uv",a,$h),n.getVertexAttribute("uv",l,Xh),n.getVertexAttribute("uv",c,qh),h.uv=new wt().addScaledVector($h,f.x).addScaledVector(Xh,f.y).addScaledVector(qh,f.z)),r&&(n.getVertexAttribute("uv1",a,$h),n.getVertexAttribute("uv1",l,Xh),n.getVertexAttribute("uv1",c,qh),h.uv1=new wt().addScaledVector($h,f.x).addScaledVector(Xh,f.y).addScaledVector(qh,f.z)),o&&(n.getVertexAttribute("normal",a,ex),n.getVertexAttribute("normal",l,nx),n.getVertexAttribute("normal",c,ix),h.normal=new X().addScaledVector(ex,f.x).addScaledVector(nx,f.y).addScaledVector(ix,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new X,materialIndex:0};Ea.getNormal(Gh,Vh,Wh,p.normal),h.face=p,h.barycoord=f}return h}var $l=class extends Ti{constructor(t=null,e=1,i=1,s,r,o,a,l,c=_n,h=_n,f,p){super(null,o,a,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ur=class extends sn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ma=new We,rx=new We,Kh=[],ox=new zs,jM=new We,Cl=new Kt,Il=new Hs,xi=class extends Kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ur(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ma),ox.copy(t.boundingBox).applyMatrix4(ma),this.boundingBox.union(ox)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ma),Il.copy(t.boundingSphere).applyMatrix4(ma),this.boundingSphere.union(Il)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Cl.geometry=this.geometry,Cl.material=this.material,Cl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Il.copy(this.boundingSphere),Il.applyMatrix4(i),t.ray.intersectsSphere(Il)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ma),rx.multiplyMatrices(i,ma),Cl.matrixWorld=rx,Cl.raycast(t,Kh);for(let o=0,a=Kh.length;o<a;o++){let l=Kh[o];l.instanceId=r,l.object=this,e.push(l)}Kh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new $l(new Float32Array(s*this.count),s,this.count,Zu,Ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ho=new Hs,QM=new wt(.5,.5),jh=new X,Or=class{constructor(t=new ys,e=new ys,i=new ys,s=new ys,r=new ys,o=new ys){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ns,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],d=r[8],y=r[9],g=r[10],x=r[11],_=r[12],S=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,u-h,x-d,E-_).normalize(),s[1].setComponents(c+o,u+h,x+d,E+_).normalize(),s[2].setComponents(c+a,u+f,x+y,E+S).normalize(),s[3].setComponents(c-a,u-f,x-y,E-S).normalize(),i)s[4].setComponents(l,p,g,v).normalize(),s[5].setComponents(c-l,u-p,x-g,E-v).normalize();else if(s[4].setComponents(c-l,u-p,x-g,E-v).normalize(),e===ns)s[5].setComponents(c+l,u+p,x+g,E+v).normalize();else if(e===Ma)s[5].setComponents(l,p,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ho.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ho.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ho)}intersectsSprite(t){ho.center.set(0,0,0);let e=QM.distanceTo(t.center);return ho.radius=.7071067811865476+e,ho.applyMatrix4(t.matrixWorld),this.intersectsSphere(ho)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(jh.x=s.normal.x>0?t.max.x:t.min.x,jh.y=s.normal.y>0?t.max.y:t.min.y,jh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ax=new We,Su=class n{constructor(){this.coordinateSystem=ns,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ax.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Or),i[s].setFromProjectionMatrix(ax,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Or),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Fr=class extends Xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wu=new X,Eu=new X,lx=new We,Pl=new Ca,Qh=new Hs,Pp=new X,cx=new X,Tu=class extends Ke{constructor(t=new _e,e=new Fr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)wu.fromBufferAttribute(e,s-1),Eu.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=wu.distanceTo(Eu);t.setAttribute("lineDistance",new Zt(i,1))}else ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qh.copy(i.boundingSphere),Qh.applyMatrix4(s),Qh.radius+=r,t.ray.intersectsSphere(Qh)===!1)return;lx.copy(s).invert(),Pl.copy(t.ray).applyMatrix4(lx);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let y=u,g=d-1;y<g;y+=c){let x=h.getX(y),_=h.getX(y+1),S=tu(this,t,Pl,l,x,_,y);S&&e.push(S)}if(this.isLineLoop){let y=h.getX(d-1),g=h.getX(u),x=tu(this,t,Pl,l,y,g,d-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let y=u,g=d-1;y<g;y+=c){let x=tu(this,t,Pl,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=tu(this,t,Pl,l,d-1,u,d-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tu(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(wu.fromBufferAttribute(a,s),Eu.fromBufferAttribute(a,r),e.distanceSqToSegment(wu,Eu,Pp,cx)>i)return;Pp.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Pp);if(!(c<t.near||c>t.far))return{distance:c,point:cx.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var hx=new X,ux=new X,mo=class extends Tu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)hx.fromBufferAttribute(e,s),ux.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+hx.distanceTo(ux);t.setAttribute("lineDistance",new Zt(i,1))}else ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var nr=class extends Xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fx=new We,zp=new Ca,eu=new Hs,nu=new X,kr=class extends Ke{constructor(t=new _e,e=new nr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eu.copy(i.boundingSphere),eu.applyMatrix4(s),eu.radius+=r,t.ray.intersectsSphere(eu)===!1)return;fx.copy(s).invert(),zp.copy(t.ray).applyMatrix4(fx);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let d=p,y=u;d<y;d++){let g=c.getX(d);nu.fromBufferAttribute(f,g),dx(nu,g,l,s,t,e,this)}}else{let p=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let d=p,y=u;d<y;d++)nu.fromBufferAttribute(f,d),dx(nu,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dx(n,t,e,i,s,r,o){let a=zp.distanceSqToPoint(n);if(a<e){let l=new X;zp.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Xl=class extends Ti{constructor(t=[],e=or,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_s=class extends Ti{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ir=class extends Ti{constructor(t,e,i=vs,s,r,o,a=_n,l=_n,c,h=ks,f=1){if(h!==ks&&h!==Vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ql=class extends ir{constructor(t,e=vs,i=or,s,r,o=_n,a=_n,l,c=ks){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Yl=class extends Ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Rn=class n extends _e{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,u=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function d(y,g,x,_,S,v,E,M,m,b,L){let A=v/m,N=E/b,k=v/2,F=E/2,H=M/2,K=m+1,st=b+1,B=0,G=0,R=new X;for(let U=0;U<st;U++){let D=U*N-F;for(let V=0;V<K;V++){let it=V*A-k;R[y]=it*_,R[g]=D*S,R[x]=H,c.push(R.x,R.y,R.z),R[y]=0,R[g]=0,R[x]=M>0?1:-1,h.push(R.x,R.y,R.z),f.push(V/m),f.push(1-U/b),B+=1}}for(let U=0;U<b;U++)for(let D=0;D<m;D++){let V=p+D+K*U,it=p+D+K*(U+1),Y=p+(D+1)+K*(U+1),nt=p+(D+1)+K*U;l.push(V,it,nt),l.push(it,Y,nt),G+=6}a.addGroup(u,G,L),u+=G,p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Br=class n extends _e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new X,h=new wt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let u=i+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ri=class n extends _e{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],d=0,y=[],g=i/2,x=0;_(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(u,2));function _(){let v=new X,E=new X,M=0,m=(e-t)/i;for(let b=0;b<=r;b++){let L=[],A=b/r,N=A*(e-t)+t;for(let k=0;k<=s;k++){let F=k/s,H=F*l+a,K=Math.sin(H),st=Math.cos(H);E.x=N*K,E.y=-A*i+g,E.z=N*st,f.push(E.x,E.y,E.z),v.set(K,m,st).normalize(),p.push(v.x,v.y,v.z),u.push(F,1-A),L.push(d++)}y.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let A=y[L][b],N=y[L+1][b],k=y[L+1][b+1],F=y[L][b+1];(t>0||L!==0)&&(h.push(A,N,F),M+=3),(e>0||L!==r-1)&&(h.push(N,k,F),M+=3)}c.addGroup(x,M,0),x+=M}function S(v){let E=d,M=new wt,m=new X,b=0,L=v===!0?t:e,A=v===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,g*A,0),p.push(0,A,0),u.push(.5,.5),d++;let N=d;for(let k=0;k<=s;k++){let H=k/s*l+a,K=Math.cos(H),st=Math.sin(H);m.x=L*st,m.y=g*A,m.z=L*K,f.push(m.x,m.y,m.z),p.push(0,A,0),M.x=K*.5+.5,M.y=st*.5*A+.5,u.push(M.x,M.y),d++}for(let k=0;k<s;k++){let F=E+k,H=N+k;v===!0?h.push(H,H+1,F):h.push(H+1,H,F),b+=3}c.addGroup(x,b,v===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zr=class n extends ri{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zl=class n extends _e{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let S=new X,v=new X,E=new X;for(let M=0;M<e.length;M+=3)u(e[M+0],S),u(e[M+1],v),u(e[M+2],E),l(S,v,E,_)}function l(_,S,v,E){let M=E+1,m=[];for(let b=0;b<=M;b++){m[b]=[];let L=_.clone().lerp(v,b/M),A=S.clone().lerp(v,b/M),N=M-b;for(let k=0;k<=N;k++)k===0&&b===M?m[b][k]=L:m[b][k]=L.clone().lerp(A,k/N)}for(let b=0;b<M;b++)for(let L=0;L<2*(M-b)-1;L++){let A=Math.floor(L/2);L%2===0?(p(m[b][A+1]),p(m[b+1][A]),p(m[b][A])):(p(m[b][A+1]),p(m[b+1][A+1]),p(m[b+1][A]))}}function c(_){let S=new X;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(_),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let _=new X;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let v=g(_)/2/Math.PI+.5,E=x(_)/Math.PI+.5;o.push(v,1-E)}d(),f()}function f(){for(let _=0;_<o.length;_+=6){let S=o[_+0],v=o[_+2],E=o[_+4],M=Math.max(S,v,E),m=Math.min(S,v,E);M>.9&&m<.1&&(S<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function u(_,S){let v=_*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function d(){let _=new X,S=new X,v=new X,E=new X,M=new wt,m=new wt,b=new wt;for(let L=0,A=0;L<r.length;L+=9,A+=6){_.set(r[L+0],r[L+1],r[L+2]),S.set(r[L+3],r[L+4],r[L+5]),v.set(r[L+6],r[L+7],r[L+8]),M.set(o[A+0],o[A+1]),m.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),E.copy(_).add(S).add(v).divideScalar(3);let N=g(E);y(M,A+0,_,N),y(m,A+2,S,N),y(b,A+4,v,N)}}function y(_,S,v,E){E<0&&_.x===1&&(o[S]=_.x-1),v.x===0&&v.z===0&&(o[S]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Qn=class n extends Zl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var qi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,u=(o-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new wt:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new X,s=[],r=[],o=[],a=new X,l=new We;for(let u=0;u<=t;u++){let d=u/t;s[u]=this.getTangentAt(d,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(Se(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,d))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Se(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],u*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ia=class extends qi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new wt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*f+this.aX,c=p*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Au=class extends Ia{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gm(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;p*=h,u*=h,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var px=new X,mx=new X,Lp=new gm,Dp=new gm,Np=new gm,Pa=class extends qi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new X){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(mx.subVectors(s[0],s[1]).add(s[0]),c=mx);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(px.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=px),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),u),y=Math.pow(f.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(h),u);y<1e-4&&(y=1),d<1e-4&&(d=y),g<1e-4&&(g=y),Lp.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,d,y,g),Dp.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,d,y,g),Np.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,d,y,g)}else this.curveType==="catmullrom"&&(Lp.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Dp.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Np.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return i.set(Lp.calc(l),Dp.calc(l),Np.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gx(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function tb(n,t){let e=1-n;return e*e*t}function eb(n,t){return 2*(1-n)*n*t}function nb(n,t){return n*n*t}function Ul(n,t,e,i){return tb(n,t)+eb(n,e)+nb(n,i)}function ib(n,t){let e=1-n;return e*e*e*t}function sb(n,t){let e=1-n;return 3*e*e*n*t}function rb(n,t){return 3*(1-n)*n*n*t}function ob(n,t){return n*n*n*t}function Ol(n,t,e,i,s){return ib(n,t)+sb(n,e)+rb(n,i)+ob(n,s)}var Jl=class extends qi{constructor(t=new wt,e=new wt,i=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new wt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ol(t,s.x,r.x,o.x,a.x),Ol(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ru=class extends qi{constructor(t=new X,e=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ol(t,s.x,r.x,o.x,a.x),Ol(t,s.y,r.y,o.y,a.y),Ol(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kl=class extends qi{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cu=class extends qi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jl=class extends qi{constructor(t=new wt,e=new wt,i=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new wt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ul(t,s.x,r.x,o.x),Ul(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Iu=class extends qi{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ul(t,s.x,r.x,o.x),Ul(t,s.y,r.y,o.y),Ul(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ql=class extends qi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(gx(a,l.x,c.x,h.x,f.x),gx(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},Hp=Object.freeze({__proto__:null,ArcCurve:Au,CatmullRomCurve3:Pa,CubicBezierCurve:Jl,CubicBezierCurve3:Ru,EllipseCurve:Ia,LineCurve:Kl,LineCurve3:Cu,QuadraticBezierCurve:jl,QuadraticBezierCurve3:Iu,SplineCurve:Ql}),Pu=class extends qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hp[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Hp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},tc=class extends Pu{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Kl(this.currentPoint.clone(),new wt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new jl(this.currentPoint.clone(),new wt(t,e),new wt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Jl(this.currentPoint.clone(),new wt(t,e),new wt(i,s),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ql(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Ia(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Fi=class extends tc{constructor(t){super(t),this.uuid=lr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new tc().fromJSON(s))}return this}};function ab(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=uy(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=fb(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let p=e;p<s;p+=e){let u=n[p],d=n[p+1];u<a&&(a=u),d<l&&(l=d),u>h&&(h=u),d>f&&(f=d)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return ec(r,o,e,a,l,c,0),o}function uy(n,t,e,i,s){let r;if(s===Sb(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=xx(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=xx(o/i|0,n[o],n[o+1],r);return r&&La(r,r.next)&&(ic(r),r=r.next),r}function go(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(La(e,e.next)||yn(e.prev,e,e.next)===0)){if(ic(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ec(n,t,e,i,s,r,o){if(!n)return;!o&&r&&xb(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?cb(n,i,s,r):lb(n)){t.push(l.i,n.i,c.i),ic(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=hb(go(n),t),ec(n,t,e,i,s,r,2)):o===2&&ub(n,t,e,i,s,r):ec(go(n),t,e,i,s,r,1);break}}}function lb(n){let t=n.prev,e=n,i=n.next;if(yn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),p=Math.max(s,r,o),u=Math.max(a,l,c),d=i.next;for(;d!==t;){if(d.x>=h&&d.x<=p&&d.y>=f&&d.y<=u&&Ll(s,a,r,l,o,c,d.x,d.y)&&yn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function cb(n,t,e,i){let s=n.prev,r=n,o=n.next;if(yn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,p=o.y,u=Math.min(a,l,c),d=Math.min(h,f,p),y=Math.max(a,l,c),g=Math.max(h,f,p),x=Gp(u,d,t,e,i),_=Gp(y,g,t,e,i),S=n.prevZ,v=n.nextZ;for(;S&&S.z>=x&&v&&v.z<=_;){if(S.x>=u&&S.x<=y&&S.y>=d&&S.y<=g&&S!==s&&S!==o&&Ll(a,h,l,f,c,p,S.x,S.y)&&yn(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=u&&v.x<=y&&v.y>=d&&v.y<=g&&v!==s&&v!==o&&Ll(a,h,l,f,c,p,v.x,v.y)&&yn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=x;){if(S.x>=u&&S.x<=y&&S.y>=d&&S.y<=g&&S!==s&&S!==o&&Ll(a,h,l,f,c,p,S.x,S.y)&&yn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=_;){if(v.x>=u&&v.x<=y&&v.y>=d&&v.y<=g&&v!==s&&v!==o&&Ll(a,h,l,f,c,p,v.x,v.y)&&yn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function hb(n,t){let e=n;do{let i=e.prev,s=e.next.next;!La(i,s)&&dy(i,e,e.next,s)&&nc(i,s)&&nc(s,i)&&(t.push(i.i,e.i,s.i),ic(e),ic(e.next),e=n=s),e=e.next}while(e!==n);return go(e)}function ub(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vb(o,a)){let l=py(o,a);o=go(o,o.next),l=go(l,l.next),ec(o,t,e,i,s,r,0),ec(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function fb(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=uy(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(_b(c))}s.sort(db);for(let r=0;r<s.length;r++)e=pb(s[r],e);return e}function db(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function pb(n,t){let e=mb(n,t);if(!e)return t;let i=py(e,n);return go(i,i.next),go(e,e.next)}function mb(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(La(n,e))return e;do{if(La(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&fy(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);nc(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&gb(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function gb(n,t){return yn(n.prev,n,t.prev)<0&&yn(t.next,n,n.next)<0}function xb(n,t,e,i){let s=n;do s.z===0&&(s.z=Gp(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,yb(s)}function yb(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Gp(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function _b(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function fy(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ll(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&fy(n,t,e,i,s,r,o,a)}function vb(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Mb(n,t)&&(nc(n,t)&&nc(t,n)&&bb(n,t)&&(yn(n.prev,n,t.prev)||yn(n,t.prev,t))||La(n,t)&&yn(n.prev,n,n.next)>0&&yn(t.prev,t,t.next)>0)}function yn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function La(n,t){return n.x===t.x&&n.y===t.y}function dy(n,t,e,i){let s=su(yn(n,t,e)),r=su(yn(n,t,i)),o=su(yn(e,i,n)),a=su(yn(e,i,t));return!!(s!==r&&o!==a||s===0&&iu(n,e,t)||r===0&&iu(n,i,t)||o===0&&iu(e,n,i)||a===0&&iu(e,t,i))}function iu(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function su(n){return n>0?1:n<0?-1:0}function Mb(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&dy(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function nc(n,t){return yn(n.prev,n,n.next)<0?yn(n,t,n.next)>=0&&yn(n,n.prev,t)>=0:yn(n,t,n.prev)<0||yn(n,n.next,t)<0}function bb(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function py(n,t){let e=Vp(n.i,n.x,n.y),i=Vp(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function xx(n,t,e,i){let s=Vp(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ic(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vp(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sb(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Wp=class{static triangulate(t,e,i=2){return ab(t,e,i)}},Fs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];yx(t),_x(i,t);let o=t.length;e.forEach(yx);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,_x(i,e[l]);let a=Wp.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function yx(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function _x(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var sr=class n extends _e{constructor(t=new Fi([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:wb,S,v=!1,E,M,m,b;if(x){S=x.getSpacedPoints(h),v=!0,p=!1;let gt=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,gt),M=new X,m=new X,b=new X}p||(g=0,u=0,d=0,y=0);let L=a.extractPoints(c),A=L.shape,N=L.holes;!Fs.isClockWise(A)&&(A=A.reverse());for(let gt=0,Dt=N.length;gt<Dt;gt++){let Lt=N[gt];Fs.isClockWise(Lt)&&(N[gt]=Lt.reverse())}function F(gt){let Lt=10000000000000001e-36,qt=gt[0];for(let Ot=1;Ot<=gt.length;Ot++){let ie=Ot%gt.length,Gt=gt[ie],ne=Gt.x-qt.x,be=Gt.y-qt.y,Me=ne*ne+be*be,Q=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(qt.x),Math.abs(qt.y)),ze=Lt*Q*Q;if(Me<=ze){gt.splice(ie,1),Ot--;continue}qt=Gt}}F(A),N.forEach(F);let H=N.length,K=A;for(let gt=0;gt<H;gt++){let Dt=N[gt];A=A.concat(Dt)}function st(gt,Dt,Lt){return Dt||ce("ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(Dt,Lt)}let B=A.length;function G(gt,Dt,Lt){let qt,Ot,ie,Gt=gt.x-Dt.x,ne=gt.y-Dt.y,be=Lt.x-gt.x,Me=Lt.y-gt.y,Q=Gt*Gt+ne*ne,ze=Gt*Me-ne*be;if(Math.abs(ze)>Number.EPSILON){let ye=Math.sqrt(Q),Ge=Math.sqrt(be*be+Me*Me),$=Dt.x-ne/ye,xt=Dt.y+Gt/ye,lt=Lt.x-Me/Ge,vt=Lt.y+be/Ge,I=((lt-$)*Me-(vt-xt)*be)/(Gt*Me-ne*be);qt=$+Gt*I-gt.x,Ot=xt+ne*I-gt.y;let T=qt*qt+Ot*Ot;if(T<=2)return new wt(qt,Ot);ie=Math.sqrt(T/2)}else{let ye=!1;Gt>Number.EPSILON?be>Number.EPSILON&&(ye=!0):Gt<-Number.EPSILON?be<-Number.EPSILON&&(ye=!0):Math.sign(ne)===Math.sign(Me)&&(ye=!0),ye?(qt=-ne,Ot=Gt,ie=Math.sqrt(Q)):(qt=Gt,Ot=ne,ie=Math.sqrt(Q/2))}return new wt(qt/ie,Ot/ie)}let R=[];for(let gt=0,Dt=K.length,Lt=Dt-1,qt=gt+1;gt<Dt;gt++,Lt++,qt++)Lt===Dt&&(Lt=0),qt===Dt&&(qt=0),R[gt]=G(K[gt],K[Lt],K[qt]);let U=[],D,V=R.concat();for(let gt=0,Dt=H;gt<Dt;gt++){let Lt=N[gt];D=[];for(let qt=0,Ot=Lt.length,ie=Ot-1,Gt=qt+1;qt<Ot;qt++,ie++,Gt++)ie===Ot&&(ie=0),Gt===Ot&&(Gt=0),D[qt]=G(Lt[qt],Lt[ie],Lt[Gt]);U.push(D),V=V.concat(D)}let it;if(g===0)it=Fs.triangulateShape(K,N);else{let gt=[],Dt=[];for(let Lt=0;Lt<g;Lt++){let qt=Lt/g,Ot=u*Math.cos(qt*Math.PI/2),ie=d*Math.sin(qt*Math.PI/2)+y;for(let Gt=0,ne=K.length;Gt<ne;Gt++){let be=st(K[Gt],R[Gt],ie);Et(be.x,be.y,-Ot),qt===0&&gt.push(be)}for(let Gt=0,ne=H;Gt<ne;Gt++){let be=N[Gt];D=U[Gt];let Me=[];for(let Q=0,ze=be.length;Q<ze;Q++){let ye=st(be[Q],D[Q],ie);Et(ye.x,ye.y,-Ot),qt===0&&Me.push(ye)}qt===0&&Dt.push(Me)}}it=Fs.triangulateShape(gt,Dt)}let Y=it.length,nt=d+y;for(let gt=0;gt<B;gt++){let Dt=p?st(A[gt],V[gt],nt):A[gt];v?(m.copy(E.normals[0]).multiplyScalar(Dt.x),M.copy(E.binormals[0]).multiplyScalar(Dt.y),b.copy(S[0]).add(m).add(M),Et(b.x,b.y,b.z)):Et(Dt.x,Dt.y,0)}for(let gt=1;gt<=h;gt++)for(let Dt=0;Dt<B;Dt++){let Lt=p?st(A[Dt],V[Dt],nt):A[Dt];v?(m.copy(E.normals[gt]).multiplyScalar(Lt.x),M.copy(E.binormals[gt]).multiplyScalar(Lt.y),b.copy(S[gt]).add(m).add(M),Et(b.x,b.y,b.z)):Et(Lt.x,Lt.y,f/h*gt)}for(let gt=g-1;gt>=0;gt--){let Dt=gt/g,Lt=u*Math.cos(Dt*Math.PI/2),qt=d*Math.sin(Dt*Math.PI/2)+y;for(let Ot=0,ie=K.length;Ot<ie;Ot++){let Gt=st(K[Ot],R[Ot],qt);Et(Gt.x,Gt.y,f+Lt)}for(let Ot=0,ie=N.length;Ot<ie;Ot++){let Gt=N[Ot];D=U[Ot];for(let ne=0,be=Gt.length;ne<be;ne++){let Me=st(Gt[ne],D[ne],qt);v?Et(Me.x,Me.y+S[h-1].y,S[h-1].x+Lt):Et(Me.x,Me.y,f+Lt)}}}dt(),ot();function dt(){let gt=s.length/3;if(p){let Dt=0,Lt=B*Dt;for(let qt=0;qt<Y;qt++){let Ot=it[qt];Bt(Ot[2]+Lt,Ot[1]+Lt,Ot[0]+Lt)}Dt=h+g*2,Lt=B*Dt;for(let qt=0;qt<Y;qt++){let Ot=it[qt];Bt(Ot[0]+Lt,Ot[1]+Lt,Ot[2]+Lt)}}else{for(let Dt=0;Dt<Y;Dt++){let Lt=it[Dt];Bt(Lt[2],Lt[1],Lt[0])}for(let Dt=0;Dt<Y;Dt++){let Lt=it[Dt];Bt(Lt[0]+B*h,Lt[1]+B*h,Lt[2]+B*h)}}i.addGroup(gt,s.length/3-gt,0)}function ot(){let gt=s.length/3,Dt=0;ut(K,Dt),Dt+=K.length;for(let Lt=0,qt=N.length;Lt<qt;Lt++){let Ot=N[Lt];ut(Ot,Dt),Dt+=Ot.length}i.addGroup(gt,s.length/3-gt,1)}function ut(gt,Dt){let Lt=gt.length;for(;--Lt>=0;){let qt=Lt,Ot=Lt-1;Ot<0&&(Ot=gt.length-1);for(let ie=0,Gt=h+g*2;ie<Gt;ie++){let ne=B*ie,be=B*(ie+1),Me=Dt+qt+ne,Q=Dt+Ot+ne,ze=Dt+Ot+be,ye=Dt+qt+be;Ut(Me,Q,ze,ye)}}}function Et(gt,Dt,Lt){l.push(gt),l.push(Dt),l.push(Lt)}function Bt(gt,Dt,Lt){Xt(gt),Xt(Dt),Xt(Lt);let qt=s.length/3,Ot=_.generateTopUV(i,s,qt-3,qt-2,qt-1);me(Ot[0]),me(Ot[1]),me(Ot[2])}function Ut(gt,Dt,Lt,qt){Xt(gt),Xt(Dt),Xt(qt),Xt(Dt),Xt(Lt),Xt(qt);let Ot=s.length/3,ie=_.generateSideWallUV(i,s,Ot-6,Ot-3,Ot-2,Ot-1);me(ie[0]),me(ie[1]),me(ie[3]),me(ie[1]),me(ie[2]),me(ie[3])}function Xt(gt){s.push(l[gt*3+0]),s.push(l[gt*3+1]),s.push(l[gt*3+2])}function me(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Eb(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Hp[s.type]().fromJSON(s)),new n(i,t.options)}},wb={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new wt(r,o),new wt(a,l),new wt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],p=t[s*3],u=t[s*3+1],d=t[s*3+2],y=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new wt(o,1-l),new wt(c,1-f),new wt(p,1-d),new wt(y,1-x)]:[new wt(a,1-l),new wt(h,1-f),new wt(u,1-d),new wt(g,1-x)]}};function Eb(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ss=class n extends Zl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},sc=class n extends _e{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Se(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new X,p=new wt,u=new X,d=new X,y=new X,g=0,x=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,u.x=x*1,u.y=-g,u.z=x*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,u.x=x*1,u.y=-g,u.z=x*0,d.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(d)}for(let _=0;_<=e;_++){let S=i+_*h*s,v=Math.sin(S),E=Math.cos(S);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*v,f.y=t[M].y,f.z=t[M].x*E,o.push(f.x,f.y,f.z),p.x=_/e,p.y=M/(t.length-1),a.push(p.x,p.y);let m=l[3*M+0]*v,b=l[3*M+1],L=l[3*M+0]*E;c.push(m,b,L)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){let v=S+_*t.length,E=v,M=v+t.length,m=v+t.length+1,b=v+1;r.push(E,M,b),r.push(m,b,M)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Hn=class n extends _e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,p=e/l,u=[],d=[],y=[],g=[];for(let x=0;x<h;x++){let _=x*p-o;for(let S=0;S<c;S++){let v=S*f-r;d.push(v,-_,0),y.push(0,0,1),g.push(S/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let S=_+c*x,v=_+c*(x+1),E=_+1+c*(x+1),M=_+1+c*x;u.push(S,v,M),u.push(v,E,M)}this.setIndex(u),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(y,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},rc=class n extends _e{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,p=(e-t)/s,u=new X,d=new wt;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let x=r+g/i*o;u.x=f*Math.cos(x),u.y=f*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),d.x=(u.x/e+1)/2,d.y=(u.y/e+1)/2,h.push(d.x,d.y)}f+=p}for(let y=0;y<s;y++){let g=y*(i+1);for(let x=0;x<i;x++){let _=x+g,S=_,v=_+i+1,E=_+i+2,M=_+1;a.push(S,v,M),a.push(v,E,M)}}this.setIndex(a),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xo=class n extends _e{constructor(t=new Fi([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(o,2));function c(h){let f=s.length/3,p=h.extractPoints(e),u=p.shape,d=p.holes;Fs.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,x=d.length;g<x;g++){let _=d[g];Fs.isClockWise(_)===!0&&(d[g]=_.reverse())}let y=Fs.triangulateShape(u,d);for(let g=0,x=d.length;g<x;g++){let _=d[g];u=u.concat(_)}for(let g=0,x=u.length;g<x;g++){let _=u[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,x=y.length;g<x;g++){let _=y[g],S=_[0]+f,v=_[1]+f,E=_[2]+f;i.push(S,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Tb(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Tb(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Cn=class n extends _e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new X,p=new X,u=[],d=[],y=[],g=[];for(let x=0;x<=i;x++){let _=[],S=x/i,v=o+S*a,E=t*Math.cos(v),M=Math.sqrt(t*t-E*E),m=0;x===0&&o===0?m=.5/e:x===i&&l===Math.PI&&(m=-.5/e);for(let b=0;b<=e;b++){let L=b/e,A=s+L*r;f.x=-M*Math.cos(A),f.y=E,f.z=M*Math.sin(A),d.push(f.x,f.y,f.z),p.copy(f).normalize(),y.push(p.x,p.y,p.z),g.push(L+m,1-S),_.push(c++)}h.push(_)}for(let x=0;x<i;x++)for(let _=0;_<e;_++){let S=h[x][_+1],v=h[x][_],E=h[x+1][_],M=h[x+1][_+1];(x!==0||o>0)&&u.push(S,v,M),(x!==i-1||l<Math.PI)&&u.push(v,E,M)}this.setIndex(u),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(y,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Gn=class n extends _e{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],p=new X,u=new X,d=new X;for(let y=0;y<=i;y++){let g=o+y/i*a;for(let x=0;x<=s;x++){let _=x/s*r;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),f.push(x/s),f.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,_=(s+1)*(y-1)+g-1,S=(s+1)*(y-1)+g,v=(s+1)*y+g;l.push(x,_,v),l.push(_,S,v)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function To(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(vx(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(vx(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function _i(n){let t={};for(let e=0;e<n.length;e++){let i=To(n[e]);for(let s in i)t[s]=i[s]}return t}function vx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ab(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function xm(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var cr={clone:To,merge:_i},Rb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rb,this.fragmentShader=Cb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=To(t.uniforms),this.uniformsGroups=Ab(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new At().setHex(s.value);break;case"v2":this.uniforms[i].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new an().fromArray(s.value);break;case"m3":this.uniforms[i].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new We().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Da=class extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ki=class extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},oc=class extends ki{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},yo=class extends Xi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new At(16777215),this.specular=new At(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=mc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var yi=class extends Xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=mc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Lu=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Du=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ga(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ru(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Hr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nu=class extends Hr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fp,endingEnd:Fp}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kp:r=t,a=2*e-i;break;case Bp:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case kp:o=t,l=2*i-e;break;case Bp:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,d=(i-e)/(s-e),y=d*d,g=y*d,x=-p*g+2*p*y-p*d,_=(1+p)*g+(-1.5-2*p)*y+(-.5+p)*d+1,S=(-1-u)*g+(1.5+u)*y+.5*d,v=u*g-u*y;for(let E=0;E!==a;++E)r[E]=x*o[h+E]+_*o[c+E]+S*o[l+E]+v*o[f+E];return r}},Uu=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},Ou=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fu=class extends Hr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(i-e)/(s-e),y=1-d;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*d;return r}let p=a*2,u=t-1;for(let d=0;d!==a;++d){let y=o[c+d],g=o[l+d],x=u*p+d*2,_=f[x],S=f[x+1],v=t*p+d*2,E=h[v],M=h[v+1],m=Pb(i,e,_,E,s);r[d]=my(m,y,S,M,g)}return r}};function my(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Ib(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Pb(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=my(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Ib(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Yi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ga(e,this.TimeBufferType),this.values=ga(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ga(t.times,Array),values:ga(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ru(t.settings)&&(i.settings={inTangents:ga(t.settings.inTangents,Array),outTangents:ga(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ou(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fl:e=this.InterpolantFactoryMethodDiscrete;break;case _u:e=this.InterpolantFactoryMethodLinear;break;case cu:e=this.InterpolantFactoryMethodSmooth;break;case Op:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ae("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fl;case this.InterpolantFactoryMethodLinear:return _u;case this.InterpolantFactoryMethodSmooth:return cu;case this.InterpolantFactoryMethodBezier:return Op}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ru(this.settings)&&(Mx(this.settings.inTangents,t),Mx(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ru(this.settings)&&(bx(this.settings.inTangents,t),bx(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ce("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&yM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cu,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,p=f-i,u=f+i;for(let d=0;d!==i;++d){let y=e[f+d];if(y!==e[p+d]||y!==e[u+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,p=o*i;for(let u=0;u!==i;++u)e[p+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ru(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mx(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function bx(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Yi.prototype.ValueTypeName="";Yi.prototype.TimeBufferType=Float32Array;Yi.prototype.ValueBufferType=Float32Array;Yi.prototype.DefaultInterpolation=_u;var Gr=class extends Yi{constructor(t,e,i){super(t,e,i)}};Gr.prototype.ValueTypeName="bool";Gr.prototype.ValueBufferType=Array;Gr.prototype.DefaultInterpolation=Fl;Gr.prototype.InterpolantFactoryMethodLinear=void 0;Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var ku=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}};ku.prototype.ValueTypeName="color";var Bu=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}};Bu.prototype.ValueTypeName="number";var zu=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ui.slerpFlat(r,0,o,c-a,o,c,l);return r}},ac=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new zu(this.times,this.values,this.getValueSize(),t)}};ac.prototype.ValueTypeName="quaternion";ac.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends Yi{constructor(t,e,i){super(t,e,i)}};Vr.prototype.ValueTypeName="string";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=Fl;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hu=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}};Hu.prototype.ValueTypeName="vector";var Gu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],d=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gy=new Gu,Vu=class{constructor(t){this.manager=t!==void 0?t:gy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vu.DEFAULT_MATERIAL_NAME="__DEFAULT";var _o=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},lc=class extends _o{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Up=new We,Sx=new X,wx=new X,cc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=Bi,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sx.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sx),wx.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wx),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Up.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Up,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ma||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Up)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ou=new X,au=new Ui,Us=new X,hc=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=ns,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ou,au,Us),Us.x===1&&Us.y===1&&Us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ou,au,Us.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ou,au,Us),Us.x===1&&Us.y===1&&Us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ou,au,Us.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Dr=new X,Ex=new wt,Tx=new wt,gi=class extends hc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Dr.x,Dr.y).multiplyScalar(-t/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Dr.x,Dr.y).multiplyScalar(-t/Dr.z)}getViewSize(t,e){return this.getViewBounds(t,Ex,Tx),e.subVectors(Tx,Ex)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$p=class extends cc{constructor(){super(new gi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=uo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},uc=class extends _o{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new $p}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var vo=class extends hc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xp=class extends cc{constructor(){super(new vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fc=class extends _o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Xp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},dc=class extends _o{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var xa=-90,ya=1,Na=class extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gi(xa,ya,t,e);s.layers=this.layers,this.add(s);let r=new gi(xa,ya,t,e);r.layers=this.layers,this.add(r);let o=new gi(xa,ya,t,e);o.layers=this.layers,this.add(o);let a=new gi(xa,ya,t,e);a.layers=this.layers,this.add(a);let l=new gi(xa,ya,t,e);l.layers=this.layers,this.add(l);let c=new gi(xa,ya,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ns)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ma)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Wu=class extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},pc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Lb.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Lb(){this._document.hidden===!1&&this.reset()}var ym="\\[\\]\\.:\\/",Db=new RegExp("["+ym+"]","g"),_m="[^"+ym+"]",Nb="[^"+ym.replace("\\.","")+"]",Ub=/((?:WC+[\/:])*)/.source.replace("WC",_m),Ob=/(WCOD+)?/.source.replace("WCOD",Nb),Fb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_m),kb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_m),Bb=new RegExp("^"+Ub+Ob+Fb+kb+"$"),zb=["material","materials","bones","map"],lu=["__proto__","constructor","prototype"],qp=class{constructor(t,e,i){let s=i||pn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},pn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Db,"")}static parseTrackName(t){let e=Bb.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(lu.includes(i)||lu.includes(e.objectIndex)||lu.includes(s)||lu.includes(r)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pn.Composite=qp;pn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pn.prototype.GetterByBindingType=[pn.prototype._getValue_direct,pn.prototype._getValue_array,pn.prototype._getValue_arrayElement,pn.prototype._getValue_toArray];pn.prototype.SetterByBindingTypeAndVersioning=[[pn.prototype._setValue_direct,pn.prototype._setValue_direct_setNeedsUpdate,pn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_array,pn.prototype._setValue_array_setNeedsUpdate,pn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_arrayElement,pn.prototype._setValue_arrayElement_setNeedsUpdate,pn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_fromArray,pn.prototype._setValue_fromArray_setNeedsUpdate,pn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z3=new Float32Array(1);var Yp=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function vm(n,t,e,i){let s=Hb(i);switch(e){case om:return n*t;case Zu:return n*t/s.components*s.byteLength;case Ju:return n*t/s.components*s.byteLength;case qr:return n*t*2/s.components*s.byteLength;case Ku:return n*t*2/s.components*s.byteLength;case am:return n*t*3/s.components*s.byteLength;case Ms:return n*t*4/s.components*s.byteLength;case ju:return n*t*4/s.components*s.byteLength;case wc:case Ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Tc:case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tf:case nf:return Math.max(n,16)*Math.max(t,8)/4;case Qu:case ef:return Math.max(n,8)*Math.max(t,8)/2;case sf:case rf:case af:case lf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case of:case Rc:case cf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uf:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ff:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case df:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case mf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case xf:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _f:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case vf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Mf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case bf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Sf:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case wf:case Ef:case Tf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Af:case Rf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Cc:case Cf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hb(n){switch(n){case Bi:case nm:return{byteLength:1,components:1};case Oa:case im:case Wn:return{byteLength:2,components:1};case qu:case Yu:return{byteLength:2,components:4};case vs:case Xu:case Ri:return{byteLength:4,components:1};case sm:case rm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ky(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Xb(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,p=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let f=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,f);else{p.sort(s);let u=0;for(let d=1;d<p.length;d++){let y=p[u],g=p[d];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++u,p[u]=g)}p.length=u+1;for(let d=0,y=p.length;d<y;d++){let g=p[d];n.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var qb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yb=`#ifdef USE_ALPHAHASH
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
#endif`,Zb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qb=`#ifdef USE_AOMAP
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
#endif`,tS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eS=`#ifdef USE_BATCHING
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
#endif`,nS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oS=`#ifdef USE_IRIDESCENCE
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
#endif`,aS=`#ifdef USE_BUMPMAP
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
#endif`,lS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gS=`#define PI 3.141592653589793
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
} // validated`,xS=`vec3 transformedNormal = objectNormal;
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
#endif`,yS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_S=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,MS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bS="gl_FragColor = linearToOutputTexel( gl_FragColor );",SS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wS=`#ifdef USE_ENVMAP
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
#endif`,ES=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,TS=`#ifdef USE_ENVMAP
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
#endif`,AS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,RS=`#ifdef USE_ENVMAP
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
#endif`,CS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,IS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,PS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,LS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DS=`#ifdef USE_GRADIENTMAP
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
}`,NS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,US=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,OS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,FS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kS=`#ifdef USE_ANISOTROPY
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
#endif`,BS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,HS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,VS=`PhysicalMaterial material;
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
#endif`,WS=`uniform sampler2D dfgLUT;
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
}`,$S=`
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
#endif`,XS=`#if defined( RE_IndirectDiffuse )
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
#endif`,qS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ZS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ew=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nw=`#if defined( USE_POINTS_UV )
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
#endif`,iw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ow=`#if defined( USE_MORPHCOLORS )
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
#endif`,aw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lw=`#ifdef USE_MORPHTARGETS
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
#endif`,cw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mw=`#ifdef USE_NORMALMAP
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
#endif`,gw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_w=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ww=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ew=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Aw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pw=`float getShadowMask() {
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
}`,Lw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dw=`#ifdef USE_SKINNING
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
#endif`,Nw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uw=`#ifdef USE_SKINNING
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
#endif`,Ow=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zw=`#ifdef USE_TRANSMISSION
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
#endif`,Hw=`#ifdef USE_TRANSMISSION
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
#endif`,Gw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ww=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$w=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qw=`uniform sampler2D t2D;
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
}`,Yw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zw=`uniform float backgroundBlurriness;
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
}`,Jw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jw=`#include <common>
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
}`,Qw=`#if DEPTH_PACKING == 3200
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
}`,tE=`#define DISTANCE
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
}`,eE=`#define DISTANCE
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
}`,nE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sE=`uniform float scale;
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
}`,rE=`uniform vec3 diffuse;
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
}`,oE=`#include <common>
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
}`,aE=`uniform vec3 diffuse;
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
}`,lE=`#define LAMBERT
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
}`,cE=`#define LAMBERT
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
}`,hE=`#define MATCAP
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
}`,uE=`#define MATCAP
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
}`,fE=`#define NORMAL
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
}`,dE=`#define NORMAL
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
}`,pE=`#define PHONG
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
}`,mE=`#define PHONG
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
}`,gE=`#define STANDARD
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
}`,xE=`#define STANDARD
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
}`,yE=`#define TOON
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
}`,_E=`#define TOON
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
}`,vE=`uniform float size;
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
}`,ME=`uniform vec3 diffuse;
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
}`,bE=`#include <common>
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
}`,SE=`uniform vec3 color;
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
}`,wE=`uniform float rotation;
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
}`,EE=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:qb,alphahash_pars_fragment:Yb,alphamap_fragment:Zb,alphamap_pars_fragment:Jb,alphatest_fragment:Kb,alphatest_pars_fragment:jb,aomap_fragment:Qb,aomap_pars_fragment:tS,batching_pars_vertex:eS,batching_vertex:nS,begin_vertex:iS,beginnormal_vertex:sS,bsdfs:rS,iridescence_fragment:oS,bumpmap_pars_fragment:aS,clipping_planes_fragment:lS,clipping_planes_pars_fragment:cS,clipping_planes_pars_vertex:hS,clipping_planes_vertex:uS,color_fragment:fS,color_pars_fragment:dS,color_pars_vertex:pS,color_vertex:mS,common:gS,defaultnormal_vertex:xS,displacementmap_pars_vertex:yS,displacementmap_vertex:_S,emissivemap_fragment:vS,emissivemap_pars_fragment:MS,colorspace_fragment:bS,colorspace_pars_fragment:SS,envmap_fragment:wS,envmap_common_pars_fragment:ES,envmap_pars_fragment:TS,envmap_pars_vertex:AS,envmap_physical_pars_fragment:kS,envmap_vertex:RS,fog_vertex:CS,fog_pars_vertex:IS,fog_fragment:PS,fog_pars_fragment:LS,gradientmap_pars_fragment:DS,lightmap_pars_fragment:NS,lights_lambert_fragment:US,lights_lambert_pars_fragment:OS,lights_pars_begin:FS,lights_toon_fragment:BS,lights_toon_pars_fragment:zS,lights_phong_fragment:HS,lights_phong_pars_fragment:GS,lights_physical_fragment:VS,lights_physical_pars_fragment:WS,lights_fragment_begin:$S,lights_fragment_maps:XS,lights_fragment_end:qS,lightprobes_pars_fragment:YS,logdepthbuf_fragment:ZS,logdepthbuf_pars_fragment:JS,logdepthbuf_pars_vertex:KS,logdepthbuf_vertex:jS,map_fragment:QS,map_pars_fragment:tw,map_particle_fragment:ew,map_particle_pars_fragment:nw,metalnessmap_fragment:iw,metalnessmap_pars_fragment:sw,morphinstance_vertex:rw,morphcolor_vertex:ow,morphnormal_vertex:aw,morphtarget_pars_vertex:lw,morphtarget_vertex:cw,normal_fragment_begin:hw,normal_fragment_maps:uw,normal_pars_fragment:fw,normal_pars_vertex:dw,normal_vertex:pw,normalmap_pars_fragment:mw,clearcoat_normal_fragment_begin:gw,clearcoat_normal_fragment_maps:xw,clearcoat_pars_fragment:yw,iridescence_pars_fragment:_w,opaque_fragment:vw,packing:Mw,premultiplied_alpha_fragment:bw,project_vertex:Sw,dithering_fragment:ww,dithering_pars_fragment:Ew,roughnessmap_fragment:Tw,roughnessmap_pars_fragment:Aw,shadowmap_pars_fragment:Rw,shadowmap_pars_vertex:Cw,shadowmap_vertex:Iw,shadowmask_pars_fragment:Pw,skinbase_vertex:Lw,skinning_pars_vertex:Dw,skinning_vertex:Nw,skinnormal_vertex:Uw,specularmap_fragment:Ow,specularmap_pars_fragment:Fw,tonemapping_fragment:kw,tonemapping_pars_fragment:Bw,transmission_fragment:zw,transmission_pars_fragment:Hw,uv_pars_fragment:Gw,uv_pars_vertex:Vw,uv_vertex:Ww,worldpos_vertex:$w,background_vert:Xw,background_frag:qw,backgroundCube_vert:Yw,backgroundCube_frag:Zw,cube_vert:Jw,cube_frag:Kw,depth_vert:jw,depth_frag:Qw,distance_vert:tE,distance_frag:eE,equirect_vert:nE,equirect_frag:iE,linedashed_vert:sE,linedashed_frag:rE,meshbasic_vert:oE,meshbasic_frag:aE,meshlambert_vert:lE,meshlambert_frag:cE,meshmatcap_vert:hE,meshmatcap_frag:uE,meshnormal_vert:fE,meshnormal_frag:dE,meshphong_vert:pE,meshphong_frag:mE,meshphysical_vert:gE,meshphysical_frag:xE,meshtoon_vert:yE,meshtoon_frag:_E,points_vert:vE,points_frag:ME,shadow_vert:bE,shadow_frag:SE,sprite_vert:wE,sprite_frag:EE},Dc=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:To(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:rr});r.uniforms.tEquirect.value=e;let o=new Kt(s,r),a=e.minFilter;return e.minFilter===wo&&(e.minFilter=Ei),new Na(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Df=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Na(1,10,null),this._boxMesh=new Kt(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===or||t.mapping===Xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=yy(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xy(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xy(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nf(n,t,e){return new Dc(n,{minFilter:wo,generateMipmaps:t,type:Wn,colorSpace:kl,depthBuffer:e})}function Ha(n,t,e){return new ti({name:n,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:In,blending:rr,depthTest:!1,depthWrite:!1})}function xy(n){return Ha(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yy(n){return Ha(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var TE=256,_y=256,AE=512,Sm=class{constructor(t){this._cubeMapGenerator=new Df(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ic(6/r),16),TE),a=Math.min(2*o,_y),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Nf(o,!1,!1),i.texture.minFilter=Ei);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=RE());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(f.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===or||t.mapping===Xr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ic(s),_y),AE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nf(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function RE(){return Ha("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Wt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},$s={basic:{uniforms:_i([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:_i([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:_i([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:_i([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:_i([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new At(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:_i([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:_i([Wt.points,Wt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:_i([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:_i([Wt.common,Wt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:_i([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:_i([Wt.sprite,Wt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:_i([Wt.common,Wt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:_i([Wt.lights,Wt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};$s.physical={uniforms:_i([$s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var Pf={r:0,b:0,g:0},CE=new We,By=new xe;By.set(-1,0,0,0,1,0,0,0,1);function IE(n,t,e,i,s,r){let o=new At(0),a=s===!0?0:1,l,c,h=null,f=0,p=null,u=new WeakMap,d=null;function y(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let m=M.mapping;(m===or||m===Xr||m===bc||m===Sc)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=t.get(M)}return M}function g(E){let M=E.background,m=u.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},u.set(E,m));let b=E.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==b){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;d===null&&(d=new Sm(n)),m.renderTarget=d.fromTexture(M,b,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function x(E){let M=!1,m=y(E);m===null?S(o,a):m&&m.isColor&&(S(m,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,M){let m=y(M);m&&m.isCubeTexture?(c===void 0&&(c=new Kt(new Rn(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:To($s.backgroundCube.uniforms),vertexShader:$s.backgroundCube.vertexShader,fragmentShader:$s.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(CE.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(By),c.material.toneMapped=De.getTransfer(m.colorSpace)!==qe,(h!==m||f!==m.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Kt(new Hn(2,2),new ti({name:"BackgroundMaterial",uniforms:To($s.background.uniforms),vertexShader:$s.background.vertexShader,fragmentShader:$s.background.fragmentShader,side:Wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=De.getTransfer(m.colorSpace)!==qe,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,p=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,M){E.getRGB(Pf,xm(n)),e.buffers.color.setClear(Pf.r,Pf.g,Pf.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,S(o,a)},render:x,addToRenderList:_,dispose:v}}function PE(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(N,k,F,H,K){let st=!1,B=f(N,H,F,k);r!==B&&(r=B,c(r.object)),st=u(N,H,F,K),st&&d(N,H,F,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,v(N,k,F,H),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function f(N,k,F,H){let K=H.wireframe===!0,st=i[k.id];st===void 0&&(st={},i[k.id]=st);let B=N.isInstancedMesh===!0?N.id:0,G=st[B];G===void 0&&(G={},st[B]=G);let R=G[F.id];R===void 0&&(R={},G[F.id]=R);let U=R[K];return U===void 0&&(U=p(l()),R[K]=U),U}function p(N){let k=[],F=[],H=[];for(let K=0;K<e;K++)k[K]=0,F[K]=0,H[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:H,object:N,attributes:{},index:null}}function u(N,k,F,H){let K=r.attributes,st=k.attributes,B=0,G=F.getAttributes();for(let R in G)if(G[R].location>=0){let D=K[R],V=st[R];if(V===void 0&&(R==="instanceMatrix"&&N.instanceMatrix&&(V=N.instanceMatrix),R==="instanceColor"&&N.instanceColor&&(V=N.instanceColor)),D===void 0||D.attribute!==V||V&&D.data!==V.data)return!0;B++}return r.attributesNum!==B||r.index!==H}function d(N,k,F,H){let K={},st=k.attributes,B=0,G=F.getAttributes();for(let R in G)if(G[R].location>=0){let D=st[R];D===void 0&&(R==="instanceMatrix"&&N.instanceMatrix&&(D=N.instanceMatrix),R==="instanceColor"&&N.instanceColor&&(D=N.instanceColor));let V={};V.attribute=D,D&&D.data&&(V.data=D.data),K[R]=V,B++}r.attributes=K,r.attributesNum=B,r.index=H}function y(){let N=r.newAttributes;for(let k=0,F=N.length;k<F;k++)N[k]=0}function g(N){x(N,0)}function x(N,k){let F=r.newAttributes,H=r.enabledAttributes,K=r.attributeDivisors;F[N]=1,H[N]===0&&(n.enableVertexAttribArray(N),H[N]=1),K[N]!==k&&(n.vertexAttribDivisor(N,k),K[N]=k)}function _(){let N=r.newAttributes,k=r.enabledAttributes;for(let F=0,H=k.length;F<H;F++)k[F]!==N[F]&&(n.disableVertexAttribArray(F),k[F]=0)}function S(N,k,F,H,K,st,B){B===!0?n.vertexAttribIPointer(N,k,F,K,st):n.vertexAttribPointer(N,k,F,H,K,st)}function v(N,k,F,H){y();let K=H.attributes,st=F.getAttributes(),B=k.defaultAttributeValues;for(let G in st){let R=st[G];if(R.location>=0){let U=K[G];if(U===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(U=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(U=N.instanceColor)),U!==void 0){let D=U.normalized,V=U.itemSize,it=t.get(U);if(it===void 0)continue;let Y=it.buffer,nt=it.type,dt=it.bytesPerElement,ot=nt===n.INT||nt===n.UNSIGNED_INT||U.gpuType===Xu;if(U.isInterleavedBufferAttribute){let ut=U.data,Et=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Bt=U.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Ut=0;Ut<R.locationSize;Ut++)x(R.location+Ut,ut.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ut=0;Ut<R.locationSize;Ut++)g(R.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Ut=0;Ut<R.locationSize;Ut++)S(R.location+Ut,V/R.locationSize,nt,D,Et*dt,(Bt+V/R.locationSize*Ut)*dt,ot)}else{if(U.isInstancedBufferAttribute){for(let ut=0;ut<R.locationSize;ut++)x(R.location+ut,U.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ut=0;ut<R.locationSize;ut++)g(R.location+ut);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ut=0;ut<R.locationSize;ut++)S(R.location+ut,V/R.locationSize,nt,D,V*dt,V/R.locationSize*ut*dt,ot)}}else if(B!==void 0){let D=B[G];if(D!==void 0)switch(D.length){case 2:n.vertexAttrib2fv(R.location,D);break;case 3:n.vertexAttrib3fv(R.location,D);break;case 4:n.vertexAttrib4fv(R.location,D);break;default:n.vertexAttrib1fv(R.location,D)}}}}_()}function E(){L();for(let N in i){let k=i[N];for(let F in k){let H=k[F];for(let K in H){let st=H[K];for(let B in st)h(st[B].object),delete st[B];delete H[K]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;let k=i[N.id];for(let F in k){let H=k[F];for(let K in H){let st=H[K];for(let B in st)h(st[B].object),delete st[B];delete H[K]}}delete i[N.id]}function m(N){for(let k in i){let F=i[k];for(let H in F){let K=F[H];if(K[N.id]===void 0)continue;let st=K[N.id];for(let B in st)h(st[B].object),delete st[B];delete K[N.id]}}}function b(N){for(let k in i){let F=i[k],H=N.isInstancedMesh===!0?N.id:0,K=F[H];if(K!==void 0){for(let st in K){let B=K[st];for(let G in B)h(B[G].object),delete B[G];delete K[st]}delete F[H],Object.keys(F).length===0&&delete i[k]}}}function L(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function LE(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function DE(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Ms&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let b=m===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Bi&&m!==Ri&&!b&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:d,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:v,maxSamples:E,samples:M}}function NE(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ys,a=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let d=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,x=n.get(f);if(!s||d===null||d.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,S=_*4,v=x.clippingState||null;l.value=v,v=h(d,p,S,u);for(let E=0;E!==S;++E)v[E]=e[E];x.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,u,d){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,d!==!0||g===null){let x=u+y*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let S=0,v=u;S!==y;++S,v+=4)o.copy(f[S]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var vy=256,UE=3,OE=20,zy=256,Hy=16,FE=3,kE=new X,BE=new At,za=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Df(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=kE}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(BE));let g=new Na(i,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=d,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vy,Ic(t))}_fromTexture(t,e){t.mapping===or||t.mapping===Xr?this._setSize(t.image.length===0?vy:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Nf(t,!1,!1),i=Math.log2(t)-UE;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zE(),this._integrationMaterial=HE());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hy);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-FE)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(zy*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=GE());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function zE(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zy}u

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
	`)}function HE(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hy}},`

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
	`)}function GE(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${OE}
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
	`)}function VE(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,u=!1){return p==null?null:u?o(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===bc||u===Sc)if(t.has(p)){let d=t.get(p).texture;return a(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let y=new Dc(d.height);return y.fromEquirectangularTexture(n,p),t.set(p,y),p.addEventListener("dispose",c),a(y.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,d=u===bc||u===Sc,y=u===or||u===Xr;if(d||y){let g=e.get(p),x=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return i===null&&(i=new za(n)),g=d?i.fromEquirectangular(p,g):i.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let _=p.image;return d&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new za(n)),g=d?i.fromEquirectangular(p):i.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function a(p,u){return u===bc?p.mapping=or:u===Sc&&(p.mapping=Xr),p}function l(p){let u=0,d=6;for(let y=0;y<d;y++)p[y]!==void 0&&u++;return u===d}function c(p){let u=p.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function WE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&is("WebGLRenderer: "+i+" extension not supported."),s}}}function $E(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let y=r.get(d);y&&(t.remove(y),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(d){let y=d.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function f(d){let y=d.index,g=d.attributes.position,x=0;if(g===void 0)return;let _=y!==null?y.count:g.count-1,S=g.count>=65535?Aa:Ta,v=new S(Math.ceil(_/3)*6,1),E=v.array;if(y!==null){let m=y.array;x=y.version;for(let b=0,L=0;b<_;b+=3){let A=m[b+0],N=m[b+1],k=m[b+2];E[L++]=A,E[L++]=N,E[L++]=N,E[L++]=k,E[L++]=k,E[L++]=A}}else{x=g.version;for(let m=0,b=0;m<_;m+=3){let L=m+0,A=m+1,N=m+2;E[b++]=L,E[b++]=A,E[b++]=A,E[b++]=N,E[b++]=N,E[b++]=L}}v.version=x;let M=r.get(d);M&&t.remove(M),r.set(d,v)}function p(d){let y=r.get(d);if(y){let g=d.index;g!==null&&y.version<g.version&&f(d)}else f(d);return r.get(d)}function u(){for(let d in s){let y=s[d].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function XE(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*o),e.update(p,i,1)}function c(f,p,u){u!==0&&(n.drawElementsInstanced(i,p,r,f*o,u),e.update(p,i,u))}function h(f,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,u);let y=0;for(let g=0;g<u;g++)y+=p[g];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qE(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function YE(n,t,e){let i=new WeakMap,s=new an;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==f){let L=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",L)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;u===!0&&(S=1),d===!0&&(S=2),y===!0&&(S=3);let v=a.attributes.position.count*S,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*E*4*f),m=new Gl(M,v,E,f);m.type=Ri,m.needsUpdate=!0;let b=S*4;for(let A=0;A<f;A++){let N=g[A],k=x[A],F=_[A],H=v*E*4*A;for(let K=0;K<N.count;K++){let st=K*b;u===!0&&(s.fromBufferAttribute(N,K),M[H+st+0]=s.x,M[H+st+1]=s.y,M[H+st+2]=s.z,M[H+st+3]=0),d===!0&&(s.fromBufferAttribute(k,K),M[H+st+4]=s.x,M[H+st+5]=s.y,M[H+st+6]=s.z,M[H+st+7]=0),y===!0&&(s.fromBufferAttribute(F,K),M[H+st+8]=s.x,M[H+st+9]=s.y,M[H+st+10]=s.z,M[H+st+11]=F.itemSize===4?s.w:1)}}p={count:f,texture:m,size:new wt(v,E)},i.set(a,p),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let d=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function ZE(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var JE={[gc]:"LINEAR_TONE_MAPPING",[xc]:"REINHARD_TONE_MAPPING",[yc]:"CINEON_TONE_MAPPING",[So]:"ACES_FILMIC_TONE_MAPPING",[vc]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[_c]:"CUSTOM_TONE_MAPPING"};function KE(n,t,e,i,s,r){let o=new An(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new _e;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let f=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Kt(h,f),u=new vo(-1,1,1,-1,0,1),d=null,y=null,g=!1,x,_=null,S=[],v=!1,E=performance.now();this.setSize=function(M,m){o.setSize(M,m),a!==null&&a.setSize(M,m),l!==null&&l.setSize(M,m);for(let b=0;b<S.length;b++){let L=S[b];L.setSize&&L.setSize(M,m)}},this.setEffects=function(M){S=M,v=S.length>0&&S[0].isRenderPass===!0;let m=o.width,b=o.height;S.length>0&&a===null&&(a=new An(m,b,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new An(m,b,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&S.some(A=>A.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new ir(m,b),r===!0&&(c.format=Vs,c.type=Eo)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let A=0;A<S.length;A++){let N=S[A];N.setSize&&N.setSize(m,b),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,m){if(g||M.toneMapping===Gs&&S.length===0)return!1;if(_=m,m!==null){let b=m.width,L=m.height;(o.width!==b||o.height!==L)&&this.setSize(b,L)}return v===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=Gs,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=x,g=!0;let m=performance.now(),b=(m-E)/1e3;E=m;let L=o,A=a;for(let N=0;N<S.length;N++){let k=S[N];k.enabled!==!1&&(k.render(M,A,L,b),k.needsSwap!==!1&&(L=A,A=A===a?l:a))}if(d!==M.outputColorSpace||y!==M.toneMapping){d=M.outputColorSpace,y=M.toneMapping,f.defines={},De.getTransfer(d)===qe&&(f.defines.SRGB_TRANSFER="");let N=JE[y];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(_),M.render(p,u),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Gy=new Ti,Vy=new ir(1,1),Wy=new ql(1),$y=new Gl,Xy=new bu,qy=new Xl,My=[],by=[],Sy=new Float32Array(16),wy=new Float32Array(9),Ey=new Float32Array(4);function Ga(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=My[s];if(r===void 0&&(r=new Float32Array(s),My[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function $n(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Of(n,t){let e=by[t];e===void 0&&(e=new Int32Array(t),by[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function jE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function QE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;n.uniform2fv(this.addr,t),Xn(e,t)}}function tT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($n(e,t))return;n.uniform3fv(this.addr,t),Xn(e,t)}}function eT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;n.uniform4fv(this.addr,t),Xn(e,t)}}function nT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($n(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xn(e,t)}else{if($n(e,i))return;Ey.set(i),n.uniformMatrix2fv(this.addr,!1,Ey),Xn(e,i)}}function iT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($n(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xn(e,t)}else{if($n(e,i))return;wy.set(i),n.uniformMatrix3fv(this.addr,!1,wy),Xn(e,i)}}function sT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($n(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xn(e,t)}else{if($n(e,i))return;Sy.set(i),n.uniformMatrix4fv(this.addr,!1,Sy),Xn(e,i)}}function rT(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function oT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;n.uniform2iv(this.addr,t),Xn(e,t)}}function aT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($n(e,t))return;n.uniform3iv(this.addr,t),Xn(e,t)}}function lT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;n.uniform4iv(this.addr,t),Xn(e,t)}}function cT(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;n.uniform2uiv(this.addr,t),Xn(e,t)}}function uT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($n(e,t))return;n.uniform3uiv(this.addr,t),Xn(e,t)}}function fT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;n.uniform4uiv(this.addr,t),Xn(e,t)}}function Ff(n){return n.version===0&&(n.compareFunction=hm,n.needsUpdate=!0),n}function dT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ff(Vy):r=Gy,e.setTexture2D(t||r,s)}function pT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Xy,s)}function mT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ff(Wy):r=qy,e.setTextureCube(t||r,s)}function gT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||$y,s)}function xT(n){switch(n){case 5126:return jE;case 35664:return QE;case 35665:return tT;case 35666:return eT;case 35674:return nT;case 35675:return iT;case 35676:return sT;case 5124:case 35670:return rT;case 35667:case 35671:return oT;case 35668:case 35672:return aT;case 35669:case 35673:return lT;case 5125:return cT;case 36294:return hT;case 36295:return uT;case 36296:return fT;case 35678:case 36198:case 36298:case 36306:case 35682:return dT;case 35679:case 36299:case 36307:return pT;case 35680:case 36300:case 36308:case 36293:return mT;case 36289:case 36303:case 36311:case 36292:return gT}}function yT(n,t){n.uniform1fv(this.addr,t)}function _T(n,t){let e=Ga(t,this.size,2);n.uniform2fv(this.addr,e)}function vT(n,t){let e=Ga(t,this.size,3);n.uniform3fv(this.addr,e)}function MT(n,t){let e=Ga(t,this.size,4);n.uniform4fv(this.addr,e)}function bT(n,t){let e=Ga(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ST(n,t){let e=Ga(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function wT(n,t){let e=Ga(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ET(n,t){n.uniform1iv(this.addr,t)}function TT(n,t){n.uniform2iv(this.addr,t)}function AT(n,t){n.uniform3iv(this.addr,t)}function RT(n,t){n.uniform4iv(this.addr,t)}function CT(n,t){n.uniform1uiv(this.addr,t)}function IT(n,t){n.uniform2uiv(this.addr,t)}function PT(n,t){n.uniform3uiv(this.addr,t)}function LT(n,t){n.uniform4uiv(this.addr,t)}function DT(n,t,e){let i=this.cache,s=t.length,r=Of(e,s);$n(i,r)||(n.uniform1iv(this.addr,r),Xn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ff(Vy):o=Gy;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function NT(n,t,e){let i=this.cache,s=t.length,r=Of(e,s);$n(i,r)||(n.uniform1iv(this.addr,r),Xn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xy,r[o])}function UT(n,t,e){let i=this.cache,s=t.length,r=Of(e,s);$n(i,r)||(n.uniform1iv(this.addr,r),Xn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ff(Wy):o=qy;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function OT(n,t,e){let i=this.cache,s=t.length,r=Of(e,s);$n(i,r)||(n.uniform1iv(this.addr,r),Xn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$y,r[o])}function FT(n){switch(n){case 5126:return yT;case 35664:return _T;case 35665:return vT;case 35666:return MT;case 35674:return bT;case 35675:return ST;case 35676:return wT;case 5124:case 35670:return ET;case 35667:case 35671:return TT;case 35668:case 35672:return AT;case 35669:case 35673:return RT;case 5125:return CT;case 36294:return IT;case 36295:return PT;case 36296:return LT;case 35678:case 36198:case 36298:case 36306:case 35682:return DT;case 35679:case 36299:case 36307:return NT;case 35680:case 36300:case 36308:case 36293:return UT;case 36289:case 36303:case 36311:case 36292:return OT}}var wm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=xT(e.type)}},Em=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=FT(e.type)}},Tm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Mm=/(\w+)(\])?(\[|\.)?/g;function Ty(n,t){n.seq.push(t),n.map[t.id]=t}function kT(n,t,e){let i=n.name,s=i.length;for(Mm.lastIndex=0;;){let r=Mm.exec(i),o=Mm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ty(e,c===void 0?new wm(a,n,t):new Em(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Tm(a),Ty(e,f)),e=f}}}var Ba=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);kT(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Ay(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var BT=37297,zT=0;function HT(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ry=new xe;function GT(n){De._getMatrix(Ry,De.workingColorSpace,n);let t=`mat3( ${Ry.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(n)){case Bl:return[t,"LinearTransferOETF"];case qe:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Cy(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+HT(n.getShaderSource(t),a)}else return r}function VT(n,t){let e=GT(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var WT={[gc]:"Linear",[xc]:"Reinhard",[yc]:"Cineon",[So]:"ACESFilmic",[vc]:"AgX",[Mc]:"Neutral",[_c]:"Custom"};function $T(n,t){let e=WT[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lf=new X;function XT(){De.getLuminanceCoefficients(Lf);let n=Lf.x.toFixed(4),t=Lf.y.toFixed(4),e=Lf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lc).join(`
`)}function YT(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ZT(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Lc(n){return n!==""}function Iy(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Py(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var JT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Am(n){return n.replace(JT,KT)}function KT(n,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Am(e)}var jT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ly(n){return n.replace(jT,QT)}function QT(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dy(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var t2={[Mo]:"SHADOWMAP_TYPE_PCF",[Ua]:"SHADOWMAP_TYPE_VSM"};function e2(n){return t2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var n2={[Xr]:"ENVMAP_MODE_REFRACTION"};function i2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":n2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var s2={[mc]:"ENVMAP_BLENDING_MULTIPLY",[Yx]:"ENVMAP_BLENDING_MIX",[Zx]:"ENVMAP_BLENDING_ADD"};function r2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":s2[n.combine]||"ENVMAP_BLENDING_NONE"}function o2(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=e2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=i2(e),f=r2(e),p=qT(e),u=YT(r),d=s.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Lc).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Lc).join(`
`),g.length>0&&(g+=`
`)):(y=[Dy(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lc).join(`
`),g=[Dy(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gs?"#define TONE_MAPPING":"",e.toneMapping!==Gs?Ee.tonemapping_pars_fragment:"",e.toneMapping!==Gs?$T("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,VT("linearToOutputTexel",e.outputColorSpace),XT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lc).join(`
`)),o=Am(o),o=Iy(o,e),o=Py(o,e),a=Am(a),a=Iy(a,e),a=Py(a,e),o=Ly(o),a=Ly(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===fm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+y+o,S=x+g+a,v=Ay(s,s.VERTEX_SHADER,_),E=Ay(s,s.FRAGMENT_SHADER,S);s.attachShader(d,v),s.attachShader(d,E),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(A){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(d)||"",k=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(E)||"",H=N.trim(),K=k.trim(),st=F.trim(),B=!0,G=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,v,E);else{let R=Cy(s,v,"vertex"),U=Cy(s,E,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+R+`
`+U)}else H!==""?ae("WebGLProgram: Program Info Log:",H):(K===""||st==="")&&(G=!1);G&&(A.diagnostics={runnable:B,programLog:H,vertexShader:{log:K,prefix:y},fragmentShader:{log:st,prefix:g}})}s.deleteShader(v),s.deleteShader(E),m=new Ba(s,d),b=ZT(s,d)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(d,BT)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zT++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=E,this}var a2=0,Rm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Cm(t),e.set(t,i)),i}},Cm=class{constructor(t){this.id=a2++,this.code=t,this.usedTimes=0}};function l2(n){return n===qr||n===Rc||n===Cc}function c2(n,t,e,i,s,r){let o=new Vl,a=new Rm,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(m){return l.add(m),m===0?"uv":`uv${m}`}function d(m,b,L,A,N,k){let F=A.fog,H=N.geometry,K=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,st=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=t.get(m.envMap||K,st),G=p[m.type],R=i.precision;m.precision!==null&&(R=i.getMaxPrecision(m.precision),R!==m.precision&&ae("WebGLProgram.getParameters:",m.precision,"not supported, using",R,"instead."));let U=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,D=U!==void 0?U.length:0,V=0;H.morphAttributes.position!==void 0&&(V=1),H.morphAttributes.normal!==void 0&&(V=2),H.morphAttributes.color!==void 0&&(V=3);let it,Y,nt,dt;if(G){let Rt=$s[G];it=Rt.vertexShader,Y=Rt.fragmentShader}else{it=m.vertexShader,Y=m.fragmentShader;let Rt=a.getVertexShaderStage(m),Ft=a.getFragmentShaderStage(m);a.update(m,Rt,Ft),nt=Rt.id,dt=Ft.id}let ot=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),Et=N.isInstancedMesh===!0,Bt=N.isBatchedMesh===!0,Ut=!!m.map,Xt=!!m.matcap,me=!!B,gt=me&&B.isPMREMTexture===!0,Dt=!!m.aoMap,Lt=!!m.lightMap,qt=!!m.bumpMap&&m.wireframe===!1,Ot=!!m.normalMap,ie=!!m.displacementMap,Gt=!!m.emissiveMap,ne=!!m.metalnessMap,be=!!m.roughnessMap,Me=m.anisotropy>0,Q=m.clearcoat>0,ze=m.diffuseRoughness>0,ye=m.dispersion>0,Ge=m.retroreflectivity>0,$=m.iridescence>0,xt=m.sheen>0,lt=m.transmission>0,vt=Me&&!!m.anisotropyMap,I=Q&&!!m.clearcoatMap,T=Q&&!!m.clearcoatNormalMap,Z=Q&&!!m.clearcoatRoughnessMap,rt=ze&&!!m.diffuseRoughnessMap,at=$&&!!m.iridescenceMap,St=$&&!!m.iridescenceThicknessMap,Tt=xt&&!!m.sheenColorMap,ht=xt&&!!m.sheenRoughnessMap,yt=!!m.specularMap,Pt=!!m.specularColorMap,Vt=!!m.specularIntensityMap,q=lt&&!!m.transmissionMap,_t=lt&&!!m.thicknessMap,It=!!m.gradientMap,O=!!m.alphaMap,z=m.alphaTest>0,W=!!m.alphaHash,et=!!m.extensions,j=Gs;m.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(j=n.toneMapping);let Mt=gt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,bt={shaderID:G,shaderType:m.type,shaderName:m.name,vertexShader:it,fragmentShader:Y,defines:m.defines,customVertexShaderID:nt,customFragmentShaderID:dt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:R,batching:Bt,batchingColor:Bt&&N._colorsTexture!==null,instancing:Et,instancingColor:Et&&N.instanceColor!==null,instancingMorph:Et&&N.morphTexture!==null,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ut,matcap:Xt,envMap:me,envMapMode:me&&B.mapping,envMapPMREM:gt,envMapMaxLod:gt?Mt.length-1:null,envMapSize:gt?Mt[0].width:null,aoMap:Dt,lightMap:Lt,bumpMap:qt,normalMap:Ot,displacementMap:ie,emissiveMap:Gt,normalMapObjectSpace:Ot&&m.normalMapType===jx,normalMapTangentSpace:Ot&&m.normalMapType===Fa,packedNormalMap:Ot&&m.normalMapType===Fa&&l2(m.normalMap.format),metalnessMap:ne,roughnessMap:be,anisotropy:Me,anisotropyMap:vt,clearcoat:Q,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:ze,diffuseRoughnessMap:rt,dispersion:ye,retroreflection:Ge,iridescence:$,iridescenceMap:at,iridescenceThicknessMap:St,sheen:xt,sheenColorMap:Tt,sheenRoughnessMap:ht,specularMap:yt,specularColorMap:Pt,specularIntensityMap:Vt,transmission:lt,transmissionMap:q,thicknessMap:_t,gradientMap:It,opaque:m.transparent===!1&&m.blending===$r&&m.alphaToCoverage===!1,alphaMap:O,alphaTest:z,alphaHash:W,combine:m.combine,mapUv:Ut&&u(m.map.channel),aoMapUv:Dt&&u(m.aoMap.channel),lightMapUv:Lt&&u(m.lightMap.channel),bumpMapUv:qt&&u(m.bumpMap.channel),normalMapUv:Ot&&u(m.normalMap.channel),displacementMapUv:ie&&u(m.displacementMap.channel),emissiveMapUv:Gt&&u(m.emissiveMap.channel),metalnessMapUv:ne&&u(m.metalnessMap.channel),roughnessMapUv:be&&u(m.roughnessMap.channel),anisotropyMapUv:vt&&u(m.anisotropyMap.channel),clearcoatMapUv:I&&u(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&u(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&u(m.diffuseRoughnessMap.channel),iridescenceMapUv:at&&u(m.iridescenceMap.channel),iridescenceThicknessMapUv:St&&u(m.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&u(m.sheenColorMap.channel),sheenRoughnessMapUv:ht&&u(m.sheenRoughnessMap.channel),specularMapUv:yt&&u(m.specularMap.channel),specularColorMapUv:Pt&&u(m.specularColorMap.channel),specularIntensityMapUv:Vt&&u(m.specularIntensityMap.channel),transmissionMapUv:q&&u(m.transmissionMap.channel),thicknessMapUv:_t&&u(m.thicknessMap.channel),alphaMapUv:O&&u(m.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ot||Me),vertexNormals:!!H.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(Ut||O),fog:!!F,useFog:m.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||H.attributes.normal===void 0&&Ot===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ut,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:V,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:j,decodeVideoTexture:Ut&&m.map.isVideoTexture===!0&&De.getTransfer(m.map.colorSpace)===qe,decodeVideoTextureEmissive:Gt&&m.emissiveMap.isVideoTexture===!0&&De.getTransfer(m.emissiveMap.colorSpace)===qe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===$e,flipSided:m.side===In,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:et&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&m.extensions.multiDraw===!0||Bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function y(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let L in m.defines)b.push(L),b.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(g(b,m),x(b,m)),b.push(m.customProgramCacheKey),b.join()}function g(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function x(m,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function _(m){let b=p[m.type],L;if(b){let A=$s[b];L=cr.clone(A.uniforms)}else L=m.uniforms;return L}function S(m,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new o2(n,b,m,s),c.push(L),h.set(b,L)),L}function v(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function E(m){a.remove(m)}function M(){a.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:M}}function h2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function u2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ny(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Uy(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function a(p,u,d,y,g,x){let _=n[t];return _===void 0?(_={id:p.id,object:p,geometry:u,material:d,materialVariant:o(p),groupOrder:y,renderOrder:p.renderOrder,z:g,group:x},n[t]=_):(_.id=p.id,_.object=p,_.geometry=u,_.material=d,_.materialVariant=o(p),_.groupOrder=y,_.renderOrder=p.renderOrder,_.z=g,_.group=x),t++,_}function l(p,u,d,y,g,x,_){_.reversedDepth===!0&&(g=-g);let S=a(p,u,d,y,g,x);d.transmission>0?i.push(S):d.transparent===!0?s.push(S):e.push(S)}function c(p,u,d,y,g,x){let _=a(p,u,d,y,g,x);d.transmission>0?i.unshift(_):d.transparent===!0?s.unshift(_):e.unshift(_)}function h(p,u){e.length>1&&e.sort(p||u2),i.length>1&&i.sort(u||Ny),s.length>1&&s.sort(u||Ny)}function f(){for(let p=t,u=n.length;p<u;p++){let d=n[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function f2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Uy,n.set(i,[o])):s>=r.length?(o=new Uy,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function d2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new At};break;case"SpotLight":e={position:new X,direction:new X,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function p2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var m2=0;function g2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function x2(n){let t=new d2,e=p2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new We,o=new We;function a(c){let h=0,f=0,p=0,u=0,d=0,y=0,g=0,x=0,_=0,S=0,v=0,E=0,M=0,m=0,b=0,L=0;c.sort(g2);for(let N=0,k=c.length;N<k;N++){let F=c[N],H=F.color,K=F.intensity,st=F.distance,B=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===qr?B=F.shadow.map.texture:B=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=H.r*K,f+=H.g*K,p+=H.b*K;else if(F.isSunLight){let G=t.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let R=F.shadow,U=e.get(F);U.shadowIntensity=R.intensity,U.shadowBias=R.bias,U.shadowNormalBias=R.normalBias,U.shadowRadius=R.radius,U.shadowMapSize.copy(R.mapSize).multiply(R.getFrameExtents()),i.sunShadow[d]=U,i.sunShadowMap[d]=B;let D=R.getViewportCount();for(let V=0;V<D;V++)i.sunShadowMatrix[y+V]=R.getMatrix(V),i.sunShadowCascade[y+V]=R._cascadeData[V];y+=D,d++}i.sun[u]=G,u++}else if(F.isDirectionalLight){let G=t.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let R=F.shadow,U=e.get(F);U.shadowIntensity=R.intensity,U.shadowBias=R.bias,U.shadowNormalBias=R.normalBias,U.shadowRadius=R.radius,U.shadowMapSize=R.mapSize,i.directionalShadow[g]=U,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=F.shadow.matrix,E++}i.directional[g]=G,g++}else if(F.isSpotLight){let G=t.get(F);G.position.setFromMatrixPosition(F.matrixWorld),G.color.copy(H).multiplyScalar(K),G.distance=st,G.coneCos=Math.cos(F.angle),G.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),G.decay=F.decay,i.spot[_]=G;let R=F.shadow;if(F.map&&(i.spotLightMap[b]=F.map,b++,R.updateMatrices(F),F.castShadow&&L++),i.spotLightMatrix[_]=R.matrix,F.castShadow){let U=e.get(F);U.shadowIntensity=R.intensity,U.shadowBias=R.bias,U.shadowNormalBias=R.normalBias,U.shadowRadius=R.radius,U.shadowMapSize=R.mapSize,i.spotShadow[_]=U,i.spotShadowMap[_]=B,m++}_++}else if(F.isRectAreaLight){let G=t.get(F);G.color.copy(H).multiplyScalar(K),G.halfWidth.set(F.width*.5,0,0),G.halfHeight.set(0,F.height*.5,0),i.rectArea[S]=G,S++}else if(F.isPointLight){let G=t.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),G.distance=F.distance,G.decay=F.decay,F.castShadow){let R=F.shadow,U=e.get(F);U.shadowIntensity=R.intensity,U.shadowBias=R.bias,U.shadowNormalBias=R.normalBias,U.shadowRadius=R.radius,U.shadowMapSize=R.mapSize,U.shadowCameraNear=R.camera.near,U.shadowCameraFar=R.camera.far,i.pointShadow[x]=U,i.pointShadowMap[x]=B,i.pointShadowMatrix[x]=F.shadow.matrix,M++}i.point[x]=G,x++}else if(F.isHemisphereLight){let G=t.get(F);G.skyColor.copy(F.color).multiplyScalar(K),G.groundColor.copy(F.groundColor).multiplyScalar(K),i.hemi[v]=G,v++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Wt.LTC_FLOAT_1,i.rectAreaLTC2=Wt.LTC_FLOAT_2):(i.rectAreaLTC1=Wt.LTC_HALF_1,i.rectAreaLTC2=Wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let A=i.hash;(A.sunLength!==u||A.directionalLength!==g||A.pointLength!==x||A.spotLength!==_||A.rectAreaLength!==S||A.hemiLength!==v||A.numSunShadows!==d||A.numDirectionalShadows!==E||A.numPointShadows!==M||A.numSpotShadows!==m||A.numSpotMaps!==b)&&(i.sun.length=u,i.directional.length=g,i.spot.length=_,i.rectArea.length=S,i.point.length=x,i.hemi.length=v,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,A.sunLength=u,A.directionalLength=g,A.pointLength=x,A.spotLength=_,A.rectAreaLength=S,A.hemiLength=v,A.numSunShadows=d,A.numDirectionalShadows=E,A.numPointShadows=M,A.numSpotShadows=m,A.numSpotMaps=b,i.version=m2++)}function l(c,h){let f=0,p=0,u=0,d=0,y=0,g=0,x=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let v=c[_];if(v.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),f++}else if(v.isDirectionalLight){let E=i.directional[p];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),p++}else if(v.isSpotLight){let E=i.spot[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),d++}else if(v.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),u++}else if(v.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function Oy(n){let t=new x2(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function y2(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Oy(n),t.set(s,[a])):r>=o.length?(a=new Oy(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var _2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v2=`uniform sampler2D shadow_pass;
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
}`,M2=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],b2=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Fy=new We,Pc=new X,bm=new X;function S2(n,t,e){let i=new Or,s=new wt,r=new wt,o=new an,a=new Lu,l=new Du,c={},h=e.maxTextureSize,f={[Wr]:In,[In]:Wr,[$e]:$e},p=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:_2,fragmentShader:v2}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let d=new _e;d.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Kt(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mo;let x=this.type;this.render=function(M,m,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Cx&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mo);let L=n.getRenderTarget(),A=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),k=n.state;k.setBlending(rr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=x!==this.type;F&&m.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(K=>K.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,K=M.length;H<K;H++){let st=M[H],B=st.shadow;if(B===void 0){ae("WebGLShadowMap:",st,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let G=B.getFrameExtents();s.multiply(G),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,B.mapSize.y=r.y));let R=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=R,B.map===null||F===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ua){if(st.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new An(s.x,s.y,{format:qr,type:Wn,minFilter:Ei,magFilter:Ei,generateMipmaps:!1}),B.map.texture.name=st.name+".shadowMap",B.map.depthTexture=new ir(s.x,s.y,Ri),B.map.depthTexture.name=st.name+".shadowMapDepth",B.map.depthTexture.format=ks,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=_n,B.map.depthTexture.magFilter=_n}else st.isPointLight?(B.map=new Dc(s.x),B.map.depthTexture=new ql(s.x,vs)):(B.map=new An(s.x,s.y),B.map.depthTexture=new ir(s.x,s.y,vs)),B.map.depthTexture.name=st.name+".shadowMap",B.map.depthTexture.format=ks,this.type===Mo?(B.map.depthTexture.compareFunction=R?cm:lm,B.map.depthTexture.minFilter=Ei,B.map.depthTexture.magFilter=Ei):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=_n,B.map.depthTexture.magFilter=_n);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let U=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();st.isPointLight!==!0&&B.updateMatrices(st,b);let D=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let V=0;V<U;V++){let it=B.getCamera(V);if(st.isPointLight){let Y=B.camera,nt=B.matrix,dt=st.distance||Y.far;dt!==Y.far&&(Y.far=dt,Y.updateProjectionMatrix()),Pc.setFromMatrixPosition(st.matrixWorld),Y.position.copy(Pc),bm.copy(Y.position),bm.add(M2[V]),Y.up.copy(b2[V]),Y.lookAt(bm),Y.updateMatrixWorld(),nt.makeTranslation(-Pc.x,-Pc.y,-Pc.z),Fy.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Fy,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,V),n.clear();else{V===0&&(n.setRenderTarget(B.map),n.clear());let Y=B.getViewport(V);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),k.viewport(o)}i=B.getFrustum(V),v(m,b,it,st,D,this.type)}B.isPointLightShadow!==!0&&this.type===Ua&&_(B,b),B.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(L,A,N)};function _(M,m){let b=t.update(y);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new An(s.x,s.y,{format:qr,type:Wn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(m,null,b,p,y,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(m,null,b,u,y,null)}function S(M,m,b,L){let A=null,N=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)A=N;else if(A=b.isPointLight===!0?l:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let k=A.uuid,F=m.uuid,H=c[k];H===void 0&&(H={},c[k]=H);let K=H[F];K===void 0&&(K=A.clone(),H[F]=K,m.addEventListener("dispose",E)),A=K}if(A.visible=m.visible,A.wireframe=m.wireframe,L===Ua?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:f[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let k=n.properties.get(A);k.light=b}return A}function v(M,m,b,L,A,N){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===Ua)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let H=t.update(M),K=M.material;if(Array.isArray(K)){let st=H.groups;for(let B=0,G=st.length;B<G;B++){let R=st[B],U=K[R.materialIndex];if(U&&U.visible){let D=S(M,U,L,N);M.onBeforeShadow(n,M,m,b,H,D,R),n.renderBufferDirect(b,null,H,D,M,R),M.onAfterShadow(n,M,m,b,H,D,R)}}}else if(K.visible){let st=S(M,K,L,N);M.onBeforeShadow(n,M,m,b,H,st,null),n.renderBufferDirect(b,null,H,st,M,null),M.onAfterShadow(n,M,m,b,H,st,null)}}let F=M.children;for(let H=0,K=F.length;H<K;H++)v(F[H],m,b,L,A,N)}function E(M){M.target.removeEventListener("dispose",E);for(let b in c){let L=c[b],A=M.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function w2(n,t){function e(){let q=!1,_t=new an,It=null,O=new an(0,0,0,0);return{setMask:function(z){It!==z&&!q&&(n.colorMask(z,z,z,z),It=z)},setLocked:function(z){q=z},setClear:function(z,W,et,j,Mt){Mt===!0&&(z*=j,W*=j,et*=j),_t.set(z,W,et,j),O.equals(_t)===!1&&(n.clearColor(z,W,et,j),O.copy(_t))},reset:function(){q=!1,It=null,O.set(-1,0,0,0)}}}function i(){let q=!1,_t=!1,It=null,O=null,z=null;return{setReversed:function(W){if(_t!==W){let et=t.get("EXT_clip_control");W?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),_t=W;let j=z;z=null,this.setClear(j)}},getReversed:function(){return _t},setTest:function(W){W?ut(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(W){It!==W&&!q&&(n.depthMask(W),It=W)},setFunc:function(W){if(_t&&(W=ly[W]),O!==W){switch(W){case uu:n.depthFunc(n.NEVER);break;case fu:n.depthFunc(n.ALWAYS);break;case du:n.depthFunc(n.LESS);break;case va:n.depthFunc(n.LEQUAL);break;case pu:n.depthFunc(n.EQUAL);break;case mu:n.depthFunc(n.GEQUAL);break;case gu:n.depthFunc(n.GREATER);break;case xu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}O=W}},setLocked:function(W){q=W},setClear:function(W){z!==W&&(z=W,_t&&(W=1-W),n.clearDepth(W))},reset:function(){q=!1,It=null,O=null,z=null,_t=!1}}}function s(){let q=!1,_t=null,It=null,O=null,z=null,W=null,et=null,j=null,Mt=null;return{setTest:function(bt){q||(bt?ut(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(bt){_t!==bt&&!q&&(n.stencilMask(bt),_t=bt)},setFunc:function(bt,Rt,Ft){(It!==bt||O!==Rt||z!==Ft)&&(n.stencilFunc(bt,Rt,Ft),It=bt,O=Rt,z=Ft)},setOp:function(bt,Rt,Ft){(W!==bt||et!==Rt||j!==Ft)&&(n.stencilOp(bt,Rt,Ft),W=bt,et=Rt,j=Ft)},setLocked:function(bt){q=bt},setClear:function(bt){Mt!==bt&&(n.clearStencil(bt),Mt=bt)},reset:function(){q=!1,_t=null,It=null,O=null,z=null,W=null,et=null,j=null,Mt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},p={},u=new WeakMap,d=[],y=null,g=!1,x=null,_=null,S=null,v=null,E=null,M=null,m=null,b=new At(0,0,0),L=0,A=!1,N=null,k=null,F=null,H=null,K=null,st=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,G=0,R=n.getParameter(n.VERSION);R.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(R)[1]),B=G>=1):R.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),B=G>=2);let U=null,D={},V=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),Y=new an().fromArray(V),nt=new an().fromArray(it);function dt(q,_t,It,O){let z=new Uint8Array(4),W=n.createTexture();n.bindTexture(q,W),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<It;et++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,O,0,n.RGBA,n.UNSIGNED_BYTE,z):n.texImage2D(_t+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,z);return W}let ot={};ot[n.TEXTURE_2D]=dt(n.TEXTURE_2D,n.TEXTURE_2D,1),ot[n.TEXTURE_CUBE_MAP]=dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[n.TEXTURE_2D_ARRAY]=dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ot[n.TEXTURE_3D]=dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),o.setFunc(va),Ot(!1),ie(Zp),ut(n.CULL_FACE),Lt(rr);function ut(q){h[q]!==!0&&(n.enable(q),h[q]=!0)}function Et(q){h[q]!==!1&&(n.disable(q),h[q]=!1)}function Bt(q,_t){return q===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===_t&&p[n.READ_FRAMEBUFFER]===_t?!1:(n.bindFramebuffer(n.FRAMEBUFFER,_t),p[n.DRAW_FRAMEBUFFER]=_t,p[n.READ_FRAMEBUFFER]=_t,!0):p[q]===_t?!1:(n.bindFramebuffer(q,_t),p[q]=_t,!0)}function Ut(q){return q===n.FRAMEBUFFER&&(q=n.DRAW_FRAMEBUFFER),p[q]||null}function Xt(q,_t){let It=d,O=!1;if(q){It=u.get(_t),It===void 0&&(It=[],u.set(_t,It));let z=q.textures;if(It.length!==z.length||It[0]!==n.COLOR_ATTACHMENT0){for(let W=0,et=z.length;W<et;W++)It[W]=n.COLOR_ATTACHMENT0+W;It.length=z.length,O=!0}}else It[0]!==n.BACK&&(It[0]=n.BACK,O=!0);O&&n.drawBuffers(It)}function me(q){return y!==q?(n.useProgram(q),y=q,!0):!1}let gt={[bo]:n.FUNC_ADD,[Px]:n.FUNC_SUBTRACT,[Lx]:n.FUNC_REVERSE_SUBTRACT};gt[Dx]=n.MIN,gt[Nx]=n.MAX;let Dt={[Ux]:n.ZERO,[Ox]:n.ONE,[Fx]:n.SRC_COLOR,[jp]:n.SRC_ALPHA,[Vx]:n.SRC_ALPHA_SATURATE,[Hx]:n.DST_COLOR,[Bx]:n.DST_ALPHA,[kx]:n.ONE_MINUS_SRC_COLOR,[Qp]:n.ONE_MINUS_SRC_ALPHA,[Gx]:n.ONE_MINUS_DST_COLOR,[zx]:n.ONE_MINUS_DST_ALPHA,[Wx]:n.CONSTANT_COLOR,[$x]:n.ONE_MINUS_CONSTANT_COLOR,[Xx]:n.CONSTANT_ALPHA,[qx]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt(q,_t,It,O,z,W,et,j,Mt,bt){if(q===rr){g===!0&&(Et(n.BLEND),g=!1);return}if(g===!1&&(ut(n.BLEND),g=!0),q!==Ix){if(q!==x||bt!==A){if((_!==bo||E!==bo)&&(n.blendEquation(n.FUNC_ADD),_=bo,E=bo),bt)switch(q){case $r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vn:n.blendFunc(n.ONE,n.ONE);break;case Jp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ce("WebGLState: Invalid blending: ",q);break}else switch(q){case $r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Jp:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kp:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",q);break}S=null,v=null,M=null,m=null,b.set(0,0,0),L=0,x=q,A=bt}return}z=z||_t,W=W||It,et=et||O,(_t!==_||z!==E)&&(n.blendEquationSeparate(gt[_t],gt[z]),_=_t,E=z),(It!==S||O!==v||W!==M||et!==m)&&(n.blendFuncSeparate(Dt[It],Dt[O],Dt[W],Dt[et]),S=It,v=O,M=W,m=et),(j.equals(b)===!1||Mt!==L)&&(n.blendColor(j.r,j.g,j.b,Mt),b.copy(j),L=Mt),x=q,A=!1}function qt(q,_t){q.side===$e?Et(n.CULL_FACE):ut(n.CULL_FACE);let It=q.side===In;_t&&(It=!It),Ot(It),q.blending===$r&&q.transparent===!1?Lt(rr):Lt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let O=q.stencilWrite;a.setTest(O),O&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),ne(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(q){N!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),N=q)}function ie(q){q!==Ax?(ut(n.CULL_FACE),q!==k&&(q===Zp?n.cullFace(n.BACK):q===Rx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),k=q}function Gt(q){q!==F&&(B&&n.lineWidth(q),F=q)}function ne(q,_t,It){q?(ut(n.POLYGON_OFFSET_FILL),(H!==_t||K!==It)&&(H=_t,K=It,o.getReversed()&&(_t=-_t,It=-It),n.polygonOffset(_t,It))):Et(n.POLYGON_OFFSET_FILL)}function be(q){q?ut(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function Me(q){q===void 0&&(q=n.TEXTURE0+st-1),U!==q&&(n.activeTexture(q),U=q)}function Q(q,_t,It){It===void 0&&(U===null?It=n.TEXTURE0+st-1:It=U);let O=D[It];O===void 0&&(O={type:void 0,texture:void 0},D[It]=O),(O.type!==q||O.texture!==_t)&&(U!==It&&(n.activeTexture(It),U=It),n.bindTexture(q,_t||ot[q]),O.type=q,O.texture=_t)}function ze(){let q=D[U];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ye(){try{n.compressedTexImage2D(...arguments)}catch(q){ce("WebGLState:",q)}}function Ge(){try{n.compressedTexImage3D(...arguments)}catch(q){ce("WebGLState:",q)}}function $(){try{n.texSubImage2D(...arguments)}catch(q){ce("WebGLState:",q)}}function xt(){try{n.texSubImage3D(...arguments)}catch(q){ce("WebGLState:",q)}}function lt(){try{n.compressedTexSubImage2D(...arguments)}catch(q){ce("WebGLState:",q)}}function vt(){try{n.compressedTexSubImage3D(...arguments)}catch(q){ce("WebGLState:",q)}}function I(){try{n.texStorage2D(...arguments)}catch(q){ce("WebGLState:",q)}}function T(){try{n.texStorage3D(...arguments)}catch(q){ce("WebGLState:",q)}}function Z(){try{n.texImage2D(...arguments)}catch(q){ce("WebGLState:",q)}}function rt(){try{n.texImage3D(...arguments)}catch(q){ce("WebGLState:",q)}}function at(q){return f[q]!==void 0?f[q]:n.getParameter(q)}function St(q,_t){f[q]!==_t&&(n.pixelStorei(q,_t),f[q]=_t)}function Tt(q){Y.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),Y.copy(q))}function ht(q){nt.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),nt.copy(q))}function yt(q,_t){let It=c.get(_t);It===void 0&&(It=new WeakMap,c.set(_t,It));let O=It.get(q);O===void 0&&(O=n.getUniformBlockIndex(_t,q.name),n.uniformBlockBinding(_t,O,O),It.set(q,O))}function Pt(q,_t,It){let z=c.get(_t).get(q);l[z]!==It&&(n.bindBufferBase(n.UNIFORM_BUFFER,z,It),l[z]=It)}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},U=null,D={},p={},l={},u=new WeakMap,d=[],y=null,g=!1,x=null,_=null,S=null,v=null,E=null,M=null,m=null,b=new At(0,0,0),L=0,A=!1,N=null,k=null,F=null,H=null,K=null,Y.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Et,bindFramebuffer:Bt,getBoundFramebuffer:Ut,drawBuffers:Xt,useProgram:me,setBlending:Lt,setMaterial:qt,setFlipSided:Ot,setCullFace:ie,setLineWidth:Gt,setPolygonOffset:ne,setScissorTest:be,activeTexture:Me,bindTexture:Q,unbindTexture:ze,compressedTexImage2D:ye,compressedTexImage3D:Ge,texImage2D:Z,texImage3D:rt,pixelStorei:St,getParameter:at,updateUBOMapping:yt,uniformBlockBinding:Pt,texStorage2D:I,texStorage3D:T,texSubImage2D:$,texSubImage3D:xt,compressedTexSubImage2D:lt,compressedTexSubImage3D:vt,scissor:Tt,viewport:ht,reset:Vt}}function E2(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,f=new Set,p,u=new WeakMap,d=new Set,y=new FinalizationRegistry(I=>d.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,T){return g?new OffscreenCanvas(I,T):zl("canvas")}function _(I,T,Z){let rt=1,at=vt(I);if((at.width>Z||at.height>Z)&&(rt=Z/Math.max(at.width,at.height)),rt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let St=Math.floor(rt*at.width),Tt=Math.floor(rt*at.height);p===void 0&&(p=x(St,Tt));let ht=T?x(St,Tt):p;return ht.width=St,ht.height=Tt,ht.getContext("2d").drawImage(I,0,0,St,Tt),ae("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+St+"x"+Tt+")."),ht}else return"data"in I&&ae("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),I;return I}function S(I){return I.type===Ri&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function v(I){n.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,T,Z,rt,at,St=!1){if(I!==null){if(n[I]!==void 0)return n[I];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Tt;rt&&(Tt=t.get("EXT_texture_norm16"),Tt||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=T;if(T===n.RED&&(Z===n.FLOAT&&(ht=n.R32F),Z===n.HALF_FLOAT&&(ht=n.R16F),Z===n.UNSIGNED_BYTE&&(ht=n.R8),Z===n.UNSIGNED_SHORT&&Tt&&(ht=Tt.R16_EXT),Z===n.SHORT&&Tt&&(ht=Tt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ht=n.R8UI),Z===n.UNSIGNED_SHORT&&(ht=n.R16UI),Z===n.UNSIGNED_INT&&(ht=n.R32UI),Z===n.BYTE&&(ht=n.R8I),Z===n.SHORT&&(ht=n.R16I),Z===n.INT&&(ht=n.R32I)),T===n.RG&&(Z===n.FLOAT&&(ht=n.RG32F),Z===n.HALF_FLOAT&&(ht=n.RG16F),Z===n.UNSIGNED_BYTE&&(ht=n.RG8),Z===n.UNSIGNED_SHORT&&Tt&&(ht=Tt.RG16_EXT),Z===n.SHORT&&Tt&&(ht=Tt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ht=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ht=n.RG16UI),Z===n.UNSIGNED_INT&&(ht=n.RG32UI),Z===n.BYTE&&(ht=n.RG8I),Z===n.SHORT&&(ht=n.RG16I),Z===n.INT&&(ht=n.RG32I)),T===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ht=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ht=n.RGB16UI),Z===n.UNSIGNED_INT&&(ht=n.RGB32UI),Z===n.BYTE&&(ht=n.RGB8I),Z===n.SHORT&&(ht=n.RGB16I),Z===n.INT&&(ht=n.RGB32I)),T===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ht=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ht=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ht=n.RGBA32UI),Z===n.BYTE&&(ht=n.RGBA8I),Z===n.SHORT&&(ht=n.RGBA16I),Z===n.INT&&(ht=n.RGBA32I)),T===n.RGB&&(Z===n.UNSIGNED_SHORT&&Tt&&(ht=Tt.RGB16_EXT),Z===n.SHORT&&Tt&&(ht=Tt.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ht=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ht=n.R11F_G11F_B10F)),T===n.RGBA){let yt=St?Bl:De.getTransfer(at);Z===n.FLOAT&&(ht=n.RGBA32F),Z===n.HALF_FLOAT&&(ht=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ht=yt===qe?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&Tt&&(ht=Tt.RGBA16_EXT),Z===n.SHORT&&Tt&&(ht=Tt.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ht=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ht=n.RGB5_A1)}return(ht===n.R16F||ht===n.R32F||ht===n.RG16F||ht===n.RG32F||ht===n.RGBA16F||ht===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function m(I,T){let Z;return I?T===null||T===vs||T===Eo?Z=n.DEPTH24_STENCIL8:T===Ri?Z=n.DEPTH32F_STENCIL8:T===Oa&&(Z=n.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===vs||T===Eo?Z=n.DEPTH_COMPONENT24:T===Ri?Z=n.DEPTH_COMPONENT32F:T===Oa&&(Z=n.DEPTH_COMPONENT16),Z}function b(I,T){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==_n&&I.minFilter!==Ei?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function L(I){let T=new WeakRef(I);i.get(I).__ref=T,d.add(T),y.register(I,T,T)}function A(I){let T=i.get(I).__ref;T!==void 0&&(d.delete(T),y.unregister(T))}function N(I){F(I.target)}function k(I){H(I.target)}function F(I){I.removeEventListener("dispose",N),A(I),st(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function H(I){I.removeEventListener("dispose",k),A(I),G(I)}function K(){for(let I of d){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?H(T):F(T))}d.clear(),f.clear()}function st(I){let T=i.get(I);if(T.__webglInit===void 0)return;let Z=I.source,rt=u.get(Z);if(rt){let at=rt[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&B(I),Object.keys(rt).length===0&&u.delete(Z)}i.remove(I)}function B(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let Z=I.source,rt=u.get(Z);delete rt[T.__cacheKey],o.memory.textures--}function G(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Z=I.depthTexture;if(Z&&Z.renderTarget===I&&F(Z),I.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(T.__webglFramebuffer[at]))for(let St=0;St<T.__webglFramebuffer[at].length;St++)n.deleteFramebuffer(T.__webglFramebuffer[at][St]);else n.deleteFramebuffer(T.__webglFramebuffer[at]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[at])}else{if(Array.isArray(T.__webglFramebuffer))for(let at=0;at<T.__webglFramebuffer.length;at++)n.deleteFramebuffer(T.__webglFramebuffer[at]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let at=0;at<T.__webglColorRenderbuffer.length;at++)T.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[at]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let rt=I.textures;for(let at=0,St=rt.length;at<St;at++){let Tt=i.get(rt[at]);Tt.__webglTexture&&(n.deleteTexture(Tt.__webglTexture),o.memory.textures--),i.remove(rt[at])}i.remove(I)}let R=0;function U(){R=0}function D(){return R}function V(I){R=I}function it(){let I=R;return I>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function Y(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function nt(I,T){let Z=i.get(I);if(I.isVideoTexture&&xt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){let rt=I.image;if(rt===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(Z,I,T);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+T)}function dt(I,T){let Z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){Lt(Z,I,T);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+T)}function ot(I,T){let Z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){Lt(Z,I,T);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+T)}function ut(I,T){let Z=i.get(I);if(I.version>0&&Z.__version!==I.version){qt(Z,I,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+T)}let Et={[Nr]:n.REPEAT,[Os]:n.CLAMP_TO_EDGE,[yu]:n.MIRRORED_REPEAT},Bt={[_n]:n.NEAREST,[$u]:n.NEAREST_MIPMAP_NEAREST,[em]:n.NEAREST_MIPMAP_LINEAR,[Ei]:n.LINEAR,[Jx]:n.LINEAR_MIPMAP_NEAREST,[wo]:n.LINEAR_MIPMAP_LINEAR},Ut={[ty]:n.NEVER,[hm]:n.ALWAYS,[ey]:n.LESS,[lm]:n.LEQUAL,[ny]:n.EQUAL,[cm]:n.GEQUAL,[iy]:n.GREATER,[sy]:n.NOTEQUAL};function Xt(I,T){let Z=T.magFilter,rt=T.minFilter;if(T.type===Ri&&T.format!==ks&&T.format!==Vs&&t.has("OES_texture_float_linear")===!1&&((Z!==_n||rt!==_n&&rt!==$u)&&is("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=_n,rt=rt!==_n&&rt!==Ei&&T.mipmaps.length>0?$u:_n),n.texParameteri(I,n.TEXTURE_WRAP_S,Et[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Et[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Et[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Bt[Z]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Bt[rt]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_n||T.minFilter!==em&&T.minFilter!==wo||T.type===Ri&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function me(I,T){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",N),L(T));let rt=T.source,at=u.get(rt);at===void 0&&(at={},u.set(rt,at));let St=Y(T);if(St!==I.__cacheKey){at[St]===void 0&&(at[St]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),at[St].usedTimes++;let Tt=at[I.__cacheKey];Tt!==void 0&&(at[I.__cacheKey].usedTimes--,Tt.usedTimes===0&&B(T)),I.__cacheKey=St,I.__webglTexture=at[St].texture}return Z}function gt(I,T,Z){return Math.floor(Math.floor(I/Z)/T)}function Dt(I,T,Z,rt){let St=I.updateRanges;if(St.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Z,rt,T.data);else{St.sort((Vt,q)=>Vt.start-q.start);let Tt=0;for(let Vt=1;Vt<St.length;Vt++){let q=St[Tt],_t=St[Vt],It=q.start+q.count,O=gt(_t.start,T.width,4),z=gt(q.start,T.width,4);_t.start<=It+1&&O===z&&gt(_t.start+_t.count-1,T.width,4)===O?q.count=Math.max(q.count,_t.start+_t.count-q.start):(++Tt,St[Tt]=_t)}St.length=Tt+1;let ht=e.getParameter(n.UNPACK_ROW_LENGTH),yt=e.getParameter(n.UNPACK_SKIP_PIXELS),Pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Vt=0,q=St.length;Vt<q;Vt++){let _t=St[Vt],It=Math.floor(_t.start/4),O=Math.ceil(_t.count/4),z=It%T.width,W=Math.floor(It/T.width),et=O,j=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,z),e.pixelStorei(n.UNPACK_SKIP_ROWS,W),e.texSubImage2D(n.TEXTURE_2D,0,z,W,et,j,Z,rt,T.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ht),e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function Lt(I,T,Z){let rt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=n.TEXTURE_3D);let at=me(I,T),St=T.source;e.bindTexture(rt,I.__webglTexture,n.TEXTURE0+Z);let Tt=i.get(St);if(St.version!==Tt.__version||at===!0){if(e.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let j=De.getPrimaries(De.workingColorSpace),Mt=T.colorSpace===ar?null:De.getPrimaries(T.colorSpace),bt=T.colorSpace===ar||j===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let yt=_(T.image,!1,s.maxTextureSize);yt=lt(T,yt);let Pt=r.convert(T.format,T.colorSpace),Vt=r.convert(T.type),q=M(T.internalFormat,Pt,Vt,T.normalized,T.colorSpace,T.isVideoTexture);Xt(rt,T);let _t,It=T.mipmaps,O=T.isVideoTexture!==!0,z=Tt.__version===void 0||at===!0,W=St.dataReady,et=b(T,yt);if(T.isDepthTexture)q=m(T.format===Vs,T.type),z&&(O?e.texStorage2D(n.TEXTURE_2D,1,q,yt.width,yt.height):e.texImage2D(n.TEXTURE_2D,0,q,yt.width,yt.height,0,Pt,Vt,null));else if(T.isDataTexture)if(It.length>0){O&&z&&e.texStorage2D(n.TEXTURE_2D,et,q,It[0].width,It[0].height);for(let j=0,Mt=It.length;j<Mt;j++)_t=It[j],O?W&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,_t.width,_t.height,Pt,Vt,_t.data):e.texImage2D(n.TEXTURE_2D,j,q,_t.width,_t.height,0,Pt,Vt,_t.data);T.generateMipmaps=!1}else O?(z&&e.texStorage2D(n.TEXTURE_2D,et,q,yt.width,yt.height),W&&Dt(T,yt,Pt,Vt)):e.texImage2D(n.TEXTURE_2D,0,q,yt.width,yt.height,0,Pt,Vt,yt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&z&&e.texStorage3D(n.TEXTURE_2D_ARRAY,et,q,It[0].width,It[0].height,yt.depth);for(let j=0,Mt=It.length;j<Mt;j++)if(_t=It[j],T.format!==Ms)if(Pt!==null)if(O){if(W)if(T.layerUpdates.size>0){let bt=vm(_t.width,_t.height,T.format,T.type);for(let Rt of T.layerUpdates){let Ft=_t.data.subarray(Rt*bt/_t.data.BYTES_PER_ELEMENT,(Rt+1)*bt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,Rt,_t.width,_t.height,1,Pt,Ft)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,_t.width,_t.height,yt.depth,Pt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,q,_t.width,_t.height,yt.depth,0,_t.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?W&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,_t.width,_t.height,yt.depth,Pt,Vt,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,j,q,_t.width,_t.height,yt.depth,0,Pt,Vt,_t.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{O&&z&&e.texStorage2D(n.TEXTURE_2D,et,q,It[0].width,It[0].height);for(let j=0,Mt=It.length;j<Mt;j++)_t=It[j],T.format!==Ms?Pt!==null?O?W&&e.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,_t.width,_t.height,Pt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,j,q,_t.width,_t.height,0,_t.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?W&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,_t.width,_t.height,Pt,Vt,_t.data):e.texImage2D(n.TEXTURE_2D,j,q,_t.width,_t.height,0,Pt,Vt,_t.data)}else if(T.isDataArrayTexture)if(O){if(z&&e.texStorage3D(n.TEXTURE_2D_ARRAY,et,q,yt.width,yt.height,yt.depth),W)if(T.layerUpdates.size>0){let j=vm(yt.width,yt.height,T.format,T.type);for(let Mt of T.layerUpdates){let bt=yt.data.subarray(Mt*j/yt.data.BYTES_PER_ELEMENT,(Mt+1)*j/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Mt,yt.width,yt.height,1,Pt,Vt,bt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Pt,Vt,yt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,q,yt.width,yt.height,yt.depth,0,Pt,Vt,yt.data);else if(T.isData3DTexture)O?(z&&e.texStorage3D(n.TEXTURE_3D,et,q,yt.width,yt.height,yt.depth),W&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Pt,Vt,yt.data)):e.texImage3D(n.TEXTURE_3D,0,q,yt.width,yt.height,yt.depth,0,Pt,Vt,yt.data);else if(T.isFramebufferTexture){if(z)if(O)e.texStorage2D(n.TEXTURE_2D,et,q,yt.width,yt.height);else{let j=yt.width,Mt=yt.height;for(let bt=0;bt<et;bt++)e.texImage2D(n.TEXTURE_2D,bt,q,j,Mt,0,Pt,Vt,null),j>>=1,Mt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let j=n.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),yt.hasAttribute("drawable")||yt.setAttribute("drawable",""),yt.parentNode!==j){j.appendChild(yt),f.add(T),j.onpaint=Ft=>{let ge=Ft.changedElements;for(let Qe of f)ge.includes(Qe.image)&&(Qe.needsUpdate=!0)},j.requestPaint();return}let Mt;try{Mt=j.getElementImageDefaultSize(yt)}catch(Ft){if(Ft.name!=="InvalidStateError")throw Ft;j.requestPaint();return}let bt=Math.ceil(Mt.width),Rt=Math.ceil(Mt.height);if(bt===0||Rt===0)return;(z||I.__width!==bt||I.__height!==Rt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,bt,Rt,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=bt,I.__height=Rt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,yt,{width:bt,height:Rt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(It.length>0){if(O&&z){let j=vt(It[0]);e.texStorage2D(n.TEXTURE_2D,et,q,j.width,j.height)}for(let j=0,Mt=It.length;j<Mt;j++)_t=It[j],O?W&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,Pt,Vt,_t):e.texImage2D(n.TEXTURE_2D,j,q,Pt,Vt,_t);T.generateMipmaps=!1}else if(O){if(z){let j=vt(yt);e.texStorage2D(n.TEXTURE_2D,et,q,j.width,j.height)}W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,Vt,yt)}else e.texImage2D(n.TEXTURE_2D,0,q,Pt,Vt,yt);S(T)&&T.mipmapsAutoUpdate===!0&&v(rt),Tt.__version=St.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function qt(I,T,Z){if(T.image.length!==6)return;let rt=me(I,T),at=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Z);let St=i.get(at);if(at.version!==St.__version||rt===!0){e.activeTexture(n.TEXTURE0+Z);let Tt=De.getPrimaries(De.workingColorSpace),ht=T.colorSpace===ar?null:De.getPrimaries(T.colorSpace),yt=T.colorSpace===ar||Tt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Pt=T.isCompressedTexture||T.image[0].isCompressedTexture,Vt=T.image[0]&&T.image[0].isDataTexture,q=[];for(let Rt=0;Rt<6;Rt++)!Pt&&!Vt?q[Rt]=_(T.image[Rt],!0,s.maxCubemapSize):q[Rt]=Vt?T.image[Rt].image:T.image[Rt],q[Rt]=lt(T,q[Rt]);let _t=q[0],It=r.convert(T.format,T.colorSpace),O=r.convert(T.type),z=M(T.internalFormat,It,O,T.normalized,T.colorSpace),W=T.isVideoTexture!==!0,et=St.__version===void 0||rt===!0,j=at.dataReady,Mt=b(T,_t);Xt(n.TEXTURE_CUBE_MAP,T);let bt;if(T.isDepthTexture){if(z=m(T.format===Vs,T.type),et)if(W)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,z,_t.width,_t.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,z,_t.width,_t.height,0,It,O,null)}else if(Pt){W&&et&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,z,_t.width,_t.height);for(let Rt=0;Rt<6;Rt++){bt=q[Rt].mipmaps;for(let Ft=0;Ft<bt.length;Ft++){let ge=bt[Ft];T.format!==Ms?It!==null?W?j&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ft,0,0,ge.width,ge.height,It,ge.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ft,z,ge.width,ge.height,0,ge.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ft,0,0,ge.width,ge.height,It,O,ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ft,z,ge.width,ge.height,0,It,O,ge.data)}}}else{if(bt=T.mipmaps,W&&et){bt.length>0&&Mt++;let Rt=vt(q[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,z,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(Vt){W?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,q[Rt].width,q[Rt].height,It,O,q[Rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,z,q[Rt].width,q[Rt].height,0,It,O,q[Rt].data);for(let Ft=0;Ft<bt.length;Ft++){let Qe=bt[Ft].image[Rt].image;W?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ft+1,0,0,Qe.width,Qe.height,It,O,Qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ft+1,z,Qe.width,Qe.height,0,It,O,Qe.data)}}else{W?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,It,O,q[Rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,z,It,O,q[Rt]);for(let Ft=0;Ft<bt.length;Ft++){let ge=bt[Ft];W?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ft+1,0,0,It,O,ge.image[Rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ft+1,z,It,O,ge.image[Rt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),St.__version=at.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ot(I,T,Z,rt,at,St){let Tt=r.convert(Z.format,Z.colorSpace),ht=r.convert(Z.type),yt=M(Z.internalFormat,Tt,ht,Z.normalized,Z.colorSpace),Pt=i.get(T),Vt=i.get(Z);if(Vt.__renderTarget=T,!Pt.__hasExternalTextures){let q=Math.max(1,T.width>>St),_t=Math.max(1,T.height>>St);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,St,yt,q,_t,T.depth,0,Tt,ht,null):e.texImage2D(at,St,yt,q,_t,0,Tt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),$(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,at,Vt.__webglTexture,0,Ge(T)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,at,Vt.__webglTexture,St),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(I,T,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let rt=T.depthTexture,at=rt&&rt.isDepthTexture?rt.type:null,St=m(T.stencilBuffer,at),Tt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;$(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge(T),St,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge(T),St,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,St,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,I)}else{let rt=T.textures;for(let at=0;at<rt.length;at++){let St=rt[at],Tt=r.convert(St.format,St.colorSpace),ht=r.convert(St.type),yt=M(St.internalFormat,Tt,ht,St.normalized,St.colorSpace);$(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge(T),yt,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge(T),yt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,yt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(I,T,Z){let rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=i.get(T.depthTexture);at.__renderTarget=T;let St=rt?T.depthTexture.image[0]:T.depthTexture.image;(!at.__webglTexture||St.width!==T.width||St.height!==T.height)&&(St.width=T.width,St.height=T.height,T.depthTexture.needsUpdate=!0),rt?ut(T.depthTexture,0):nt(T.depthTexture,0);let Tt=at.__webglTexture,ht=Ge(T),yt=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,Pt=T.depthTexture.format===Vs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ks)$(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,yt,Tt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,yt,Tt,0);else if(T.depthTexture.format===Vs)$(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,yt,Tt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,yt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(I){let T=i.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let rt=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){let at=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",at)};rt.addEventListener("dispose",at),T.__depthDisposeCallback=at}T.__boundDepthTexture=rt}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let rt=0;rt<6;rt++)Gt(T.__webglFramebuffer[rt],I,rt);else I.texture.mipmaps.length>0?Gt(T.__webglFramebuffer[0],I,0):Gt(T.__webglFramebuffer,I,0);else if(Z){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=n.createRenderbuffer(),ie(T.__webglDepthbuffer[rt],I,!1);else{let at=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,St),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,St)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ie(T.__webglDepthbuffer,I,!1);else{let at=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,St),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,St)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function be(I,T,Z){let rt=i.get(I);T!==void 0&&Ot(rt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&ne(I)}function Me(I){let T=I.texture,Z=i.get(I),rt=i.get(T);I.addEventListener("dispose",k),L(I);let at=I.textures,St=I.isWebGLCubeRenderTarget===!0,Tt=at.length>1;if(Tt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=T.version,o.memory.textures++),St){Z.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(T.mipmaps.length>0){Z.__webglFramebuffer[ht]=[];for(let yt=0;yt<T.mipmaps.length;yt++)Z.__webglFramebuffer[ht][yt]=n.createFramebuffer()}else Z.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ht=0;ht<T.mipmaps.length;ht++)Z.__webglFramebuffer[ht]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let ht=0,yt=at.length;ht<yt;ht++){let Pt=i.get(at[ht]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&$(I)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ht=0;ht<at.length;ht++){let yt=at[ht];Z.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[ht]);let Pt=r.convert(yt.format,yt.colorSpace),Vt=r.convert(yt.type),q=M(yt.internalFormat,Pt,Vt,yt.normalized,yt.colorSpace,I.isXRRenderTarget===!0),_t=Ge(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,q,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,Z.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(Z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(St){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),Xt(n.TEXTURE_CUBE_MAP,T);for(let ht=0;ht<6;ht++)if(T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)Ot(Z.__webglFramebuffer[ht][yt],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,yt);else Ot(Z.__webglFramebuffer[ht],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);S(T)?v(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let ht=0,yt=at.length;ht<yt;ht++){let Pt=at[ht],Vt=i.get(Pt),q=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(q=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(q,Vt.__webglTexture),Xt(q,Pt),Ot(Z.__webglFramebuffer,I,Pt,n.COLOR_ATTACHMENT0+ht,q,0),S(Pt)&&v(q)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,rt.__webglTexture),Xt(ht,T),T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)Ot(Z.__webglFramebuffer[yt],I,T,n.COLOR_ATTACHMENT0,ht,yt);else Ot(Z.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,ht,0);S(T)?v(ht):T.mipmaps.length>0&&n.texParameteri(ht,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ne(I)}function Q(I){let T=I.textures;for(let Z=0,rt=T.length;Z<rt;Z++){let at=T[Z];if(S(at)&&at.mipmapsAutoUpdate===!0){let St=E(I),Tt=i.get(at).__webglTexture;e.bindTexture(St,Tt),v(St),e.unbindTexture()}}}let ze=[];function ye(I){if(I.samples>0){if($(I)===!1){let T=I.textures,Z=I.width,rt=I.height,at=n.COLOR_BUFFER_BIT,St=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(I),ht=T.length>1;if(ht)for(let Pt=0;Pt<T.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Pt=0;Pt<T.length;Pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Pt]);let Vt=i.get(T[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Vt,0)}n.blitFramebuffer(0,0,Z,rt,0,0,Z,rt,at,n.NEAREST),l===!0&&(ze.length=0,ze.push(n.COLOR_ATTACHMENT0+Pt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ze.push(St),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Pt=0;Pt<T.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Pt]);let Vt=i.get(T[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,Vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ge(I){return Math.min(s.maxSamples,I.samples)}function $(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xt(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function lt(I,T){let Z=I.colorSpace,rt=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==kl&&Z!==ar&&(De.getTransfer(Z)===qe?(rt!==Ms||at!==Bi)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",Z)),T}function vt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=U,this.getTextureUnits=D,this.setTextureUnits=V,this.setTexture2D=nt,this.setTexture2DArray=dt,this.setTexture3D=ot,this.setTextureCube=ut,this.rebindTextures=be,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=$,this.dispose=K}function T2(n,t){function e(i,s=ar){let r,o=De.getTransfer(s);if(i===Bi)return n.UNSIGNED_BYTE;if(i===qu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nm)return n.BYTE;if(i===im)return n.SHORT;if(i===Oa)return n.UNSIGNED_SHORT;if(i===Xu)return n.INT;if(i===vs)return n.UNSIGNED_INT;if(i===Ri)return n.FLOAT;if(i===Wn)return n.HALF_FLOAT;if(i===om)return n.ALPHA;if(i===am)return n.RGB;if(i===Ms)return n.RGBA;if(i===ks)return n.DEPTH_COMPONENT;if(i===Vs)return n.DEPTH_STENCIL;if(i===Zu)return n.RED;if(i===Ju)return n.RED_INTEGER;if(i===qr)return n.RG;if(i===Ku)return n.RG_INTEGER;if(i===ju)return n.RGBA_INTEGER;if(i===wc||i===Ec||i===Tc||i===Ac)if(o===qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ec)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ac)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qu||i===tf||i===ef||i===nf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ef)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sf||i===rf||i===of||i===af||i===lf||i===Rc||i===cf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sf||i===rf)return o===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===of)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===af)return r.COMPRESSED_R11_EAC;if(i===lf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Rc)return r.COMPRESSED_RG11_EAC;if(i===cf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hf||i===uf||i===ff||i===df||i===pf||i===mf||i===gf||i===xf||i===yf||i===_f||i===vf||i===Mf||i===bf||i===Sf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ff)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===df)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_f)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wf||i===Ef||i===Tf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wf)return o===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ef)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Af||i===Rf||i===Cc||i===Cf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Af)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Eo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var A2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R2=`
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

}`,Im=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Yl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ti({vertexShader:A2,fragmentShader:R2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new Hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pm=class extends Bs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,d=null,y=typeof XRWebGLBinding<"u",g=new Im,x={},_=e.getContextAttributes(),S=null,v=null,E=[],M=[],m=new wt,b=null,L=null,A=new gi;A.viewport=new an;let N=new gi;N.viewport=new an;let k=[A,N],F=new Wu,H=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=E[Y];return nt===void 0&&(nt=new wa,E[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=E[Y];return nt===void 0&&(nt=new wa,E[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=E[Y];return nt===void 0&&(nt=new wa,E[Y]=nt),nt.getHandSpace()};function st(Y){let nt=M.indexOf(Y.inputSource);if(nt===-1)return;let dt=E[nt];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,c||o),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",G);for(let Y=0;Y<E.length;Y++){let nt=M[Y];nt!==null&&(M[Y]=null,E[Y].disconnect(nt))}H=null,K=null,g.reset();for(let Y in x)delete x[Y];if(t.setRenderTarget(S),u=null,p=null,f=null,s=null,v=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(m.width,m.height,!1),L!==null){let Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",B),s.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,ot=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=_.stencil?Vs:ks,ot=_.stencil?Eo:vs);let Et={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Et),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new An(p.textureWidth,p.textureHeight,{format:Ms,type:Bi,depthTexture:new ir(p.textureWidth,p.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let dt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new An(u.framebufferWidth,u.framebufferHeight,{format:Ms,type:Bi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(Y){for(let nt=0;nt<Y.removed.length;nt++){let dt=Y.removed[nt],ot=M.indexOf(dt);ot>=0&&(M[ot]=null,E[ot].disconnect(dt))}for(let nt=0;nt<Y.added.length;nt++){let dt=Y.added[nt],ot=M.indexOf(dt);if(ot===-1){for(let Et=0;Et<E.length;Et++)if(Et>=M.length){M.push(dt),ot=Et;break}else if(M[Et]===null){M[Et]=dt,ot=Et;break}if(ot===-1)break}let ut=E[ot];ut&&ut.connect(dt)}}function R(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let nt=Y.near,dt=Y.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(dt=g.depthFar)),F.near=N.near=A.near=nt,F.far=N.far=A.far=dt,(H!==F.near||K!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,K=F.far),F.layers.mask=Y.layers.mask|6,A.layers.mask=F.layers.mask&-5,N.layers.mask=F.layers.mask&-3;let ot=Y.parent,ut=F.cameras;R(F,ot);for(let Et=0;Et<ut.length;Et++)R(ut[Et],ot);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),U(Y,F,ot)};function U(Y,nt,dt){dt===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=uo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(Y){l=Y,p!==null&&(p.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Y){return x[Y]};let D=null;function V(Y,nt){if(h=nt.getViewerPose(c||o),d=nt,h!==null){let dt=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let ot=!1;dt.length!==F.cameras.length&&(F.cameras.length=0,ot=!0);for(let Ut=0;Ut<dt.length;Ut++){let Xt=dt[Ut],me=null;if(u!==null)me=u.getViewport(Xt);else{let Dt=f.getViewSubImage(p,Xt);me=Dt.viewport,Ut===0&&(t.setRenderTargetTextures(v,Dt.colorTexture,Dt.depthStencilTexture),t.setRenderTarget(v))}let gt=k[Ut];gt===void 0&&(gt=new gi,gt.layers.enable(Ut),gt.viewport=new an,k[Ut]=gt),gt.matrix.fromArray(Xt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Xt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(me.x,me.y,me.width,me.height),Ut===0&&(F.matrix.copy(gt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ot===!0&&F.cameras.push(gt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let Ut=f.getDepthInformation(dt[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(Ut,s.renderState)}if(ut&&ut.includes("camera-access")&&y){t.state.unbindTexture(),f=i.getBinding();for(let Ut=0;Ut<dt.length;Ut++){let Xt=dt[Ut].camera;if(Xt){let me=x[Xt];me||(me=new Yl,x[Xt]=me);let gt=f.getCameraImage(Xt);me.sourceTexture=gt}}}}for(let dt=0;dt<E.length;dt++){let ot=M[dt],ut=E[dt];ot!==null&&ut!==void 0&&ut.update(ot,nt,c||o)}D&&D(Y,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),d=null}let it=new ky;it.setAnimationLoop(V),this.setAnimationLoop=function(Y){D=Y},this.dispose=function(){}}},C2=new We,Yy=new xe;Yy.set(-1,0,0,0,1,0,0,0,1);function I2(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,xm(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,_,S,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),p(g,x),x.isMeshPhysicalMaterial&&u(g,x,v)):x.isMeshMatcapMaterial?(r(g,x),d(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,_,S):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===In&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===In&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),S=_.envMap,v=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(C2.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Yy),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,S){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=S*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function p(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===In&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function P2(n,t,e,i){let s={},r={};function o(_,S){let v=S.program;i.uniformBlockBinding(_,v,s[_.id])}function a(_,S){let v=s[_.id];v===void 0&&(d(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",g));let E=S.program;i.updateUBOMapping(_,E);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let S=n.createBuffer(),v=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,v,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],v=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,m=v.length;M<m;M++){let b=v[M];if(Array.isArray(b))for(let L=0,A=b.length;L<A;L++)h(b[L],M,L,E);else h(b,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,S,v,E){if(p(_,S,v,E)===!0){let M=_.__offset,m=_.value;if(Array.isArray(m)){let b=0;for(let L=0;L<m.length;L++){let A=m[L],N=y(A,!0);f(A,_.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function f(_,S,v){typeof _=="number"||typeof _=="boolean"?S[v]=_:_.isMatrix3?(S[v]=_.elements[0],S[v+1]=_.elements[1],S[v+2]=_.elements[2],S[v+3]=0,S[v+4]=_.elements[3],S[v+5]=_.elements[4],S[v+6]=_.elements[5],S[v+7]=0,S[v+8]=_.elements[6],S[v+9]=_.elements[7],S[v+10]=_.elements[8],S[v+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-v),v):_.toArray(S,v)}function p(_,S,v,E){let M=_.value,m=S+"_"+v;if(Array.isArray(M)){E[m]===void 0&&(E[m]=[]);let b=E[m],L=!1;for(let A=0;A<M.length;A++)u(M[A],b,A)===!0&&(L=!0);return L}return u(M,E,m)}function u(_,S,v){if(S[v]===void 0)return typeof _=="number"||typeof _=="boolean"?S[v]=_:ArrayBuffer.isView(_)?S[v]=_.slice():S[v]=_.clone(),!0;{let E=S[v];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return S[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function d(_){let S=_.uniforms,v=0,E=16;for(let m=0,b=S.length;m<b;m++){let L=Array.isArray(S[m])?S[m]:[S[m]];for(let A=0,N=L.length;A<N;A++){let k=L[A],F=Array.isArray(k.value)?k.value:[k.value],H=Array.isArray(S[m])||Array.isArray(k.value),K=v;for(let B=0,G=F.length;B<G;B++){let R=F[B],U=y(R,H),D=v%E,V=D%U.boundary,it=D+V;v+=V,it!==0&&E-it<U.storage&&(v+=E-it),B===0&&(K=v),v+=U.storage}let st=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new st((v-K)/Float32Array.BYTES_PER_ELEMENT),k.__offset=K}}let M=v%E;return M>0&&(v+=E-M),_.__size=v,_.__cache={},this}function y(_,S){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(_){let S=_.target;S.removeEventListener("dispose",g),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:x}}var L2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ws=null;function D2(){return Ws===null&&(Ws=new $l(L2,16,16,qr,Wn),Ws.name="DFG_LUT",Ws.minFilter=Ei,Ws.magFilter=Ei,Ws.wrapS=Os,Ws.wrapT=Os,Ws.generateMipmaps=!1,Ws.needsUpdate=!0),Ws}var Uf=class{constructor(t={}){let{canvas:e=ry(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Bi}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let y=u,g=new Set([ju,Ku,Ju]),x=new Set([Bi,vs,Oa,Eo,qu,Yu]),_=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,m=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,k=null,F=null,H=null,K=null;this._outputColorSpace=Nn;let st=0,B=0,G=null,R=-1,U=null,D=new an,V=new an,it=null,Y=new At(0),nt=0,dt=e.width,ot=e.height,ut=1,Et=null,Bt=null,Ut=new an(0,0,dt,ot),Xt=new an(0,0,dt,ot),me=!1,gt=new Or,Dt=new Su,Lt=!1,qt=!1,Ot=new We,ie=new X,Gt=new an,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Me(){return G===null?ut:1}let Q=i;function ze(C,tt){return e.getContext(C,tt)}let ye,Ge,$,xt,lt,vt,I,T,Z,rt,at,St,Tt,ht,yt,Pt,Vt,q,_t,It,O,z,W;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),Q===null){let tt="webgl2";if(Q=ze(tt,C),Q===null)throw ze(tt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(C){throw e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),ce("WebGLRenderer: "+C.message),C}function et(){ye=new WE(Q),ye.init(),O=new T2(Q,ye),Ge=new DE(Q,ye,t,O),$=new w2(Q,ye),Ge.reversedDepthBuffer&&p&&$.buffers.depth.setReversed(!0),F=Q.createFramebuffer(),H=Q.createFramebuffer(),K=Q.createFramebuffer(),xt=new qE(Q),lt=new h2,vt=new E2(Q,ye,$,lt,Ge,O,xt),I=new VE(A),T=new Xb(Q),z=new PE(Q,T),Z=new $E(Q,T,xt,z),rt=new ZE(Q,Z,T,z,xt),q=new YE(Q,Ge,vt),yt=new NE(lt),at=new c2(A,I,ye,Ge,z,yt),St=new I2(A,lt),Tt=new f2,ht=new y2(ye),Vt=new IE(A,I,$,rt,d,l),Pt=new S2(A,rt,Ge),W=new P2(Q,xt,Ge,$),_t=new LE(Q,ye,xt),It=new XE(Q,ye,xt),xt.programs=at.programs,A.capabilities=Ge,A.extensions=ye,A.properties=lt,A.renderLists=Tt,A.shadowMap=Pt,A.state=$,A.info=xt}y!==Bi&&(L=new KE(y,e.width,e.height,a,s,r));let j=new Pm(A,Q);this.xr=j,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let C=ye.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ye.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(C){C===void 0||C===ut||(ut=C,this.setSize(dt,ot,!1))},this.getSize=function(C){return C.set(dt,ot)},this.setSize=function(C,tt,pt=!0){if(j.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=C,ot=tt,e.width=Math.floor(C*ut),e.height=Math.floor(tt*ut),pt===!0&&(e.style.width=C+"px",e.style.height=tt+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,C,tt)},this.getDrawingBufferSize=function(C){return C.set(dt*ut,ot*ut).floor()},this.setDrawingBufferSize=function(C,tt,pt){dt=C,ot=tt,ut=pt,e.width=Math.floor(C*pt),e.height=Math.floor(tt*pt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,C,tt)},this.setEffects=function(C){if(y===Bi){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let tt=0;tt<C.length;tt++)if(C[tt].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(Ut)},this.setViewport=function(C,tt,pt,ct){C.isVector4?Ut.set(C.x,C.y,C.z,C.w):Ut.set(C,tt,pt,ct),$.viewport(D.copy(Ut).multiplyScalar(Me()).round())},this.getScissor=function(C){return C.copy(Xt)},this.setScissor=function(C,tt,pt,ct){C.isVector4?Xt.set(C.x,C.y,C.z,C.w):Xt.set(C,tt,pt,ct),$.scissor(V.copy(Xt).multiplyScalar(Me()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(C){$.setScissorTest(me=C)},this.setOpaqueSort=function(C){Et=C},this.setTransparentSort=function(C){Bt=C},this.getClearColor=function(C){return C.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(C=!0,tt=!0,pt=!0){let ct=0;if(C){let ft=!1;if(G!==null){let zt=G.texture.format;ft=g.has(zt)}if(ft){let zt=G.texture.type,jt=x.has(zt),Ht=Vt.getClearColor(),Yt=Vt.getClearAlpha(),re=Ht.r,de=Ht.g,Oe=Ht.b;jt?(_[0]=re,_[1]=de,_[2]=Oe,_[3]=Yt,Q.clearBufferuiv(Q.COLOR,0,_)):(S[0]=re,S[1]=de,S[2]=Oe,S[3]=Yt,Q.clearBufferiv(Q.COLOR,0,S))}else ct|=Q.COLOR_BUFFER_BIT}tt&&(ct|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(ct|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&Q.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),k=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),L!==null&&L.dispose(),Vt.dispose(),Tt.dispose(),ht.dispose(),vt.dispose(),lt.dispose(),I.dispose(),rt.dispose(),Z.dispose(),z.dispose(),W.dispose(),at.dispose(),j.dispose(),j.removeEventListener("sessionstart",hi),j.removeEventListener("sessionend",ui),oe.stop()};function Mt(C){C.preventDefault(),Hl("WebGLRenderer: Context Lost."),N=!0}function bt(){Hl("WebGLRenderer: Context Restored."),N=!1;let C=xt.autoReset,tt=Pt.enabled,pt=Pt.autoUpdate,ct=Pt.needsUpdate,ft=Pt.type;et(),xt.autoReset=C,Pt.enabled=tt,Pt.autoUpdate=pt,Pt.needsUpdate=ct,Pt.type=ft}function Rt(C){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ft(C){let tt=C.target;tt.removeEventListener("dispose",Ft),ge(tt)}function ge(C){Qe(C),lt.remove(C)}function Qe(C){let tt=lt.get(C).programs;tt!==void 0&&(tt.forEach(function(pt){at.releaseProgram(pt)}),(C.isShaderMaterial||C.isNodeMaterial)&&at.releaseShaderCache(C))}this.renderBufferDirect=function(C,tt,pt,ct,ft,zt){tt===null&&(tt=ne);let jt=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,Ht=lp(C,tt,pt,ct,ft);$.setMaterial(ct,jt);let Yt=pt.index,re=1;if(ct.wireframe===!0){if(Yt=Z.getWireframeAttribute(pt),Yt===void 0)return;re=2}let de=pt.drawRange,Oe=pt.attributes.position,te=de.start*re,Le=(de.start+de.count)*re;zt!==null&&(te=Math.max(te,zt.start*re),Le=Math.min(Le,(zt.start+zt.count)*re)),Yt!==null?(te=Math.max(te,0),Le=Math.min(Le,Yt.count)):Oe!=null&&(te=Math.max(te,0),Le=Math.min(Le,Oe.count));let En=Le-te;if(En<0||En===1/0)return;z.setup(ft,ct,Ht,pt,Yt);let fn,on=_t;if(Yt!==null&&(fn=T.get(Yt),on=It,on.setIndex(fn)),ft.isMesh)ct.wireframe===!0?($.setLineWidth(ct.wireframeLinewidth*Me()),on.setMode(Q.LINES)):on.setMode(Q.TRIANGLES);else if(ft.isLine){let fi=ct.linewidth;fi===void 0&&(fi=1),$.setLineWidth(fi*Me()),ft.isLineSegments?on.setMode(Q.LINES):ft.isLineLoop?on.setMode(Q.LINE_LOOP):on.setMode(Q.LINE_STRIP)}else ft.isPoints?on.setMode(Q.POINTS):ft.isSprite&&on.setMode(Q.TRIANGLES);if(ft.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))on.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let fi=ft._multiDrawStarts,Qt=ft._multiDrawCounts,Si=ft._multiDrawCount,Je=Yt?T.get(Yt).bytesPerElement:1,so=lt.get(ct).currentProgram.getUniforms();for(let di=0;di<Si;di++)so.setValue(Q,"_gl_DrawID",di),on.render(fi[di]/Je,Qt[di])}else if(ft.isInstancedMesh)on.renderInstances(te,En,ft.count);else if(pt.isInstancedBufferGeometry){let fi=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Qt=Math.min(pt.instanceCount,fi);on.renderInstances(te,En,Qt)}else on.render(te,En)};function kn(C,tt,pt,ct){k!==null&&C.isNodeMaterial&&k.setObject(ct,C),Lt===!0&&yt.setState(C,pt,!1),C.transparent===!0&&C.side===$e&&C.forceSinglePass===!1?(C.side=In,C.needsUpdate=!0,Ni(C,tt,ct),C.side=Wr,C.needsUpdate=!0,Ni(C,tt,ct),C.side=$e):Ni(C,tt,ct)}this.compile=function(C,tt,pt=null){pt===null&&(pt=C),k!==null&&k.renderStart(C,tt,pt),M=ht.get(pt),M.init(tt),b.push(M),pt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(tt.layers)&&(M.pushLight(ft),ft.castShadow&&M.pushShadow(ft))}),C!==pt&&C.traverseVisible(function(ft){ft.isLight&&ft.layers.test(tt.layers)&&(M.pushLight(ft),ft.castShadow&&M.pushShadow(ft))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),qt=this.localClippingEnabled,Lt=yt.init(this.clippingPlanes,qt),Lt===!0&&yt.setGlobalState(this.clippingPlanes,tt),k!==null&&Pt.render(M.state.shadowsArray,pt,tt);let ct=new Set;return C.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let zt=ft.material;if(zt)if(Array.isArray(zt))for(let jt=0;jt<zt.length;jt++){let Ht=zt[jt];kn(Ht,pt,tt,ft),ct.add(Ht)}else kn(zt,pt,tt,ft),ct.add(zt)}),M=b.pop(),k!==null&&k.renderEnd(),ct},this.compileAsync=function(C,tt,pt=null){let ct=this.compile(C,tt,pt);return new Promise(ft=>{function zt(){if(ct.forEach(function(jt){let Yt=lt.get(jt).currentProgram;(Yt===void 0||Yt.isReady())&&ct.delete(jt)}),ct.size===0){ft(C);return}setTimeout(zt,10)}ye.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let bi=null;function Di(C){bi&&bi(C)}function hi(){oe.stop()}function ui(){oe.start()}let oe=new ky;oe.setAnimationLoop(Di),typeof self<"u"&&oe.setContext(self),this.setAnimationLoop=function(C){bi=C,j.setAnimationLoop(C),C===null?oe.stop():oe.start()},j.addEventListener("sessionstart",hi),j.addEventListener("sessionend",ui),this.render=function(C,tt){if(tt!==void 0&&tt.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(C,tt);let pt=j.enabled===!0&&j.isPresenting===!0,ct=L!==null&&(G===null||pt)&&L.begin(A,G);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(tt),tt=j.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,tt,G),M=ht.get(C,b.length),M.init(tt),M.state.textureUnits=vt.getTextureUnits(),b.push(M),Ot.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),tt.isArrayCamera?Dt.setFromArrayCamera(tt):gt.setFromProjectionMatrix(Ot,ns,tt.reversedDepth),qt=this.localClippingEnabled,Lt=yt.init(this.clippingPlanes,qt),E=Tt.get(C,m.length),E.init(),m.push(E),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){let jt=A.xr.getDepthSensingMesh();jt!==null&&fe(jt,tt,-1/0,A.sortObjects)}fe(C,tt,0,A.sortObjects),E.finish(),k!==null&&k.updateLights(M.state.lightsArray),A.sortObjects===!0&&E.sort(Et,Bt),be=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,be&&Vt.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&yt.beginShadows();let ft=M.state.shadowsArray;if(Pt.render(ft,C,tt),Lt===!0&&yt.endShadows(),(ct&&L.hasRenderPass())===!1){let jt=E.opaque,Ht=E.transmissive;if(M.setupLights(),tt.isArrayCamera){let Yt=tt.cameras;if(Ht.length>0)for(let re=0,de=Yt.length;re<de;re++){let Oe=Yt[re];un(jt,Ht,C,Oe)}be&&Vt.render(C);for(let re=0,de=Yt.length;re<de;re++){let Oe=Yt[re];hn(E,C,Oe,Oe.viewport)}}else Ht.length>0&&un(jt,Ht,C,tt),be&&Vt.render(C),hn(E,C,tt)}G!==null&&B===0&&(vt.updateMultisampleRenderTarget(G),vt.updateRenderTargetMipmap(G)),ct&&L.end(A),C.isScene===!0&&C.onAfterRender(A,C,tt),z.resetDefaultState(),R=-1,U=null,b.pop(),b.length>0?(M=b[b.length-1],vt.setTextureUnits(M.state.textureUnits),Lt===!0&&yt.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,k!==null&&k.renderEnd()};function fe(C,tt,pt,ct){if(C.visible===!1)return;if(C.layers.test(tt.layers)){if(C.isGroup)pt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(tt);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let jt=tt.isArrayCamera?Dt:gt;if(!C.frustumCulled||C.intersectsFrustum(jt)){ct&&Gt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ot);let Ht=rt.update(C),Yt=C.material;Yt.visible&&E.push(C,Ht,Yt,pt,Gt.z,null,tt)}}else if(C.isMesh||C.isLine||C.isPoints){let jt=tt.isArrayCamera?Dt:gt;if(!C.frustumCulled||C.intersectsFrustum(jt)){let Ht=rt.update(C),Yt=C.material;if(ct&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Gt.copy(C.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),Gt.copy(Ht.boundingSphere.center)),Gt.applyMatrix4(C.matrixWorld).applyMatrix4(Ot)),Array.isArray(Yt)){let re=Ht.groups;for(let de=0,Oe=re.length;de<Oe;de++){let te=re[de],Le=Yt[te.materialIndex];Le&&Le.visible&&E.push(C,Ht,Le,pt,Gt.z,te,tt)}}else Yt.visible&&E.push(C,Ht,Yt,pt,Gt.z,null,tt)}}}let zt=C.children;for(let jt=0,Ht=zt.length;jt<Ht;jt++)fe(zt[jt],tt,pt,ct)}function hn(C,tt,pt,ct){let{opaque:ft,transmissive:zt,transparent:jt}=C;M.setupLightsView(pt),Lt===!0&&yt.setGlobalState(A.clippingPlanes,pt),ct&&$.viewport(D.copy(ct)),ft.length>0&&xn(ft,tt,pt),zt.length>0&&xn(zt,tt,pt),jt.length>0&&xn(jt,tt,pt),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function un(C,tt,pt,ct){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ct.id]===void 0){let te=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ct.id]=new An(1,1,{generateMipmaps:!0,type:te?Wn:Bi,minFilter:wo,samples:Math.max(4,Ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let zt=M.state.transmissionRenderTarget[ct.id],jt=ct.viewport||D;zt.setSize(jt.z*A.transmissionResolutionScale,jt.w*A.transmissionResolutionScale);let Ht=A.getRenderTarget(),Yt=A.getActiveCubeFace(),re=A.getActiveMipmapLevel();A.setRenderTarget(zt),A.getClearColor(Y),nt=A.getClearAlpha(),nt<1&&A.setClearColor(16777215,.5),A.clear(),be&&Vt.render(pt);let de=A.toneMapping;A.toneMapping=Gs;let Oe=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),M.setupLightsView(ct),Lt===!0&&yt.setGlobalState(A.clippingPlanes,ct),xn(C,pt,ct),vt.updateMultisampleRenderTarget(zt),vt.updateRenderTargetMipmap(zt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Le=0,En=tt.length;Le<En;Le++){let fn=tt[Le],{object:on,geometry:fi,material:Qt,group:Si}=fn;if(Qt.side===$e&&on.layers.test(ct.layers)){let Je=Qt.side;Qt.side=In,Qt.needsUpdate=!0,wn(on,pt,ct,fi,Qt,Si),Qt.side=Je,Qt.needsUpdate=!0,te=!0}}te===!0&&(vt.updateMultisampleRenderTarget(zt),vt.updateRenderTargetMipmap(zt))}A.setRenderTarget(Ht,Yt,re),A.setClearColor(Y,nt),Oe!==void 0&&(ct.viewport=Oe),A.toneMapping=de}function xn(C,tt,pt){let ct=tt.isScene===!0?tt.overrideMaterial:null;for(let ft=0,zt=C.length;ft<zt;ft++){let jt=C[ft],{object:Ht,geometry:Yt,group:re}=jt,de=jt.material;de.allowOverride===!0&&ct!==null&&(de=ct),Ht.layers.test(pt.layers)&&wn(Ht,tt,pt,Yt,de,re)}}function wn(C,tt,pt,ct,ft,zt){k!==null&&ft.isNodeMaterial&&k.setObject(C,ft),C.onBeforeRender(A,tt,pt,ct,ft,zt),C.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ft.onBeforeRender(A,tt,pt,ct,C,zt),ft.transparent===!0&&ft.side===$e&&ft.forceSinglePass===!1?(ft.side=In,ft.needsUpdate=!0,A.renderBufferDirect(pt,tt,ct,ft,C,zt),ft.side=Wr,ft.needsUpdate=!0,A.renderBufferDirect(pt,tt,ct,ft,C,zt),ft.side=$e):A.renderBufferDirect(pt,tt,ct,ft,C,zt),C.onAfterRender(A,tt,pt,ct,ft,zt)}function Bn(C){let tt=0;for(let pt of C)pt.texture!==null&&tt++;return tt}function Ni(C,tt,pt){tt.isScene!==!0&&(tt=ne);let ct=lt.get(C),ft=M.state.lights,zt=M.state.shadowsArray,jt=ft.state.version,Ht=at.getParameters(C,ft.state,zt,tt,pt,M.state.lightProbeGridArray),Yt=at.getProgramCacheKey(Ht),re=ct.programs;ct.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?tt.environment:null,ct.fog=tt.fog;let de=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ct.envMap=I.get(C.envMap||ct.environment,de),ct.envMapRotation=ct.environment!==null&&C.envMap===null?tt.environmentRotation:C.envMapRotation,re===void 0&&(C.addEventListener("dispose",Ft),re=new Map,ct.programs=re,ct.programVariants=new Map);let Oe=re.get(Yt);if(Oe!==void 0){if(ct.currentProgram===Oe&&ct.lightsStateVersion===jt)return ta(C,Ht),Oe}else Ht.uniforms=at.getUniforms(C),k!==null&&C.isNodeMaterial&&k.build(C,pt,Ht),C.onBeforeCompile(Ht,A),Oe=at.acquireProgram(Ht,Yt),re.set(Yt,Oe),ct.uniforms=Ht.uniforms;let te=ct.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(te.clippingPlanes=yt.uniform),ta(C,Ht),ct.needsLights=mM(C),ct.lightsStateVersion=jt,ct.needsLights&&(te.ambientLightColor.value=ft.state.ambient,te.sunLights.value=ft.state.sun,te.sunLightShadows.value=ft.state.sunShadow,te.directionalLights.value=ft.state.directional,te.directionalLightShadows.value=ft.state.directionalShadow,te.spotLights.value=ft.state.spot,te.spotLightShadows.value=ft.state.spotShadow,te.rectAreaLights.value=ft.state.rectArea,te.ltc_1.value=ft.state.rectAreaLTC1,te.ltc_2.value=ft.state.rectAreaLTC2,te.pointLights.value=ft.state.point,te.pointLightShadows.value=ft.state.pointShadow,te.hemisphereLights.value=ft.state.hemi,te.sunShadowMatrix.value=ft.state.sunShadowMatrix,te.sunShadowCascade.value=ft.state.sunShadowCascade,te.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,te.spotLightMatrix.value=ft.state.spotLightMatrix,te.spotLightMap.value=ft.state.spotLightMap,te.pointShadowMatrix.value=ft.state.pointShadowMatrix),ct.numLightProbeGrids=Bn(M.state.lightProbeGridArray),ct.currentProgram=Oe,ct.uniformsList=null,Oe}function si(C,tt,pt,ct,ft){let zt=lt.get(C),jt=zt.currentProgram.id+","+ct+","+ft,Ht=zt.programVariants.get(jt);return Ht===void 0?(Ht=Ni(C,tt,pt),zt.programVariants.set(jt,Ht)):(zt.currentProgram=Ht,zt.uniformsList=null,zt.outputColorSpace=ct,zt.toneMapping=ft),Ht}function Ls(C){if(C.uniformsList===null){let tt=C.currentProgram.getUniforms();C.uniformsList=Ba.seqWithValue(tt.seq,C.uniforms)}return C.uniformsList}function ta(C,tt){let pt=lt.get(C);pt.outputColorSpace=tt.outputColorSpace,pt.batching=tt.batching,pt.batchingColor=tt.batchingColor,pt.instancing=tt.instancing,pt.instancingColor=tt.instancingColor,pt.instancingMorph=tt.instancingMorph,pt.skinning=tt.skinning,pt.morphTargets=tt.morphTargets,pt.morphNormals=tt.morphNormals,pt.morphColors=tt.morphColors,pt.morphTargetsCount=tt.morphTargetsCount,pt.numClippingPlanes=tt.numClippingPlanes,pt.numIntersection=tt.numClipIntersection,pt.vertexAlphas=tt.vertexAlphas,pt.vertexTangents=tt.vertexTangents,pt.toneMapping=tt.toneMapping}function lp(C,tt,pt,ct,ft){tt.isScene!==!0&&(tt=ne),vt.resetTextureUnits();let zt=tt.fog,jt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?tt.environment:null,Ht=G===null?A.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:De.workingColorSpace,Yt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,re=I.get(ct.envMap||jt,Yt),de=ct.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,Oe=!!pt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),te=!!pt.morphAttributes.position,Le=!!pt.morphAttributes.normal,En=!!pt.morphAttributes.color,fn=Gs;ct.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(fn=A.toneMapping);let on=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,fi=on!==void 0?on.length:0,Qt=lt.get(ct),Si=M.state.lights;if(Lt===!0&&(qt===!0||C!==U)){let dn=C===U&&ct.id===R;yt.setState(ct,C,dn)}let Je=!1,so=!1;ct.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==Si.state.version||ft.isBatchedMesh&&Qt.batching===!1||!ft.isBatchedMesh&&Qt.batching===!0||ft.isBatchedMesh&&Qt.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&Qt.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&Qt.instancing===!1||!ft.isInstancedMesh&&Qt.instancing===!0||ft.isSkinnedMesh&&Qt.skinning===!1||!ft.isSkinnedMesh&&Qt.skinning===!0||ft.isInstancedMesh&&Qt.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&Qt.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&Qt.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&Qt.instancingMorph===!1&&ft.morphTexture!==null||Qt.envMap!==re||ct.fog===!0&&Qt.fog!==zt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==yt.numPlanes||Qt.numIntersection!==yt.numIntersection)||Qt.vertexAlphas!==de||Qt.vertexTangents!==Oe||Qt.morphTargets!==te||Qt.morphNormals!==Le||Qt.morphColors!==En||Qt.morphTargetsCount!==fi||Qt.numLightProbeGrids!==Bn(M.state.lightProbeGridArray)?Je=!0:(Qt.outputColorSpace!==Ht||Qt.toneMapping!==fn)&&(so=!0):(Je=!0,Qt.__version=ct.version);let di=Qt.currentProgram;(Je===!0||so===!0)&&(di=so===!0?si(ct,tt,ft,Ht,fn):Ni(ct,tt,ft),k&&ct.isNodeMaterial&&k.onUpdateProgram(ct,di,Qt));let Ah=!1,Cr=!1,ro=!1,Ve=di.getUniforms(),jn=Qt.uniforms;if($.useProgram(di.program)&&(Ah=!0,Cr=!0,ro=!0),ct.id!==R&&(R=ct.id,Cr=!0),Ah||U!==C){$.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ve.setValue(Q,"projectionMatrix",C.projectionMatrix),Ve.setValue(Q,"viewMatrix",C.matrixWorldInverse);let zn=Ve.map.cameraPosition;zn!==void 0&&zn.setValue(Q,ie.setFromMatrixPosition(C.matrixWorld)),Ge.logarithmicDepthBuffer&&Ve.setValue(Q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Ve.setValue(Q,"isOrthographic",C.isOrthographicCamera===!0),U!==C&&(U=C,Cr=!0,ro=!0)}if(Qt.needsLights&&(Si.state.sunShadowMap.length>0&&Ve.setValue(Q,"sunShadowMap",Si.state.sunShadowMap,vt),Si.state.directionalShadowMap.length>0&&Ve.setValue(Q,"directionalShadowMap",Si.state.directionalShadowMap,vt),Si.state.spotShadowMap.length>0&&Ve.setValue(Q,"spotShadowMap",Si.state.spotShadowMap,vt),Si.state.pointShadowMap.length>0&&Ve.setValue(Q,"pointShadowMap",Si.state.pointShadowMap,vt)),ft.isSkinnedMesh){Ve.setOptional(Q,ft,"bindMatrix"),Ve.setOptional(Q,ft,"bindMatrixInverse");let dn=ft.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ve.setValue(Q,"boneTexture",dn.boneTexture,vt))}ft.isBatchedMesh&&(Ve.setOptional(Q,ft,"batchingTexture"),Ve.setValue(Q,"batchingTexture",ft._matricesTexture,vt),Ve.setOptional(Q,ft,"batchingIdTexture"),Ve.setValue(Q,"batchingIdTexture",ft._indirectTexture,vt),Ve.setOptional(Q,ft,"batchingColorTexture"),ft._colorsTexture!==null&&Ve.setValue(Q,"batchingColorTexture",ft._colorsTexture,vt));let ds=pt.morphAttributes;if((ds.position!==void 0||ds.normal!==void 0||ds.color!==void 0)&&q.update(ft,pt,di),(Cr||Qt.receiveShadow!==ft.receiveShadow)&&(Qt.receiveShadow=ft.receiveShadow,Ve.setValue(Q,"receiveShadow",ft.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&tt.environment!==null&&(jn.envMapIntensity.value=tt.environmentIntensity),jn.dfgLUT!==void 0&&(jn.dfgLUT.value=D2()),Cr){if(Ve.setValue(Q,"toneMappingExposure",A.toneMappingExposure),Qt.needsLights&&pM(jn,ro),zt&&ct.fog===!0&&St.refreshFogUniforms(jn,zt),St.refreshMaterialUniforms(jn,ct,ut,ot,M.state.transmissionRenderTarget[C.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let dn=v,zn=0;for(let Ds of M.state.lightProbeGridArray)Ds.texture!==null&&(dn.textures[zn]=Ds.texture,dn.min[zn]=Ds.boundingBox.min,dn.max[zn]=Ds.boundingBox.max,dn.resolution[zn]=Ds.resolution,dn.intensity[zn]=Ds.intensity,zn++);for(let Ds in dn)dn[Ds].length=zn;jn.probesSH.value=dn.textures,jn.probesMin.value=dn.min,jn.probesMax.value=dn.max,jn.probesResolution.value=dn.resolution,jn.probesIntensity.value=dn.intensity}Ba.upload(Q,Ls(Qt),jn,vt)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Ba.upload(Q,Ls(Qt),jn,vt),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Ve.setValue(Q,"center",ft.center),Ve.setValue(Q,"modelViewMatrix",ft.modelViewMatrix),Ve.setValue(Q,"normalMatrix",ft.normalMatrix),Ve.setValue(Q,"modelMatrix",ft.matrixWorld),ct.uniformsGroups!==void 0){let dn=ct.uniformsGroups;for(let zn=0,Ds=dn.length;zn<Ds;zn++){let Og=dn[zn];W.update(Og,di),W.bind(Og,di)}}return di}function pM(C,tt){C.ambientLightColor.needsUpdate=tt,C.sunLights.needsUpdate=tt,C.sunLightShadows.needsUpdate=tt,C.directionalLights.needsUpdate=tt,C.directionalLightShadows.needsUpdate=tt,C.pointLights.needsUpdate=tt,C.pointLightShadows.needsUpdate=tt,C.spotLights.needsUpdate=tt,C.spotLightShadows.needsUpdate=tt,C.rectAreaLights.needsUpdate=tt,C.hemisphereLights.needsUpdate=tt}function mM(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,tt,pt){let ct=lt.get(C);ct.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),lt.get(C.texture).__webglTexture=tt,lt.get(C.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:pt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,tt){let pt=lt.get(C);pt.__webglFramebuffer=tt,pt.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(C,tt=0,pt=0){G=C,st=tt,B=pt;let ct=null,ft=!1,zt=!1;if(C){let Ht=lt.get(C);if(Ht.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(Q.FRAMEBUFFER,Ht.__webglFramebuffer),D.copy(C.viewport),V.copy(C.scissor),it=C.scissorTest,$.viewport(D),$.scissor(V),$.setScissorTest(it),R=-1;return}else if(Ht.__webglFramebuffer===void 0)vt.setupRenderTarget(C);else if(Ht.__hasExternalTextures)vt.rebindTextures(C,lt.get(C.texture).__webglTexture,lt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let de=C.depthTexture;if(Ht.__boundDepthTexture!==de){if(de!==null&&lt.has(de)&&(C.width!==de.image.width||C.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(C)}}let Yt=C.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(zt=!0);let re=lt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(re[tt])?ct=re[tt][pt]:ct=re[tt],ft=!0):C.samples>0&&vt.useMultisampledRTT(C)===!1?ct=lt.get(C).__webglMultisampledFramebuffer:Array.isArray(re)?ct=re[pt]:ct=re,D.copy(C.viewport),V.copy(C.scissor),it=C.scissorTest}else D.copy(Ut).multiplyScalar(ut).round(),V.copy(Xt).multiplyScalar(ut).round(),it=me;if(pt!==0&&(ct=F),$.bindFramebuffer(Q.FRAMEBUFFER,ct)&&$.drawBuffers(C,ct),$.viewport(D),$.scissor(V),$.setScissorTest(it),ft){let Ht=lt.get(C.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ht.__webglTexture,pt)}else if(zt){let Ht=tt;for(let Yt=0;Yt<C.textures.length;Yt++){let re=lt.get(C.textures[Yt]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Yt,re.__webglTexture,pt,Ht)}}else if(C!==null&&pt!==0){let Ht=lt.get(C.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ht.__webglTexture,pt)}R=-1};function Ug(C){let tt=lt.get(C);return(tt.__readFormat!==C.format||tt.__readType!==C.type)&&(tt.__readFormat=C.format,tt.__readType=C.type,tt.__formatReadable=Ge.textureFormatReadable(C.format),tt.__typeReadable=Ge.textureTypeReadable(C.type)),tt}this.readRenderTargetPixels=function(C,tt,pt,ct,ft,zt,jt,Ht=0){if(!(C&&C.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=lt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&jt!==void 0&&(Yt=Yt[jt]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt){let re=$.getBoundFramebuffer(Q.READ_FRAMEBUFFER);$.bindFramebuffer(Q.READ_FRAMEBUFFER,Yt);try{let de=C.textures[Ht],Oe=de.format,te=de.type;C.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ht);let Le=Ug(de);if(Le.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=C.width-ct&&pt>=0&&pt<=C.height-ft&&Q.readPixels(tt,pt,ct,ft,O.convert(Oe),O.convert(te),zt)}finally{$.bindFramebuffer(Q.READ_FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(C,tt,pt,ct,ft,zt,jt,Ht=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=lt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&jt!==void 0&&(Yt=Yt[jt]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt)if(tt>=0&&tt<=C.width-ct&&pt>=0&&pt<=C.height-ft){let re=$.getBoundFramebuffer(Q.READ_FRAMEBUFFER);$.bindFramebuffer(Q.READ_FRAMEBUFFER,Yt);let de=C.textures[Ht],Oe=de.format,te=de.type;C.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ht);let Le=Ug(de);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let En=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,En),Q.bufferData(Q.PIXEL_PACK_BUFFER,zt.byteLength,Q.STREAM_READ),Q.readPixels(tt,pt,ct,ft,O.convert(Oe),O.convert(te),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),$.bindFramebuffer(Q.READ_FRAMEBUFFER,re);let fn=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await ay(Q,fn,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,En),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,zt),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(En),Q.deleteSync(fn),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,tt=null,pt=0){let ct=Math.pow(2,-pt),ft=Math.floor(C.image.width*ct),zt=Math.floor(C.image.height*ct),jt=tt!==null?tt.x:0,Ht=tt!==null?tt.y:0;vt.setTexture2D(C,0),$.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,pt,0,0,jt,Ht,ft,zt),$.unbindTexture()},this.copyTextureToTexture=function(C,tt,pt=null,ct=null,ft=0,zt=0){let jt,Ht,Yt,re,de,Oe,te,Le,En,fn=C.isCompressedTexture?C.mipmaps[zt]:C.image;if(pt!==null)jt=pt.max.x-pt.min.x,Ht=pt.max.y-pt.min.y,Yt=pt.isBox3?pt.max.z-pt.min.z:1,re=pt.min.x,de=pt.min.y,Oe=pt.isBox3?pt.min.z:0;else{let Ve=Math.pow(2,-ft);jt=Math.floor(C.width*Ve),Ht=Math.floor(C.height*Ve),C.isDataArrayTexture?Yt=fn.depth:C.isData3DTexture?Yt=Math.floor(fn.depth*Ve):Yt=1,re=0,de=0,Oe=0}ct!==null?(te=ct.x,Le=ct.y,En=ct.z):(te=0,Le=0,En=0);let on=O.convert(tt.format),fi=O.convert(tt.type),Qt;tt.isData3DTexture?(vt.setTexture3D(tt,0),Qt=Q.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(vt.setTexture2DArray(tt,0),Qt=Q.TEXTURE_2D_ARRAY):(vt.setTexture2D(tt,0),Qt=Q.TEXTURE_2D),$.activeTexture(Q.TEXTURE0),$.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,tt.flipY),$.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),$.pixelStorei(Q.UNPACK_ALIGNMENT,tt.unpackAlignment);let Si=$.getParameter(Q.UNPACK_ROW_LENGTH),Je=$.getParameter(Q.UNPACK_IMAGE_HEIGHT),so=$.getParameter(Q.UNPACK_SKIP_PIXELS),di=$.getParameter(Q.UNPACK_SKIP_ROWS),Ah=$.getParameter(Q.UNPACK_SKIP_IMAGES);$.pixelStorei(Q.UNPACK_ROW_LENGTH,fn.width),$.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,fn.height),$.pixelStorei(Q.UNPACK_SKIP_PIXELS,re),$.pixelStorei(Q.UNPACK_SKIP_ROWS,de),$.pixelStorei(Q.UNPACK_SKIP_IMAGES,Oe);let Cr=C.isDataArrayTexture||C.isData3DTexture,ro=tt.isDataArrayTexture||tt.isData3DTexture;if(C.isDepthTexture){let Ve=lt.get(C),jn=lt.get(tt),ds=lt.get(Ve.__renderTarget),dn=lt.get(jn.__renderTarget);$.bindFramebuffer(Q.READ_FRAMEBUFFER,ds.__webglFramebuffer),$.bindFramebuffer(Q.DRAW_FRAMEBUFFER,dn.__webglFramebuffer);for(let zn=0;zn<Yt;zn++)Cr&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,lt.get(C).__webglTexture,ft,Oe+zn),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,lt.get(tt).__webglTexture,zt,En+zn)),Q.blitFramebuffer(re,de,re+jt,de+Ht,te,Le,te+jt,Le+Ht,Q.DEPTH_BUFFER_BIT,Q.NEAREST);$.bindFramebuffer(Q.READ_FRAMEBUFFER,null),$.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(ft!==0||C.isRenderTargetTexture||lt.has(C)){let Ve=lt.get(C),jn=lt.get(tt);$.bindFramebuffer(Q.READ_FRAMEBUFFER,H),$.bindFramebuffer(Q.DRAW_FRAMEBUFFER,K);for(let ds=0;ds<Yt;ds++)Cr?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ve.__webglTexture,ft,Oe+ds):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ve.__webglTexture,ft),ro?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,jn.__webglTexture,zt,En+ds):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,jn.__webglTexture,zt),ft!==0?Q.blitFramebuffer(re,de,re+jt,de+Ht,te,Le,te+jt,Le+Ht,Q.COLOR_BUFFER_BIT,Q.NEAREST):ro?Q.copyTexSubImage3D(Qt,zt,te,Le,En+ds,re,de,jt,Ht):Q.copyTexSubImage2D(Qt,zt,te,Le,re,de,jt,Ht);$.bindFramebuffer(Q.READ_FRAMEBUFFER,null),$.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else ro?C.isDataTexture||C.isData3DTexture?Q.texSubImage3D(Qt,zt,te,Le,En,jt,Ht,Yt,on,fi,fn.data):tt.isCompressedArrayTexture?Q.compressedTexSubImage3D(Qt,zt,te,Le,En,fn.width,fn.height,Yt,on,fn.data):Q.texSubImage3D(Qt,zt,te,Le,En,jt,Ht,Yt,on,fi,fn):C.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,zt,te,Le,jt,Ht,on,fi,fn.data):C.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,zt,te,Le,fn.width,fn.height,on,fn.data):Q.texSubImage2D(Q.TEXTURE_2D,zt,te,Le,jt,Ht,on,fi,fn);$.pixelStorei(Q.UNPACK_ROW_LENGTH,Si),$.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Je),$.pixelStorei(Q.UNPACK_SKIP_PIXELS,so),$.pixelStorei(Q.UNPACK_SKIP_ROWS,di),$.pixelStorei(Q.UNPACK_SKIP_IMAGES,Ah),zt===0&&tt.generateMipmaps===!0&&tt.mipmapsAutoUpdate===!0&&Q.generateMipmap(Qt),$.unbindTexture()},this.initRenderTarget=function(C){lt.get(C).__webglFramebuffer===void 0&&vt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?vt.setTextureCube(C,0):C.isData3DTexture?vt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?vt.setTexture2DArray(C,0):vt.setTexture2D(C,0),$.unbindTexture()},this.resetState=function(){st=0,B=0,G=null,$.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var Zi={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var P=n=>document.querySelector(n),Ct=(n,t,e)=>Math.max(t,Math.min(e,n)),Ue=(n,t,e)=>n+(t-n)*e,Ae=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),mt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},Lm=new Map;function kf(n,t){let e=n+JSON.stringify(t||{});return Lm.has(e)||Lm.set(e,new yi({color:n,flatShading:!0,...t})),Lm.get(e)}function vi(n,t,e,i,s=0,r=0,o=0,a){let l=new Kt(new Rn(n,t,e),kf(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function Zy(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var Jy=n=>{let t=new _s(n);return t.colorSpace=Nn,new ve({map:t})},Ky="#10141c",jy="#ffffff";function Va(n,t,e,i=Ky,s=jy){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),Zy(r.getContext("2d"),0,0,r.height,n,i,s),new Kt(new Hn(t,e),Jy(r))}function Bf(n){let t=new Kt(n.geometry,n.material);return t.rotation.y=Math.PI,t.position.z=-.02,n.add(t),n}function Qy(){let n=new Map,t=[];return{sign(e,i,s,r=Ky,o=jy){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new Kt(new Hn(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())Zy(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=Jy(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function je(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ln(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var Dm=null;function rs(){if(Dm)return Dm;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Dm=new _s(n)}function Yr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new _e;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],p=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let d=0;d<u.count;++d)f.push(u.getX(d)+h);h+=n[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=t_(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let y=0;y<o[h].length;++y)u.push(o[h][y][p]);let d=t_(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function t_(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Ri:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new sn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,u=h.count;p<u;p++)for(let d=0;d<e;d++){let y=h.getComponent(p,d);a.setComponent(p+f,d,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var N2=new Float64Array(1),HI=new Int32Array(N2.buffer);var os={b:{name:"Straight",turn:[0,0,0]},c:{name:"Bend left",turn:[.21,.21,.21]},d:{name:"Bend right",turn:[-.21,-.21,-.21]},f:{name:"Sharp left",turn:[.8,.4,0]},g:{name:"Sharp right",turn:[-.8,-.4,0]},h:{name:"Left, then right",turn:[.6,-1.1,.5]},j:{name:"Right, then left",turn:[-.6,1.1,-.5]},k:{name:"Climb",climb:[5,7,4],icon:"\u26F0\uFE0F"},l:{name:"Drop",climb:[-5,-7,-4],icon:"\u{1F3A2}"},m:{name:"Jump",has:"ramp",icon:"\u{1F680}"},n:{name:"Tunnel",has:"tunnel",icon:"\u{1F687}"},p:{name:"Loose ground",has:"patch",icon:"\u{1F7E4}"}},n_=6,Nm=20,e_=1.31,U2=-20,O2=36;function F2(n){let t=0,e=0;for(let i of n){for(let s of os[i].turn||[])t+=s;for(let s of os[i].climb||[])e+=s}return{h:t,y:e}}function Wa(n,t){if(n.length>=Nm)return"The track is as long as it can be.";let{h:e,y:i}=F2([...n,t]);return e>e_?"The road points as far left as it can. Turn right first.":e<-e_?"The road points as far right as it can. Turn left first.":i>O2?"That is as high as the road goes. Add a drop first.":i<U2?"That is as low as the road goes. Add a climb first.":""}function bs(n){let t=/^made-([0-8])([sz]?)([b-df-hj-np]{6,20})$/.exec(n);if(!t)return null;let e=[];for(let i of t[3]){if(Wa(e,i))return null;e.push(i)}return{place:+t[1],sky:t[2],pieces:t[3]}}var Nc=(n,t,e)=>`made-${n}${t}${e.join("")}`;function zf(n){let t=0,e=0,i=0,s=70,r=[];for(let o of n)for(let a=0;a<3;a++)t+=os[o].turn?.[a]||0,i+=os[o].climb?.[a]||0,e+=Math.sin(t)*62,s+=Math.cos(t)*62,r.push({x:e,y:i,z:s});return{out:r,h:t}}function Hf(n=Math.random){let t=[],e="bccddffgghhjjkkllmmnp",i=11+Math.floor(n()*5);for(let s=0;t.length<i&&s<400;s++){let r=e[Math.floor(n()*e.length)];r===t.at(-1)||!t.length&&os[r].has||Wa(t,r)||t.push(r)}return t}var Re={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},s_={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},k2={count:34,gap:84,bend:1.5,limit:1.15,hill:7,low:-6,high:10,ramps:0,tunnels:0,plain:!0},B2={ramps:0,tunnels:0},Fm=n=>n==="lesson"?k2:n==="made"?B2:s_[n],qn=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],Zr={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},km={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"},Gf={rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"};function Bm(n){let t=km[n]||"rain",e=Re[n],i=Zr[t],s=e.dim?.6:1,r=(o,a)=>new At(o).lerp(new At(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new At(o).lerp(new At(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new At(e.ground).lerp(new At(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}var Um=n=>new At(n).lerp(new At(791860),.78).getHex(),zm=n=>({...n,hills:n.hills.map(Um),peak:n.peak&&{...n.peak,color:Um(n.peak.color),top:n.peak.glow?n.peak.top:Um(n.peak.top)},sky:[330270,1187911,3360636],sun:15265535,light:11518719,fill:[4873372,2041408],fog:1515842,dim:.3,cloud:2503002,stars:!0,night:!0}),Ao=n=>n.storm?Bm(n.place):n.night?zm(Re[n.place]):Re[n.place],r_="2027-01-08",Om=9;function z2(n){let t=Math.round((Date.parse(n)-Date.parse(r_))/864e5),e=Math.floor(t/Om),i=r=>{let o=je(ln("places "+r)),a=Object.keys(Re).slice(0,Om),l=[];for(;a.length;)l.push(...a.splice(Math.floor(o()*a.length),1));return l},s=i(e);return e&&s[0]===i(e-1).at(-1)&&([s[0],s[1]]=[s[1],s[0]]),s[t%Om]}function ls(n){let t=/^tour-(\d{1,2})(m?)([sn]?)$/.exec(n),e=qn[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:t[3]==="s",night:t[3]==="n",base:`tour-${t[1]}`};if(n==="lesson")return{name:"Driving lesson",place:"coast",layout:"lesson",old:!1,mirror:!1,storm:!1,base:n};let i=bs(n);if(i){let S=je(ln(n+"name")),v=Object.keys(Re)[i.place],[E,M]=Re[v].names,m=b=>b[Math.floor(S()*b.length)];return{name:`${m(E)} ${m(M)}`,place:v,layout:"made",old:!1,mirror:!1,storm:i.sky==="s",night:i.sky==="z",base:n,pieces:i.pieces}}let s=/^\d{4}-/.test(n)&&n<"2027-01-01",r=/^\d{4}-\d\d-\d\d$/.test(n)&&n>=r_&&!isNaN(Date.parse(n)),o=r||/^practice-.{6}/.test(n),a=je(ln(n))(),l=Object.keys(Re).slice(0,s?3:o?9:7),c=r?z2(n):l[Math.floor(a*l.length)],h=je(ln(n+"name")),[f,p]=Re[c].names,u=S=>S[Math.floor(h()*S.length)],d=`${u(f)} ${u(p)}`,y=Object.keys(s_),g=s?"classic":y[Math.floor(h()*y.length)],x=!s&&h()<.2,_=r&&!x&&je(ln(n+"night"))()<.25;return{name:d,place:c,layout:g,old:s,mirror:!1,storm:x,night:_,base:n}}function ee(n){return Yr(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new At(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let f=0;f<c;f++)h.set([l.r,l.g,l.b],f*3);return a.setAttribute("color",new sn(h,3)),a}))}var Jt=(n,t,e,i=7)=>new ri(n,t,e,i),Xe=(n,t,e=8)=>new zr(n,t,e),Nt=(n,t,e)=>new Rn(n,t,e),zi=(n,t=0)=>new ss(n,t),hr=(n,t)=>{let e=new Cn(n,10,5);return e.scale(1,t/n*2,1),e},i_=(n,t,e,i)=>{let s=new zr(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},H2=(n,t,e)=>{let i=new Fi([new wt(-n/2,0),new wt(n/2,0),new wt(0,t)]),s=new sr(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},G2=()=>{let n=new Fi([new wt(-2.1,0),new wt(.2,0),new wt(.2,5.6)]),t=new sr(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},Ss=new ve({vertexColors:!0}),as=n=>{let t=ee(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},Vf={woods:()=>[ee([[Jt(.3,.45,2),7030572,0,1],[Xe(2.7,3.6),2256956,0,3.3],[Xe(2.1,3.2),2918471,0,4.9],[Xe(1.4,2.6),4629589,0,6.4]]),ee([[Jt(.28,.4,2.6),7030572,0,1.3],[new ss(2.1,0),6989882,0,3.9],[new ss(1.5,0),9223234,1.1,4.8],[new ss(1.3,0),5216828,-1.2,3.4]]),ee([[new Qn(1.5),9147012,0,.6]])],desert:()=>[ee([[Jt(.55,.65,5,8),4160850,0,2.5],[new Cn(.55,8,4),4160850,0,5],[Jt(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[Jt(.36,.36,1.8),4951388,1.6,3.2],[new Cn(.36,7,4),4951388,1.6,4.1],[Jt(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[Jt(.33,.33,1.3),4951388,-1.35,3.8]]),ee([[Jt(1.9,2.4,3.2,7),11558975,0,1.6],[Jt(1.4,1.75,2.2,7),12875082,.2,4.2],[Jt(1.1,1.3,.7,7),9324084,.2,5.6]]),ee([[new Qn(1.6),11888703,0,.5],[new Qn(.8),13206614,1.7,.2]])],highlands:()=>[ee([[Jt(.25,.35,1.4),5917252,0,.7],[Xe(2.2,4.2,7),3036240,0,3],[Xe(1.6,3.2,7),3893344,0,4.9],[Xe(.95,2,7),15922943,0,6.2]]),ee([[Xe(2.6,4.6,5),7831708,0,2.3],[Xe(1.15,2,5),16054271,0,3.75]]),ee([[new Qn(1.7),9410476,0,.6],[new Qn(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([Jt(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([i_(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[ee([...n,...t,[zi(.26),7031340,e(6)-.3,7.45,.2],[zi(.26),7031340,e(6)+.15,7.4,-.25]]),ee([[zi(1.3,1),5085768,0,.7],[zi(1,1),7189070,1.1,.5],[zi(.3),16740241,.3,1.9,.5],[zi(.26),16765788,1.3,1.4,.3],[zi(.26),16740241,-.6,1.5,-.6]]),ee([[new Qn(1.4),13218956,0,.4],[new Qn(.8),14469538,1.4,.1]])]},city:()=>[ee([[Nt(1.8,.8,1.8),5857656,0,.4],[Jt(.16,.2,2.4,6),5522236,0,1.9],[zi(1.35,1),4164188,0,3.8],[zi(.9,1),5217644,.8,4.5]]),ee([[Jt(.12,.16,6,6),3817560,0,3],[Nt(.5,3.2,1.5),1448492,0,5.2]]),ee([[Nt(3.2,1.1,1.3),5660280,0,.5],[Nt(3.4,.2,1.5),8094882,0,1.1]]),as([[Nt(.6,2.7,.12),16727972,0,5.2,.55],[Nt(.6,2.7,.12),3135743,0,5.2,-.55],[Nt(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[ee([[Jt(.26,.42,2.8,6),5980216,0,1.4],[zi(1.9,1),15967936,0,3.9],[zi(1.4,1),16368597,1.4,4.3,.4],[zi(1.35,1),15239854,-1.4,3.6,-.3],[zi(1.1,1),16504803,.1,5.2,-.5]]),ee([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[Jt(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[Xe(.55,1.5,4),9420894,t*1.2,i,e],[Xe(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),ee([[Nt(1,.3,1),10133664,0,.15],[Jt(.2,.26,1.1,6),9080976,0,.8],[Nt(.8,.16,.8),10133664,0,1.4],[Nt(.14,.5,.14),9080976,.27,1.7,.27],[Nt(.14,.5,.14),9080976,-.27,1.7,.27],[Nt(.14,.5,.14),9080976,.27,1.7,-.27],[Nt(.14,.5,.14),9080976,-.27,1.7,-.27],[Xe(.85,.5,4),8225924,0,2.2]]),null,as([[Nt(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[ee([[Jt(.16,.4,4.6,6),2826790,0,2.3],[Jt(.07,.14,2,5),3484206,.75,3.5,0,-.9],[Jt(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[Jt(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),ee([[Jt(.85,.95,4.6,6),4866896,0,2.3],[Jt(.75,.85,3.3,6),3946050,1.35,1.6,.4],[Jt(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[Jt(.65,.75,1.6,6),4537930,.4,.8,1.4]]),ee([[new Qn(1.5),3813432,0,.5],[new Qn(.75),4865092,1.6,.2]]),null,as([[hr(2.5,.14),16734740,.3,.02],[hr(1.5,.2),16752688,.5,.03]])],moon:()=>[ee([[new Qn(1.7),9277854,0,.7],[new Qn(1.05),10725299,1.9,.35,.5],[new Qn(.7),7633030,-1.5,.25,.9]]),ee([[Xe(.7,3.4,5),5925532,0,1.6],[Xe(.5,2.3,5),7044272,.8,1,.3,-.35],[Xe(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new Qn(.9),7633030,0,.1,.6]]),ee([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[Xe(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[hr(2.6,.1),5001310,0,.12]]),as([[Xe(.3,1.45,5),8381439,0,2.62],[Xe(.2,.9,5),12033023,1.16,1.95,.3,-.35],[Xe(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[ee([[Jt(.34,.75,6.4,7),6967094,0,3.2],[Xe(1,1.3,5),5915184,.4,.5,.3],[hr(3.4,1),2323514,0,6.6],[hr(2.6,.9),3117128,.7,7.6,.4],[hr(1.7,.8),5615694,-.4,8.5,-.3],[Jt(.05,.05,3,4),5216828,2.2,5,.6],[Jt(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[Jt(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),ee([[Jt(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[i_(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[Xe(.24,.9,5),16734794,0,2.7]]),ee([[Nt(1.5,1.1,1.5),10132614,0,.5],[Jt(.55,.62,2.6,8),11184527,.1,2.2],[Nt(1.4,.4,1.4),9145976,.1,3.6],[Nt(1.1,.8,.9),9145976,1.8,.3,.5,.3],[hr(.95,.2),6266954,.1,3.82],[hr(.8,.16),6266954,1.8,.72,.5]])]},Wf={woods:()=>({solid:ee([[Jt(2.1,3.3,13,8),15327954,0,6.5],[Jt(2.5,2.5,.5,8),8016440,0,12.8],[Xe(2.6,3,8),10829871,0,14.6],[Nt(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Nt(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Nt(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:ee([[Jt(3.4,5,10,8),11031866,0,5],[Jt(2.2,3,6,8),12875082,0,13],[new Qn(4.2),11558975,.4,19],[Jt(4.6,6,8,9),12083778,11,4,-3],[Jt(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:ee([[Nt(9,4,7),8015412,0,2],[Nt(9.2,.5,7.2),6109734,0,4.1],[H2(10.4,3.6,8.6),15922943,0,4.3],[Nt(1.1,3.4,1.1),7171964,2.8,7,-1],[Nt(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:as([[Nt(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Nt(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:ee([[Jt(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[Jt(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[Jt(2.3,2.3,.4,12),3095116,0,18.4],[Xe(1.7,1.7,12),13184820,0,21.4]]),glow:as([[Jt(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:ee([[new Gn(13,.35,6,40),8423592,0,17],[Nt(1,19,1),5857656,-4,8.6,1.6,-.42],[Nt(1,19,1),5857656,4,8.6,1.6,.42],[Nt(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Nt(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:as([[new Gn(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Nt(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:ee([[Nt(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Nt(t,2.4,t),n%2?15852752:15325376,0,e],[Xe(t*1.06,1.3,4),4020840,0,e+1.75],[Nt(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[Jt(.1,.16,3,5),14066748,0,18]]),glow:as([0,1,2,3].map(n=>[Nt(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:ee([[Xe(4.6,22,6),3090224,0,10.5],[Xe(3.4,14,6),3879484,5.6,6.6,1.5],[Xe(2.8,10,6),2761258,-4.6,4.6,2]]),glow:as([[hr(7.4,.3),16734740,.6,.1,.6],[Nt(.34,7,.3),16742946,.7,5,3.05,.12],[Nt(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:ee([[new Cn(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[Jt(6.3,6.6,1.2,14),9146790,0,.4],[new Cn(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[Jt(3.8,4,1,12),9146790,9.4,.3,1.5],[Jt(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new Cn(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[Jt(3,3.2,.9,12),9146790,-8.6,.3,2],[Jt(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[Jt(.18,.34,15,6),10133942,-3,7.5,-6.5],[Nt(2.6,.16,.16),10133942,-3,11.5,-6.5],[Jt(.25,.35,5,6),10133942,12.6,2.5,-5],[Jt(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:as([...[-2,-1,0,1,2].map(n=>[Nt(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Nt(1.5,.7,.3),8381439,9.4,1.8,4.9],[Nt(1.2,.6,.3),8381439,-8.6,1.6,4.6],[zi(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:ee([...[0,1,2,3,4].map(n=>[Nt(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Nt(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Nt(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Nt(4.6,3.4,4.2),10132614,0,16.6],[Nt(5.4,.7,5),11907993,0,18.6],[Nt(1.6,2.4,.3),3095092,0,16.2,2.1],[Jt(.5,.7,1.6,7),9145976,-4.6,.9,12],[Jt(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:as([[Xe(.5,1.3,6),16752688,-4.6,2.3,12],[Xe(.5,1.3,6),16752688,4.6,2.3,12],[Nt(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},o_=()=>ee([[Nt(1.6,.7,4.6),16250094,0,.3],[Nt(1.7,.2,4.7),3108804,0,.62],[Jt(.07,.09,6.4,5),9071176,0,3.8,.3],[G2(),16777215,0,1]]);function $f(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=je(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new _s(n);r.wrapS=r.wrapT=Nr,r.colorSpace=Nn;let o=Object.assign(new yi({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let f=new Rn(l,c+24,h),p=f.attributes.uv,u=f.attributes.normal;for(let y=0;y<p.count;y++)p.setXY(y,u.getY(y)?.01:p.getX(y)*l/16,u.getY(y)?.01:p.getY(y)*(c+24)/32);f.translate(0,c/2-12,0);let d=y=>as([[Nt(l+.5,.35,.3),y,0,c-.6,h/2+.1],[Nt(l+.5,.35,.3),y,0,c-.6,-h/2-.1],[Nt(.3,.35,h+.5),y,l/2+.1,c-.6],[Nt(.3,.35,h+.5),y,-l/2-.1,c-.6],[Nt(.4,c*.55,.4),y,l/2+.05,c*.7,h/2+.05]]);return{geo:f,material:o,frames:[16727972,3135743,16763210].map(d)}})}var a_=52,V2=2.4,W2=1.25,$2=130,Gm=n=>Object.assign(n,{userData:{own:!0}}),X2=new At(1318204),l_=n=>n.lerp(X2,.86),$a=(n,t)=>Gm(new ve({map:rs(),color:n,transparent:!0,opacity:t,blending:Vn,depthWrite:!1,fog:!1}));function Vm(n){let t=new uc(16773590,62,130,.52,.8,.6);n.add(t,t.target);let e=[-.62,.62].map(i=>{let s=new Oi(Gm(new Ai({map:rs(),color:16773590,transparent:!0,blending:Vn,depthWrite:!1})));return s.scale.setScalar(.9),s.userData.side=i,s.userData.moving=!0,n.add(s),s});return{frame(i){let s=Math.sin(i.h),r=Math.cos(i.h);t.position.set(i.x+s*2.4,i.y+5,i.z+r*2.4),t.target.position.set(i.x+s*24,i.y-.5,i.z+r*24);for(let o of e)o.position.set(i.x+s*2.12+r*o.userData.side,i.y+.62,i.z+r*2.12-s*o.userData.side)}}}var Hm=null;function Xf(n,t){t&&!n.userData.ahead&&(Hm||={geo:new Hn(6,17).rotateX(-Math.PI/2).translate(0,.1,10),mat:$a(16773324,.3)},n.add(n.userData.ahead=new Kt(Hm.geo,Hm.mat))),n.userData.ahead&&(n.userData.ahead.visible=t)}function c_(n,t){let e=[],i=t.spokes,s=t.half+V2,r=(_,S,v,E)=>{t.clear(_,S)&&e.push({x:_,z:S,face:Math.atan2(-E,v),lean:0,spin:0,way:0,down:!1})};for(let _ of t.rings)for(let S=0,v=Math.round(Math.PI*2*_/a_/2)*2;S<v;S++){let E=(S+.5)/v*Math.PI*2,M=S%2?1:-1,m=Math.sin(E),b=Math.cos(E);i.every(L=>Math.abs(Math.atan2(Math.sin(E-L),Math.cos(E-L)))*_>20)&&r(m*(_+s*M),b*(_+s*M),m*M,b*M)}for(let _ of i)for(let S=44,v=0;S<t.ring-20;S+=a_,v++){if(t.rings.some(b=>Math.abs(b-S)<20))continue;let E=v%2?1:-1,M=Math.cos(_)*E,m=-Math.sin(_)*E;r(Math.sin(_)*S+M*s,Math.cos(_)*S+m*s,M,m)}let o=(_,S)=>{let v=new xi(_,S,e.length);return v.frustumCulled=!1,n.add(v),v},a=o(ee([[Jt(.09,.15,6.4,8),5857914,0,3.2],[Nt(2.3,.12,.12),5857914,-1.1,6.3],[Nt(1,.16,.4),3949398,-2.1,6.27]]),Pn);a.castShadow=!0;let l=o(ee([[Nt(.84,.06,.3),16777215,-2.1,6.17]]),Gm(new ve({color:t.night?new At(16765066).multiplyScalar(3):15986658}))),c=new Hn(26,26).rotateX(-Math.PI/2).translate(-3.6,.075,0),h=t.night?o(c,$a(16762490,.55)):null,f=new Ke,p=new X,u=new X(0,1,0),d=new Ui;function y(_,S){f.position.set(_.x,0,_.z),f.scale.setScalar(1),d.setFromAxisAngle(u,_.face),f.quaternion.setFromAxisAngle(p.set(Math.cos(_.way),0,-Math.sin(_.way)),_.lean).multiply(d),f.updateMatrix(),a.setMatrixAt(S,f.matrix),a.instanceMatrix.needsUpdate=!0,f.scale.setScalar(_.down?0:1),f.updateMatrix(),l.setMatrixAt(S,f.matrix),l.instanceMatrix.needsUpdate=!0,h&&(h.setMatrixAt(S,f.matrix),h.instanceMatrix.needsUpdate=!0)}e.forEach(y);let g=t.night?Vm(n):null,x=0;return{posts:e,count(){let _=x;return x=0,_},update(_,S){let v=Math.hypot(_.vx,_.vz),E=Math.sin(_.h),M=Math.cos(_.h);e.forEach((m,b)=>{let L=m.x-_.x,A=m.z-_.z,N=Math.abs(L)+Math.abs(A);if(m.down&&m.spin&&(m.spin+=Math.sin(Math.max(.2,m.lean))*9*S,m.lean+=m.spin*S,m.lean>1.53&&(m.lean=1.53,m.spin=m.spin>1.2?-m.spin*.22:0),m.moved=!0),m.down){N>$2*1.4&&(m.down=!1,m.lean=m.spin=0,m.moved=!0);return}if(N>4||v<2||_.y>5)return;let k=Math.max(-1.2,Math.min(1.2,L*E+A*M));Math.hypot(L-E*k,A-M*k)>W2||(Object.assign(m,{down:!0,moved:!0,way:Math.atan2(_.vx,_.vz),spin:1.6+v*.07}),x++,_.vx*=.985,_.vz*=.985)})},frame(_){e.forEach((S,v)=>{S.moved&&(y(S,v),S.moved=!1)}),g?.frame(_)}}}var he=8,mn=2,Ro=X,Wm=200,Yn=(n,t)=>n.bank*Ct(t,-he-1,he+1),h_=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function q2(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=je(7),s=o=>(o+he)/(he*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let f=0;f<5;f++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new _s(t);return r.wrapS=r.wrapT=Nr,r.colorSpace=Nn,r}var ur=q2(),Co=new ki({color:14673132,metalness:.8,roughness:.38,side:$e}),Pn=new yi({vertexColors:!0,flatShading:!0}),$m=new ve({color:new At(16767392).multiplyScalar(2.4)});function Xm(n,t){let e=new Fe,i=y=>Object.assign(y,{userData:{own:!0}}),s=new Cn(760,32,40),r=[],o=new At,[a,l,c]=n.sky.map(y=>new At(y)),h=s.attributes.position;for(let y=0;y<h.count;y++){let g=h.getY(y);g<110?o.lerpColors(c,l,Ct(g/110,0,1)):o.lerpColors(l,a,Ct((g-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Zt(r,3)),e.add(new Kt(s,i(new ve({vertexColors:!0,side:In,fog:!1,depthWrite:!1,toneMapped:!0}))));let f=new Ro(190,115,600),p=new Oi(i(new Ai({map:rs(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.night?.2:n.stars?.3:.75,blending:Vn,depthWrite:!1})));p.position.copy(f),p.scale.set(...n.clear||n.night?[170,170,1]:[420,300,1]),e.add(p);let u=new Kt(new Br(30,32),i(new ve({color:new At(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));u.position.copy(f),u.lookAt(0,0,0),n.storm||e.add(u);for(let y=0;y<(n.clear?0:12);y++){let g=y/12*Math.PI*2+t()*.3,x=560,_=90+t()*150,S=new Oi(i(new Ai({map:rs(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));S.position.set(Math.sin(g)*x,_,Math.cos(g)*x),S.scale.set(160+t()*180,18+t()*30,1),e.add(S)}if(n.stars){let y=[];for(let _=0;_<260;_++){let S=t()*Math.PI*2,v=.25+t()*1.2,E=740;y.push(Math.sin(S)*Math.cos(v)*E,Math.sin(v)*E,Math.cos(S)*Math.cos(v)*E)}let g=new _e;g.setAttribute("position",new Zt(y,3));let x=new kr(g,i(new nr({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let y=document.createElement("canvas");y.width=y.height=256;let g=y.getContext("2d"),x=je(5);g.beginPath(),g.arc(128,128,120,0,7),g.clip(),g.fillStyle="#2a6fd0",g.fillRect(0,0,256,256);for(let E=0;E<9;E++){g.fillStyle=E%3?"#4fa564":"#c2a765",g.beginPath();let M=x()*256,m=x()*256;for(let b=0;b<9;b++){let L=b/9*6.283,A=14+x()*32;g.lineTo(M+Math.cos(L)*A*1.3,m+Math.sin(L)*A)}g.fill()}g.strokeStyle="rgba(255,255,255,.75)",g.lineCap="round";for(let E=0;E<16;E++){g.lineWidth=3+x()*8;let M=x()*256,m=x()*256;g.beginPath(),g.moveTo(M,m),g.quadraticCurveTo(M+24,m-10,M+30+x()*44,m+4),g.stroke()}let _=g.createRadialGradient(168,96,30,128,128,128);_.addColorStop(0,"rgba(4,6,16,0)"),_.addColorStop(.62,"rgba(4,6,16,.18)"),_.addColorStop(1,"rgba(4,6,16,.94)"),g.fillStyle=_,g.fillRect(0,0,256,256);let S=new _s(y);S.colorSpace=Nn;let v=new Oi(Object.assign(new Ai({map:S,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[S]}}));v.position.set(-190,205,610),v.scale.setScalar(150),e.add(v)}if(n.peak){let{x:y,r:g,h:x,color:_,top:S,glow:v}=n.peak,E=.72,M=A=>new At(A).lerp(c,v?.14:.32),m=(A,N,k,F,H,K=1)=>{let st=new Kt(new ri(N,A,F-k,18,1,!0),i(new ve({color:v&&K>1?new At(H).multiplyScalar(K):M(H),fog:!1})));st.position.set(y,(k+F)/2-45,590),e.add(st)},b=v?26:8,L=A=>g+(b-g)*(1-(1-A)**1.7);for(let A=0;A<6;A++)m(L(A/6),L((A+1)/6),x*A/6,x*(A+1)/6,!v&&(A+1)/6>E?S:_);if(v){m(b-1,b-5,x-1,x+3,S,2.4);let A=new Oi(i(new Ai({map:rs(),color:S,fog:!1,transparent:!0,opacity:.55,blending:Vn,depthWrite:!1})));A.position.set(y,x-30,560),A.scale.set(230,170,1),e.add(A)}}function d(y,g,x,_){let S=[],v=[],E=[],M=[],b=(F,H,K,st)=>{S.push(Math.sin(F)*K,H,Math.cos(F)*K),v.push(st.r,st.g,st.b)};for(let F=0;F<84;F++){let H=F/84*Math.PI*2,K=H+Math.PI*2/84*(.7+t()*.3),st=g*(.3+t()**2*.7)-25;b(H,-70,y,_),b(K,-70,y,_),b(K,st,y,x),b(H,-70,y,_),b(K,st,y,x),b(H,st,y,x);for(let B=0;B<9;B++){let G=H+(K-H)*(.12+t()*.76),R=-20+t()*(st+14);if(R>st-5)continue;E.push(Math.sin(G)*(y-3),R,Math.cos(G)*(y-3));let U=new At(t()<.7?16765066:t()<.5?8378623:16748496);M.push(U.r,U.g,U.b)}}let L=new _e;L.setAttribute("position",new Zt(S,3)),L.setAttribute("color",new Zt(v,3));let A=new Kt(L,i(new ve({vertexColors:!0,fog:!1,side:$e})));A.frustumCulled=!1,e.add(A);let N=new _e;N.setAttribute("position",new Zt(E,3)),N.setAttribute("color",new Zt(M,3));let k=new kr(N,i(new nr({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));k.frustumCulled=!1,e.add(k)}return n.hills.forEach((y,g)=>{let x=660-g*55,_=96,S=[],v=[],E=new At(y).lerp(c,[.5,.28,.08][g]),M=n.patchName==="ice"?new At(16180978).lerp(c,[.35,.2,.05][g]):null,m=(n.tall||[150,100,55])[g],b=[];if(n.skyline)return d(x,m,E,E.clone().lerp(c,.3));for(let N=0;N<_;N++)b.push((N%2?.35+t()*.3:.65+t()*.35)*m*(.75+.25*Math.sin(N*.37+g*2)));for(let N=0;N<_;N++){let k=N/_*Math.PI*2,F=(N+1)/_*Math.PI*2,H=b[N],K=b[(N+1)%_],st=(D,V)=>[Math.sin(D)*x,V,Math.cos(D)*x],B=(D,V)=>D.forEach((it,Y)=>{S.push(...it),v.push(V[Y].r,V[Y].g,V[Y].b)}),G=E.clone().lerp(c,.35);B([st(k,-70),st(F,-70),st(F,K-25)],[G,G,E]),B([st(k,-70),st(F,K-25),st(k,H-25)],[G,E,E]);let R=b[(N+_-1)%_],U=F-k;if(M&&H>m*.62&&H>=R&&H>=K){let D=(V,it)=>[Math.sin(V)*(x-2),it,Math.cos(V)*(x-2)];B([D(k,H-25),D(k-U*.55,H+(R-H)*.55-25),D(k+U*.55,H+(K-H)*.55-25)],[M,M,M])}}let L=new _e;L.setAttribute("position",new Zt(S,3)),L.setAttribute("color",new Zt(v,3));let A=new Kt(L,i(new ve({vertexColors:!0,fog:!1,side:$e})));A.frustumCulled=!1,e.add(A)}),e}function Y2(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([$m,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new X;for(let h of i){let f=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();f.deleteAttribute("uv"),f.applyMatrix4(h.matrixWorld);let p=h.material.color,u=f.attributes.position.count,d=new Float32Array(u*3);for(let g=0;g<u;g++)d.set([p.r,p.g,p.b],g*3);f.setAttribute("color",new sn(d,3));let y=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(y)||a.set(y,[]),a.get(y).push(f),h.geometry.dispose(),h.removeFromParent()}for(let[h,f]of a){let p=new Kt(Yr(f),Pn);p.castShadow=!0,h.add(p),f.forEach(u=>u.dispose())}let c=new Map;for(let h of r){let f=t(l.setFromMatrixPosition(h.matrixWorld).z),p=f.id+"|"+h.material.id;c.has(p)||c.set(p,{into:f,material:h.material,list:[]}),c.get(p).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:f,list:p}of c.values())h.add(new Kt(Yr(p),f)),p.forEach(u=>u.dispose())}function qm(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==ur&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function u_(n,t){let e=[new Ro(0,0,-60),new Ro(0,0,0),new Ro(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Ct(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Ct(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}function f_(n){let{out:t,h:e}=zf(n),i=t.at(-1),s=[[0,0,-60],[0,0,0],[0,0,70],...t.map(r=>[r.x,r.y,r.z])];for(let r=1;r<=3;r++)s.push([i.x+Math.sin(e)*55*r,i.y,i.z+Math.cos(e)*55*r]);return s.map(r=>new Ro(...r))}var d_=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},p_=391;function m_(n){let{base:t,layout:e,mirror:i,pieces:s}=ls(n);if(s)return f_(s);let r=je(ln(t));for(let o=0;o<p_;o++)r();return d_(u_(r,Fm(e)),i)}function g_(n,t,e){qm(n,e);let i=new Fe,s=new Fe;i.add(s),n.add(i);let r=new Map,o=(O,z=i)=>{let W=(z===s?"x":"w")+Math.floor(O/Wm);if(!r.has(W)){let et=new Fe;et.userData.z=(Math.floor(O/Wm)+.5)*Wm,z.add(et),r.set(W,et)}return r.get(W)},{name:a,place:l,layout:c,old:h,mirror:f,base:p,pieces:u}=ls(t),d=Ao(ls(t)),y=Fm(c),g=je(ln(p)),x=je(ln(p+"scenery")),_=je(ln(p+"features"));for(let O=0;O<p_;O++)g();let S=Xm(d,x);n.add(S),n.fog=new fo(d.fog,d.haze||.0023);let v=u?f_(u):d_(u_(g,y),f),E=new Pa(v,!1,"centripetal"),M=Math.floor(E.getLength()/mn),m=[];for(let O=0;O<=M;O++){let z=O/M,W=E.getPointAt(z),et=E.getTangentAt(z).setY(0).normalize();m.push({pos:W,t:et,r:new Ro(et.z,0,-et.x),patch:!1,lift:0,curve:0,bank:0})}for(let O=3;O<M-3;O++)m[O].curve=Ae(Math.atan2(m[O-3].t.x,m[O-3].t.z),Math.atan2(m[O+3].t.x,m[O+3].t.z))/(6*mn);let b=24,L=M-40,A=L-b,N=O=>Math.floor(b+A*O);for(let O=0;O<6&&!y.plain&&!u;O++){let z=N(.08+O*.15+g()*.05);for(let W=z;W<z+30;W++)m[W]&&(m[W].patch=!0)}for(let O=0;O<y.ramps;O++){let z=N(.14+O*.9/y.ramps+g()*.03);for(let W=0;W<8;W++)m[z+W].lift=2.6*(W+1)/8}let k=[],F=O=>{let z=0,W=1/0;return m.forEach((et,j)=>{let Mt=(et.pos.x-O.x)**2+(et.pos.z-O.z)**2;Mt<W&&(W=Mt,z=j)}),z};[...u||""].forEach((O,z)=>{let W=os[O].has,et=W&&F(v[2+z*3]),j=W&&F(v[5+z*3]),Mt=Math.round((et+j)/2);if(W==="ramp")for(let bt=0;bt<8;bt++)m[Mt+bt].lift=2.6*(bt+1)/8;if(W==="patch")for(let bt=et+12;bt<j-12;bt++)m[bt].patch=!0;if(W==="tunnel"){k.push({a:et+14,b:j-12});for(let bt=et+14;bt<=j-12;bt++)m[bt].tunnel=!0}}),m.forEach(O=>O.y=O.pos.y+O.lift);let H=O=>m.slice(O-12,O+12).every(z=>!z.lift&&!z.tunnel),K=[1,2,3,4].map(O=>{let z=N(O/5)+10;for(let W=0;u&&W<90;W++){if(H(z+W))return z+W;if(H(z-W))return z-W}return z});for(let O=0;O<60&&!h&&k.length<y.tunnels;O++){let z=N(.07+_()*.8),W=z+34+Math.floor(_()*26);if(!(W>L-40||K.some(et=>et>z-10&&et<W+10)||k.some(et=>z<et.b+70&&W>et.a-70))&&!m.slice(z-14,W+20).some(et=>et.lift||Math.abs(et.curve)>.02)){k.push({a:z,b:W});for(let et=z;et<=W;et++)m[et].tunnel=!0}}let st=(O,z=0)=>k.some(W=>O>W.a-z&&O<W.b+z),B=[];if(d.river)for(let O=0;O<4;O++){let z=N(.03+O*.24+_()*.05);B.push({from:z,to:Math.min(M-4,z+70+Math.floor(_()*70)),side:_()<.5?1:-1})}let G=(O,z,W)=>W>12&&W<24&&B.some(et=>et.side===z&&O>et.from-3&&O<et.to+3),R=(O,z)=>O.map((W,et)=>{let j=0,Mt=0;for(let bt=Math.max(0,et-z);bt<=Math.min(M,et+z);bt++)j+=O[bt],Mt++;return j/Mt}),U=R(m.map(O=>O.curve),8).map((O,z)=>m.slice(Math.max(0,z-6),z+12).some(W=>W.lift)||z<b+10?0:Ct(-O*6.5,-.12,.12));R(U,5).forEach((O,z)=>m[z].bank=O);let D=(O,z,W,et,j,Mt,bt,Rt=!0,Ft=0,ge=M)=>{let Qe=[],kn=[],bi=[],Di=new At,hi=bt===ur;for(let fe=Ft;fe<ge;fe++){let hn=m[fe],un=m[fe+1],xn=(si,Ls,ta)=>[si.pos.x+si.r.x*Ls,(Mt&&!(un.lift<hn.lift)?si.y:si.pos.y)+Yn(si,Ls)+ta,si.pos.z+si.r.z*Ls],wn=[xn(hn,O,W),xn(hn,z,et),xn(un,z,et),xn(hn,O,W),xn(un,z,et),xn(un,O,W)];Di.set(j(fe));for(let si of wn)Qe.push(...si),kn.push(Di.r,Di.g,Di.b);let Bn=fe*mn/(he*2),Ni=(fe+1)*mn/(he*2);bi.push(0,Bn,1,Bn,1,Ni,0,Bn,1,Ni,0,Ni)}let ui=new _e;ui.setAttribute("position",new Zt(Qe,3)),ui.setAttribute("color",new Zt(kn,3)),ui.setAttribute("uv",new Zt(bi,2)),ui.computeVertexNormals();let oe=new Kt(ui,bt?.isMaterial?bt:Object.assign(new yi({vertexColors:!0,side:$e,map:hi?ur:null}),{userData:{own:!hi}}));hi&&(oe.material.userData.own=!0),oe.receiveShadow=Rt,oe.frustumCulled=!1,i.add(oe)},V=d.storm==="rain"?Object.assign(new ki({vertexColors:!0,side:$e,map:ur,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,it=O=>V?new At(O).multiplyScalar(.62):O;D(he,-he,0,0,O=>it(m[O].lift?4033535:m[O].patch?d.patch:d.road),!0,V||ur),D(.16,-.16,.03,.03,O=>O%6<3&&!m[O].patch&&!m[O].lift?16774872:m[O].patch?d.patch:d.road,!0);for(let O of[-1,1]){let z=(et,j,Mt,bt,Rt,Ft=!0)=>O>0?D(j,et,bt,Mt,Rt,Ft):D(-et,-j,Mt,bt,Rt,Ft);z(he-.5,he-.2,.035,.035,et=>m[et].patch?d.patch:15922423);let W=et=>et%2?16250094:14689836;z(he-.05,he+.2,.02,.18,W),z(he+.2,he+.62,.18,.18,W),z(he+.62,he+.82,.18,0,W),z(he+.82,he+1.3,-.02,-.02,()=>3948359),z(he+1.3,26,-.05,-3,()=>d.ground,!1),z(26,80,-3,-28,()=>d.ground,!1),z(80,130,-28,-52,()=>d.ground,!1);for(let[et,j]of[[.42,.62],[.74,.94]])D(O*(he+.98),O*(he+.98),et,j,()=>16777215,!0,Co,!1)}let Y=d.sea&&Object.assign(new yo({color:d.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),nt=new Kt(new Hn(6e3,6e3),Y||kf(d.ground));nt.rotation.x=-Math.PI/2,nt.position.set(0,d.sea?d.sea.y:-58,1200),nt.userData.keep=!0,i.add(nt);let dt=O=>Object.assign(new ve({color:new At(d.river.color).multiplyScalar(d.river.glow*O),side:$e}),{userData:{own:!0}});for(let{from:O,to:z,side:W}of B){let et=j=>-.05-(j-he-1.3)/16.7*2.95;D(W*14.5,W*21.5,et(14.5)+.06,et(21.5)+.06,()=>16777215,!1,dt(.55),!1,O,z),D(W*16,W*20,et(16)+.1,et(20)+.1,()=>16777215,!1,dt(1),!1,O,z)}for(let{a:O,b:z}of k){for(let oe of[-1,1])D(oe*(he+.8),oe*10.6,.01,.01,()=>4870504,!1,null,!0,O,z);let W=12,et=[],j=[],Mt=new At,bt=(oe,fe,hn,un,xn,wn=0)=>{let Bn=m[oe],Ni=fe/W*Math.PI,si=Math.cos(Ni)*(hn+wn),Ls=Bn.pos.y+xn+Math.sin(Ni)*(un+wn);return[Bn.pos.x+Bn.r.x*si,Ls,Bn.pos.z+Bn.r.z*si]},Rt=(oe,fe,hn,un,xn)=>{et.push(...oe,...fe,...hn,...oe,...hn,...un),Mt.set(xn);for(let wn=0;wn<6;wn++)j.push(Mt.r,Mt.g,Mt.b)},Ft=Array.from({length:z-O+3},()=>Array.from({length:W+1},()=>_()*2.6)),ge=new At(d.ground).multiplyScalar(d.dim?1.25:.82),Qe=ge.clone().multiplyScalar(.86);for(let oe=O;oe<z;oe+=2)for(let fe=0;fe<W;fe++){let hn=Math.min(z,oe+2),un=oe-O,xn=hn-O;Rt(bt(oe,fe,10.4,9.5,-1.2),bt(oe,fe+1,10.4,9.5,-1.2),bt(hn,fe+1,10.4,9.5,-1.2),bt(hn,fe,10.4,9.5,-1.2),un/2%6<1?9147832:5857919),Rt(bt(oe,fe,16,14.5,-4,Ft[un][fe]),bt(oe,fe+1,16,14.5,-4,Ft[un][fe+1]),bt(hn,fe+1,16,14.5,-4,Ft[xn][fe+1]),bt(hn,fe,16,14.5,-4,Ft[xn][fe]),(un/2+fe)%2?ge:Qe)}for(let oe of[O,z])for(let fe=0;fe<W;fe++)Rt(bt(oe,fe,10.4,9.5,-1.2),bt(oe,fe+1,10.4,9.5,-1.2),bt(oe,fe+1,16,14.5,-4,Ft[oe-O][fe+1]),bt(oe,fe,16,14.5,-4,Ft[oe-O][fe]),4870248);let kn=new _e;kn.setAttribute("position",new Zt(et,3)),kn.setAttribute("color",new Zt(j,3)),kn.computeVertexNormals();let bi=new Kt(kn,Object.assign(new yi({vertexColors:!0,side:$e}),{userData:{own:!0}}));bi.castShadow=!0,i.add(bi);let Di=[],hi=(oe,fe,hn,un,xn)=>{let wn=(ta,lp)=>bt(ta,lp,xn,xn-.9,-1.2),Bn=wn(oe,fe),Ni=wn(oe,un),si=wn(hn,un),Ls=wn(hn,fe);Di.push(...Bn,...Ni,...si,...Bn,...si,...Ls)};for(let oe=O;oe<z;oe+=2)for(let[fe,hn]of[[2.6,2.7],[W-2.7,W-2.6]])hi(oe,fe,Math.min(z,oe+2),hn,10.25);for(let oe of[O,z]){let fe=m[oe],hn=oe===O?-.08:.08;for(let un=0;un<W;un++){let xn=Bn=>(Bn[0]+=fe.t.x*hn,Bn[2]+=fe.t.z*hn,Bn),wn=[bt(oe,un,10.4,9.5,-1.2),bt(oe,un+1,10.4,9.5,-1.2),bt(oe,un+1,10.8,9.9,-1.2),bt(oe,un,10.8,9.9,-1.2)].map(xn);Di.push(...wn[0],...wn[1],...wn[2],...wn[0],...wn[2],...wn[3])}}let ui=new _e;ui.setAttribute("position",new Zt(Di,3)),i.add(new Kt(ui,Object.assign(new ve({color:new At(l==="city"?3135743:16763274).multiplyScalar(1.7),side:$e}),{userData:{own:!0}})))}let ot=new Ke,ut=(O,z,W,{parent:et=i,shadow:j=!1}={})=>{let Mt=new Map;for(let bt of W){let Rt=o(bt.v.z,et);Mt.has(Rt)||Mt.set(Rt,[]),Mt.get(Rt).push(bt)}for(let[bt,Rt]of Mt){let Ft=new xi(O,z,Rt.length);Rt.forEach((ge,Qe)=>{ot.position.copy(ge.v),ot.rotation.set(0,ge.rot||0,0),ot.scale.setScalar(ge.sc||1),ot.updateMatrix(),Ft.setMatrixAt(Qe,ot.matrix)}),Ft.castShadow=j,Ft.computeBoundingSphere(),bt.add(Ft)}},Et=(O,z,W)=>O.pos.y+Yn(O,W*Math.min(z,he+1))-(z<26?.05+(z-he-1.3)/16.7*2.95:z<80?3+(z-26)/54*25:28+(z-80)/50*24),Bt=(O,z=he+5)=>m.every((W,et)=>et%4||(W.pos.x-O.x)**2+(W.pos.z-O.z)**2>(W.tunnel?Math.max(z,21):z)**2),Ut=O=>!d.sea||O.y>d.sea.y+1.5,Xt=[];for(let O=0;O<M;O+=3)for(let z of[-1,1]){if(g()<.25)continue;let W=13+g()*40,et=m[O],j=et.pos.clone().addScaledVector(et.r,z*W);if(!Bt(j))continue;j.y=Et(et,W,z);let Mt={v:j,sc:.7+g()*.8,rot:g()*7};Ut(j)&&!G(O,z,W)&&Xt.push(Mt)}let[me,gt,Dt,Lt,qt]=Vf[l](),Ot=Xt.filter((O,z)=>z%5);ut(me,Pn,Ot.filter((O,z)=>z%3),{shadow:!0}),ut(gt,Pn,Ot.filter((O,z)=>!(z%3)),{shadow:!0}),ut(Dt,Pn,Xt.filter((O,z)=>!(z%5))),Lt&&ut(Lt,Ss,Ot.filter((O,z)=>!(z%3))),qt&&ut(qt,Ss,Xt.filter((O,z)=>!(z%5)));let ie=[];for(let O=0;O<M;O+=2)for(let z of[-1,1]){let W=34+x()*60,et=m[O],j=et.pos.clone().addScaledVector(et.r,z*W).addScaledVector(et.t,x()*4);if(!Bt(j))continue;j.y=Et(et,W,z);let Mt={v:j,sc:.9+x()*1.1,rot:x()*7};Ut(j)&&!d.towers&&ie.push(Mt)}if(ut(me,Pn,ie.filter((O,z)=>z%3),{parent:s}),ut(gt,Pn,ie.filter((O,z)=>!(z%3)),{parent:s}),Lt&&ut(Lt,Ss,ie.filter((O,z)=>!(z%3)),{parent:s}),d.towers){let O=[[],[],[]],z=et=>Math.min(...m.map((j,Mt)=>Mt%3?1/0:Math.hypot(j.pos.x-et.x,j.pos.z-et.z))),W=[];for(let et=4;et<M;et+=9)for(let j of[-1,1])for(let Mt of[25,48,72]){let bt=m[et],Rt=Mt+_()*9,Ft=bt.pos.clone().addScaledVector(bt.r,j*Rt);if(_()<.12||z(Ft)<21||W.some(Qe=>(Qe.x-Ft.x)**2+(Qe.z-Ft.z)**2<400))continue;Ft.y=Et(bt,Rt,j),W.push(Ft);let ge=Mt===25?_()<.75?0:1:Math.floor(_()*3);O[ge].push({v:Ft,rot:Math.atan2(bt.t.x,bt.t.z),tone:Math.floor(_()*3),far:Mt>60})}$f().forEach(({geo:et,material:j,frames:Mt},bt)=>{ut(et,j,O[bt].filter(Rt=>!Rt.far)),ut(et,j,O[bt].filter(Rt=>Rt.far),{parent:s}),Mt.forEach((Rt,Ft)=>ut(Rt,Ss,O[bt].filter(ge=>ge.tone===Ft)))})}let Gt=Wf[l](),ne=[];for(let O=0;O<24&&ne.length<3;O++){let z=N(.06+O%3*.3+_()*.24),W=_()<.5?1:-1,et=m[z],j=Gt.off+_()*6,Mt=et.pos.clone().addScaledVector(et.r,W*j);Mt.y=Et(et,j,W)-.6,!(!Bt(Mt,Gt.off-12)||!Ut(Mt)||ne.some(bt=>bt.v.distanceTo(Mt)<250))&&ne.push({v:Mt,rot:Math.atan2(-et.r.x*W,-et.r.z*W),sc:Gt.grow||1})}if(ut(Gt.solid,Pn,ne,{shadow:!0}),Gt.glow&&ut(Gt.glow,Ss,ne),d.sea){let O=[];for(let z=10;z<M;z+=26)for(let W of[-1,1]){let et=m[z],j=et.pos.clone().addScaledVector(et.r,W*(105+_()*90));j.y=d.sea.y;let Mt={v:j,rot:_()*7,sc:1.2+_()*1.4};Bt(j,95)&&O.push(Mt)}ut(o_(),Pn,O)}let be=[];for(let O=0;O<M;O+=2)for(let z of[-1,1]){let W=he+2.4+x()*5,et=m[O],j=et.pos.clone().addScaledVector(et.r,z*W).addScaledVector(et.t,x()*4);j.y=Et(et,W,z);let Mt={v:j,sc:.22+x()*.3,rot:x()*7};!st(O,3)&&!G(O,z,W)&&be.push(Mt)}ut(ee([[Xe(.9,1.6,5),d.tuft[0],0,.7],[Xe(.7,1.1,5),d.tuft[1],.7,.5]]),Pn,be,{parent:s});let Me=[],Q=[],ze=[],ye=[];for(let O=8;O<M-4;O+=15){if(st(O,2))continue;let z=m[O],W=O/15%2<1?1:-1,et=Math.atan2(z.t.x,z.t.z)+(W>0?0:Math.PI),j=z.pos.clone().addScaledVector(z.r,W*(he+2.1));j.y=z.y-z.lift+Yn(z,W*(he+1))-.1,Me.push([O,W,3]),ye.push([O,W]),Q.push({v:j,rot:et}),ze.push({v:j.clone().addScaledVector(z.r,-W*1.7).add(new Ro(0,6.35,0)),rot:et})}if(ut(ee([[Jt(.1,.16,6.5,6),4870236,0,3.25],[Nt(1.9,.1,.1),4870236,-.9,6.5],[Nt(.66,.12,.36),2895928,-1.7,6.46]]),Pn,Q),ut(Nt(.5,.07,.26),$m,ze),d.night){let O=[],z=[],W=he-.6,et=6;for(let[bt,Rt]of ye)for(let Ft=-et;Ft<et;Ft++){let ge=m[bt+Ft],Qe=m[bt+Ft+1];if(!ge||!Qe||ge.tunnel||Qe.tunnel)continue;let kn=(hi,ui,oe)=>{O.push(hi.pos.x+hi.r.x*ui,(Qe.lift<ge.lift?hi.pos.y:hi.y)+Yn(hi,ui)+.05,hi.pos.z+hi.r.z*ui),z.push(.5+(ui-Rt*4)/22,oe)},bi=.5+Ft/(et*2),Di=.5+(Ft+1)/(et*2);kn(ge,W,bi),kn(ge,-W,bi),kn(Qe,-W,Di),kn(ge,W,bi),kn(Qe,-W,Di),kn(Qe,W,Di)}let j=new _e;j.setAttribute("position",new Zt(O,3)),j.setAttribute("uv",new Zt(z,2));let Mt=new Kt(j,$a(16762490,.4));Mt.material.side=$e,Mt.frustumCulled=!1,Mt.userData.moving=!0,i.add(Mt)}let Ge=[];for(let O=0;O<=M;O+=2)for(let z of[-1,1]){let W=m[O],et=W.pos.clone().addScaledVector(W.r,z*(he+1.04));et.y=(O&&m[O-1].lift>W.lift?W.pos.y:W.y)+Yn(W,z*(he+1))+.42,Ge.push({v:et,rot:Math.atan2(W.t.x,W.t.z)})}ut(Nt(.12,1.06,.16),kf(5660009),Ge);let $=Qy(),xt=(O,z,W,et=7.6)=>{let j=m[O],Mt=new Fe,bt=he+1.7;Me.push([O,1,3],[O,-1,3]);for(let Ft of[-bt,bt])vi(.55,et+3,.55,5857648,Ft,(et-3)/2,0,Mt),vi(1.2,.5,1.2,2764600,Ft,.1,0,Mt);for(let Ft of[et-.2,et+2.1])vi(bt*2+.55,.22,.3,5857648,0,Ft,.12,Mt);for(let Ft=-bt+1.2;Ft<bt-1;Ft+=2.4){let ge=vi(.12,2.6,.12,7634317,Ft,et+.95,.2,Mt);ge.rotation.z=Math.round(Ft/2.4)%2?.75:-.75}let Rt=$.sign(z,he*2-1,2.1,"#11141d","#ffffff");Rt.position.set(0,et+.95,-.14),Rt.rotation.y=Math.PI,Mt.add(Rt),vi(he*2-.7,.22,.12,W,0,et+2,-.14,Mt),vi(he*2-.7,.22,.12,W,0,et-.1,-.14,Mt);for(let Ft of[-6,-2,2,6]){let ge=new Kt(new Rn(.5,.14,.2),$m);ge.position.set(Ft,et-.38,-.1),Mt.add(ge)}Mt.position.set(j.pos.x,j.y,j.pos.z),Mt.lookAt(Mt.position.clone().add(j.t)),i.add(Mt)};for(let O=150,z=0;O<M-60;O+=190,z++){if(m[O].lift||st(O,8)||K.some(j=>Math.abs(j-O)<30))continue;let[W,et]=h_[z%h_.length];xt(O,W,et)}let lt=[],vt=[b+6,b+20,L-20,L-6];for(let O of vt)for(let z of[-1,1]){let W=m[O],et=new Fe;Me.push([O,z,8]);for(let Mt=0;Mt<5;Mt++)vi(1.7,1+Mt*.8,14,Mt%2?10134453:8555680,z*Mt*1.7,(1+Mt*.8)/2,0,et);for(let Mt of[-7,0,7])vi(.22,9,.22,5857648,z*8.2,4.5,Mt,et);let j=vi(7.6,.24,15,O<b+14?4033535:15025467,z*5,9,0,et);j.rotation.z=z*.12,et.position.copy(W.pos).addScaledVector(W.r,z*(he+3.6)),et.position.y-=1,et.rotation.y=Math.atan2(W.t.x,W.t.z),i.add(et);for(let Mt=0;Mt<3;Mt++)for(let bt=-6;bt<=6;bt+=1.5){let Rt=W.pos.clone().addScaledVector(W.r,z*(he+3.6+Mt*2)).addScaledVector(W.t,bt+g()*.5);Rt.y=W.pos.y+1+Mt,lt.push({v:Rt,sc:1,rot:g()*7,row:Mt})}}let I=[15025467,4033535,15906852,15922423].map(O=>ee([[Nt(.36,.48,.24),O,0,.24],[new ss(.15,0),13209446,0,.64]])),T=[];for(let O of vt)for(let z of[-1,1])for(let W=0;W<5;W++)for(let et=-6.6;et<=6.6;et+=.8){if(x()<.25)continue;let j=m[O],Mt=j.pos.clone().addScaledVector(j.r,z*(he+3.6+W*1.7)).addScaledVector(j.t,et);Mt.y=j.pos.y+W*.8,T.push({v:Mt,rot:Math.atan2(j.t.x,j.t.z),shirt:Math.floor(x()*4)})}I.forEach((O,z)=>ut(O,Pn,T.filter(W=>W.shirt===z),{parent:z<2?i:s}));let Z=[],rt=[];for(let O=30;O<M-30;O+=4){let z=m[O];if(Math.abs(z.curve)<.014||st(O,4))continue;let W=z.curve>0?-1:1,et=z.pos.clone().addScaledVector(z.r,W*(he+2.4));et.y=z.y+Yn(z,W*(he+1))-.2,Z.push({v:et}),Me.push([O,W,3]),O%12<4&&rt.push({i:O,outside:W})}let at=()=>{let O=new Gn(.55,.24,5,9);return O.rotateX(Math.PI/2),O};ut(ee([[at(),1513759,0,.25],[at(),15264752,0,.72],[at(),1513759,0,1.19]]),Pn,Z,{shadow:!0});for(let{i:O,outside:z}of rt){let W=m[O],et=$.sign(W.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");et.position.copy(W.pos).addScaledVector(W.r,z*(he+3.3)),et.position.y+=2.2+Yn(W,z*(he+1)),et.rotation.y=Math.atan2(W.t.x,W.t.z)+Math.PI,i.add(et)}let St=[Zi.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let O=55,z=0;O<L-10;O+=85,z++){if(st(O,6))continue;let W=m[O],et=z%2?1:-1,j=new Fe;vi(.3,4,.3,2764600,-4,2,0,j),vi(.3,4,.3,2764600,4,2,0,j);let Mt=$.sign(St[z%St.length],10,2.8);Mt.position.set(0,5.2,-.02),Mt.rotation.y=Math.PI,j.add(Mt),vi(10.2,3,.1,2764600,0,5.2,.07,j),j.position.copy(W.pos).addScaledVector(W.r,et*(he+7)),j.position.y-=1.2,j.lookAt(j.position.clone().add(W.t)),i.add(j),Me.push([O,et,5])}xt(b,Zi.gameName.toUpperCase(),"#3d8bff"),K.forEach((O,z)=>xt(O,"CHECKPOINT "+(z+1),"#ff7a1a")),xt(L,"FINISH","#3d8bff");let Tt=(O,z,W,et)=>{let j=m[z];O.position.copy(j.pos).addScaledVector(j.r,W),O.position.y=Math.max(j.y,m[z+2].y)+Yn(j,W)+et,O.rotation.order="YXZ",O.rotation.set(0,Math.atan2(j.t.x,j.t.z),Math.atan(j.bank)),i.add(O)},ht=new Fi([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(O=>new wt(...O))),yt=[],Pt=Object.assign(new ve({color:new At(3528447).multiplyScalar(2.4),side:$e}),{userData:{own:!0}});for(let O=0;O<9;O++){let z=N(.05+O*.105+g()*.03),W=m[z];if(W.lift||m[z+6].lift)continue;let et=Ct(W.curve*260,-4,4),j=new Fe;for(let Mt=0;Mt<3;Mt++){let bt=new Kt(new xo(ht),Pt);bt.rotation.x=Math.PI/2,bt.position.z=Mt*2-2,j.add(bt)}Tt(j,z,et,.12),yt.push({i:z,x:j.position.x,z:j.position.z})}let Vt=[.65,1.3].flatMap(O=>[0,1,2,3,4,5].map(z=>[Nt(.4,.42,.2),z%2?16250094:14689836,-1+z*.4,O,0])),q=[-1,1].flatMap(O=>[[Nt(.14,1.55,.14),2764600,O,.78,.14],[Nt(.3,.1,.8),2764600,O,.05,.14],[Nt(.22,.22,.22),16757279,O,1.66,.14]]),_t=[],It=ee([...Vt,...q]);for(let O=0;O<10&&!y.plain;O++){let z=N(.1+O*.088+g()*.02),W=m[z];if(m.slice(z-25,z+8).some(Mt=>Mt.lift||Mt.tunnel)||K.some(Mt=>Math.abs(Mt-z)<8))continue;let et=(W.curve>0?-1:W.curve<0||g()<.5?1:-1)*(2.5+g()*3),j=new Kt(It,Pn);j.castShadow=!0,j.position.copy(W.pos).addScaledVector(W.r,et),j.position.y=W.y+Yn(W,et),j.rotation.y=Math.atan2(W.t.x,W.t.z),j.userData.moving=!0,i.add(j),_t.push({i:z,x:j.position.x,z:j.position.z,y:j.position.y,off:et,mesh:j})}return $.paint(),Y2(i,o,[Pt,$.surface]),{id:t,name:a,layout:c,S:m,n:M,start:b,finish:L,cps:K,pads:yt,hazards:_t,tunnels:k,biome:d,biomeName:l,mirror:f,wet:V,night:!!d.night,lights:d.night?Vm(i):null,beside:Me,world:i,sky:S,extra:s,slices:[...r.values()]}}var qf=[0,45,85,125,165,205],x_=Math.PI*.75,Z2=Math.PI*2.25;function Yf(n){let t=1;for(;t<qf.length&&n>=qf[t];)t++;let e=qf[t-1],i=qf[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function y_(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=Yf(o);r+=(h-r)*Math.min(1,l*12);let f=i/2,p=s/2,u=Math.min(i,s)/2-9,d=g=>x_+(Z2-x_)*g;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(f,p,u+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let g=0;g<30;g++){let x=g/30,_=x<r;t.beginPath(),t.arc(f,p,u,d(x),d(x+.025)),t.lineWidth=9,t.strokeStyle=_?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=_?a?14:6:0,t.stroke()}t.shadowBlur=0;let y=d(r);return t.beginPath(),t.moveTo(f+Math.cos(y)*u*.68,p+Math.sin(y)*u*.68),t.lineTo(f+Math.cos(y)*(u+5),p+Math.sin(y)*(u+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var Ym=.621371,J2=3.28084,K2=()=>/-(US|GB|LR)$/i.test(navigator.language||""),fr=mt.get("miles")??K2(),__=()=>fr;function v_(n){fr=n,mt.set("miles",n)}var Zm=()=>fr?"mph":"km/h",Jm=n=>n*(fr?Ym:1),dr=n=>`${Math.round(Jm(n))} ${Zm()}`,cs=(n,t=1)=>`${(n*(fr?Ym:1)).toFixed(t)} ${fr?"miles":"km"}`,Io=n=>fr?`${+(n*Ym).toFixed(n<50?1:0)} miles`:`${n} km`,pr=(n,t=1)=>`${Math.round(n*(fr?J2:1)/t)*t} ${fr?"ft":"m"}`;var Km=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,Uc=["","Bronze","Silver","Gold"],j2=["","\u{1F949}","\u{1F948}","\u{1F947}"],Zf=3528447,Q2=11889663,tA=16761375,jm={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:Km},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:dr},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>pr(n)}},Oc=(n,t)=>t==null||!t?0:n.medals.filter(e=>jm[n.kind].low?t<=e:t>=e).length;function M_(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(D,V)=>[Math.sin(D)*V,Math.cos(D)*V],h=(D,V,it,Y)=>Array.from({length:Y},(nt,dt)=>c(V+(it-V)*(dt+1)/Y,D)),f=(D,V,it,Y)=>Array.from({length:Y},(nt,dt)=>c(s[D],V+(it-V)*(dt+1)/Y));function p(D,V,it){let Y=[],nt=D;for(let dt=0;dt<it;dt++){nt+=.2;let ot=c(nt,V);for(let ut=0;ut<40;ut++){let[Et,Bt]=c(nt+t.random()*.06,V+(dt%2?1:-1)*(12+t.random()*34));if(r(Et,Bt,9)){ot=[Et,Bt];break}}Y.push(ot)}return Y}let u=t.trials({arc:h,spoke:f,wild:p,ring:e,S:s,TURN:l}).map((D,V)=>({id:`trial${V}`,kind:"trial",...D}));for(let D of u){let[V,it]=D.route[0],[Y,nt]=D.from,dt=Math.atan2(V-Y,it-nt),ot=[Y,nt];t:for(let ut=0;ut<60;ut+=4)for(let Et of D.open?[0,6,-6]:[i+4.5,-i-4.5]){let Bt=Y-Math.sin(dt)*ut+Math.cos(dt)*Et,Ut=nt-Math.cos(dt)*ut-Math.sin(dt)*Et;if(r(Bt,Ut,5)){ot=[Bt,Ut];break t}}[D.px,D.pz]=ot,D.h=Math.atan2(V-D.px,it-D.pz),D.x=D.px-Math.sin(D.h)*14,D.z=D.pz-Math.cos(D.h)*14}t.zones.forEach(([D,V,it=e],Y)=>{let[nt,dt]=c(D-34/it,it);u.push({id:`drift${Y}`,kind:"drift",name:t.zoneNames[Y],medals:t.driftMedals,from:D,to:V,r:it,x:nt,z:dt,h:D-34/it+Math.PI/2});for(let ot of[-i+.5,i-.5])o(Array.from({length:21},(ut,Et)=>c(D+(V-D)*Et/20,it+ot)),.4,.07,Q2);for(let ot of[D,V])g("DRIFT ZONE",...c(ot,it),ot+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((D,V)=>{let[it,Y]=c(D.a,40);u.push({id:`trap${V}`,kind:"trap",name:t.trapNames[V],medals:[190,225,245],x:it,z:Y,h:D.a})});{let D=t.ramp;u.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:D.x-Math.sin(D.dir)*70,z:D.z-Math.cos(D.dir)*70,h:D.dir})}let d=D=>Object.assign(D,{userData:{own:!0}}),y=(D,V=1)=>d(new ve({color:new At(D).multiplyScalar(1.6),transparent:V<1,opacity:V,depthWrite:V>=1,side:$e}));function g(D,V,it,Y,nt,dt,ot,ut){let Et=new Fe,Bt=t.steel,Ut=nt/2-.3;for(let me of[-Ut,Ut]){let gt=new Kt(new Rn(ut?.5:.16,dt,ut?.5:.16),Bt);gt.position.set(me,dt/2,0),Et.add(gt)}let Xt=Va(D,nt,ut?2:1.1,"#11141d",ot);Xt.position.y=dt,Et.add(Bf(Xt)),Et.position.set(V,0,it),Et.rotation.y=Y+Math.PI,n.add(Et)}let x=new rc(3.1,4,36),_=new ri(.5,.5,26,8,1,!0),S=y(Zf),v=y(Zf,.2);for(let D of u)if(D.kind==="trial"){let V=new Kt(x,S),it=new Kt(_,v);V.rotation.x=-Math.PI/2,V.position.set(D.px,.08,D.pz),it.position.set(D.px,13,D.pz),n.add(V,it),g("TIME TRIAL",D.px+Math.sin(D.h)*5,D.pz+Math.cos(D.h)*5,D.h,4.4,3.4,"#35d6ff")}let E=new Gn(i-.6,.26,8,40),M=new ri(.6,.6,60,8,1,!0),m=[1,.3].map((D,V)=>{let it=new Fe,Y=y(Zf,D);return it.add(new Kt(E,Y)),V||it.add(new Kt(M,v)),it.children[0].position.y=1.6,it.visible=!1,it.userData.skin=Y,n.add(it),it});function b(){m.forEach((D,V)=>{let it=N&&N.route[k+V];if(D.visible=!!it,!it)return;let Y=N.route[k+V-1]||[N.px,N.pz];D.position.set(it[0],0,it[1]),D.rotation.y=Math.atan2(it[0]-Y[0],it[1]-Y[1]),D.userData.skin.color.set(k+V===N.route.length-1?tA:Zf).multiplyScalar(1.6)})}let L=()=>{let D=mt.get("events"+a);return D&&typeof D=="object"?D:{}},A=D=>D.kind==="trap"?mt.get(`trap${a}${D.id.slice(4)}`):D.kind==="jump"?mt.get("jump"+a):L()[D.id],N=null,k=0,F=0,H=null,K=0,st=null,B={};function G(){let D=mt.get("eventWins")||{},V=Object.fromEntries(u.map(it=>[t.id+"/"+it.id,Oc(it,B[it.id])]).filter(([it,Y])=>Y>(D[it]||0)));Object.keys(V).length&&mt.set("eventWins",{...D,...V})}B=Object.fromEntries(u.map(D=>[D.id,A(D)])),G();function R(D,V){let it=B[D.id],Y=jm[D.kind],nt=!it||(Y.low?V<it:V>it),dt=Oc(D,V),ot=Oc(D,it);nt&&((D.kind==="trial"||D.kind==="drift")&&mt.set("events"+a,{...L(),[D.id]:+V.toFixed(2)}),B[D.id]=V,G());let ut=dt<3?`${Uc[dt+1]} is ${Y.show(D.medals[dt])}`:"";return{text:`${j2[dt]} ${Y.show(V)}${nt&&it?"  NEW BEST":""}`.trim(),more:`${D.name}. ${dt?`${Uc[dt]} medal. `:""}${ut}`,secs:2.4,tone:dt?1040:520,medal:dt,fresh:dt>ot}}let U=()=>{N=null,H=null,b()};return{events:u,stop:U,get target(){return N?{x:N.route[k][0],z:N.route[k][1],name:k===N.route.length-1?"Finish":`Gate ${k+1}`}:null},get line(){if(N){let D=[...N.medals].reverse().find(V=>F<=V);return`\u23F1\uFE0F ${Km(F)}   Gate ${k+1} of ${N.route.length}${D?`   ${Uc[N.medals.indexOf(D)+1]} ${Km(D)}`:""}`}if(H){let D=H.medals.find(V=>K<V);return`\u{1F300} ${Math.round(K)} points${D?`   ${Uc[H.medals.indexOf(D)+1]} ${D}`:"   Gold!"}`}return""},table:()=>u.map(D=>{let V=B[D.id],it=Oc(D,V),Y=jm[D.kind];return{...D,icon:Y.icon,word:Y.word,medal:it,best:V?Y.show(V):"",want:it<3?`${Uc[it+1]}: ${Y.show(D.medals[it])}`:"Gold won"}}),won:()=>u.filter(D=>Oc(D,B[D.id])).length,record(D,V){let it=u.find(nt=>nt.id===D);return R(it,V)},update(D,V,it){if(it)return null;let Y=u.find(Et=>Et.kind==="trial"&&Math.hypot(D.x-Et.px,D.z-Et.pz)<4.2)||null,nt=Y&&Y!==st;if(st=Y,nt)return N=Y,k=0,F=0,H=null,b(),{text:Y.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(N){F+=V;let[Et,Bt]=N.route[k];if(Math.hypot(D.x-Et,D.z-Bt)<i+1){if(k++,k<N.route.length)return b(),{tone:700+k*20};let Ut=N,Xt=F;return U(),R(Ut,Xt)}return F>N.medals[0]*1.6+8?(U(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let dt=Math.hypot(D.x,D.z),ot=(Math.atan2(D.x,D.z)+l*2)%l,ut=u.find(Et=>Et.kind==="drift"&&Math.abs(dt-Et.r)<i+6&&((ot-Et.from)%l+l)%l<Et.to-Et.from)||null;if(ut&&!H)return H=ut,K=0,{text:"DRIFT ZONE",more:"Swing left and right to stay sideways",secs:1,tone:880};if(H&&ut===H)D.drifting&&!D.air&&(K+=Math.abs(Math.sin(Ct(D.lead,-1.2,1.2)))*Math.hypot(D.vx,D.vz)*V*10);else if(H){let Et=H,Bt=K;if(H=null,Bt>20)return R(Et,Bt)}return null}}}var b_=3.4,eA=26,S_=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],ws={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},nA={"Apex Annie":58,"Dusty Miles":53.5,"Backfire Bob":49},Qm=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=Jt(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),Jf=(n,t,e)=>[[Nt(1.5,.18,.06),16774088,0,e,n],[Nt(1.5,.18,.06),16726576,0,e,-t]],iA=[()=>ee([[Nt(1.8,.62,4),16777215,0,.72],[Nt(1.6,.58,2.2),1778224,0,1.3,-.35],[Nt(1.5,.12,1.8),16777215,0,1.62,-.4],...Jf(2.02,2.02,.78),...Qm(.82,1.25)]),()=>ee([[Nt(1.95,1.75,4.6),16777215,0,1.4],[Nt(1.75,.62,.1),1778224,0,1.75,2.3],[Nt(1.99,.5,1),1778224,0,1.75,1.35],...Jf(2.33,2.33,.8),...Qm(.86,1.5)]),()=>ee([[Nt(1.9,.6,4.9),16777215,0,.85],[Nt(1.7,.75,1.6),1778224,0,1.45,.45],[Nt(1.6,.12,1.4),16777215,0,1.86,.4],[Nt(1.5,.1,1.9),2764602,0,1.17,-1.4],...Jf(2.47,2.47,.9),...Qm(.86,1.55)])];function t0(n,t,e,i){let{car:s}=n,r=s.userData;s.visible=t.size>.02,s.position.set(t.x,0,t.z),s.scale.setScalar(Math.max(.02,t.size)),s.rotation.set(0,t.h,0),n.v=t.v,r.body.rotation.z=Ct(t.v*t.turn/42,-1,1)*.085,r.body.rotation.x=-Ct(t.push/36,-1,1)*.065;let o=t.push<-7;r.halo.visible=o,r.brake.emissiveIntensity=o?3.4:2;for(let a of r.wheels)a.spin.rotation.x+=t.v*e/.52,a.front&&(a.hub.rotation.y=Ct(t.turn*.5,-.4,.4));for(let a of r.flames)a.visible=i,i&&a.scale.set(1,1,.7+Math.random()*.5)}function w_(n,t,e){let i=Math.PI*2,s=(R,U)=>[Math.sin(R)*U,Math.cos(R)*U],r=(R,U,D)=>{let V=Math.ceil(Math.abs(D-U)*R/3);return Array.from({length:V},(it,Y)=>s(U+(D-U)*Y/V,R))},o=(R,U,D)=>{let V=Math.ceil(Math.abs(D-U)/3);return Array.from({length:V},(it,Y)=>s(R,U+(D-U)*Y/V))};function a(R){let U=R.length,D=dt=>R[(dt+U)%U],V=R.map((dt,ot)=>{let[ut,Et]=D(ot-1),[Bt,Ut]=D(ot+1),Xt=Math.hypot(Bt-ut,Ut-Et)||1;return[dt[0]-(Ut-Et)/Xt*b_,dt[1]+(Bt-ut)/Xt*b_]});for(let dt=0;dt<3;dt++)V=V.map((ot,ut)=>{let Et=[0,0];for(let Bt=-3;Bt<=3;Bt++){let Ut=V[(ut+Bt+U)%U];Et[0]+=Ut[0]/7,Et[1]+=Ut[1]/7}return Et});let it=V.map((dt,ot)=>Math.hypot(V[(ot+1)%U][0]-dt[0],V[(ot+1)%U][1]-dt[1])||.01),Y=V.map((dt,ot)=>Math.atan2(V[(ot+1)%U][0]-dt[0],V[(ot+1)%U][1]-dt[1])),nt=Y.map((dt,ot)=>Math.abs(Ae(Y[(ot+U-2)%U],Y[(ot+2)%U]))/(it[ot]*4));return{pts:V,len:it,h:Y,bend:nt,N:U}}let l=t.spokes,c=[];for(let R of t.rings)c.push(a(r(R,0,i)),a(r(R,i,0)));l.forEach((R,U)=>{let D=l[U+1]??l[0]+i,V=[...o(R,0,t.ring),...r(t.ring,R,D),...o(D,t.ring,0)];c.push(a(V),a([...V].reverse()))});let h=t.random,f=new Ke,p=21,u=iA.map(R=>{let U=new xi(R(),Pn,p/3);return U.castShadow=!0,U.frustumCulled=!1,n.add(U),U}),d=R=>new Hn(6,17).rotateX(-Math.PI/2).translate(0,.085,R+8),y=t.night&&$a(16773324,.3),g=(R,U,D,V)=>{let it=new xi(R,U,V);return it.instanceMatrix=D,it.frustumCulled=!1,n.add(it),it},x=new Ur(new Float32Array(48),16);if(t.night){let R=Object.assign(new ve({vertexColors:!0,color:new At(2.2,2.2,2.2)}),{userData:{own:!0}});[[2.06,.78],[2.37,.8],[2.51,.9]].forEach(([U,D],V)=>{g(ee(Jf(U,U,D)),R,u[V].instanceMatrix,p/3),g(d(U),y,u[V].instanceMatrix,p/3)}),g(d(2),y,x,3)}let _=Array.from({length:p},(R,U)=>{let D=U%3,V=Math.floor(U/3),it=c[U%c.length];return u[D].setColorAt(V,new At(S_[Math.floor(h()*S_.length)])),{kind:D,slot:V,road:it,at:h()*it.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9}}),S=e.map((R,U)=>({rival:R,road:c[U*2%c.length],at:(U+.5)/3*c[U*2%c.length].N,v:0,top:24+U*2,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9,calm:0,near:0})),v=[..._,...S],E=(R,U)=>{for(;U>0;){let D=Math.floor(R.at)%R.road.N,V=(1-R.at%1)*R.road.len[D];if(U<V){R.at+=U/R.road.len[D];break}U-=V,R.at=Math.floor(R.at)+1,R.at>=R.road.N&&(R.at-=R.road.N)}};function M(R){let{pts:U,h:D,N:V}=R.road,it=Math.floor(R.at)%V,Y=R.at%1,nt=U[it],dt=U[(it+1)%V];R.x=Ue(nt[0],dt[0],Y)+R.knock[0],R.z=Ue(nt[1],dt[1],Y)+R.knock[1],R.h=D[it]+Ae(D[it],D[(it+1)%V])*Y}for(let R of v)M(R);let m=(R,U)=>{let D=Math.floor(R.at),V=99;for(let it=0;it<14;it++)V=Math.min(V,Math.sqrt(U/Math.max(1e-4,R.road.bend[(D+it)%R.road.N])+it*3*14));return V},b=null,L=null,A=4,N=!1,k=new Fe;{let R=(V,it)=>Object.assign(new ve({color:new At(16761375).multiplyScalar(it),transparent:V<1,opacity:V,depthWrite:V>=1,side:$e}),{userData:{own:!0}}),U=new Kt(new Gn(6.4,.26,8,40),R(1,1.6)),D=new Kt(new ri(.7,.7,70,8,1,!0),R(.22,1.4));U.position.y=1.6,D.position.y=35,k.add(U,D),k.visible=!1,n.add(k)}function F(R){let{road:U}=R,D=[],V=Math.floor(R.at),it=0;for(;D.length<ws.rings;)it+=U.len[V%U.N],V++,it>=ws.length*(D.length+1)/ws.rings&&D.push({x:U.pts[V%U.N][0],z:U.pts[V%U.N][1],h:U.h[V%U.N],after:it});for(let Y of D)Y.after=it-Y.after;b={c:R,count:3,clock:0,route:D,next:0,left:it,mine:it},H(),L={text:`DUEL: ${R.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let H=()=>{let R=b.route[b.next];k.position.set(R.x,0,R.z),k.rotation.y=R.h,k.visible=!0};function K(R){b=null,k.visible=!1,A=ws.rest,L=R||L}function st(R,U,D){let V=b?.c===R&&b.count<=0,it=Math.sin(R.h),Y=Math.cos(R.h);if(V)return Math.min(m(R,52),nA[R.rival.name]*(1-Ct((b.mine-b.left)/1400,-.05,.07)));let nt=Math.min(R.top,m(R,9));if(b?.c===R)return Math.min(m(R,30),Math.max(nt,Math.min(38,D)));let dt=!1;for(let ot of[...v,{x:U.x,z:U.z,v:D,h:U.h,me:!0}]){if(ot===R||ot.size<.5)continue;let ut=ot.x-R.x,Et=ot.z-R.z,Bt=ut*it+Et*Y;if(Bt<0||Bt>eA||Math.abs(ut*Y-Et*it)>2.3)continue;let Ut=Math.cos(Ae(R.h,ot.h));!ot.me&&Ut<.4||(nt=Math.min(nt,Math.max(0,ot.v*Ut)+Math.max(0,Bt-8)*.9),ot.me&&Bt<12&&D<3&&(dt=!0))}return R.blocked=dt,B(R,U,D)?0:nt}function B(R,U,D){if(D<8||R.v<.1&&R.calm||Math.abs(R.x-U.x)>160||Math.abs(R.z-U.z)>160||Math.abs(Math.cos(Ae(R.h,Math.atan2(U.vx,U.vz))))>.75)return!1;let V=R.x-U.x,it=R.z-U.z;if(Math.abs(V*U.vz-it*U.vx)/D<4.2)return!1;let nt=Math.max(R.v,7),dt=Math.sin(R.h)*nt,ot=Math.cos(R.h)*nt;for(let ut=.1;ut<2.1;ut+=.1)if(Math.hypot(V+(dt-U.vx)*ut,it+(ot-U.vz)*ut)<6.5)return!0;return!1}function G(R,U){t.night&&(f.position.set(U.x,0,U.z),f.rotation.set(0,U.h,0),f.scale.setScalar(Math.max(.001,U.size)),f.updateMatrix(),f.matrix.toArray(x.array,R*16),x.needsUpdate=!0)}return{beam:G,solids:(R,U)=>v.filter(D=>D.size>.9&&Math.abs(D.x-R)<14&&Math.abs(D.z-U)<14).map(D=>({x:D.x,z:D.z,r:1.15,car:D})),bump(R,U,D){R.shove[0]=Ct(R.shove[0]-U*.9,-2,2),R.shove[1]=Ct(R.shove[1]-D*.9,-2,2),R.calm||(R.v*=.7),R.calm=2},get target(){if(!b)return null;let{x:R,z:U}=b.route[b.next];return{x:R,z:U,name:b.next===ws.rings-1?"Finish":`Ring ${b.next+1}`}},get line(){if(!b)return"";if(b.count>0)return`\u{1F3C1} Duel with ${b.c.rival.name}`;let R=Math.round(b.left-b.mine);return`\u{1F3C1} ${pr(b.mine,5)} to go, ${R<0?"behind":"ahead"} by ${pr(Math.abs(R))}`},get busy(){return!!b||A>ws.rest-3},get duel(){return b},cars:_,cruisers:S,get dots(){return e[0].car.visible&&!N?S.map(R=>({x:R.x,z:R.z,paint:R.rival.paint})):[]},get heard(){return v.filter(R=>R.size>.5)},lend(R){N=R;for(let U of S)U.size=0,U.rival.car.visible=!1},stop:()=>{b&&K({text:"",more:"Duel called off",tone:300})},summon(R,U){let D=S[R],V=0,it=1e9;return D.road.pts.forEach((Y,nt)=>{let dt=(Y[0]-U.x)**2+(Y[1]-U.z)**2;dt<it&&(it=dt,V=nt)}),D.at=V,M(D),A=0,D},update(R,U,D){let V=Math.hypot(R.vx,R.vz),it=Math.sin(R.h),Y=Math.cos(R.h),nt=!1;for(let ot of v){let ut=ot.x-R.x,Et=ot.z-R.z;if(Math.abs(ut)>20||Math.abs(Et)>20||ot.size<.9){ot.side=9;continue}let Bt=ut*it+Et*Y,Ut=Math.abs(ut*Y-Et*it);ot.side>0&&ot.side<9&&Bt<=0&&Ut<3.5&&Ut>1.9&&!ot.calm&&V>27&&V-ot.v*Math.cos(Ae(R.h,ot.h))>14&&(nt=!0),ot.side=Bt>0?Math.min(8,Bt):0,Bt<0&&(ot.side=-1)}if(b){let ot=b,ut=Math.ceil(ot.count),Et=ot.route[ot.next],Bt=Math.hypot(R.x-Et.x,R.z-Et.z);if(ot.mine=Bt+Et.after,ot.count>0)ot.count-=U,ot.count<=0?L={text:"GO",secs:.8,tone:990}:Math.ceil(ot.count)<ut&&(L={text:String(Math.ceil(ot.count)),secs:.8,tone:440});else{ot.clock+=U;let Ut=ot.c.rival.name;Bt<ws.reach&&ot.next<ws.rings-1?(ot.next++,H(),L={tone:700+ot.next*60}):Bt<ws.reach?K({text:"YOU WIN!",more:`You beat ${Ut} by ${pr(Math.max(1,ot.left))}`,secs:2.2,tone:1040,won:!0}):ot.left<=0?K({text:`${Ut.toUpperCase()} WINS`,more:`You were ${pr(ot.mine)} away. Catch them again for another go.`,secs:2.2,tone:330}):(Bt>700||ot.clock>90)&&K({text:"",more:`${Ut} drove off`,tone:300})}}else if(D){A=Math.max(0,A-U);for(let ot of S){let ut=Math.hypot(ot.x-R.x,ot.z-R.z);if(ot.near=!A&&ot.size>.9&&ut<ws.near&&V>9&&Math.abs(Ae(ot.h,R.h))<1?ot.near+U:0,ot.near>ws.wait){ot.near=0,F(ot);break}}}let dt=L;return L=null,dt||(nt?{near:!0}:null)},frame(R,U,D,V,it){let Y=Math.hypot(R.vx,R.vz);for(let nt of v){let dt=D(nt)&&!(V&&nt.slot>3),ot=Math.hypot(nt.x-R.x,nt.z-R.z);dt&&nt.size<.05&&ot<60&&U||(nt.size=Ct(nt.size+(dt?1:-1)*U*3,0,1));let ut=st(nt,R,Y),Et=b?.c===nt&&b.count<=0;nt.calm=Math.max(0,(nt.calm||0)-U);let Bt=nt.calm&&!Et?Math.min(ut,3):ut;nt.push=Ct((Bt-nt.v)*3,-24,Et?19:6),nt.v=Math.max(0,nt.v+nt.push*U),E(nt,nt.v*U),Et&&(b.left-=nt.v*U);for(let Xt of[0,1])nt.shove[Xt]*=Math.exp(-U*.9),nt.knock[Xt]+=(nt.shove[Xt]-nt.knock[Xt])*Math.min(1,U*16);let Ut=nt.h;if(M(nt),nt.turn=U?Ae(Ut,nt.h)/U:0,nt.blocked&&ot<14?(nt.stuck+=U,nt.stuck>1.6&&(nt.stuck=-5,it())):nt.stuck>0?nt.stuck=0:nt.stuck=Math.min(0,nt.stuck+U),!nt.rival){f.position.set(nt.x,0,nt.z),f.rotation.set(0,nt.h,0),f.scale.setScalar(Math.max(.001,nt.size)),f.updateMatrix(),u[nt.kind].setMatrixAt(nt.slot,f.matrix);continue}N||(G(S.indexOf(nt),nt),t0(nt.rival,nt,U,Et&&nt.push>5))}for(let nt of u)nt.instanceMatrix.needsUpdate=!0;k.children[0].rotation.y+=U*.8}}}var Fc={pins:{h:2.4,r:.42,flat:.42,spring:.3,make:()=>ee([[Jt(.3,.22,.5,10),16251131,0,-.95],[Jt(.42,.3,.5,10),16251131,0,-.45],[Jt(.2,.42,.8,10),16251131,0,.2],[Jt(.22,.2,.22,10),14689836,0,.64],[new Cn(.27,10,7),16251131,0,.95]])},crates:{h:1.3,r:.72,flat:.65,spring:.25,make:()=>ee([[Nt(1.24,1.24,1.24),13208906],[Nt(1.3,.16,1.3),10118448,0,.57],[Nt(1.3,.16,1.3),10118448,0,-.57],[Nt(1.3,.16,1.3),14725232]])},barrels:{h:1.3,r:.55,flat:.5,spring:.4,make:()=>ee([[Jt(.5,.5,1.3,12),3112182],[Jt(.53,.53,.1,12),16054011,0,.3],[Jt(.53,.53,.1,12),16054011,0,-.3]])},cones:{h:1.1,r:.4,flat:.3,spring:.35,make:()=>ee([[Xe(.36,1.1,10),16738842],[Jt(.17,.24,.2,10),16777215,0,.1],[Nt(.85,.08,.85),16738842,0,-.51]])}},e0=(n,t,e,i)=>n.flatMap((s,r)=>Array.from({length:s},(o,a)=>[(a-(s-1)/2)*t,r*i,r*e])),sA={pins:e0([1,2,3,4],1.7,0,1.5),crates:e0([4,3,2],1.36,1.3,0),barrels:e0([3,2,1],1.12,1.3,0),cones:Array.from({length:8},(n,t)=>[t%2?1.2:-1.2,t*3.4,0])},rA=["pins","crates","barrels","pins","cones","crates"],oA=26,aA=130;function E_(n,t){let e=t.random,i=[],s={pins:[],crates:[],barrels:[],cones:[]};t.spokes.forEach(p=>rA.forEach(u=>{for(let d=0;d<400;d++){let y=p+(e()-.5)*2,g=60+e()*300,x=Math.sin(y)*g,_=Math.cos(y)*g,S=t.near(x,_);if(S.d<24||S.d>46||!t.clear(x,_)||i.some(A=>Math.hypot(A.x-x,A.z-_)<48))continue;let v=Math.atan2(x-S.x,_-S.z),E=Math.sin(v),M=Math.cos(v),m=u==="cones"?24:5,b=t.free(x,_,6);for(let A=-S.d+9;b&&A<=m;A+=5)b=t.free(x+E*A,_+M*A,3.4);if(!b)continue;let L={kind:u,x,z:_,h:v,items:[],awake:!1,down:0,clock:0};i.push(L);for(let[A,N,k]of sA[u]){let H={home:{x:x+M*A+E*N,y:k+Fc[u].h/2,z:_-E*A+M*N,face:v},n:s[u].length};s[u].push(H),L.items.push(H),r(H)}return}}));function r(p){Object.assign(p,{...p.home,vx:0,vy:0,vz:0,roll:0,spin:0,hit:!1,moving:!1,tip:!1})}let o=new Ke;o.rotation.order="YXZ";let a=Object.fromEntries(Object.entries(Fc).map(([p,u])=>{let d=new xi(u.make(),Pn,Math.max(1,s[p].length));return d.castShadow=!0,d.frustumCulled=!1,n.add(d),s[p].forEach(y=>l(d,y)),[p,d]}));function l(p,u){o.position.set(u.x,u.y,u.z),o.rotation.set(u.roll,u.face,0),o.updateMatrix(),p.setMatrixAt(u.n,o.matrix),p.instanceMatrix.needsUpdate=!0}let c=0;function h(p,u,d,y,g){u.hit||(u.hit=!0,p.down++,c++),Object.assign(u,{vx:d,vz:y,vy:Math.max(u.vy,g),moving:!0,tip:!1});let x=Math.hypot(d,y);x>.5&&(u.face=Math.atan2(d,y),u.spin=Math.min(14,1.5+x/Fc[p.kind].h*.8)),p.awake=!0}function f(p,u,d){let y=Fc[p.kind],g=()=>y.h/2+(y.flat-y.h/2)*Math.abs(Math.sin(u.roll));if(u.tip){let S=Math.PI/2,v=p.kind==="crates"?Math.round(u.roll/S)*S:(Math.floor(u.roll/Math.PI)+.5)*Math.PI;u.roll+=(v-u.roll)*Math.min(1,d*9),Math.abs(v-u.roll)<.02&&(u.roll=v,u.moving=!1),u.y=g();return}if(u.vy-=oA*d,u.x+=u.vx*d,u.y+=u.vy*d,u.z+=u.vz*d,u.roll+=u.spin*d,u.y<1.6){let S=Math.exp(-d*1.3);u.vx*=S,u.vz*=S,u.spin*=S}let x=g();if(u.y>x)return;u.y=x,u.vy=u.vy<-2?-u.vy*y.spring:0;let _=Math.exp(-d*2.2);u.vx*=_,u.vz*=_,u.spin=Math.min(u.spin,1+Math.hypot(u.vx,u.vz)/y.flat*.5),Math.hypot(u.vx,u.vz)<1&&u.vy<=0&&(u.vx=u.vz=u.spin=0,u.tip=!0)}return{sites:i,count(){let p=c;return c=0,p},update(p,u){let d=null,y=Math.sin(p.h),g=Math.cos(p.h),x=Math.hypot(p.vx,p.vz);for(let _ of i){let S=Math.hypot(p.x-_.x,p.z-_.z);if(S>aA){if(_.down&&!_.awake){for(let E of _.items)r(E),l(a[_.kind],E);_.down=0}}else if(S<60&&x>1.5&&p.y<1.6){let{r:E}=Fc[_.kind],M=!_.down;for(let m of _.items){if(m.y-p.y>2.1||m.moving&&m.hit&&m.vy>0)continue;let b=m.x-p.x,L=m.z-p.z,A=Ct(b*y+L*g,-1.2,1.2),N=b-y*A,k=L-g*A,F=Math.hypot(N,k);if(F>E+.95)continue;let H=.8+Math.random()*.35,K=(1+x*.07)/Math.max(.3,F);h(_,m,p.vx*H+N*K,p.vz*H+k*K,Math.min(7,1+x*.09)*(.6+Math.random()*.5)),p.vx*=.994,p.vz*=.994}if(M&&_.down){if(_.clock=0,_.kind==="crates"||_.kind==="barrels"){for(let m of _.items)if(!m.hit){let b=.25+Math.random()*.45;h(_,m,p.vx*b+Math.random()*4-2,p.vz*b+Math.random()*4-2,Math.random()*3)}}_.kind!=="pins"&&(d={text:"SMASH!",secs:.8,tone:150,nitro:.3})}}if(!_.awake)continue;_.awake=!1;for(let E of _.items)if(E.moving&&(f(_,E,u),_.awake=_.awake||E.moving,E.moved=!0,_.kind==="pins"&&Math.hypot(E.vx,E.vz)>1.2&&E.y<2.4)){for(let M of _.items)if(!M.hit&&Math.hypot(M.x-E.x,M.z-E.z)<1.05){let m=Math.hypot(M.x-E.x,M.z-E.z)||1;h(_,M,E.vx*.55+(M.x-E.x)/m*1.6,E.vz*.55+(M.z-E.z)/m*1.6,1)}}let v=_.clock;_.clock+=u,_.kind==="pins"&&v<1.5&&_.clock>=1.5&&(d=_.down===10?{text:"STRIKE!",more:"All 10 pins down",secs:2,tone:1040,nitro:1,strike:!0}:{text:`${_.down} PIN${_.down===1?"":"S"}`,more:"Drive away and they stand up again",secs:1.6,tone:620,nitro:_.down*.06}),_.kind==="pins"&&_.clock<1.5&&(_.awake=!0)}return d},frame(p){for(let u of i)for(let d of u.items)d.moved&&(l(a[u.kind],d),d.moved=!1);for(let u in a)a[u].visible=i.some(d=>d.kind===u&&Math.hypot(d.x-p.x,d.z-p.z)<260)}}}var n0=150,T_=20,lA=.36;function cA(n,t,e){let i=Math.floor(e/n0),s=e-i*n0,r=o=>je(ln(`${n} weather ${o} ${t}`))()<lA;return r(i)?Math.min(1,r(i-1)?1:s/T_,r(i+1)?1:(n0-s)/T_):0}function A_(n,t,e,i){let s=new Cn(545,24,24),r=new Zt(new Float32Array(s.attributes.position.count*3),3);s.setAttribute("color",r);let o=Object.assign(new ve({vertexColors:!0,side:In,fog:!1,depthWrite:!1,transparent:!0,opacity:0}),{userData:{own:!0}}),a=new Kt(s,o);a.visible=!1,a.renderOrder=-1,n.traverse(g=>{g.renderOrder=-2}),n.add(a);let l=i?.16:1,c=g=>new At(g).multiplyScalar(l),h="",f=0,p="",u=null,d=new At;function y(g){h=g;let[x,_,S]=Zr[g].sky.map(c),v=new At,E=s.attributes.position;d=c(Zr[g].fog);for(let M=0;M<E.count;M++){let m=E.getY(M);m<80?v.lerpColors(S,_,Ct(m/80,0,1)):v.lerpColors(_,x,Ct((m-80)/200,0,1)),r.setXYZ(M,v.r,v.g,v.b)}r.needsUpdate=!0}return{on:!0,get kind(){return f>.3?h:""},get level(){return f},get dust(){return Zr[h].dust},force(g){u=g},word(){let g=p;return p="",g},frame(g,x){let _=u===null?km[e[g]]||"rain":u.kind,S=this.on?u===null?cA(t,g,Date.now()/1e3):u.level:0,v=h&&_!==h?0:S;f<.02&&S>.02&&_!==h&&y(_);let E=f;f+=Ct((_===h?S:v)-f,-x*.4,x*.4),E<=.1&&f>.1&&S>.1&&(p=`${Zr[h].emoji} ${{rain:"Rain",snow:"A snowstorm",sand:"A sandstorm",ash:"Falling ash",meteors:"A meteor shower"}[h]} over ${Re[e[g]].label}`),a.visible=f>.01,o.opacity=f*.86},haze(g){return f>0&&h?g.lerp(d,f*.85):g},thick:g=>h?g+(Zr[h].haze*.8-g)*f:g,get light(){return h?1-(1-Zr[h].dim)*f*.85:1}}}var Es=520,ai=300,Xs=7,kc=160,R_=.0023,Ts=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),Po={roam:{names:["woods","desert","highlands"],sky:()=>Re.desert,seed:"free-roam",save:"",rings:[ai],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...Re.coast,peak:Re.volcano.peak}),seed:"isles",save:"-isles",rings:[ai,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:Re.coast.sea.color},"roam-frontier":{names:["moon","city","jungle"],sky:()=>({...Re.moon,sky:[1053756,5523354,15900832],light:15129855,fill:[12170495,5063784],fog:9269150,dim:.8,hills:[7167132,5524102,4143724]}),haze:.55,towers:!0,seed:"frontier",save:"-frontier",rings:[ai,200,100],ramps:[[222,32,0],[140,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:2,turn:.5,far:250,r:34,place:"jungle",word:"wet",grip:2.6,color:3523248}}},Kf=16761375,Xa=Math.PI*2/3,i0={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[37,30,26]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[41,33,28]}],zones:[0,1,2].map(n=>[n*Xa+.38,n*Xa+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[47,38,33]}],zones:[0,1,2].map(n=>[n*Xa+.38,n*Xa+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]},"roam-frontier":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Frontier Lap",from:n(i,s[2],s[2]+.08,1)[0],route:n(i,s[2]+.1,s[2]+r,15),medals:[56,45,39]},{name:"Spider's Web",from:t(1,40,42,1)[0],route:[...t(1,50,90,1),...n(100,s[1]+.2,s[2]-.15,3),...t(2,110,190,2),...n(200,s[2]+.1,s[0]+r-.1,4),...t(0,210,i-10,2),...n(i,s[0]+r+.08,s[1]+r,4)],medals:[66,53,45]},{name:"Moonwalk",from:n(250,s[0]-.95,s[0]-.9,1)[0],open:!0,route:e(s[0]-.9,250,8),medals:[48,40,35]}],zones:[0,1,2].map(n=>[n*Xa+.38,n*Xa+.92]),zoneNames:["Stardust Slide","Neon Slide","Canopy Slide"],trapNames:["Orbit Trap","Downtown Trap","Ruins Trap"],jumpMedals:[60,95,130]}},C_=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),qa=(n,t)=>Math.floor(C_(n,t)/(Math.PI*2/3))%3;function hA(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of Ts){let a=Ct(t*Math.sin(o)+e*Math.cos(o),0,ai),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var uA=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=Ts[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),ei={len:16,width:10,high:3,soft:2.5};function fA(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>ei.len+ei.soft||a>ei.width/2+ei.soft)continue;let l=o<=ei.len?o/ei.len:1-(o-ei.len)/ei.soft;return ei.high*l*Ct((ei.width/2+ei.soft-a)/ei.soft,0,1)}return 0}function I_(n,t,e="roam",i=()=>{},s=[],r=!1){qm(n,t);let o=Po[e]||Po.roam,a=o.names,l=uA(o),c=o.save,h=($,xt)=>hA(o.rings,$,xt),f=($,xt)=>fA(l,$,xt),p=Ts[o.lake.region]+o.lake.turn,u={x:Math.sin(p)*o.lake.far,z:Math.cos(p)*o.lake.far,r:o.lake.r},d=new Fe,y=new Fe;d.add(y),n.add(d);let g=je(ln(o.seed)),x=r?zm(o.sky()):o.sky(),_=($,xt)=>($.set(Re[a[xt]].fog),o.haze&&$.lerp(S,o.haze),r?l_($):$),S=new At(x.fog),v=Xm(x,je(5));n.add(v),n.fog=new fo(x.fog,R_);let E=A_(v,o.save.slice(1)||"lands",a,r),M=$=>Object.assign($,{userData:{own:!0}}),m=($,xt,lt=!1)=>{let vt=new Kt($,xt);return vt.receiveShadow=lt,d.add(vt),vt},b=($,xt,lt,vt)=>{let I=new _e;return I.setAttribute("position",new Zt($,3)),I.setAttribute("color",new Zt(xt,3)),lt&&I.setAttribute("uv",new Zt(lt,2)),I.computeVertexNormals(),m(I,M(new yi({vertexColors:!0,side:$e,map:vt||null})),!0)};{let $=[],xt=[],lt=a.map(at=>new At(Re[at].ground)),vt=new At,I=180,T=[0,40,90,150,220,290,360,440,530,o.sea?560:720],Z=at=>{let St=(at/(Math.PI*2/3)%3+3)%3,Tt=Math.floor(St),ht=St-Tt;return vt.copy(lt[Tt]),ht<.06?vt.lerp(lt[(Tt+2)%3],.5-ht/.12):ht>.94&&vt.lerp(lt[(Tt+1)%3],.5-(1-ht)/.12),[vt.r,vt.g,vt.b]},rt=(at,St)=>[Math.sin(at)*St,-.02,Math.cos(at)*St];for(let at=0;at<I;at++){let St=at/I*Math.PI*2,Tt=(at+1)/I*Math.PI*2;for(let ht=0;ht<T.length-1;ht++)for(let[yt,Pt]of[[St,T[ht]],[Tt,T[ht+1]],[Tt,T[ht]],[St,T[ht]],[St,T[ht+1]],[Tt,T[ht+1]]])$.push(...rt(yt,Pt)),xt.push(...Z(yt))}if(b($,xt),o.sea){let at=m(new Br(3e3,40),M(new yo({color:o.sea,specular:16771520,shininess:38})));at.rotation.x=-Math.PI/2,at.position.y=-1.2}}let L=($,xt,lt,vt,I)=>{let T=[],Z=[],rt=[],at=new At(vt),St=$.length,Tt=0,ht=St>3&&Math.hypot($[0][0]-$[St-1][0],$[0][1]-$[St-1][1])<.01,yt=$.map(([Pt,Vt],q)=>{let[_t,It]=$[q?q-1:ht?St-2:0],[O,z]=$[q<St-1?q+1:ht?1:q],W=Math.hypot(O-_t,z-It),et=(z-It)/W*xt,j=-(O-_t)/W*xt;return[Pt+et,Vt+j,Pt-et,Vt-j]});for(let Pt=0;Pt<St-1;Pt++){let[Vt,q]=$[Pt],[_t,It]=$[Pt+1],O=Math.hypot(_t-Vt,It-q),[z,W,et,j]=yt[Pt],[Mt,bt,Rt,Ft]=yt[Pt+1];for(let[ge,Qe,kn,bi]of[[z,W,0,Tt],[et,j,1,Tt],[Rt,Ft,1,Tt+O],[z,W,0,Tt],[Rt,Ft,1,Tt+O],[Mt,bt,0,Tt+O]])T.push(ge,lt,Qe),Z.push(at.r,at.g,at.b),rt.push(kn,bi/16);Tt+=O}b(T,Z,rt,I)},A=o.rings.map($=>Array.from({length:145},(xt,lt)=>[Math.sin(lt/144*Math.PI*2)*$,Math.cos(lt/144*Math.PI*2)*$])),N=[...A,...Ts.map($=>[[0,0],[Math.sin($)*ai,Math.cos($)*ai]])];N.forEach(($,xt)=>{if(L($,Xs,.02+xt*.002,5858432,ur),xt>=A.length)for(let lt=14;lt<ai-14;lt+=9){let[vt,I]=$[1],T=lt/ai,Z=(lt+4)/ai;L([[vt*T,I*T],[vt*Z,I*Z]],.16,.05,16774872)}});for(let $ of A)L($,.16,.05,16774872);let k=m(new Br(u.r,48),M(new ki({color:o.lake.color||Re[o.lake.place].patch,roughness:.15,metalness:.4})),!0);k.rotation.x=-Math.PI/2,k.position.set(u.x,.04,u.z);let F=new Map,H=new Map,K=new Ke,st=($,xt,lt)=>Math.floor($/lt)+","+Math.floor(xt/lt),B=($,xt,lt)=>{let vt=(lt===y?"x":"w")+st($,xt,kc);if(!F.has(vt)){let I=new Fe;I.userData={x:(Math.floor($/kc)+.5)*kc,z:(Math.floor(xt/kc)+.5)*kc},lt.add(I),F.set(vt,I)}return F.get(vt)},G=($,xt,{parent:lt=d,shadow:vt=!1,material:I=Pn}={})=>{let T=new Map;for(let Z of xt){let rt=B(Z.x,Z.z,lt);T.has(rt)||T.set(rt,[]),T.get(rt).push(Z)}for(let[Z,rt]of T){let at=new xi($,I,rt.length);rt.forEach((St,Tt)=>{K.position.set(St.x,0,St.z),K.rotation.set(0,St.rot||0,0),K.scale.setScalar(St.sc||1),K.updateMatrix(),at.setMatrixAt(Tt,K.matrix)}),at.castShadow=vt,at.computeBoundingSphere(),Z.add(at)}},R=a.map(()=>[[],[],[],[]]),U=a.map($=>Re[$].thick),D=($,xt)=>l.some(lt=>Math.hypot($-lt.x-Math.sin(lt.dir)*24,xt-lt.z-Math.cos(lt.dir)*24)<52),V=[],it=[[],[],[]];if(o.towers){let $=je(ln(o.seed+" towers"));for(let xt of[68,132,168,232,268,334,372,412])a.forEach((lt,vt)=>{if(lt!=="city")return;let I=Math.floor(xt*Math.PI*2/3/34);for(let T=0;T<I;T++){let Z=vt*Math.PI*2/3+(T+.5)/I*Math.PI*2/3,rt=Math.sin(Z)*xt,at=Math.cos(Z)*xt,St=Math.floor($()*3),Tt=Math.floor($()*3);if($()<.3||h(rt,at).d<Xs+13||D(rt,at))continue;V.push({x:rt,z:at}),it[St].push({x:rt,z:at,rot:Z,tone:Tt});let ht=st(rt,at,20);H.has(ht)||H.set(ht,[]),H.get(ht).push({x:rt,z:at,r:9})}});$f().forEach(({geo:xt,material:lt,frames:vt},I)=>{G(xt,it[I],{shadow:!0,material:lt}),vt.forEach((T,Z)=>G(T,it[I].filter(rt=>rt.tone===Z),{material:Ss}))})}for(let $=-Es;$<Es;$+=21)for(let xt=-Es;xt<Es;xt+=21){let lt=$+g()*17,vt=xt+g()*17,I=Math.hypot(lt,vt),T=g(),Z=.7+g()*.7,rt=g()*7;if(I>Es-8||I<36||h(lt,vt).d<Xs+7||Math.hypot(lt-u.x,vt-u.z)<u.r+5||D(lt,vt)||T<.3||V.some(ht=>Math.hypot(ht.x-lt,ht.z-vt)<14))continue;let at=qa(lt,vt),St=T<.55?3:T<.72?0:T<.88?1:2;if(R[at][St].push({x:lt,z:vt,sc:Z,rot:rt}),St===3)continue;let Tt=st(lt,vt,20);H.has(Tt)||H.set(Tt,[]),H.get(Tt).push({x:lt,z:vt,r:U[at][St]*Z})}a.forEach(($,xt)=>{let[lt,vt,I,T,Z]=Vf[$](),rt=R[xt][3].filter(St=>Math.hypot(St.x,St.z)<ai),at=R[xt][3].filter(St=>Math.hypot(St.x,St.z)>=ai);for(let St of rt){let Tt=st(St.x,St.z,20);H.has(Tt)||H.set(Tt,[]),H.get(Tt).push({x:St.x,z:St.z,r:U[xt][0]*St.sc})}G(lt,[...R[xt][0],...rt],{shadow:!0}),G(lt,at,{parent:y}),G(vt,R[xt][1],{shadow:!0}),G(I,R[xt][2]),T&&G(T,R[xt][1],{material:Ss}),Z&&G(Z,R[xt][2],{material:Ss})});let Y=Array.from({length:360},($,xt)=>({x:Math.sin(xt/360*Math.PI*2)*(Es+2),z:Math.cos(xt/360*Math.PI*2)*(Es+2),rot:xt/360*Math.PI*2}));G(ee([[Nt(.4,1.4,.4),14689836,0,.7],[Nt(9,.2,.1),16250094,0,1]]),Y);for(let $ of l){let xt=ei.width+ei.soft*2,lt=ei.len+ei.soft,vt=new Hn(xt,lt,Math.round(xt/1.25),Math.round(lt/1.25)).toNonIndexed(),I=vt.attributes.position,T=[];for(let Z=0;Z<I.count;Z++){let rt=I.getX(Z),at=I.getY(Z)+lt/2,St=$.x+Math.sin($.dir)*at+Math.cos($.dir)*rt,Tt=$.z+Math.cos($.dir)*at-Math.sin($.dir)*rt;I.setXYZ(Z,St,f(St,Tt)+.06,Tt);let ht=new At(Math.abs(rt)>ei.width/2||at>ei.len?16742938:4033535);T.push(ht.r,ht.g,ht.b)}vt.setAttribute("color",new Zt(T,3)),vt.computeVertexNormals(),m(vt,M(new yi({vertexColors:!0,side:$e})),!0)}let nt=Ts.map(($,xt)=>{let lt=new Fe,vt=185;for(let T of[-Xs-1.2,Xs+1.2]){let Z=new Kt(new Rn(.6,8,.6),Co);Z.position.set(T,4,0),lt.add(Z)}let I=Va("SPEED TRAP",Xs*2+3,2.2,"#11141d","#ffd21f");return I.position.y=8,lt.add(Bf(I)),lt.position.set(Math.sin($)*vt,0,Math.cos($)*vt),lt.rotation.y=$+Math.PI,d.add(lt),{k:xt,a:$,far:vt}}),dt=new Set((mt.get("wheels"+c)||[]).filter($=>Number.isInteger($))),ot=[];for(let[$,xt]of Ts.entries()){ot.push([Math.sin(xt)*80,Math.cos(xt)*80,1.3],[Math.sin(xt)*265,Math.cos(xt)*265,1.3]);let lt=xt+Math.PI/3;ot.push([Math.sin(lt)*ai,Math.cos(lt)*ai,1.3]);let vt=l[$*o.ramps.length];ot.push([vt.x+Math.sin(vt.dir)*30,vt.z+Math.cos(vt.dir)*30,3.6])}for(ot.push([u.x,u.z,1.3]);ot.length<24;){let $=g()*Math.PI*2,xt=90+g()*(Es-140),lt=Math.sin($)*xt,vt=Math.cos($)*xt;h(lt,vt).d>25&&!D(lt,vt)&&!(H.get(st(lt,vt,20))||[]).some(I=>Math.hypot(I.x-lt,I.z-vt)<I.r+4)&&ot.push([lt,vt,1.3])}a.forEach(($,xt)=>{let lt=Wf[$]();for(let vt=0;vt<200;vt++){let I=Ts[xt]+(g()-.5)*1.7,T=70+g()*190,Z=Math.sin(I)*T,rt=Math.cos(I)*T,at=h(Z,rt),St=at.d>24&&!D(Z,rt)&&Math.hypot(Z-u.x,rt-u.z)>u.r+14&&!ot.some(([yt,Pt])=>Math.hypot(yt-Z,Pt-rt)<18);for(let yt=-1;yt<=1&&St;yt++)for(let Pt=-1;Pt<=1;Pt++)(H.get(st(Z+yt*20,rt+Pt*20,20))||[]).some(Vt=>Math.hypot(Vt.x-Z,Vt.z-rt)<9+Vt.r)&&(St=!1);if(!St&&vt<199)continue;let Tt=[{x:Z,z:rt,rot:Math.atan2(at.x-Z,at.z-rt)}];G(lt.solid,Tt,{shadow:!0}),lt.glow&&G(lt.glow,Tt,{material:Ss});let ht=st(Z,rt,20);H.has(ht)||H.set(ht,[]),H.get(ht).push({x:Z,z:rt,r:5});break}});let ut=new ri(.35,.35,30,8,1,!0),Et=ee([[new Gn(.8,.22,8,20),Kf],[new Cn(.22,8,6),Kf],...[0,1,2,3,4].map($=>{let xt=$/5*Math.PI*2,lt=Nt(.14,.75,.14);return lt.rotateZ(xt),[lt,Kf,-Math.sin(xt)*.38,Math.cos(xt)*.38]})]),Bt=M(new ve({color:new At(1.8,1.8,1.8),vertexColors:!0})),Ut=M(new ve({color:Kf,transparent:!0,opacity:.22,depthWrite:!1,blending:Vn,side:$e})),Xt=ot.map(([$,xt,lt],vt)=>{let I=new Fe,T=new Kt(Et.clone(),Bt),Z=new Kt(ut,Ut);return T.position.y=lt,Z.position.y=lt+17,I.add(T,Z),I.position.set($,0,xt),I.visible=!dt.has(vt),d.add(I),{n:vt,x:$,y:lt,z:xt,group:I,spinner:T}});Et.dispose();let me=($,xt,lt)=>{if(Math.hypot($,xt)>Es-12||D($,xt))return!1;for(let vt=-1;vt<=1;vt++)for(let I=-1;I<=1;I++)if((H.get(st($+vt*20,xt+I*20,20))||[]).some(T=>Math.hypot(T.x-$,T.z-xt)<T.r+lt))return!1;return!0},gt=M_(d,{...i0[Po[e]?e:"roam"],id:Po[e]?e:"roam",ring:ai,half:Xs,spokes:Ts,free:me,pave:L,steel:Co,save:c,random:je(ln(o.seed+" events")),traps:nt,ramp:l[0],driftMedals:[120,260,400],jumpMedals:i0[Po[e]?e:"roam"].jumpMedals||[35,50,65]}),Dt=E_(d,{spokes:Ts,near:h,free:me,random:je(ln(o.seed+" smash")),clear:($,xt)=>Math.hypot($,xt)<Es-40&&Math.hypot($-u.x,xt-u.z)>u.r+12&&!ot.some(([lt,vt])=>Math.hypot(lt-$,vt-xt)<16)&&!gt.events.some(lt=>Math.hypot(lt.x-$,lt.z-xt)<22||lt.px!==void 0&&Math.hypot(lt.px-$,lt.pz-xt)<22)}),Lt=w_(d,{rings:o.rings,ring:ai,spokes:Ts,random:je(ln(o.seed+" traffic")),night:r},s),qt=i0[Po[e]?e:"roam"].zones,Ot=($,xt)=>Math.abs(Math.hypot($,xt)-ai)<20&&qt.some(([lt,vt])=>{let I=C_($,xt);return I>lt-.06&&I<vt+.06}),ie=c_(d,{rings:o.rings,ring:ai,spokes:Ts,half:Xs,night:r,clear:($,xt)=>!D($,xt)&&!Ot($,xt)&&Math.hypot($-u.x,xt-u.z)>u.r+4&&!nt.some(lt=>Math.hypot(Math.sin(lt.a)*lt.far-$,Math.cos(lt.a)*lt.far-xt)<18)}),Gt={pos:new X,t:new X(0,0,1),r:new X(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},ne={...x},be=new At,Me=0,Q=null,ze=null,ye=0,Ge=null;return{id:Po[e]?e:"roam",roam:!0,S:[Gt],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:ne,biomeName:a[0],placeAt:$=>a[qa($.x,$.z)],world:d,sky:v,extra:y,wheels:Xt,found:dt,roads:N,lake:u,edge:Es,heightAt:f,events:gt,traffic:Lt,smash:Dt,lamps:ie,night:r,weather:E,fallen:()=>Dt.count()+ie.count(),count:()=>`${dt.size}/${Xt.length} wheels, ${gt.won()}/${gt.events.length} events`,surface($){Me=qa($.x,$.z);let xt=Math.hypot($.x-u.x,$.z-u.z)<u.r,lt=Re[a[Me]];Gt.patch=xt||h($.x,$.z).d>Xs+.5&&Math.hypot($.x,$.z)>18,ne.grip=xt?o.lake.grip:lt.patchName==="ice"?4.2:lt.grip,ne.patchName=xt?o.lake.word:lt.patchName==="ice"?"snow":lt.patchName,ne.dust=lt.dust,ne.gravity=lt.gravity},near($,xt){let lt=[],vt=Math.floor($/20),I=Math.floor(xt/20);for(let T=-1;T<=1;T++)for(let Z=-1;Z<=1;Z++){let rt=H.get(`${vt+T},${I+Z}`);rt&&lt.push(...rt)}return lt.push(...Lt.solids($,xt)),lt},nearestRoad:($,xt)=>h($,xt),update($,xt,lt){let vt=lt?null:gt.update($,xt,Lt.busy),I=Lt.update($,xt,!lt&&!gt.line);vt=vt||I,ie.update($,xt);let T=Dt.update($,xt);T&&!vt&&(vt=gt.line?{nitro:T.nitro,strike:T.strike}:T);for(let rt of Xt)!dt.has(rt.n)&&Math.hypot(rt.x-$.x,rt.z-$.z)<3.2&&Math.abs($.y+1-rt.y)<3&&(dt.add(rt.n),mt.set("wheels"+c,[...dt]),rt.group.visible=!1,vt={text:dt.size===Xt.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${dt.size}/${Xt.length}`,secs:2,tone:880});let Z=Math.round(Math.hypot($.vx,$.vz)*3.6);for(let rt of nt){let at=$.x*Math.sin(rt.a)+$.z*Math.cos(rt.a),St=Math.abs($.x*Math.cos(rt.a)-$.z*Math.sin(rt.a));if(Q&&St<Xs+1&&(Q[rt.k]-rt.far)*(at-rt.far)<0&&Z>40){let Tt=mt.get("trap"+c+rt.k)||0;Z>Tt&&mt.set("trap"+c+rt.k,Z),vt=gt.record("trap"+rt.k,Z)}}if(Q=nt.map(rt=>$.x*Math.sin(rt.a)+$.z*Math.cos(rt.a)),$.air&&!ze&&(ze={x:$.x,z:$.z,t:0}),ze&&$.air&&(ze.t+=xt),ze&&!$.air){let rt=Math.round(Math.hypot($.x-ze.x,$.z-ze.z));if(ze.t>.45&&rt>=5){let at=mt.get("jump"+c)||0;rt>at&&mt.set("jump"+c,rt),vt=gt.record("jump",rt)}ze=null}return vt},moved(){Q=null,ze=null,gt.stop(),Lt.stop()},frame($,xt,lt,vt,I){Lt.frame($,xt,()=>!lt&&!gt.target,vt,I),Dt.frame($),ie.frame($),ye+=xt,E.frame(qa($.x,$.z),xt);let T=Gf[E.kind]||Re[a[qa($.x,$.z)]].air;T!==Ge&&(Ge=T,i(T));for(let Z of Xt)Z.spinner.rotation.y=ye*2+Z.n;for(let Z of F.values())Z.visible=Math.hypot(Z.userData.x-$.x,Z.userData.z-$.z)<430;n.fog.color.lerp(E.haze(_(be,qa($.x,$.z))),Math.min(1,xt*1.5)),n.fog.density=E.thick(R_)}}}var dA="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",P_=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>dA[n%32]).join(""),s0=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,r0=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],Bc="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?[sn]?|practice-[a-z0-9]{1,8}|made-[0-8][sz]?[b-df-hj-np]{6,20}",o0=["roam","roam-isles","roam-frontier"],Lo=o0.map(n=>n.slice(4)),OP=new RegExp(`^(?:${o0.join("|")})$`),FP=new RegExp(`^(?:${o0.join("|")}|${Bc})$`);var Do=40,pA=.045;function L_(n,t,e){let i=new Map,s=new X;function r(l){let c=document.createElement("div"),h=document.createElement("i"),f=document.createElement("span");c.className="tag",c.append(h,f),e.append(c);let p=new Float32Array(Do*12),u=new Float32Array(Do*16),d=[];for(let _=0;_<Do-1;_++)for(let S of[0,2]){let v=_*4+S;d.push(v,v+1,v+5,v,v+5,v+4)}let y=new _e;y.setIndex(d),y.setAttribute("position",new sn(p,3)),y.setAttribute("color",new sn(u,4));let g=new Kt(y,new ve({vertexColors:!0,transparent:!0,depthWrite:!1,side:$e,fog:!1}));g.frustumCulled=!1,n.add(g);let x={tag:c,dot:h,text:f,ribbon:g,geo:y,pos:p,col:u,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let f=l.trail.at(-1);f&&Math.hypot(f.x-c.x,f.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=pA,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>Do-1&&l.trail.shift());let p=[...l.trail,c],u=new At(c.colour);for(let d=0;d<Do;d++){let y=p[Math.max(0,d-(Do-p.length))],g=Ct((d-(Do-p.length))/p.length,0,1),x=2.2,_=y.x-Math.sin(y.h)*x,S=y.z-Math.cos(y.h)*x,v=.3+g*.55,E=Math.cos(y.h)*v,M=-Math.sin(y.h)*v;l.pos.set([_-E,y.y+.75,S-M,_+E,y.y+.75,S+M,_,y.y+.45,S,_,y.y+1.15,S],d*12);for(let m=0;m<4;m++)l.col.set([u.r,u.g,u.b,g*.8],(d*4+m)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let u of i.keys())l.some(d=>d.id===u)||o(u);if(!l.length)return;t.updateMatrixWorld();let f=Math.tan(t.fov*Math.PI/360),p=[];for(let u of l){let d=i.get(u.id)||r(u.id);a(d,u,h),s.set(u.x,u.y+2.7,u.z).applyMatrix4(t.matrixWorldInverse);let y=s.z>-1,g=Math.max(1,Math.abs(s.z)),x=s.x/(g*f*t.aspect),_=y?-1:s.y/(g*f),S=y?"\u25BC ":x<-.92?"\u25C0 ":x>.92?"\u25B6 ":"";x=Ct(x,-.86,.86),_=Ct(_,innerHeight>innerWidth?-.42:-.62,.7);let v=Math.hypot(u.x-c.x,u.z-c.z),E=`${S}${u.name} ${pr(v,v<100?1:10)}`;E!==d.said&&(d.said=E,d.text.textContent=E);let M=Math.min(innerWidth/2,E.length*3.9+20),m=innerWidth-(innerHeight>innerWidth||_>-.2?0:175),b=Ct((x+1)/2*innerWidth,M,m-M),L=(1-_)/2*innerHeight;for(let A of p)Math.abs(A.px-b)<A.half+M&&Math.abs(A.py-L)<26&&(L=A.py+(_<-.4?27:-27));p.push({px:b,py:L,half:M}),d.tag.style.transform=`translate(-50%,-100%) translate(${b.toFixed(1)}px,${L.toFixed(1)}px)`,d.dot.style.background=u.colour,d.tag.classList.toggle("hot",!!u.hot),d.tag.style.opacity=v<9&&!S?.35:1}}}}var Zn={round:120,head:5,rest:3,reach:4.6,tell:2,gone:4,alone:12},jf=n=>Math.round(n*10)/10;function D_(n,t){let e=null,i=(o,a=Zn.round)=>({k:o.k,r:o.r,n:o.n,it:o.it,left:a,rest:Zn.rest,times:{},told:{},late:{},missed:Zn.round-a,over:0,lost:0,alone:0,wait:Zn.tell}),s=o=>n({t:"tag",k:e.k,r:e.r,n:e.n,it:e.it,left:jf(Math.max(0,e.left)),go:o}),r=(o,a)=>{e.it=o,e.n++,e.rest=Zn.rest,e.lost=0,e.wait=Zn.tell,t("it",{id:o,by:a})};return{get on(){return!!e&&!e.over},get map(){return e?.k},get it(){return e&&!e.over?e.it:null},get left(){return e?Math.max(0,e.left):0},timeOf:o=>e?.times[o]||0,get ready(){return!!e&&e.rest<=0},begin(o,a){e=i({k:o,r:1+Math.floor(Math.random()*1e9),n:0,it:a[Math.floor(Math.random()*a.length)]}),e.rest=Zn.head+1,s(!0),t("go",e)},stop(){e=null},hear(o,a,l){if(o.go)return e&&!e.over&&e.r!==o.r&&e.left>Zn.round-3&&e.r>o.r?void 0:(e=i(o),e.rest=Zn.head+1,t("go",e));if(!e||e.r!==o.r)return l!==o.k||e&&!e.over||o.left<3?void 0:(e=i(o,o.left),t("it",{id:o.it,joined:!0}));if(!e.over){if(o.n>e.n||o.n===e.n&&o.it<e.it){let c=e.it;e.it=o.it,e.n=o.n,e.rest=Zn.rest,e.lost=0,e.wait=Zn.tell,t("it",{id:o.it,by:c})}a===e.it&&Math.abs(o.left-e.left)>.7&&(e.left=o.left)}},heard({r:o,secs:a,late:l},c){e?.r===o&&(e.times[c]=a,e.told[c]=!0,l&&(e.late[c]=!0))},step(o,a,l,c){if(!e)return;if(e.over){let u=e.over;e.over+=o,u<2.5&&(e.over>=2.5||e.over>1&&(c||l.every(d=>e.told[d.id])))&&(e.over=3,t("end",this.table()));return}e.left-=o,e.rest-=o,e.times[e.it]=(e.times[e.it]||0)+o;let h=c?e.it:a,f=l.filter(u=>u.id!==h),p=l.find(u=>u.id===h);if((e.alone=f.length?0:e.alone+o)>Zn.alone)return e=null,t("off");if((e.lost=l.some(u=>u.id===e.it)?0:e.lost+o)>Zn.gone+(e.n?0:Zn.head)&&l.length&&(r(l.map(u=>u.id).sort()[0],null),e.it===a&&s(!1)),e.it===h&&p){let u=f.map(d=>({id:d.id,d:Math.hypot(d.x-p.x,d.z-p.z),up:Math.abs(d.y-p.y)})).filter(d=>d.up<2.6).sort((d,y)=>d.d-y.d)[0];e.rest<=0&&u?.d<Zn.reach?(r(u.id,h),s(!1)):(e.wait-=o)<=0&&(e.wait=Zn.tell,s(!1))}if(e.left<=0&&e.alone>3)return e=null,t("off");if(e.left<=0){e.over=.001,e.told[a]=!0;let u=e.missed>Zn.round/3;if(u&&(e.late[a]=!0),c)for(let d of l)e.told[d.id]=!0,e.times[d.id]=jf(e.times[d.id]||0);e.times[a]=jf(e.times[a]||0),n({t:"tagged",r:e.r,secs:e.times[a],late:u}),t("time")}},chase(o,a){if(!e||e.over||e.it!==o)return 0;let l=a.find(h=>h.id===o),c=Math.min(...a.filter(h=>h.id!==o).map(h=>l?Math.hypot(h.x-l.x,h.z-l.z):0));return Number.isFinite(c)?5+Math.min(10,Math.max(0,(c-20)/14)):0},table(){let o=Object.keys({...e.told,...e.times}).map(l=>({id:l,secs:jf(e.times[l]||0),late:!!e.late[l]})),a=Math.min(...o.filter(l=>!l.late).map(l=>l.secs));return o.map(l=>({...l,won:!l.late&&l.secs===a})).sort((l,c)=>l.late-c.late||l.secs-c.secs)}}}var mA={"Apex Annie":[50,53.5],"Dusty Miles":[47.5,52.5],"Backfire Bob":[45,51.5]},gA=13,xA=130;function N_(n,t){t.traffic.lend(!0);let e=n.map((r,o)=>({id:"bot"+o,rival:r,name:r.name,x:0,y:0,z:0,h:0,v:0,vy:0,turn:0,push:0,size:1,mood:o*2.1,scare:0,bend:0,after:"",tired:"",effort:0,ground:0}));function i(r,o,a,l,c,h){let f=o.find(y=>y.id===a),p=r.h,u=mA[r.name][a===r.id?1:0];if(a===r.id){let y=x=>Math.hypot(x.x-r.x,x.z-r.z)+x.secs*4+(x.id===r.tired?400:0),g=o.filter(x=>x.id!==r.id).map(x=>({p:x,d:y(x)})).sort((x,_)=>x.d-_.d)[0];if(g&&l&&(g.p.id!==r.after?(r.after=g.p.id,r.effort=0):(r.effort+=h)>gA&&(r.tired=r.after,r.after="")),g){let x=Math.min(1.1,Math.hypot(g.p.x-r.x,g.p.z-r.z)/60);p=Math.atan2(g.p.x+g.p.vx*x-r.x,g.p.z+g.p.vz*x-r.z)}u=l?u+c:12}else if(f&&Math.hypot(f.x-r.x,f.z-r.z)<xA){let y=Math.hypot(f.x-r.x,f.z-r.z);(r.scare-=h)<=0&&(r.scare=1.2+Math.random()*1.6,r.bend=(Math.random()-.5)*1.1),p=Math.atan2(r.x-f.x,r.z-f.z)+(r.bend||0)}else r.mood+=h*.35,u=30,p=Math.hypot(r.x,r.z)>220?Math.atan2(-r.x,-r.z)+Math.sin(r.mood)*.7:r.h+Math.sin(r.mood)*.5;let d=Math.hypot(r.x,r.z);if(d>t.edge-90){let y=Math.atan2(r.x,r.z),g=Ae(y,p);Math.abs(g)<1.9&&(p=y+(g<0?-1:1)*(1.45+Ct((d-t.edge+90)/90,0,1)*.8))}return{way:p,pace:u,hunts:a===r.id}}function s(r,o,a){let l=Math.sin(r.h),c=Math.cos(r.h),{way:h,pace:f}=a,p=Math.max(12,r.v*.8),u=[...t.near(r.x+l*18,r.z+c*18),...t.near(r.x,r.z)],d=null;for(let E of u){let M=E.x-r.x,m=E.z-r.z,b=M*l+m*c,L=M*c-m*l,A=E.r+2;b>0&&b<p&&Math.abs(L)<A&&(!d||b<d.ahead)&&(d={ahead:b,aside:L,need:A});let N=Math.hypot(M,m),k=E.r+1.1;N<k&&N>.01&&r.y<2.5&&(r.x-=M/N*(k-N),r.z-=m/N*(k-N),r.v*=Math.exp(-o*2.5))}let y=Ae(r.h,h);d&&(y=(d.aside>0?-1:1)*Math.max(.35,Math.atan2(d.need-Math.abs(d.aside),d.ahead)*2.2));let g=(a.hunts?2.5:1.7)*Math.min(1,r.v/12+.3)/(1+Math.max(0,r.v-24)*.013),x=Ct(y*4,-g,g);r.turn+=(x-r.turn)*Math.min(1,o*7),r.y<=r.ground+.1&&(r.h+=r.turn*o);let _=f*(1-Math.min(.5,Math.max(0,Math.abs(y)-(a.hunts?.4:.6))*.45));r.push=Ct((_-r.v)*3,-24,20),r.v=Math.max(0,r.v+r.push*o),r.x+=Math.sin(r.h)*r.v*o,r.z+=Math.cos(r.h)*r.v*o;let S=Math.hypot(r.x,r.z);S>t.edge-1&&(r.x*=(t.edge-1)/S,r.z*=(t.edge-1)/S);let v=r.ground;r.ground=t.heightAt(r.x,r.z),r.y>r.ground+.05?(r.vy-=24*o,r.y=Math.max(r.ground,r.y+r.vy*o)):(r.vy=Ct((r.ground-v)/o,0,14),r.y=r.ground,r.ground<v-.3&&(r.y=v+r.vy*o))}return{all:e,line(r,o){Object.assign(r,{x:Math.sin(o)*14,z:Math.cos(o)*14,h:o,v:0,y:0,vy:0,turn:0,ground:0})},step(r,o,a,l,c){for(let h=Math.min(r,.1);h>1e-4;h-=1/40){let f=Math.min(h,.025);for(let p of e)s(p,f,i(p,o,a,l,a===p.id?c(p.id):0,f))}e.forEach((h,f)=>{t0(h.rival,h,r,a===h.id&&l&&h.push>5),h.rival.car.position.y=h.y,t.traffic.beam(f,h)})},stop(){t.traffic.lend(!1)}}}var U_="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",O_=280,mr={go:.15,side:.25,turn:.06,high:.3};function a0(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(O_,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),f=n[Math.floor(h)],p=n[Math.min(n.length-1,Math.floor(h)+1)],u=h%1,d=Ue(f[0],p[0],u),y=Ue(f[1],p[1],u),g=Ue(f[2],p[2],u),x=f[3]+Ae(f[3],p[3])*u,_=1/0,S=o;for(let N=Math.max(0,o-10);N<=Math.min(i.length-1,o+45);N++){let k=(i[N].pos.x-d)**2+(i[N].pos.z-g)**2;k<_&&(_=k,S=N)}o=S;let v=i[o],E=d-v.pos.x,M=g-v.pos.z,m=E*v.r.x+M*v.r.z,b=Ct(Math.round(((o-s)*mn+E*v.t.x+M*v.t.z-a)/mr.go),0,255);a+=b*mr.go;let L=y-v.pos.y-Yn(v,m)-(E*v.t.x+M*v.t.z)*yA(i,o),A=b*65536+Ct(Math.round(m/mr.side)+32,0,63)*1024+Ct(Math.round(Ae(Math.atan2(v.t.x,v.t.z),x)/mr.turn)+16,0,31)*32+Ct(Math.round(L/mr.high),0,31);for(let N of[262144,4096,64,1])l+=U_[Math.floor(A/N)%64]}return l}var yA=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/mn:0;function l0(n,t,e){if(n.length%4||n.length<40||n.length>O_*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,f)=>h*64+U_.indexOf(f),0);o+=Math.floor(c/65536)*mr.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*mr.side,turn:(Math.floor(c/32)%32-16)*mr.turn,high:c%32*mr.high})}let a=(l,c,h)=>{let[f,p,u,d]=[c-1,c,c+1,c+2].map(y=>r[Ct(y,0,r.length-1)][l]);return p+.5*h*(u-f+h*(2*f-5*p+4*u-d+h*(3*(p-u)+d-f)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),f=Math.floor(h),p=h-f,u=Ct(s+a("gone",f,p)/mn,0,i.length-1.001),d=Math.floor(u),y=u-d,g=i[d],x=i[d+1],_=Ct(a("side",f,p),-8,8),S=Math.atan2(g.t.x,g.t.z),v=E=>Ue(g.pos[E]+g.r[E]*_,x.pos[E]+x.r[E]*_,y);return[v("x"),Ue(g.pos.y,x.pos.y,y)+Yn(g,_)+Math.max(0,Ue(r[f].high,r[f+1].high,p)),v("z"),S+Ae(S,Math.atan2(x.t.x,x.t.z))*y+Ue(r[f].turn,r[f+1].turn,p)]})}var Jr={Plain:{need:0,look:()=>0,glsl:"0.0"},Stripes:{need:0,look:n=>Math.abs(n)>.09&&Math.abs(n)<.3?1:0,glsl:"within( abs( p.x ), .09, .3 )"},"Two-tone":{need:2,look:(n,t)=>t<.68?1:0,glsl:"1.0 - soft( p.y, .68 )"},Flash:{need:4,look:(n,t,e)=>Math.abs(n)>.55&&Math.abs(t-.7-e*.035)<.15*(1-(e+2.2)/4.8)?1:0,glsl:"soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )"},Fade:{need:6,look:(n,t,e)=>ka.smoothstep(e,-1.2,1.7),glsl:"smoothstep( -1.2, 1.7, p.z )"},Slash:{need:9,look:(n,t,e)=>{let i=(e+t*.8+1.5)/.42;return i>0&&i<3&&i%1<.55?1:0},glsl:"within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )"},Checks:{need:12,look:(n,t,e)=>e<-.35&&(Math.floor(n/.22)+Math.floor(t/.22)+Math.floor(e/.22))%2?1:0,glsl:"( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )"}},c0=Object.keys(Jr),_A=`
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${c0.slice(1).map((n,t)=>`  if ( uPattern == ${t+1} ) return ${Jr[n].glsl};`).join(`
`)}
  return 0.0;
}
`,Qf="1.5",F_=n=>n.setRGB(n.r**Qf,n.g**Qf,n.b**Qf);function k_(n){let t={uPattern:{value:0},uSecond:{value:new At(16777215)}},e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBody;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBody = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+_A).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );
diffuseColor.rgb = pow( diffuseColor.rgb, vec3( `+Qf+" ) );")},t}var B_=(n,t,e)=>{n.uPattern.value=Math.max(0,c0.indexOf(t)),n.uSecond.value.set(e)},z_=(n,t,e,i)=>Jr[c0[n.uPattern.value]].look(t,e,i);var vA=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float most = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
if ( most > .5 ) outgoingLight *= ( .5 + .62 * ( 1. - exp( ( .5 - most ) / .62 ) ) ) / most;
#include <opaque_fragment>`)},nd=n=>Object.assign(new oc(n),{onBeforeCompile:vA}),MA=(n,t)=>new ve({color:new At(n).multiplyScalar(t)}),H_=nd({color:857638,metalness:.7,roughness:.06,clearcoat:1}),td=nd({color:14278374,metalness:1,roughness:.18}),bA=new ki({color:1316379,metalness:.2,roughness:.6}),G_=new ki({color:1052948,roughness:.85}),SA=MA(16773583,2.3),wA=new ki({color:14100014,roughness:.4});function ed(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],f=ka.clamp((t-r)/(a-r),0,1),p=a-r,u=(l-s)/Math.max(.001,a-i)*p,d=(h-o)/Math.max(.001,c-r)*p,y=f*f,g=y*f;return(2*g-3*y+1)*o+(g-2*y+f)*u+(-2*g+3*y)*l+(g-y)*d}}var we=-2.16,en=2.3,X_={Comet:{width:[[we,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[en,.8]],shoulder:[[we,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[en,.47]],deck:[[we,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[en,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[we,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[en,.96]],shoulder:[[we,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[en,.72]],deck:[[we,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[en,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[we,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[en,.6]],shoulder:[[we,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[en,.4]],deck:[[we,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[en,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[we,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[en,1]],shoulder:[[we,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[en,.8]],deck:[[we,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[en,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[we,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[en,.72]],shoulder:[[we,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[en,.52]],deck:[[we,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[en,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9},Pebble:{width:[[we,.8],[-1.9,1.02],[-1.3,1.18],[-.7,1.16],[-.15,1.14],[.55,1.14],[1.35,1.16],[1.9,1],[en,.74]],shoulder:[[we,.86],[-1.9,1.02],[-1.3,1.12],[-.7,1.08],[-.15,1.04],[.55,1.02],[1.35,1.08],[1.9,.96],[en,.74]],deck:[[we,.94],[-1.9,1.08],[-1.3,1.16],[-.7,1.16],[-.15,1.14],[.55,1.12],[1.35,1.06],[1.9,.94],[en,.74]],roof:[[-1.8,1.08],[-1.3,1.62],[-.6,1.94],[.1,1.94],[.75,1.62],[1.4,1.04]],from:-1.8,front:1.4,glassTail:-1.2,lift:0,wheel:.96,spokes:6,size:.8},Mammoth:{width:[[we,1.08],[-1.9,1.1],[-1.3,1.12],[-.7,1.1],[-.15,1.08],[.55,1.08],[1.35,1.12],[1.9,1.1],[en,1]],shoulder:[[we,.9],[-1.9,.92],[-1.3,.94],[-.75,.95],[-.5,1.02],[.55,1.04],[1.35,1.06],[1.9,1.02],[en,.9]],deck:[[we,.9],[-1.9,.9],[-1.3,.9],[-.75,.92],[-.5,1.06],[.55,1.08],[1.35,1.06],[1.9,1.02],[en,.9]],roof:[[-.62,1],[-.5,1.62],[-.1,1.76],[.35,1.72],[1.05,1.08]],from:-.62,front:1.05,glassTail:-.48,lift:.26,wheel:1.34,spokes:6}},EA=n=>({width:ed(n.width),shoulder:ed(n.shoulder),deck:ed(n.deck)}),gr=.46,Za=[[1.36,.99],[-1.32,1.05]];function TA(n){let t=.32;for(let[e]of Za){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,gr+Math.sqrt(s*s-i*i)))}return t}function AA({width:n,shoulder:t,deck:e},i){let s=n(i),r=TA(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function Ya(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((f,p)=>{for(let u=e;u<=i;u++)r.push(n[p][u][0]*c,n[p][u][1],f)});for(let f=0;f<t.length-1;f++)if(s((t[f]+t[f+1])/2))for(let p=0;p<a-1;p++){let u=h+f*a+p,d=u+1,y=u+a,g=y+1;c>0?o.push(u,d,y,d,g,y):o.push(u,y,d,d,y,g)}}let l=new _e;return l.setAttribute("position",new Zt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function V_(n,t,e){let i=new Fi([...n.map(([r,o])=>new wt(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new wt(-r,o))]),s=new xo(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function W_(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new We().compose(new X(i,s,r),new Ui().setFromEuler(new $i(o,a,l)),new X(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,Yr(e)]))}}}var ue=(n,t,e)=>new Rn(n,t,e),Ln=(n,t,e=16,i=n)=>new ri(n,i,t,e),RA={};function CA(n){let t=X_[n],e=EA(t),{width:i,deck:s}=e,r=W_(),o=[];for(let M=0;M<=72;M++)o.push(we+(en-we)*M/72);let a=o.map(M=>AA(e,M));r.add("trim",Ya(a,o,0,3)),r.add("paint",Ya(a,o,3,9)),r.add("paint",V_(a[0],we,!1)),r.add("paint",V_(a.at(-1),en,!0));let l=ed(t.roof),c=[];for(let M=0;M<=40;M++)c.push(t.from+(t.front-t.from)*M/40);let h=c.map(M=>{let m=l(M),b=s(M)-.02,L=Math.max(0,m-b),A=Math.min(1,L/.5);return[[.86-.06*A,b],[.84-.26*A,b+L*.9],[(.84-.26*A)*.86,b+L*.975],[0,b+L]]});r.add("glass",Ya(h,c,0,1)),r.add("paint",Ya(h,c,1,2));let f=t.front-.72;r.add("paint",Ya(h,c,2,3,M=>M>t.glassTail&&M<f)),r.add("glass",Ya(h,c,2,3,M=>M<=t.glassTail||M>=f));for(let M of[-1,1]){let m=Math.max(t.glassTail+.1,-.62),b=s(m);r.add("paint",ue(.05,l(m)-b,.11),M*.71,(l(m)+b)/2-.02,m,0,0,M*.42);for(let L of[-.62,.62])r.add("trim",ue(.012,.42,.018),M*(i(L)+.003),.66,L,0,0,M*-.04);r.add("chrome",ue(.03,.03,.16),M*(i(-.42)+.005),.78,-.42)}let p=i(2.2),u=s(en)-.43;if(r.add("trim",ue(p*1.85,.05,.24),0,.29,2.2),r.add("trim",ue(p*1.1,.1+u*.7,.05),0,.38+u*.3,2.31),n==="Pebble"){for(let M of[-1,1])r.add("chrome",Ln(.2,.1,20),M*.56,.82,2.14,Math.PI/2-.12),r.add("head",Ln(.155,.1,20),M*.56,.825,2.16,Math.PI/2-.12);r.add("chrome",ue(.5,.03,.03),0,.62,2.32),r.add("chrome",ue(.38,.03,.03),0,.54,2.32)}else if(["Badger","Thumper","Mammoth"].includes(n)){r.add("trim",ue(p*1.8,.2,.04),0,s(en)-.13,2.3);for(let M of n!=="Thumper"?[-.66,.66]:[-.76,-.5,.5,.76])r.add("chrome",Ln(.115,.05,18),M,s(en)-.13,2.32,Math.PI/2),r.add("head",Ln(.09,.05,18),M,s(en)-.13,2.335,Math.PI/2);for(let M of[-.2,-.13,-.06])r.add("chrome",ue(.74,.014,.03),0,s(en)+M,2.325)}else if(n==="Wisp")r.add("head",ue(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let M of[-.54,.54])r.add("trim",ue(.56,.04,.24),M*p/.85,s(2.04)+.012,2.04,.36,M>0?.14:-.14),r.add("head",ue(.46,.045,.085),M*p/.85,s(2.07)+.032,2.07,.36,M>0?.14:-.14);for(let M of[-1,1]){if(r.add("trim",ue(.12,.1,1.5),M*1,.33,0),n==="Comet"||n==="Arrow")for(let L=0;L<3;L++)r.add("trim",ue(.05,.035,.5),M*(i(-.9)-.06+L*.012),.56+L*.085,-.9,.12);let m=s(t.front-.28)+.1,b=i(t.front-.28);r.add("trim",ue(.2,.035,.05),M*(b-.14),m-.03,t.front-.28),r.add("paint",ue(.14,.085,.1),M*b,m,t.front-.28,0,M*.2)}let d=i(we),y=s(we)-.16;if(r.add("trim",ue(d*1.8,.26,.05),0,y-.02,we-.015),n==="Badger"||n==="Pebble")for(let M of[-1,1])for(let m of[0,.15])r.add("brake",Ln(.075,.05,16),M*(d-.2),y-.08+m,we-.04,Math.PI/2);else if(n==="Thumper")for(let M of[-1,1])for(let m=0;m<3;m++)r.add("brake",ue(.15,.16,.04),M*(d-.2-m*.2),y,we-.045);else{if(r.add("brake",ue(d*1.67,.085,.04),0,y+.02,we-.045),n==="Comet")for(let M of[-.72,.72])r.add("brake",ue(.3,.05,.04),M,y-.08,we-.045);if(n==="Arrow")for(let M of[-1,1])r.add("brake",Ln(.07,.05,16),M*.62,y-.1,we-.04,Math.PI/2)}r.add("chrome",ue(.44,.12,.02),0,y-.085,we-.05),r.add("trim",ue(.34,.05,.02),0,y-.085,we-.055),r.add("trim",ue(1.7,.14,.3),0,.36,we+.08,-.25);for(let M of[-.24,0,.24])r.add("trim",ue(.035,.13,.36),M,.31,we);for(let M of[-.55,.55])r.add("chrome",Ln(.095,.2),M,.47,we-.04,Math.PI/2),r.add("trim",Ln(.068,.02),M,.47,we-.145,Math.PI/2);for(let[M,m]of Za)for(let b of[-1,1])r.add("trim",Ln(.25,.04,20),b*(m+.08),gr,M,0,0,Math.PI/2),r.add("caliper",ue(.07,.14,.2),b*(m+.125),gr+.15,M);if(n==="Comet"){let M=new Fi;M.moveTo(-.22,0),M.quadraticCurveTo(.02,.09,.22,.02),M.quadraticCurveTo(0,-.02,-.22,0);let m=new sr(M,{depth:2.08,bevelEnabled:!1,curveSegments:6});m.translate(0,0,-1.04),m.rotateY(-Math.PI/2),r.add("paint",m,0,1.27,-1.93,-.08);for(let b of[-1,1])r.add("trim",ue(.05,.2,.46),b*1.05,1.3,-1.93),r.add("trim",ue(.07,.3,.16),b*.66,1.11,-1.89,-.2);for(let b=0;b<5;b++)r.add("trim",ue(.9,.03,.06),0,s(-1.34-b*.12)+.03,-1.34-b*.12)}else if(n==="Badger"){r.add("paint",ue(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",ue(1,.05,.09),0,1.57,.02);for(let m of[-.36,-.12,.12,.36])r.add("trim",ue(.19,.14,.09),m,1.65,.02),r.add("head",ue(.14,.09,.02),m,1.65,.07);for(let m of[-1,1])r.add("trim",ue(.36,.32,.04),m*1.02,.3,-1.92);let M=new Gn(.62,.055,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[m]of Za)for(let b of[-1,1])r.add("trim",M,b*(i(m)-.01),gr-.02,m)}else if(n==="Thumper"){let M=(m,b,L)=>{for(let A of[-1,1])for(let N=0;N<16;N++){let k=m+(b-m)*N/16,F=m+(b-m)*(N+1)/16,H=L(k),K=L(F);r.add("trim",ue(.2,.012,Math.hypot(F-k,K-H)+.012),A*.2,(H+K)/2+.034,(k+F)/2,-Math.atan2(K-H,F-k))}};M(t.front,en-.06,s),M(t.glassTail,f,m=>l(m)-.03),r.add("paint",ue(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",ue(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",ue(2,.07,.26),0,s(we)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",ue(1.7,.045,.3),0,1.16,-2,-.1);for(let M of[-1,1])r.add("paint",ue(.045,.32,.3),M*.84,1.02,-1.98,-.15),r.add("trim",ue(.03,.1,1.1),M*(i(1.36)-.02),.4,.55)}else if(n==="Pebble"){for(let M of[-1,1])r.add("chrome",ue(.04,.04,.9),M*.42,1.98,-.3);for(let M of[-.62,0])r.add("chrome",ue(.88,.03,.04),0,2,M);r.add("caliper",ue(.66,.22,.44),0,2.12,-.32);for(let M of[-1,1])r.add("trim",ue(.05,.235,.455),M*.2,2.12,-.32);r.add("trim",Ln(.012,.7,6),.6,1.75,-1.4,-.3),r.add("head",new ss(.055,1),.6,2.1,-1.51)}else if(n==="Mammoth"){for(let m of[-1,1])r.add("paint",ue(.1,.34,1.5),m*1.03,1.05,-1.38),r.add("trim",ue(.13,.04,1.52),m*1.03,1.235,-1.38);r.add("paint",ue(2,.34,.09),0,1.05,-2.1),r.add("trim",ue(1.94,.03,1.42),0,.925,-1.38);for(let m of[-1,1])r.add("trim",Ln(.05,.72,10),m*.82,1.52,-.86),r.add("trim",Ln(.045,.95,10),m*.82,1.45,-1.18,.72);r.add("trim",Ln(.05,1.7,10),0,1.86,-.86,0,0,Math.PI/2);for(let m of[-.54,-.18,.18,.54])r.add("trim",Ln(.12,.1,14),m,1.98,-.86,Math.PI/2),r.add("head",Ln(.095,.1,14),m,1.98,-.84,Math.PI/2);for(let m of[-.42,.42])r.add("chrome",Ln(.04,.62,10),m,.62,2.44);for(let m of[.4,.66,.92])r.add("chrome",Ln(.04,m>.9?.9:1.5,10),0,m,2.45,0,0,Math.PI/2);r.add("trim",Ln(.05,.95,10),1,1.42,.78),r.add("trim",ue(.13,.13,.16),1,1.9,.82);let M=new Gn(.64,.07,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[m]of Za)for(let b of[-1,1])r.add("trim",M,b*(i(m)-.01),gr-.02,m);r.add("caliper",Ln(.3,.16,16),-.35,1.03,-1.5),r.add("rubber",new Gn(.36,.14,8,18),-.35,1.06,-1.5,Math.PI/2)}else{let M=new Fi;M.moveTo(-.5,0),M.lineTo(.45,0),M.lineTo(-.4,.42),M.lineTo(-.55,.4);let m=new sr(M,{depth:.05,bevelEnabled:!1});m.translate(0,0,-.025),m.rotateY(-Math.PI/2);for(let b of[-1,1])r.add("paint",m,b*.9,.96,-1.65),r.add("paint",Ln(.04,.75,12,.2),b*.42,1.02,-1.45,-Math.PI/2+.2)}let g=[[.27,-.2],[.4,-.22],[.455,-.17],[gr,-.08],[gr,.08],[.455,.17],[.4,.22],[.27,.2]].map(([M,m])=>new wt(M,m)),x=new sc(g,24);x.rotateZ(Math.PI/2);let _=W_(),S=t.spokes,v=new Gn(.29,.035,8,24);v.rotateY(Math.PI/2);for(let M of[-1,1]){_.add("rim",v,M*.19);for(let m=0;m<S*2;m++){let b=(Math.floor(m/2)/S+(m%2?.2:-.2)/S)*Math.PI*2;_.add("rim",ue(.035,.27,.15/S+.006),M*.19,Math.cos(b)*.15,Math.sin(b)*.15,b)}_.add("rim",Ln(.085,.05,12),M*.2,0,0,0,0,Math.PI/2)}let E=(M,m)=>{let b=new zr(M,m,12,1,!0);return b.translate(0,m/2,0),b.rotateX(-Math.PI/2),b};return{lamp:y,body:r.merged(),tyre:x,rim:_.merged().rim,flameOuter:E(.2,2),flameInner:E(.11,1.1)}}var q_=(n,t)=>new ve({color:new At(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:Vn,depthWrite:!1,side:$e}),IA=q_(16738836,1.15),PA=q_(3120383,1.25),LA=new Ai({map:rs(),color:16722462,transparent:!0,opacity:0,blending:Vn,depthWrite:!1});function h0(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=nd({color:t,metalness:.75,roughness:.24,envMap:td.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var $_=85,DA=new yi({vertexColors:!0});function NA(n,t,e,i){let s=i.uSecond.value,r=new At,o={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462,caliper:14100014,rubber:1052948},a=[],l=new At,c=(f,p,u=0,d=0,y=0,g=1)=>{let x=f.index?f.toNonIndexed():f.clone(),_=x.attributes.position.count,S=new Float32Array(_*3);l.set(p);for(let v=0;v<_;v++)l.toArray(S,v*3);if(p===e)for(let v=0,E=x.attributes.position;v<_;v++)F_(r.copy(l).lerp(s,z_(i,E.getX(v),E.getY(v),E.getZ(v)))).toArray(S,v*3);x.deleteAttribute("uv"),x.scale(g,g,g),x.translate(u,d,y),x.setAttribute("color",new sn(S,3)),a.push(x)};for(let[f,p]of Object.entries(n.body))o[f]!==void 0&&c(p,o[f],0,t.lift,0);for(let[f,p]of Za)for(let u of[-1,1]){let d=[u*p,gr*t.wheel,f,t.wheel];c(n.tyre,1052948,...d),c(n.rim,13225430,...d)}let h=new Kt(Yr(a).scale(t.size||1,t.size||1,t.size||1),DA);return h.castShadow=!0,h.visible=!1,a.forEach(f=>f.dispose()),h}function u0(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?$_-10:$_);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function zc(n,t,e="Plain",i=16777215){let s=n.userData;if(s.skin.color.set(t),B_(s.art,e,i),s.far){s.far.geometry.dispose(),s.far.removeFromParent(),s.far=null,s.body.visible=!0;for(let r of s.wheels)r.hub.visible=!0}}function qs(n=15659509,t=!1,e="Comet"){let i=X_[e],s=RA[e]||=CA(e),r=new Fe,o=new Fe,a=i.size||1;r.add(o);let l=new Fe;l.position.y=i.lift,l.scale.setScalar(a),o.add(l),r.rotation.order="YXZ";let c=nd({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),h=k_(c),f=new ki({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),p={paint:c,trim:bA,glass:H_,chrome:td,head:SA,brake:f,caliper:wA,rubber:G_};for(let[x,_]of Object.entries(s.body)){let S=new Kt(_,p[x]);S.castShadow=x==="paint"||x==="trim",S.receiveShadow=x==="paint",l.add(S)}let u=[],d=[];for(let[x,_]of Za)for(let S of[-1,1]){let v=new Fe,E=new Fe;v.position.set(S*_*a,gr*i.wheel*a,x*a),v.scale.setScalar(i.wheel*a),v.add(E);let M=new Kt(s.tyre,G_);M.castShadow=!0;let m=new Kt(s.rim,td);d.push(m),E.add(M,m),r.add(v),u.push({hub:v,spin:E,front:x>0})}let y=[];for(let x of[-.55,.55]){let _=new Fe;_.position.set(x,.47,we-.14),_.visible=!1,_.add(new Kt(s.flameOuter,IA),new Kt(s.flameInner,PA)),l.add(_),y.push(_)}let g=new Oi(LA.clone());if(g.position.set(0,s.lamp,we-.12),g.scale.set(2.6,.7,1),g.visible=!1,l.add(g),t){let x=new ve({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(_=>{_.isMesh&&(_.material=x,_.castShadow=_.receiveShadow=!1)})}return r.userData={art:h,makeFar:()=>NA(s,i,c.color,h),body:o,wheels:u,rims:d,flames:y,halo:g,skin:c,brake:f,shiny:[c,H_,td]},r}var As={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}},Pebble:{about:"Tiny bubble car: nitro fills faster, lower top speed",top:-3,accel:1.16,grip:1.12,loose:1,fill:1.4,need:{medals:7,wheels:18}},Mammoth:{about:"Monster pickup: barriers barely slow it down",top:-1,accel:1.06,grip:.96,loose:1.4,tough:!0,need:{medals:11,wheels:32}}},No={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},f0={Bronze:1,Silver:2,Gold:3},Uo=()=>{let n=mt.get("tour");return n&&typeof n=="object"?n:{}},Y_=(n,t)=>{let e=f0[n]||0;e>(mt.get("rank")||0)&&mt.set("rank",e);let i=Uo();t.startsWith("tour-")&&e>(i[t]||0)&&mt.set("tour",{...i,[t]:e})},d0=n=>Object.keys(f0).find(t=>f0[t]===n)||"",UA=()=>Lo.reduce((n,t)=>n+(mt.get("wheels"+t)?.length||0),0),p0=n=>{let t=As[n].need;if(!t)return!0;let e=Object.values(Uo());return UA()>=t.wheels||t.medal&&(mt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},Z_=n=>{let t=As[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var m0=[{name:"Apex Annie",medal:"Gold",ease:1.07,body:"Arrow",paint:15906852,art:"Flash",second:2303534,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",ease:1.18,body:"Thumper",paint:10135480,art:"Stripes",second:2572395,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",ease:1.36,body:"Badger",paint:13201727,art:"Two-tone",second:15853264,top:50,corner:40,accel:13,lane:0}];function J_(n){return m0.map(t=>{let e=qs(t.paint,!1,t.body);return zc(e,t.paint,t.art,t.second),n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function OA({S:n,start:t,finish:e}){let i=n.reduce((s,r)=>s+Math.min(1,Math.abs(r.curve)/.02),0)/n.length;return(e-t)*mn/(53.5+17*i)}function K_(n,t){let{S:e,start:i,finish:s}=t,r=OA(t);for(let o of n){let a=t.biome.slick?.5+t.biome.slick/2:1,l=e.map(f=>Math.min(o.top,Math.sqrt(o.corner*a/Math.max(Math.abs(f.curve),1e-4))));for(let f=l.length-2;f>=0;f--)l[f]=Math.min(l[f],Math.sqrt(l[f+1]**2+44*mn));l[i]=0;for(let f=i+1;f<l.length;f++)l[f]=Math.min(l[f],Math.sqrt(l[f-1]**2+2*o.accel*mn));o.times=new Array(e.length).fill(0);for(let f=i+1;f<e.length;f++)o.times[f]=o.times[f-1]+mn/Math.max(3,(l[f]+l[f-1])/2);let c=r*o.ease/o.times[s],h=l.map(f=>f/c);o.times=o.times.map(f=>f*c),o.finishTime=o.times[s],kA(o,t,h,a/c/c)}}var FA={Gold:.955,Silver:.985,Bronze:1.035};function j_(n,t,e){let i=n.find(r=>r.medal==="Bronze").finishTime,s=Math.min(t*i,e?e*1.03:1/0);for(let r of n)r.form=Math.min(1,r.finishTime/(s*FA[r.medal]))}var id=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function kA(n,t,e,i){let{S:s}=t,r=s.length,o=id(s.map((u,d)=>Ct(n.lane*(1-Math.min(1,n.times[d]/6)*.6)+u.curve*180,-5.5,5.5)),3);for(let u of t.hazards){let d=o[u.i]>=u.off?1:-1,y=3.2;if(Math.abs(o[u.i]-u.off)>y)continue;let g=Math.abs(u.off+d*y)<6?u.off+d*y:u.off-d*y;for(let x=-30;x<=22;x++){let _=u.i+x;if(_<0||_>=r)continue;let S=Ct(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[_]=Ue(o[_],g,S*S*(3-2*S))}}let a=s.map((u,d)=>[u.pos.x+u.r.x*o[d],u.pos.z+u.r.z*o[d]]),l=a.map((u,d)=>{let y=a[Math.min(d,r-2)],g=a[Math.min(d,r-2)+1];return Math.atan2(g[0]-y[0],g[1]-y[1])}),c=id(l.map((u,d)=>d?Ae(l[d-1],u)/mn:0),3),h=id(c.map((u,d)=>Math.sign(u)*.34*Ct((e[d]*e[d]*Math.abs(u)/(n.corner*i)-.62)/.3,0,1)),5),f=id(e.map((u,d)=>d<r-1?(e[d+1]**2-u*u)/(2*mn):0),2),p=[];for(let u=1;u<r-1;u++)s[u].lift-s[u+1].lift>1&&p.push({at:n.times[u],y:s[u].y,up:(s[u].y-s[u-1].y)/mn*e[u]});n.plan={line:o,h:l,bend:c,slip:h,push:f,v:e,jumps:p,pull:t.biome.gravity||30}}function sd(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=Ct((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1;else{let f=(h.i-i)*mn,p=Math.sign(f)*Ct((Math.abs(f)-30)/1500,0,.06);h.clock+=e*(1-p*a)*(h.form||1),h.chasing=p*a<-.02;let u=0,d=h.plan.line[h.i];for(let y of s?[c,...n]:[]){let g=y===c?y.side:y.plan.line[y.i]+y.dodge,x=d+h.dodge-g;y!==h&&Math.abs(h.i-y.i)*mn<5.5&&Math.abs(x)<2.7&&(u+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=Ct(h.dodge+(u?u*5:-h.dodge*.8)*e,-6-d,6-d)}Hc(h,t)}}function Hc(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=g=>Ue(g[s],g[s+1],c),c=Ct((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,f=n.car.userData;n.x=Ue(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Ue(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let p=Ue(r.y,o.lift<r.lift-1?r.y:o.y,c)+Yn(r,h),u=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/mn;n.air=!1;for(let g of a.jumps){let x=i-g.at,_=g.y+g.up*x-a.pull/2*x*x;x>0&&x<4&&_>p&&(p=_,u=(g.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,p,n.z);let d=a.h[s]+Ae(a.h[s],a.h[s+1])*c,y=l(a.bend);n.car.rotation.set(-Math.atan(u),d+n.slip,n.air?0:Math.atan(r.bank)),f.body.rotation.z=Ct(n.v*n.v*y/42,-1,1)*.085,f.body.rotation.x=-Ct(n.push/36,-1,1)*.065,n.braking=n.push<-7,f.brake.emissiveIntensity=n.braking?3.4:2,f.halo.visible=n.braking;for(let g of f.wheels)g.spin.rotation.x=i*40,g.front&&(g.hub.rotation.y=Ct(y*9-n.slip*1.1,-.5,.5))}var Cs=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"},{name:"Moonlight Cup",emoji:"\u{1F319}",tracks:[8,10,13,18],how:"n",prize:"Navy"}],Rs="week",Vc=2;function Gc(n=new Date){let t=new Date(n.getFullYear(),n.getMonth(),n.getDate()-(n.getDay()+6)%7);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}var g0=null;function od(n=Gc()){if(g0?.week===n)return g0;let t=je(ln("week "+n)),e=je(ln("week nights "+n)),i=[0,1,2,3,4,5,6,7,8],s=[];for(;s.length<3;)s.push(Nc(i.splice(Math.floor(t()*i.length),1)[0],t()<.25?"s":n>"2026-12-28"&&e()<.3?"z":"",Hf(t)));return g0={name:"Cup of the Week",emoji:"\u{1F4C5}",week:n,tracks:s}}var Oo=n=>n.k===Rs?od(n.week):Cs[n.k],Wc={Relaxed:.93,Normal:1,Expert:1.05},Q_=[10,7,5,3],Fo="You",x0=(n,t)=>({k:n,...n===Rs&&{week:Gc()},level:t,race:0,points:Object.fromEntries([Fo,...m0.map(e=>e.name)].map(e=>[e,0])),last:[]}),ad=n=>n.k===Rs?Oo(n).tracks[n.race]:`tour-${Cs[n.k].tracks[n.race]}${Cs[n.k].how||""}`,Ja=n=>n.race>=Oo(n).tracks.length,BA={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function tv(n,t){let[e,i]=BA[t.medal],s=je(ln(`cup ${n.k}${n.week||""} ${n.race} ${t.name}`))();return(e+(i-e)*s)*Wc[n.level]}function ev(n,t){t.forEach((e,i)=>{n.points[e]+=Q_[i]}),n.last=t,n.race++,mt.set("cupNow",Ja(n)?null:n)}var y0=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:Q_[n.last.indexOf(t)]||0})),ko=()=>{let n=mt.get("cups");return n&&typeof n=="object"?n:{}};function nv(n,t){if(n.k===Rs){let s=iv(),r=t===1&&s.place!==1;return n.week<s.week?!1:(mt.set("week",{week:n.week,place:Math.min(t,s.week===n.week&&s.place||9),won:s.won+(r?1:0)}),r)}let e=ko(),i=Cs[n.k].name;t<(e[i]||9)&&mt.set("cups",{...e,[i]:t})}function iv(){let n=mt.get("week"),t=Number.isInteger(n?.won)&&n.won>0?n.won:0;return n?.week===Gc()?{week:n.week,place:n.place,won:t}:{week:Gc(),place:0,won:t}}function ld(){let n=mt.get("cupNow"),t=n&&(Cs[n.k]||n.k===Rs&&n.week===Gc())&&Wc[n.level]&&x0(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||Ja(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var rd={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function sv(n){let t=ko(),e=ld(),i=iv(),s=r=>["1st","2nd","3rd","4th"][r-1];return[[Rs,od()],...Cs.entries()].map(([r,o])=>{let a=document.createElement("button"),l=document.createElement("strong"),c=document.createElement("span"),h=document.createElement("small");l.textContent=`${o.emoji} ${o.name}`,c.textContent=r===Rs?o.tracks.map(d=>{let y=ls(d);return`${Ao(y).emoji} ${y.name}${y.night?" \u{1F319}":""}`}).join(", "):o.tracks.map(d=>`${(o.how==="s"?Bm(qn[d-1][1]):Re[qn[d-1][1]]).emoji} ${qn[d-1][0]}`).join(", ");let f=t[o.name],p=f?`${rd[f]||""} Best: ${s(f)}`:`Win it for ${o.prize} paint`,u=`${i.place?`${rd[i.place]||""} This week: ${s(i.place)}`:`New tracks every Monday. Win it for ${Vc} stars`}${i.won?`. Weeks won: ${i.won}`:""}`;return h.textContent=e?.k===r?`Continue: race ${e.race+1} of ${o.tracks.length}`:r===Rs?u:p,a.type="button",a.className="cuppick"+(r===Rs?" week":""),a.append(l," ",c," ",h),a.onclick=()=>n(r),a})}var rv=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],zA=[14723374,12174550,12154431];function ov(n){let t=null,e=0,i=new X;function s(){t=new Fe,rv.slice(0,3).forEach(({x:o,h:a},l)=>{vi(3.7,a,5.6,1778227,o,a/2,0,t),vi(3.8,.12,5.7,zA[l],o,a-.04,0,t);let c=Va(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:f,car:p},u)=>{let{x:d,h:y,z:g=0}=rv[u],x=new X(d,y+.02,g).applyAxisAngle(new X(0,1,0),c).add(t.position);f?h={x:x.x,y:x.y,z:x.z,h:c}:(p.position.copy(x),p.rotation.set(0,c,0),p.visible=!0,r(p.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var $c=20,cd=["TV","Chase","Low","Above","Free"],av=["roadside","low","roadside","above","front","roadside","chase","circle"],hv=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],lv=10,cv=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function uv(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,f=0,p=0,u=0,d=new X,y=new X;function g(v,E,M){let m=Math.max(0,E),b=1/0;for(let L=m;L<=Math.min(t.n,M);L++){let A=t.S[L].pos,N=(A.x-v[0])**2+(A.z-v[2])**2;N<b&&(b=N,m=L)}return m}let x=(v,E=v.i)=>{let M=t.S[E];return(v.x-M.pos.x)*M.r.x+(v.z-M.pos.z)*M.r.z};function _(v){let E=n.position,M=g([E.x,0,E.z],v.i-10,v.i+10),m=t.S[M],b=x(E,M),L=b-Ct(b,-he-.3,he+.3);E.x-=m.r.x*L,E.z-=m.r.z*L,E.y=Math.max(E.y,m.y+Yn(m,b)+.5)}function S(v,E,M){h-=M;let m=c==="roadside"&&v.i>u&&Math.hypot(d.x-v.x,d.z-v.z)>46;if(h>0&&!m)return c;let b=L=>t.S.slice(v.i,v.i+L).some(A=>A.tunnel);if(c=av[l++%av.length],h=4.2+l*7%5*.4,f=v.h,c==="roadside"){let L=v.i+Math.round(Ct(E*1.5,24,88)/mn),A=l%4<2?1:-1,N=0,k=0;for(let F=0;F<24&&!k;F++){let H=L+(F>>1)*2,K=F%2?-A:A;!t.beside.some(([st,B,G])=>B===K&&Math.abs(st-H)<=G)&&!t.S.slice(Math.max(0,H-30),H+4).some(st=>st.lift)&&(N=H,k=K)}if(!k||N>t.n-3||b(N-v.i+14))c="low";else{let F=t.S[N],H=k*(he+2.6);d.set(F.pos.x+F.r.x*H,F.pos.y+Yn(F,H)+1.8+l%3*.9,F.pos.z+F.r.z*H),u=N,h=7}}else(c==="above"||c==="circle")&&b(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/$c)},load(v){({track:t,path:e,tape:i=null,hits:s=[]}=v),l=0,this.seek(0)},seek(v){r=Ct(v,0,this.length),a=0,h=0;let E=Math.floor(r*$c);o=i?i[E][0]:g(e[E],0,t.n)},play(v){return this.paused?!1:r>=this.length?(a+=v)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+v*this.speed),!1)},pose(v,E){let M=Math.min(e.length-2,Math.floor(r*$c)),m=Ct(r*$c-M,0,1),b=G=>e[Ct(G,0,e.length-1)],[L,A,N,k]=[M-1,M,M+1,M+2].map(b),F=Math.hypot(N[0]-A[0],N[2]-A[2])>12;v.x=F?A[0]:cv(L[0],A[0],N[0],k[0],m),v.z=F?A[2]:cv(L[2],A[2],N[2],k[2],m),v.y=F?A[1]:Ue(A[1],N[1],m),v.h=A[3]+Ae(A[3],N[3])*m;let H=r>=this.length||F?0:$c;if(v.vx=(N[0]-A[0])*H,v.vz=(N[2]-A[2])*H,v.vy=(N[1]-A[1])*H,!i)return v.i=o=g(A,o-2,o+12),v.drifting=v.air=!1,v.boost=v.steer=v.charge=0,null;let K=i[M],st=i[M+1]||K,B=G=>Ue(K[G],st[G],m);return v.i=K[0],v.drifting=!!K[1],v.boost=K[2],v.air=!!K[3],v.steer=B(4),v.charge=K[5],v.lead=B(6),E.roll=B(7),E.pitch=B(8),E.y=B(9),v.drifting&&(v.h-=v.steer*.2),K.slice(lv).map((G,R)=>B(lv+R))},hitsSoFar:()=>s.filter(v=>v.at<=r),film(v,E){let M=Math.hypot(v.vx,v.vz),m=n.aspect<1?1.35:1;f+=Ae(f,v.h)*(1-Math.exp(-7*E)),p+=E*.3;let b=(N,k,F)=>n.position.set(v.x+Math.sin(N)*k*m,v.y+F,v.z+Math.cos(N)*k*m),L=50;y.set(v.x,v.y+.8,v.z);let A=this.shot==="TV"?S(v,M,E):this.shot.toLowerCase();if(A==="roadside")n.position.copy(d),L=Ct(Math.atan(5.5*m/Math.max(4,d.distanceTo(y)))*115,12,62);else if(A==="chase")b(f+Math.PI,7.4,2.7),y.y+=.5,L=62;else if(A==="low")b(f+Math.PI*(x(v)>0?1.2:.8),5,.75),y.x+=Math.sin(v.h)*3,y.z+=Math.cos(v.h)*3,L=66;else if(A==="front")b(f+.35,6.4,1.3),L=56;else if(A==="above")b(f+Math.PI*.85,19,15),L=44;else if(A==="circle")b(p,9.5,2.6),L=52;else{let{yaw:N,up:k,far:F}=this.free,H=Math.cos(k)*F;n.position.set(v.x+Math.sin(N)*H,v.y+.7+Math.sin(k)*F,v.z+Math.cos(N)*H)}["chase","low","front","circle"].includes(A)&&_(v),n.lookAt(y),n.fov=L,n.updateProjectionMatrix()}}}async function fv(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)return"The photo could not be made.";let f=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[f]}))try{return await navigator.share({files:[f]}),""}catch(u){if(u.name==="AbortError")return""}let p=document.createElement("a");return p.href=URL.createObjectURL(h),p.download=e,p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),1e4),"Photo saved to your downloads."}var Ka={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},dv=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,pv=()=>Object.fromEntries(Object.entries(Ka).map(([n,[,t]])=>[n,[...t]])),Ji=pv();{let n=mt.get("keys");n&&Object.keys(Ka).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>dv.test(e)))&&(Ji=Object.fromEntries(Object.keys(Ka).map(t=>[t,n[t].slice(0,2)])))}var hd=n=>Object.keys(Ji).find(t=>Ji[t].includes(n));function mv(n,t){if(!dv.test(t))return!1;let e=Ji[n][0],i=hd(t);return i===n?Ji[n].sort((s,r)=>(r===t)-(s===t)):(i&&(Ji[i]=Ji[i].filter(s=>s!==t),Ji[i].length||(Ji[i]=[e])),Ji[n][0]=t),mt.set("keys",Ji),!0}function gv(){Ji=pv(),mt.drop(n=>n==="keys")}var xv=null,yv=async()=>{try{xv=await navigator.keyboard?.getLayoutMap?.()}catch{}},_0={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},HA=n=>(!_0[n]||_0[n].length===1&&!n.startsWith("Arrow"))&&xv?.get(n)?.toUpperCase()||_0[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),ni=n=>[...new Set(Ji[n].map(HA))];var vv="BOOTSPRINT1.",xr=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,ud=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},Xc=(n,t,e=()=>!1)=>{let i={...ud(n)};for(let[s,r]of Object.entries(ud(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&xr(r)&&(i[s]=xr(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},v0=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),ja={tour:Xc,stats:Xc,eventWins:Xc,cups:(n,t)=>Xc(n,t,()=>!0),week:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.week)||!xr(t.won)||!xr(t.place)?n:{...!n||t.week>n.week||t.week===n.week&&t.place&&t.place<(n.place||9)?{week:t.week,place:t.place}:{week:n.week,place:n.place},won:Math.max(n?.won||0,t.won)},made:(n,t)=>v0(n,t,e=>typeof e=="string"&&!!bs(e)).slice(0,8),badges:(n,t)=>v0(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!xr(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of Lo)ja["events"+n]=(t,e)=>Xc(t,e,i=>i.startsWith("trial")),ja["wheels"+n]=(t,e)=>v0(t,e,i=>Number.isInteger(i)&&i>=0&&i<24);for(let n of["rank",...Lo.flatMap(t=>["jump"+t,...[0,1,2].map(e=>"trap"+t+e)])])ja[n]=(t,e)=>xr(e)?xr(t)?Math.max(t,e):e:t;var GA=new RegExp(`^(?:${Bc})$`);async function Mv(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var _v=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},VA=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function bv(){let n={best:{}};for(let e in ja){let i=mt.get(e);i!==null&&(n[e]=i)}for(let e of mt.names())if(e.startsWith("best4.")&&!e.includes("practice")){let i=mt.get(e);xr(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return vv+(typeof CompressionStream=="function"?"z"+_v(await Mv(t,new CompressionStream("deflate-raw"))):"p"+_v(t))}async function Sv(n){let t=new RegExp(`${vv.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=VA(t[2]);if(t[1]==="z"&&(s=await Mv(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=ud(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}for(let s in ja)if(e[s]!==void 0&&e[s]!==null){let r=ja[s](mt.get(s),e[s]);r!=null&&mt.set(s,r)}let i=0;for(let[s,r]of Object.entries(ud(e.best)).slice(0,1e3)){if(!GA.test(s)||!Array.isArray(r)||!r.every(xr)||r[0]<12||r.length>8)continue;let o=mt.get("best4."+s);o&&o.time<=r[0]||(mt.set("best4."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var Jn=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),Ev=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,li=()=>Ev(new Date),WA=()=>{let n=new Date;return n.setDate(n.getDate()-1),Ev(n)};function M0(){let n=mt.get("streak");return n&&(n.day===li()||n.day===WA())?n.n|0:0}function Tv(){let n=mt.get("streak");if(n?.day===li())return n.n|0;let t=M0()+1;return mt.set("streak",{day:li(),n:t}),t}function Av(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function b0(n){let t=new RegExp(`^#race=(${Bc}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t?.[1].startsWith("made-")&&!bs(t[1])?null:t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function fd(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function Rv(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var Qa={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},wv=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function Cv({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:f}){let p=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":/n$/.test(t)?", night":""}`:t.startsWith("made-")?" built track":" practice",u=[`\u{1F525} ${wv(l,"drift boost")}`,c?`\u{1F4A5} ${wv(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+p,`${i} ${e}`,`${Qa[r||""]} ${Jn(s)}, ${o} place`,a.map(d=>Qa[d]).join(""),u.join("  "),f&&`Beat my time: ${f}`].filter(Boolean).join(`
`)}var Nv=n=>{let t=mt.get(n);return t&&typeof t=="object"?t:{}},tl=Nv("stats"),dd=Nv("goals"),el=!1;function pd(){let n=li();return dd.day!==n&&(dd={day:n,n:{},done:[]}),dd}var S0=!1,w0=n=>{S0=n};function nn(n,t=1){if(S0)return;let e=pd();tl[n]=(tl[n]||0)+t,e.n[n]=(e.n[n]||0)+t,el=!0}function Bo(n,t){if(S0)return;let e=pd();t>(tl[n]||0)&&(tl[n]=t,el=!0),t>(e.n[n]||0)&&(e.n[n]=t,el=!0)}function _r(){!el||_r.off||(el=!1,mt.set("stats",tl),mt.set("goals",dd))}function E0(){el=!1,_r.off=!0}var Ne=n=>tl[n]||0,yr=n=>n===1?"":"s",Iv=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${yr(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${yr(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${yr(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${yr(n)}`,[1,2]],["km",n=>`Drive ${Io(n)}`,[6,9,15]],["roamKm",n=>`Drive ${Io(n)} in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${yr(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${yr(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${yr(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${yr(n)} in free roam`,[1,2]],...Object.entries(Re).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${yr(e)} in ${t.label}`,[1,2]])];function md(){let n=pd(),t=je(ln("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[s,r,o]=Iv[Math.floor(t()*Iv.length)];e.some(a=>a[0]===s)||e.push([s,r,o[Math.floor(t()*o.length)]])}let i=(s,r)=>{let o=Math.min(r,n.n[s]||0);return/km$/i.test(s)?`${cs(o).split(" ")[0]} of ${Io(r)}`:`${Math.floor(o*10)/10} of ${r}`};return e.map(([s,r,o],a)=>({text:r(o),far:i(s,o),n:o,have:Math.min(o,n.n[s]||0),done:n.done.includes(a)}))}function T0(){let n=md().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)pd().done.push(t.i),nn("stars");return n.length&&_r(),n}var zo=()=>Math.floor(Ne("stars")),Pv=()=>Lo.reduce((n,t)=>n+(mt.get("wheels"+t)?.length||0),0),qc=(n,t=1)=>Object.entries(Uo()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,Lv=()=>Object.values(ko()).filter(n=>n===1).length,Dv=n=>Io(Math.floor(n)),$A=[["\u{1F3C1}","First Finish","Finish a race",()=>Ne("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>Ne("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>Ne("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>Ne("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>Ne("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>Ne("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>Ne("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>Ne("passed"),100],["\u{1F680}","Flat Out",()=>`Reach ${dr(285)}`,()=>Ne("top"),285,dr],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>Ne("clean"),10],["\u{1F6E3}\uFE0F","Road Trip",()=>`Drive ${Io(500)}`,()=>Ne("km"),500,Dv],["\u{1F949}","Medal Wall",`Win a medal on all ${qn.length} tracks`,()=>qc(""),qn.length],["\u{1F947}","Golden",`Win gold on all ${qn.length} tracks`,()=>qc("",3),qn.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>qc("s$"),7],["\u{1F989}","Night Owl","Win medals on 7 night tracks",()=>qc("n$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>qc("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",Lv,1],["\u{1F451}","Clean Sweep",`Win all ${Cs.length} cups`,Lv,Cs.length],["\u{1F6DE}","Explorer","Find 48 gold wheels in the open maps",Pv,48],["\u{1F5FA}\uFE0F","Open Road","Win medals in 20 events in the open maps",()=>Object.keys(mt.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>Ne("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>Ne("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>Ne("duels"),10],["\u{1F3B3}","Strike","Knock over all 10 pins in one go in an open map",()=>Ne("strike"),1],["\u{1F528}","Wrecking Ball","Knock over 300 things in the open maps",()=>Ne("smash"),300],["\u{1F3C3}","Long Haul",()=>`Drive ${Io(15)} in one marathon`,()=>Ne("marathonKm"),15,Dv],["\u{1F3D7}\uFE0F","Road Builder","Finish a track built from pieces",()=>Ne("built"),1],["\u{1F3F7}\uFE0F","Untouchable","Win a game of tag",()=>Ne("tagWins"),1],["\u{1F6F8}","Pathfinder","Find all 72 gold wheels in the open maps",Pv,72]],Yc=()=>$A.map(([n,t,e,i,s,r=Math.floor])=>({far:s===1?"":` (${String(r(Math.min(s,i()))).split(" ")[0]} of ${r(s)})`,icon:n,name:t,how:e.call?e():e,n:s,have:Math.min(s,i()),won:i()>=s}));function A0(){let n=mt.get("badges")||[],t=Yc().filter(e=>e.won&&!n.includes(e.name));return t.length&&mt.set("badges",[...n,...t.map(e=>e.name)]),t}function Uv(){let n=[...mt.get("made")||[],...od().tracks];mt.drop(i=>/^best4\.practice-/.test(i)||/^best4\.made-/.test(i)&&!n.includes(i.slice(6)));let t=new Date;t.setDate(t.getDate()-14);let e=t.toISOString().slice(0,10);for(let i of mt.names())if(/^best4\.\d{4}-/.test(i)&&i.slice(6)<e){let s=mt.get(i);s?.path&&mt.set(i,{time:s.time,splits:s.splits})}}var XA={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},Zc=[56,20,56],Ov={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},qA=Ov.rain.drops,YA=120,R0=30,C0=1400;function Fv(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(R,U)=>{let D=Math.random()*Math.PI*2,V=4+Math.random()*7;i.set([Math.cos(D)*V,Math.sin(D)*V*.65,U],R*3)};for(let R=0;R<70;R++)r(R,-5-Math.random()*40);let o=new _e;o.setAttribute("position",new sn(s,3));let a=new Fr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new mo(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:YA},()=>{let R=new Oi(new Ai({map:rs(),transparent:!0,depthWrite:!1}));return R.visible=!1,n.add(R),{m:R,life:0,max:1,v:new X,grow:0,alpha:1}}),h=new Hn(.38,1);h.rotateX(-Math.PI/2);let f=new xi(h,new ve({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),C0);f.frustumCulled=!1,f.count=0,n.add(f);let p=[null,null],u=new Ke,d=new X,y=new Float32Array(R0*6),g=new _e;g.setAttribute("position",new sn(y,3));let x=new mo(g,new Fr({color:new At(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:Vn}));x.frustumCulled=!1,n.add(x);let _=Array.from({length:R0},()=>({p:new X,v:new X,life:0})),S=0,v=0,E=0,M=420,m=Float32Array.from({length:M*4},()=>Math.random()),b=new Float32Array(M*3),L=new _e;L.setAttribute("position",new sn(b,3));let A=new nr({map:rs(),transparent:!0,depthWrite:!1,opacity:.85}),N=new kr(L,A);N.frustumCulled=!1,N.visible=!1,n.add(N);let k=null,F=0,H=new Float32Array(qA*6),K=new _e;K.setAttribute("position",new sn(H,3));let st=new mo(K,new Fr({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));st.frustumCulled=!1,st.visible=!1,n.add(st);let B=null,G=(R,U)=>(R%U+U)%U;return{air(R){if(B=Ov[R]||null,B&&st.material.color.set(B.color).multiplyScalar(B.bright),k=XA[R]||null,!k)return;let[U,D,,,V,it]=k;A.color.set(U).multiplyScalar(it?2:1),A.size=D*2,A.blending=it?Vn:$r,A.needsUpdate=!0,L.setDrawRange(0,V)},drift(R,U,D,V){if(st.visible=!!B&&D,F+=R,st.visible){let{box:ut,up:Et,speed:Bt,drift:Ut,tail:Xt}=B,me=Math.floor(B.drops*(V?.4:1)),gt=[U.x,U.y+Et,U.z];K.setDrawRange(0,me*2);for(let Dt=0;Dt<me;Dt++){let Lt=m[Dt*2%m.length],qt=m[(Dt*2+1)%m.length],Ot=m[Dt*3%m.length],ie=Bt*(1+Lt*.32),Gt=[Lt*97*ut[0]/44+F*Ut[0],qt*61*ut[1]/22-F*ie,Ot*83*ut[2]/44+F*Ut[1]];for(let ne=0;ne<3;ne++)Gt[ne]=gt[ne]+G(Gt[ne]-gt[ne],ut[ne])-ut[ne]/2;H.set([Gt[0],Gt[1],Gt[2],Gt[0]+Xt[0],Gt[1]+Xt[1],Gt[2]+Xt[2]],Dt*6)}K.attributes.position.needsUpdate=!0}if(N.visible=!!k&&D,!N.visible)return;let[,,it,Y,nt,,dt=0]=k,ot=[U.x,U.y+2,U.z];for(let ut=0;ut<nt;ut++){let Et=m[ut*4],Bt=m[ut*4+1],Ut=m[ut*4+2],Xt=.7+m[ut*4+3]*.6,me=[Et*Zc[0]+F*dt*Xt+Math.sin(F*Xt+Et*40)*Y,Bt*Zc[1]-F*it*Xt,Ut*Zc[2]+Math.cos(F*Xt*.8+Ut*40)*Y];for(let gt=0;gt<3;gt++)b[ut*3+gt]=ot[gt]+G(me[gt]-ot[gt],Zc[gt])-Zc[gt]/2}L.attributes.position.needsUpdate=!0},puff(R,U,D,V,it=0,Y=1,nt=0,dt=.7,ot=2,ut=.6,Et=.65){let Bt=c[S++%c.length];Bt.m.position.set(R,U,D),Bt.m.scale.setScalar(ut),Bt.m.material.color.set(V),Bt.m.visible=!0,Bt.v.set(it,Y,nt),Bt.life=Bt.max=dt,Bt.grow=ot,Bt.alpha=Et},mark(R,U,D,V){d.set(U,D+.06,V);let it=p[R];if(!it||it.distanceTo(d)>6){p[R]=d.clone();return}let Y=it.distanceTo(d);Y<.7||(u.position.copy(it).lerp(d,.5),u.lookAt(d),u.scale.set(1,1,Y*1.05),u.updateMatrix(),f.setMatrixAt(v++%C0,u.matrix),f.count=Math.min(v,C0),f.instanceMatrix.needsUpdate=!0,it.copy(d))},lift(){p[0]=p[1]=null},spark(R,U,D,V,it){let Y=_[E++%R0];Y.p.set(R,U,D),Y.v.set(V+(Math.random()-.5)*9,2+Math.random()*5,it+(Math.random()-.5)*9),Y.life=.25+Math.random()*.3},clear(){c.forEach(R=>{R.life=0,R.m.visible=!1}),_.forEach(R=>R.life=0),v=f.count=0,this.lift()},streak(R,U,D){if(a.opacity=D,l.visible=D>.01,!!l.visible){for(let V=0;V<70;V++){i[V*3+2]+=U*R*1.4,i[V*3+2]>-3&&r(V,-35-Math.random()*10);let it=i[V*3],Y=i[V*3+1],nt=i[V*3+2];s.set([it,Y,nt,it,Y,nt-U*.06],V*6)}o.attributes.position.needsUpdate=!0}},update(R){for(let U of c)U.life<=0||(U.life-=R,U.m.position.addScaledVector(U.v,R),U.m.scale.addScalar(U.grow*R),U.m.material.opacity=Math.max(0,U.life/U.max)*U.alpha,U.m.visible=U.life>0);_.forEach((U,D)=>{U.life>0&&(U.life-=R,U.v.y-=22*R,U.p.addScaledVector(U.v,R));let V=U.life>0?.025:0;y.set([U.p.x,U.p.y,U.p.z,U.p.x-U.v.x*V,U.p.y-U.v.y*V,U.p.z-U.v.z*V],D*6)}),g.attributes.position.needsUpdate=!0}}}function kv(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,f=(u,d,y,g)=>{t.save(),t.translate(u,d),t.rotate(-y),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+g.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function p(u,d,y){let g=S=>i/2-(S-u.x)*h,x=S=>s/2-(S-u.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(g(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[S,v]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=S,t.strokeStyle=v;for(let E of c.roads)t.beginPath(),E.forEach(([M,m],b)=>b?t.lineTo(g(M),x(m)):t.moveTo(g(M),x(m))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(g(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let S of c.events.events){let v=g(S.px??S.x),E=x(S.pz??S.z);if(t.lineWidth=2.4,S.kind==="trial"&&v>-5&&v<i+5&&E>-5&&E<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(v,E,5,0,Math.PI*2),t.stroke()),S.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let M=0;M<=8;M++){let m=S.from+(S.to-S.from)*M/8;t.lineTo(g(Math.sin(m)*S.r),x(Math.cos(m)*S.r))}t.stroke()}}t.fillStyle="#ffffff";for(let S of c.smash.sites){let v=g(S.x),E=x(S.z);v>0&&v<i&&E>0&&E<s&&t.fillRect(v-2,E-2,4,4)}let _=c.events.target;_&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Ct(g(_.x),7,i-7),Ct(x(_.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let S of c.wheels)if(!c.found.has(S.n)){let v=Ct(g(S.x),5,i-5),E=Ct(x(S.z),5,s-5),M=v===g(S.x)&&E===x(S.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(v,E,M?3.6:2,0,Math.PI*2),t.fill()}for(let S of y){let v=Ct(g(S.x),9,i-9),E=Ct(x(S.z),9,s-9);t.fillStyle="#"+S.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(v,E,5,0,Math.PI*2),t.fill(),t.stroke(),S.hot&&(t.strokeStyle="#ff3b4e",t.lineWidth=3,t.beginPath(),t.arc(v,E,8,0,Math.PI*2),t.stroke())}f(i/2,s/2,u.h,d)}return{load(u){if(c=u.roam?u:null,c)return;let d=u.S.slice(u.start,u.finish).map(b=>b.pos),y=d.map(b=>b.x),g=d.map(b=>b.z),x=Math.min(...y),_=Math.max(...y),S=Math.min(...g),v=Math.max(...g),E=Math.min((i-r*2)/Math.max(1,_-x),(s-r*2)/Math.max(1,v-S));a=b=>i/2-(b.x-(x+_)/2)*E,l=b=>s/2-(b.z-(S+v)/2)*E;let M=e.getContext("2d");M.setTransform(o,0,0,o,0,0),M.clearRect(0,0,i,s),M.lineJoin=M.lineCap="round";for(let[b,L]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])M.lineWidth=b,M.strokeStyle=L,M.beginPath(),d.forEach((A,N)=>N?M.lineTo(a(A),l(A)):M.moveTo(a(A),l(A))),M.stroke();let m=d.at(-1);M.fillStyle="#ffd21f",M.fillRect(a(m)-5,l(m)-3,10,6)},draw(u,d,y){if(c)return p(u,y,d);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let g of d)t.beginPath(),t.arc(a(g),l(g),4.5,0,Math.PI*2),t.fillStyle="#"+g.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();f(a(u),l(u),u.h,y)}}}var He,Hi,nl,Kc,jc,Qc,I0,P0,L0,th,D0,N0,U0,O0,F0,eh,nh,gd,Ci={muted:!!mt.get("muted"),volume:Ct(mt.get("volume")??.7,0,1)};function xd(n){Object.assign(Ci,n),mt.set("muted",Ci.muted),mt.set("volume",Ci.volume),Hi&&(Hi.gain.value=Ci.muted?0:Ci.volume*1.4)}var Un=(n,t,...e)=>{let i=n==="gain"?He.createGain():He.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},Jc=()=>{let n=He.createBufferSource();return n.buffer=nl,n.loop=!0,n.start(),n};function yd(){if(He)return void(He.state==="suspended"&&He.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;He=new n,Hi=Un("gain",{}),Hi.connect(He.destination),xd({}),Qc=Un("lowpass",{frequency:600}),I0=Un("gain",{gain:0}),Qc.connect(I0).connect(Hi),Kc=He.createOscillator(),Kc.type="sawtooth",Kc.connect(Qc),Kc.start(),jc=He.createOscillator(),jc.type="square";let t=Un("gain",{gain:.35});jc.connect(t).connect(Qc),jc.start(),eh=He.createOscillator(),eh.type="sawtooth",nh=Un("gain",{gain:0}),gd=He.createStereoPanner?.(),eh.connect(Un("lowpass",{frequency:900})).connect(nh),(gd?nh.connect(gd):nh).connect(Hi),eh.start(),nl=He.createBuffer(1,He.sampleRate,He.sampleRate);let e=nl.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;P0=Un("bandpass",{frequency:1250,Q:14}),L0=Un("bandpass",{frequency:2100,Q:18}),th=Un("gain",{gain:0}),Jc().connect(P0).connect(th),Jc().connect(L0).connect(th),th.connect(Hi),D0=Un("gain",{gain:0}),Jc().connect(Un("highpass",{frequency:2600})).connect(D0).connect(Hi),U0=Un("bandpass",{frequency:500,Q:.7}),N0=Un("gain",{gain:0}),Jc().connect(U0).connect(N0).connect(Hi),F0=Un("bandpass",{frequency:2400,Q:.4}),O0=Un("gain",{gain:0}),Jc().connect(F0).connect(O0).connect(Hi)}var Bv=()=>({ac:He,master:Hi,noise:nl,silent:Ci.muted||!Ci.volume});function Ce(n,t=.15,e=.08){if(!He||Ci.muted)return;let i=He.createOscillator(),s=Un("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,He.currentTime),s.gain.exponentialRampToValueAtTime(.001,He.currentTime+t),i.connect(s).connect(Hi),i.start(),i.stop(He.currentTime+t)}function zv(){if(!He||Ci.muted)return;let n=He.currentTime,t=He.createBufferSource(),e=Un("bandpass",{Q:1.3}),i=Un("gain",{gain:0});t.buffer=nl,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Hi),t.start(n),t.stop(n+.95)}function Hv(n=1){if(!He||Ci.muted)return;let t=He.currentTime,e=He.createBufferSource(),i=Un("lowpass",{frequency:700+Math.random()*900}),s=Un("gain",{gain:0});e.buffer=nl,e.playbackRate.value=.6+Math.random()*.5,s.gain.setValueAtTime(Math.min(.5,.16+n*.05),t),s.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(i).connect(s).connect(Hi),e.start(t,Math.random()*.5),e.stop(t+.25)}function _d(n,t=99,e=0,i=0,s=0){if(!He)return;let r=He.currentTime,{gear:o,rpm:a}=Yf(i*3.6);eh.frequency.setTargetAtTime((50+a*128+o*6)*Ct(1+s/160,.75,1.3),r,.05),nh.gain.setTargetAtTime(n?.085*Ct(1-t/38,0,1)**2:0,r,.06),gd?.pan.setTargetAtTime(Ct(e,-1,1)*.8,r,.06)}function Gv(n,t){He&&(F0.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,He.currentTime,.1),O0.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,He.currentTime,.15))}function vd(n,t=0,e=0,i=!1,s=!1){if(!He)return;n||_d(!1);let r=He.currentTime,o=(h,f,p=.04)=>h.setTargetAtTime(f,r,p),{gear:a,rpm:l}=Yf(t*3.6),c=42+l*118+a*6+(i?22:0);o(Kc.frequency,c),o(jc.frequency,c*.5),o(Qc.frequency,380+l*900),o(I0.gain,n?.04+l*.02:0),o(P0.frequency,1150+e*250+Math.random()*120),o(L0.frequency,2e3+Math.random()*220),o(th.gain,n?e*.5:0,.05),o(D0.gain,n&&s?.07:0,.02),o(U0.frequency,400+t*10),o(N0.gain,n?i?.09:t*6e-4:0,.08)}var ih=[0,2,3,5,7,8,10],Vv=[0,2,4,5,7,9,11],Wv=[0,2,3,5,7,9,10],Md={woods:{bpm:124,key:45,scale:ih,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:Wv,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:ih,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:Vv,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:ih,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:Vv,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:ih,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:Wv,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:ih,chords:[0,6,3,4],warm:1,swing:.12}},ZA=n=>440*2**((n-69)/12);function z0(n,t,e){let i=(g,x)=>{let _=n.createGain();return _.gain.value=g,x&&_.connect(x),_},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(g,x,_,S,v,E,M,m=0,b=0,L=.006)=>{let A=n.createOscillator(),N=n.createBiquadFilter(),k=i(0);if(A.type=g,A.frequency.value=x,A.detune.value=b,N.type="lowpass",N.Q.value=1.2,N.frequency.automationRate="k-rate",N.frequency.setValueAtTime(E,_),N.frequency.exponentialRampToValueAtTime(Math.max(90,E*.35),_+S),k.gain.setValueAtTime(1e-4,_),k.gain.linearRampToValueAtTime(v,_+L),k.gain.setValueAtTime(v,_+Math.max(L,S*.55)),k.gain.exponentialRampToValueAtTime(1e-4,_+S),A.connect(N).connect(k).connect(M),m){let F=i(m,a);k.connect(F)}A.start(_),A.stop(_+S+.02)},f=(g,x,_,S,v)=>{let E=n.createBufferSource(),M=n.createBiquadFilter(),m=i(0);E.buffer=e,M.type=S,M.frequency.value=v,m.gain.setValueAtTime(_,g),m.gain.exponentialRampToValueAtTime(1e-4,g+x),E.connect(M).connect(m).connect(o),E.start(g,g*7.3%.5),E.stop(g+x+.02)},p=(g,x)=>{let _=n.createOscillator(),S=i(0);_.frequency.setValueAtTime(150,g),_.frequency.exponentialRampToValueAtTime(46,g+.11),S.gain.setValueAtTime(x,g),S.gain.exponentialRampToValueAtTime(1e-4,g+.24),_.connect(S).connect(o),_.start(g),_.stop(g+.26),r.gain.setValueAtTime(.5,g),r.gain.linearRampToValueAtTime(1,g+.2)},u=null,d="";function y(g){let x=je(ln("tune "+g)),_=()=>{let E=2+Math.floor(x()*4);return Array.from({length:16},(M,m)=>x()>(m%4===0?.85:m%2===0?.5:.14)?null:(E=Ct(E+Math.floor(x()*5)-2,0,9),E))},[S,v]=[_(),_()];u=[S,S,v,S],d=g,u.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(g,x,_,S,v){S!==d&&y(S);let E=Md[_]||Md.woods,M=60/E.bpm,m=g%16,b=Math.floor(g/16),L=E.chords[b%4];a.delayTime.setValueAtTime(M*.75,x),m%2&&(x+=E.swing*M/4);let A=(F,H=0)=>ZA(E.key+12*H+E.scale[(F%7+7)%7]+12*Math.floor(F/7)),N=[0,2,4,5,7,9,11];if(m===0)for(let F of[0,2,4])for(let H of[-7,7])h("sawtooth",A(L+F,1),x,M*3.95,.022,620*E.warm+v*700,r,0,H,.12);(v>.1||m%2===0)&&h("square",A(L+[0,2,4,7][u.picks[m]],2),x,M*.3,v>.1?.024:.016,(900+v*1500)*E.warm,r,.5),v>.1&&(m%2===0&&h("sawtooth",A(L,m%8===6?1:0),x,M*.42,.1,340+v*260,r),f(x,m%4===2?.09:.03,m%4===2?.05:.022,"highpass",8200)),v>.3&&(m%4===0&&p(x,.42),m%8===4&&(f(x,.15,.12,"bandpass",1900),f(x,.06,.06,"highpass",4200)),b%4===3&&m>12&&f(x,.08,.04+(m-12)*.02,"bandpass",1500));let k=u[b%4][m];if(v>.6&&k!==null&&b%8<4+(v>.85?4:0)){let F=A(L+N[k%7]%7+(k>6?7:0),2);h("triangle",F,x,M*.85,.06,2600,s,.45),h("sawtooth",F,x,M*.7,.014,1900*E.warm,s,.3,6)}},beat:g=>60/(Md[g]||Md.woods).bpm/4}}var Ho={volume:Ct(mt.get("music")??.5,0,1)},bd=null,Sd=null,il=null,k0=0,sl=0,B0={place:"woods",seed:"",heat:0,muffled:!1};function H0(n){Ho.volume=Ct(n,0,1),mt.set("music",Ho.volume),Sd&&(Sd.gain.value=Ho.volume*1.1)}function $v(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=Bv();if(s){if(bd||(il=s.createBiquadFilter(),il.type="lowpass",il.frequency.value=12e3,Sd=s.createGain(),il.connect(Sd).connect(r),bd=z0(s,il,o),H0(Ho.volume)),B0.muffled!==i&&il.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),B0.place!==n&&(k0=Math.ceil(k0/16)*16),B0={place:n,seed:t,heat:e,muffled:i},a||!Ho.volume||document.hidden||s.state!=="running"){sl=0;return}for(sl<s.currentTime&&(sl=s.currentTime+.05);sl<s.currentTime+.2;)bd.step(k0++,sl,n,t,e),sl+=bd.beat(n)}}function Xv(n){let t=mt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${ni("gas").join(" or ")} just before GO`,drift:`Tap ${ni("drift")[0]}${l?` or ${ni("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${ni("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,P("#tip").textContent=o?i[o]:"",P("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:f}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&f&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,mt.set("learned2",t))},hide:()=>r("")}}var Go=[{title:"Speed up",keys:()=>`Hold ${ni("gas").join(" or ")} to accelerate.`,touch:"Hold Gas to accelerate.",pad:"Hold the right trigger to accelerate.",auto:"Your car accelerates by itself. Just steer.",need:n=>n.speed>24},{title:"Steer",keys:()=>`Steer left with ${ni("left").join(" or ")} and right with ${ni("right").join(" or ")}. Try both.`,touch:"Slide your thumb on the arrows, left and right. Try both.",pad:"Push the left stick left and right. Try both.",need:(n,t)=>t.left>.4&&t.right>.4},{title:"Drift",keys:()=>`Steer and hold ${ni("drift")[0]}. The back of the car slides out.`,touch:"Steer and hold Drift. The back of the car slides out.",pad:"Steer and hold X. The back of the car slides out.",help:()=>`Go faster than ${dr(80)} first, and keep steering the same way.`,need:(n,t)=>t.drift>.5},{title:"Drift boost",all:"Drift until your smoke turns blue, then let go of the steering for a boost.",help:"Keep steering into the slide for a full second before you let go.",need:(n,t)=>t.boost>0},{title:"Nitro",keys:()=>`Drifting fills the nitro bar. It is full now: press ${ni("nitro")[0]}.`,touch:"Drifting fills the nitro bar. It is full now: tap Nitro.",pad:"Drifting fills the nitro bar. It is full now: press LB or RB.",begin:n=>{n.nitro=1},need:(n,t)=>t.nitro>0},{title:"Back on track",keys:()=>`Stuck or facing the wrong way? Press ${ni("reset")[0]}. Try it now.`,touch:"Stuck or facing the wrong way? Tap \u21BA. Try it now.",pad:"Stuck or facing the wrong way? Press Y. Try it now.",need:(n,t)=>t.reset>0}],JA=14,KA=1.3;function qv({done:n,over:t}){let e=-1,i=null,s=0,r="",o=l=>{let c=Go[e],h=c.all||l.auto&&c.auto||c[l.pad?"pad":l.touch?"touch":"keys"];return typeof h=="function"?h():h},a=l=>{e++,i={left:0,right:0,drift:0,boost:0,nitro:0,reset:0,secs:0},Go[e]?.begin?.(l)};return{get at(){return e},steps:Go.length,did(l){i&&i[l]++},update(l,c,h,f){if(e<0&&a(h),e>=Go.length)return;if(s>0)if((s-=l)<=0){if(a(h),e>=Go.length)return t()}else return;i.secs+=l,c.steer>.3&&(i.left+=l),c.steer<-.3&&(i.right+=l),c.drifting&&(i.drift+=l);let p=Go[e],u=p.need(c,i)&&i.secs>1.2,d=u?"Nice!":o(f)+(p.help&&i.secs>JA?" "+(p.help.call?p.help():p.help):"");d!==r&&(r=d,P("#lesson").className=u?"good":"",P("#lessonStep").textContent=`${e+1} of ${Go.length}: ${p.title}`,P("#lessonText").textContent=d),u&&(s=KA,n(e))}}}var jA=8,Yv=Object.keys(Re).slice(0,9),Zv=[["#buildDay",""],["#buildNight","z"],["#buildStorm","s"]],QA={ramp:"#ff8a3d",tunnel:"#9fb0d0",patch:"#c08a55"};function G0(n,t,{wide:e=5,extras:i=!0,room:s=16}={}){let r=n.getContext("2d"),o=n.width,a=n.height,l=[{x:0,y:0,z:i?0:40},{x:0,y:0,z:70},...zf(t).out],c=l.map(v=>v.x),h=l.map(v=>v.z),f=Math.min(...c),p=Math.max(...c),u=Math.min(...h),d=Math.max(...h),y=Math.min((o-s*2)/Math.max(p-f,1),(a-s*2)/Math.max(d-u,1),i?.5:.2),g=v=>o/2-(v.x-(f+p)/2)*y,x=v=>a/2-(v.z-(u+d)/2)*y,_=(v,E,M,m)=>{r.lineWidth=M,r.strokeStyle=m,r.beginPath(),r.moveTo(g(l[v]),x(l[v]));for(let b=v;b<E;b++){let[L,A,N,k]=[l[Math.max(0,b-1)],l[b],l[b+1],l[Math.min(l.length-1,b+2)]];r.bezierCurveTo(g(A)+(g(N)-g(L))/6,x(A)+(x(N)-x(L))/6,g(N)-(g(k)-g(A))/6,x(N)-(x(k)-x(A))/6,g(N),x(N))}r.stroke()};r.clearRect(0,0,o,a),r.lineJoin=r.lineCap="round";let S=l.length-1;_(0,S,e+6,"rgba(8,11,20,.8)"),_(0,S,e,"#ffffff"),i&&([...t].forEach((v,E)=>{let M=QA[os[v].has];M&&_(1+E*3,4+E*3,e,M)}),t.length&&_(S-3,S,e,"#ffd21f"),r.fillStyle="#5ad27a",r.beginPath(),r.arc(g(l[0]),x(l[0]),e+1,0,7),r.fill())}function Jv({race:n,best:t}){let e=String(mt.get("draft")||"").split("."),i=[...e[2]||""].filter((h,f,p)=>os[h]&&!Wa(p.slice(0,f),h)),s=Math.min(8,Math.max(0,Math.floor(+e[0])||0)),r=["s","z"].includes(e[1])?e[1]:"",o=()=>(mt.get("made")||[]).filter(h=>typeof h=="string"&&bs(h)),a=Object.entries(os).map(([h,f])=>{let p=document.createElement("button"),u=document.createElement("span"),d;return f.icon?(d=document.createElement("i"),d.textContent=f.icon):(d=document.createElement("canvas"),d.width=d.height=64,G0(d,h,{wide:7,extras:!1,room:9})),d.ariaHidden="true",u.textContent=f.name,p.type="button",p.append(d,u),p.onclick=()=>{let y=Wa(i,h);if(y){P("#buildInfo").textContent=y;return}i.push(h),l()},[h,p]});P("#pieceList").replaceChildren(...a.map(([,h])=>h)),P("#buildPlace").append(...Yv.map((h,f)=>new Option(`${Re[h].emoji} ${Re[h].label}`,f)));function l(){mt.set("draft",`${s}.${r}.${i.join("")}`),P("#buildPlace").value=s;for(let[u,d]of Zv)P(u).ariaPressed=String(d===r);G0(P("#buildMap"),i.join(""));let h=n_-i.length,f=(i.length*186+230)/1e3;P("#buildMap").ariaLabel=i.length?`Map of your track: ${i.map(u=>os[u].name.toLowerCase()).join(", ")}`:"Map of your track, still empty",P("#buildInfo").textContent=h>0?`${i.length?"":"Start with any piece. "}${h} more piece${h===1?"":"s"} and you can race it.`:`${ls(Nc(s,r,i)).name}: ${cs(f)}, ${i.length} of ${Nm} pieces.`;for(let[u,d]of a)d.ariaDisabled=String(!!Wa(i,u));P("#buildGo").disabled=h>0,P("#buildUndo").disabled=P("#buildClear").disabled=!i.length;let p=o();P("#madeHead").hidden=P("#madeNote").hidden=!p.length,P("#madeList").replaceChildren(...p.map(u=>{let{pieces:d}=bs(u),y=ls(u),g=document.createElement("button"),x=document.createElement("canvas"),_=document.createElement("span"),S=document.createElement("small");return x.width=x.height=96,x.ariaHidden="true",G0(x,d,{wide:4,room:10}),_.textContent=`${Re[y.place].emoji} ${y.name}`,S.textContent=t(u)||"Not finished yet",g.type="button",g.className="trackpick",g.append(x,_," ",S),g.onclick=()=>{c(u),P("#buildGo").focus()},g}))}function c(h){let f=bs(h);f&&(s=f.place,r=f.sky,i=[...f.pieces],l())}P("#buildPlace").onchange=h=>{s=+h.target.value,l()};for(let[h,f]of Zv)P(h).onclick=()=>{r=f,l()};return P("#buildUndo").onclick=()=>{i.pop(),l(),i.length||a[0][1].focus()},P("#buildClear").onclick=()=>{i=[],l(),a[0][1].focus()},P("#buildLuck").onclick=()=>{i=Hf(),s=Math.floor(Math.random()*Yv.length),l()},P("#buildGo").onclick=()=>n(Nc(s,r,i)),{refresh:l,edit:c,offer(h){h.querySelector("optgroup")?.remove();let f=o();if(!f.length)return;let p=document.createElement("optgroup");p.label="Built tracks",h.append(p),p.append(...f.map(u=>{let d=ls(u);return new Option(`${Re[d.place].emoji} ${d.name}${d.storm?", storm":d.night?", night":""}`,u)}))},remember(h){bs(h)&&mt.set("made",[h,...o().filter(f=>f!==h)].slice(0,jA))}}}var t3=2,V0=2,e3=32,n3=4,i3=n=>1.62*.885**(n-1);function Kv(){let n={stage:0,left:n3,metres:0,out:0,id:"",bag:[]};return W0(n),n}function W0(n){n.bag.length||(n.bag=qn.map((e,i)=>i+1).sort(()=>Math.random()-.5)),n.stage++;let t=n.bag.pop();n.id=`tour-${t}${n.stage>3&&Math.random()<.5?"m":""}${n.stage>5&&Math.random()<.5?"s":n.stage>2&&Math.random()<.4?"n":""}`}function $0(n,t,e,i){let s=[t.start,...t.cps,t.finish];return(e.times[s[i+1]]-e.times[s[i]])/e.ease*i3(n.stage)}function wd(n,t){n.left=Math.min(e3,Math.max(0,n.left)+t),n.out=0}var Ed=(n,t,e)=>(n.metres+Math.max(0,Math.min(e,t.finish)-t.start)*t3)/1e3,jv=[330,190,75],Qv=.8;var s3=["Red","Blue","White","Lime"],r3=[5,3,2,1];function t1(n,t){let e=s3.slice(0,n),i=qn.map((r,o)=>`tour-${o+1}`),s=[];for(;s.length<t;)s.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);return{seats:e,tracks:s,race:0,order:[...e],turn:0,runs:[],points:Object.fromEntries(e.map(r=>[r,0]))}}var sh=n=>n.tracks[n.race],ol=n=>n.order[n.turn],rl=n=>[...n.runs].sort((t,e)=>(t.time??1e9)-(e.time??1e9)),rh=n=>rl(n).find(t=>t.time!==null)||null;function e1(n,t){return n.runs.push({seat:ol(n),...t}),n.turn++,n.turn<n.order.length?!1:(rl(n).forEach((e,i)=>{e.got=e.time===null?0:r3[i],n.points[e.seat]+=e.got}),!0)}var X0=n=>n.race===n.tracks.length-1&&n.turn>=n.order.length;function n1(n){n.order=Td(n).map(t=>t.seat),n.race++,n.turn=0,n.runs=[]}var Td=n=>n.seats.map(t=>({seat:t,points:n.points[t]})).sort((t,e)=>e.points-t.points||rl(n).findIndex(i=>i.seat===t.seat)-rl(n).findIndex(i=>i.seat===e.seat));var i1=null;function s1(n,t){let e={},i="",s=0;return function(o=performance.now()){let a=i1=[...navigator.getGamepads?.()||[]].find(Boolean)||null;if(!a)return!1;let l=y=>(a.buttons[y]?.value||0)>.3,c=a.axes[0]||0,h={gas:l(7)||l(0),brake:l(6)||l(1),drift:l(2),left:l(14),right:l(15),axis:Math.abs(c)<.14?0:-Math.sign(c)*Math.min(1,(Math.abs(c)-.14)/.72)**1.25};h.axis!==(e.axis||0)&&(n.axis=h.axis,e.axis=h.axis),delete h.axis;for(let y in h)h[y]!==!!e[y]&&(n[y]=h[y],e[y]=h[y]);for(let[y,g]of[["ok",0],["back",1],["reset",3],["nitro",4],["nitro",5],["pause",9]])l(g)&&!e[g]&&t(y),e[g]=l(g);let f=a.axes[0]||0,p=a.axes[1]||0,u=Math.max(Math.abs(f),Math.abs(p))>.6,d=l(12)?"up":l(13)?"down":l(14)?"left":l(15)?"right":u?Math.abs(p)>=Math.abs(f)?p<0?"up":"down":f<0?"left":"right":"";return d&&(d!==i||o>s)&&(s=o+(d===i?130:380),t(d)),i=d,!0}}function r1(n,t){let e=Math.min(1,n);try{i1?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6})?.catch?.(()=>{})}catch{}}var o3="button, a[href], select, input, textarea";function q0(n,t){let e=[...n.querySelectorAll(o3)].filter(o=>!o.disabled&&o.offsetParent),i=document.activeElement;if(!e.length)return;let s=t==="left"?-1:t==="right"?1:0;if(s&&i.tagName==="SELECT"&&e.includes(i)){let o=i.selectedIndex+s;o>=0&&o<i.options.length&&(i.selectedIndex=o,i.dispatchEvent(new Event("change",{bubbles:!0})));return}if(s&&i.type==="range"&&e.includes(i)){s>0?i.stepUp():i.stepDown();for(let o of["input","change"])i.dispatchEvent(new Event(o,{bubbles:!0}));return}let r=null;if(!e.includes(i))r=e.find(o=>o.classList.contains("primary"))||e[0];else{let o=i.getBoundingClientRect(),a=o.left+o.width/2,l=o.top+o.height/2,c=1e9;for(let h of e){if(h===i)continue;let f=h.getBoundingClientRect(),p=f.left+f.width/2-a,u=f.top+f.height/2-l,d=t==="up"?o.top-f.bottom:t==="down"?f.top-o.bottom:t==="left"?o.left-f.right:f.left-o.right;if(d<-4)continue;let y=s?Math.max(0,Math.abs(u)-(o.height+f.height)/2)*3+Math.abs(u)*.2:Math.max(0,f.left-o.right,o.left-f.right)+Math.abs(p)*.2;d+y<c&&(c=d+y,r=h)}}if(r)r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest"});else if(!s)for(let o of[n,n.firstElementChild])o.scrollBy(0,t==="up"?-160:160)}var al={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ki=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},a3=new vo(-1,1,1,-1,0,1),Y0=class extends _e{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},l3=new Y0,Kr=class{constructor(t){this._mesh=new Kt(l3,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,a3)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ad=class extends Ki{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ti?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=cr.clone(t.uniforms),this.material=new ti({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Kr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var oh=class extends Ki{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Rd=class extends Ki{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Cd=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new wt);this._width=i.width,this._height=i.height,e=new An(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ad(al),this.copyPass.material.blending=rr,this.timer=new pc}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}oh!==void 0&&(o instanceof oh?i=!0:o instanceof Rd&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Id=class extends Ki{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new At}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var o1={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new At(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ll=class n extends Ki{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new wt(t.x,t.y):new wt(256,256),this.clearColor=new At(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new An(r,o,{type:Wn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new An(r,o,{type:Wn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new An(r,o,{type:Wn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=o1;this.highPassUniforms=cr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ti({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new wt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cr.clone(al.uniforms),this.blendMaterial=new ti({uniforms:this.copyUniforms,vertexShader:al.vertexShader,fragmentShader:al.fragmentShader,premultipliedAlpha:!0,blending:Vn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new At,this._oldClearAlpha=1,this._basic=new ve,this._fsQuad=new Kr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new wt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new ti({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new wt(.5,.5)},direction:{value:new wt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ti({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ll.BlurDirectionX=new wt(1,0);ll.BlurDirectionY=new wt(0,1);var ah={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Pd=class extends Ki{constructor(){super(),this.isOutputPass=!0,this.uniforms=cr.clone(ah.uniforms),this.material=new Da({name:ah.name,uniforms:this.uniforms,vertexShader:ah.vertexShader,fragmentShader:ah.fragmentShader}),this._fsQuad=new Kr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},De.getTransfer(this._outputColorSpace)===qe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===So?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_c&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Z0=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],a1=n=>Z0.filter(([t,e],i)=>!i||Z0[i-1][0]!==t||Math.min(n,Z0[i-1][1])!==Math.min(n,e));function l1(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var Ld={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},Vo=["shadows","glow","shake","particles"];function c1(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function h1({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=v=>({level:v,...Ld[v],shake:s}),o=mt.get("gfx"),a=o&&Ld[o.level]&&Vo.every(v=>typeof o[v]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(Vo.map(v=>[v,o[v]]))}:r(c1()),h=null,f=()=>Math.floor(Date.now()/864e5),p=7,u=null;function d(){let v=a1(devicePixelRatio||1),E=mt.get("autogfx"),M=E&&f()-E.day<p?v.findIndex(([L,A])=>L===E.level&&A===E.sharp):-1,m=M>=0?M:v.findIndex(L=>L[0]===c1()),b=([L,A])=>Object.assign(c,r(L),{sharp:A});b(v[m]),u=M>=0&&E.settled?null:l1(v,m,(L,A)=>{b(L),mt.set("autogfx",{level:L[0],sharp:L[1],settled:A,day:f()}),_()})}a||d();let y=null,g=null;function x(){y=new Cd(n,new An(1,1,{type:Wn,samples:4}));let v=new ll(new wt(256,256),.55,.4,1.75),E=v.materialHighPassFilter;E.fragmentShader=E.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),E.fragmentShader=E.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),y.addPass(new Id(t,e)),y.addPass(v),y.addPass(new Pd)}function _(){let v=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(v),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!y&&x(),y&&(y.setPixelRatio(v),y.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",_),_();let S=()=>{l=!0,mt.set("gfx",Object.fromEntries(["level",...Vo].map(v=>[v,c[v]])))};return{settings:c,watch(v){h=v,v(c)},get chosen(){return l},get match(){return Vo.every(v=>v==="shake"||c[v]===Ld[c.level][v])?c.level:""},pick(v){Object.assign(c,Ld[v],{level:v}),S(),_()},toggle(v,E){c[v]=E,S(),_()},automatic(){l=!1,mt.set("gfx",null),mt.set("autogfx",null),d(),_()},report(v){return!l&&!!u?.report(v)},reflections(v){let E=new po,[M,m,b]=v.sky.map(G=>new At(G)),L=new At(v.ground),A=new At,N=new Cn(20,32,24),k=N.attributes.position,F=[];for(let G=0;G<k.count;G++){let R=k.getY(G)/20;R<0?A.copy(L).multiplyScalar(.45):R<.25?A.lerpColors(b,m,R*4):A.lerpColors(m,M,Math.min(1,(R-.25)*2)),F.push(A.r,A.g,A.b)}N.setAttribute("color",new Zt(F,3)),E.add(new Kt(N,new ve({vertexColors:!0,side:In})));let H=(G,R)=>new ve({color:new At(G).multiplyScalar(R)}),K=new Kt(new Cn(2.6,12,8),H(v.sun,6));K.position.set(8,6,16),E.add(K);for(let G of[-12,12]){let R=new Kt(new Rn(.5,1.6,22),H(16777215,2));R.position.set(G,9,0),E.add(R)}let st=new za(n),B=st.fromScene(E,.02);return st.dispose(),E.traverse(G=>{G.geometry?.dispose(),G.material?.dispose()}),g?.dispose(),g=B,g.texture},render(){c.glow?y.render():n.render(t,e)}}}var rn={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},J0={roll:[95,11],pitch:[120,13],heave:[190,13]},Rr;try{Rr=new Uf({canvas:P("#game"),antialias:!0})}catch(n){throw P("#nogl").hidden=!1,n}Rr.shadowMap.enabled=!0;Rr.shadowMap.type=Mo;Rr.toneMapping=So;Rr.toneMappingExposure=1;ur.anisotropy=Rr.capabilities.getMaxAnisotropy();var bn=new po,Ie=new gi(62,1,.5,1600),sg=new lc(14478591,5591103,2.3);bn.add(sg);bn.add(new dc(16765600,.35));var fs=new fc(16763024,3.3);Object.assign(fs.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});fs.shadow.bias=-4e-4;fs.shadow.normalBias=.03;fs.shadow.radius=1.5;bn.add(fs,fs.target);var gn=h1({renderer:Rr,scene:bn,camera:Ie,sun:fs}),Kn=matchMedia("(prefers-reduced-motion: reduce)").matches,E1=kv(P("#map")),h3=y_(P("#tach")),Li=As[mt.get("car")]&&p0(mt.get("car"))?mt.get("car"):"Comet",ii=qs(16777215,!1,Li);ii.rotation.order="YXZ";var T1=qs(16777215,!0);bn.add(ii,T1);var pe=J_(bn),tn=Fv(bn,Ie),Fn={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779,Navy:2307455},dh={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},rg=n=>Cs.find(t=>t.prize===n),Kd=n=>!rg(n)||ko()[rg(n).name]===1,Zs=Fn[mt.get("paint")]&&Kd(mt.get("paint"))?mt.get("paint"):"White",A1=()=>Yc().filter(n=>n.won).length,u3=n=>A1()>=Jr[n].need,pl=Jr[mt.get("pattern")]&&u3(mt.get("pattern"))?mt.get("pattern"):"Plain",ph=Fn[mt.get("second")]&&Kd(mt.get("second"))?mt.get("second"):"Blue",Tr=(n=Fn[Zs],t=pl,e=Fn[ph])=>zc(ii,n,t,e);Tr();var cn={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},og=1/3,Mi=matchMedia("(pointer: coarse)").matches,eo=Xv(Mi),ag=n=>{Mi&&!Kn&&navigator.vibrate?.(n)},Is=mt.get("auto")??Mi,zd=!!mt.get("night"),Hd=mt.get("weather")!==!1,K0=()=>J.roam?J.weather.kind:J.biome.storm,Gd=mt.get("matched")??!0,Vd=mt.get("help")??!0,wr=mt.get("brakeDrift")??!0,ts=b0(location.hash),J=null,kt="menu",yh={boosts:0,crashes:0},w,Ar,Qr,ji,Pe=0,Be=0,Ii=0,Wo=0,lg=0,ci=0,cl=null,Wd=new X,On={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},hl=0,hh=0,uh=0,Fd=0,j0=0,u1=0,Mr=0,fh=0,ml=0,mh=0,f1=0,$d=!1,d1=0,$t=null,qo=null,Sr=new Map,f3=L_(bn,Ie,P("#tags")),Ps=null,se=null,Er=new Map,le=null,R1=()=>!!($t||Ps||se),gh=()=>R1()?[]:pe,Yo=()=>$t?[...$t.peers.values()].filter(n=>n.p&&n.k===J.id):[],cg=0,Tn=(n,t=1.4)=>{P("#msg").textContent=n,lg=t},Zo=n=>"best4."+n;mt.drop(n=>/^best[23]?\./.test(n));var C1=[-1.05,1.05],xg=(n=!!J.night)=>{for(let t of pe)Xf(t.car,n&&!J.roam);for(let t of Sr.values())Xf(t,n)};function jd(n){let t=n.startsWith("roam")&&zd;if(J?.id===n&&!!J.night===t)return;J=n.startsWith("roam")?I_(bn,J,n,i=>tn.air(i),pe,t):g_(bn,n,J),tn.air(Gf[J.biome.storm]||J.biome.air),J.roam&&(J.weather.on=Hd),J.roam||K_(pe,J);for(let i of pe)i.car.visible=!J.roam&&!$t&&!se,i.car.scale.setScalar(1);document.body.classList.toggle("roam",!!J.roam),E1.load(J),fs.color.set(J.biome.light),sg.color.set(J.biome.fill[0]),sg.groundColor.set(J.biome.fill[1]),fs.intensity=3.3*(J.biome.dim||1);let e=qo=gn.reflections(J.biome);for(let i of Sr.values())sp(i,e);for(let i of[ii,...pe.map(s=>s.car)])for(let s of i.userData.shiny)s.envMap=e,s.envMapIntensity=.95,s.needsUpdate=!0;Co.envMap=e,Co.needsUpdate=!0,J.wet&&(J.wet.envMap=e,J.wet.envMapIntensity=.8),I1(gn.settings),xg()}function I1({detail:n}){J&&(J.extra.visible=n);for(let t of[ii,...pe.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}gn.watch(I1);function no(n){let t=J.S[n];w={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in On)On[e]=0;mh=0,Wd.set(w.x-t.t.x*9,w.y+4.2,w.z-t.t.z*9),Mr=w.h,fh=0,hl=w.y,hh=uh=Fd=0}var Te=null,Mh=ov(bn),Pi=null;function d3(){let n=ts?.id===J.id?ts.ghost:null,t=Object.keys(As)[n?.car],e=Object.keys(Fn)[n?.paint];Pi&&(bn.remove(Pi.car),Pi=null);let i=t&&e&&l0(n.run,ts.time,J);i&&(Pi={path:i,colour:e,car:qs(Fn[e],!0,t)},bn.add(Pi.car))}function Sn(n){yd(),jd(n),xg(),Te&&n!==ad(Te)&&(Te=null),n.startsWith("made-")&&!Te&&op.remember(n),se&&n!==sh(se)&&bg(),le&&n!==le.id&&(le=null),n!==ke.map&&Rg();for(let t of pe)t.form=Te?tv(Te,t):1;!Te&&!le&&!J.roam&&Gd&&j_(pe,mt.get("pace")??1.2,mt.get(Zo(n))?.time),Mh.hide(),d3(),Ml(),fg++,P1(n==="lesson"),ji=J.roam||le?null:se?rh(se):mt.get(Zo(n)),yh={boosts:0,crashes:0},P("#split").textContent="",Ar=[],ep=[],_g=[],Qr=[],Pe=0,Be=J.roam||Ps||le?.stage>1?0:3,Ii=0,Wo=J.start,cl=null,ci=0,no(J.roam?0:J.start-3),tn.clear(),J.roam||sd(pe,J,0),Sh(),Gi=0;for(let t of pe)J.roam||(t.car.visible=!R1()),t.ahead=!1;kt="race",Ze(null),P("#where").textContent=J.roam?"":(Te?`Race ${Te.race+1} of ${Oo(Te).tracks.length}: `:se?`${ol(se)}'s turn: `:"")+J.name+tp(J),J.roam?(J.moved(),Tn("Find the gold wheels",2.2)):le?.stage>1?Tn(`Stage ${le.stage}`,1.6):Ps||Tn("3",1),le&&S3(),Ce(440)}function P1(n){document.body.classList.toggle("lesson",n),Ps=n?qv({done:()=>{Ce(660,.12),Ce(880,.25)},over:()=>{mt.set("lesson",!0),io(),Ze("taught")}}):null}function p3(){let n=Math.hypot(w.vx,w.vz),{nitro:t}=w;no(J.start),Object.assign(w,{vx:Math.sin(w.h)*n,vz:Math.cos(w.h)*n,nitro:t}),Ii=0,Wo=J.start,Ar=[],ep=[],Pe=0,Tn("Round again",1)}function yg(n,t,e){let{nitro:i}=w;no(0),Object.assign(w,{x:n,z:t,h:e,nitro:i}),Mr=e,Wd.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),J.moved(),tn.clear()}function Qd(){let{nitro:n,x:t,z:e}=w;if(J.roam){let i=J.nearestRoad(t,e);yg(i.x,i.z,i.h)}else no(Wo);w.nitro=n,Ps?.did("reset"),Ce(220),Tn(J.roam?"Back on the road":"Back to checkpoint")}var hs=(n,t="")=>{w.boost=Math.max(w.boost,n),w.punch=1,t&&Tn(t,.9),p1[t]&&nn(p1[t]),zv()},p1={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function bh(){if(!(kt!=="race"||Be>0)){if(w.nitro<og-.001){Tn("DRIFT TO FILL NITRO",.7),Ce(150,.08);return}w.nitro=Math.max(0,w.nitro-og),eo.learn("nitro"),Ps?.did("nitro"),hs(Math.min(2.6,Math.max(0,w.boost)+1.3),"NITRO")}}function Dd(n){let t=w.charge;w.drifting=!1,w.charge=0,w.latch=0,!(!n||t<rn.longDrift)&&(eo.learn("drift"),Ps?.did("boost"),yh.boosts++,t>2.4?hs(1.7,"MEGA BOOST"):t>1.7?hs(1.2,"SUPER BOOST"):hs(.8,"BOOST"))}function Sh(){for(let n of J.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(J.S[n.i].t.x,J.S[n.i].t.z),0)}var Gi=0,L1=()=>1+(se?se.runs.filter(n=>Ii&&n.splits?.[Ii-1]<Qr[Ii-1]).length:$t?Yo().filter(n=>n.p[6]>w.i).length:pe.filter(n=>n.i>w.i).length),gl=n=>n+(["th","st","nd","rd"][n]||"th");function m3(){if($t)return"";if(le)return cs(Ed(le,J,w.i));if(se){let i=rh(se);return i?`${i.seat}: ${Jn(i.time)}`:""}let n=pe.filter(i=>i.i>w.i).sort((i,s)=>i.i-s.i)[0],t=n||[...pe].sort((i,s)=>s.i-i.i)[0],e=(Math.abs(t.clock-t.times[w.i])/t.form).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function Q0(n,t,e,[i,s],r){On[t]+=((e-On[n])*i-On[t]*(Kn?2*Math.sqrt(i):s))*r,On[n]+=On[t]*r}function D1(n,t,e){if(J.roam&&w.vy>2&&w.y+w.vy*n>t+.008||w.y>t+.25||w.air&&w.y+w.vy*n>t){w.air=!0,w.airTime+=n,w.vy-=(J.biome.gravity||30)*n,w.y=Math.max(t,w.y+w.vy*n);return}if(w.air&&w.airTime>.25){if(gn.settings.particles)for(let s=0;s<10;s++)tn.spark(w.x,w.y+.2,w.z,w.vx*.6,w.vz*.6);Ce(90,.2),ci=.35,On.yV-=Math.min(3.4,-w.vy*.22),On.pitchV+=Math.min(.7,-w.vy*.05),Math.abs(Ae(w.h,e))<.25&&w.airTime>.45&&hs(.6,"CLEAN LANDING")}w.air=!1,w.airTime=0,w.vy=Ct((t-w.y)/n,-20,15),w.y=t}function N1(n){Q0("roll","rollV",Ct(w.latG/42,-1,1)*.085,J0.roll,n),Q0("pitch","pitchV",-Ct(w.longG/36,-1,1)*.065,J0.pitch,n),Q0("y","yV",w.air?.06:-Math.min(.05,Math.abs(w.longG)*.0012),J0.heave,n)}function g3(n,t,e,i,s){let r=Math.sin(n.h)*n.v,o=Math.cos(n.h)*n.v,a=w.vx-r,l=w.vz-o,c=Math.hypot(a,l);if(c>12&&n.calm>1.5)return;let h=c>8?-(a*t+l*e)/c:0,f=t,p=e;if(h>.7){let u=a*e-l*t>0?1:-1,d=a/c,y=l/c;f=y*u*2.2,p=-d*u*2.2,t=-d*.7+y*u*.714,e=-y*.7-d*u*.714}w.vx=a,w.vz=l,s(t,e,i),w.vx+=r,w.vz+=o,J.traffic.bump(n,f,p)}function x3(n,t){let e=(o,a,l)=>{w.x+=o*l,w.z+=a*l;let c=w.vx*o+w.vz*a;if(c>=0)return;let h=Math.hypot(w.vx,w.vz);w.vx-=o*c,w.vz-=a*c;let f=Math.hypot(w.vx,w.vz),p=h*(1-Ct((-c-4)/80,0,.35));f>1&&f<p&&(w.vx*=p/f,w.vz*=p/f),(t||h>8)&&(w.h+=Math.sign(Ae(w.h,Math.atan2(f>1?w.vx:a,f>1?w.vz:-o)))*3*n),-c>9&&w.scrape<=0&&(Ce(110,.12),ci=Math.min(.5,-c/40),w.scrape=.25)};for(let o of J.near(w.x,w.z)){let a=w.x-o.x,l=w.z-o.z,c=Math.hypot(a,l),h=o.r+1.1;if(c<h&&c>.01&&w.y<2.5){if(!o.car){e(a/c,l/c,h-c);continue}g3(o.car,a/c,l/c,h-c,e)}}let i=Math.hypot(w.x,w.z);i>J.edge&&e(-w.x/i,-w.z/i,i-J.edge),D1(n,J.heightAt(w.x,w.z),Math.atan2(w.vx,w.vz)),N1(n);let s=J.update(w,n,ke.on),r=J.fallen();if(r&&(nn("smash",r),Hv(r),ci=Math.max(ci,.12),gn.settings.particles))for(let o=0;o<4;o++)tn.spark(w.x+Math.sin(w.h)*2,w.y+.8,w.z+Math.cos(w.h)*2,w.vx*.7,w.vz*.7);s?.nitro&&(w.nitro=Math.min(1,w.nitro+s.nitro)),s?.strike&&(nn("strike"),Gi=1.2),s?.near?hs(.45,"NEAR MISS"):s&&(s.text&&Tn(s.text,s.secs),s.more&&us(s.more),s.tone&&Ce(s.tone,.2),s.medal&&nn("events"),s.won&&(nn("duels"),Gi=1.2,hs(1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>Ce(o,.18),120+a*110))),s.fresh&&(s.medal===3&&(Gi=1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>Ce(o,.18),120+a*110)))),w.wrong=0}function U1(n){if(Be>0){let G=cn.gas||Is&&Mi&&cn.drift;G&&cl===null&&(cl=Be),G||(cl=null);let R=Math.ceil(Be);Be-=n,Math.ceil(Be)<R&&(Tn(Be>0?String(Math.ceil(Be)):"GO",.8),Ce(Be>0?440:880,.25),Be<=0&&cl!==null&&cl<.7&&(hs(1.1,"PERFECT START"),eo.learn("start")));return}if(Pe+=n,w.hurt-=n,w.boost-=n,w.scrape-=n,w.tap-=n,w.punch=Math.max(0,w.punch-n*2.5),le&&(le.left-=n)<=0){if(le.out||(Tn("TIME'S UP",2),Ce(196,.5,.1),w.boost=0),le.out+=n,le.out>7||le.out>1&&Math.hypot(w.vx,w.vz)<4)return E3()}else le&&le.left<5&&Math.ceil(le.left)!==Math.ceil(le.left+n)&&Ce(620,.08);let t=!(le?.left<=0)&&(cn.gas||Is&&!cn.brake);J.roam&&J.surface(w);let{S:e,biome:i,roam:s}=J,r=e[w.i],o=Math.sin(w.h),a=Math.cos(w.h),l=w.vx*o+w.vz*a,c=w.vx*a-w.vz*o,h=Math.hypot(w.vx,w.vz),f=Math.atan2(w.vx,w.vz),p=w.boost>0,u=w.draft>.3,d=As[Li],y=rn.top+d.top+(p?rn.boostExtra:0)+(u?6:0)+qd,g=Ct((cn.left?1:0)-(cn.right?1:0)+(cn.axis||0),-1,1),x=Math.abs(g)>.2?Math.sign(g):0;if(w.steer+=(g-w.steer)*Math.min(1,n*10),w.air)w.yaw=w.steer*.7,w.lead=0,w.h+=w.yaw*n;else{if(!w.drifting&&(cn.drift||cn.brake&&wr||w.tap>0)&&x!==0&&l>rn.driftFrom&&(w.drifting=!0,w.latch=x,w.kick=.16,w.loose=0,w.charge=0),w.drifting&&(cn.drift&&x!==0&&(w.latch=x),w.loose=x===w.latch||cn.drift?0:w.loose+n,l<14?Dd(!1):w.loose>(x===-w.latch?.12:.25)&&Dd(!0)),w.drifting&&Math.abs(w.steer)>.3){let dt=n*(.6+.4*Math.abs(w.steer)),ot=w.charge;w.charge+=dt,w.nitro=Math.min(1,w.nitro+dt*rn.fill*(d.fill||1)),ot<rn.longDrift&&w.charge>=rn.longDrift&&Ce(990,.09,.05)}let G=w.drifting;t&&(l<-.5?l+=rn.brake*n:l+=(rn.accel*d.accel*(1-Ct(l/y,0,1)**2.2)+1)*n),p&&l<y&&(l=Math.min(y,l+30*n)),u&&t&&(l+=7*n),cn.brake&&(l-=(l>1?G?9:rn.brake:l>-12?14:0)*n),!t&&!cn.brake&&(l-=l*.45*n),l>y&&(l-=(l-y)*1.6*n),r.patch&&i.patchName!=="ice"&&!p&&(l-=l*.22*n),s||(l-=(e[Math.min(J.n,w.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[w.i].t.x*o+e[w.i].t.z*a));let R=r.patch?i.grip*d.loose:rn.grip*d.grip*(i.slick||1);G&&(R=Math.min(R,rn.driftGrip));let U=c*(1-Math.exp(-R*n));if(c-=U,G){let dt=Math.max(0,l)*Math.tan(rn.slip),ot=Math.abs(c)-dt;ot>0&&(c=Math.sign(c)*dt,U+=Math.sign(U)*ot),l+=Math.abs(U)*.55}let D=Ct(l/12,-1,1);t&&l>=-.5&&D<.4&&(D=.4);let V=w.steer*(G?rn.driftTurn:rn.turn)*D/(1+Math.max(0,l-24)*.013);if(w.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,G&&(s||(V+=(e[Math.min(J.n,w.i+6)].curve*Math.max(0,l)-V)*rn.assist),V-=Math.sign(w.lead)*Math.max(0,Math.abs(w.lead)-.3)*rn.steady),Vd&&!s&&!G){let dt=e[Math.min(J.n,w.i+5)].t,ot=Ae(Math.atan2(dt.x,dt.z),w.h);Math.sign(ot)===Math.sign(V)&&Math.abs(ot)<1.5&&(V*=Ct(1-(Math.abs(ot)-.22)/.3,0,1))}let it=Ue(rn.turnInSlow,rn.turnInFast,Ct(Math.abs(l)/rn.top,0,1));w.yaw+=(V-w.yaw)*(1-Math.exp(-it*n));let Y=w.yaw;G&&w.kick>0&&(Y+=w.latch*rn.kick,w.kick-=n);let nt=Ae(Math.atan2(r.t.x,r.t.z),w.h);!s&&G&&Math.abs(nt)>1.05&&Math.sign(Y)===Math.sign(nt)&&(Y=w.yaw=0),w.h+=Y*n}w.vx=o*l+a*c,w.vz=a*l-o*c,w.x+=w.vx*n,w.z+=w.vz*n;let _=Math.hypot(w.vx,w.vz),S=w.air||Be>0?0:Ct((_-h)/n,-45,45),v=w.air||h<3?0:Ct(_*Ae(f,Math.atan2(w.vx,w.vz))/n,-45,45);if(w.longG+=(S-w.longG)*Math.min(1,n*14),w.latG+=(v-w.latG)*Math.min(1,n*14),s)return x3(n,t);let E=w.i,M=1/0;for(let G=Math.max(0,w.i-8);G<=Math.min(J.n,w.i+12);G++){let R=(e[G].pos.x-w.x)**2+(e[G].pos.z-w.z)**2;R<M&&(M=R,E=G)}w.i=E;let m=e[E],b=Math.atan2(m.t.x,m.t.z),L=(w.x-m.pos.x)*m.r.x+(w.z-m.pos.z)*m.r.z,A=(w.x-m.pos.x)*m.t.x+(w.z-m.pos.z)*m.t.z,N=he-.55;if(w.rub=Math.max(0,w.rub-n*.8),Math.abs(L)>N){let G=Math.sign(L),R=L-G*N;w.x-=m.r.x*R,w.z-=m.r.z*R;let U=w.vx*m.r.x+w.vz*m.r.z;if(U*G>0){let D=Math.hypot(w.vx,w.vz),V=Math.abs(U),it=w.vx*m.t.x+w.vz*m.t.z,Y=Math.sign(it)||(Math.cos(Ae(w.h,b))<0?-1:1);it=Y*Math.max(Math.abs(it),D*(1-Ct((V-4)/80,0,rn.railHit))),w.rub=Math.min(1,w.rub+n*2.6),it-=Y*Math.max(0,Math.abs(it)-rn.railSpeed)*w.rub**1.5*rn.railDrag*n,w.vx=m.t.x*it,w.vz=m.t.z*it;let nt=b+(Y<0&&D>12?Math.PI:0),dt=Ae(w.h,nt),ot=G*(Math.sin(w.h)*m.r.x+Math.cos(w.h)*m.r.z)>.05;V>7&&ot?w.h+=dt*.7:(ot||D<8)&&(t||D>8)&&(w.h+=Math.sign(dt)*Math.min(Math.abs(dt),2.8*n)),V>9&&w.scrape<=0&&(Ce(110,.12),ci=Math.min(.5,V/40)),V>22&&w.drifting&&Dd(!1)}Math.hypot(w.vx,w.vz)>8&&(w.scrape=.12,gn.settings.particles&&Math.random()<n*90&&tn.spark(w.x+m.r.x*G*.9,w.y+.5,w.z+m.r.z*G*.9,w.vx*.5,w.vz*.5)),L=G*N}if(E===0&&A<0){w.x-=m.t.x*A,w.z-=m.t.z*A,w.vx=w.vz=0;let G=Ae(w.h,b);t&&(w.h+=Math.sign(G)*Math.min(Math.abs(G),2.8*n))}let k=e[Ct(E+(A>=0?1:-1),0,J.n)],F=Ct(Math.abs(A)/mn,0,1),H=(Math.abs(k.lift-m.lift)>1?m.y:m.y+(k.y-m.y)*F)+Yn({bank:m.bank+(k.bank-m.bank)*F},L);D1(n,H,b),N1(n);for(let G of J.pads)!w.air&&Math.hypot(G.x-w.x,G.z-w.z)<3&&w.boost<.9&&hs(1.1,"BOOST PAD");for(let G of J.hazards){let R=Math.hypot(G.x-w.x,G.z-w.z),U=w.y-G.y<1.6;if(!G.hit&&U&&R<2.3){G.hit=!0,G.fly={x:w.vx*.7,y:9,z:w.vz*.7},_g.push({at:Pe,hz:G,fly:{...G.fly}});let D=As[Li].tough?.85:.55;w.vx*=D,w.vz*=D,w.hurt=1,w.boost=0,Dd(!1),ci=.6,yh.crashes++,Tn("CRASH!"),Ce(70,.35,.14),ag(60)}else if(!G.hit&&!G.passed&&w.i>G.i&&(G.passed=!0,U&&R<4.2&&Math.hypot(w.vx,w.vz)>30&&(hs(.45,"NEAR MISS"),gn.settings.particles)))for(let D=0;D<9;D++)tn.spark((w.x+G.x)/2,w.y+.5+Math.random(),(w.z+G.z)/2,w.vx*.7,w.vz*.7)}sd(pe,J,n,w.i,$t?null:w);for(let G of gh())G.i>w.i+2?G.ahead=!0:G.ahead&&w.i>G.i+2&&(G.ahead=!1,nn("passed"),le&&wd(le,V0),Tn(le?`Passed ${G.name}  +${V0} s`:`Passed ${G.name}!`,.9),Ce(600,.12));let K=!1;for(let G of gh()){let R=(G.x-w.x)*o+(G.z-w.z)*a,U=Math.abs((G.x-w.x)*a-(G.z-w.z)*o);R>3&&R<18&&U<2.2&&l>30&&(K=!0)}let st=w.draft;w.draft=K?w.draft+n:Math.max(0,w.draft-n*2),st<=.3&&w.draft>.3&&Tn("SLIPSTREAM",.8),w.draft>1.6&&(hs(.9,"SLINGSHOT"),w.draft=0);for(let G of gh()){let R=w.x-G.x,U=w.z-G.z,D=Math.hypot(R,U);if(D<2.5&&D>.01&&Math.abs(w.y-G.car.position.y)<2){let V=(2.5-D)*.5;w.x+=R/D*V,w.z+=U/D*V,ci=Math.max(ci,.12)}}if(Ps){if(E>=J.cps[Ii]&&(Wo=J.cps[Ii++]),Ps.update(n,{speed:Math.hypot(w.vx,w.vz),steer:w.steer,drifting:w.drifting},w,{touch:Mi,auto:Is,pad:$d}),kt!=="race")return}else if(Ii<J.cps.length&&E>=J.cps[Ii]){if(le){Wo=J.cps[Ii++],Qr.push(Pe);let D=$0(le,J,pe[0],Ii);wd(le,D),Tn(`Checkpoint  +${D.toFixed(0)} s`),Ce(780);return}Wo=J.cps[Ii];let G=ji?.splits?.[Ii];Qr.push(Pe),Ii++,Tn(`Checkpoint ${Ii} \xB7 ${gl(L1())}`);let R=Pe-(G||pe[0].times[Wo]),U=R<0;if(P("#split").textContent=`${U?"\u2212":"+"}${Math.abs(R).toFixed(2)}`,!G){let D=document.createElement("span");D.textContent=" to gold",P("#split").append(D)}P("#split").className=U?"gain":"loss",cg=3,Ce(U?780:560)}w.wrong=Math.abs(Ae(w.h,b))>2&&Math.hypot(w.vx,w.vz)>3?w.wrong+n:0,w.wrong>1&&Tn(Mi?"WRONG WAY":`WRONG WAY  (${ni("reset")[0]} to reset)`,.3);let B=Math.floor(Pe*20);for(;Ar.length<=B;)Ar.push([+w.x.toFixed(2),+w.y.toFixed(2),+w.z.toFixed(2),+Eg().toFixed(3)]),ep.push(hv(w,On,pe));E>=J.finish&&(Ps?p3():y3())}var tp=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:n.biome.night?", night \u{1F319}":""),wh="",Xd="";function y3(){if(se)return W1(Pe);if(le)return w3();kt="done",np=1.5;let n=!ji||Pe<ji.time,t=1+($t?Yo().filter(d=>d.time&&d.timeOn===J.id&&d.time<Pe).length:pe.filter(d=>d.i>=J.finish).length);n&&mt.set(Zo(J.id),{time:Pe,splits:Qr,path:Ar});let e=pe.find(d=>Pe<=d.finishTime)?.medal,i=Ct(Pe/pe[2].finishTime,.6,1.6),s=mt.get("pace");mt.set("pace",+(s?Ue(s,i,.4):i).toFixed(3)),Y_(e,J.id),nn("races"),nn("in-"+J.biomeName),t===1&&nn("wins"),e&&nn("medals"),e==="Gold"&&nn("golds"),yh.crashes||nn("clean"),J.biome.storm&&nn("storm"),J.mirror&&nn("mirror"),J.id===li()&&(nn("daily"),mt.get("streak")?.day!==li()&&nn("days"));let r=[...pe].reverse().find(d=>d.finishTime<Pe);Gi=1.6,P("#resTitle").textContent=e&&!Te?`${e} medal, ${gl(t)} place`:`${gl(t)} place`,P("#resTime").textContent=Jn(Pe);let o=ji&&Math.abs(Pe-ji.time)<.005;P("#resNote").textContent=o?`Exactly your best (${Jn(ji.time)})`:n?ji?`New best, ${(ji.time-Pe).toFixed(2)} s faster`:"First finish on this track":`+${(Pe-ji.time).toFixed(2)} s off your best (${Jn(ji.time)})`,P("#resGoal").textContent=r?`Only ${(Pe-r.finishTime).toFixed(2)} s off the ${r.medal.toLowerCase()} time`:"You beat the gold time",P("#resMedals").replaceChildren(...pe.map(d=>$1(d,Pe<=d.finishTime,`${d.medal}
${Jn(d.finishTime)}`)));let a=Rv(Qr,Pe,pe,[...J.cps,J.finish]);P("#resPace").textContent=a.map(d=>Qa[d]).join(" "),P("#resPace").ariaLabel="Pace, part by part: "+a.map(d=>d.toLowerCase()||"slower than bronze").join(", "),P("#resWhere").textContent=`${Re[J.biomeName].emoji} ${J.name}${tp(J)}`,Te&&ev(Te,[{name:Fo,at:Pe},...pe.map(d=>({name:d.name,at:Pe+(d.finishTime-d.clock)/d.form}))].sort((d,y)=>d.at-y.at).map(d=>d.name)),M3(),F1();let l=Av(Qr,Pe,ji);P("#resSplits").replaceChildren(...l.map((d,y)=>{let g=document.createElement("li"),x=Math.abs(d)<.005;return g.className=x?"":d<0?"gain":"loss",g.textContent=`Part ${y+1}
${x?"even":(d<0?"\u2212":"+")+Math.abs(d).toFixed(2)}`,g})),P("#resSplits").hidden=!l.length;let c=J.id.startsWith("made-")&&!Te;P("#rebuild").hidden=!c,c&&nn("built");let h=J.id===li()?Tv():0;P("#resStreak").textContent=h>1?`${h} days in a row on the daily track`:"";let f=ts?.id===J.id?Pe-ts.time:null;P("#resChallenge").textContent=f===null?"":f<0?`You beat their time by ${(-f).toFixed(2)} s. Send it back!`:`${f.toFixed(2)} s behind the time you were sent`;let p=fd(J.id,Pe);wh=Cv({game:Zi.gameName,id:J.id,name:J.name,emoji:J.biome.emoji,time:Pe,medal:e,place:gl(t),pace:a,...yh,days:h,link:p});let u=(d,y)=>Object.keys(d).indexOf(y).toString(36);Xd=J.id&&fd(J.id,Pe,`${u(As,Li)}${u(Fn,Zs)}${a0(Ar,Pe,J)}`),P("#shareGhost").textContent="Send my ghost",P("#shareGhost").hidden=!Xd,P("#share").textContent="Share result",$t&&$t.done(J.id,+Pe.toFixed(2)),dg(),Ze("results"),[523,659,784].forEach((d,y)=>setTimeout(()=>Ce(d,.2),y*130))}var tg=0,Nd=0,m1=0;function O1(n){if(kt!=="race"||Be>0)return;let t=Math.hypot(w.vx,w.vz),e=t*n/1e3;if(nn("km",e),nn("secs",n),J.roam&&nn("roamKm",e),Bo("top",t*3.6),w.drifting&&!w.air?(tg+=n,nn("drift",n),Bo("longDrift",tg)):w.drifting||(tg=0),w.air?(Nd+=n,Nd>.25&&nn("air",n),Bo("longAir",Nd)):Nd=0,(m1-=n)<0){m1=1;for(let i of T0())us(`\u2B50 Goal done: ${i.text}`,!0)}}var hg=0,us=(n,t=!1)=>{P("#toast").textContent=n,hg=4,t&&Ce(1040,.18,.05)};function F1(n="#resNews"){let t=[...T0().map(e=>`\u2B50 Goal done: ${e.text}`),...A0().map(e=>`${e.icon} New badge: ${e.name}`)];P(n).replaceChildren(...t.map(e=>{let i=document.createElement("li");return i.textContent=e,i})),P(n).hidden=!t.length,_r()}var Mn="",ep=[],_g=[],jr=null,np=0,Ye=uv(Ie);Kn&&(Ye.shot="Chase");var k1=0;function B1(n,t={path:Ar,tape:ep,hits:_g,time:Pe}){if(n!=="photo"&&!jr){if(t.path.length<40)return;k1=t.time,jr={car:{...w},clocks:pe.map(e=>e.clock),aside:pe.map(e=>e.dodge)},Ye.load({track:J,...t}),tn.clear(),Sh(),Gi=0}Mn=n}function Ml(){jr&&(Object.assign(w,jr.car),pe.forEach((n,t)=>{n.clock=jr.clocks[t],n.dodge=jr.aside[t],J.roam||Hc(n,J)}),tn.clear()),Mn="",jr=null,Ye.paused=!1}function _3(n){Ye.play(n)&&(tn.clear(),Sh());let t=Ye.pose(w,On);pe.forEach((e,i)=>{e.clock=t?t[i]:Ye.time,e.dodge=t?t[i+pe.length]:0,Hc(e,J)});for(let{hz:e,fly:i}of Ye.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});Mn==="watch"&&document.activeElement!==P("#filmAt")&&(P("#filmAt").value=Ye.time),P("#filmTime").textContent=Jn(Ye.time)}function vg(n,t){B1(n,t),Mn===n&&(P("#film").dataset.how=n,P("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",P("#filmAt").max=Ye.length,P("#filmNote").textContent="Drag the picture to look around",Eh(),Ze("film"))}function Mg(){if(Mn==="photo")return Mn="",Ze("pause");if(kt==="menu")return io(),oM(),Ze("records");Kn||$t||se?Ml():Mn="back",Ze("results")}function Eh(){P("#filmPlay").textContent=Ye.paused?"Play":"Pause",P("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[Ye.speed]}`,P("#filmShot").textContent=`Camera: ${Ye.shot}`}var v3=()=>{Mn==="watch"&&Ye.shot!=="Free"&&(Ye.shot="Free",Ye.free.yaw=Math.atan2(Ie.position.x-w.x,Ie.position.z-w.z),Eh())},kd=(n,t,e=1)=>{v3();let i=Ye.free;i.yaw+=n,i.up=Ct(i.up+t,.02,1.45),i.far=Ct(i.far*e,3.6,40)};function M3(){P("#resCup").hidden=!Te,P("#again").textContent=Te?Ja(Te)?"To the podium":"Next race":"Race again",Te&&(P("#resCupName").textContent=`${Oo(Te).name}, ${Ja(Te)?"final points":`after race ${Te.race} of ${Oo(Te).tracks.length}`}`,P("#resCupList").replaceChildren(...y0(Te).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===Fo&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function z1(n){let t=ld();if($t){P("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Te=t?.k===n?t:x0(n,P("#cupLevel").value),Sn(ad(Te))}function b3(){let n=y0(Te),t=1+n.findIndex(l=>l.name===Fo),{name:e,prize:i}=Oo(Te),s=ko()[e]===1,r=Te.k===Rs;Ml();let o=nv(Te,t);o&&nn("stars",Vc),mt.set("cupLevel",Te.level),xg(!1),kt="podium";let a=Mh.show(J,n.map(l=>l.name===Fo?{me:!0}:{car:pe.find(c=>c.name===l.name).car}));Object.assign(w,{x:a.x,y:a.y,z:a.z,h:a.h,i:J.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),ml=0;for(let l in On)On[l]=0;tn.clear(),Gi=t<4?6:0,P("#podTitle").textContent=`${rd[t]||"\u{1F3C1}"} ${gl(t)} in the ${e}`,P("#podText").textContent=r?o?`You won this week's cup and earned ${Vc} stars for wheel colours. New tracks come on Monday.`:t===1?`You won it again, on ${Te.level}.`:`Win it to earn ${Vc} stars. ${n[0].name} took it this time. The tracks stay until Monday.`:t===1?s?`You won it again, on ${Te.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,P("#podList").replaceChildren(...n.map(l=>{let c=document.createElement("li"),h=document.createElement("b");return l.name===Fo&&(c.className="you"),h.textContent=l.points,c.append(l.name+" ",h),c})),P("#podAgain").onclick=(l=>()=>z1(l))(Te.k),Te=null,Q1(),Ze("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((l,c)=>setTimeout(()=>Ce(l,.3),c*170))}function H1(){P("#cupList").replaceChildren(...sv(z1)),P("#cupLevel").value=Wc[mt.get("cupLevel")]?mt.get("cupLevel"):"Normal",P("#cupNote").textContent=ld()?"You can carry on with the cup you started. Starting another one replaces it.":""}function ip(){$t&&Ag(),le=Kv(),Sn(le.id)}function S3(){pe.forEach((n,t)=>{n.form=Qv,n.clock=n.times[Math.min(J.finish,J.start+jv[t])],Hc(n,J),n.ahead=!0}),wd(le,$0(le,J,pe[0],0))}function w3(){let n=Math.hypot(w.vx,w.vz),{nitro:t}=w;le.metres=Ed(le,J,J.finish)*1e3,W0(le),Sn(le.id),no(J.start),Object.assign(w,{vx:Math.sin(w.h)*n,vz:Math.cos(w.h)*n,nitro:t}),nn("races"),Ce(660,.12),setTimeout(()=>Ce(880,.2),120)}function E3(){let n=Ed(le,J,w.i),t=Ne("marathonKm"),e=n>t;Bo("marathonKm",n),Bo("marathonStage",le.stage),kt="done",np=1e9,e&&(Gi=1.6),P("#overKm").textContent=cs(n,2),P("#overStage").textContent=`You reached stage ${le.stage}, ${J.name}.`,P("#overBest").textContent=e?t?`New best, ${cs(n-t,2)} further`:"Your first marathon. Now try to beat it.":`Your best is ${cs(t,2)}, on stage ${Ne("marathonStage")}.`,wh=`${Zi.gameName} marathon: ${cs(n,2)}, stage ${le.stage}
How far can you get?
${fd("",0).split("#")[0]}`,P("#overShare").textContent="Share result",F1("#overNews"),Ze("over"),[523,440,392].forEach((i,s)=>setTimeout(()=>Ce(i,.25),s*150))}function G1(n,t){bg(),io(),se=t1(n,t),w0(!0);for(let e of se.seats){let i=qs(Fn[e],!0,Li);i.visible=!1,bn.add(i),Er.set(e,i)}P("#restart").textContent="Skip this turn",Sg("Get ready")}function bg(){if(se){se=null,w0(!1);for(let n of Er.values())bn.remove(n);Er.clear(),P("#restart").textContent="Restart",P("#podDone").hidden=!1,Tr()}}function Sg(n){let t=ol(se);if(Tr(Fn[t],"Plain"),J.id!==sh(se)){jd(sh(se)),no(J.start-3),Pe=0,tn.clear(),kt="menu";for(let e of pe)e.car.visible=!1}P("#turnTitle").textContent=`${t}, it's your turn`,P("#turnNews").textContent=n,P("#turnTrack").textContent=`${J.biome.emoji||Re[J.biomeName].emoji} ${J.name}, track ${se.race+1} of ${se.tracks.length}`,V1(),P("#turnGo").textContent=`Start ${t}'s turn`,Ze("turns")}function V1(){let n=(e,i,s="")=>{let r=document.createElement("li"),o=document.createElement("b");return o.textContent=i,r.append(e+s+" ",o),r};P("#turnTimes").replaceChildren(...rl(se).map(e=>n(e.seat,e.time===null?"skipped":Jn(e.time),e.got===void 0?"":` (+${e.got})`))),P("#turnTimes").hidden=!se.runs.length;let t=se.tracks.length>1&&(se.race>0||se.turn>=se.order.length);P("#turnPoints").hidden=P("#turnPointsName").hidden=!t,P("#turnPoints").replaceChildren(...Td(se).map(e=>n(e.seat,e.points)))}function W1(n){let t=ol(se),e=rh(se),i=e1(se,n===null?{time:n}:{time:n,splits:Qr,path:Ar});kt="done",np=1e9;let s=rh(se);n!==null&&(Gi=1.6,[523,659,784].forEach((o,a)=>setTimeout(()=>Ce(o,.2),a*130)));let r=n===null?`${t} skipped a turn.`:e?s.seat===t?`${t} takes the lead by ${(e.time-n).toFixed(2)} s.`:`${t} finished ${(n-e.time).toFixed(2)} s behind ${e.seat}.`:`${t} finished in ${Jn(n)}.`;if(!i)return Sg(r);P("#turnTitle").textContent=s?`${s.seat} wins ${J.name}`:"Nobody finished",P("#turnNews").textContent=r,P("#turnTrack").textContent=`Track ${se.race+1} of ${se.tracks.length} is done.`,V1(),P("#turnGo").textContent=X0(se)?"To the podium":"Next track",Ze("turns")}function wg(){if(kt==="podium")return;if(se.turn<se.order.length)return Sn(sh(se));if(!X0(se))return n1(se),Sg("The player in front drives first.");let n=Td(se),t=n[0];Tr(Fn[t.seat],"Plain");for(let[i,s]of Er){bn.remove(s);let r=qs(Fn[i],!1,Li);bn.add(r),qo&&sp(r,qo),r.visible=!1,Er.set(i,r)}Ml(),kt="podium";let e=Mh.show(J,n.map((i,s)=>s?{car:Er.get(i.seat)}:{me:!0}));Object.assign(w,{x:e.x,y:e.y,z:e.z,h:e.h,i:J.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),ml=0;for(let i in On)On[i]=0;tn.clear(),Gi=6,P("#podTitle").textContent=t.points?`${t.seat} wins!`:"No winner this time",P("#podText").textContent="",P("#podList").replaceChildren(...n.map(i=>{let s=document.createElement("li"),r=document.createElement("b");return r.textContent=i.points,s.append(i.seat+" ",r),s})),P("#podDone").hidden=!0,P("#podAgain").onclick=((i,s)=>()=>G1(i,s))(se.seats.length,se.tracks.length),Ze("podium"),[523,659,784,1047].forEach((i,s)=>setTimeout(()=>Ce(i,.3),s*170))}function $1(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var Eg=(n=w)=>n.h+(n.drifting?n.steer*.2:0);function sp(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=gn.settings.detail?1:0}function T3(n,t){let e=new Set;for(let a of Mn&&Mn!=="photo"?[]:Yo()){let l=Sr.get(a.id),c=a.paint+a.pattern+a.second+a.rims;l&&l.userData.kind!==a.car&&(bn.remove(l),l=null),l||(l=qs(Fn[a.paint],!1,a.car),l.userData.kind=a.car,bn.add(l),Sr.set(a.id,l),Xf(l,!!J.night),qo&&sp(l,qo),l.position.set(a.p[0],a.p[1],a.p[2])),l.userData.look!==c&&(l.userData.look=c,zc(l,Fn[a.paint],a.pattern,Fn[a.second]),(a.rims!=="Chrome"||l.userData.rimSkin)&&h0(l,No[a.rims][0]));let[h,f,p,u,d,y]=a.p,g=Math.min(.4,(t-a.seen)/1e3),x=h+d*g,_=p+y*g,S=Math.hypot(x-l.position.x,_-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Ue(l.position.x,x,S),Ue(l.position.y,f,S),Ue(l.position.z,_,S)),l.rotation.y+=Ae(l.rotation.y,u)*S;for(let v of l.userData.wheels)v.spin.rotation.x+=Math.hypot(d,y)*n/.52;e.add(a.id)}let i=kt==="race"||kt==="paused"||kt==="done",s=Pi?.car.visible?[{id:"ghost",name:"Their ghost",colour:dh[Pi.colour],x:Pi.car.position.x,y:Pi.car.position.y,z:Pi.car.position.z,h:Pi.car.rotation.y}]:[];if(vn)for(let a of vn.all)s.push({id:a.id,hot:ke.it===a.id,name:(ke.it===a.id?"IT: ":"")+a.name,colour:"#"+a.rival.paint.toString(16).padStart(6,"0"),x:a.x,y:a.y,z:a.z,h:a.h});if(se)for(let[a,l]of Er)l.visible&&s.push({id:a,name:a,colour:dh[a],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y});let r=J.roam&&kt==="race"&&(J.events.target||J.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];f3.update(i&&(!Mn||Mn==="photo")?Yo().map(a=>{let l=Sr.get(a.id);return{id:a.id,hot:ke.it===a.id,name:(ke.it===a.id?"IT: ":"")+Jo(a),colour:dh[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],w,n);for(let[a,l]of Sr)l.visible=e.has(a)&&kt!=="menu",($t&&!$t.peers.has(a)||!$t)&&(bn.remove(l),Sr.delete(a))}function Jo(n){let t=i=>`${i.paint} ${i.car}`,e=$t?[{id:$t.id,paint:Zs,car:Li},...$t.peers.values()].filter(i=>t(i)===t(n)).map(i=>i.id).sort():[];return t(n)+(e.length>1?` ${e.indexOf(n.id)+1}`:"")}function X1(){let n=document.createElement("li");n.textContent=`You: ${Jo({id:$t?.id,paint:Zs,car:Li})}`;let t=$t&&[...$t.peers.values()].find(e=>e.k);P("#mpFollow").hidden=!t,P("#mpWins").textContent=Tg(),t&&(P("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),P("#mpList").replaceChildren(n,...$t?[...$t.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${Jo(e)}`,i}):[])}var to={},ug=0,fg=0,Tg=()=>$t&&Object.keys(to).length?`Wins so far: you: ${to.me||0}${[...$t.peers.values()].map(n=>`, ${Jo(n)}: ${to[n.id]||0}`).join("")}`:"";function dg(){let n=$t&&!J.roam?[...$t.peers.values()].filter(e=>e.time&&e.timeOn===J.id):[];if(P("#resFriends").hidden=!n.length,!($t&&!J.roam&&kt==="done"?Yo().some(e=>!(e.time&&e.timeOn===J.id)):!0)&&n.length&&ug!==fg&&!n.some(e=>e.counted)){ug=fg;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+Pe.toFixed(2)?e.id:"me";to[i]=(to[i]||0)+1}P("#resWins").textContent=Tg();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!$t;P("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${Jo(e)}: ${Jn(e.time)}`,i}))}var A3=(n=jr?.car||w)=>({k:kt==="menu"||!n?"":J.id,p:n?[n.x,n.y,n.z,Eg(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function Ys(n){let t=!!(Zi.multiplayer.url&&Zi.multiplayer.key),e=mt.get("mpAge");P("#mpWho").hidden=!t,P("#mpAge").hidden=!t||e!==null,P("#mpOut").hidden=!t||!!$t||e!==!0,P("#mpIn").hidden=!$t,P("#mpHere").hidden=!!$t,P("#mpRoom").textContent=$t?$t.code:"",n!==void 0?P("#mpNote").textContent=n:t?e===!1&&(P("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):P("#mpNote").textContent="Playing with friends isn't switched on yet.",X1()}var g1=null,pg=0,ul=null,R3=()=>g1||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{g1=null,e.remove(),t()},document.head.append(e)});async function q1(n){if(mt.get("mpAge")!==!0)return;Ag(),Ys("Joining\u2026");let t=++pg,e;try{e=await R3()}catch{return Ys("Can't load the friends part of the game. Check your connection and try again.")}t!==pg||$t||($t=e.joinRoom(Zi.multiplayer,n,{paint:Zs,car:Li,pattern:pl,second:ph,rims:Xo},{paint:Object.keys(Fn),car:Object.keys(As),pattern:Object.keys(Jr),second:Object.keys(Fn),rims:Object.keys(No)},A3,{players(){X1()},go(i){kt==="race"&&J.id===i&&!J.roam||Sn(i)},done(){kt==="done"&&dg()},tag(i,s){ke.hear(s,i.id,J.roam&&kt!=="menu"?J.id:"")},tagged(i,s){ke.heard(s,i.id)},news(i,s){us(`${Jo(i)} ${s==="in"?"joined":s==="out"?"left":`says: ${r0[s]}`}`),Ce(s==="out"?330:740,.1,.05),kt==="done"&&dg()},status(i){i==="full"?($t=null,Ys(`That room is full (${4} players).`)):Ys(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&ul?us("Connection to your friends lost. Trying again\u2026"):i==="in"&&ul===!1&&us("Back with your friends"),i==="in"?ul=!0:ul&&(ul=!1)}}),Ys("Joining\u2026"))}function Ag(){Rg(),pg++,ul=null,to={},ug=0;let n=$t;$t=null,n?.leave(),Ys("")}var qd=0,x1=0,vn=null,ke=D_(n=>$t?.tell(n),I3),Rg=()=>{ke.stop(),qd=0,vn?.stop(),vn=null},Qi=()=>$t?$t.id:"me",fl=n=>n===Qi()?"You":vn?vn.all.find(t=>t.id===n)?.name:$t?.peers.has(n)?Jo($t.peers.get(n)):"Someone who left",Y1=()=>$t?[$t.id,...$t.peers.keys()]:["me",...pe.map((n,t)=>"bot"+t)],Z1=n=>[...J.roam&&kt!=="menu"?[{id:Qi(),x:w.x,y:w.y,z:w.z,vx:w.vx,vz:w.vz}]:[],...vn?vn.all.map(t=>({id:t.id,x:t.x,y:t.y,z:t.z,vx:Math.sin(t.h)*t.v,vz:Math.cos(t.h)*t.v})):[],...Yo().filter(t=>n-t.seen<2e3).map(t=>{let e=Math.min(.4,(n-t.seen)/1e3);return{id:t.id,x:t.p[0]+t.p[4]*e,y:t.p[1],z:t.p[2]+t.p[5]*e,vx:t.p[4],vz:t.p[5]}})],C3=()=>{let n=Math.ceil(ke.left),t=`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`;return ke.it===Qi()?`You're it! Touch another car  ${t}`:`${fl(ke.it)} is it. Keep away!  ${t}`};function J1(n){let t="Nobody else is in your room yet. Tag needs at least one friend, or leave the room to play the rivals.";if($t&&!$t.peers.size){P("#mpNote").textContent=P("#mapNote").textContent=t,kt!=="menu"&&us(t);return}yd(),ke.begin(typeof n=="string"?n:J.roam&&kt!=="menu"?J.id:"roam",Y1())}function I3(n,t){if(n==="go"){Sn(t.k);let e=s=>Y1().sort().indexOf(s)*Math.PI/2,i=e(Qi());if(yg(Math.sin(i)*14,Math.cos(i)*14,i),!$t){vn=N_(pe,J);for(let s of vn.all)vn.line(s,e(s.id))}Be=t.it===Qi()?Zn.head:0,Tn(Be?"YOU'RE IT!":"DRIVE AWAY!",2),us(Be?"Count to five, then touch another car":`${fl(t.it)} is it`),ag([60,40,60])}else if(n==="it"){let e=t.id===Qi();t.joined?us(`A game of tag is on. ${e?"You are":`${fl(t.id)} is`} it`):t.by===Qi()?(Tn("GOT THEM!",1.4),hs(.8),nn("tagged"),[784,1047].forEach((i,s)=>setTimeout(()=>Ce(i,.15),s*90))):e?(Tn("YOU'RE IT!",2),ci=Math.max(ci,.35),Ce(180,.4,.1),ag([80,40,80])):(us(`${fl(t.id)} is it now`),Ce(520,.1,.05))}else if(n==="time")Tn("TIME'S UP",2),Ce(196,.5,.1);else if(n==="off")us("Nobody else is here, so the game of tag is over");else if(n==="end"){let e=r=>r===Qi()?"me":r;if($t)for(let r of t)r.won&&(to[e(r.id)]=(to[e(r.id)]||0)+1);let i=t.find(r=>r.id===Qi())?.won,s=t.filter(r=>r.won).map(r=>fl(r.id));if(i&&nn("tagWins"),kt==="menu"||!J.roam)return;kt==="race"&&Th(),P("#tagTitle").textContent=i&&s.length===1?"You win!":s.length?`${s.join(" and ")} ${s.length>1?"win":"wins"}`:"Time's up",P("#tagRows").replaceChildren(...t.map(r=>{let o=document.createElement("li"),a=document.createElement("span"),l=document.createElement("b");return a.textContent=(r.won?"\u{1F3C6} ":"")+fl(r.id),l.textContent=r.late?"joined late":`${r.secs.toFixed(1)} s`,o.append(a,l),o})),P("#tagWins").textContent=Tg(),Ml(),Ze("tagDone"),i&&(Gi=1.5,[523,659,784,1047].forEach((r,o)=>setTimeout(()=>Ce(r,.25),o*130))),vn?.stop(),vn=null}}function K1(n,t){if(qd=0,!ke.map||vn&&kt!=="race")return;let e=vn?Math.min(.1,n):n,i=Z1(t);if(ke.step(e,Qi(),i,!!vn),vn)for(let o of i)o.secs=ke.timeOf(o.id);if(vn?.step(e,i,ke.it,ke.ready,o=>ke.chase(o,i)),!ke.on)return;if(ke.it===Qi()){qd=ke.ready?ke.chase(Qi(),i):0,kt==="race"&&Be<=0&&(w.nitro=Math.min(1,w.nitro+e*.05));return}let s=i.find(o=>o.id===ke.it),r=s?Math.hypot(s.x-w.x,s.z-w.z):999;r<70&&kt==="race"&&(x1-=e)<=0&&(x1=Ct(r/60,.3,1),Ce(150,.08,.06))}for(let n of["#mpTag","#tagGo","#tagAgain"])P(n).onclick=J1;P("#tagRoam").onclick=()=>_l();function eg(n,t){let e=Math.max(0,Pe-Jd)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(kt==="race"||kt==="paused")&&Be<=0&&!!r,n.visible&&(n.position.set(Ue(s[0],r[0],o),Ue(s[1],r[1],o),Ue(s[2],r[2],o)),n.rotation.y=s[3]+Ae(s[3],r[3])*o)}function P3(n,t,e,i){if(J.roam)return Math.atan((J.heightAt(n+e*1.4,t+i*1.4)-J.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=J.S[Math.max(0,w.i-1)],r=J.S[Math.min(J.n,w.i+1)];return s.lift>r.lift+1?mh:Math.atan((r.y-s.y)/(2*mn))*(s.t.x*e+s.t.z*i)}function L3(n,t){if(!J.roam)for(let e of gh()){let i=Math.abs(e.i-w.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&kt==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Kn?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!gn.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of C1)Math.random()<n*26&&tn.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,J.S[e.i].patch?J.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function _h(n,t){let e=Math.hypot(w.vx,w.vz),i=kt==="race"||!!Mn,s=w.boost>0&&i,r=Math.sin(w.h),o=Math.cos(w.h),a=ii.userData;ii.position.set(w.x,w.y,w.z),ii.rotation.y=Eg();let l=Kn?.5:1;a.body.rotation.z=Ct(On.roll,-.12,.12)*l,a.body.rotation.x=Ct(On.pitch+(w.air?-.06:0),-.11,.11)*l,a.body.position.y=Ct(On.y,-.22,.1)*l;for(let B of J.hazards)B.fly&&B.hit&&kt!=="paused"&&(B.mesh.position.x+=B.fly.x*n,B.mesh.position.y+=B.fly.y*n,B.mesh.position.z+=B.fly.z*n,B.fly.y-=24*n,B.mesh.rotation.x+=9*n,B.mesh.position.y<-60&&(B.fly=null));let c=cn.brake&&kt==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,ml=Ue(ml,w.air?0:Math.atan(J.S[w.i].bank),Math.min(1,n*10)),ii.rotation.z=ml,mh=Ue(mh,w.air?Math.atan(w.vy/Math.max(20,e))*.6:P3(w.x,w.z,r,o),Math.min(1,n*14)),ii.rotation.x=-mh;for(let B of a.flames)B.visible=s,s&&B.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Kn?1:.75+Math.random()*.6);let{particles:h,shake:f}=gn.settings,p=!!K0(),u=!J.roam&&!!J.S[w.i].tunnel;for(let B of a.wheels)B.spin.rotation.x+=e*n/.52,B.front&&(B.hub.rotation.y=Ct(w.steer*.42-(w.drifting?w.lead*.9:0),-.5,.5));if(i&&!w.air&&Be<=0){let B=!w.drifting&&Math.abs(w.steer)>.8&&e>32;if(C1.forEach((G,R)=>{let U=w.x-r*1.32+o*G,D=w.z-o*1.32-r*G,V=w.y+Math.sin(ml)*G;w.drifting&&tn.mark(R,U,V,D),h&&(w.drifting?(Math.random()<n*40&&tn.puff(U,V+.35,D,w.charge>2.4?16743092:w.charge>1.7?16755797:w.charge>=rn.longDrift?8837375:16053752,-w.vx*.1,1.4,-w.vz*.1,.7,2.5,.7,.42),w.charge>=rn.longDrift&&Math.random()<n*14&&tn.spark(U,V+.1,D,w.vx*.55,w.vz*.55)):p&&e>16&&!J.S[w.i].tunnel?Math.random()<n*e*.5&&tn.puff(U,V+.25,D,J.roam?J.weather.dust:J.biome.dust,w.vx*.35,1.6,w.vz*.35,.5,3,.4,.3):J.S[w.i].patch&&e>10?Math.random()<n*25&&tn.puff(U,V+.3,D,J.biome.dust,-w.vx*.08,1,-w.vz*.08):B&&Math.random()<n*40&&tn.puff(U,V+.25,D,14672874,w.vx*.6,.7,w.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(cn.gas||Is)&&!cn.brake)for(let G of[-.55,.55])Math.random()<n*10&&tn.puff(w.x-r*2.45+o*G,w.y+.47,w.z-o*2.45-r*G,11449792,w.vx*.86,.4,w.vz*.86,.24,1.2,.2,.3)}if((!w.drifting||w.air||!i)&&tn.lift(),tn.streak(n,e,Kn||kt!=="race"?0:Math.max(Ct((e-38)/30,0,1)*.55,w.draft>.1?.8:0)),Gi>0&&!Kn&&h){Gi-=n;for(let B=0;B<3;B++)tn.puff(w.x+r*12+(Math.random()-.5)*14,w.y+6+Math.random()*3,w.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}tn.update(n),tn.drift(n,Ie.position,!u&&!Kn&&(h||!!K0()),!h);let d=kt==="race"||Mn==="watch"&&!Ye.paused;if(Gv(d||kt==="menu"?K0():"",u),p&&!J.roam&&h&&i&&Be<=0){for(let B of gh())if(Math.abs(B.i-w.i)<45&&Math.random()<n*14){let G=J.S[B.i].t;tn.puff(B.x-G.x*1.6,B.car.position.y+.4,B.z-G.z*1.6,J.biome.dust,G.x*14,1.8,G.z*14,.55,3.4,.5,.3)}}if(kt!=="paused"&&L3(n,i&&Be<=0),eg(T1,se?null:ji?.path),Pi&&eg(Pi.car,Pi.path),se)for(let[B,G]of Er)kt!=="podium"&&eg(G,se.runs.find(R=>R.seat===B)?.path);let y=Ie.aspect<1?1.3:1,g=$o==="Far"?1.6:1,x=(8.4+(s&&!Kn?1.2:0))*y*g,_=w.drifting?w.h+Ae(w.h,Math.atan2(w.vx,w.vz))*.5:w.h;if(Kn||kt!=="race")Mr=_,fh=0;else for(let B=n;B>0;B-=.01){let G=Math.min(.01,B);fh+=(Ae(Mr,_)*200-fh*24)*G,Mr+=fh*G}let S=new X(w.x-Math.sin(Mr)*x,w.y+3.35*y*g,w.z-Math.cos(Mr)*x);Wd.lerp(S,1-Math.exp(-11*n)),Ie.position.copy(Wd);let v=w.vx*o-w.vz*r,E=!Kn&&kt==="race";for(let B=n;B>0;B-=.01){let G=Math.min(.01,B);Fd+=(((E?Ct(-v*.09,-1.7,1.7):0)-uh)*55-Fd*11)*G,uh+=Fd*G,hh+=((w.y+(E?On.y*2.2:0)-hl)*110-hh*15)*G,hl+=hh*G}E||(hl=w.y,hh=0),Ie.position.x+=Math.cos(Mr)*uh,Ie.position.z-=Math.sin(Mr)*uh,Ie.position.y=hl+3.35*y*g,$d&&f&&ci>d1+.04&&r1(ci*1.5,90+ci*350),d1=ci=Math.max(0,ci-n*1.6);let M=f?ci+(s?.06:0)+Ct((e-42)/12,0,1)*.055:0;if(Ie.position.x+=(Math.random()-.5)*M,Ie.position.y+=(Math.random()-.5)*M,Ie.lookAt(w.x+r*6,Ue(w.y,hl,.5)+1.5,w.z+o*6),$o==="Bonnet"&&kt!=="menu"){let B=Math.sin(_),G=Math.cos(_);Ie.position.set(w.x+B*.8,w.y+1.62,w.z+G*.8),Ie.position.x+=(Math.random()-.5)*M*.4,Ie.position.y+=(Math.random()-.5)*M*.4,Ie.lookAt(w.x+B*14,w.y+1.1,w.z+G*14)}if(kt==="podium")Mh.film(Ie,n);else if(Cg){dl+=Kn?0:n*.35;let B=Ie.aspect<1?9.5:7.4;Ie.position.set(w.x+Math.sin(w.h+dl)*B,w.y+2.3,w.z+Math.cos(w.h+dl)*B),Ie.lookAt(w.x,w.y+.75,w.z)}else if(kt==="menu"){dl+=Kn?0:n*.13;let B=w.h+Math.sin(dl)*.55-.35,G=Ie.aspect<1?17:13;Ie.position.set(w.x+r*3+Math.sin(B)*G,w.y+2.6,w.z+o*3+Math.cos(B)*G),Ie.lookAt(w.x+r*3,w.y+1.1,w.z+o*3)}eM(Mn!=="watch"&&["podium","menu","done"].includes(kt)),j0=Ue(j0,Kn||kt!=="race"?0:Ct(On.roll,-.1,.1)*.45,Math.min(1,n*6)),Ie.rotateZ(-j0);let m=Kn?64:62+Ct(e/rn.top,0,1.2)**1.5*17+(s?7+w.punch*9:0);if(Ie.fov=Ue(Ie.fov,m,Math.min(1,n*(s&&w.punch>.5?10:5))),Ie.updateProjectionMatrix(),Mn&&Ye.film(w,n),T3(n,performance.now()),J.sky.position.set(Ie.position.x,0,Ie.position.z),J.roam?J.frame(w,kt==="paused"?0:n,!!$t||!!vn,gn.settings.level==="low",()=>{Ce(392,.35,.05),Ce(494,.35,.05)}):J.lights?.frame(w),J.roam){fs.intensity=3.3*(J.biome.dim||1)*J.weather.light;let B=J.weather.word();B&&kt==="race"&&us(B)}for(let B of pe)B.car.visible&&u0(B.car,Ie);for(let B of Sr.values())B.visible&&u0(B,Ie);for(let B of J.slices)B.visible=B.userData.z-w.z>-350&&B.userData.z-w.z<750;fs.position.set(w.x-38,w.y+44,w.z-28),fs.target.position.set(w.x,w.y,w.z),P("#time").textContent=le?Math.max(0,le.left).toFixed(1):Jn(Pe),P("#clockChip").classList.toggle("hurry",!!le&&le.left<6);let b=ke.on?C3():J.roam?J.events.line||J.traffic.line:"";P("#event").classList.toggle("hot",ke.on&&ke.it===Qi()),P("#event").textContent!==b&&(P("#event").textContent=b),cg>0&&(cg-=n)<=0&&(P("#split").textContent="");let L=P("#lights"),A=kt==="race"&&!J.roam&&!(le?.stage>1)&&Pe<.8?Be>0?String(3-Math.ceil(Be)+1):"go":"";L.dataset.n!==A&&(L.dataset.n=A),L.classList.toggle("now",Be>0&&Be<.7);let N=Math.round(e*3.6);P("#speed").textContent=Math.round(Jm(e*3.6)),P("#gear").textContent=h3.draw(N,s,n),P("#place").textContent=J.roam?J.count():le?`Stage ${le.stage}`:gl(L1()),(u1-=n)<=0&&(u1=.2,P("#gap").textContent=kt==="race"&&Be<=0&&!J.roam?m3():""),P("#progress").style.width=Ct((w.i-J.start)/(J.finish-J.start),0,1)*100+"%";let k=w.nitro>=og-.001&&kt==="race"&&Be<=0;P("#charge").style.width=w.nitro*100+"%",P("#meter").classList.toggle("ready",k),P("#tNitro").classList.toggle("ready",k);let F=k?Mi?"NITRO READY":$d?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${ni("nitro")[0].toUpperCase()}`:"NITRO";P("#meterName").textContent!==F&&(P("#meterName").textContent=F),P("#rush").classList.toggle("on",s&&!Kn);let H=0,K=Ct(Math.round(e*1.8/mn),25,70);for(let B=w.i+8;B<Math.min(J.n,w.i+K);B++)if(Math.abs(J.S[B].curve)>.016){H=Math.sign(J.S[B].curve);break}(kt!=="race"||Be>0)&&(H=0),H!==f1&&(f1=H,P("#turn").textContent=H?H>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",H&&Ce(H>0?700:760,.07,.045)),kt==="race"&&!Ps?eo.update({counting:Be>0,bend:H,speed:e,drifting:w.drifting,ready:w.charge>=rn.longDrift,nitro:k}):eo.hide(),E1.draw(w,$t?Yo().map(B=>({x:B.p[0],z:B.p[2],hot:ke.it===B.id,paint:parseInt(dh[B.paint].slice(1),16)})):se?[...Er].filter(([,B])=>B.visible).map(([B,G])=>({x:G.position.x,z:G.position.z,paint:parseInt(dh[B].slice(1),16)})):vn?vn.all.map(B=>({x:B.x,z:B.z,paint:B.rival.paint,hot:ke.it===B.id})):J.roam?J.traffic.dots:pe,Fn[se&&ol(se)||Zs]);let st=w.drifting&&!w.air?Ct(.35+Math.abs(Ae(w.h,Math.atan2(w.vx,w.vz)))*1.2,0,1):0;vd(d,e,st,s,kt==="race"&&w.scrape>0),D3(d&&Be<=0,n,r,o),j1()}var lh=0;function D3(n,t,e,i){let s=99,r=null,o=$t?[...Sr.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(w.vx,w.vz)})):vn?vn.all:J.roam?J.traffic.heard:pe.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-w.x,c.z-w.z);h<s&&(s=h,r=c)}if(!r||!n){_d(!1),lh=0;return}let a=r.x-w.x,l=r.z-w.z;_d(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,lh&&t>0&&Math.abs(lh-s)<6?(lh-s)/t:0),lh=s}var ch=0;function j1(){let n=J.roam?.3:Ct((w.i-J.start)/(J.finish-J.start),0,1),t=kt==="podium"?.9:kt==="paused"?ch:kt!=="race"?0:Be>0?.2:w.boost>0||w.charge>1?1:n>.8?.9:.4+n*.4;ch+=(t-ch)*(t>ch?.05:.01),$v(J.roam?J.placeAt(w):J.biomeName,J.id,ch,kt==="paused")}function Ze(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&P(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==Cg&&F3(n==="garage"),n==="title"&&J&&N3()}function N3(){let n=mt.get(Zo(J.id)),t=ts?.id===J.id,e=n&&pe.find(r=>n.time<=r.finishTime)?.medal,i=Re[J.biomeName];P("#trackName").textContent=`${i.emoji} ${J.id===li()?"Today: ":""}${J.name}, ${i.label}${tp(J)}`,P("#bestLine").textContent=n?`Your best on this track: ${Jn(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Beat these times to win a medal.",P("#titleMedals").replaceChildren(...pe.map(r=>$1(r,n&&n.time<=r.finishTime,`${r.medal}
${Jn(r.finishTime)}`)));let s=M0();P("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",P("#challenge").hidden=!t,t&&(P("#challenge").textContent=`You've been challenged: beat ${Jn(ts.time)} on this track.${ts.ghost?" Their ghost will race you.":""}`),P("#daily").textContent=t?"Race the challenge":"Race today's track",P("#lessonOpen").hidden=t||Ne("races")>0||!!mt.get("lesson"),P("#toToday").hidden=!t||J.id===li()}function io(){Rg(),Ml(),_r(),kt="menu",Te=null,le=null,bg(),P1(!1),Mh.hide(),jd(ts?.id||li()),no(J.start-3),Pe=0,tn.clear(),sd(pe,J,0),Sh(),Gi=0,Ze("title")}var Th=()=>{if(kt==="race"){_r(),kt="paused";for(let n in cn)cn[n]=!1;P("#tagGo").hidden=!J.roam||ke.on&&!!$t,P("#tagGo").textContent=ke.on?"New game of tag":"Play tag",P("#restart").hidden=ke.on,P("#events").classList.toggle("off",ke.on),Ze("pause")}},_l=()=>{kt==="paused"&&(kt="race",Ze(null))};document.title=`${Zi.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Zi.gameName);var Q1=()=>P("#paints").replaceChildren(...Object.entries(Fn).map(([n,t])=>{let e=document.createElement("button"),i=Kd(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===Zs),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(Tr(t),P("#paintNote").textContent=i?"":`Win the ${rg(n).name} to unlock ${n} paint.`,!!i){Zs=n,mt.set("paint",n),$t?.change({paint:n});for(let s of P("#paints").children)s.ariaPressed=String(s===e)}},e}));Q1();var U3=()=>{let n=A1();P("#patterns").replaceChildren(...Object.entries(Jr).map(([t,{need:e}])=>{let i=document.createElement("button"),s=n>=e;return i.type="button",i.className="carpick"+(s?"":" locked"),i.textContent=s?t:`\u{1F512} ${t}`,i.ariaPressed=String(t===pl),i.onclick=()=>{if(Tr(void 0,t),P("#patternNote").textContent=s?"":`${t} needs ${e} badges. You have ${n}. The record book lists them.`,!!s){pl=t,mt.set("pattern",t),$t?.change({pattern:pl}),P("#seconds").hidden=t==="Plain";for(let r of P("#patterns").children)r.ariaPressed=String(r===i)}},i})),P("#seconds").hidden=pl==="Plain",P("#seconds").replaceChildren(...Object.entries(Fn).filter(([t])=>Kd(t)).map(([t,e])=>{let i=document.createElement("button");return i.type="button",i.className="swatch",i.ariaLabel=`${t} pattern`,i.title=t,i.ariaPressed=String(t===ph),i.style.background="#"+e.toString(16).padStart(6,"0"),i.onclick=()=>{ph=t,mt.set("second",t),Tr(),$t?.change({second:ph});for(let s of P("#seconds").children)s.ariaPressed=String(s===i)},i}))},Xo=No[mt.get("rims")]&&zo()>=No[mt.get("rims")][1]?mt.get("rims"):"Chrome",rp=n=>{(n!=="Chrome"||ii.userData.rimSkin)&&h0(ii,No[n][0])},O3=()=>P("#rims").replaceChildren(...Object.entries(No).map(([n,[t,e]])=>{let i=document.createElement("button"),s=zo()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===Xo),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(rp(n),P("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${zo()}. Daily goals and the Cup of the Week earn them.`,!!s){Xo=n,mt.set("rims",n),$t?.change({rims:Xo});for(let r of P("#rims").children)r.ariaPressed=String(r===i)}},i}));rp(Xo);function tM(){P("#cars").replaceChildren(...Object.entries(As).map(([n,t])=>{let e=document.createElement("button"),i=p0(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===Li),e.onclick=()=>{if(!i){Ig(n),y1(n),P("#carNote").textContent=Z_(n);return}k3(n),tM(),P("#cars [aria-pressed=true]").focus()},e})),y1(Li)}function y1(n){let t=As[n];P("#carNote").textContent=t.about,P("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var Cg=!1,dl=0;function F3(n){Cg=n,dl=.6;for(let t of pe)t.car.visible=!n&&!J?.roam&&!$t&&!se;n?(tM(),O3(),U3(),P("#paintNote").textContent=P("#rimNote").textContent=P("#patternNote").textContent=""):(Ig(Li),Tr(),rp(Xo))}function eM(n){if(!n){Ie.view?.enabled&&Ie.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=P(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return eM(!1);t>e?Ie.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Ie.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function k3(n){Ig(n),n!==Li&&(Li=n,mt.set("car",n),$t?.change({car:n}))}var _1=Li;function Ig(n){if(n===_1)return;_1=n;let t=ii;ii=qs(Fn[Zs],!1,n),ii.position.copy(t.position),ii.rotation.copy(t.rotation),Tr(),rp(Xo),bn.remove(t),bn.add(ii),qo&&sp(ii,qo),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var Bd=["Chase","Far","Bonnet"],$o=Bd.includes(mt.get("view"))?mt.get("view"):"Chase",nM=()=>{P("#view").textContent=`Camera: ${$o}`};function iM(){$o=Bd[(Bd.indexOf($o)+1)%Bd.length],mt.set("view",$o),nM(),kt==="race"&&Tn(`${$o} camera`,.8)}P("#view").onclick=iM;nM();P("#daily").onclick=()=>Sn(ts?.id||li());var sM=()=>{P("#byDay").ariaPressed=String(!zd),P("#byNight").ariaPressed=String(zd)};for(let[n,t]of[["#byDay",!1],["#byNight",!0]])P(n).onclick=()=>{zd=t,mt.set("night",t),sM()};P("#fickle").checked=Hd;P("#fickle").onchange=n=>{Hd=n.target.checked,mt.set("weather",Hd)};sM();var rM=!1,B3=[P("#mapNote").textContent,'One car is "it" and has to touch another. After two minutes, whoever was it for the shortest time wins. Alone you play the three rivals, in a private room you play your friends.'];for(let[n,t]of[["#toExplore",!1],["#toTag",!0]])P(n).onclick=()=>{rM=t,P("#toExplore").ariaPressed=String(!t),P("#toTag").ariaPressed=String(t),P("#mapNote").textContent=B3[+t]};for(let[n,t]of[["#roam","roam"],["#isles","roam-isles"],["#frontier","roam-frontier"]])P(n).onclick=()=>rM?J1(t):Sn(t);P("#tourOpen").onclick=()=>{Pg(),Ze("tour")};P("#podDone").onclick=()=>{io(),H1(),Ze("cups")};P("#garageOpen").onclick=()=>Ze("garage");P("#cupsOpen").onclick=()=>{H1(),Ze("cups")};P("#cupLevel").append(...Object.keys(Wc).map(n=>new Option(n,n)));P("#cupLevel").onchange=n=>mt.set("cupLevel",n.target.value);P("#recordsOpen").onclick=()=>{oM(),Ze("records")};function oM(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};P("#starCount").textContent=`You have ${zo()} star${zo()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,P("#goalList").replaceChildren(...md().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":a.far),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;P("#totals").replaceChildren(...[["Races",Ne("races")],["First places",Ne("wins")],["Distance",cs(Ne("km"),Ne("km")<10?1:0)],["Time driving",e(Ne("secs"))],["Top speed",dr(Ne("top"))],["Longest drift",`${Ne("longDrift").toFixed(1)} s`],["Longest jump",`${Ne("longAir").toFixed(1)} s`],["Near misses",Ne("near")],["Rivals passed",Ne("passed")],["Things knocked over",Ne("smash")],["Strikes",Ne("strike")],["Longest marathon",cs(Ne("marathonKm"))]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=Yc();P("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,P("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won?"":a.far)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=mt.names().filter(a=>/^best4\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=Uo(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];P("#bestNone").hidden=!!o.length,P("#bestRuns").replaceChildren(...o.map(a=>{let l=mt.get(Zo(a)),c=ls(a),h=n("li",""),f=`${c.name}${tp({mirror:c.mirror,biome:Ao(c)})}`;h.append(n("span",`${Re[c.place].emoji} ${f}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?Qa[d0(r[a])]+" ":""}${Jn(l.time)}`));let p=n("button","Race");if(p.ariaLabel=`Race ${f}`,p.onclick=()=>Sn(a),h.append(p),l.path){let u=n("button","Watch");u.ariaLabel=`Watch ${f}`,u.onclick=()=>{jd(a),no(J.start),vg("watch",{path:l.path,time:l.time})},h.append(u)}return h}))}var Yd=!1,xl="",v1=()=>(Yd?"m":"")+xl;P("#tourMirror").onclick=()=>{Yd=!Yd,Pg()};for(let[n,t]of[["#tourNight","n"],["#tourStorm","s"]])P(n).onclick=()=>{xl=xl===t?"":t,Pg()};function Pg(){let n=Uo(),t=Object.fromEntries(qn.map((e,i)=>`tour-${i+1}${v1()}`).filter(e=>n[e]).map(e=>[e,n[e]]));P("#tourMirror").ariaPressed=String(Yd),P("#tourNight").ariaPressed=String(xl==="n"),P("#tourStorm").ariaPressed=String(xl==="s"),P("#tourCount").textContent=`Medals on ${Object.keys(t).length} of ${qn.length} tracks, ${Object.values(t).filter(e=>e===3).length} of them gold.`,P("#tourList").replaceChildren(...qn.map(([e,i],s)=>{let r=`tour-${s+1}${v1()}`,o=document.createElement("button"),a=mt.get(Zo(r)),l=d0(t[r]),c=document.createElement("canvas"),h=document.createElement("span"),f=document.createElement("small");return c.width=c.height=96,c.ariaHidden="true",z3(c,r),h.textContent=`${Ao({place:i,storm:xl==="s"}).emoji} ${e}`,f.textContent=a?`${l?Qa[l]+" ":""}${Jn(a.time)}`:"Not raced yet",o.type="button",o.className="trackpick",o.append(c,h," ",f),o.ariaLabel=`${h.textContent} ${f.textContent}, ${Re[i].label}${l?`, ${l.toLowerCase()} medal`:""}`,o.onclick=()=>{$t?.go(r),Sn(r)},o}))}function z3(n,t){let e=m_(t),i=n.getContext("2d"),s=e.map(y=>y.x),r=e.map(y=>y.z),o=n.width,a=9,[l,c,h,f]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],p=(o-a*2)/Math.max(c-l,f-h),u=y=>o/2-(y.x-(l+c)/2)*p,d=y=>o/2-(y.z-(h+f)/2)*p;i.lineJoin=i.lineCap="round";for(let[y,g]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=y,i.strokeStyle=g,i.beginPath(),i.moveTo(u(e[0]),d(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(u(e[x]),d(e[x]),(u(e[x])+u(e[x+1]))/2,(d(e[x])+d(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(u(e.at(-1))-5,d(e.at(-1))-5,10,10)}var op=Jv({race:n=>{$t?.go(n),Sn(n)},best:n=>{let t=mt.get(Zo(n));return t?Jn(t.time):""}});P("#buildOpen").onclick=()=>{op.refresh(),Ze("build")};P("#rebuild").onclick=()=>{let{id:n}=J;io(),op.edit(n),Ze("build")};P("#mpOpen").onclick=()=>{let n=P("#mpTrack").value;op.offer(P("#mpTrack")),P("#mpTrack").value=n,P("#mpTrack").selectedIndex<0&&(P("#mpTrack").value=""),Ze("mp"),Ys(""),Ys()};P("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));P("#ageGo").onclick=()=>{let n=+P("#ageMonth").value,t=+P("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){P("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);mt.set("mpAge",i>=13),P("#ageYear").value="",P("#ageMonth").value="",P("#mpNote").textContent="",Ys(),P("#mp h2").focus()};P("#mpCreate").onclick=()=>q1(P_());var aM=()=>{let n=s0(P("#mpCode").value);n?q1(n):P("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};P("#mpJoin").onclick=aM;P("#mpCode").onkeydown=n=>{n.key==="Enter"&&aM()};P("#mpLeave").onclick=Ag;P("#mpFollow").onclick=()=>{let n=$t&&[...$t.peers.values()].find(t=>t.k);n&&Sn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...r0.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if($t){$t.say(e),us(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));P("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${$t.code}`:$t.code;try{await navigator.clipboard.writeText(t),P("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{P("#mpNote").textContent=t}};P("#mpTrack").append(new Option("Today's track",""),...qn.map(([n,t],e)=>new Option(`${Re[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>P("#mpTrack").value.startsWith("made-")?P("#mpTrack").value:P("#mpTrack").value?P("#mpTrack").value+(P("#mpMirror").checked?"m":"")+P("#mpSky").value:li()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"],["#mpFrontier",()=>"roam-frontier"]])P(n).onclick=()=>{let e=t();$t?.go(e),Sn(e)};addEventListener("pagehide",()=>{_r(),$t?.leave()});P("#toToday").onclick=()=>{ts=null,io()};for(let n of document.querySelectorAll("[data-lesson]"))n.onclick=()=>Sn("lesson");P("#taughtRace").onclick=()=>Sn(li());P("#random").onclick=()=>Sn("practice-"+Math.random().toString(36).slice(2,8));var Lg=()=>le?ip():se?wg():Te?Ja(Te)?b3():Sn(ad(Te)):($t?.go(J.id),Sn(J.id));P("#again").onclick=Lg;P("#marathonGo").onclick=P("#overAgain").onclick=()=>ip();P("#overShare").onclick=n=>Dg(n.currentTarget,wh);P("#turnGo").onclick=()=>wg();P("#partyGo").onclick=()=>G1(+P("#partySize").value,+P("#partyRaces").value);P("#restart").onclick=()=>se?W1(null):le?ip():Sn(J.id);P("#resume").onclick=_l;async function Dg(n,t){if(Mi&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{P("#resNote").textContent=t}}P("#watch").onclick=()=>{Ye.paused=!1,vg("watch")};P("#events").onclick=()=>{H3(),Ze("eventList")};P("#eventsBack").onclick=()=>Ze("pause");function H3(){P("#eventRows").replaceChildren(...J.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{yg(n.x,n.z,n.h),_l(),Tn(n.name,1.6)},t.append(e,i,r),t}))}P("#photo").onclick=()=>{Ye.shot="Free",Ye.free.yaw=w.h+2.6,vg("photo")};P("#filmBack").onclick=Mg;P("#filmPlay").onclick=()=>{Ye.paused=!Ye.paused,Eh()};P("#filmSpeed").onclick=()=>{Ye.speed={1:.5,.5:.25,.25:1}[Ye.speed],Eh()};P("#filmShot").onclick=()=>{Ye.shot=cd[(cd.indexOf(Ye.shot)+1)%cd.length],Eh()};P("#filmAt").oninput=n=>{Ye.seek(+n.target.value),tn.clear(),Sh()};P("#filmSnap").onclick=async()=>{gn.render();let n=[Zi.gameName,J.name+(J.mirror?" (mirrored)":""),Mn==="watch"&&Jn(k1)].filter(Boolean).join(", ");P("#filmNote").textContent=await fv(Rr.domElement,n,`boot-sprint-${J.id}.png`,Mi)};{let n=new Map,t=P("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?kd(-r*.008,o*.006):n.size===2&&kd(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>kd(0,0,Math.exp(Ct(i.deltaY,-120,120)*.002)),{passive:!0})}P("#share").onclick=n=>Dg(n.currentTarget,wh);P("#shareGhost").onclick=n=>Dg(n.currentTarget,Xd);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?io():Ze(n.dataset.go));P("#mute").textContent=Ci.muted?"Sound off":"Sound on";P("#mute").onclick=n=>{xd({muted:!Ci.muted}),n.currentTarget.textContent=Ci.muted?"Sound off":"Sound on",n.currentTarget.blur()};var M1=document.querySelectorAll("input.vol");for(let n of M1)n.value=Math.round(Ci.volume*100),n.oninput=()=>{xd({volume:n.value/100});for(let t of M1)t.value=n.value},n.onchange=()=>Ce(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(Ho.volume*100),n.oninput=()=>{H0(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,yd,{capture:!0});P("#auto").checked=Is;P("#matched").checked=Gd;P("#miles").checked=__();P("#steerHelp").checked=Vd;P("#brakeDrift").checked=wr;P("#auto").onchange=n=>{Ng(n.target.checked),mt.set("auto",Is)};var lM=()=>{P("#unit").textContent=Zm()};P("#miles").onchange=n=>{v_(n.target.checked),lM()};lM();P("#matched").onchange=n=>{Gd=n.target.checked,mt.set("matched",Gd)};P("#steerHelp").onchange=n=>{Vd=n.target.checked,mt.set("help",Vd)};P("#brakeDrift").onchange=n=>{wr=n.target.checked,mt.set("brakeDrift",wr),eo.words(Mi,Is,wr)};function Ng(n){Is=n,P("#auto").checked=n,document.body.classList.toggle("auto",n),eo.words(Mi,Is,wr)}Ng(Is);P("#pauseBtn").onclick=n=>{n.currentTarget.blur(),Th()};function ap(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===gn.match);for(let n of Vo)P("#gfx-"+n).checked=gn.settings[n];P("#gfxAuto").hidden=!gn.chosen,P("#gfxNote").textContent=gn.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${gn.settings.level[0].toUpperCase()+gn.settings.level.slice(1)}. It steps down if the race runs slowly.`}var cM=()=>{ap(),Ze("gfx")},Zd=()=>Ze(kt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=cM;P("#gfxBack").onclick=Zd;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{gn.pick(n.dataset.preset),ap()};for(let n of Vo)P("#gfx-"+n).onchange=t=>{gn.toggle(n,t.target.checked),ap()};P("#gfxAuto").onclick=()=>{gn.automatic(),ap(),P("#gfxBack").focus()};var Ko=null;function jo(n=""){P("#keyRows").replaceChildren(...Object.entries(Ka).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=ni(t).join(" or "),o.textContent=Ko===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{Ko=t,jo(`Press the new key for "${e}". Esc cancels.`),P(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),P("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=ni(t.dataset.key).join(" or ");eo.words(Mi,Is,wr)}function G3(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=Ko,e=Ka[t][0];Ko=null,n.code==="Escape"?jo("Nothing changed."):jo(mv(t,n.code)?`"${e}" is now ${ni(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),P(`#keyRows [data-action=${t}]`).focus()}P("#keysOpen").onclick=()=>{jo(),Ze("keys")};P("#keysReset").onclick=()=>{Ko=null,gv(),jo("The keys are back to how they started.")};P("#keysBack").onclick=P("#savesBack").onclick=()=>{Ko=null,cM()};jo();yv().then(()=>jo());var mg=!1;P("#savesOpen").onclick=()=>{mg=!1,P("#wipe").textContent="Delete everything saved",P("#saveNote").textContent="",P("#saveText").value="",Ze("saves")};P("#saveCopy").onclick=async()=>{_r();let n=await bv();P("#saveText").value=n;try{await navigator.clipboard.writeText(n),P("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{P("#saveText").select(),P("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};P("#saveLoad").onclick=async()=>{let n=await Sv(P("#saveText").value);if(n<0)return void(P("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");P("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,E0(),setTimeout(()=>location.reload(),1400)};P("#wipe").onclick=()=>{if(!mg){mg=!0,P("#wipe").textContent="Press again to delete it all",P("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}E0(),mt.drop(()=>!0),location.reload()};var hM=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(P("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?Mg():e&&n.target!==P("#filmAt")?(n.preventDefault(),kd(...e)):n.code==="Space"&&Mn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),P("#filmPlay").click());return}if(Ko)return void G3(n);if(n.code==="Escape")return P("#gfx").classList.contains("on")?Zd():void(kt==="paused"?_l():Th());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(kt==="done")return Lg();if(kt==="menu"&&P("#title").classList.contains("on"))return Sn(ts?.id||li());if(P("#turns").classList.contains("on"))return wg()}if(kt!=="race"&&kt!=="done")return;let t=hd(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!se&&!(Te&&kt==="done"))return le?ip():Sn(J.id);if(kt==="race"){if(t==="camera")return iM();if(t==="reset"&&Be<=0)return Qd();if(t==="nitro"){n.preventDefault(),n.repeat||bh();return}hM.includes(t)&&(cn[t]=!0,n.preventDefault(),Mi&&uM(!1),!n.repeat&&(t==="drift"||t==="brake"&&wr)&&(w.tap=.2))}}});addEventListener("keyup",n=>{let t=hd(n.code);hM.includes(t)&&(cn[t]=!1)});addEventListener("blur",Th);addEventListener("contextmenu",n=>{kt==="race"&&n.preventDefault()});function uM(n){n===Mi&&document.body.classList.contains("touch")===n||(Mi=n,document.body.classList.toggle("touch",n),Ng(mt.get("auto")??n))}Mi&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&uM(!0)},{capture:!0});var V3=s1(cn,n=>{if(P("#film").classList.contains("on")){(n==="ok"||n==="pause")&&Mg();return}n==="pause"?P("#gfx").classList.contains("on")?Zd():kt==="paused"?_l():Th():n==="reset"&&kt==="race"&&Be<=0?Qd():n==="nitro"&&bh();let t=document.querySelector(".screen.on");if(!t)return;if(document.body.classList.add("pad"),["up","down","left","right"].includes(n))return q0(t,n);let e=t.contains(document.activeElement)&&document.activeElement.matches("button, a, input")&&document.activeElement;n==="ok"&&(e?e.click():kt==="done"?Lg():t.id==="title"?Sn(ts?.id||li()):t.querySelector(".primary")?.click()),n==="back"&&!["title","results","podium","turns","over"].includes(t.id)&&(t.id==="pause"?_l():t.id==="gfx"?Zd():[...t.querySelectorAll("[data-go], #keysBack, #savesBack, #eventsBack, #tagRoam")].at(-1)?.click())});addEventListener("pointerdown",()=>document.body.classList.remove("pad"));document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),cn[n.dataset.k]=e,e&&w&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&wr)&&(w.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var Qo=P("#steer"),gg=Qo.querySelectorAll("b"),vh=null,fM=n=>{let t=Qo.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);cn.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),gg[0].classList.toggle("on",cn.axis>0),gg[1].classList.toggle("on",cn.axis<0)},W3=n=>{if(n.pointerId===vh){vh=null,cn.axis=0;for(let t of gg)t.classList.remove("on")}};Qo.addEventListener("pointerdown",n=>{n.preventDefault(),vh=n.pointerId,Qo.setPointerCapture?.(vh),fM(n)});Qo.addEventListener("pointermove",n=>{n.pointerId===vh&&fM(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])Qo.addEventListener(n,W3);Qo.addEventListener("contextmenu",n=>n.preventDefault());P("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),bh()});P("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());P("#tNitro").onclick=n=>{n.detail===0&&bh()};P("#tReset").onclick=()=>{kt==="race"&&Be<=0&&Qd()};var Ud=0,Od=0;function $3(n){kt==="race"&&(++Ud<=0||(Od+=Math.min(1,n),!(Ud<120&&Od<3)&&(Ud=gn.report(Ud/Od)?-30:0,Od=0)))}var yl=!!mt.get("fps"),ng=0,ig=performance.now();P("#fps").hidden=!yl;P("#gfx-fps").checked=yl;P("#gfx-fps").onchange=n=>{yl=n.target.checked,mt.set("fps",yl),P("#fps").hidden=!yl};function X3(n){ng++,!(n-ig<500)&&(yl&&(P("#fps").textContent=`${Math.round(ng*1e3/(n-ig))} fps`),ng=0,ig=n)}var vl=1/120,b1=performance.now(),xh=0,Jd=0,S1=0,vr=null,br=pe.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function q3(){vr={P:w,x:w.x,y:w.y,z:w.z,h:w.h},pe.forEach((n,t)=>br[t].from.copy(br[t].to)),U1(vl),O1(vl),pe.forEach((n,t)=>{br[t].to.copy(n.car.position),br[t].from.distanceToSquared(br[t].to)>16&&br[t].from.copy(br[t].to)})}function Y3(n,t){if(kt!=="race"||vr?.P!==w||Math.hypot(w.x-vr.x,w.z-vr.z)>4)return Jd=0,_h(n,t);let e=xh/vl,{x:i,y:s,z:r,h:o}=w;Jd=vl-xh,w.x=Ue(vr.x,i,e),w.y=Ue(vr.y,s,e),w.z=Ue(vr.z,r,e),w.h=vr.h+Ae(vr.h,o)*e,J.roam||pe.forEach((a,l)=>a.car.position.lerpVectors(br[l].from,br[l].to,e)),_h(n,t),Object.assign(w,{x:i,y:s,z:r,h:o})}function dM(n){let t=(n-b1)/1e3,e=Math.min(.1,t);for(b1=n,xh+=e,$d=V3(),$3(t),X3(n),K1(t,n);xh>=vl;)kt==="race"&&q3(),xh-=vl;kt==="done"&&!Mn&&!$t&&!Kn&&(np-=e)<0&&B1("back"),Mn==="photo"?(_h(0,n),vd(!1,0)):Mn?(_3(e),_h(Ye.paused?0:e*Ye.speed,n)):kt!=="paused"?Y3(e,n):(vd(!1,0),j1()),lg>0&&(lg-=e)<=0&&(P("#msg").textContent=""),hg>0&&(hg-=e)<=0&&(P("#toast").textContent=""),(kt!=="paused"||Mn||(S1-=e)<=0)&&(gn.render(),S1=1/6),requestAnimationFrame(dM)}Uv();A0();io();addEventListener("hashchange",()=>{(b0(location.hash)||location.hash.startsWith("#room="))&&location.reload()});var w1=location.hash.startsWith("#room=")&&s0(location.hash);w1&&(P("#mpCode").value=w1,Ze("mp"),Ys(Zi.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(dM);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={keys:cn,step:n=>{U1(n),O1(n)},start:Sn,rivals:pe,nitro:bh,get P(){return w},get track(){return J},get state(){return kt},get clock(){return Pe},gfx:gn,skip:()=>{Be=0},respawn:Qd,get share(){return wh},get ghostLink(){return Xd},get guest(){return Pi},get rec(){return Ar},packGhost:a0,unpackGhost:l0,makeBand:z0,get cup(){return Te},add:nn,most:Bo,goals:md,badges:Yc,total:Ne,stars:zo,reel:Ye,get film(){return Mn},get late(){return Jd},camera:Ie,renderer:Rr,scene:bn,draw:_h,moveFocus:q0,tag:{get it(){return ke.it},get on(){return ke.on},get left(){return ke.left},players:()=>Z1(performance.now()),frame:n=>K1(n,performance.now())}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
