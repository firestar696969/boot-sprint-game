(()=>{var qx=0,pm=1,Yx=2;var Ro=1,Zx=2,Va=3,Jr=0,Ln=1,Ze=2,hr=0,Kr=1,qn=2,mm=3,gm=4,Jx=5;var Co=100,Kx=101,jx=102,Qx=103,ty=104,ey=200,ny=201,iy=202,sy=203,xm=204,ym=205,ry=206,oy=207,ay=208,ly=209,cy=210,hy=211,uy=212,fy=213,dy=214,Au=0,Ru=1,Cu=2,Ra=3,Iu=4,Pu=5,Lu=6,Du=7,Tc=0,py=1,my=2,$s=0,Ac=1,Rc=2,Cc=3,Io=4,Ic=5,Pc=6,Lc=7;var _m=300,ur=301,jr=302,Dc=303,Nc=304,zr=1e3,Bs=1001,Nu=1002,wn=1003,lf=1004;var vm=1005;var Ci=1006,gy=1007;var Po=1008;var Vi=1009,Mm=1010,bm=1011,Wa=1012,cf=1013,bs=1014,Li=1015,Yn=1016,hf=1017,uf=1018,Lo=1020,Sm=35902,wm=35899,Em=1021,Tm=1022,Ss=1023,Hs=1026,Xs=1027,ff=1028,df=1029,Qr=1030,pf=1031;var mf=1033,Uc=33776,Oc=33777,Fc=33778,kc=33779,gf=35840,xf=35841,yf=35842,_f=35843,vf=36196,Mf=37492,bf=37496,Sf=37488,wf=37489,Bc=37490,Ef=37491,Tf=37808,Af=37809,Rf=37810,Cf=37811,If=37812,Pf=37813,Lf=37814,Df=37815,Nf=37816,Uf=37817,Of=37818,Ff=37819,kf=37820,Bf=37821,zf=36492,Hf=36494,Gf=36495,Vf=36283,Wf=36284,zc=36285,$f=36286;var Yl=2300,Uu=2301,Eu=2302,em=2303,nm=2400,im=2401,sm=2402;var xy=3200;var $a=0,yy=1,fr="",Fn="srgb",Zl="srgb-linear",Jl="linear",Ke="srgb";var Tu=7680;var _y=519,vy=512,My=513,by=514,Am=515,Sy=516,wy=517,Rm=518,Cm=519,Im=35044;var Pm="300 es",rs=2e3,Ca=2001;function qM(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var YM={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(YM.Float16Array=Float16Array);function ZM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Kl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ey(){let n=Kl("canvas");return n.style.display="block",n}var ix={},Ia=null;function jl(...n){let t="THREE."+n.shift();Ia?Ia("log",t,...n):console.log(t,...n)}function Ty(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ae(...n){n=Ty(n);let t="THREE."+n.shift();if(Ia)Ia("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function he(...n){n=Ty(n);let t="THREE."+n.shift();if(Ia)Ia("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function os(...n){let t=n.join(" ");t in ix||(ix[t]=!0,ae(...n))}function Ay(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ry={[Au]:Au,[Cu]:Lu,[Iu]:Iu,[Ra]:Pu,[Ru]:Ru,[Lu]:Cu,[Du]:Du,[Pu]:Ra},Gs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sx=1234567,Wl=Math.PI/180,_o=180/Math.PI;function dr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xi[n&255]+xi[n>>8&255]+xi[n>>16&255]+xi[n>>24&255]+"-"+xi[t&255]+xi[t>>8&255]+"-"+xi[t>>16&15|64]+xi[t>>24&255]+"-"+xi[e&63|128]+xi[e>>8&255]+"-"+xi[e>>16&255]+xi[e>>24&255]+xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]).toLowerCase()}function Ae(n,t,e){return Math.max(t,Math.min(e,n))}function Lm(n,t){return(n%t+t)%t}function JM(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function KM(n,t,e){return n!==t?(e-n)/(t-n):0}function $l(n,t,e){return(1-e)*n+e*t}function jM(n,t,e,i){return $l(n,t,1-Math.exp(-e*i))}function QM(n,t=1){return t-Math.abs(Lm(n,t*2)-t)}function tb(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function eb(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function nb(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ib(n,t){return n+Math.random()*(t-n)}function sb(n){return n*(.5-Math.random())}function rb(n){n!==void 0&&(sx=n);let t=sx+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ob(n){return n*Wl}function ab(n){return n*_o}function lb(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function cb(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Hc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function hb(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),p=o((t-i)/2),u=r((i-t)/2),d=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*p,a*c);break;case"YZY":n.set(l*p,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*p,a*h,a*c);break;case"XZX":n.set(a*h,l*d,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*d,a*c);break;case"ZYZ":n.set(l*d,l*u,a*h,a*c);break;default:ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Xf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Nm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Xf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Xa={DEG2RAD:Wl,RAD2DEG:_o,generateUUID:dr,clamp:Ae,euclideanModulo:Lm,mapLinear:JM,inverseLerp:KM,lerp:$l,damp:jM,pingpong:QM,smoothstep:tb,smootherstep:eb,randInt:nb,randFloat:ib,randFloatSpread:sb,seededRandom:rb,degToRad:ob,radToDeg:ab,isPowerOfTwo:lb,ceilPowerOfTwo:cb,floorPowerOfTwo:Hc,setQuaternionFromProperEuler:hb,normalize:Nm,denormalize:Dm},wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],p=r[o+0],u=r[o+1],d=r[o+2],y=r[o+3];if(f!==y||l!==p||c!==u||h!==d){let g=l*p+c*u+h*d+f*y;g<0&&(p=-p,u=-u,d=-d,y=-y,g=-g);let x=1-a;if(g<.9995){let _=Math.acos(g),S=Math.sin(_);x=Math.sin(x*_)/S,a=Math.sin(a*_)/S,l=l*x+p*a,c=c*x+u*a,h=h*x+d*a,f=f*x+y*a}else{l=l*x+p*a,c=c*x+u*a,h=h*x+d*a,f=f*x+y*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],p=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+h*f+l*u-c*p,t[e+1]=l*d+h*p+c*f-a*u,t[e+2]=c*d+h*u+a*p-l*f,t[e+3]=h*d-a*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),p=l(i/2),u=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f-p*u*d;break;case"YXZ":this._x=p*h*f+c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f+p*u*d;break;case"ZXY":this._x=p*h*f-c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f-p*u*d;break;case"ZYX":this._x=p*h*f-c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f+p*u*d;break;case"YZX":this._x=p*h*f+c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f-p*u*d;break;case"XZY":this._x=p*h*f-c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f+p*u*d;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=i+a+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rx.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rx.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Rp.copy(this).projectOnVector(t),this.sub(Rp)}reflect(t){return this.sub(Rp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rp=new W,rx=new Bi,ye=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],u=i[5],d=i[8],y=s[0],g=s[3],x=s[6],_=s[1],S=s[4],v=s[7],E=s[2],M=s[5],m=s[8];return r[0]=o*y+a*_+l*E,r[3]=o*g+a*S+l*M,r[6]=o*x+a*v+l*m,r[1]=c*y+h*_+f*E,r[4]=c*g+h*S+f*M,r[7]=c*x+h*v+f*m,r[2]=p*y+u*_+d*E,r[5]=p*g+u*S+d*M,r[8]=p*x+u*v+d*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,p=a*l-h*r,u=c*r-o*l,d=e*f+i*p+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/d;return t[0]=f*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=p*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=u*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cp.makeScale(t,e)),this}rotate(t){return os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cp.makeRotation(-t)),this}translate(t,e){return os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cp.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cp=new ye,ox=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ax=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ub(){let n={enabled:!0,workingColorSpace:Zl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ke&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ke&&(s.r=Aa(s.r),s.g=Aa(s.g),s.b=Aa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fr?Jl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zl]:{primaries:t,whitePoint:i,transfer:Jl,toXYZ:ox,fromXYZ:ax,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:i,transfer:Ke,toXYZ:ox,fromXYZ:ax,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),n}var Ue=ub();function or(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Aa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ca,Ou=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ca===void 0&&(ca=Kl("canvas")),ca.width=t.width,ca.height=t.height;let s=ca.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ca}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Kl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=or(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(or(e[i]/255)*255):e[i]=or(e[i]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fb=0,Pa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fb++}),this.uuid=dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ip(s[o].image)):r.push(Ip(s[o]))}else r=Ip(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ip(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ou.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var db=0,Pp=new W,Ii=class n extends Gs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Bs,s=Bs,r=Ci,o=Po,a=Ss,l=Vi,c=n.DEFAULT_ANISOTROPY,h=fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=dr(),this.name="",this.source=new Pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pp).x}get height(){return this.source.getSize(Pp).y}get depth(){return this.source.getSize(Pp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_m)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zr:t.x=t.x-Math.floor(t.x);break;case Bs:t.x=t.x<0?0:1;break;case Nu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zr:t.y=t.y-Math.floor(t.y);break;case Bs:t.y=t.y<0?0:1;break;case Nu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ii.DEFAULT_IMAGE=null;Ii.DEFAULT_MAPPING=_m;Ii.DEFAULT_ANISOTROPY=1;var cn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],d=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-y)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+y)<.1&&Math.abs(d+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(u+1)/2,E=(x+1)/2,M=(h+p)/4,m=(f+y)/4,b=(d+g)/4;return S>v&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=m/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=m/r,s=b/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-d)*(g-d)+(f-y)*(f-y)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(g-d)/_,this.y=(f-y)/_,this.z=(p-h)/_,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fu=class extends Gs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ci,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new cn(0,0,t,e),this.scissorTest=!1,this.viewport=new cn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ii({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ci,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Pa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Fu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ql=class extends Ii{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ku=class extends Ii{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ye=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,p,u,d,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,p,u,d,y,g)}set(t,e,i,s,r,o,a,l,c,h,f,p,u,d,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=p,x[3]=u,x[7]=d,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ha.setFromMatrixColumn(t,0).length(),r=1/ha.setFromMatrixColumn(t,1).length(),o=1/ha.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,u=o*f,d=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+d*c,e[5]=p-y*c,e[9]=-a*l,e[2]=y-p*c,e[6]=d+u*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,d=c*h,y=c*f;e[0]=p+y*a,e[4]=d*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-d,e[6]=y+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,d=c*h,y=c*f;e[0]=p-y*a,e[4]=-o*f,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*h,e[9]=y-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,u=o*f,d=a*h,y=a*f;e[0]=l*h,e[4]=d*c-u,e[8]=p*c+y,e[1]=l*f,e[5]=y*c+p,e[9]=u*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,u=o*c,d=a*l,y=a*c;e[0]=l*h,e[4]=y-p*f,e[8]=d*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+d,e[10]=p-y*f}else if(t.order==="XZY"){let p=o*l,u=o*c,d=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+y,e[5]=o*h,e[9]=u*f-d,e[2]=d*f-u,e[6]=a*h,e[10]=y*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pb,t,mb)}lookAt(t,e,i){let s=this.elements;return Xi.subVectors(t,e),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),Or.crossVectors(i,Xi),Or.lengthSq()===0&&(Math.abs(i.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),Or.crossVectors(i,Xi)),Or.normalize(),Wh.crossVectors(Xi,Or),s[0]=Or.x,s[4]=Wh.x,s[8]=Xi.x,s[1]=Or.y,s[5]=Wh.y,s[9]=Xi.y,s[2]=Or.z,s[6]=Wh.z,s[10]=Xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],u=i[13],d=i[2],y=i[6],g=i[10],x=i[14],_=i[3],S=i[7],v=i[11],E=i[15],M=s[0],m=s[4],b=s[8],D=s[12],R=s[1],U=s[5],k=s[9],F=s[13],z=s[2],J=s[6],it=s[10],et=s[14],Y=s[3],T=s[7],P=s[11],N=s[15];return r[0]=o*M+a*R+l*z+c*Y,r[4]=o*m+a*U+l*J+c*T,r[8]=o*b+a*k+l*it+c*P,r[12]=o*D+a*F+l*et+c*N,r[1]=h*M+f*R+p*z+u*Y,r[5]=h*m+f*U+p*J+u*T,r[9]=h*b+f*k+p*it+u*P,r[13]=h*D+f*F+p*et+u*N,r[2]=d*M+y*R+g*z+x*Y,r[6]=d*m+y*U+g*J+x*T,r[10]=d*b+y*k+g*it+x*P,r[14]=d*D+y*F+g*et+x*N,r[3]=_*M+S*R+v*z+E*Y,r[7]=_*m+S*U+v*J+E*T,r[11]=_*b+S*k+v*it+E*P,r[15]=_*D+S*F+v*et+E*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],d=t[3],y=t[7],g=t[11],x=t[15],_=l*u-c*p,S=a*u-c*f,v=a*p-l*f,E=o*u-c*h,M=o*p-l*h,m=o*f-a*h;return e*(y*_-g*S+x*v)-i*(d*_-g*E+x*M)+s*(d*S-y*E+x*m)-r*(d*v-y*M+g*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],d=t[12],y=t[13],g=t[14],x=t[15],_=e*a-i*o,S=e*l-s*o,v=e*c-r*o,E=i*l-s*a,M=i*c-r*a,m=s*c-r*l,b=h*y-f*d,D=h*g-p*d,R=h*x-u*d,U=f*g-p*y,k=f*x-u*y,F=p*x-u*g,z=_*F-S*k+v*U+E*R-M*D+m*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/z;return t[0]=(a*F-l*k+c*U)*J,t[1]=(s*k-i*F-r*U)*J,t[2]=(y*m-g*M+x*E)*J,t[3]=(p*M-f*m-u*E)*J,t[4]=(l*R-o*F-c*D)*J,t[5]=(e*F-s*R+r*D)*J,t[6]=(g*v-d*m-x*S)*J,t[7]=(h*m-p*v+u*S)*J,t[8]=(o*k-a*R+c*b)*J,t[9]=(i*R-e*k-r*b)*J,t[10]=(d*M-y*v+x*_)*J,t[11]=(f*v-h*M-u*_)*J,t[12]=(a*D-o*U-l*b)*J,t[13]=(e*U-i*D+s*b)*J,t[14]=(y*S-d*E-g*_)*J,t[15]=(h*E-f*S+p*_)*J,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,p=r*c,u=r*h,d=r*f,y=o*h,g=o*f,x=a*f,_=l*c,S=l*h,v=l*f,E=i.x,M=i.y,m=i.z;return s[0]=(1-(y+x))*E,s[1]=(u+v)*E,s[2]=(d-S)*E,s[3]=0,s[4]=(u-v)*M,s[5]=(1-(p+x))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(d+S)*m,s[9]=(g-_)*m,s[10]=(1-(p+y))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ha.set(s[0],s[1],s[2]).length(),a=ha.set(s[4],s[5],s[6]).length(),l=ha.set(s[8],s[9],s[10]).length();r<0&&(o=-o),gs.copy(this);let c=1/o,h=1/a,f=1/l;return gs.elements[0]*=c,gs.elements[1]*=c,gs.elements[2]*=c,gs.elements[4]*=h,gs.elements[5]*=h,gs.elements[6]*=h,gs.elements[8]*=f,gs.elements[9]*=f,gs.elements[10]*=f,e.setFromRotationMatrix(gs),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=rs,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),d,y;if(l)d=r/(o-r),y=o*r/(o-r);else if(a===rs)d=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ca)d=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=rs,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),u=-(i+s)/(i-s),d,y;if(l)d=1/(o-r),y=o/(o-r);else if(a===rs)d=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ca)d=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ha=new W,gs=new Ye,pb=new W(0,0,0),mb=new W(1,1,1),Or=new W,Wh=new W,Xi=new W,lx=new Ye,cx=new Bi,Yi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lx,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cx.setFromEuler(this),this.setFromQuaternion(cx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var tc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gb=0,hx=new W,ua=new Bi,er=new Ye,$h=new W,Dl=new W,xb=new W,yb=new Bi,ux=new W(1,0,0),fx=new W(0,1,0),dx=new W(0,0,1),px={type:"added"},_b={type:"removed"},fa={type:"childadded",child:null},Lp={type:"childremoved",child:null},Dp=!0,Np=!0,tn=class n extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gb++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new Yi,i=new Bi,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new ye}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=Dp,this.matrixWorldAutoUpdate=Np,this.matrixWorldNeedsUpdate=!1,this.layers=new tc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ua.setFromAxisAngle(t,e),this.quaternion.multiply(ua),this}rotateOnWorldAxis(t,e){return ua.setFromAxisAngle(t,e),this.quaternion.premultiply(ua),this}rotateX(t){return this.rotateOnAxis(ux,t)}rotateY(t){return this.rotateOnAxis(fx,t)}rotateZ(t){return this.rotateOnAxis(dx,t)}translateOnAxis(t,e){return hx.copy(t).applyQuaternion(this.quaternion),this.position.add(hx.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ux,t)}translateY(t){return this.translateOnAxis(fx,t)}translateZ(t){return this.translateOnAxis(dx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$h.copy(t):$h.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Dl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(Dl,$h,this.up):er.lookAt($h,Dl,this.up),this.quaternion.setFromRotationMatrix(er),s&&(er.extractRotation(s.matrixWorld),ua.setFromRotationMatrix(er),this.quaternion.premultiply(ua.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(px),fa.child=t,this.dispatchEvent(fa),fa.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_b),Lp.child=t,this.dispatchEvent(Lp),Lp.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),er.multiply(t.parent.matrixWorld)),t.applyMatrix4(er),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(px),fa.child=t,this.dispatchEvent(fa),fa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dl,t,xb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dl,yb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return os('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dp}static set DEFAULT_MATRIX_AUTO_UPDATE(t){os('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dp=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return os('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Np}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){os('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Np=t}};tn.DEFAULT_UP=new W(0,1,0);var Be=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},vb={type:"move"},La=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,d=.005;c.inputState.pinching&&p>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Be;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Cy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},po={h:0,s:0,l:0};function Up(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var At=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ue.workingColorSpace){if(t=Lm(t,1),e=Ae(e,0,1),i=Ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Up(o,r,t+1/3),this.g=Up(o,r,t),this.b=Up(o,r,t-1/3)}return Ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function i(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let i=Cy[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}copyLinearToSRGB(t){return this.r=Aa(t.r),this.g=Aa(t.g),this.b=Aa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return Ue.workingToColorSpace(yi.copy(this),t),Math.round(Ae(yi.r*255,0,255))*65536+Math.round(Ae(yi.g*255,0,255))*256+Math.round(Ae(yi.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(yi.copy(this),e);let i=yi.r,s=yi.g,r=yi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(yi.copy(this),e),t.r=yi.r,t.g=yi.g,t.b=yi.b,t}getStyle(t=Fn){Ue.workingToColorSpace(yi.copy(this),t);let e=yi.r,i=yi.g,s=yi.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(xs),this.setHSL(xs.h+t,xs.s+e,xs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xs),t.getHSL(po),xs.s===0&&(xs.h=po.h),po.s===0&&(po.h=xs.h);let i=$l(xs.h,po.h,e),s=$l(xs.s,po.s,e),r=$l(xs.l,po.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new At;At.NAMES=Cy;var vo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mo=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ys=new W,nr=new W,Op=new W,ir=new W,da=new W,pa=new W,mx=new W,Fp=new W,kp=new W,Bp=new W,zp=new cn,Hp=new cn,Gp=new cn,Da=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ys.subVectors(t,e),s.cross(ys);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ys.subVectors(s,e),nr.subVectors(i,e),Op.subVectors(t,e);let o=ys.dot(ys),a=ys.dot(nr),l=ys.dot(Op),c=nr.dot(nr),h=nr.dot(Op),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-a*h)*p,d=(o*h-a*l)*p;return r.set(1-u-d,d,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ir.x),l.addScaledVector(o,ir.y),l.addScaledVector(a,ir.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return zp.setScalar(0),Hp.setScalar(0),Gp.setScalar(0),zp.fromBufferAttribute(t,e),Hp.fromBufferAttribute(t,i),Gp.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(zp,r.x),o.addScaledVector(Hp,r.y),o.addScaledVector(Gp,r.z),o}static isFrontFacing(t,e,i,s){return ys.subVectors(i,e),nr.subVectors(t,e),ys.cross(nr).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ys.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),ys.cross(nr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;da.subVectors(s,i),pa.subVectors(r,i),Fp.subVectors(t,i);let l=da.dot(Fp),c=pa.dot(Fp);if(l<=0&&c<=0)return e.copy(i);kp.subVectors(t,s);let h=da.dot(kp),f=pa.dot(kp);if(h>=0&&f<=h)return e.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(da,o);Bp.subVectors(t,r);let u=da.dot(Bp),d=pa.dot(Bp);if(d>=0&&u<=d)return e.copy(r);let y=u*c-l*d;if(y<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(pa,a);let g=h*d-u*f;if(g<=0&&f-h>=0&&u-d>=0)return mx.subVectors(r,s),a=(f-h)/(f-h+(u-d)),e.copy(s).addScaledVector(mx,a);let x=1/(g+y+p);return o=y*x,a=p*x,e.copy(i).addScaledVector(da,o).addScaledVector(pa,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vs=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_s.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_s.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=_s.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_s):_s.fromBufferAttribute(r,o),_s.applyMatrix4(t.matrixWorld),this.expandByPoint(_s);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xh.copy(i.boundingBox)),Xh.applyMatrix4(t.matrixWorld),this.union(Xh)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,_s),_s.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Nl),qh.subVectors(this.max,Nl),ma.subVectors(t.a,Nl),ga.subVectors(t.b,Nl),xa.subVectors(t.c,Nl),!Vp(Mb,ma,ga,xa,qh)))return!1;Fr.subVectors(ga,ma),kr.subVectors(xa,ga),mo.subVectors(ma,xa);let e=[0,-Fr.z,Fr.y,0,-kr.z,kr.y,0,-mo.z,mo.y,Fr.z,0,-Fr.x,kr.z,0,-kr.x,mo.z,0,-mo.x,-Fr.y,Fr.x,0,-kr.y,kr.x,0,-mo.y,mo.x,0];return Vp(e,ma,ga,xa,qh)?(Yh.crossVectors(Fr,kr),e=[Yh.x,Yh.y,Yh.z],Vp(e,ma,ga,xa,qh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_s).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_s).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(sr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},sr=[new W,new W,new W,new W,new W,new W,new W,new W],_s=new W,Xh=new Vs,ma=new W,ga=new W,xa=new W,Fr=new W,kr=new W,mo=new W,Nl=new W,qh=new W,Yh=new W,go=new W,Mb=[1,0,0,0,1,0,0,0,1];function Vp(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){go.fromArray(n,r);let a=s.x*Math.abs(go.x)+s.y*Math.abs(go.y)+s.z*Math.abs(go.z),l=t.dot(go),c=e.dot(go),h=i.dot(go);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var On=new W,Zh=new wt,bb=0,on=class extends Gs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bb++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Im,this.updateRanges=[],this.gpuType=Li,this.version=0,this._normalizationScale=t!==void 0?Xf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Zh.fromBufferAttribute(this,e),Zh.applyMatrix3(t),this.setXY(e,Zh.x,Zh.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)On.fromBufferAttribute(this,e),On.applyMatrix3(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nm(t,this.array)}};var Na=class extends on{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ua=class extends on{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Zt=class extends on{constructor(t,e,i){super(new Float32Array(t),e,i)}},Sb=new Vs,Ul=new W,Wp=new W,Ws=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Sb.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ul.subVectors(t,this.center);let e=Ul.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ul,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ul.copy(t.center).add(Wp)),this.expandByPoint(Ul.copy(t.center).sub(Wp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wb=0,ss=new Ye,$p=new tn,ya=new W,qi=new Vs,Ol=new Vs,Fs=new W,Jh=new W,Kh=new W,be=class n extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wb++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qM(t)?Ua:Na)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ye().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ss.makeRotationFromQuaternion(t),this.applyMatrix4(ss),this}rotateX(t){return ss.makeRotationX(t),this.applyMatrix4(ss),this}rotateY(t){return ss.makeRotationY(t),this.applyMatrix4(ss),this}rotateZ(t){return ss.makeRotationZ(t),this.applyMatrix4(ss),this}translate(t,e,i){return ss.makeTranslation(t,e,i),this.applyMatrix4(ss),this}scale(t,e,i){return ss.makeScale(t,e,i),this.applyMatrix4(ss),this}lookAt(t){return $p.lookAt(t),$p.updateMatrix(),this.applyMatrix4($p.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ya).negate(),this.translate(ya.x,ya.y,ya.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];qi.setFromBufferAttribute(r),this.morphTargetsRelative?(Jh.addVectors(this.boundingBox.min,qi.min),Kh.addVectors(this.boundingBox.max,qi.max),this.boundingBox.expandByPoint(Jh),this.boundingBox.expandByPoint(Kh)):(this.boundingBox.expandByPoint(qi.min),this.boundingBox.expandByPoint(qi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(qi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ol.setFromBufferAttribute(a),this.morphTargetsRelative?(Jh.addVectors(qi.min,Ol.min),Kh.addVectors(qi.max,Ol.max),qi.expandByPoint(Jh),qi.expandByPoint(Kh)):(qi.expandByPoint(Ol.min),qi.expandByPoint(Ol.max))}qi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Fs.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Fs));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fs.fromBufferAttribute(a,c),l&&(ya.fromBufferAttribute(t,c),Fs.add(ya)),s=Math.max(s,i.distanceToSquared(Fs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new on(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new W,l[D]=new W;let h=new W,f=new W,p=new W,u=new wt,d=new wt,y=new wt,g=new W,x=new W;function _(D,R,U){c[D]=c[R]=c[U]=1,h.fromBufferAttribute(i,D),f.fromBufferAttribute(i,R),p.fromBufferAttribute(i,U),u.fromBufferAttribute(r,D),d.fromBufferAttribute(r,R),y.fromBufferAttribute(r,U),f.sub(h),p.sub(h),d.sub(u),y.sub(u);let k=1/(d.x*y.y-y.x*d.y);isFinite(k)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(p,-d.y).multiplyScalar(k),x.copy(p).multiplyScalar(d.x).addScaledVector(f,-y.x).multiplyScalar(k),a[D].add(g),a[R].add(g),a[U].add(g),l[D].add(x),l[R].add(x),l[U].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,R=S.length;D<R;++D){let U=S[D],k=U.start,F=U.count;for(let z=k,J=Math.min(t.count,k+F);z<J;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new W,E=new W,M=new W,m=new W;function b(D){M.fromBufferAttribute(s,D),m.copy(M);let R=a[D];v.copy(R),v.sub(M.multiplyScalar(M.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(m.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(m,v).normalize()),E.crossVectors(m,R);let k=E.dot(l[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,k)}for(let D=0,R=i.count;D<R;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let p=0,u=t.count;p<u;p+=3){let d=t.getX(p+0),y=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fs.fromBufferAttribute(t,e),Fs.normalize(),t.setXYZ(e,Fs.x,Fs.y,Fs.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),u=0,d=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?u=l[y]*a.data.stride+a.offset:u=l[y]*h;for(let x=0;x<h;x++)p[d++]=c[u++]}return new on(p,h,f)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ec=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Im,this.updateRanges=[],this.version=0,this.uuid=dr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gx(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gx(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function gx(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=dr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ri=new W,Oa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Xf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ri.fromBufferAttribute(this,e),Ri.applyMatrix4(t),this.setXYZ(e,Ri.x,Ri.y,Ri.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ri.fromBufferAttribute(this,e),Ri.applyNormalMatrix(t),this.setXYZ(e,Ri.x,Ri.y,Ri.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ri.fromBufferAttribute(this,e),Ri.transformDirection(t),this.setXYZ(e,Ri.x,Ri.y,Ri.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){jl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new on(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){jl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nm(t,this.data.array)}},Xp=new W,Eb=new W,Tb=new ye,vs=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Xp.subVectors(i,e).cross(Eb.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Xp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Tb.getNormalMatrix(t),s=this.coplanarPoint(Xp).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ab=0,Zi=class extends Gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=Kr,this.side=Jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xm,this.blendDst=ym,this.blendEquation=Co,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=Ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_y,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tu,this.stencilZFail=Tu,this.stencilZPass=Tu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new At().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new vs().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pi=class extends Zi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_a,Fl=new W,va=new W,Ma=new W,ba=new wt,kl=new wt,Iy=new Ye,jh=new W,Bl=new W,Qh=new W,xx=new wt,qp=new wt,yx=new wt,zi=class extends tn{constructor(t=new Pi){if(super(),this.isSprite=!0,this.type="Sprite",_a===void 0){_a=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ec(e,5);_a.setIndex([0,1,2,0,2,3]),_a.setAttribute("position",new Oa(i,3,0,!1)),_a.setAttribute("uv",new Oa(i,2,3,!1))}this.geometry=_a,this.material=t,this.center=new wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&he('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),va.setFromMatrixScale(this.matrixWorld),Iy.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ma.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&va.multiplyScalar(-Ma.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;tu(jh.set(-.5,-.5,0),Ma,o,va,s,r),tu(Bl.set(.5,-.5,0),Ma,o,va,s,r),tu(Qh.set(.5,.5,0),Ma,o,va,s,r),xx.set(0,0),qp.set(1,0),yx.set(1,1);let a=t.ray.intersectTriangle(jh,Bl,Qh,!1,Fl);if(a===null&&(tu(Bl.set(-.5,.5,0),Ma,o,va,s,r),qp.set(0,1),a=t.ray.intersectTriangle(jh,Qh,Bl,!1,Fl),a===null))return;let l=t.ray.origin.distanceTo(Fl);l<t.near||l>t.far||e.push({distance:l,point:Fl.clone(),uv:Da.getInterpolation(Fl,jh,Bl,Qh,xx,qp,yx,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function tu(n,t,e,i,s,r){ba.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(kl.x=r*ba.x-s*ba.y,kl.y=s*ba.x+r*ba.y):kl.copy(ba),n.copy(t),n.x+=kl.x,n.y+=kl.y,n.applyMatrix4(Iy)}var rr=new W,Yp=new W,eu=new W,nu=new W,Fa=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rr.copy(this.origin).addScaledVector(this.direction,e),rr.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Yp.copy(t).add(e).multiplyScalar(.5),eu.copy(e).sub(t).normalize(),nu.copy(this.origin).sub(Yp);let r=t.distanceTo(e)*.5,o=-this.direction.dot(eu),a=nu.dot(this.direction),l=-nu.dot(eu),c=nu.lengthSq(),h=Math.abs(1-o*o),f,p,u,d;if(h>0)if(f=o*l-a,p=o*a-l,d=r*h,f>=0)if(p>=-d)if(p<=d){let y=1/h;f*=y,p*=y,u=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p<=-d?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=d?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Yp).addScaledVector(eu,p),u}intersectSphere(t,e){if(t.radius<0)return null;rr.subVectors(t.center,this.origin);let i=rr.dot(this.direction),s=rr.dot(rr)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,rr)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,p=t.y-o.y,u=t.z-o.z,d=e.x-o.x,y=e.y-o.y,g=e.z-o.z,x=i.x-o.x,_=i.y-o.y,S=i.z-o.z,v=Math.abs(l),E=Math.abs(c),M=Math.abs(h),m,b,D,R,U,k,F,z,J,it,et,Y;if(v>=E&&v>=M?(D=l,k=f,J=d,Y=x,l>=0?(m=c,b=h,R=p,U=u,F=y,z=g,it=_,et=S):(m=h,b=c,R=u,U=p,F=g,z=y,it=S,et=_)):E>=M?(D=c,k=p,J=y,Y=_,c>=0?(m=h,b=l,R=u,U=f,F=g,z=d,it=S,et=x):(m=l,b=h,R=f,U=u,F=d,z=g,it=x,et=S)):(D=h,k=u,J=g,Y=S,h>=0?(m=l,b=c,R=f,U=p,F=d,z=y,it=x,et=_):(m=c,b=l,R=p,U=f,F=y,z=d,it=_,et=x)),D===0)return null;let T=m/D,P=b/D,N=1/D,H=R-T*k,nt=U-P*k,q=F-T*J,st=z-P*J,dt=it-T*Y,ot=et-P*Y,ut=dt*st-ot*q,Et=H*ot-nt*dt,Bt=q*nt-st*H;if(s){if(ut<0||Et<0||Bt<0)return null}else if((ut<0||Et<0||Bt<0)&&(ut>0||Et>0||Bt>0))return null;let Ot=ut+Et+Bt;if(Ot===0)return null;let Xt=N*(ut*k+Et*J+Bt*Y);return(Ot>0?Xt<0:Xt>0)?null:this.at(Xt/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_x=new Ye,xo=new Fa,iu=new Ws,vx=new W,su=new W,ru=new W,ou=new W,Mx=new W,bx=new W,Sx=new W,au=new wt,lu=new wt,cu=new wt,Zp=new cn,hu=new cn,wx=new W,uu=new W,Kt=class extends tn{constructor(t=new be,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){hu.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Zp.fromBufferAttribute(o[c],e),a?hu.addScaledVector(Zp,f):hu.addScaledVector(Zp.sub(i),f))}i.add(hu)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),iu.copy(i.boundingSphere),iu.applyMatrix4(r),xo.copy(t.ray).recast(t.near),!(iu.containsPoint(xo.origin)===!1&&(xo.intersectSphere(iu,vx)===null||xo.origin.distanceToSquared(vx)>(t.far-t.near)**2))&&(_x.copy(r).invert(),xo.copy(t.ray).applyMatrix4(_x),!(i.boundingBox!==null&&xo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xo)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,y=p.length;d<y;d++){let g=p[d],x=o[g.materialIndex],_=Math.max(g.start,u.start),S=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let v=_,E=S;v<E;v+=3){let M=a.getX(v),m=a.getX(v+1),b=a.getX(v+2);s=fu(this,x,t,i,c,h,f,M,m,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let g=d,x=y;g<x;g+=3){let _=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);s=fu(this,o,t,i,c,h,f,_,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,y=p.length;d<y;d++){let g=p[d],x=o[g.materialIndex],_=Math.max(g.start,u.start),S=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let v=_,E=S;v<E;v+=3){let M=v,m=v+1,b=v+2;s=fu(this,x,t,i,c,h,f,M,m,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let g=d,x=y;g<x;g+=3){let _=g,S=g+1,v=g+2;s=fu(this,o,t,i,c,h,f,_,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Rb(n,t,e,i,s,r,o,a){let l;if(t.side===Ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Jr,a),l===null)return null;uu.copy(a),uu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(uu);return c<e.near||c>e.far?null:{distance:c,point:uu.clone(),object:n}}function fu(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,su),n.getVertexAttribute("position",l,ru),n.getVertexAttribute("position",c,ou);let h=Rb(n,t,e,i,su,ru,ou,wx);if(h){let f=new W;Da.getBarycoord(wx,su,ru,ou,f),s&&(n.getVertexAttribute("uv",a,au),n.getVertexAttribute("uv",l,lu),n.getVertexAttribute("uv",c,cu),h.uv=new wt().addScaledVector(au,f.x).addScaledVector(lu,f.y).addScaledVector(cu,f.z)),r&&(n.getVertexAttribute("uv1",a,au),n.getVertexAttribute("uv1",l,lu),n.getVertexAttribute("uv1",c,cu),h.uv1=new wt().addScaledVector(au,f.x).addScaledVector(lu,f.y).addScaledVector(cu,f.z)),o&&(n.getVertexAttribute("normal",a,Mx),n.getVertexAttribute("normal",l,bx),n.getVertexAttribute("normal",c,Sx),h.normal=new W().addScaledVector(Mx,f.x).addScaledVector(bx,f.y).addScaledVector(Sx,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new W,materialIndex:0};Da.getNormal(su,ru,ou,p.normal),h.face=p,h.barycoord=f}return h}var nc=class extends Ii{constructor(t=null,e=1,i=1,s,r,o,a,l,c=wn,h=wn,f,p){super(null,o,a,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=class extends on{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sa=new Ye,Ex=new Ye,du=[],Tx=new Vs,Cb=new Ye,zl=new Kt,Hl=new Ws,vi=class extends Kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cb)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sa),Tx.copy(t.boundingBox).applyMatrix4(Sa),this.boundingBox.union(Tx)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ws),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sa),Hl.copy(t.boundingSphere).applyMatrix4(Sa),this.boundingSphere.union(Hl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(zl.geometry=this.geometry,zl.material=this.material,zl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hl.copy(this.boundingSphere),Hl.applyMatrix4(i),t.ray.intersectsSphere(Hl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sa),Ex.multiplyMatrices(i,Sa),zl.matrixWorld=Ex,zl.raycast(t,du);for(let o=0,a=du.length;o<a;o++){let l=du[o];l.instanceId=r,l.object=this,e.push(l)}du.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new nc(new Float32Array(s*this.count),s,this.count,ff,Li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},yo=new Ws,Ib=new wt(.5,.5),pu=new W,Gr=class{constructor(t=new vs,e=new vs,i=new vs,s=new vs,r=new vs,o=new vs){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=rs,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],d=r[8],y=r[9],g=r[10],x=r[11],_=r[12],S=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,u-h,x-d,E-_).normalize(),s[1].setComponents(c+o,u+h,x+d,E+_).normalize(),s[2].setComponents(c+a,u+f,x+y,E+S).normalize(),s[3].setComponents(c-a,u-f,x-y,E-S).normalize(),i)s[4].setComponents(l,p,g,v).normalize(),s[5].setComponents(c-l,u-p,x-g,E-v).normalize();else if(s[4].setComponents(c-l,u-p,x-g,E-v).normalize(),e===rs)s[5].setComponents(c+l,u+p,x+g,E+v).normalize();else if(e===Ca)s[5].setComponents(l,p,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yo)}intersectsSprite(t){yo.center.set(0,0,0);let e=Ib.distanceTo(t.center);return yo.radius=.7071067811865476+e,yo.applyMatrix4(t.matrixWorld),this.intersectsSphere(yo)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(pu.x=s.normal.x>0?t.max.x:t.min.x,pu.y=s.normal.y>0?t.max.y:t.min.y,pu.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pu)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ax=new Ye,Bu=class n{constructor(){this.coordinateSystem=rs,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ax.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Gr),i[s].setFromProjectionMatrix(Ax,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Vr=class extends Zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},zu=new W,Hu=new W,Rx=new Ye,Gl=new Fa,mu=new Ws,Jp=new W,Cx=new W,Gu=class extends tn{constructor(t=new be,e=new Vr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)zu.fromBufferAttribute(e,s-1),Hu.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=zu.distanceTo(Hu);t.setAttribute("lineDistance",new Zt(i,1))}else ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),mu.copy(i.boundingSphere),mu.applyMatrix4(s),mu.radius+=r,t.ray.intersectsSphere(mu)===!1)return;Rx.copy(s).invert(),Gl.copy(t.ray).applyMatrix4(Rx);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let y=u,g=d-1;y<g;y+=c){let x=h.getX(y),_=h.getX(y+1),S=gu(this,t,Gl,l,x,_,y);S&&e.push(S)}if(this.isLineLoop){let y=h.getX(d-1),g=h.getX(u),x=gu(this,t,Gl,l,y,g,d-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let y=u,g=d-1;y<g;y+=c){let x=gu(this,t,Gl,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=gu(this,t,Gl,l,d-1,u,d-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gu(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(zu.fromBufferAttribute(a,s),Hu.fromBufferAttribute(a,r),e.distanceSqToSegment(zu,Hu,Jp,Cx)>i)return;Jp.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Jp);if(!(c<t.near||c>t.far))return{distance:c,point:Cx.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Ix=new W,Px=new W,bo=class extends Gu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ix.fromBufferAttribute(e,s),Px.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ix.distanceTo(Px);t.setAttribute("lineDistance",new Zt(i,1))}else ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ar=class extends Zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lx=new Ye,rm=new Fa,xu=new Ws,yu=new W,Wr=class extends tn{constructor(t=new be,e=new ar){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xu.copy(i.boundingSphere),xu.applyMatrix4(s),xu.radius+=r,t.ray.intersectsSphere(xu)===!1)return;Lx.copy(s).invert(),rm.copy(t.ray).applyMatrix4(Lx);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let d=p,y=u;d<y;d++){let g=c.getX(d);yu.fromBufferAttribute(f,g),Dx(yu,g,l,s,t,e,this)}}else{let p=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let d=p,y=u;d<y;d++)yu.fromBufferAttribute(f,d),Dx(yu,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dx(n,t,e,i,s,r,o){let a=rm.distanceSqToPoint(n);if(a<e){let l=new W;rm.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ic=class extends Ii{constructor(t=[],e=ur,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ms=class extends Ii{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var lr=class extends Ii{constructor(t,e,i=bs,s,r,o,a=wn,l=wn,c,h=Hs,f=1){if(h!==Hs&&h!==Xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sc=class extends lr{constructor(t,e=bs,i=ur,s,r,o=wn,a=wn,l,c=Hs){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},rc=class extends Ii{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},In=class n extends be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,u=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function d(y,g,x,_,S,v,E,M,m,b,D){let R=v/m,U=E/b,k=v/2,F=E/2,z=M/2,J=m+1,it=b+1,et=0,Y=0,T=new W;for(let P=0;P<it;P++){let N=P*U-F;for(let H=0;H<J;H++){let nt=H*R-k;T[y]=nt*_,T[g]=N*S,T[x]=z,c.push(T.x,T.y,T.z),T[y]=0,T[g]=0,T[x]=M>0?1:-1,h.push(T.x,T.y,T.z),f.push(H/m),f.push(1-P/b),et+=1}}for(let P=0;P<b;P++)for(let N=0;N<m;N++){let H=p+N+J*P,nt=p+N+J*(P+1),q=p+(N+1)+J*(P+1),st=p+(N+1)+J*P;l.push(H,nt,st),l.push(nt,q,st),Y+=6}a.addGroup(u,Y,D),u+=Y,p+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $r=class n extends be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new W,h=new wt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let u=i+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},li=class n extends be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],d=0,y=[],g=i/2,x=0;_(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(u,2));function _(){let v=new W,E=new W,M=0,m=(e-t)/i;for(let b=0;b<=r;b++){let D=[],R=b/r,U=R*(e-t)+t;for(let k=0;k<=s;k++){let F=k/s,z=F*l+a,J=Math.sin(z),it=Math.cos(z);E.x=U*J,E.y=-R*i+g,E.z=U*it,f.push(E.x,E.y,E.z),v.set(J,m,it).normalize(),p.push(v.x,v.y,v.z),u.push(F,1-R),D.push(d++)}y.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let R=y[D][b],U=y[D+1][b],k=y[D+1][b+1],F=y[D][b+1];(t>0||D!==0)&&(h.push(R,U,F),M+=3),(e>0||D!==r-1)&&(h.push(U,k,F),M+=3)}c.addGroup(x,M,0),x+=M}function S(v){let E=d,M=new wt,m=new W,b=0,D=v===!0?t:e,R=v===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,g*R,0),p.push(0,R,0),u.push(.5,.5),d++;let U=d;for(let k=0;k<=s;k++){let z=k/s*l+a,J=Math.cos(z),it=Math.sin(z);m.x=D*it,m.y=g*R,m.z=D*J,f.push(m.x,m.y,m.z),p.push(0,R,0),M.x=J*.5+.5,M.y=it*.5*R+.5,u.push(M.x,M.y),d++}for(let k=0;k<s;k++){let F=E+k,z=U+k;v===!0?h.push(z,z+1,F):h.push(z+1,z,F),b+=3}c.addGroup(x,b,v===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xr=class n extends li{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oc=class n extends be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let S=new W,v=new W,E=new W;for(let M=0;M<e.length;M+=3)u(e[M+0],S),u(e[M+1],v),u(e[M+2],E),l(S,v,E,_)}function l(_,S,v,E){let M=E+1,m=[];for(let b=0;b<=M;b++){m[b]=[];let D=_.clone().lerp(v,b/M),R=S.clone().lerp(v,b/M),U=M-b;for(let k=0;k<=U;k++)k===0&&b===M?m[b][k]=D:m[b][k]=D.clone().lerp(R,k/U)}for(let b=0;b<M;b++)for(let D=0;D<2*(M-b)-1;D++){let R=Math.floor(D/2);D%2===0?(p(m[b][R+1]),p(m[b+1][R]),p(m[b][R])):(p(m[b][R+1]),p(m[b+1][R+1]),p(m[b+1][R]))}}function c(_){let S=new W;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(_),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let _=new W;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let v=g(_)/2/Math.PI+.5,E=x(_)/Math.PI+.5;o.push(v,1-E)}d(),f()}function f(){for(let _=0;_<o.length;_+=6){let S=o[_+0],v=o[_+2],E=o[_+4],M=Math.max(S,v,E),m=Math.min(S,v,E);M>.9&&m<.1&&(S<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function u(_,S){let v=_*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function d(){let _=new W,S=new W,v=new W,E=new W,M=new wt,m=new wt,b=new wt;for(let D=0,R=0;D<r.length;D+=9,R+=6){_.set(r[D+0],r[D+1],r[D+2]),S.set(r[D+3],r[D+4],r[D+5]),v.set(r[D+6],r[D+7],r[D+8]),M.set(o[R+0],o[R+1]),m.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),E.copy(_).add(S).add(v).divideScalar(3);let U=g(E);y(M,R+0,_,U),y(m,R+2,S,U),y(b,R+4,v,U)}}function y(_,S,v,E){E<0&&_.x===1&&(o[S]=_.x-1),v.x===0&&v.z===0&&(o[S]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},ei=class n extends oc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ji=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,u=(o-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new wt:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new W,s=[],r=[],o=[],a=new W,l=new Ye;for(let u=0;u<=t;u++){let d=u/t;s[u]=this.getTangentAt(d,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(Ae(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,d))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ae(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],u*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ka=class extends Ji{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new wt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*f+this.aX,c=p*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vu=class extends ka{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Um(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;p*=h,u*=h,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Nx=new W,Ux=new W,Kp=new Um,jp=new Um,Qp=new Um,Ba=class extends Ji{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new W){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ux.subVectors(s[0],s[1]).add(s[0]),c=Ux);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nx.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nx),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),u),y=Math.pow(f.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(h),u);y<1e-4&&(y=1),d<1e-4&&(d=y),g<1e-4&&(g=y),Kp.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,d,y,g),jp.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,d,y,g),Qp.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,d,y,g)}else this.curveType==="catmullrom"&&(Kp.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),jp.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Qp.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return i.set(Kp.calc(l),jp.calc(l),Qp.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ox(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Pb(n,t){let e=1-n;return e*e*t}function Lb(n,t){return 2*(1-n)*n*t}function Db(n,t){return n*n*t}function Xl(n,t,e,i){return Pb(n,t)+Lb(n,e)+Db(n,i)}function Nb(n,t){let e=1-n;return e*e*e*t}function Ub(n,t){let e=1-n;return 3*e*e*n*t}function Ob(n,t){return 3*(1-n)*n*n*t}function Fb(n,t){return n*n*n*t}function ql(n,t,e,i,s){return Nb(n,t)+Ub(n,e)+Ob(n,i)+Fb(n,s)}var ac=class extends Ji{constructor(t=new wt,e=new wt,i=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new wt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ql(t,s.x,r.x,o.x,a.x),ql(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wu=class extends Ji{constructor(t=new W,e=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new W){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ql(t,s.x,r.x,o.x,a.x),ql(t,s.y,r.y,o.y,a.y),ql(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lc=class extends Ji{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$u=class extends Ji{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends Ji{constructor(t=new wt,e=new wt,i=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new wt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Xl(t,s.x,r.x,o.x),Xl(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xu=class extends Ji{constructor(t=new W,e=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new W){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Xl(t,s.x,r.x,o.x),Xl(t,s.y,r.y,o.y),Xl(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hc=class extends Ji{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Ox(a,l.x,c.x,h.x,f.x),Ox(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},om=Object.freeze({__proto__:null,ArcCurve:Vu,CatmullRomCurve3:Ba,CubicBezierCurve:ac,CubicBezierCurve3:Wu,EllipseCurve:ka,LineCurve:lc,LineCurve3:$u,QuadraticBezierCurve:cc,QuadraticBezierCurve3:Xu,SplineCurve:hc}),qu=class extends Ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new om[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new om[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},uc=class extends qu{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new lc(this.currentPoint.clone(),new wt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new cc(this.currentPoint.clone(),new wt(t,e),new wt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ac(this.currentPoint.clone(),new wt(t,e),new wt(i,s),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new hc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new ka(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hi=class extends uc{constructor(t){super(t),this.uuid=dr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new uc().fromJSON(s))}return this}};function kb(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Py(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Vb(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let p=e;p<s;p+=e){let u=n[p],d=n[p+1];u<a&&(a=u),d<l&&(l=d),u>h&&(h=u),d>f&&(f=d)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return fc(r,o,e,a,l,c,0),o}function Py(n,t,e,i,s){let r;if(s===tS(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Fx(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Fx(o/i|0,n[o],n[o+1],r);return r&&za(r,r.next)&&(pc(r),r=r.next),r}function So(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(za(e,e.next)||Sn(e.prev,e,e.next)===0)){if(pc(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function fc(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Yb(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?zb(n,i,s,r):Bb(n)){t.push(l.i,n.i,c.i),pc(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Hb(So(n),t),fc(n,t,e,i,s,r,2)):o===2&&Gb(n,t,e,i,s,r):fc(So(n),t,e,i,s,r,1);break}}}function Bb(n){let t=n.prev,e=n,i=n.next;if(Sn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),p=Math.max(s,r,o),u=Math.max(a,l,c),d=i.next;for(;d!==t;){if(d.x>=h&&d.x<=p&&d.y>=f&&d.y<=u&&Vl(s,a,r,l,o,c,d.x,d.y)&&Sn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function zb(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Sn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,p=o.y,u=Math.min(a,l,c),d=Math.min(h,f,p),y=Math.max(a,l,c),g=Math.max(h,f,p),x=am(u,d,t,e,i),_=am(y,g,t,e,i),S=n.prevZ,v=n.nextZ;for(;S&&S.z>=x&&v&&v.z<=_;){if(S.x>=u&&S.x<=y&&S.y>=d&&S.y<=g&&S!==s&&S!==o&&Vl(a,h,l,f,c,p,S.x,S.y)&&Sn(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=u&&v.x<=y&&v.y>=d&&v.y<=g&&v!==s&&v!==o&&Vl(a,h,l,f,c,p,v.x,v.y)&&Sn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=x;){if(S.x>=u&&S.x<=y&&S.y>=d&&S.y<=g&&S!==s&&S!==o&&Vl(a,h,l,f,c,p,S.x,S.y)&&Sn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=_;){if(v.x>=u&&v.x<=y&&v.y>=d&&v.y<=g&&v!==s&&v!==o&&Vl(a,h,l,f,c,p,v.x,v.y)&&Sn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Hb(n,t){let e=n;do{let i=e.prev,s=e.next.next;!za(i,s)&&Dy(i,e,e.next,s)&&dc(i,s)&&dc(s,i)&&(t.push(i.i,e.i,s.i),pc(e),pc(e.next),e=n=s),e=e.next}while(e!==n);return So(e)}function Gb(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kb(o,a)){let l=Ny(o,a);o=So(o,o.next),l=So(l,l.next),fc(o,t,e,i,s,r,0),fc(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Vb(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Py(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Jb(c))}s.sort(Wb);for(let r=0;r<s.length;r++)e=$b(s[r],e);return e}function Wb(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function $b(n,t){let e=Xb(n,t);if(!e)return t;let i=Ny(e,n);return So(i,i.next),So(e,e.next)}function Xb(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(za(n,e))return e;do{if(za(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Ly(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);dc(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&qb(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function qb(n,t){return Sn(n.prev,n,t.prev)<0&&Sn(t.next,n,n.next)<0}function Yb(n,t,e,i){let s=n;do s.z===0&&(s.z=am(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Zb(s)}function Zb(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function am(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Jb(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ly(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Vl(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Ly(n,t,e,i,s,r,o,a)}function Kb(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!jb(n,t)&&(dc(n,t)&&dc(t,n)&&Qb(n,t)&&(Sn(n.prev,n,t.prev)||Sn(n,t.prev,t))||za(n,t)&&Sn(n.prev,n,n.next)>0&&Sn(t.prev,t,t.next)>0)}function Sn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function za(n,t){return n.x===t.x&&n.y===t.y}function Dy(n,t,e,i){let s=vu(Sn(n,t,e)),r=vu(Sn(n,t,i)),o=vu(Sn(e,i,n)),a=vu(Sn(e,i,t));return!!(s!==r&&o!==a||s===0&&_u(n,e,t)||r===0&&_u(n,i,t)||o===0&&_u(e,n,i)||a===0&&_u(e,t,i))}function _u(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function vu(n){return n>0?1:n<0?-1:0}function jb(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Dy(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function dc(n,t){return Sn(n.prev,n,n.next)<0?Sn(n,t,n.next)>=0&&Sn(n,n.prev,t)>=0:Sn(n,t,n.prev)<0||Sn(n,n.next,t)<0}function Qb(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ny(n,t){let e=lm(n.i,n.x,n.y),i=lm(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Fx(n,t,e,i){let s=lm(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function pc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function lm(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tS(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var cm=class{static triangulate(t,e,i=2){return kb(t,e,i)}},zs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];kx(t),Bx(i,t);let o=t.length;e.forEach(kx);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Bx(i,e[l]);let a=cm.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function kx(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Bx(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var cr=class n extends be{constructor(t=new Hi([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:eS,S,v=!1,E,M,m,b;if(x){S=x.getSpacedPoints(h),v=!0,p=!1;let gt=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,gt),M=new W,m=new W,b=new W}p||(g=0,u=0,d=0,y=0);let D=a.extractPoints(c),R=D.shape,U=D.holes;!zs.isClockWise(R)&&(R=R.reverse());for(let gt=0,Dt=U.length;gt<Dt;gt++){let Lt=U[gt];zs.isClockWise(Lt)&&(U[gt]=Lt.reverse())}function F(gt){let Lt=10000000000000001e-36,qt=gt[0];for(let Ft=1;Ft<=gt.length;Ft++){let ie=Ft%gt.length,Vt=gt[ie],ne=Vt.x-qt.x,Te=Vt.y-qt.y,Ee=ne*ne+Te*Te,j=Math.max(Math.abs(Vt.x),Math.abs(Vt.y),Math.abs(qt.x),Math.abs(qt.y)),Ge=Lt*j*j;if(Ee<=Ge){gt.splice(ie,1),Ft--;continue}qt=Vt}}F(R),U.forEach(F);let z=U.length,J=R;for(let gt=0;gt<z;gt++){let Dt=U[gt];R=R.concat(Dt)}function it(gt,Dt,Lt){return Dt||he("ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(Dt,Lt)}let et=R.length;function Y(gt,Dt,Lt){let qt,Ft,ie,Vt=gt.x-Dt.x,ne=gt.y-Dt.y,Te=Lt.x-gt.x,Ee=Lt.y-gt.y,j=Vt*Vt+ne*ne,Ge=Vt*Ee-ne*Te;if(Math.abs(Ge)>Number.EPSILON){let Me=Math.sqrt(j),Xe=Math.sqrt(Te*Te+Ee*Ee),V=Dt.x-ne/Me,xt=Dt.y+Vt/Me,lt=Lt.x-Ee/Xe,vt=Lt.y+Te/Xe,L=((lt-V)*Ee-(vt-xt)*Te)/(Vt*Ee-ne*Te);qt=V+Vt*L-gt.x,Ft=xt+ne*L-gt.y;let A=qt*qt+Ft*Ft;if(A<=2)return new wt(qt,Ft);ie=Math.sqrt(A/2)}else{let Me=!1;Vt>Number.EPSILON?Te>Number.EPSILON&&(Me=!0):Vt<-Number.EPSILON?Te<-Number.EPSILON&&(Me=!0):Math.sign(ne)===Math.sign(Ee)&&(Me=!0),Me?(qt=-ne,Ft=Vt,ie=Math.sqrt(j)):(qt=Vt,Ft=ne,ie=Math.sqrt(j/2))}return new wt(qt/ie,Ft/ie)}let T=[];for(let gt=0,Dt=J.length,Lt=Dt-1,qt=gt+1;gt<Dt;gt++,Lt++,qt++)Lt===Dt&&(Lt=0),qt===Dt&&(qt=0),T[gt]=Y(J[gt],J[Lt],J[qt]);let P=[],N,H=T.concat();for(let gt=0,Dt=z;gt<Dt;gt++){let Lt=U[gt];N=[];for(let qt=0,Ft=Lt.length,ie=Ft-1,Vt=qt+1;qt<Ft;qt++,ie++,Vt++)ie===Ft&&(ie=0),Vt===Ft&&(Vt=0),N[qt]=Y(Lt[qt],Lt[ie],Lt[Vt]);P.push(N),H=H.concat(N)}let nt;if(g===0)nt=zs.triangulateShape(J,U);else{let gt=[],Dt=[];for(let Lt=0;Lt<g;Lt++){let qt=Lt/g,Ft=u*Math.cos(qt*Math.PI/2),ie=d*Math.sin(qt*Math.PI/2)+y;for(let Vt=0,ne=J.length;Vt<ne;Vt++){let Te=it(J[Vt],T[Vt],ie);Et(Te.x,Te.y,-Ft),qt===0&&gt.push(Te)}for(let Vt=0,ne=z;Vt<ne;Vt++){let Te=U[Vt];N=P[Vt];let Ee=[];for(let j=0,Ge=Te.length;j<Ge;j++){let Me=it(Te[j],N[j],ie);Et(Me.x,Me.y,-Ft),qt===0&&Ee.push(Me)}qt===0&&Dt.push(Ee)}}nt=zs.triangulateShape(gt,Dt)}let q=nt.length,st=d+y;for(let gt=0;gt<et;gt++){let Dt=p?it(R[gt],H[gt],st):R[gt];v?(m.copy(E.normals[0]).multiplyScalar(Dt.x),M.copy(E.binormals[0]).multiplyScalar(Dt.y),b.copy(S[0]).add(m).add(M),Et(b.x,b.y,b.z)):Et(Dt.x,Dt.y,0)}for(let gt=1;gt<=h;gt++)for(let Dt=0;Dt<et;Dt++){let Lt=p?it(R[Dt],H[Dt],st):R[Dt];v?(m.copy(E.normals[gt]).multiplyScalar(Lt.x),M.copy(E.binormals[gt]).multiplyScalar(Lt.y),b.copy(S[gt]).add(m).add(M),Et(b.x,b.y,b.z)):Et(Lt.x,Lt.y,f/h*gt)}for(let gt=g-1;gt>=0;gt--){let Dt=gt/g,Lt=u*Math.cos(Dt*Math.PI/2),qt=d*Math.sin(Dt*Math.PI/2)+y;for(let Ft=0,ie=J.length;Ft<ie;Ft++){let Vt=it(J[Ft],T[Ft],qt);Et(Vt.x,Vt.y,f+Lt)}for(let Ft=0,ie=U.length;Ft<ie;Ft++){let Vt=U[Ft];N=P[Ft];for(let ne=0,Te=Vt.length;ne<Te;ne++){let Ee=it(Vt[ne],N[ne],qt);v?Et(Ee.x,Ee.y+S[h-1].y,S[h-1].x+Lt):Et(Ee.x,Ee.y,f+Lt)}}}dt(),ot();function dt(){let gt=s.length/3;if(p){let Dt=0,Lt=et*Dt;for(let qt=0;qt<q;qt++){let Ft=nt[qt];Bt(Ft[2]+Lt,Ft[1]+Lt,Ft[0]+Lt)}Dt=h+g*2,Lt=et*Dt;for(let qt=0;qt<q;qt++){let Ft=nt[qt];Bt(Ft[0]+Lt,Ft[1]+Lt,Ft[2]+Lt)}}else{for(let Dt=0;Dt<q;Dt++){let Lt=nt[Dt];Bt(Lt[2],Lt[1],Lt[0])}for(let Dt=0;Dt<q;Dt++){let Lt=nt[Dt];Bt(Lt[0]+et*h,Lt[1]+et*h,Lt[2]+et*h)}}i.addGroup(gt,s.length/3-gt,0)}function ot(){let gt=s.length/3,Dt=0;ut(J,Dt),Dt+=J.length;for(let Lt=0,qt=U.length;Lt<qt;Lt++){let Ft=U[Lt];ut(Ft,Dt),Dt+=Ft.length}i.addGroup(gt,s.length/3-gt,1)}function ut(gt,Dt){let Lt=gt.length;for(;--Lt>=0;){let qt=Lt,Ft=Lt-1;Ft<0&&(Ft=gt.length-1);for(let ie=0,Vt=h+g*2;ie<Vt;ie++){let ne=et*ie,Te=et*(ie+1),Ee=Dt+qt+ne,j=Dt+Ft+ne,Ge=Dt+Ft+Te,Me=Dt+qt+Te;Ot(Ee,j,Ge,Me)}}}function Et(gt,Dt,Lt){l.push(gt),l.push(Dt),l.push(Lt)}function Bt(gt,Dt,Lt){Xt(gt),Xt(Dt),Xt(Lt);let qt=s.length/3,Ft=_.generateTopUV(i,s,qt-3,qt-2,qt-1);ge(Ft[0]),ge(Ft[1]),ge(Ft[2])}function Ot(gt,Dt,Lt,qt){Xt(gt),Xt(Dt),Xt(qt),Xt(Dt),Xt(Lt),Xt(qt);let Ft=s.length/3,ie=_.generateSideWallUV(i,s,Ft-6,Ft-3,Ft-2,Ft-1);ge(ie[0]),ge(ie[1]),ge(ie[3]),ge(ie[1]),ge(ie[2]),ge(ie[3])}function Xt(gt){s.push(l[gt*3+0]),s.push(l[gt*3+1]),s.push(l[gt*3+2])}function ge(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return nS(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new om[s.type]().fromJSON(s)),new n(i,t.options)}},eS={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new wt(r,o),new wt(a,l),new wt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],p=t[s*3],u=t[s*3+1],d=t[s*3+2],y=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new wt(o,1-l),new wt(c,1-f),new wt(p,1-d),new wt(y,1-x)]:[new wt(a,1-l),new wt(h,1-f),new wt(u,1-d),new wt(g,1-x)]}};function nS(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var as=class n extends oc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},mc=class n extends be{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new W,p=new wt,u=new W,d=new W,y=new W,g=0,x=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,u.x=x*1,u.y=-g,u.z=x*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,u.x=x*1,u.y=-g,u.z=x*0,d.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(d)}for(let _=0;_<=e;_++){let S=i+_*h*s,v=Math.sin(S),E=Math.cos(S);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*v,f.y=t[M].y,f.z=t[M].x*E,o.push(f.x,f.y,f.z),p.x=_/e,p.y=M/(t.length-1),a.push(p.x,p.y);let m=l[3*M+0]*v,b=l[3*M+1],D=l[3*M+0]*E;c.push(m,b,D)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){let v=S+_*t.length,E=v,M=v+t.length,m=v+t.length+1,b=v+1;r.push(E,M,b),r.push(m,b,M)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var $n=class n extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,p=e/l,u=[],d=[],y=[],g=[];for(let x=0;x<h;x++){let _=x*p-o;for(let S=0;S<c;S++){let v=S*f-r;d.push(v,-_,0),y.push(0,0,1),g.push(S/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let S=_+c*x,v=_+c*(x+1),E=_+1+c*(x+1),M=_+1+c*x;u.push(S,v,M),u.push(v,E,M)}this.setIndex(u),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(y,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},gc=class n extends be{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,p=(e-t)/s,u=new W,d=new wt;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let x=r+g/i*o;u.x=f*Math.cos(x),u.y=f*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),d.x=(u.x/e+1)/2,d.y=(u.y/e+1)/2,h.push(d.x,d.y)}f+=p}for(let y=0;y<s;y++){let g=y*(i+1);for(let x=0;x<i;x++){let _=x+g,S=_,v=_+i+1,E=_+i+2,M=_+1;a.push(S,v,M),a.push(v,E,M)}}this.setIndex(a),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},wo=class n extends be{constructor(t=new Hi([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(o,2));function c(h){let f=s.length/3,p=h.extractPoints(e),u=p.shape,d=p.holes;zs.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,x=d.length;g<x;g++){let _=d[g];zs.isClockWise(_)===!0&&(d[g]=_.reverse())}let y=zs.triangulateShape(u,d);for(let g=0,x=d.length;g<x;g++){let _=d[g];u=u.concat(_)}for(let g=0,x=u.length;g<x;g++){let _=u[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,x=y.length;g<x;g++){let _=y[g],S=_[0]+f,v=_[1]+f,E=_[2]+f;i.push(S,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return iS(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function iS(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Pn=class n extends be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new W,p=new W,u=[],d=[],y=[],g=[];for(let x=0;x<=i;x++){let _=[],S=x/i,v=o+S*a,E=t*Math.cos(v),M=Math.sqrt(t*t-E*E),m=0;x===0&&o===0?m=.5/e:x===i&&l===Math.PI&&(m=-.5/e);for(let b=0;b<=e;b++){let D=b/e,R=s+D*r;f.x=-M*Math.cos(R),f.y=E,f.z=M*Math.sin(R),d.push(f.x,f.y,f.z),p.copy(f).normalize(),y.push(p.x,p.y,p.z),g.push(D+m,1-S),_.push(c++)}h.push(_)}for(let x=0;x<i;x++)for(let _=0;_<e;_++){let S=h[x][_+1],v=h[x][_],E=h[x+1][_],M=h[x+1][_+1];(x!==0||o>0)&&u.push(S,v,M),(x!==i-1||l<Math.PI)&&u.push(v,E,M)}this.setIndex(u),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(y,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xn=class n extends be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],p=new W,u=new W,d=new W;for(let y=0;y<=i;y++){let g=o+y/i*a;for(let x=0;x<=s;x++){let _=x/s*r;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),f.push(x/s),f.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,_=(s+1)*(y-1)+g-1,S=(s+1)*(y-1)+g,v=(s+1)*y+g;l.push(x,_,v),l.push(_,S,v)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Do(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(zx(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(zx(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function bi(n){let t={};for(let e=0;e<n.length;e++){let i=Do(n[e]);for(let s in i)t[s]=i[s]}return t}function zx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function sS(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Om(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}var pr={clone:Do,merge:bi},rS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rS,this.fragmentShader=oS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Do(t.uniforms),this.uniformsGroups=sS(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new At().setHex(s.value);break;case"v2":this.uniforms[i].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new cn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ye().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ye().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ha=class extends ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gi=class extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xc=class extends Gi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Eo=class extends Zi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new At(16777215),this.specular=new At(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Mi=class extends Zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yu=class extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zu=class extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Mu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var qr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ju=class extends qr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nm,endingEnd:nm}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case im:r=t,a=2*e-i;break;case sm:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case im:o=t,l=2*i-e;break;case sm:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,d=(i-e)/(s-e),y=d*d,g=y*d,x=-p*g+2*p*y-p*d,_=(1+p)*g+(-1.5-2*p)*y+(-.5+p)*d+1,S=(-1-u)*g+(1.5+u)*y+.5*d,v=u*g-u*y;for(let E=0;E!==a;++E)r[E]=x*o[h+E]+_*o[c+E]+S*o[l+E]+v*o[f+E];return r}},Ku=class extends qr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},ju=class extends qr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qu=class extends qr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(i-e)/(s-e),y=1-d;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*d;return r}let p=a*2,u=t-1;for(let d=0;d!==a;++d){let y=o[c+d],g=o[l+d],x=u*p+d*2,_=f[x],S=f[x+1],v=t*p+d*2,E=h[v],M=h[v+1],m=lS(i,e,_,E,s);r[d]=Uy(m,y,S,M,g)}return r}};function Uy(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function aS(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function lS(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Uy(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=aS(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ki=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wa(e,this.TimeBufferType),this.values=wa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:wa(t.times,Array),values:wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Mu(t.settings)&&(i.settings={inTangents:wa(t.settings.inTangents,Array),outTangents:wa(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ju(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ku(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ju(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yl:e=this.InterpolantFactoryMethodDiscrete;break;case Uu:e=this.InterpolantFactoryMethodLinear;break;case Eu:e=this.InterpolantFactoryMethodSmooth;break;case em:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ae("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yl;case this.InterpolantFactoryMethodLinear:return Uu;case this.InterpolantFactoryMethodSmooth:return Eu;case this.InterpolantFactoryMethodBezier:return em}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Mu(this.settings)&&(Hx(this.settings.inTangents,t),Hx(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Mu(this.settings)&&(Gx(this.settings.inTangents,t),Gx(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){he("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){he("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ZM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){he("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Eu,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,p=f-i,u=f+i;for(let d=0;d!==i;++d){let y=e[f+d];if(y!==e[p+d]||y!==e[u+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,p=o*i;for(let u=0;u!==i;++u)e[p+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hx(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Gx(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ki.prototype.ValueTypeName="";Ki.prototype.TimeBufferType=Float32Array;Ki.prototype.ValueBufferType=Float32Array;Ki.prototype.DefaultInterpolation=Uu;var Yr=class extends Ki{constructor(t,e,i){super(t,e,i)}};Yr.prototype.ValueTypeName="bool";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=Yl;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var tf=class extends Ki{constructor(t,e,i,s){super(t,e,i,s)}};tf.prototype.ValueTypeName="color";var ef=class extends Ki{constructor(t,e,i,s){super(t,e,i,s)}};ef.prototype.ValueTypeName="number";var nf=class extends qr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Bi.slerpFlat(r,0,o,c-a,o,c,l);return r}},yc=class extends Ki{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new nf(this.times,this.values,this.getValueSize(),t)}};yc.prototype.ValueTypeName="quaternion";yc.prototype.InterpolantFactoryMethodSmooth=void 0;var Zr=class extends Ki{constructor(t,e,i){super(t,e,i)}};Zr.prototype.ValueTypeName="string";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=Yl;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var sf=class extends Ki{constructor(t,e,i,s){super(t,e,i,s)}};sf.prototype.ValueTypeName="vector";var rf=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],d=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Oy=new rf,of=class{constructor(t){this.manager=t!==void 0?t:Oy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};of.DEFAULT_MATERIAL_NAME="__DEFAULT";var To=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},_c=class extends To{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tm=new Ye,Vx=new W,Wx=new W,vc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=Vi,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vx.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vx),Wx.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wx),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){tm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(tm,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ca||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(tm)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bu=new W,Su=new Bi,ks=new W,Mc=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=rs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bu,Su,ks),ks.x===1&&ks.y===1&&ks.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bu,Su,ks.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(bu,Su,ks),ks.x===1&&ks.y===1&&ks.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bu,Su,ks.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Br=new W,$x=new wt,Xx=new wt,_i=class extends Mc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(Wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Br.x,Br.y).multiplyScalar(-t/Br.z),Br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Br.x,Br.y).multiplyScalar(-t/Br.z)}getViewSize(t,e){return this.getViewBounds(t,$x,Xx),e.subVectors(Xx,$x)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hm=class extends vc{constructor(){super(new _i(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=_o*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},bc=class extends To{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Ao=class extends Mc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},um=class extends vc{constructor(){super(new Ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sc=class extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new um}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},wc=class extends To{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ea=-90,Ta=1,Ga=class extends tn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _i(Ea,Ta,t,e);s.layers=this.layers,this.add(s);let r=new _i(Ea,Ta,t,e);r.layers=this.layers,this.add(r);let o=new _i(Ea,Ta,t,e);o.layers=this.layers,this.add(o);let a=new _i(Ea,Ta,t,e);a.layers=this.layers,this.add(a);let l=new _i(Ea,Ta,t,e);l.layers=this.layers,this.add(l);let c=new _i(Ea,Ta,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===rs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},af=class extends _i{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ec=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=cS.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function cS(){this._document.hidden===!1&&this.reset()}var Fm="\\[\\]\\.:\\/",hS=new RegExp("["+Fm+"]","g"),km="[^"+Fm+"]",uS="[^"+Fm.replace("\\.","")+"]",fS=/((?:WC+[\/:])*)/.source.replace("WC",km),dS=/(WCOD+)?/.source.replace("WCOD",uS),pS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",km),mS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",km),gS=new RegExp("^"+fS+dS+pS+mS+"$"),xS=["material","materials","bones","map"],wu=["__proto__","constructor","prototype"],fm=class{constructor(t,e,i){let s=i||_n.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_n=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hS,"")}static parseTrackName(t){let e=gS.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);xS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(wu.includes(i)||wu.includes(e.objectIndex)||wu.includes(s)||wu.includes(r)){he("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;he("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){he("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=fm;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U3=new Float32Array(1);var dm=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Bm(n,t,e,i){let s=yS(i);switch(e){case Em:return n*t;case ff:return n*t/s.components*s.byteLength;case df:return n*t/s.components*s.byteLength;case Qr:return n*t*2/s.components*s.byteLength;case pf:return n*t*2/s.components*s.byteLength;case Tm:return n*t*3/s.components*s.byteLength;case Ss:return n*t*4/s.components*s.byteLength;case mf:return n*t*4/s.components*s.byteLength;case Uc:case Oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fc:case kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xf:case _f:return Math.max(n,16)*Math.max(t,8)/4;case gf:case yf:return Math.max(n,8)*Math.max(t,8)/2;case vf:case Mf:case Sf:case wf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bf:case Bc:case Ef:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Af:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Rf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Cf:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case If:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Lf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Df:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Nf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Uf:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Of:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ff:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case kf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Bf:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case zf:case Hf:case Gf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vf:case Wf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case zc:case $f:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yS(n){switch(n){case Vi:case Mm:return{byteLength:1,components:1};case Wa:case bm:case Yn:return{byteLength:2,components:1};case hf:case uf:return{byteLength:2,components:4};case bs:case cf:case Li:return{byteLength:4,components:1};case Sm:case wm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function s_(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function SS(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,p=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let f=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,f);else{p.sort(s);let u=0;for(let d=1;d<p.length;d++){let y=p[u],g=p[d];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++u,p[u]=g)}p.length=u+1;for(let d=0,y=p.length;d<y;d++){let g=p[d];n.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var wS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ES=`#ifdef USE_ALPHAHASH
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
#endif`,TS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,AS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,RS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,CS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,IS=`#ifdef USE_AOMAP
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
#endif`,PS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,LS=`#ifdef USE_BATCHING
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
#endif`,DS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,NS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,US=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,OS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,FS=`#ifdef USE_IRIDESCENCE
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
#endif`,kS=`#ifdef USE_BUMPMAP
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
#endif`,BS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,HS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,GS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,VS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,WS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$S=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,XS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qS=`#define PI 3.141592653589793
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
} // validated`,YS=`vec3 transformedNormal = objectNormal;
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
#endif`,ZS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,JS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,KS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,QS="gl_FragColor = linearToOutputTexel( gl_FragColor );",tw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ew=`#ifdef USE_ENVMAP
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
#endif`,nw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,iw=`#ifdef USE_ENVMAP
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
#endif`,sw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rw=`#ifdef USE_ENVMAP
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
#endif`,ow=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,aw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hw=`#ifdef USE_GRADIENTMAP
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
}`,uw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mw=`#ifdef USE_ANISOTROPY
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
#endif`,gw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_w=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vw=`PhysicalMaterial material;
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
#endif`,Mw=`uniform sampler2D dfgLUT;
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
}`,bw=`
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
#endif`,Sw=`#if defined( RE_IndirectDiffuse )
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
#endif`,ww=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ew=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Aw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dw=`#if defined( USE_POINTS_UV )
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
#endif`,Nw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ow=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fw=`#if defined( USE_MORPHCOLORS )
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
#endif`,kw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bw=`#ifdef USE_MORPHTARGETS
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
#endif`,zw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ww=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$w=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xw=`#ifdef USE_NORMALMAP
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
#endif`,qw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lE=`float getShadowMask() {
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
}`,cE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hE=`#ifdef USE_SKINNING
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
#endif`,uE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fE=`#ifdef USE_SKINNING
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
#endif`,dE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xE=`#ifdef USE_TRANSMISSION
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
#endif`,yE=`#ifdef USE_TRANSMISSION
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
#endif`,_E=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ME=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,SE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wE=`uniform sampler2D t2D;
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
}`,EE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TE=`uniform float backgroundBlurriness;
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
}`,AE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CE=`#include <common>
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
}`,IE=`#if DEPTH_PACKING == 3200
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
}`,PE=`#define DISTANCE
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
}`,LE=`#define DISTANCE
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
}`,DE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UE=`uniform float scale;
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
}`,OE=`uniform vec3 diffuse;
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
}`,FE=`#include <common>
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
}`,kE=`uniform vec3 diffuse;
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
}`,BE=`#define LAMBERT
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
}`,zE=`#define LAMBERT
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
}`,HE=`#define MATCAP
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
}`,GE=`#define MATCAP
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
}`,VE=`#define NORMAL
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
}`,WE=`#define NORMAL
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
}`,$E=`#define PHONG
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
}`,XE=`#define PHONG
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
}`,qE=`#define STANDARD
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
}`,YE=`#define STANDARD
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
}`,ZE=`#define TOON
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
}`,JE=`#define TOON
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
}`,KE=`uniform float size;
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
}`,jE=`uniform vec3 diffuse;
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
}`,QE=`#include <common>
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
}`,tT=`uniform vec3 color;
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
}`,eT=`uniform float rotation;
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
}`,nT=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:wS,alphahash_pars_fragment:ES,alphamap_fragment:TS,alphamap_pars_fragment:AS,alphatest_fragment:RS,alphatest_pars_fragment:CS,aomap_fragment:IS,aomap_pars_fragment:PS,batching_pars_vertex:LS,batching_vertex:DS,begin_vertex:NS,beginnormal_vertex:US,bsdfs:OS,iridescence_fragment:FS,bumpmap_pars_fragment:kS,clipping_planes_fragment:BS,clipping_planes_pars_fragment:zS,clipping_planes_pars_vertex:HS,clipping_planes_vertex:GS,color_fragment:VS,color_pars_fragment:WS,color_pars_vertex:$S,color_vertex:XS,common:qS,defaultnormal_vertex:YS,displacementmap_pars_vertex:ZS,displacementmap_vertex:JS,emissivemap_fragment:KS,emissivemap_pars_fragment:jS,colorspace_fragment:QS,colorspace_pars_fragment:tw,envmap_fragment:ew,envmap_common_pars_fragment:nw,envmap_pars_fragment:iw,envmap_pars_vertex:sw,envmap_physical_pars_fragment:mw,envmap_vertex:rw,fog_vertex:ow,fog_pars_vertex:aw,fog_fragment:lw,fog_pars_fragment:cw,gradientmap_pars_fragment:hw,lightmap_pars_fragment:uw,lights_lambert_fragment:fw,lights_lambert_pars_fragment:dw,lights_pars_begin:pw,lights_toon_fragment:gw,lights_toon_pars_fragment:xw,lights_phong_fragment:yw,lights_phong_pars_fragment:_w,lights_physical_fragment:vw,lights_physical_pars_fragment:Mw,lights_fragment_begin:bw,lights_fragment_maps:Sw,lights_fragment_end:ww,lightprobes_pars_fragment:Ew,logdepthbuf_fragment:Tw,logdepthbuf_pars_fragment:Aw,logdepthbuf_pars_vertex:Rw,logdepthbuf_vertex:Cw,map_fragment:Iw,map_pars_fragment:Pw,map_particle_fragment:Lw,map_particle_pars_fragment:Dw,metalnessmap_fragment:Nw,metalnessmap_pars_fragment:Uw,morphinstance_vertex:Ow,morphcolor_vertex:Fw,morphnormal_vertex:kw,morphtarget_pars_vertex:Bw,morphtarget_vertex:zw,normal_fragment_begin:Hw,normal_fragment_maps:Gw,normal_pars_fragment:Vw,normal_pars_vertex:Ww,normal_vertex:$w,normalmap_pars_fragment:Xw,clearcoat_normal_fragment_begin:qw,clearcoat_normal_fragment_maps:Yw,clearcoat_pars_fragment:Zw,iridescence_pars_fragment:Jw,opaque_fragment:Kw,packing:jw,premultiplied_alpha_fragment:Qw,project_vertex:tE,dithering_fragment:eE,dithering_pars_fragment:nE,roughnessmap_fragment:iE,roughnessmap_pars_fragment:sE,shadowmap_pars_fragment:rE,shadowmap_pars_vertex:oE,shadowmap_vertex:aE,shadowmask_pars_fragment:lE,skinbase_vertex:cE,skinning_pars_vertex:hE,skinning_vertex:uE,skinnormal_vertex:fE,specularmap_fragment:dE,specularmap_pars_fragment:pE,tonemapping_fragment:mE,tonemapping_pars_fragment:gE,transmission_fragment:xE,transmission_pars_fragment:yE,uv_pars_fragment:_E,uv_pars_vertex:vE,uv_vertex:ME,worldpos_vertex:bE,background_vert:SE,background_frag:wE,backgroundCube_vert:EE,backgroundCube_frag:TE,cube_vert:AE,cube_frag:RE,depth_vert:CE,depth_frag:IE,distance_vert:PE,distance_frag:LE,equirect_vert:DE,equirect_frag:NE,linedashed_vert:UE,linedashed_frag:OE,meshbasic_vert:FE,meshbasic_frag:kE,meshlambert_vert:BE,meshlambert_frag:zE,meshmatcap_vert:HE,meshmatcap_frag:GE,meshnormal_vert:VE,meshnormal_frag:WE,meshphong_vert:$E,meshphong_frag:XE,meshphysical_vert:qE,meshphysical_frag:YE,meshtoon_vert:ZE,meshtoon_frag:JE,points_vert:KE,points_frag:jE,shadow_vert:QE,shadow_frag:tT,sprite_vert:eT,sprite_frag:nT},Wc=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ic(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new In(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:Do(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:hr});r.uniforms.tEquirect.value=e;let o=new Kt(s,r),a=e.minFilter;return e.minFilter===Po&&(e.minFilter=Ci),new Ga(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Zf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ga(1,10,null),this._boxMesh=new Kt(new In(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ur||t.mapping===jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ky(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fy(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ky(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fy(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jf(n,t,e){return new Wc(n,{minFilter:Po,generateMipmaps:t,type:Yn,colorSpace:Zl,depthBuffer:e})}function Za(n,t,e){return new ni({name:n,uniforms:t,vertexShader:Ce.cube_vert,fragmentShader:e,side:Ln,blending:hr,depthTest:!1,depthWrite:!1})}function Fy(n){return Za(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ky(n){return Za(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var iT=256,By=256,sT=512,Gm=class{constructor(t){this._cubeMapGenerator=new Zf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Hc(6/r),16),iT),a=Math.min(2*o,By),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Jf(o,!1,!1),i.texture.minFilter=Ci);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=rT());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(f.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ur||t.mapping===jr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Hc(s),By),sT);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jf(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function rT(){return Za("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $t={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Ys={basic:{uniforms:bi([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:bi([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:bi([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:bi([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:bi([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new At(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:bi([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:bi([$t.points,$t.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:bi([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:bi([$t.common,$t.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:bi([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:bi([$t.sprite,$t.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:bi([$t.common,$t.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:bi([$t.lights,$t.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};Ys.physical={uniforms:bi([Ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var qf={r:0,b:0,g:0},oT=new Ye,r_=new ye;r_.set(-1,0,0,0,1,0,0,0,1);function aT(n,t,e,i,s,r){let o=new At(0),a=s===!0?0:1,l,c,h=null,f=0,p=null,u=new WeakMap,d=null;function y(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let m=M.mapping;(m===ur||m===jr||m===Dc||m===Nc)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=t.get(M)}return M}function g(E){let M=E.background,m=u.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},u.set(E,m));let b=E.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==b){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;d===null&&(d=new Gm(n)),m.renderTarget=d.fromTexture(M,b,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function x(E){let M=!1,m=y(E);m===null?S(o,a):m&&m.isColor&&(S(m,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,M){let m=y(M);m&&m.isCubeTexture?(c===void 0&&(c=new Kt(new In(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Do(Ys.backgroundCube.uniforms),vertexShader:Ys.backgroundCube.vertexShader,fragmentShader:Ys.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(oT.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(r_),c.material.toneMapped=Ue.getTransfer(m.colorSpace)!==Ke,(h!==m||f!==m.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Kt(new $n(2,2),new ni({name:"BackgroundMaterial",uniforms:Do(Ys.background.uniforms),vertexShader:Ys.background.vertexShader,fragmentShader:Ys.background.fragmentShader,side:Jr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ue.getTransfer(m.colorSpace)!==Ke,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,p=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,M){E.getRGB(qf,Om(n)),e.buffers.color.setClear(qf.r,qf.g,qf.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,S(o,a)},render:x,addToRenderList:_,dispose:v}}function lT(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(U,k,F,z,J){let it=!1,et=f(U,z,F,k);r!==et&&(r=et,c(r.object)),it=u(U,z,F,J),it&&d(U,z,F,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(it||o)&&(o=!1,v(U,k,F,z),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function f(U,k,F,z){let J=z.wireframe===!0,it=i[k.id];it===void 0&&(it={},i[k.id]=it);let et=U.isInstancedMesh===!0?U.id:0,Y=it[et];Y===void 0&&(Y={},it[et]=Y);let T=Y[F.id];T===void 0&&(T={},Y[F.id]=T);let P=T[J];return P===void 0&&(P=p(l()),T[J]=P),P}function p(U){let k=[],F=[],z=[];for(let J=0;J<e;J++)k[J]=0,F[J]=0,z[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:z,object:U,attributes:{},index:null}}function u(U,k,F,z){let J=r.attributes,it=k.attributes,et=0,Y=F.getAttributes();for(let T in Y)if(Y[T].location>=0){let N=J[T],H=it[T];if(H===void 0&&(T==="instanceMatrix"&&U.instanceMatrix&&(H=U.instanceMatrix),T==="instanceColor"&&U.instanceColor&&(H=U.instanceColor)),N===void 0||N.attribute!==H||H&&N.data!==H.data)return!0;et++}return r.attributesNum!==et||r.index!==z}function d(U,k,F,z){let J={},it=k.attributes,et=0,Y=F.getAttributes();for(let T in Y)if(Y[T].location>=0){let N=it[T];N===void 0&&(T==="instanceMatrix"&&U.instanceMatrix&&(N=U.instanceMatrix),T==="instanceColor"&&U.instanceColor&&(N=U.instanceColor));let H={};H.attribute=N,N&&N.data&&(H.data=N.data),J[T]=H,et++}r.attributes=J,r.attributesNum=et,r.index=z}function y(){let U=r.newAttributes;for(let k=0,F=U.length;k<F;k++)U[k]=0}function g(U){x(U,0)}function x(U,k){let F=r.newAttributes,z=r.enabledAttributes,J=r.attributeDivisors;F[U]=1,z[U]===0&&(n.enableVertexAttribArray(U),z[U]=1),J[U]!==k&&(n.vertexAttribDivisor(U,k),J[U]=k)}function _(){let U=r.newAttributes,k=r.enabledAttributes;for(let F=0,z=k.length;F<z;F++)k[F]!==U[F]&&(n.disableVertexAttribArray(F),k[F]=0)}function S(U,k,F,z,J,it,et){et===!0?n.vertexAttribIPointer(U,k,F,J,it):n.vertexAttribPointer(U,k,F,z,J,it)}function v(U,k,F,z){y();let J=z.attributes,it=F.getAttributes(),et=k.defaultAttributeValues;for(let Y in it){let T=it[Y];if(T.location>=0){let P=J[Y];if(P===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(P=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(P=U.instanceColor)),P!==void 0){let N=P.normalized,H=P.itemSize,nt=t.get(P);if(nt===void 0)continue;let q=nt.buffer,st=nt.type,dt=nt.bytesPerElement,ot=st===n.INT||st===n.UNSIGNED_INT||P.gpuType===cf;if(P.isInterleavedBufferAttribute){let ut=P.data,Et=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Bt=P.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Ot=0;Ot<T.locationSize;Ot++)x(T.location+Ot,ut.meshPerAttribute);U.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ot=0;Ot<T.locationSize;Ot++)g(T.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Ot=0;Ot<T.locationSize;Ot++)S(T.location+Ot,H/T.locationSize,st,N,Et*dt,(Bt+H/T.locationSize*Ot)*dt,ot)}else{if(P.isInstancedBufferAttribute){for(let ut=0;ut<T.locationSize;ut++)x(T.location+ut,P.meshPerAttribute);U.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ut=0;ut<T.locationSize;ut++)g(T.location+ut);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ut=0;ut<T.locationSize;ut++)S(T.location+ut,H/T.locationSize,st,N,H*dt,H/T.locationSize*ut*dt,ot)}}else if(et!==void 0){let N=et[Y];if(N!==void 0)switch(N.length){case 2:n.vertexAttrib2fv(T.location,N);break;case 3:n.vertexAttrib3fv(T.location,N);break;case 4:n.vertexAttrib4fv(T.location,N);break;default:n.vertexAttrib1fv(T.location,N)}}}}_()}function E(){D();for(let U in i){let k=i[U];for(let F in k){let z=k[F];for(let J in z){let it=z[J];for(let et in it)h(it[et].object),delete it[et];delete z[J]}}delete i[U]}}function M(U){if(i[U.id]===void 0)return;let k=i[U.id];for(let F in k){let z=k[F];for(let J in z){let it=z[J];for(let et in it)h(it[et].object),delete it[et];delete z[J]}}delete i[U.id]}function m(U){for(let k in i){let F=i[k];for(let z in F){let J=F[z];if(J[U.id]===void 0)continue;let it=J[U.id];for(let et in it)h(it[et].object),delete it[et];delete J[U.id]}}}function b(U){for(let k in i){let F=i[k],z=U.isInstancedMesh===!0?U.id:0,J=F[z];if(J!==void 0){for(let it in J){let et=J[it];for(let Y in et)h(et[Y].object),delete et[Y];delete J[it]}delete F[z],Object.keys(F).length===0&&delete i[k]}}}function D(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function cT(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hT(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Ss&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let b=m===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Vi&&m!==Li&&!b&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:d,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:v,maxSamples:E,samples:M}}function uT(n){let t=this,e=null,i=0,s=!1,r=!1,o=new vs,a=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let d=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,x=n.get(f);if(!s||d===null||d.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,S=_*4,v=x.clippingState||null;l.value=v,v=h(d,p,S,u);for(let E=0;E!==S;++E)v[E]=e[E];x.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,u,d){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,d!==!0||g===null){let x=u+y*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let S=0,v=u;S!==y;++S,v+=4)o.copy(f[S]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var zy=256,fT=3,dT=20,o_=256,a_=16,pT=3,mT=new W,gT=new At,Ya=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=mT}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(gT));let g=new Ga(i,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=d,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zy,Hc(t))}_fromTexture(t,e){t.mapping===ur||t.mapping===jr?this._setSize(t.image.length===0?zy:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Jf(t,!1,!1),i=Math.log2(t)-fT;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Jf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xT(),this._integrationMaterial=yT());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/a_);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-pT)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(o_*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_T());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function xT(){return Za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o_}u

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
	`)}function yT(){return Za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:a_}},`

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
	`)}function _T(){return Za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dT}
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
	`)}function vT(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,u=!1){return p==null?null:u?o(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===Dc||u===Nc)if(t.has(p)){let d=t.get(p).texture;return a(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let y=new Wc(d.height);return y.fromEquirectangularTexture(n,p),t.set(p,y),p.addEventListener("dispose",c),a(y.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,d=u===Dc||u===Nc,y=u===ur||u===jr;if(d||y){let g=e.get(p),x=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return i===null&&(i=new Ya(n)),g=d?i.fromEquirectangular(p,g):i.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let _=p.image;return d&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Ya(n)),g=d?i.fromEquirectangular(p):i.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function a(p,u){return u===Dc?p.mapping=ur:u===Nc&&(p.mapping=jr),p}function l(p){let u=0,d=6;for(let y=0;y<d;y++)p[y]!==void 0&&u++;return u===d}function c(p){let u=p.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function MT(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&os("WebGLRenderer: "+i+" extension not supported."),s}}}function bT(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let y=r.get(d);y&&(t.remove(y),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(d){let y=d.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function f(d){let y=d.index,g=d.attributes.position,x=0;if(g===void 0)return;let _=y!==null?y.count:g.count-1,S=g.count>=65535?Ua:Na,v=new S(Math.ceil(_/3)*6,1),E=v.array;if(y!==null){let m=y.array;x=y.version;for(let b=0,D=0;b<_;b+=3){let R=m[b+0],U=m[b+1],k=m[b+2];E[D++]=R,E[D++]=U,E[D++]=U,E[D++]=k,E[D++]=k,E[D++]=R}}else{x=g.version;for(let m=0,b=0;m<_;m+=3){let D=m+0,R=m+1,U=m+2;E[b++]=D,E[b++]=R,E[b++]=R,E[b++]=U,E[b++]=U,E[b++]=D}}v.version=x;let M=r.get(d);M&&t.remove(M),r.set(d,v)}function p(d){let y=r.get(d);if(y){let g=d.index;g!==null&&y.version<g.version&&f(d)}else f(d);return r.get(d)}function u(){for(let d in s){let y=s[d].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function ST(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*o),e.update(p,i,1)}function c(f,p,u){u!==0&&(n.drawElementsInstanced(i,p,r,f*o,u),e.update(p,i,u))}function h(f,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,u);let y=0;for(let g=0;g<u;g++)y+=p[g];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wT(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:he("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ET(n,t,e){let i=new WeakMap,s=new cn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==f){let D=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;u===!0&&(S=1),d===!0&&(S=2),y===!0&&(S=3);let v=a.attributes.position.count*S,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*E*4*f),m=new Ql(M,v,E,f);m.type=Li,m.needsUpdate=!0;let b=S*4;for(let R=0;R<f;R++){let U=g[R],k=x[R],F=_[R],z=v*E*4*R;for(let J=0;J<U.count;J++){let it=J*b;u===!0&&(s.fromBufferAttribute(U,J),M[z+it+0]=s.x,M[z+it+1]=s.y,M[z+it+2]=s.z,M[z+it+3]=0),d===!0&&(s.fromBufferAttribute(k,J),M[z+it+4]=s.x,M[z+it+5]=s.y,M[z+it+6]=s.z,M[z+it+7]=0),y===!0&&(s.fromBufferAttribute(F,J),M[z+it+8]=s.x,M[z+it+9]=s.y,M[z+it+10]=s.z,M[z+it+11]=F.itemSize===4?s.w:1)}}p={count:f,texture:m,size:new wt(v,E)},i.set(a,p),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let d=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function TT(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var AT={[Ac]:"LINEAR_TONE_MAPPING",[Rc]:"REINHARD_TONE_MAPPING",[Cc]:"CINEON_TONE_MAPPING",[Io]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Lc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function RT(n,t,e,i,s,r){let o=new Cn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new be;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let f=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Kt(h,f),u=new Ao(-1,1,1,-1,0,1),d=null,y=null,g=!1,x,_=null,S=[],v=!1,E=performance.now();this.setSize=function(M,m){o.setSize(M,m),a!==null&&a.setSize(M,m),l!==null&&l.setSize(M,m);for(let b=0;b<S.length;b++){let D=S[b];D.setSize&&D.setSize(M,m)}},this.setEffects=function(M){S=M,v=S.length>0&&S[0].isRenderPass===!0;let m=o.width,b=o.height;S.length>0&&a===null&&(a=new Cn(m,b,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(m,b,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&S.some(R=>R.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new lr(m,b),r===!0&&(c.format=Xs,c.type=Lo)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let R=0;R<S.length;R++){let U=S[R];U.setSize&&U.setSize(m,b),D&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(M,m){if(g||M.toneMapping===$s&&S.length===0)return!1;if(_=m,m!==null){let b=m.width,D=m.height;(o.width!==b||o.height!==D)&&this.setSize(b,D)}return v===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=$s,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=x,g=!0;let m=performance.now(),b=(m-E)/1e3;E=m;let D=o,R=a;for(let U=0;U<S.length;U++){let k=S[U];k.enabled!==!1&&(k.render(M,R,D,b),k.needsSwap!==!1&&(D=R,R=R===a?l:a))}if(d!==M.outputColorSpace||y!==M.toneMapping){d=M.outputColorSpace,y=M.toneMapping,f.defines={},Ue.getTransfer(d)===Ke&&(f.defines.SRGB_TRANSFER="");let U=AT[y];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(_),M.render(p,u),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var l_=new Ii,c_=new lr(1,1),h_=new sc(1),u_=new Ql,f_=new ku,d_=new ic,Hy=[],Gy=[],Vy=new Float32Array(16),Wy=new Float32Array(9),$y=new Float32Array(4);function Ja(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Hy[s];if(r===void 0&&(r=new Float32Array(s),Hy[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Zn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Jn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function jf(n,t){let e=Gy[t];e===void 0&&(e=new Int32Array(t),Gy[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function CT(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function IT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Zn(e,t))return;n.uniform2fv(this.addr,t),Jn(e,t)}}function PT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Zn(e,t))return;n.uniform3fv(this.addr,t),Jn(e,t)}}function LT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Zn(e,t))return;n.uniform4fv(this.addr,t),Jn(e,t)}}function DT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Zn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Jn(e,t)}else{if(Zn(e,i))return;$y.set(i),n.uniformMatrix2fv(this.addr,!1,$y),Jn(e,i)}}function NT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Zn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Jn(e,t)}else{if(Zn(e,i))return;Wy.set(i),n.uniformMatrix3fv(this.addr,!1,Wy),Jn(e,i)}}function UT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Zn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Jn(e,t)}else{if(Zn(e,i))return;Vy.set(i),n.uniformMatrix4fv(this.addr,!1,Vy),Jn(e,i)}}function OT(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function FT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Zn(e,t))return;n.uniform2iv(this.addr,t),Jn(e,t)}}function kT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Zn(e,t))return;n.uniform3iv(this.addr,t),Jn(e,t)}}function BT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Zn(e,t))return;n.uniform4iv(this.addr,t),Jn(e,t)}}function zT(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function HT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Zn(e,t))return;n.uniform2uiv(this.addr,t),Jn(e,t)}}function GT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Zn(e,t))return;n.uniform3uiv(this.addr,t),Jn(e,t)}}function VT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Zn(e,t))return;n.uniform4uiv(this.addr,t),Jn(e,t)}}function Qf(n){return n.version===0&&(n.compareFunction=Cm,n.needsUpdate=!0),n}function WT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Qf(c_):r=l_,e.setTexture2D(t||r,s)}function $T(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||f_,s)}function XT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Qf(h_):r=d_,e.setTextureCube(t||r,s)}function qT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||u_,s)}function YT(n){switch(n){case 5126:return CT;case 35664:return IT;case 35665:return PT;case 35666:return LT;case 35674:return DT;case 35675:return NT;case 35676:return UT;case 5124:case 35670:return OT;case 35667:case 35671:return FT;case 35668:case 35672:return kT;case 35669:case 35673:return BT;case 5125:return zT;case 36294:return HT;case 36295:return GT;case 36296:return VT;case 35678:case 36198:case 36298:case 36306:case 35682:return WT;case 35679:case 36299:case 36307:return $T;case 35680:case 36300:case 36308:case 36293:return XT;case 36289:case 36303:case 36311:case 36292:return qT}}function ZT(n,t){n.uniform1fv(this.addr,t)}function JT(n,t){let e=Ja(t,this.size,2);n.uniform2fv(this.addr,e)}function KT(n,t){let e=Ja(t,this.size,3);n.uniform3fv(this.addr,e)}function jT(n,t){let e=Ja(t,this.size,4);n.uniform4fv(this.addr,e)}function QT(n,t){let e=Ja(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function t2(n,t){let e=Ja(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function e2(n,t){let e=Ja(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function n2(n,t){n.uniform1iv(this.addr,t)}function i2(n,t){n.uniform2iv(this.addr,t)}function s2(n,t){n.uniform3iv(this.addr,t)}function r2(n,t){n.uniform4iv(this.addr,t)}function o2(n,t){n.uniform1uiv(this.addr,t)}function a2(n,t){n.uniform2uiv(this.addr,t)}function l2(n,t){n.uniform3uiv(this.addr,t)}function c2(n,t){n.uniform4uiv(this.addr,t)}function h2(n,t,e){let i=this.cache,s=t.length,r=jf(e,s);Zn(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Qf(c_):o=l_;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function u2(n,t,e){let i=this.cache,s=t.length,r=jf(e,s);Zn(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||f_,r[o])}function f2(n,t,e){let i=this.cache,s=t.length,r=jf(e,s);Zn(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Qf(h_):o=d_;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function d2(n,t,e){let i=this.cache,s=t.length,r=jf(e,s);Zn(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||u_,r[o])}function p2(n){switch(n){case 5126:return ZT;case 35664:return JT;case 35665:return KT;case 35666:return jT;case 35674:return QT;case 35675:return t2;case 35676:return e2;case 5124:case 35670:return n2;case 35667:case 35671:return i2;case 35668:case 35672:return s2;case 35669:case 35673:return r2;case 5125:return o2;case 36294:return a2;case 36295:return l2;case 36296:return c2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return f2;case 36289:case 36303:case 36311:case 36292:return d2}}var Vm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=YT(e.type)}},Wm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p2(e.type)}},$m=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},zm=/(\w+)(\])?(\[|\.)?/g;function Xy(n,t){n.seq.push(t),n.map[t.id]=t}function m2(n,t,e){let i=n.name,s=i.length;for(zm.lastIndex=0;;){let r=zm.exec(i),o=zm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xy(e,c===void 0?new Vm(a,n,t):new Wm(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new $m(a),Xy(e,f)),e=f}}}var qa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);m2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function qy(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var g2=37297,x2=0;function y2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Yy=new ye;function _2(n){Ue._getMatrix(Yy,Ue.workingColorSpace,n);let t=`mat3( ${Yy.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(n)){case Jl:return[t,"LinearTransferOETF"];case Ke:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Zy(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+y2(n.getShaderSource(t),a)}else return r}function v2(n,t){let e=_2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M2={[Ac]:"Linear",[Rc]:"Reinhard",[Cc]:"Cineon",[Io]:"ACESFilmic",[Pc]:"AgX",[Lc]:"Neutral",[Ic]:"Custom"};function b2(n,t){let e=M2[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yf=new W;function S2(){Ue.getLuminanceCoefficients(Yf);let n=Yf.x.toFixed(4),t=Yf.y.toFixed(4),e=Yf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vc).join(`
`)}function E2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function T2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Vc(n){return n!==""}function Jy(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ky(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var A2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xm(n){return n.replace(A2,R2)}function R2(n,t){let e=Ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xm(e)}var C2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jy(n){return n.replace(C2,I2)}function I2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qy(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var P2={[Ro]:"SHADOWMAP_TYPE_PCF",[Va]:"SHADOWMAP_TYPE_VSM"};function L2(n){return P2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D2={[jr]:"ENVMAP_MODE_REFRACTION"};function N2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":D2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U2={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[py]:"ENVMAP_BLENDING_MIX",[my]:"ENVMAP_BLENDING_ADD"};function O2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":U2[n.combine]||"ENVMAP_BLENDING_NONE"}function F2(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=L2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=N2(e),f=O2(e),p=w2(e),u=E2(r),d=s.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Vc).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Vc).join(`
`),g.length>0&&(g+=`
`)):(y=[Qy(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vc).join(`
`),g=[Qy(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$s?"#define TONE_MAPPING":"",e.toneMapping!==$s?Ce.tonemapping_pars_fragment:"",e.toneMapping!==$s?b2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,v2("linearToOutputTexel",e.outputColorSpace),S2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vc).join(`
`)),o=Xm(o),o=Jy(o,e),o=Ky(o,e),a=Xm(a),a=Jy(a,e),a=Ky(a,e),o=jy(o),a=jy(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Pm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+y+o,S=x+g+a,v=qy(s,s.VERTEX_SHADER,_),E=qy(s,s.FRAGMENT_SHADER,S);s.attachShader(d,v),s.attachShader(d,E),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(R){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(d)||"",k=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(E)||"",z=U.trim(),J=k.trim(),it=F.trim(),et=!0,Y=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(et=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,v,E);else{let T=Zy(s,v,"vertex"),P=Zy(s,E,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+T+`
`+P)}else z!==""?ae("WebGLProgram: Program Info Log:",z):(J===""||it==="")&&(Y=!1);Y&&(R.diagnostics={runnable:et,programLog:z,vertexShader:{log:J,prefix:y},fragmentShader:{log:it,prefix:g}})}s.deleteShader(v),s.deleteShader(E),m=new qa(s,d),b=T2(s,d)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(d,g2)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x2++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=E,this}var k2=0,qm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ym(t),e.set(t,i)),i}},Ym=class{constructor(t){this.id=k2++,this.code=t,this.usedTimes=0}};function B2(n){return n===Qr||n===Bc||n===zc}function z2(n,t,e,i,s,r){let o=new tc,a=new qm,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(m){return l.add(m),m===0?"uv":`uv${m}`}function d(m,b,D,R,U,k){let F=R.fog,z=U.geometry,J=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,it=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,et=t.get(m.envMap||J,it),Y=p[m.type],T=i.precision;m.precision!==null&&(T=i.getMaxPrecision(m.precision),T!==m.precision&&ae("WebGLProgram.getParameters:",m.precision,"not supported, using",T,"instead."));let P=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,N=P!==void 0?P.length:0,H=0;z.morphAttributes.position!==void 0&&(H=1),z.morphAttributes.normal!==void 0&&(H=2),z.morphAttributes.color!==void 0&&(H=3);let nt,q,st,dt;if(Y){let Ct=Ys[Y];nt=Ct.vertexShader,q=Ct.fragmentShader}else{nt=m.vertexShader,q=m.fragmentShader;let Ct=a.getVertexShaderStage(m),kt=a.getFragmentShaderStage(m);a.update(m,Ct,kt),st=Ct.id,dt=kt.id}let ot=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),Et=U.isInstancedMesh===!0,Bt=U.isBatchedMesh===!0,Ot=!!m.map,Xt=!!m.matcap,ge=!!et,gt=ge&&et.isPMREMTexture===!0,Dt=!!m.aoMap,Lt=!!m.lightMap,qt=!!m.bumpMap&&m.wireframe===!1,Ft=!!m.normalMap,ie=!!m.displacementMap,Vt=!!m.emissiveMap,ne=!!m.metalnessMap,Te=!!m.roughnessMap,Ee=m.anisotropy>0,j=m.clearcoat>0,Ge=m.diffuseRoughness>0,Me=m.dispersion>0,Xe=m.retroreflectivity>0,V=m.iridescence>0,xt=m.sheen>0,lt=m.transmission>0,vt=Ee&&!!m.anisotropyMap,L=j&&!!m.clearcoatMap,A=j&&!!m.clearcoatNormalMap,Z=j&&!!m.clearcoatRoughnessMap,rt=Ge&&!!m.diffuseRoughnessMap,at=V&&!!m.iridescenceMap,St=V&&!!m.iridescenceThicknessMap,Tt=xt&&!!m.sheenColorMap,ht=xt&&!!m.sheenRoughnessMap,yt=!!m.specularMap,Pt=!!m.specularColorMap,Wt=!!m.specularIntensityMap,X=lt&&!!m.transmissionMap,_t=lt&&!!m.thicknessMap,It=!!m.gradientMap,O=!!m.alphaMap,B=m.alphaTest>0,G=!!m.alphaHash,tt=!!m.extensions,K=$s;m.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(K=n.toneMapping);let Mt=gt?et.isCompressedCubeTexture?et.image[0].mipmaps:et.mipmaps:null,bt={shaderID:Y,shaderType:m.type,shaderName:m.name,vertexShader:nt,fragmentShader:q,defines:m.defines,customVertexShaderID:st,customFragmentShaderID:dt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:T,batching:Bt,batchingColor:Bt&&U._colorsTexture!==null,instancing:Et,instancingColor:Et&&U.instanceColor!==null,instancingMorph:Et&&U.morphTexture!==null,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ue.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ot,matcap:Xt,envMap:ge,envMapMode:ge&&et.mapping,envMapPMREM:gt,envMapMaxLod:gt?Mt.length-1:null,envMapSize:gt?Mt[0].width:null,aoMap:Dt,lightMap:Lt,bumpMap:qt,normalMap:Ft,displacementMap:ie,emissiveMap:Vt,normalMapObjectSpace:Ft&&m.normalMapType===yy,normalMapTangentSpace:Ft&&m.normalMapType===$a,packedNormalMap:Ft&&m.normalMapType===$a&&B2(m.normalMap.format),metalnessMap:ne,roughnessMap:Te,anisotropy:Ee,anisotropyMap:vt,clearcoat:j,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:Z,diffuseRoughness:Ge,diffuseRoughnessMap:rt,dispersion:Me,retroreflection:Xe,iridescence:V,iridescenceMap:at,iridescenceThicknessMap:St,sheen:xt,sheenColorMap:Tt,sheenRoughnessMap:ht,specularMap:yt,specularColorMap:Pt,specularIntensityMap:Wt,transmission:lt,transmissionMap:X,thicknessMap:_t,gradientMap:It,opaque:m.transparent===!1&&m.blending===Kr&&m.alphaToCoverage===!1,alphaMap:O,alphaTest:B,alphaHash:G,combine:m.combine,mapUv:Ot&&u(m.map.channel),aoMapUv:Dt&&u(m.aoMap.channel),lightMapUv:Lt&&u(m.lightMap.channel),bumpMapUv:qt&&u(m.bumpMap.channel),normalMapUv:Ft&&u(m.normalMap.channel),displacementMapUv:ie&&u(m.displacementMap.channel),emissiveMapUv:Vt&&u(m.emissiveMap.channel),metalnessMapUv:ne&&u(m.metalnessMap.channel),roughnessMapUv:Te&&u(m.roughnessMap.channel),anisotropyMapUv:vt&&u(m.anisotropyMap.channel),clearcoatMapUv:L&&u(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&u(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&u(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&u(m.diffuseRoughnessMap.channel),iridescenceMapUv:at&&u(m.iridescenceMap.channel),iridescenceThicknessMapUv:St&&u(m.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&u(m.sheenColorMap.channel),sheenRoughnessMapUv:ht&&u(m.sheenRoughnessMap.channel),specularMapUv:yt&&u(m.specularMap.channel),specularColorMapUv:Pt&&u(m.specularColorMap.channel),specularIntensityMapUv:Wt&&u(m.specularIntensityMap.channel),transmissionMapUv:X&&u(m.transmissionMap.channel),thicknessMapUv:_t&&u(m.thicknessMap.channel),alphaMapUv:O&&u(m.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ft||Ee),vertexNormals:!!z.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(Ot||O),fog:!!F,useFog:m.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||z.attributes.normal===void 0&&Ft===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ut,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:H,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:K,decodeVideoTexture:Ot&&m.map.isVideoTexture===!0&&Ue.getTransfer(m.map.colorSpace)===Ke,decodeVideoTextureEmissive:Vt&&m.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(m.emissiveMap.colorSpace)===Ke,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ze,flipSided:m.side===Ln,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:tt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&m.extensions.multiDraw===!0||Bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function y(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let D in m.defines)b.push(D),b.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(g(b,m),x(b,m)),b.push(m.customProgramCacheKey),b.join()}function g(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function x(m,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function _(m){let b=p[m.type],D;if(b){let R=Ys[b];D=pr.clone(R.uniforms)}else D=m.uniforms;return D}function S(m,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new F2(n,b,m,s),c.push(D),h.set(b,D)),D}function v(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function E(m){a.remove(m)}function M(){a.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:M}}function H2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function G2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function t_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function e_(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function a(p,u,d,y,g,x){let _=n[t];return _===void 0?(_={id:p.id,object:p,geometry:u,material:d,materialVariant:o(p),groupOrder:y,renderOrder:p.renderOrder,z:g,group:x},n[t]=_):(_.id=p.id,_.object=p,_.geometry=u,_.material=d,_.materialVariant=o(p),_.groupOrder=y,_.renderOrder=p.renderOrder,_.z=g,_.group=x),t++,_}function l(p,u,d,y,g,x,_){_.reversedDepth===!0&&(g=-g);let S=a(p,u,d,y,g,x);d.transmission>0?i.push(S):d.transparent===!0?s.push(S):e.push(S)}function c(p,u,d,y,g,x){let _=a(p,u,d,y,g,x);d.transmission>0?i.unshift(_):d.transparent===!0?s.unshift(_):e.unshift(_)}function h(p,u){e.length>1&&e.sort(p||G2),i.length>1&&i.sort(u||t_),s.length>1&&s.sort(u||t_)}function f(){for(let p=t,u=n.length;p<u;p++){let d=n[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function V2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new e_,n.set(i,[o])):s>=r.length?(o=new e_,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function W2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new At};break;case"SpotLight":e={position:new W,direction:new W,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function $2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var X2=0;function q2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Y2(n){let t=new W2,e=$2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new Ye,o=new Ye;function a(c){let h=0,f=0,p=0,u=0,d=0,y=0,g=0,x=0,_=0,S=0,v=0,E=0,M=0,m=0,b=0,D=0;c.sort(q2);for(let U=0,k=c.length;U<k;U++){let F=c[U],z=F.color,J=F.intensity,it=F.distance,et=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Qr?et=F.shadow.map.texture:et=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=z.r*J,f+=z.g*J,p+=z.b*J;else if(F.isSunLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let T=F.shadow,P=e.get(F);P.shadowIntensity=T.intensity,P.shadowBias=T.bias,P.shadowNormalBias=T.normalBias,P.shadowRadius=T.radius,P.shadowMapSize.copy(T.mapSize).multiply(T.getFrameExtents()),i.sunShadow[d]=P,i.sunShadowMap[d]=et;let N=T.getViewportCount();for(let H=0;H<N;H++)i.sunShadowMatrix[y+H]=T.getMatrix(H),i.sunShadowCascade[y+H]=T._cascadeData[H];y+=N,d++}i.sun[u]=Y,u++}else if(F.isDirectionalLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let T=F.shadow,P=e.get(F);P.shadowIntensity=T.intensity,P.shadowBias=T.bias,P.shadowNormalBias=T.normalBias,P.shadowRadius=T.radius,P.shadowMapSize=T.mapSize,i.directionalShadow[g]=P,i.directionalShadowMap[g]=et,i.directionalShadowMatrix[g]=F.shadow.matrix,E++}i.directional[g]=Y,g++}else if(F.isSpotLight){let Y=t.get(F);Y.position.setFromMatrixPosition(F.matrixWorld),Y.color.copy(z).multiplyScalar(J),Y.distance=it,Y.coneCos=Math.cos(F.angle),Y.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Y.decay=F.decay,i.spot[_]=Y;let T=F.shadow;if(F.map&&(i.spotLightMap[b]=F.map,b++,T.updateMatrices(F),F.castShadow&&D++),i.spotLightMatrix[_]=T.matrix,F.castShadow){let P=e.get(F);P.shadowIntensity=T.intensity,P.shadowBias=T.bias,P.shadowNormalBias=T.normalBias,P.shadowRadius=T.radius,P.shadowMapSize=T.mapSize,i.spotShadow[_]=P,i.spotShadowMap[_]=et,m++}_++}else if(F.isRectAreaLight){let Y=t.get(F);Y.color.copy(z).multiplyScalar(J),Y.halfWidth.set(F.width*.5,0,0),Y.halfHeight.set(0,F.height*.5,0),i.rectArea[S]=Y,S++}else if(F.isPointLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),Y.distance=F.distance,Y.decay=F.decay,F.castShadow){let T=F.shadow,P=e.get(F);P.shadowIntensity=T.intensity,P.shadowBias=T.bias,P.shadowNormalBias=T.normalBias,P.shadowRadius=T.radius,P.shadowMapSize=T.mapSize,P.shadowCameraNear=T.camera.near,P.shadowCameraFar=T.camera.far,i.pointShadow[x]=P,i.pointShadowMap[x]=et,i.pointShadowMatrix[x]=F.shadow.matrix,M++}i.point[x]=Y,x++}else if(F.isHemisphereLight){let Y=t.get(F);Y.skyColor.copy(F.color).multiplyScalar(J),Y.groundColor.copy(F.groundColor).multiplyScalar(J),i.hemi[v]=Y,v++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$t.LTC_FLOAT_1,i.rectAreaLTC2=$t.LTC_FLOAT_2):(i.rectAreaLTC1=$t.LTC_HALF_1,i.rectAreaLTC2=$t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let R=i.hash;(R.sunLength!==u||R.directionalLength!==g||R.pointLength!==x||R.spotLength!==_||R.rectAreaLength!==S||R.hemiLength!==v||R.numSunShadows!==d||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==m||R.numSpotMaps!==b)&&(i.sun.length=u,i.directional.length=g,i.spot.length=_,i.rectArea.length=S,i.point.length=x,i.hemi.length=v,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,R.sunLength=u,R.directionalLength=g,R.pointLength=x,R.spotLength=_,R.rectAreaLength=S,R.hemiLength=v,R.numSunShadows=d,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=m,R.numSpotMaps=b,i.version=X2++)}function l(c,h){let f=0,p=0,u=0,d=0,y=0,g=0,x=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let v=c[_];if(v.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),f++}else if(v.isDirectionalLight){let E=i.directional[p];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),p++}else if(v.isSpotLight){let E=i.spot[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),d++}else if(v.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),u++}else if(v.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function n_(n){let t=new Y2(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Z2(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new n_(n),t.set(s,[a])):r>=o.length?(a=new n_(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var J2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K2=`uniform sampler2D shadow_pass;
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
}`,j2=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Q2=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],i_=new Ye,Gc=new W,Hm=new W;function tA(n,t,e){let i=new Gr,s=new wt,r=new wt,o=new cn,a=new Yu,l=new Zu,c={},h=e.maxTextureSize,f={[Jr]:Ln,[Ln]:Jr,[Ze]:Ze},p=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:J2,fragmentShader:K2}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let d=new be;d.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Kt(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let x=this.type;this.render=function(M,m,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Zx&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ro);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),k=n.state;k.setBlending(hr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=x!==this.type;F&&m.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(J=>J.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,J=M.length;z<J;z++){let it=M[z],et=it.shadow;if(et===void 0){ae("WebGLShadowMap:",it,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);let Y=et.getFrameExtents();s.multiply(Y),r.copy(et.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,et.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,et.mapSize.y=r.y));let T=n.state.buffers.depth.getReversed();if(et.camera._reversedDepth=T,et.map===null||F===!0){if(et.map!==null&&(et.map.depthTexture!==null&&(et.map.depthTexture.dispose(),et.map.depthTexture=null),et.map.dispose()),this.type===Va){if(it.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}et.map=new Cn(s.x,s.y,{format:Qr,type:Yn,minFilter:Ci,magFilter:Ci,generateMipmaps:!1}),et.map.texture.name=it.name+".shadowMap",et.map.depthTexture=new lr(s.x,s.y,Li),et.map.depthTexture.name=it.name+".shadowMapDepth",et.map.depthTexture.format=Hs,et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=wn,et.map.depthTexture.magFilter=wn}else it.isPointLight?(et.map=new Wc(s.x),et.map.depthTexture=new sc(s.x,bs)):(et.map=new Cn(s.x,s.y),et.map.depthTexture=new lr(s.x,s.y,bs)),et.map.depthTexture.name=it.name+".shadowMap",et.map.depthTexture.format=Hs,this.type===Ro?(et.map.depthTexture.compareFunction=T?Rm:Am,et.map.depthTexture.minFilter=Ci,et.map.depthTexture.magFilter=Ci):(et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=wn,et.map.depthTexture.magFilter=wn);et.camera.updateProjectionMatrix()}et.map.isWebGLCubeRenderTarget!==!0&&(et.map.width!==s.x||et.map.height!==s.y)&&et.map.setSize(s.x,s.y);let P=et.map.isWebGLCubeRenderTarget?6:et.getViewportCount();it.isPointLight!==!0&&et.updateMatrices(it,b);let N=(et.camera.layers.mask&4294967294)!==0?et.camera.layers:b.layers;for(let H=0;H<P;H++){let nt=et.getCamera(H);if(it.isPointLight){let q=et.camera,st=et.matrix,dt=it.distance||q.far;dt!==q.far&&(q.far=dt,q.updateProjectionMatrix()),Gc.setFromMatrixPosition(it.matrixWorld),q.position.copy(Gc),Hm.copy(q.position),Hm.add(j2[H]),q.up.copy(Q2[H]),q.lookAt(Hm),q.updateMatrixWorld(),st.makeTranslation(-Gc.x,-Gc.y,-Gc.z),i_.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),et._frustum.setFromProjectionMatrix(i_,q.coordinateSystem,q.reversedDepth)}if(et.map.isWebGLCubeRenderTarget)n.setRenderTarget(et.map,H),n.clear();else{H===0&&(n.setRenderTarget(et.map),n.clear());let q=et.getViewport(H);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),k.viewport(o)}i=et.getFrustum(H),v(m,b,nt,it,N,this.type)}et.isPointLightShadow!==!0&&this.type===Va&&_(et,b),et.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(D,R,U)};function _(M,m){let b=t.update(y);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new Cn(s.x,s.y,{format:Qr,type:Yn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(m,null,b,p,y,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(m,null,b,u,y,null)}function S(M,m,b,D){let R=null,U=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)R=U;else if(R=b.isPointLight===!0?l:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let k=R.uuid,F=m.uuid,z=c[k];z===void 0&&(z={},c[k]=z);let J=z[F];J===void 0&&(J=R.clone(),z[F]=J,m.addEventListener("dispose",E)),R=J}if(R.visible=m.visible,R.wireframe=m.wireframe,D===Va?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:f[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=n.properties.get(R);k.light=b}return R}function v(M,m,b,D,R,U){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===Va)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let z=t.update(M),J=M.material;if(Array.isArray(J)){let it=z.groups;for(let et=0,Y=it.length;et<Y;et++){let T=it[et],P=J[T.materialIndex];if(P&&P.visible){let N=S(M,P,D,U);M.onBeforeShadow(n,M,m,b,z,N,T),n.renderBufferDirect(b,null,z,N,M,T),M.onAfterShadow(n,M,m,b,z,N,T)}}}else if(J.visible){let it=S(M,J,D,U);M.onBeforeShadow(n,M,m,b,z,it,null),n.renderBufferDirect(b,null,z,it,M,null),M.onAfterShadow(n,M,m,b,z,it,null)}}let F=M.children;for(let z=0,J=F.length;z<J;z++)v(F[z],m,b,D,R,U)}function E(M){M.target.removeEventListener("dispose",E);for(let b in c){let D=c[b],R=M.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function eA(n,t){function e(){let X=!1,_t=new cn,It=null,O=new cn(0,0,0,0);return{setMask:function(B){It!==B&&!X&&(n.colorMask(B,B,B,B),It=B)},setLocked:function(B){X=B},setClear:function(B,G,tt,K,Mt){Mt===!0&&(B*=K,G*=K,tt*=K),_t.set(B,G,tt,K),O.equals(_t)===!1&&(n.clearColor(B,G,tt,K),O.copy(_t))},reset:function(){X=!1,It=null,O.set(-1,0,0,0)}}}function i(){let X=!1,_t=!1,It=null,O=null,B=null;return{setReversed:function(G){if(_t!==G){let tt=t.get("EXT_clip_control");G?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),_t=G;let K=B;B=null,this.setClear(K)}},getReversed:function(){return _t},setTest:function(G){G?ut(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(G){It!==G&&!X&&(n.depthMask(G),It=G)},setFunc:function(G){if(_t&&(G=Ry[G]),O!==G){switch(G){case Au:n.depthFunc(n.NEVER);break;case Ru:n.depthFunc(n.ALWAYS);break;case Cu:n.depthFunc(n.LESS);break;case Ra:n.depthFunc(n.LEQUAL);break;case Iu:n.depthFunc(n.EQUAL);break;case Pu:n.depthFunc(n.GEQUAL);break;case Lu:n.depthFunc(n.GREATER);break;case Du:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}O=G}},setLocked:function(G){X=G},setClear:function(G){B!==G&&(B=G,_t&&(G=1-G),n.clearDepth(G))},reset:function(){X=!1,It=null,O=null,B=null,_t=!1}}}function s(){let X=!1,_t=null,It=null,O=null,B=null,G=null,tt=null,K=null,Mt=null;return{setTest:function(bt){X||(bt?ut(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(bt){_t!==bt&&!X&&(n.stencilMask(bt),_t=bt)},setFunc:function(bt,Ct,kt){(It!==bt||O!==Ct||B!==kt)&&(n.stencilFunc(bt,Ct,kt),It=bt,O=Ct,B=kt)},setOp:function(bt,Ct,kt){(G!==bt||tt!==Ct||K!==kt)&&(n.stencilOp(bt,Ct,kt),G=bt,tt=Ct,K=kt)},setLocked:function(bt){X=bt},setClear:function(bt){Mt!==bt&&(n.clearStencil(bt),Mt=bt)},reset:function(){X=!1,_t=null,It=null,O=null,B=null,G=null,tt=null,K=null,Mt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},p={},u=new WeakMap,d=[],y=null,g=!1,x=null,_=null,S=null,v=null,E=null,M=null,m=null,b=new At(0,0,0),D=0,R=!1,U=null,k=null,F=null,z=null,J=null,it=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,Y=0,T=n.getParameter(n.VERSION);T.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(T)[1]),et=Y>=1):T.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),et=Y>=2);let P=null,N={},H=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),q=new cn().fromArray(H),st=new cn().fromArray(nt);function dt(X,_t,It,O){let B=new Uint8Array(4),G=n.createTexture();n.bindTexture(X,G),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<It;tt++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,O,0,n.RGBA,n.UNSIGNED_BYTE,B):n.texImage2D(_t+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,B);return G}let ot={};ot[n.TEXTURE_2D]=dt(n.TEXTURE_2D,n.TEXTURE_2D,1),ot[n.TEXTURE_CUBE_MAP]=dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[n.TEXTURE_2D_ARRAY]=dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ot[n.TEXTURE_3D]=dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),o.setFunc(Ra),Ft(!1),ie(pm),ut(n.CULL_FACE),Lt(hr);function ut(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function Et(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function Bt(X,_t){return X===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===_t&&p[n.READ_FRAMEBUFFER]===_t?!1:(n.bindFramebuffer(n.FRAMEBUFFER,_t),p[n.DRAW_FRAMEBUFFER]=_t,p[n.READ_FRAMEBUFFER]=_t,!0):p[X]===_t?!1:(n.bindFramebuffer(X,_t),p[X]=_t,!0)}function Ot(X){return X===n.FRAMEBUFFER&&(X=n.DRAW_FRAMEBUFFER),p[X]||null}function Xt(X,_t){let It=d,O=!1;if(X){It=u.get(_t),It===void 0&&(It=[],u.set(_t,It));let B=X.textures;if(It.length!==B.length||It[0]!==n.COLOR_ATTACHMENT0){for(let G=0,tt=B.length;G<tt;G++)It[G]=n.COLOR_ATTACHMENT0+G;It.length=B.length,O=!0}}else It[0]!==n.BACK&&(It[0]=n.BACK,O=!0);O&&n.drawBuffers(It)}function ge(X){return y!==X?(n.useProgram(X),y=X,!0):!1}let gt={[Co]:n.FUNC_ADD,[Kx]:n.FUNC_SUBTRACT,[jx]:n.FUNC_REVERSE_SUBTRACT};gt[Qx]=n.MIN,gt[ty]=n.MAX;let Dt={[ey]:n.ZERO,[ny]:n.ONE,[iy]:n.SRC_COLOR,[xm]:n.SRC_ALPHA,[cy]:n.SRC_ALPHA_SATURATE,[ay]:n.DST_COLOR,[ry]:n.DST_ALPHA,[sy]:n.ONE_MINUS_SRC_COLOR,[ym]:n.ONE_MINUS_SRC_ALPHA,[ly]:n.ONE_MINUS_DST_COLOR,[oy]:n.ONE_MINUS_DST_ALPHA,[hy]:n.CONSTANT_COLOR,[uy]:n.ONE_MINUS_CONSTANT_COLOR,[fy]:n.CONSTANT_ALPHA,[dy]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt(X,_t,It,O,B,G,tt,K,Mt,bt){if(X===hr){g===!0&&(Et(n.BLEND),g=!1);return}if(g===!1&&(ut(n.BLEND),g=!0),X!==Jx){if(X!==x||bt!==R){if((_!==Co||E!==Co)&&(n.blendEquation(n.FUNC_ADD),_=Co,E=Co),bt)switch(X){case Kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qn:n.blendFunc(n.ONE,n.ONE);break;case mm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:he("WebGLState: Invalid blending: ",X);break}else switch(X){case Kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case mm:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gm:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",X);break}S=null,v=null,M=null,m=null,b.set(0,0,0),D=0,x=X,R=bt}return}B=B||_t,G=G||It,tt=tt||O,(_t!==_||B!==E)&&(n.blendEquationSeparate(gt[_t],gt[B]),_=_t,E=B),(It!==S||O!==v||G!==M||tt!==m)&&(n.blendFuncSeparate(Dt[It],Dt[O],Dt[G],Dt[tt]),S=It,v=O,M=G,m=tt),(K.equals(b)===!1||Mt!==D)&&(n.blendColor(K.r,K.g,K.b,Mt),b.copy(K),D=Mt),x=X,R=!1}function qt(X,_t){X.side===Ze?Et(n.CULL_FACE):ut(n.CULL_FACE);let It=X.side===Ln;_t&&(It=!It),Ft(It),X.blending===Kr&&X.transparent===!1?Lt(hr):Lt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let O=X.stencilWrite;a.setTest(O),O&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ne(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(X){U!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),U=X)}function ie(X){X!==qx?(ut(n.CULL_FACE),X!==k&&(X===pm?n.cullFace(n.BACK):X===Yx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),k=X}function Vt(X){X!==F&&(et&&n.lineWidth(X),F=X)}function ne(X,_t,It){X?(ut(n.POLYGON_OFFSET_FILL),(z!==_t||J!==It)&&(z=_t,J=It,o.getReversed()&&(_t=-_t,It=-It),n.polygonOffset(_t,It))):Et(n.POLYGON_OFFSET_FILL)}function Te(X){X?ut(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function Ee(X){X===void 0&&(X=n.TEXTURE0+it-1),P!==X&&(n.activeTexture(X),P=X)}function j(X,_t,It){It===void 0&&(P===null?It=n.TEXTURE0+it-1:It=P);let O=N[It];O===void 0&&(O={type:void 0,texture:void 0},N[It]=O),(O.type!==X||O.texture!==_t)&&(P!==It&&(n.activeTexture(It),P=It),n.bindTexture(X,_t||ot[X]),O.type=X,O.texture=_t)}function Ge(){let X=N[P];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Me(){try{n.compressedTexImage2D(...arguments)}catch(X){he("WebGLState:",X)}}function Xe(){try{n.compressedTexImage3D(...arguments)}catch(X){he("WebGLState:",X)}}function V(){try{n.texSubImage2D(...arguments)}catch(X){he("WebGLState:",X)}}function xt(){try{n.texSubImage3D(...arguments)}catch(X){he("WebGLState:",X)}}function lt(){try{n.compressedTexSubImage2D(...arguments)}catch(X){he("WebGLState:",X)}}function vt(){try{n.compressedTexSubImage3D(...arguments)}catch(X){he("WebGLState:",X)}}function L(){try{n.texStorage2D(...arguments)}catch(X){he("WebGLState:",X)}}function A(){try{n.texStorage3D(...arguments)}catch(X){he("WebGLState:",X)}}function Z(){try{n.texImage2D(...arguments)}catch(X){he("WebGLState:",X)}}function rt(){try{n.texImage3D(...arguments)}catch(X){he("WebGLState:",X)}}function at(X){return f[X]!==void 0?f[X]:n.getParameter(X)}function St(X,_t){f[X]!==_t&&(n.pixelStorei(X,_t),f[X]=_t)}function Tt(X){q.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),q.copy(X))}function ht(X){st.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),st.copy(X))}function yt(X,_t){let It=c.get(_t);It===void 0&&(It=new WeakMap,c.set(_t,It));let O=It.get(X);O===void 0&&(O=n.getUniformBlockIndex(_t,X.name),n.uniformBlockBinding(_t,O,O),It.set(X,O))}function Pt(X,_t,It){let B=c.get(_t).get(X);l[B]!==It&&(n.bindBufferBase(n.UNIFORM_BUFFER,B,It),l[B]=It)}function Wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},P=null,N={},p={},l={},u=new WeakMap,d=[],y=null,g=!1,x=null,_=null,S=null,v=null,E=null,M=null,m=null,b=new At(0,0,0),D=0,R=!1,U=null,k=null,F=null,z=null,J=null,q.set(0,0,n.canvas.width,n.canvas.height),st.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Et,bindFramebuffer:Bt,getBoundFramebuffer:Ot,drawBuffers:Xt,useProgram:ge,setBlending:Lt,setMaterial:qt,setFlipSided:Ft,setCullFace:ie,setLineWidth:Vt,setPolygonOffset:ne,setScissorTest:Te,activeTexture:Ee,bindTexture:j,unbindTexture:Ge,compressedTexImage2D:Me,compressedTexImage3D:Xe,texImage2D:Z,texImage3D:rt,pixelStorei:St,getParameter:at,updateUBOMapping:yt,uniformBlockBinding:Pt,texStorage2D:L,texStorage3D:A,texSubImage2D:V,texSubImage3D:xt,compressedTexSubImage2D:lt,compressedTexSubImage3D:vt,scissor:Tt,viewport:ht,reset:Wt}}function nA(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,f=new Set,p,u=new WeakMap,d=new Set,y=new FinalizationRegistry(L=>d.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,A){return g?new OffscreenCanvas(L,A):Kl("canvas")}function _(L,A,Z){let rt=1,at=vt(L);if((at.width>Z||at.height>Z)&&(rt=Z/Math.max(at.width,at.height)),rt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let St=Math.floor(rt*at.width),Tt=Math.floor(rt*at.height);p===void 0&&(p=x(St,Tt));let ht=A?x(St,Tt):p;return ht.width=St,ht.height=Tt,ht.getContext("2d").drawImage(L,0,0,St,Tt),ae("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+St+"x"+Tt+")."),ht}else return"data"in L&&ae("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),L;return L}function S(L){return L.type===Li&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function v(L){n.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(L,A,Z,rt,at,St=!1){if(L!==null){if(n[L]!==void 0)return n[L];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Tt;rt&&(Tt=t.get("EXT_texture_norm16"),Tt||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=A;if(A===n.RED&&(Z===n.FLOAT&&(ht=n.R32F),Z===n.HALF_FLOAT&&(ht=n.R16F),Z===n.UNSIGNED_BYTE&&(ht=n.R8),Z===n.UNSIGNED_SHORT&&Tt&&(ht=Tt.R16_EXT),Z===n.SHORT&&Tt&&(ht=Tt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ht=n.R8UI),Z===n.UNSIGNED_SHORT&&(ht=n.R16UI),Z===n.UNSIGNED_INT&&(ht=n.R32UI),Z===n.BYTE&&(ht=n.R8I),Z===n.SHORT&&(ht=n.R16I),Z===n.INT&&(ht=n.R32I)),A===n.RG&&(Z===n.FLOAT&&(ht=n.RG32F),Z===n.HALF_FLOAT&&(ht=n.RG16F),Z===n.UNSIGNED_BYTE&&(ht=n.RG8),Z===n.UNSIGNED_SHORT&&Tt&&(ht=Tt.RG16_EXT),Z===n.SHORT&&Tt&&(ht=Tt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ht=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ht=n.RG16UI),Z===n.UNSIGNED_INT&&(ht=n.RG32UI),Z===n.BYTE&&(ht=n.RG8I),Z===n.SHORT&&(ht=n.RG16I),Z===n.INT&&(ht=n.RG32I)),A===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ht=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ht=n.RGB16UI),Z===n.UNSIGNED_INT&&(ht=n.RGB32UI),Z===n.BYTE&&(ht=n.RGB8I),Z===n.SHORT&&(ht=n.RGB16I),Z===n.INT&&(ht=n.RGB32I)),A===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ht=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ht=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ht=n.RGBA32UI),Z===n.BYTE&&(ht=n.RGBA8I),Z===n.SHORT&&(ht=n.RGBA16I),Z===n.INT&&(ht=n.RGBA32I)),A===n.RGB&&(Z===n.UNSIGNED_SHORT&&Tt&&(ht=Tt.RGB16_EXT),Z===n.SHORT&&Tt&&(ht=Tt.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ht=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ht=n.R11F_G11F_B10F)),A===n.RGBA){let yt=St?Jl:Ue.getTransfer(at);Z===n.FLOAT&&(ht=n.RGBA32F),Z===n.HALF_FLOAT&&(ht=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ht=yt===Ke?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&Tt&&(ht=Tt.RGBA16_EXT),Z===n.SHORT&&Tt&&(ht=Tt.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ht=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ht=n.RGB5_A1)}return(ht===n.R16F||ht===n.R32F||ht===n.RG16F||ht===n.RG32F||ht===n.RGBA16F||ht===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function m(L,A){let Z;return L?A===null||A===bs||A===Lo?Z=n.DEPTH24_STENCIL8:A===Li?Z=n.DEPTH32F_STENCIL8:A===Wa&&(Z=n.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===bs||A===Lo?Z=n.DEPTH_COMPONENT24:A===Li?Z=n.DEPTH_COMPONENT32F:A===Wa&&(Z=n.DEPTH_COMPONENT16),Z}function b(L,A){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==wn&&L.minFilter!==Ci?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function D(L){let A=new WeakRef(L);i.get(L).__ref=A,d.add(A),y.register(L,A,A)}function R(L){let A=i.get(L).__ref;A!==void 0&&(d.delete(A),y.unregister(A))}function U(L){F(L.target)}function k(L){z(L.target)}function F(L){L.removeEventListener("dispose",U),R(L),it(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function z(L){L.removeEventListener("dispose",k),R(L),Y(L)}function J(){for(let L of d){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?z(A):F(A))}d.clear(),f.clear()}function it(L){let A=i.get(L);if(A.__webglInit===void 0)return;let Z=L.source,rt=u.get(Z);if(rt){let at=rt[A.__cacheKey];at.usedTimes--,at.usedTimes===0&&et(L),Object.keys(rt).length===0&&u.delete(Z)}i.remove(L)}function et(L){let A=i.get(L);n.deleteTexture(A.__webglTexture);let Z=L.source,rt=u.get(Z);delete rt[A.__cacheKey],o.memory.textures--}function Y(L){let A=i.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Z=L.depthTexture;if(Z&&Z.renderTarget===L&&F(Z),L.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(A.__webglFramebuffer[at]))for(let St=0;St<A.__webglFramebuffer[at].length;St++)n.deleteFramebuffer(A.__webglFramebuffer[at][St]);else n.deleteFramebuffer(A.__webglFramebuffer[at]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[at])}else{if(Array.isArray(A.__webglFramebuffer))for(let at=0;at<A.__webglFramebuffer.length;at++)n.deleteFramebuffer(A.__webglFramebuffer[at]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let at=0;at<A.__webglColorRenderbuffer.length;at++)A.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[at]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let rt=L.textures;for(let at=0,St=rt.length;at<St;at++){let Tt=i.get(rt[at]);Tt.__webglTexture&&(n.deleteTexture(Tt.__webglTexture),o.memory.textures--),i.remove(rt[at])}i.remove(L)}let T=0;function P(){T=0}function N(){return T}function H(L){T=L}function nt(){let L=T;return L>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),T+=1,L}function q(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function st(L,A){let Z=i.get(L);if(L.isVideoTexture&&xt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let rt=L.image;if(rt===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(Z,L,A);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+A)}function dt(L,A){let Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){Lt(Z,L,A);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+A)}function ot(L,A){let Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){Lt(Z,L,A);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+A)}function ut(L,A){let Z=i.get(L);if(L.version>0&&Z.__version!==L.version){qt(Z,L,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+A)}let Et={[zr]:n.REPEAT,[Bs]:n.CLAMP_TO_EDGE,[Nu]:n.MIRRORED_REPEAT},Bt={[wn]:n.NEAREST,[lf]:n.NEAREST_MIPMAP_NEAREST,[vm]:n.NEAREST_MIPMAP_LINEAR,[Ci]:n.LINEAR,[gy]:n.LINEAR_MIPMAP_NEAREST,[Po]:n.LINEAR_MIPMAP_LINEAR},Ot={[vy]:n.NEVER,[Cm]:n.ALWAYS,[My]:n.LESS,[Am]:n.LEQUAL,[by]:n.EQUAL,[Rm]:n.GEQUAL,[Sy]:n.GREATER,[wy]:n.NOTEQUAL};function Xt(L,A){let Z=A.magFilter,rt=A.minFilter;if(A.type===Li&&A.format!==Hs&&A.format!==Xs&&t.has("OES_texture_float_linear")===!1&&((Z!==wn||rt!==wn&&rt!==lf)&&os("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=wn,rt=rt!==wn&&rt!==Ci&&A.mipmaps.length>0?lf:wn),n.texParameteri(L,n.TEXTURE_WRAP_S,Et[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Et[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Et[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Bt[Z]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Bt[rt]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ot[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===wn||A.minFilter!==vm&&A.minFilter!==Po||A.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ge(L,A){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",U),D(A));let rt=A.source,at=u.get(rt);at===void 0&&(at={},u.set(rt,at));let St=q(A);if(St!==L.__cacheKey){at[St]===void 0&&(at[St]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),at[St].usedTimes++;let Tt=at[L.__cacheKey];Tt!==void 0&&(at[L.__cacheKey].usedTimes--,Tt.usedTimes===0&&et(A)),L.__cacheKey=St,L.__webglTexture=at[St].texture}return Z}function gt(L,A,Z){return Math.floor(Math.floor(L/Z)/A)}function Dt(L,A,Z,rt){let St=L.updateRanges;if(St.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,Z,rt,A.data);else{St.sort((Wt,X)=>Wt.start-X.start);let Tt=0;for(let Wt=1;Wt<St.length;Wt++){let X=St[Tt],_t=St[Wt],It=X.start+X.count,O=gt(_t.start,A.width,4),B=gt(X.start,A.width,4);_t.start<=It+1&&O===B&&gt(_t.start+_t.count-1,A.width,4)===O?X.count=Math.max(X.count,_t.start+_t.count-X.start):(++Tt,St[Tt]=_t)}St.length=Tt+1;let ht=e.getParameter(n.UNPACK_ROW_LENGTH),yt=e.getParameter(n.UNPACK_SKIP_PIXELS),Pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Wt=0,X=St.length;Wt<X;Wt++){let _t=St[Wt],It=Math.floor(_t.start/4),O=Math.ceil(_t.count/4),B=It%A.width,G=Math.floor(It/A.width),tt=O,K=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,B),e.pixelStorei(n.UNPACK_SKIP_ROWS,G),e.texSubImage2D(n.TEXTURE_2D,0,B,G,tt,K,Z,rt,A.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ht),e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function Lt(L,A,Z){let rt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(rt=n.TEXTURE_3D);let at=ge(L,A),St=A.source;e.bindTexture(rt,L.__webglTexture,n.TEXTURE0+Z);let Tt=i.get(St);if(St.version!==Tt.__version||at===!0){if(e.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let K=Ue.getPrimaries(Ue.workingColorSpace),Mt=A.colorSpace===fr?null:Ue.getPrimaries(A.colorSpace),bt=A.colorSpace===fr||K===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let yt=_(A.image,!1,s.maxTextureSize);yt=lt(A,yt);let Pt=r.convert(A.format,A.colorSpace),Wt=r.convert(A.type),X=M(A.internalFormat,Pt,Wt,A.normalized,A.colorSpace,A.isVideoTexture);Xt(rt,A);let _t,It=A.mipmaps,O=A.isVideoTexture!==!0,B=Tt.__version===void 0||at===!0,G=St.dataReady,tt=b(A,yt);if(A.isDepthTexture)X=m(A.format===Xs,A.type),B&&(O?e.texStorage2D(n.TEXTURE_2D,1,X,yt.width,yt.height):e.texImage2D(n.TEXTURE_2D,0,X,yt.width,yt.height,0,Pt,Wt,null));else if(A.isDataTexture)if(It.length>0){O&&B&&e.texStorage2D(n.TEXTURE_2D,tt,X,It[0].width,It[0].height);for(let K=0,Mt=It.length;K<Mt;K++)_t=It[K],O?G&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,_t.width,_t.height,Pt,Wt,_t.data):e.texImage2D(n.TEXTURE_2D,K,X,_t.width,_t.height,0,Pt,Wt,_t.data);A.generateMipmaps=!1}else O?(B&&e.texStorage2D(n.TEXTURE_2D,tt,X,yt.width,yt.height),G&&Dt(A,yt,Pt,Wt)):e.texImage2D(n.TEXTURE_2D,0,X,yt.width,yt.height,0,Pt,Wt,yt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){O&&B&&e.texStorage3D(n.TEXTURE_2D_ARRAY,tt,X,It[0].width,It[0].height,yt.depth);for(let K=0,Mt=It.length;K<Mt;K++)if(_t=It[K],A.format!==Ss)if(Pt!==null)if(O){if(G)if(A.layerUpdates.size>0){let bt=Bm(_t.width,_t.height,A.format,A.type);for(let Ct of A.layerUpdates){let kt=_t.data.subarray(Ct*bt/_t.data.BYTES_PER_ELEMENT,(Ct+1)*bt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,Ct,_t.width,_t.height,1,Pt,kt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,yt.depth,Pt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,X,_t.width,_t.height,yt.depth,0,_t.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?G&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,yt.depth,Pt,Wt,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,K,X,_t.width,_t.height,yt.depth,0,Pt,Wt,_t.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{O&&B&&e.texStorage2D(n.TEXTURE_2D,tt,X,It[0].width,It[0].height);for(let K=0,Mt=It.length;K<Mt;K++)_t=It[K],A.format!==Ss?Pt!==null?O?G&&e.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,_t.width,_t.height,Pt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,K,X,_t.width,_t.height,0,_t.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?G&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,_t.width,_t.height,Pt,Wt,_t.data):e.texImage2D(n.TEXTURE_2D,K,X,_t.width,_t.height,0,Pt,Wt,_t.data)}else if(A.isDataArrayTexture)if(O){if(B&&e.texStorage3D(n.TEXTURE_2D_ARRAY,tt,X,yt.width,yt.height,yt.depth),G)if(A.layerUpdates.size>0){let K=Bm(yt.width,yt.height,A.format,A.type);for(let Mt of A.layerUpdates){let bt=yt.data.subarray(Mt*K/yt.data.BYTES_PER_ELEMENT,(Mt+1)*K/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Mt,yt.width,yt.height,1,Pt,Wt,bt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Pt,Wt,yt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,X,yt.width,yt.height,yt.depth,0,Pt,Wt,yt.data);else if(A.isData3DTexture)O?(B&&e.texStorage3D(n.TEXTURE_3D,tt,X,yt.width,yt.height,yt.depth),G&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Pt,Wt,yt.data)):e.texImage3D(n.TEXTURE_3D,0,X,yt.width,yt.height,yt.depth,0,Pt,Wt,yt.data);else if(A.isFramebufferTexture){if(B)if(O)e.texStorage2D(n.TEXTURE_2D,tt,X,yt.width,yt.height);else{let K=yt.width,Mt=yt.height;for(let bt=0;bt<tt;bt++)e.texImage2D(n.TEXTURE_2D,bt,X,K,Mt,0,Pt,Wt,null),K>>=1,Mt>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let K=n.canvas;if(K.getAttribute("content")!=="drawable"&&K.setAttribute("content","drawable"),yt.hasAttribute("drawable")||yt.setAttribute("drawable",""),yt.parentNode!==K){K.appendChild(yt),f.add(A),K.onpaint=kt=>{let xe=kt.changedElements;for(let nn of f)xe.includes(nn.image)&&(nn.needsUpdate=!0)},K.requestPaint();return}let Mt;try{Mt=K.getElementImageDefaultSize(yt)}catch(kt){if(kt.name!=="InvalidStateError")throw kt;K.requestPaint();return}let bt=Math.ceil(Mt.width),Ct=Math.ceil(Mt.height);if(bt===0||Ct===0)return;(B||L.__width!==bt||L.__height!==Ct)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,bt,Ct,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=bt,L.__height=Ct),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,yt,{width:bt,height:Ct}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(It.length>0){if(O&&B){let K=vt(It[0]);e.texStorage2D(n.TEXTURE_2D,tt,X,K.width,K.height)}for(let K=0,Mt=It.length;K<Mt;K++)_t=It[K],O?G&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,Pt,Wt,_t):e.texImage2D(n.TEXTURE_2D,K,X,Pt,Wt,_t);A.generateMipmaps=!1}else if(O){if(B){let K=vt(yt);e.texStorage2D(n.TEXTURE_2D,tt,X,K.width,K.height)}G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,Wt,yt)}else e.texImage2D(n.TEXTURE_2D,0,X,Pt,Wt,yt);S(A)&&A.mipmapsAutoUpdate===!0&&v(rt),Tt.__version=St.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function qt(L,A,Z){if(A.image.length!==6)return;let rt=ge(L,A),at=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Z);let St=i.get(at);if(at.version!==St.__version||rt===!0){e.activeTexture(n.TEXTURE0+Z);let Tt=Ue.getPrimaries(Ue.workingColorSpace),ht=A.colorSpace===fr?null:Ue.getPrimaries(A.colorSpace),yt=A.colorSpace===fr||Tt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Pt=A.isCompressedTexture||A.image[0].isCompressedTexture,Wt=A.image[0]&&A.image[0].isDataTexture,X=[];for(let Ct=0;Ct<6;Ct++)!Pt&&!Wt?X[Ct]=_(A.image[Ct],!0,s.maxCubemapSize):X[Ct]=Wt?A.image[Ct].image:A.image[Ct],X[Ct]=lt(A,X[Ct]);let _t=X[0],It=r.convert(A.format,A.colorSpace),O=r.convert(A.type),B=M(A.internalFormat,It,O,A.normalized,A.colorSpace),G=A.isVideoTexture!==!0,tt=St.__version===void 0||rt===!0,K=at.dataReady,Mt=b(A,_t);Xt(n.TEXTURE_CUBE_MAP,A);let bt;if(A.isDepthTexture){if(B=m(A.format===Xs,A.type),tt)if(G)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,B,_t.width,_t.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,B,_t.width,_t.height,0,It,O,null)}else if(Pt){G&&tt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,B,_t.width,_t.height);for(let Ct=0;Ct<6;Ct++){bt=X[Ct].mipmaps;for(let kt=0;kt<bt.length;kt++){let xe=bt[kt];A.format!==Ss?It!==null?G?K&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,kt,0,0,xe.width,xe.height,It,xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,kt,B,xe.width,xe.height,0,xe.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,kt,0,0,xe.width,xe.height,It,O,xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,kt,B,xe.width,xe.height,0,It,O,xe.data)}}}else{if(bt=A.mipmaps,G&&tt){bt.length>0&&Mt++;let Ct=vt(X[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,B,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Wt){G?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,X[Ct].width,X[Ct].height,It,O,X[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,B,X[Ct].width,X[Ct].height,0,It,O,X[Ct].data);for(let kt=0;kt<bt.length;kt++){let nn=bt[kt].image[Ct].image;G?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,kt+1,0,0,nn.width,nn.height,It,O,nn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,kt+1,B,nn.width,nn.height,0,It,O,nn.data)}}else{G?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,It,O,X[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,B,It,O,X[Ct]);for(let kt=0;kt<bt.length;kt++){let xe=bt[kt];G?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,kt+1,0,0,It,O,xe.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,kt+1,B,It,O,xe.image[Ct])}}}S(A)&&A.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),St.__version=at.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Ft(L,A,Z,rt,at,St){let Tt=r.convert(Z.format,Z.colorSpace),ht=r.convert(Z.type),yt=M(Z.internalFormat,Tt,ht,Z.normalized,Z.colorSpace),Pt=i.get(A),Wt=i.get(Z);if(Wt.__renderTarget=A,!Pt.__hasExternalTextures){let X=Math.max(1,A.width>>St),_t=Math.max(1,A.height>>St);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,St,yt,X,_t,A.depth,0,Tt,ht,null):e.texImage2D(at,St,yt,X,_t,0,Tt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),V(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,at,Wt.__webglTexture,0,Xe(A)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,at,Wt.__webglTexture,St),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(L,A,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){let rt=A.depthTexture,at=rt&&rt.isDepthTexture?rt.type:null,St=m(A.stencilBuffer,at),Tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;V(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(A),St,A.width,A.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(A),St,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,St,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,L)}else{let rt=A.textures;for(let at=0;at<rt.length;at++){let St=rt[at],Tt=r.convert(St.format,St.colorSpace),ht=r.convert(St.type),yt=M(St.internalFormat,Tt,ht,St.normalized,St.colorSpace);V(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(A),yt,A.width,A.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(A),yt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,yt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(L,A,Z){let rt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=i.get(A.depthTexture);at.__renderTarget=A;let St=rt?A.depthTexture.image[0]:A.depthTexture.image;(!at.__webglTexture||St.width!==A.width||St.height!==A.height)&&(St.width=A.width,St.height=A.height,A.depthTexture.needsUpdate=!0),rt?ut(A.depthTexture,0):st(A.depthTexture,0);let Tt=at.__webglTexture,ht=Xe(A),yt=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,Pt=A.depthTexture.format===Xs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Hs)V(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,yt,Tt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,yt,Tt,0);else if(A.depthTexture.format===Xs)V(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,yt,Tt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,yt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(L){let A=i.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let rt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),rt){let at=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,rt.removeEventListener("dispose",at)};rt.addEventListener("dispose",at),A.__depthDisposeCallback=at}A.__boundDepthTexture=rt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(Z)for(let rt=0;rt<6;rt++)Vt(A.__webglFramebuffer[rt],L,rt);else L.texture.mipmaps.length>0?Vt(A.__webglFramebuffer[0],L,0):Vt(A.__webglFramebuffer,L,0);else if(Z){A.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[rt]),A.__webglDepthbuffer[rt]===void 0)A.__webglDepthbuffer[rt]=n.createRenderbuffer(),ie(A.__webglDepthbuffer[rt],L,!1);else{let at=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=A.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,St),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,St)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ie(A.__webglDepthbuffer,L,!1);else{let at=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,St),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,St)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(L,A,Z){let rt=i.get(L);A!==void 0&&Ft(rt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&ne(L)}function Ee(L){let A=L.texture,Z=i.get(L),rt=i.get(A);L.addEventListener("dispose",k),D(L);let at=L.textures,St=L.isWebGLCubeRenderTarget===!0,Tt=at.length>1;if(Tt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=A.version,o.memory.textures++),St){Z.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(A.mipmaps.length>0){Z.__webglFramebuffer[ht]=[];for(let yt=0;yt<A.mipmaps.length;yt++)Z.__webglFramebuffer[ht][yt]=n.createFramebuffer()}else Z.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ht=0;ht<A.mipmaps.length;ht++)Z.__webglFramebuffer[ht]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let ht=0,yt=at.length;ht<yt;ht++){let Pt=i.get(at[ht]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&V(L)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ht=0;ht<at.length;ht++){let yt=at[ht];Z.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[ht]);let Pt=r.convert(yt.format,yt.colorSpace),Wt=r.convert(yt.type),X=M(yt.internalFormat,Pt,Wt,yt.normalized,yt.colorSpace,L.isXRRenderTarget===!0),_t=Xe(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,X,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,Z.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(Z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(St){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),Xt(n.TEXTURE_CUBE_MAP,A);for(let ht=0;ht<6;ht++)if(A.mipmaps.length>0)for(let yt=0;yt<A.mipmaps.length;yt++)Ft(Z.__webglFramebuffer[ht][yt],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,yt);else Ft(Z.__webglFramebuffer[ht],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);S(A)?v(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let ht=0,yt=at.length;ht<yt;ht++){let Pt=at[ht],Wt=i.get(Pt),X=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(X=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(X,Wt.__webglTexture),Xt(X,Pt),Ft(Z.__webglFramebuffer,L,Pt,n.COLOR_ATTACHMENT0+ht,X,0),S(Pt)&&v(X)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ht=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,rt.__webglTexture),Xt(ht,A),A.mipmaps.length>0)for(let yt=0;yt<A.mipmaps.length;yt++)Ft(Z.__webglFramebuffer[yt],L,A,n.COLOR_ATTACHMENT0,ht,yt);else Ft(Z.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,ht,0);S(A)?v(ht):A.mipmaps.length>0&&n.texParameteri(ht,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&ne(L)}function j(L){let A=L.textures;for(let Z=0,rt=A.length;Z<rt;Z++){let at=A[Z];if(S(at)&&at.mipmapsAutoUpdate===!0){let St=E(L),Tt=i.get(at).__webglTexture;e.bindTexture(St,Tt),v(St),e.unbindTexture()}}}let Ge=[];function Me(L){if(L.samples>0){if(V(L)===!1){let A=L.textures,Z=L.width,rt=L.height,at=n.COLOR_BUFFER_BIT,St=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(L),ht=A.length>1;if(ht)for(let Pt=0;Pt<A.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Pt=0;Pt<A.length;Pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Pt]);let Wt=i.get(A[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Wt,0)}n.blitFramebuffer(0,0,Z,rt,0,0,Z,rt,at,n.NEAREST),l===!0&&(Ge.length=0,Ge.push(n.COLOR_ATTACHMENT0+Pt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ge.push(St),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Pt=0;Pt<A.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Pt]);let Wt=i.get(A[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,Wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Xe(L){return Math.min(s.maxSamples,L.samples)}function V(L){let A=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function xt(L){let A=o.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function lt(L,A){let Z=L.colorSpace,rt=L.format,at=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Zl&&Z!==fr&&(Ue.getTransfer(Z)===Ke?(rt!==Ss||at!==Vi)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",Z)),A}function vt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=P,this.getTextureUnits=N,this.setTextureUnits=H,this.setTexture2D=st,this.setTexture2DArray=dt,this.setTexture3D=ot,this.setTextureCube=ut,this.rebindTextures=Te,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=V,this.dispose=J}function iA(n,t){function e(i,s=fr){let r,o=Ue.getTransfer(s);if(i===Vi)return n.UNSIGNED_BYTE;if(i===hf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Sm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mm)return n.BYTE;if(i===bm)return n.SHORT;if(i===Wa)return n.UNSIGNED_SHORT;if(i===cf)return n.INT;if(i===bs)return n.UNSIGNED_INT;if(i===Li)return n.FLOAT;if(i===Yn)return n.HALF_FLOAT;if(i===Em)return n.ALPHA;if(i===Tm)return n.RGB;if(i===Ss)return n.RGBA;if(i===Hs)return n.DEPTH_COMPONENT;if(i===Xs)return n.DEPTH_STENCIL;if(i===ff)return n.RED;if(i===df)return n.RED_INTEGER;if(i===Qr)return n.RG;if(i===pf)return n.RG_INTEGER;if(i===mf)return n.RGBA_INTEGER;if(i===Uc||i===Oc||i===Fc||i===kc)if(o===Ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Uc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Uc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gf||i===xf||i===yf||i===_f)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_f)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vf||i===Mf||i===bf||i===Sf||i===wf||i===Bc||i===Ef)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vf||i===Mf)return o===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bf)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sf)return r.COMPRESSED_R11_EAC;if(i===wf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Bc)return r.COMPRESSED_RG11_EAC;if(i===Ef)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Tf||i===Af||i===Rf||i===Cf||i===If||i===Pf||i===Lf||i===Df||i===Nf||i===Uf||i===Of||i===Ff||i===kf||i===Bf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tf)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Af)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rf)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cf)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===If)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pf)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lf)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Df)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nf)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uf)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Of)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ff)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kf)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bf)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zf||i===Hf||i===Gf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zf)return o===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vf||i===Wf||i===zc||i===$f)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$f)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var sA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rA=`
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

}`,Zm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new rc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ni({vertexShader:sA,fragmentShader:rA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new $n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jm=class extends Gs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,d=null,y=typeof XRWebGLBinding<"u",g=new Zm,x={},_=e.getContextAttributes(),S=null,v=null,E=[],M=[],m=new wt,b=null,D=null,R=new _i;R.viewport=new cn;let U=new _i;U.viewport=new cn;let k=[R,U],F=new af,z=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let st=E[q];return st===void 0&&(st=new La,E[q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(q){let st=E[q];return st===void 0&&(st=new La,E[q]=st),st.getGripSpace()},this.getHand=function(q){let st=E[q];return st===void 0&&(st=new La,E[q]=st),st.getHandSpace()};function it(q){let st=M.indexOf(q.inputSource);if(st===-1)return;let dt=E[st];dt!==void 0&&(dt.update(q.inputSource,q.frame,c||o),dt.dispatchEvent({type:q.type,data:q.inputSource}))}function et(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",et),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<E.length;q++){let st=M[q];st!==null&&(M[q]=null,E[q].disconnect(st))}z=null,J=null,g.reset();for(let q in x)delete x[q];if(t.setRenderTarget(S),u=null,p=null,f=null,s=null,v=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(m.width,m.height,!1),D!==null){let q=D.camera;q.fov=D.fov,q.zoom=D.zoom,q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",et),s.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,ot=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=_.stencil?Xs:Hs,ot=_.stencil?Lo:bs);let Et={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Et),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new Cn(p.textureWidth,p.textureHeight,{format:Ss,type:Vi,depthTexture:new lr(p.textureWidth,p.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let dt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Cn(u.framebufferWidth,u.framebufferHeight,{format:Ss,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(q){for(let st=0;st<q.removed.length;st++){let dt=q.removed[st],ot=M.indexOf(dt);ot>=0&&(M[ot]=null,E[ot].disconnect(dt))}for(let st=0;st<q.added.length;st++){let dt=q.added[st],ot=M.indexOf(dt);if(ot===-1){for(let Et=0;Et<E.length;Et++)if(Et>=M.length){M.push(dt),ot=Et;break}else if(M[Et]===null){M[Et]=dt,ot=Et;break}if(ot===-1)break}let ut=E[ot];ut&&ut.connect(dt)}}function T(q,st){st===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(st.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let st=q.near,dt=q.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(dt=g.depthFar)),F.near=U.near=R.near=st,F.far=U.far=R.far=dt,(z!==F.near||J!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,J=F.far),F.layers.mask=q.layers.mask|6,R.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;let ot=q.parent,ut=F.cameras;T(F,ot);for(let Et=0;Et<ut.length;Et++)T(ut[Et],ot);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&q.isPerspectiveCamera&&(D={camera:q,fov:q.fov,zoom:q.zoom}),P(q,F,ot)};function P(q,st,dt){dt===null?q.matrix.copy(st.matrixWorld):(q.matrix.copy(dt.matrixWorld),q.matrix.invert(),q.matrix.multiply(st.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(st.projectionMatrix),q.projectionMatrixInverse.copy(st.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=_o*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(q){return x[q]};let N=null;function H(q,st){if(h=st.getViewerPose(c||o),d=st,h!==null){let dt=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let ot=!1;dt.length!==F.cameras.length&&(F.cameras.length=0,ot=!0);for(let Ot=0;Ot<dt.length;Ot++){let Xt=dt[Ot],ge=null;if(u!==null)ge=u.getViewport(Xt);else{let Dt=f.getViewSubImage(p,Xt);ge=Dt.viewport,Ot===0&&(t.setRenderTargetTextures(v,Dt.colorTexture,Dt.depthStencilTexture),t.setRenderTarget(v))}let gt=k[Ot];gt===void 0&&(gt=new _i,gt.layers.enable(Ot),gt.viewport=new cn,k[Ot]=gt),gt.matrix.fromArray(Xt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Xt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(ge.x,ge.y,ge.width,ge.height),Ot===0&&(F.matrix.copy(gt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ot===!0&&F.cameras.push(gt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let Ot=f.getDepthInformation(dt[0]);Ot&&Ot.isValid&&Ot.texture&&g.init(Ot,s.renderState)}if(ut&&ut.includes("camera-access")&&y){t.state.unbindTexture(),f=i.getBinding();for(let Ot=0;Ot<dt.length;Ot++){let Xt=dt[Ot].camera;if(Xt){let ge=x[Xt];ge||(ge=new rc,x[Xt]=ge);let gt=f.getCameraImage(Xt);ge.sourceTexture=gt}}}}for(let dt=0;dt<E.length;dt++){let ot=M[dt],ut=E[dt];ot!==null&&ut!==void 0&&ut.update(ot,st,c||o)}N&&N(q,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),d=null}let nt=new s_;nt.setAnimationLoop(H),this.setAnimationLoop=function(q){N=q},this.dispose=function(){}}},oA=new Ye,p_=new ye;p_.set(-1,0,0,0,1,0,0,0,1);function aA(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Om(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,_,S,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),p(g,x),x.isMeshPhysicalMaterial&&u(g,x,v)):x.isMeshMatcapMaterial?(r(g,x),d(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,_,S):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Ln&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Ln&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),S=_.envMap,v=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(oA.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(p_),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,S){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=S*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function p(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Ln&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lA(n,t,e,i){let s={},r={};function o(_,S){let v=S.program;i.uniformBlockBinding(_,v,s[_.id])}function a(_,S){let v=s[_.id];v===void 0&&(d(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",g));let E=S.program;i.updateUBOMapping(_,E);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let S=n.createBuffer(),v=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,v,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],v=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,m=v.length;M<m;M++){let b=v[M];if(Array.isArray(b))for(let D=0,R=b.length;D<R;D++)h(b[D],M,D,E);else h(b,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,S,v,E){if(p(_,S,v,E)===!0){let M=_.__offset,m=_.value;if(Array.isArray(m)){let b=0;for(let D=0;D<m.length;D++){let R=m[D],U=y(R,!0);f(R,_.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function f(_,S,v){typeof _=="number"||typeof _=="boolean"?S[v]=_:_.isMatrix3?(S[v]=_.elements[0],S[v+1]=_.elements[1],S[v+2]=_.elements[2],S[v+3]=0,S[v+4]=_.elements[3],S[v+5]=_.elements[4],S[v+6]=_.elements[5],S[v+7]=0,S[v+8]=_.elements[6],S[v+9]=_.elements[7],S[v+10]=_.elements[8],S[v+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-v),v):_.toArray(S,v)}function p(_,S,v,E){let M=_.value,m=S+"_"+v;if(Array.isArray(M)){E[m]===void 0&&(E[m]=[]);let b=E[m],D=!1;for(let R=0;R<M.length;R++)u(M[R],b,R)===!0&&(D=!0);return D}return u(M,E,m)}function u(_,S,v){if(S[v]===void 0)return typeof _=="number"||typeof _=="boolean"?S[v]=_:ArrayBuffer.isView(_)?S[v]=_.slice():S[v]=_.clone(),!0;{let E=S[v];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return S[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function d(_){let S=_.uniforms,v=0,E=16;for(let m=0,b=S.length;m<b;m++){let D=Array.isArray(S[m])?S[m]:[S[m]];for(let R=0,U=D.length;R<U;R++){let k=D[R],F=Array.isArray(k.value)?k.value:[k.value],z=Array.isArray(S[m])||Array.isArray(k.value),J=v;for(let et=0,Y=F.length;et<Y;et++){let T=F[et],P=y(T,z),N=v%E,H=N%P.boundary,nt=N+H;v+=H,nt!==0&&E-nt<P.storage&&(v+=E-nt),et===0&&(J=v),v+=P.storage}let it=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new it((v-J)/Float32Array.BYTES_PER_ELEMENT),k.__offset=J}}let M=v%E;return M>0&&(v+=E-M),_.__size=v,_.__cache={},this}function y(_,S){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(_){let S=_.target;S.removeEventListener("dispose",g),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:x}}var cA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qs=null;function hA(){return qs===null&&(qs=new nc(cA,16,16,Qr,Yn),qs.name="DFG_LUT",qs.minFilter=Ci,qs.magFilter=Ci,qs.wrapS=Bs,qs.wrapT=Bs,qs.generateMipmaps=!1,qs.needsUpdate=!0),qs}var Kf=class{constructor(t={}){let{canvas:e=Ey(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Vi}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let y=u,g=new Set([mf,pf,df]),x=new Set([Vi,bs,Wa,Lo,hf,uf]),_=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,m=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,k=null,F=null,z=null,J=null;this._outputColorSpace=Fn;let it=0,et=0,Y=null,T=-1,P=null,N=new cn,H=new cn,nt=null,q=new At(0),st=0,dt=e.width,ot=e.height,ut=1,Et=null,Bt=null,Ot=new cn(0,0,dt,ot),Xt=new cn(0,0,dt,ot),ge=!1,gt=new Gr,Dt=new Bu,Lt=!1,qt=!1,Ft=new Ye,ie=new W,Vt=new cn,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ee(){return Y===null?ut:1}let j=i;function Ge(I,Q){return e.getContext(I,Q)}let Me,Xe,V,xt,lt,vt,L,A,Z,rt,at,St,Tt,ht,yt,Pt,Wt,X,_t,It,O,B,G;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),j===null){let Q="webgl2";if(j=Ge(Q,I),j===null)throw Ge(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(I){throw e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),he("WebGLRenderer: "+I.message),I}function tt(){Me=new MT(j),Me.init(),O=new iA(j,Me),Xe=new hT(j,Me,t,O),V=new eA(j,Me),Xe.reversedDepthBuffer&&p&&V.buffers.depth.setReversed(!0),F=j.createFramebuffer(),z=j.createFramebuffer(),J=j.createFramebuffer(),xt=new wT(j),lt=new H2,vt=new nA(j,Me,V,lt,Xe,O,xt),L=new vT(R),A=new SS(j),B=new lT(j,A),Z=new bT(j,A,xt,B),rt=new TT(j,Z,A,B,xt),X=new ET(j,Xe,vt),yt=new uT(lt),at=new z2(R,L,Me,Xe,B,yt),St=new aA(R,lt),Tt=new V2,ht=new Z2(Me),Wt=new aT(R,L,V,rt,d,l),Pt=new tA(R,rt,Xe),G=new lA(j,xt,Xe,V),_t=new cT(j,Me,xt),It=new ST(j,Me,xt),xt.programs=at.programs,R.capabilities=Xe,R.extensions=Me,R.properties=lt,R.renderLists=Tt,R.shadowMap=Pt,R.state=V,R.info=xt}y!==Vi&&(D=new RT(y,e.width,e.height,a,s,r));let K=new Jm(R,j);this.xr=K,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let I=Me.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Me.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(I){I===void 0||I===ut||(ut=I,this.setSize(dt,ot,!1))},this.getSize=function(I){return I.set(dt,ot)},this.setSize=function(I,Q,mt=!0){if(K.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=I,ot=Q,e.width=Math.floor(I*ut),e.height=Math.floor(Q*ut),mt===!0&&(e.style.width=I+"px",e.style.height=Q+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,I,Q)},this.getDrawingBufferSize=function(I){return I.set(dt*ut,ot*ut).floor()},this.setDrawingBufferSize=function(I,Q,mt){dt=I,ot=Q,ut=mt,e.width=Math.floor(I*mt),e.height=Math.floor(Q*mt),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,I,Q)},this.setEffects=function(I){if(y===Vi){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Q=0;Q<I.length;Q++)if(I[Q].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(N)},this.getViewport=function(I){return I.copy(Ot)},this.setViewport=function(I,Q,mt,ct){I.isVector4?Ot.set(I.x,I.y,I.z,I.w):Ot.set(I,Q,mt,ct),V.viewport(N.copy(Ot).multiplyScalar(Ee()).round())},this.getScissor=function(I){return I.copy(Xt)},this.setScissor=function(I,Q,mt,ct){I.isVector4?Xt.set(I.x,I.y,I.z,I.w):Xt.set(I,Q,mt,ct),V.scissor(H.copy(Xt).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(I){V.setScissorTest(ge=I)},this.setOpaqueSort=function(I){Et=I},this.setTransparentSort=function(I){Bt=I},this.getClearColor=function(I){return I.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(I=!0,Q=!0,mt=!0){let ct=0;if(I){let ft=!1;if(Y!==null){let zt=Y.texture.format;ft=g.has(zt)}if(ft){let zt=Y.texture.type,jt=x.has(zt),Ht=Wt.getClearColor(),Yt=Wt.getClearAlpha(),re=Ht.r,me=Ht.g,ke=Ht.b;jt?(_[0]=re,_[1]=me,_[2]=ke,_[3]=Yt,j.clearBufferuiv(j.COLOR,0,_)):(S[0]=re,S[1]=me,S[2]=ke,S[3]=Yt,j.clearBufferiv(j.COLOR,0,S))}else ct|=j.COLOR_BUFFER_BIT}Q&&(ct|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(ct|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&j.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),k=I},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),D!==null&&D.dispose(),Wt.dispose(),Tt.dispose(),ht.dispose(),vt.dispose(),lt.dispose(),L.dispose(),rt.dispose(),Z.dispose(),B.dispose(),G.dispose(),at.dispose(),K.dispose(),K.removeEventListener("sessionstart",di),K.removeEventListener("sessionend",pi),oe.stop()};function Mt(I){I.preventDefault(),jl("WebGLRenderer: Context Lost."),U=!0}function bt(){jl("WebGLRenderer: Context Restored."),U=!1;let I=xt.autoReset,Q=Pt.enabled,mt=Pt.autoUpdate,ct=Pt.needsUpdate,ft=Pt.type;tt(),xt.autoReset=I,Pt.enabled=Q,Pt.autoUpdate=mt,Pt.needsUpdate=ct,Pt.type=ft}function Ct(I){he("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function kt(I){let Q=I.target;Q.removeEventListener("dispose",kt),xe(Q)}function xe(I){nn(I),lt.remove(I)}function nn(I){let Q=lt.get(I).programs;Q!==void 0&&(Q.forEach(function(mt){at.releaseProgram(mt)}),(I.isShaderMaterial||I.isNodeMaterial)&&at.releaseShaderCache(I))}this.renderBufferDirect=function(I,Q,mt,ct,ft,zt){Q===null&&(Q=ne);let jt=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,Ht=Ap(I,Q,mt,ct,ft);V.setMaterial(ct,jt);let Yt=mt.index,re=1;if(ct.wireframe===!0){if(Yt=Z.getWireframeAttribute(mt),Yt===void 0)return;re=2}let me=mt.drawRange,ke=mt.attributes.position,te=me.start*re,Ne=(me.start+me.count)*re;zt!==null&&(te=Math.max(te,zt.start*re),Ne=Math.min(Ne,(zt.start+zt.count)*re)),Yt!==null?(te=Math.max(te,0),Ne=Math.min(Ne,Yt.count)):ke!=null&&(te=Math.max(te,0),Ne=Math.min(Ne,ke.count));let Rn=Ne-te;if(Rn<0||Rn===1/0)return;B.setup(ft,ct,Ht,mt,Yt);let gn,ln=_t;if(Yt!==null&&(gn=A.get(Yt),ln=It,ln.setIndex(gn)),ft.isMesh)ct.wireframe===!0?(V.setLineWidth(ct.wireframeLinewidth*Ee()),ln.setMode(j.LINES)):ln.setMode(j.TRIANGLES);else if(ft.isLine){let mi=ct.linewidth;mi===void 0&&(mi=1),V.setLineWidth(mi*Ee()),ft.isLineSegments?ln.setMode(j.LINES):ft.isLineLoop?ln.setMode(j.LINE_LOOP):ln.setMode(j.LINE_STRIP)}else ft.isPoints?ln.setMode(j.POINTS):ft.isSprite&&ln.setMode(j.TRIANGLES);if(ft.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))ln.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let mi=ft._multiDrawStarts,Qt=ft._multiDrawCounts,Ai=ft._multiDrawCount,Qe=Yt?A.get(Yt).bytesPerElement:1,uo=lt.get(ct).currentProgram.getUniforms();for(let gi=0;gi<Ai;gi++)uo.setValue(j,"_gl_DrawID",gi),ln.render(mi[gi]/Qe,Qt[gi])}else if(ft.isInstancedMesh)ln.renderInstances(te,Rn,ft.count);else if(mt.isInstancedBufferGeometry){let mi=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Qt=Math.min(mt.instanceCount,mi);ln.renderInstances(te,Rn,Qt)}else ln.render(te,Rn)};function Gn(I,Q,mt,ct){k!==null&&I.isNodeMaterial&&k.setObject(ct,I),Lt===!0&&yt.setState(I,mt,!1),I.transparent===!0&&I.side===Ze&&I.forceSinglePass===!1?(I.side=Ln,I.needsUpdate=!0,ki(I,Q,ct),I.side=Jr,I.needsUpdate=!0,ki(I,Q,ct),I.side=Ze):ki(I,Q,ct)}this.compile=function(I,Q,mt=null){mt===null&&(mt=I),k!==null&&k.renderStart(I,Q,mt),M=ht.get(mt),M.init(Q),b.push(M),mt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(Q.layers)&&(M.pushLight(ft),ft.castShadow&&M.pushShadow(ft))}),I!==mt&&I.traverseVisible(function(ft){ft.isLight&&ft.layers.test(Q.layers)&&(M.pushLight(ft),ft.castShadow&&M.pushShadow(ft))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),qt=this.localClippingEnabled,Lt=yt.init(this.clippingPlanes,qt),Lt===!0&&yt.setGlobalState(this.clippingPlanes,Q),k!==null&&Pt.render(M.state.shadowsArray,mt,Q);let ct=new Set;return I.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let zt=ft.material;if(zt)if(Array.isArray(zt))for(let jt=0;jt<zt.length;jt++){let Ht=zt[jt];Gn(Ht,mt,Q,ft),ct.add(Ht)}else Gn(zt,mt,Q,ft),ct.add(zt)}),M=b.pop(),k!==null&&k.renderEnd(),ct},this.compileAsync=function(I,Q,mt=null){let ct=this.compile(I,Q,mt);return new Promise(ft=>{function zt(){if(ct.forEach(function(jt){let Yt=lt.get(jt).currentProgram;(Yt===void 0||Yt.isReady())&&ct.delete(jt)}),ct.size===0){ft(I);return}setTimeout(zt,10)}Me.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Ti=null;function Fi(I){Ti&&Ti(I)}function di(){oe.stop()}function pi(){oe.start()}let oe=new s_;oe.setAnimationLoop(Fi),typeof self<"u"&&oe.setContext(self),this.setAnimationLoop=function(I){Ti=I,K.setAnimationLoop(I),I===null?oe.stop():oe.start()},K.addEventListener("sessionstart",di),K.addEventListener("sessionend",pi),this.render=function(I,Q){if(Q!==void 0&&Q.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(I,Q);let mt=K.enabled===!0&&K.isPresenting===!0,ct=D!==null&&(Y===null||mt)&&D.begin(R,Y);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(Q),Q=K.getCamera()),I.isScene===!0&&I.onBeforeRender(R,I,Q,Y),M=ht.get(I,b.length),M.init(Q),M.state.textureUnits=vt.getTextureUnits(),b.push(M),Ft.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?Dt.setFromArrayCamera(Q):gt.setFromProjectionMatrix(Ft,rs,Q.reversedDepth),qt=this.localClippingEnabled,Lt=yt.init(this.clippingPlanes,qt),E=Tt.get(I,m.length),E.init(),m.push(E),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){let jt=R.xr.getDepthSensingMesh();jt!==null&&pe(jt,Q,-1/0,R.sortObjects)}pe(I,Q,0,R.sortObjects),E.finish(),k!==null&&k.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(Et,Bt),Te=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Te&&Wt.addToRenderList(E,I),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&yt.beginShadows();let ft=M.state.shadowsArray;if(Pt.render(ft,I,Q),Lt===!0&&yt.endShadows(),(ct&&D.hasRenderPass())===!1){let jt=E.opaque,Ht=E.transmissive;if(M.setupLights(),Q.isArrayCamera){let Yt=Q.cameras;if(Ht.length>0)for(let re=0,me=Yt.length;re<me;re++){let ke=Yt[re];mn(jt,Ht,I,ke)}Te&&Wt.render(I);for(let re=0,me=Yt.length;re<me;re++){let ke=Yt[re];pn(E,I,ke,ke.viewport)}}else Ht.length>0&&mn(jt,Ht,I,Q),Te&&Wt.render(I),pn(E,I,Q)}Y!==null&&et===0&&(vt.updateMultisampleRenderTarget(Y),vt.updateRenderTargetMipmap(Y)),ct&&D.end(R),I.isScene===!0&&I.onAfterRender(R,I,Q),B.resetDefaultState(),T=-1,P=null,b.pop(),b.length>0?(M=b[b.length-1],vt.setTextureUnits(M.state.textureUnits),Lt===!0&&yt.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,k!==null&&k.renderEnd()};function pe(I,Q,mt,ct){if(I.visible===!1)return;if(I.layers.test(Q.layers)){if(I.isGroup)mt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Q);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){let jt=Q.isArrayCamera?Dt:gt;if(!I.frustumCulled||I.intersectsFrustum(jt)){ct&&Vt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ft);let Ht=rt.update(I),Yt=I.material;Yt.visible&&E.push(I,Ht,Yt,mt,Vt.z,null,Q)}}else if(I.isMesh||I.isLine||I.isPoints){let jt=Q.isArrayCamera?Dt:gt;if(!I.frustumCulled||I.intersectsFrustum(jt)){let Ht=rt.update(I),Yt=I.material;if(ct&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Vt.copy(I.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),Vt.copy(Ht.boundingSphere.center)),Vt.applyMatrix4(I.matrixWorld).applyMatrix4(Ft)),Array.isArray(Yt)){let re=Ht.groups;for(let me=0,ke=re.length;me<ke;me++){let te=re[me],Ne=Yt[te.materialIndex];Ne&&Ne.visible&&E.push(I,Ht,Ne,mt,Vt.z,te,Q)}}else Yt.visible&&E.push(I,Ht,Yt,mt,Vt.z,null,Q)}}}let zt=I.children;for(let jt=0,Ht=zt.length;jt<Ht;jt++)pe(zt[jt],Q,mt,ct)}function pn(I,Q,mt,ct){let{opaque:ft,transmissive:zt,transparent:jt}=I;M.setupLightsView(mt),Lt===!0&&yt.setGlobalState(R.clippingPlanes,mt),ct&&V.viewport(N.copy(ct)),ft.length>0&&bn(ft,Q,mt),zt.length>0&&bn(zt,Q,mt),jt.length>0&&bn(jt,Q,mt),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function mn(I,Q,mt,ct){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ct.id]===void 0){let te=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ct.id]=new Cn(1,1,{generateMipmaps:!0,type:te?Yn:Vi,minFilter:Po,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ue.workingColorSpace})}let zt=M.state.transmissionRenderTarget[ct.id],jt=ct.viewport||N;zt.setSize(jt.z*R.transmissionResolutionScale,jt.w*R.transmissionResolutionScale);let Ht=R.getRenderTarget(),Yt=R.getActiveCubeFace(),re=R.getActiveMipmapLevel();R.setRenderTarget(zt),R.getClearColor(q),st=R.getClearAlpha(),st<1&&R.setClearColor(16777215,.5),R.clear(),Te&&Wt.render(mt);let me=R.toneMapping;R.toneMapping=$s;let ke=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),M.setupLightsView(ct),Lt===!0&&yt.setGlobalState(R.clippingPlanes,ct),bn(I,mt,ct),vt.updateMultisampleRenderTarget(zt),vt.updateRenderTargetMipmap(zt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Ne=0,Rn=Q.length;Ne<Rn;Ne++){let gn=Q[Ne],{object:ln,geometry:mi,material:Qt,group:Ai}=gn;if(Qt.side===Ze&&ln.layers.test(ct.layers)){let Qe=Qt.side;Qt.side=Ln,Qt.needsUpdate=!0,An(ln,mt,ct,mi,Qt,Ai),Qt.side=Qe,Qt.needsUpdate=!0,te=!0}}te===!0&&(vt.updateMultisampleRenderTarget(zt),vt.updateRenderTargetMipmap(zt))}R.setRenderTarget(Ht,Yt,re),R.setClearColor(q,st),ke!==void 0&&(ct.viewport=ke),R.toneMapping=me}function bn(I,Q,mt){let ct=Q.isScene===!0?Q.overrideMaterial:null;for(let ft=0,zt=I.length;ft<zt;ft++){let jt=I[ft],{object:Ht,geometry:Yt,group:re}=jt,me=jt.material;me.allowOverride===!0&&ct!==null&&(me=ct),Ht.layers.test(mt.layers)&&An(Ht,Q,mt,Yt,me,re)}}function An(I,Q,mt,ct,ft,zt){k!==null&&ft.isNodeMaterial&&k.setObject(I,ft),I.onBeforeRender(R,Q,mt,ct,ft,zt),I.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ft.onBeforeRender(R,Q,mt,ct,I,zt),ft.transparent===!0&&ft.side===Ze&&ft.forceSinglePass===!1?(ft.side=Ln,ft.needsUpdate=!0,R.renderBufferDirect(mt,Q,ct,ft,I,zt),ft.side=Jr,ft.needsUpdate=!0,R.renderBufferDirect(mt,Q,ct,ft,I,zt),ft.side=Ze):R.renderBufferDirect(mt,Q,ct,ft,I,zt),I.onAfterRender(R,Q,mt,ct,ft,zt)}function Vn(I){let Q=0;for(let mt of I)mt.texture!==null&&Q++;return Q}function ki(I,Q,mt){Q.isScene!==!0&&(Q=ne);let ct=lt.get(I),ft=M.state.lights,zt=M.state.shadowsArray,jt=ft.state.version,Ht=at.getParameters(I,ft.state,zt,Q,mt,M.state.lightProbeGridArray),Yt=at.getProgramCacheKey(Ht),re=ct.programs;ct.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Q.environment:null,ct.fog=Q.fog;let me=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ct.envMap=L.get(I.envMap||ct.environment,me),ct.envMapRotation=ct.environment!==null&&I.envMap===null?Q.environmentRotation:I.envMapRotation,re===void 0&&(I.addEventListener("dispose",kt),re=new Map,ct.programs=re,ct.programVariants=new Map);let ke=re.get(Yt);if(ke!==void 0){if(ct.currentProgram===ke&&ct.lightsStateVersion===jt)return la(I,Ht),ke}else Ht.uniforms=at.getUniforms(I),k!==null&&I.isNodeMaterial&&k.build(I,mt,Ht),I.onBeforeCompile(Ht,R),ke=at.acquireProgram(Ht,Yt),re.set(Yt,ke),ct.uniforms=Ht.uniforms;let te=ct.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(te.clippingPlanes=yt.uniform),la(I,Ht),ct.needsLights=XM(I),ct.lightsStateVersion=jt,ct.needsLights&&(te.ambientLightColor.value=ft.state.ambient,te.sunLights.value=ft.state.sun,te.sunLightShadows.value=ft.state.sunShadow,te.directionalLights.value=ft.state.directional,te.directionalLightShadows.value=ft.state.directionalShadow,te.spotLights.value=ft.state.spot,te.spotLightShadows.value=ft.state.spotShadow,te.rectAreaLights.value=ft.state.rectArea,te.ltc_1.value=ft.state.rectAreaLTC1,te.ltc_2.value=ft.state.rectAreaLTC2,te.pointLights.value=ft.state.point,te.pointLightShadows.value=ft.state.pointShadow,te.hemisphereLights.value=ft.state.hemi,te.sunShadowMatrix.value=ft.state.sunShadowMatrix,te.sunShadowCascade.value=ft.state.sunShadowCascade,te.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,te.spotLightMatrix.value=ft.state.spotLightMatrix,te.spotLightMap.value=ft.state.spotLightMap,te.pointShadowMatrix.value=ft.state.pointShadowMatrix),ct.numLightProbeGrids=Vn(M.state.lightProbeGridArray),ct.currentProgram=ke,ct.uniformsList=null,ke}function ai(I,Q,mt,ct,ft){let zt=lt.get(I),jt=zt.currentProgram.id+","+ct+","+ft,Ht=zt.programVariants.get(jt);return Ht===void 0?(Ht=ki(I,Q,mt),zt.programVariants.set(jt,Ht)):(zt.currentProgram=Ht,zt.uniformsList=null,zt.outputColorSpace=ct,zt.toneMapping=ft),Ht}function Us(I){if(I.uniformsList===null){let Q=I.currentProgram.getUniforms();I.uniformsList=qa.seqWithValue(Q.seq,I.uniforms)}return I.uniformsList}function la(I,Q){let mt=lt.get(I);mt.outputColorSpace=Q.outputColorSpace,mt.batching=Q.batching,mt.batchingColor=Q.batchingColor,mt.instancing=Q.instancing,mt.instancingColor=Q.instancingColor,mt.instancingMorph=Q.instancingMorph,mt.skinning=Q.skinning,mt.morphTargets=Q.morphTargets,mt.morphNormals=Q.morphNormals,mt.morphColors=Q.morphColors,mt.morphTargetsCount=Q.morphTargetsCount,mt.numClippingPlanes=Q.numClippingPlanes,mt.numIntersection=Q.numClipIntersection,mt.vertexAlphas=Q.vertexAlphas,mt.vertexTangents=Q.vertexTangents,mt.toneMapping=Q.toneMapping}function Ap(I,Q,mt,ct,ft){Q.isScene!==!0&&(Q=ne),vt.resetTextureUnits();let zt=Q.fog,jt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?Q.environment:null,Ht=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ue.workingColorSpace,Yt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,re=L.get(ct.envMap||jt,Yt),me=ct.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,ke=!!mt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),te=!!mt.morphAttributes.position,Ne=!!mt.morphAttributes.normal,Rn=!!mt.morphAttributes.color,gn=$s;ct.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(gn=R.toneMapping);let ln=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,mi=ln!==void 0?ln.length:0,Qt=lt.get(ct),Ai=M.state.lights;if(Lt===!0&&(qt===!0||I!==P)){let yn=I===P&&ct.id===T;yt.setState(ct,I,yn)}let Qe=!1,uo=!1;ct.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==Ai.state.version||ft.isBatchedMesh&&Qt.batching===!1||!ft.isBatchedMesh&&Qt.batching===!0||ft.isBatchedMesh&&Qt.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&Qt.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&Qt.instancing===!1||!ft.isInstancedMesh&&Qt.instancing===!0||ft.isSkinnedMesh&&Qt.skinning===!1||!ft.isSkinnedMesh&&Qt.skinning===!0||ft.isInstancedMesh&&Qt.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&Qt.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&Qt.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&Qt.instancingMorph===!1&&ft.morphTexture!==null||Qt.envMap!==re||ct.fog===!0&&Qt.fog!==zt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==yt.numPlanes||Qt.numIntersection!==yt.numIntersection)||Qt.vertexAlphas!==me||Qt.vertexTangents!==ke||Qt.morphTargets!==te||Qt.morphNormals!==Ne||Qt.morphColors!==Rn||Qt.morphTargetsCount!==mi||Qt.numLightProbeGrids!==Vn(M.state.lightProbeGridArray)?Qe=!0:(Qt.outputColorSpace!==Ht||Qt.toneMapping!==gn)&&(uo=!0):(Qe=!0,Qt.__version=ct.version);let gi=Qt.currentProgram;(Qe===!0||uo===!0)&&(gi=uo===!0?ai(ct,Q,ft,Ht,gn):ki(ct,Q,ft),k&&ct.isNodeMaterial&&k.onUpdateProgram(ct,gi,Qt));let Vh=!1,Ur=!1,fo=!1,qe=gi.getUniforms(),ti=Qt.uniforms;if(V.useProgram(gi.program)&&(Vh=!0,Ur=!0,fo=!0),ct.id!==T&&(T=ct.id,Ur=!0),Vh||P!==I){V.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),qe.setValue(j,"projectionMatrix",I.projectionMatrix),qe.setValue(j,"viewMatrix",I.matrixWorldInverse);let Wn=qe.map.cameraPosition;Wn!==void 0&&Wn.setValue(j,ie.setFromMatrixPosition(I.matrixWorld)),Xe.logarithmicDepthBuffer&&qe.setValue(j,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&qe.setValue(j,"isOrthographic",I.isOrthographicCamera===!0),P!==I&&(P=I,Ur=!0,fo=!0)}if(Qt.needsLights&&(Ai.state.sunShadowMap.length>0&&qe.setValue(j,"sunShadowMap",Ai.state.sunShadowMap,vt),Ai.state.directionalShadowMap.length>0&&qe.setValue(j,"directionalShadowMap",Ai.state.directionalShadowMap,vt),Ai.state.spotShadowMap.length>0&&qe.setValue(j,"spotShadowMap",Ai.state.spotShadowMap,vt),Ai.state.pointShadowMap.length>0&&qe.setValue(j,"pointShadowMap",Ai.state.pointShadowMap,vt)),ft.isSkinnedMesh){qe.setOptional(j,ft,"bindMatrix"),qe.setOptional(j,ft,"bindMatrixInverse");let yn=ft.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),qe.setValue(j,"boneTexture",yn.boneTexture,vt))}ft.isBatchedMesh&&(qe.setOptional(j,ft,"batchingTexture"),qe.setValue(j,"batchingTexture",ft._matricesTexture,vt),qe.setOptional(j,ft,"batchingIdTexture"),qe.setValue(j,"batchingIdTexture",ft._indirectTexture,vt),qe.setOptional(j,ft,"batchingColorTexture"),ft._colorsTexture!==null&&qe.setValue(j,"batchingColorTexture",ft._colorsTexture,vt));let ms=mt.morphAttributes;if((ms.position!==void 0||ms.normal!==void 0||ms.color!==void 0)&&X.update(ft,mt,gi),(Ur||Qt.receiveShadow!==ft.receiveShadow)&&(Qt.receiveShadow=ft.receiveShadow,qe.setValue(j,"receiveShadow",ft.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&Q.environment!==null&&(ti.envMapIntensity.value=Q.environmentIntensity),ti.dfgLUT!==void 0&&(ti.dfgLUT.value=hA()),Ur){if(qe.setValue(j,"toneMappingExposure",R.toneMappingExposure),Qt.needsLights&&$M(ti,fo),zt&&ct.fog===!0&&St.refreshFogUniforms(ti,zt),St.refreshMaterialUniforms(ti,ct,ut,ot,M.state.transmissionRenderTarget[I.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let yn=v,Wn=0;for(let Os of M.state.lightProbeGridArray)Os.texture!==null&&(yn.textures[Wn]=Os.texture,yn.min[Wn]=Os.boundingBox.min,yn.max[Wn]=Os.boundingBox.max,yn.resolution[Wn]=Os.resolution,yn.intensity[Wn]=Os.intensity,Wn++);for(let Os in yn)yn[Os].length=Wn;ti.probesSH.value=yn.textures,ti.probesMin.value=yn.min,ti.probesMax.value=yn.max,ti.probesResolution.value=yn.resolution,ti.probesIntensity.value=yn.intensity}qa.upload(j,Us(Qt),ti,vt)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(qa.upload(j,Us(Qt),ti,vt),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&qe.setValue(j,"center",ft.center),qe.setValue(j,"modelViewMatrix",ft.modelViewMatrix),qe.setValue(j,"normalMatrix",ft.normalMatrix),qe.setValue(j,"modelMatrix",ft.matrixWorld),ct.uniformsGroups!==void 0){let yn=ct.uniformsGroups;for(let Wn=0,Os=yn.length;Wn<Os;Wn++){let nx=yn[Wn];G.update(nx,gi),G.bind(nx,gi)}}return gi}function $M(I,Q){I.ambientLightColor.needsUpdate=Q,I.sunLights.needsUpdate=Q,I.sunLightShadows.needsUpdate=Q,I.directionalLights.needsUpdate=Q,I.directionalLightShadows.needsUpdate=Q,I.pointLights.needsUpdate=Q,I.pointLightShadows.needsUpdate=Q,I.spotLights.needsUpdate=Q,I.spotLightShadows.needsUpdate=Q,I.rectAreaLights.needsUpdate=Q,I.hemisphereLights.needsUpdate=Q}function XM(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return et},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(I,Q,mt){let ct=lt.get(I);ct.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),lt.get(I.texture).__webglTexture=Q,lt.get(I.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:mt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Q){let mt=lt.get(I);mt.__webglFramebuffer=Q,mt.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(I,Q=0,mt=0){Y=I,it=Q,et=mt;let ct=null,ft=!1,zt=!1;if(I){let Ht=lt.get(I);if(Ht.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(j.FRAMEBUFFER,Ht.__webglFramebuffer),N.copy(I.viewport),H.copy(I.scissor),nt=I.scissorTest,V.viewport(N),V.scissor(H),V.setScissorTest(nt),T=-1;return}else if(Ht.__webglFramebuffer===void 0)vt.setupRenderTarget(I);else if(Ht.__hasExternalTextures)vt.rebindTextures(I,lt.get(I.texture).__webglTexture,lt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let me=I.depthTexture;if(Ht.__boundDepthTexture!==me){if(me!==null&&lt.has(me)&&(I.width!==me.image.width||I.height!==me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(I)}}let Yt=I.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(zt=!0);let re=lt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(re[Q])?ct=re[Q][mt]:ct=re[Q],ft=!0):I.samples>0&&vt.useMultisampledRTT(I)===!1?ct=lt.get(I).__webglMultisampledFramebuffer:Array.isArray(re)?ct=re[mt]:ct=re,N.copy(I.viewport),H.copy(I.scissor),nt=I.scissorTest}else N.copy(Ot).multiplyScalar(ut).round(),H.copy(Xt).multiplyScalar(ut).round(),nt=ge;if(mt!==0&&(ct=F),V.bindFramebuffer(j.FRAMEBUFFER,ct)&&V.drawBuffers(I,ct),V.viewport(N),V.scissor(H),V.setScissorTest(nt),ft){let Ht=lt.get(I.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ht.__webglTexture,mt)}else if(zt){let Ht=Q;for(let Yt=0;Yt<I.textures.length;Yt++){let re=lt.get(I.textures[Yt]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Yt,re.__webglTexture,mt,Ht)}}else if(I!==null&&mt!==0){let Ht=lt.get(I.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ht.__webglTexture,mt)}T=-1};function ex(I){let Q=lt.get(I);return(Q.__readFormat!==I.format||Q.__readType!==I.type)&&(Q.__readFormat=I.format,Q.__readType=I.type,Q.__formatReadable=Xe.textureFormatReadable(I.format),Q.__typeReadable=Xe.textureTypeReadable(I.type)),Q}this.readRenderTargetPixels=function(I,Q,mt,ct,ft,zt,jt,Ht=0){if(!(I&&I.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=lt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&jt!==void 0&&(Yt=Yt[jt]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt){let re=V.getBoundFramebuffer(j.READ_FRAMEBUFFER);V.bindFramebuffer(j.READ_FRAMEBUFFER,Yt);try{let me=I.textures[Ht],ke=me.format,te=me.type;I.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ht);let Ne=ex(me);if(Ne.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=I.width-ct&&mt>=0&&mt<=I.height-ft&&j.readPixels(Q,mt,ct,ft,O.convert(ke),O.convert(te),zt)}finally{V.bindFramebuffer(j.READ_FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(I,Q,mt,ct,ft,zt,jt,Ht=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=lt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&jt!==void 0&&(Yt=Yt[jt]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt)if(Q>=0&&Q<=I.width-ct&&mt>=0&&mt<=I.height-ft){let re=V.getBoundFramebuffer(j.READ_FRAMEBUFFER);V.bindFramebuffer(j.READ_FRAMEBUFFER,Yt);let me=I.textures[Ht],ke=me.format,te=me.type;I.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ht);let Ne=ex(me);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rn=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Rn),j.bufferData(j.PIXEL_PACK_BUFFER,zt.byteLength,j.STREAM_READ),j.readPixels(Q,mt,ct,ft,O.convert(ke),O.convert(te),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(j.READ_FRAMEBUFFER,re);let gn=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Ay(j,gn,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Rn),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,zt),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Rn),j.deleteSync(gn),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Q=null,mt=0){let ct=Math.pow(2,-mt),ft=Math.floor(I.image.width*ct),zt=Math.floor(I.image.height*ct),jt=Q!==null?Q.x:0,Ht=Q!==null?Q.y:0;vt.setTexture2D(I,0),V.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,mt,0,0,jt,Ht,ft,zt),V.unbindTexture()},this.copyTextureToTexture=function(I,Q,mt=null,ct=null,ft=0,zt=0){let jt,Ht,Yt,re,me,ke,te,Ne,Rn,gn=I.isCompressedTexture?I.mipmaps[zt]:I.image;if(mt!==null)jt=mt.max.x-mt.min.x,Ht=mt.max.y-mt.min.y,Yt=mt.isBox3?mt.max.z-mt.min.z:1,re=mt.min.x,me=mt.min.y,ke=mt.isBox3?mt.min.z:0;else{let qe=Math.pow(2,-ft);jt=Math.floor(I.width*qe),Ht=Math.floor(I.height*qe),I.isDataArrayTexture?Yt=gn.depth:I.isData3DTexture?Yt=Math.floor(gn.depth*qe):Yt=1,re=0,me=0,ke=0}ct!==null?(te=ct.x,Ne=ct.y,Rn=ct.z):(te=0,Ne=0,Rn=0);let ln=O.convert(Q.format),mi=O.convert(Q.type),Qt;Q.isData3DTexture?(vt.setTexture3D(Q,0),Qt=j.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(vt.setTexture2DArray(Q,0),Qt=j.TEXTURE_2D_ARRAY):(vt.setTexture2D(Q,0),Qt=j.TEXTURE_2D),V.activeTexture(j.TEXTURE0),V.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,Q.flipY),V.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),V.pixelStorei(j.UNPACK_ALIGNMENT,Q.unpackAlignment);let Ai=V.getParameter(j.UNPACK_ROW_LENGTH),Qe=V.getParameter(j.UNPACK_IMAGE_HEIGHT),uo=V.getParameter(j.UNPACK_SKIP_PIXELS),gi=V.getParameter(j.UNPACK_SKIP_ROWS),Vh=V.getParameter(j.UNPACK_SKIP_IMAGES);V.pixelStorei(j.UNPACK_ROW_LENGTH,gn.width),V.pixelStorei(j.UNPACK_IMAGE_HEIGHT,gn.height),V.pixelStorei(j.UNPACK_SKIP_PIXELS,re),V.pixelStorei(j.UNPACK_SKIP_ROWS,me),V.pixelStorei(j.UNPACK_SKIP_IMAGES,ke);let Ur=I.isDataArrayTexture||I.isData3DTexture,fo=Q.isDataArrayTexture||Q.isData3DTexture;if(I.isDepthTexture){let qe=lt.get(I),ti=lt.get(Q),ms=lt.get(qe.__renderTarget),yn=lt.get(ti.__renderTarget);V.bindFramebuffer(j.READ_FRAMEBUFFER,ms.__webglFramebuffer),V.bindFramebuffer(j.DRAW_FRAMEBUFFER,yn.__webglFramebuffer);for(let Wn=0;Wn<Yt;Wn++)Ur&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,lt.get(I).__webglTexture,ft,ke+Wn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,lt.get(Q).__webglTexture,zt,Rn+Wn)),j.blitFramebuffer(re,me,re+jt,me+Ht,te,Ne,te+jt,Ne+Ht,j.DEPTH_BUFFER_BIT,j.NEAREST);V.bindFramebuffer(j.READ_FRAMEBUFFER,null),V.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(ft!==0||I.isRenderTargetTexture||lt.has(I)){let qe=lt.get(I),ti=lt.get(Q);V.bindFramebuffer(j.READ_FRAMEBUFFER,z),V.bindFramebuffer(j.DRAW_FRAMEBUFFER,J);for(let ms=0;ms<Yt;ms++)Ur?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,qe.__webglTexture,ft,ke+ms):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,qe.__webglTexture,ft),fo?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ti.__webglTexture,zt,Rn+ms):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,ti.__webglTexture,zt),ft!==0?j.blitFramebuffer(re,me,re+jt,me+Ht,te,Ne,te+jt,Ne+Ht,j.COLOR_BUFFER_BIT,j.NEAREST):fo?j.copyTexSubImage3D(Qt,zt,te,Ne,Rn+ms,re,me,jt,Ht):j.copyTexSubImage2D(Qt,zt,te,Ne,re,me,jt,Ht);V.bindFramebuffer(j.READ_FRAMEBUFFER,null),V.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else fo?I.isDataTexture||I.isData3DTexture?j.texSubImage3D(Qt,zt,te,Ne,Rn,jt,Ht,Yt,ln,mi,gn.data):Q.isCompressedArrayTexture?j.compressedTexSubImage3D(Qt,zt,te,Ne,Rn,gn.width,gn.height,Yt,ln,gn.data):j.texSubImage3D(Qt,zt,te,Ne,Rn,jt,Ht,Yt,ln,mi,gn):I.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,zt,te,Ne,jt,Ht,ln,mi,gn.data):I.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,zt,te,Ne,gn.width,gn.height,ln,gn.data):j.texSubImage2D(j.TEXTURE_2D,zt,te,Ne,jt,Ht,ln,mi,gn);V.pixelStorei(j.UNPACK_ROW_LENGTH,Ai),V.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Qe),V.pixelStorei(j.UNPACK_SKIP_PIXELS,uo),V.pixelStorei(j.UNPACK_SKIP_ROWS,gi),V.pixelStorei(j.UNPACK_SKIP_IMAGES,Vh),zt===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&j.generateMipmap(Qt),V.unbindTexture()},this.initRenderTarget=function(I){lt.get(I).__webglFramebuffer===void 0&&vt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?vt.setTextureCube(I,0):I.isData3DTexture?vt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?vt.setTexture2DArray(I,0):vt.setTexture2D(I,0),V.unbindTexture()},this.resetState=function(){it=0,et=0,Y=null,V.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}};var Di={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var C=n=>document.querySelector(n),Rt=(n,t,e)=>Math.max(t,Math.min(e,n)),Fe=(n,t,e)=>n+(t-n)*e,Pe=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),pt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},Km=new Map;function td(n,t){let e=n+JSON.stringify(t||{});return Km.has(e)||Km.set(e,new Mi({color:n,flatShading:!0,...t})),Km.get(e)}function Si(n,t,e,i,s=0,r=0,o=0,a){let l=new Kt(new In(n,t,e),td(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function m_(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var g_=n=>{let t=new Ms(n);return t.colorSpace=Fn,new Se({map:t})},x_="#10141c",y_="#ffffff";function to(n,t,e,i=x_,s=y_){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),m_(r.getContext("2d"),0,0,r.height,n,i,s),new Kt(new $n(t,e),g_(r))}function Ka(n){let t=new Kt(n.geometry,n.material);return t.rotation.y=Math.PI,t.position.z=-.02,n.add(t),n}function __(){let n=new Map,t=[];return{sign(e,i,s,r=x_,o=y_){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new Kt(new $n(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())m_(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=g_(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function en(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function hn(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var jm=null;function ls(){if(jm)return jm;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),jm=new Ms(n)}function eo(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new be;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],p=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let d=0;d<u.count;++d)f.push(u.getX(d)+h);h+=n[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=v_(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let y=0;y<o[h].length;++y)u.push(o[h][y][p]);let d=v_(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function v_(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Li:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new on(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,u=h.count;p<u;p++)for(let d=0;d<e;d++){let y=h.getComponent(p,d);a.setComponent(p+f,d,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var uA=new Float64Array(1),AP=new Int32Array(uA.buffer);var cs={b:{name:"Straight",turn:[0,0,0]},c:{name:"Bend left",turn:[.21,.21,.21]},d:{name:"Bend right",turn:[-.21,-.21,-.21]},f:{name:"Sharp left",turn:[.8,.4,0]},g:{name:"Sharp right",turn:[-.8,-.4,0]},h:{name:"Left, then right",turn:[.6,-1.1,.5]},j:{name:"Right, then left",turn:[-.6,1.1,-.5]},k:{name:"Climb",climb:[5,7,4],icon:"\u26F0\uFE0F"},l:{name:"Drop",climb:[-5,-7,-4],icon:"\u{1F3A2}"},m:{name:"Jump",has:"ramp",icon:"\u{1F680}"},n:{name:"Tunnel",has:"tunnel",icon:"\u{1F687}"},p:{name:"Loose ground",has:"patch",icon:"\u{1F7E4}"}},b_=6,Qm=20,M_=1.31,fA=-20,dA=36;function pA(n){let t=0,e=0;for(let i of n){for(let s of cs[i].turn||[])t+=s;for(let s of cs[i].climb||[])e+=s}return{h:t,y:e}}function ja(n,t){if(n.length>=Qm)return"The track is as long as it can be.";let{h:e,y:i}=pA([...n,t]);return e>M_?"The road points as far left as it can. Turn right first.":e<-M_?"The road points as far right as it can. Turn left first.":i>dA?"That is as high as the road goes. Add a drop first.":i<fA?"That is as low as the road goes. Add a climb first.":""}function ws(n){let t=/^made-([0-8])([sz]?)([b-df-hj-np]{6,20})$/.exec(n);if(!t)return null;let e=[];for(let i of t[3]){if(ja(e,i))return null;e.push(i)}return{place:+t[1],sky:t[2],pieces:t[3]}}var $c=(n,t,e)=>`made-${n}${t}${e.join("")}`;function ed(n){let t=0,e=0,i=0,s=70,r=[];for(let o of n)for(let a=0;a<3;a++)t+=cs[o].turn?.[a]||0,i+=cs[o].climb?.[a]||0,e+=Math.sin(t)*62,s+=Math.cos(t)*62,r.push({x:e,y:i,z:s});return{out:r,h:t}}function nd(n=Math.random){let t=[],e="bccddffgghhjjkkllmmnp",i=11+Math.floor(n()*5);for(let s=0;t.length<i&&s<400;s++){let r=e[Math.floor(n()*e.length)];r===t.at(-1)||!t.length&&cs[r].has||ja(t,r)||t.push(r)}return t}var Le={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},w_={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},mA={count:34,gap:84,bend:1.5,limit:1.15,hill:7,low:-6,high:10,ramps:0,tunnels:0,plain:!0},gA={ramps:0,tunnels:0},n0=n=>n==="lesson"?mA:n==="made"?gA:w_[n],Dn=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],no={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},i0={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"},id={rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"};function s0(n){let t=i0[n]||"rain",e=Le[n],i=no[t],s=e.dim?.6:1,r=(o,a)=>new At(o).lerp(new At(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new At(o).lerp(new At(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new At(e.ground).lerp(new At(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}var t0=n=>new At(n).lerp(new At(791860),.78).getHex(),r0=n=>({...n,hills:n.hills.map(t0),peak:n.peak&&{...n.peak,color:t0(n.peak.color),top:n.peak.glow?n.peak.top:t0(n.peak.top)},sky:[330270,1187911,3360636],sun:15265535,light:11518719,fill:[4873372,2041408],fog:1515842,dim:.3,cloud:2503002,stars:!0,night:!0}),No=n=>n.storm?s0(n.place):n.night?r0(Le[n.place]):Le[n.place],E_="2027-01-08",e0=9;function xA(n){let t=Math.round((Date.parse(n)-Date.parse(E_))/864e5),e=Math.floor(t/e0),i=r=>{let o=en(hn("places "+r)),a=Object.keys(Le).slice(0,e0),l=[];for(;a.length;)l.push(...a.splice(Math.floor(o()*a.length),1));return l},s=i(e);return e&&s[0]===i(e-1).at(-1)&&([s[0],s[1]]=[s[1],s[0]]),s[t%e0]}function us(n){let t=/^tour-(\d{1,2})(m?)([sn]?)$/.exec(n),e=Dn[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:t[3]==="s",night:t[3]==="n",base:`tour-${t[1]}`};if(n==="lesson")return{name:"Driving lesson",place:"coast",layout:"lesson",old:!1,mirror:!1,storm:!1,base:n};let i=ws(n);if(i){let S=en(hn(n+"name")),v=Object.keys(Le)[i.place],[E,M]=Le[v].names,m=b=>b[Math.floor(S()*b.length)];return{name:`${m(E)} ${m(M)}`,place:v,layout:"made",old:!1,mirror:!1,storm:i.sky==="s",night:i.sky==="z",base:n,pieces:i.pieces}}let s=/^\d{4}-/.test(n)&&n<"2027-01-01",r=/^\d{4}-\d\d-\d\d$/.test(n)&&n>=E_&&!isNaN(Date.parse(n)),o=r||/^practice-.{6}/.test(n),a=en(hn(n))(),l=Object.keys(Le).slice(0,s?3:o?9:7),c=r?xA(n):l[Math.floor(a*l.length)],h=en(hn(n+"name")),[f,p]=Le[c].names,u=S=>S[Math.floor(h()*S.length)],d=`${u(f)} ${u(p)}`,y=Object.keys(w_),g=s?"classic":y[Math.floor(h()*y.length)],x=!s&&h()<.2,_=r&&!x&&en(hn(n+"night"))()<.25;return{name:d,place:c,layout:g,old:s,mirror:!1,storm:x,night:_,base:n}}function ee(n){return eo(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new At(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let f=0;f<c;f++)h.set([l.r,l.g,l.b],f*3);return a.setAttribute("color",new on(h,3)),a}))}var Jt=(n,t,e,i=7)=>new li(n,t,e,i),Je=(n,t,e=8)=>new Xr(n,t,e),Ut=(n,t,e)=>new In(n,t,e),Wi=(n,t=0)=>new as(n,t),mr=(n,t)=>{let e=new Pn(n,10,5);return e.scale(1,t/n*2,1),e},S_=(n,t,e,i)=>{let s=new Xr(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},yA=(n,t,e)=>{let i=new Hi([new wt(-n/2,0),new wt(n/2,0),new wt(0,t)]),s=new cr(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},_A=()=>{let n=new Hi([new wt(-2.1,0),new wt(.2,0),new wt(.2,5.6)]),t=new cr(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},Es=new Se({vertexColors:!0}),hs=n=>{let t=ee(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},sd={woods:()=>[ee([[Jt(.3,.45,2),7030572,0,1],[Je(2.7,3.6),2256956,0,3.3],[Je(2.1,3.2),2918471,0,4.9],[Je(1.4,2.6),4629589,0,6.4]]),ee([[Jt(.28,.4,2.6),7030572,0,1.3],[new as(2.1,0),6989882,0,3.9],[new as(1.5,0),9223234,1.1,4.8],[new as(1.3,0),5216828,-1.2,3.4]]),ee([[new ei(1.5),9147012,0,.6]])],desert:()=>[ee([[Jt(.55,.65,5,8),4160850,0,2.5],[new Pn(.55,8,4),4160850,0,5],[Jt(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[Jt(.36,.36,1.8),4951388,1.6,3.2],[new Pn(.36,7,4),4951388,1.6,4.1],[Jt(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[Jt(.33,.33,1.3),4951388,-1.35,3.8]]),ee([[Jt(1.9,2.4,3.2,7),11558975,0,1.6],[Jt(1.4,1.75,2.2,7),12875082,.2,4.2],[Jt(1.1,1.3,.7,7),9324084,.2,5.6]]),ee([[new ei(1.6),11888703,0,.5],[new ei(.8),13206614,1.7,.2]])],highlands:()=>[ee([[Jt(.25,.35,1.4),5917252,0,.7],[Je(2.2,4.2,7),3036240,0,3],[Je(1.6,3.2,7),3893344,0,4.9],[Je(.95,2,7),15922943,0,6.2]]),ee([[Je(2.6,4.6,5),7831708,0,2.3],[Je(1.15,2,5),16054271,0,3.75]]),ee([[new ei(1.7),9410476,0,.6],[new ei(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([Jt(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([S_(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[ee([...n,...t,[Wi(.26),7031340,e(6)-.3,7.45,.2],[Wi(.26),7031340,e(6)+.15,7.4,-.25]]),ee([[Wi(1.3,1),5085768,0,.7],[Wi(1,1),7189070,1.1,.5],[Wi(.3),16740241,.3,1.9,.5],[Wi(.26),16765788,1.3,1.4,.3],[Wi(.26),16740241,-.6,1.5,-.6]]),ee([[new ei(1.4),13218956,0,.4],[new ei(.8),14469538,1.4,.1]])]},city:()=>[ee([[Ut(1.8,.8,1.8),5857656,0,.4],[Jt(.16,.2,2.4,6),5522236,0,1.9],[Wi(1.35,1),4164188,0,3.8],[Wi(.9,1),5217644,.8,4.5]]),ee([[Jt(.12,.16,6,6),3817560,0,3],[Ut(.5,3.2,1.5),1448492,0,5.2]]),ee([[Ut(3.2,1.1,1.3),5660280,0,.5],[Ut(3.4,.2,1.5),8094882,0,1.1]]),hs([[Ut(.6,2.7,.12),16727972,0,5.2,.55],[Ut(.6,2.7,.12),3135743,0,5.2,-.55],[Ut(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[ee([[Jt(.26,.42,2.8,6),5980216,0,1.4],[Wi(1.9,1),15967936,0,3.9],[Wi(1.4,1),16368597,1.4,4.3,.4],[Wi(1.35,1),15239854,-1.4,3.6,-.3],[Wi(1.1,1),16504803,.1,5.2,-.5]]),ee([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[Jt(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[Je(.55,1.5,4),9420894,t*1.2,i,e],[Je(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),ee([[Ut(1,.3,1),10133664,0,.15],[Jt(.2,.26,1.1,6),9080976,0,.8],[Ut(.8,.16,.8),10133664,0,1.4],[Ut(.14,.5,.14),9080976,.27,1.7,.27],[Ut(.14,.5,.14),9080976,-.27,1.7,.27],[Ut(.14,.5,.14),9080976,.27,1.7,-.27],[Ut(.14,.5,.14),9080976,-.27,1.7,-.27],[Je(.85,.5,4),8225924,0,2.2]]),null,hs([[Ut(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[ee([[Jt(.16,.4,4.6,6),2826790,0,2.3],[Jt(.07,.14,2,5),3484206,.75,3.5,0,-.9],[Jt(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[Jt(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),ee([[Jt(.85,.95,4.6,6),4866896,0,2.3],[Jt(.75,.85,3.3,6),3946050,1.35,1.6,.4],[Jt(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[Jt(.65,.75,1.6,6),4537930,.4,.8,1.4]]),ee([[new ei(1.5),3813432,0,.5],[new ei(.75),4865092,1.6,.2]]),null,hs([[mr(2.5,.14),16734740,.3,.02],[mr(1.5,.2),16752688,.5,.03]])],moon:()=>[ee([[new ei(1.7),9277854,0,.7],[new ei(1.05),10725299,1.9,.35,.5],[new ei(.7),7633030,-1.5,.25,.9]]),ee([[Je(.7,3.4,5),5925532,0,1.6],[Je(.5,2.3,5),7044272,.8,1,.3,-.35],[Je(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new ei(.9),7633030,0,.1,.6]]),ee([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[Je(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[mr(2.6,.1),5001310,0,.12]]),hs([[Je(.3,1.45,5),8381439,0,2.62],[Je(.2,.9,5),12033023,1.16,1.95,.3,-.35],[Je(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[ee([[Jt(.34,.75,6.4,7),6967094,0,3.2],[Je(1,1.3,5),5915184,.4,.5,.3],[mr(3.4,1),2323514,0,6.6],[mr(2.6,.9),3117128,.7,7.6,.4],[mr(1.7,.8),5615694,-.4,8.5,-.3],[Jt(.05,.05,3,4),5216828,2.2,5,.6],[Jt(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[Jt(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),ee([[Jt(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[S_(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[Je(.24,.9,5),16734794,0,2.7]]),ee([[Ut(1.5,1.1,1.5),10132614,0,.5],[Jt(.55,.62,2.6,8),11184527,.1,2.2],[Ut(1.4,.4,1.4),9145976,.1,3.6],[Ut(1.1,.8,.9),9145976,1.8,.3,.5,.3],[mr(.95,.2),6266954,.1,3.82],[mr(.8,.16),6266954,1.8,.72,.5]])]},rd={woods:()=>({solid:ee([[Jt(2.1,3.3,13,8),15327954,0,6.5],[Jt(2.5,2.5,.5,8),8016440,0,12.8],[Je(2.6,3,8),10829871,0,14.6],[Ut(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Ut(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Ut(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:ee([[Jt(3.4,5,10,8),11031866,0,5],[Jt(2.2,3,6,8),12875082,0,13],[new ei(4.2),11558975,.4,19],[Jt(4.6,6,8,9),12083778,11,4,-3],[Jt(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:ee([[Ut(9,4,7),8015412,0,2],[Ut(9.2,.5,7.2),6109734,0,4.1],[yA(10.4,3.6,8.6),15922943,0,4.3],[Ut(1.1,3.4,1.1),7171964,2.8,7,-1],[Ut(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:hs([[Ut(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Ut(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:ee([[Jt(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[Jt(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[Jt(2.3,2.3,.4,12),3095116,0,18.4],[Je(1.7,1.7,12),13184820,0,21.4]]),glow:hs([[Jt(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:ee([[new Xn(13,.35,6,40),8423592,0,17],[Ut(1,19,1),5857656,-4,8.6,1.6,-.42],[Ut(1,19,1),5857656,4,8.6,1.6,.42],[Ut(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Ut(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:hs([[new Xn(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Ut(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:ee([[Ut(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Ut(t,2.4,t),n%2?15852752:15325376,0,e],[Je(t*1.06,1.3,4),4020840,0,e+1.75],[Ut(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[Jt(.1,.16,3,5),14066748,0,18]]),glow:hs([0,1,2,3].map(n=>[Ut(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:ee([[Je(4.6,22,6),3090224,0,10.5],[Je(3.4,14,6),3879484,5.6,6.6,1.5],[Je(2.8,10,6),2761258,-4.6,4.6,2]]),glow:hs([[mr(7.4,.3),16734740,.6,.1,.6],[Ut(.34,7,.3),16742946,.7,5,3.05,.12],[Ut(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:ee([[new Pn(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[Jt(6.3,6.6,1.2,14),9146790,0,.4],[new Pn(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[Jt(3.8,4,1,12),9146790,9.4,.3,1.5],[Jt(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new Pn(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[Jt(3,3.2,.9,12),9146790,-8.6,.3,2],[Jt(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[Jt(.18,.34,15,6),10133942,-3,7.5,-6.5],[Ut(2.6,.16,.16),10133942,-3,11.5,-6.5],[Jt(.25,.35,5,6),10133942,12.6,2.5,-5],[Jt(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:hs([...[-2,-1,0,1,2].map(n=>[Ut(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Ut(1.5,.7,.3),8381439,9.4,1.8,4.9],[Ut(1.2,.6,.3),8381439,-8.6,1.6,4.6],[Wi(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:ee([...[0,1,2,3,4].map(n=>[Ut(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Ut(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Ut(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Ut(4.6,3.4,4.2),10132614,0,16.6],[Ut(5.4,.7,5),11907993,0,18.6],[Ut(1.6,2.4,.3),3095092,0,16.2,2.1],[Jt(.5,.7,1.6,7),9145976,-4.6,.9,12],[Jt(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:hs([[Je(.5,1.3,6),16752688,-4.6,2.3,12],[Je(.5,1.3,6),16752688,4.6,2.3,12],[Ut(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},T_=()=>ee([[Ut(1.6,.7,4.6),16250094,0,.3],[Ut(1.7,.2,4.7),3108804,0,.62],[Jt(.07,.09,6.4,5),9071176,0,3.8,.3],[_A(),16777215,0,1]]);function od(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=en(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new Ms(n);r.wrapS=r.wrapT=zr,r.colorSpace=Fn;let o=Object.assign(new Mi({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let f=new In(l,c+24,h),p=f.attributes.uv,u=f.attributes.normal;for(let y=0;y<p.count;y++)p.setXY(y,u.getY(y)?.01:p.getX(y)*l/16,u.getY(y)?.01:p.getY(y)*(c+24)/32);f.translate(0,c/2-12,0);let d=y=>hs([[Ut(l+.5,.35,.3),y,0,c-.6,h/2+.1],[Ut(l+.5,.35,.3),y,0,c-.6,-h/2-.1],[Ut(.3,.35,h+.5),y,l/2+.1,c-.6],[Ut(.3,.35,h+.5),y,-l/2-.1,c-.6],[Ut(.4,c*.55,.4),y,l/2+.05,c*.7,h/2+.05]]);return{geo:f,material:o,frames:[16727972,3135743,16763210].map(d)}})}var A_=52,vA=2.4,MA=1.25,bA=130,a0=n=>Object.assign(n,{userData:{own:!0}}),SA=new At(1318204),R_=n=>n.lerp(SA,.86),Qa=(n,t)=>a0(new Se({map:ls(),color:n,transparent:!0,opacity:t,blending:qn,depthWrite:!1,fog:!1}));function l0(n){let t=new bc(16773590,62,130,.52,.8,.6);n.add(t,t.target);let e=[-.62,.62].map(i=>{let s=new zi(a0(new Pi({map:ls(),color:16773590,transparent:!0,blending:qn,depthWrite:!1})));return s.scale.setScalar(.9),s.userData.side=i,s.userData.moving=!0,n.add(s),s});return{frame(i){let s=Math.sin(i.h),r=Math.cos(i.h);t.position.set(i.x+s*2.4,i.y+5,i.z+r*2.4),t.target.position.set(i.x+s*24,i.y-.5,i.z+r*24);for(let o of e)o.position.set(i.x+s*2.12+r*o.userData.side,i.y+.62,i.z+r*2.12-s*o.userData.side)}}}var o0=null;function ad(n,t){t&&!n.userData.ahead&&(o0||={geo:new $n(6,17).rotateX(-Math.PI/2).translate(0,.1,10),mat:Qa(16773324,.3)},n.add(n.userData.ahead=new Kt(o0.geo,o0.mat))),n.userData.ahead&&(n.userData.ahead.visible=t)}function C_(n,t){let e=[],i=t.spokes,s=t.half+vA,r=(_,S,v,E)=>{t.clear(_,S)&&e.push({x:_,z:S,face:Math.atan2(-E,v),lean:0,spin:0,way:0,down:!1})};for(let _ of t.rings)for(let S=0,v=Math.round(Math.PI*2*_/A_/2)*2;S<v;S++){let E=(S+.5)/v*Math.PI*2,M=S%2?1:-1,m=Math.sin(E),b=Math.cos(E);i.every(D=>Math.abs(Math.atan2(Math.sin(E-D),Math.cos(E-D)))*_>20)&&r(m*(_+s*M),b*(_+s*M),m*M,b*M)}for(let _ of i)for(let S=44,v=0;S<t.ring-20;S+=A_,v++){if(t.rings.some(b=>Math.abs(b-S)<20))continue;let E=v%2?1:-1,M=Math.cos(_)*E,m=-Math.sin(_)*E;r(Math.sin(_)*S+M*s,Math.cos(_)*S+m*s,M,m)}let o=(_,S)=>{let v=new vi(_,S,e.length);return v.frustumCulled=!1,n.add(v),v},a=o(ee([[Jt(.09,.15,6.4,8),5857914,0,3.2],[Ut(2.3,.12,.12),5857914,-1.1,6.3],[Ut(1,.16,.4),3949398,-2.1,6.27]]),Nn);a.castShadow=!0;let l=o(ee([[Ut(.84,.06,.3),16777215,-2.1,6.17]]),a0(new Se({color:t.night?new At(16765066).multiplyScalar(3):15986658}))),c=new $n(26,26).rotateX(-Math.PI/2).translate(-3.6,.075,0),h=t.night?o(c,Qa(16762490,.55)):null,f=new tn,p=new W,u=new W(0,1,0),d=new Bi;function y(_,S){f.position.set(_.x,0,_.z),f.scale.setScalar(1),d.setFromAxisAngle(u,_.face),f.quaternion.setFromAxisAngle(p.set(Math.cos(_.way),0,-Math.sin(_.way)),_.lean).multiply(d),f.updateMatrix(),a.setMatrixAt(S,f.matrix),a.instanceMatrix.needsUpdate=!0,f.scale.setScalar(_.down?0:1),f.updateMatrix(),l.setMatrixAt(S,f.matrix),l.instanceMatrix.needsUpdate=!0,h&&(h.setMatrixAt(S,f.matrix),h.instanceMatrix.needsUpdate=!0)}e.forEach(y);let g=t.night?l0(n):null,x=0;return{posts:e,count(){let _=x;return x=0,_},update(_,S){let v=Math.hypot(_.vx,_.vz),E=Math.sin(_.h),M=Math.cos(_.h);e.forEach((m,b)=>{let D=m.x-_.x,R=m.z-_.z,U=Math.abs(D)+Math.abs(R);if(m.down&&m.spin&&(m.spin+=Math.sin(Math.max(.2,m.lean))*9*S,m.lean+=m.spin*S,m.lean>1.53&&(m.lean=1.53,m.spin=m.spin>1.2?-m.spin*.22:0),m.moved=!0),m.down){U>bA*1.4&&(m.down=!1,m.lean=m.spin=0,m.moved=!0);return}if(U>4||v<2||_.y>5)return;let k=Math.max(-1.2,Math.min(1.2,D*E+R*M));Math.hypot(D-E*k,R-M*k)>MA||(Object.assign(m,{down:!0,moved:!0,way:Math.atan2(_.vx,_.vz),spin:1.6+v*.07}),x++,_.vx*=.985,_.vz*=.985)})},frame(_){e.forEach((S,v)=>{S.moved&&(y(S,v),S.moved=!1)}),g?.frame(_)}}}var le=8,un=2,Uo=W,c0=200,Kn=(n,t)=>n.bank*Rt(t,-le-1,le+1),I_=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function wA(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=en(7),s=o=>(o+le)/(le*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let f=0;f<5;f++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new Ms(t);return r.wrapS=r.wrapT=zr,r.colorSpace=Fn,r}var gr=wA(),Oo=new Gi({color:14673132,metalness:.8,roughness:.38,side:Ze}),Nn=new Mi({vertexColors:!0,flatShading:!0}),h0=new Se({color:new At(16767392).multiplyScalar(2.4)});function u0(n,t){let e=new Be,i=y=>Object.assign(y,{userData:{own:!0}}),s=new Pn(760,32,40),r=[],o=new At,[a,l,c]=n.sky.map(y=>new At(y)),h=s.attributes.position;for(let y=0;y<h.count;y++){let g=h.getY(y);g<110?o.lerpColors(c,l,Rt(g/110,0,1)):o.lerpColors(l,a,Rt((g-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Zt(r,3)),e.add(new Kt(s,i(new Se({vertexColors:!0,side:Ln,fog:!1,depthWrite:!1,toneMapped:!0}))));let f=new Uo(190,115,600),p=new zi(i(new Pi({map:ls(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.night?.2:n.stars?.3:.75,blending:qn,depthWrite:!1})));p.position.copy(f),p.scale.set(...n.clear||n.night?[170,170,1]:[420,300,1]),e.add(p);let u=new Kt(new $r(30,32),i(new Se({color:new At(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));u.position.copy(f),u.lookAt(0,0,0),n.storm||e.add(u);for(let y=0;y<(n.clear?0:12);y++){let g=y/12*Math.PI*2+t()*.3,x=560,_=90+t()*150,S=new zi(i(new Pi({map:ls(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));S.position.set(Math.sin(g)*x,_,Math.cos(g)*x),S.scale.set(160+t()*180,18+t()*30,1),e.add(S)}if(n.stars){let y=[];for(let _=0;_<260;_++){let S=t()*Math.PI*2,v=.25+t()*1.2,E=740;y.push(Math.sin(S)*Math.cos(v)*E,Math.sin(v)*E,Math.cos(S)*Math.cos(v)*E)}let g=new be;g.setAttribute("position",new Zt(y,3));let x=new Wr(g,i(new ar({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let y=document.createElement("canvas");y.width=y.height=256;let g=y.getContext("2d"),x=en(5);g.beginPath(),g.arc(128,128,120,0,7),g.clip(),g.fillStyle="#2a6fd0",g.fillRect(0,0,256,256);for(let E=0;E<9;E++){g.fillStyle=E%3?"#4fa564":"#c2a765",g.beginPath();let M=x()*256,m=x()*256;for(let b=0;b<9;b++){let D=b/9*6.283,R=14+x()*32;g.lineTo(M+Math.cos(D)*R*1.3,m+Math.sin(D)*R)}g.fill()}g.strokeStyle="rgba(255,255,255,.75)",g.lineCap="round";for(let E=0;E<16;E++){g.lineWidth=3+x()*8;let M=x()*256,m=x()*256;g.beginPath(),g.moveTo(M,m),g.quadraticCurveTo(M+24,m-10,M+30+x()*44,m+4),g.stroke()}let _=g.createRadialGradient(168,96,30,128,128,128);_.addColorStop(0,"rgba(4,6,16,0)"),_.addColorStop(.62,"rgba(4,6,16,.18)"),_.addColorStop(1,"rgba(4,6,16,.94)"),g.fillStyle=_,g.fillRect(0,0,256,256);let S=new Ms(y);S.colorSpace=Fn;let v=new zi(Object.assign(new Pi({map:S,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[S]}}));v.position.set(-190,205,610),v.scale.setScalar(150),e.add(v)}if(n.peak){let{x:y,r:g,h:x,color:_,top:S,glow:v}=n.peak,E=.72,M=R=>new At(R).lerp(c,v?.14:.32),m=(R,U,k,F,z,J=1)=>{let it=new Kt(new li(U,R,F-k,18,1,!0),i(new Se({color:v&&J>1?new At(z).multiplyScalar(J):M(z),fog:!1})));it.position.set(y,(k+F)/2-45,590),e.add(it)},b=v?26:8,D=R=>g+(b-g)*(1-(1-R)**1.7);for(let R=0;R<6;R++)m(D(R/6),D((R+1)/6),x*R/6,x*(R+1)/6,!v&&(R+1)/6>E?S:_);if(v){m(b-1,b-5,x-1,x+3,S,2.4);let R=new zi(i(new Pi({map:ls(),color:S,fog:!1,transparent:!0,opacity:.55,blending:qn,depthWrite:!1})));R.position.set(y,x-30,560),R.scale.set(230,170,1),e.add(R)}}function d(y,g,x,_){let S=[],v=[],E=[],M=[],b=(F,z,J,it)=>{S.push(Math.sin(F)*J,z,Math.cos(F)*J),v.push(it.r,it.g,it.b)};for(let F=0;F<84;F++){let z=F/84*Math.PI*2,J=z+Math.PI*2/84*(.7+t()*.3),it=g*(.3+t()**2*.7)-25;b(z,-70,y,_),b(J,-70,y,_),b(J,it,y,x),b(z,-70,y,_),b(J,it,y,x),b(z,it,y,x);for(let et=0;et<9;et++){let Y=z+(J-z)*(.12+t()*.76),T=-20+t()*(it+14);if(T>it-5)continue;E.push(Math.sin(Y)*(y-3),T,Math.cos(Y)*(y-3));let P=new At(t()<.7?16765066:t()<.5?8378623:16748496);M.push(P.r,P.g,P.b)}}let D=new be;D.setAttribute("position",new Zt(S,3)),D.setAttribute("color",new Zt(v,3));let R=new Kt(D,i(new Se({vertexColors:!0,fog:!1,side:Ze})));R.frustumCulled=!1,e.add(R);let U=new be;U.setAttribute("position",new Zt(E,3)),U.setAttribute("color",new Zt(M,3));let k=new Wr(U,i(new ar({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));k.frustumCulled=!1,e.add(k)}return n.hills.forEach((y,g)=>{let x=660-g*55,_=96,S=[],v=[],E=new At(y).lerp(c,[.5,.28,.08][g]),M=n.patchName==="ice"?new At(16180978).lerp(c,[.35,.2,.05][g]):null,m=(n.tall||[150,100,55])[g],b=[];if(n.skyline)return d(x,m,E,E.clone().lerp(c,.3));for(let U=0;U<_;U++)b.push((U%2?.35+t()*.3:.65+t()*.35)*m*(.75+.25*Math.sin(U*.37+g*2)));for(let U=0;U<_;U++){let k=U/_*Math.PI*2,F=(U+1)/_*Math.PI*2,z=b[U],J=b[(U+1)%_],it=(N,H)=>[Math.sin(N)*x,H,Math.cos(N)*x],et=(N,H)=>N.forEach((nt,q)=>{S.push(...nt),v.push(H[q].r,H[q].g,H[q].b)}),Y=E.clone().lerp(c,.35);et([it(k,-70),it(F,-70),it(F,J-25)],[Y,Y,E]),et([it(k,-70),it(F,J-25),it(k,z-25)],[Y,E,E]);let T=b[(U+_-1)%_],P=F-k;if(M&&z>m*.62&&z>=T&&z>=J){let N=(H,nt)=>[Math.sin(H)*(x-2),nt,Math.cos(H)*(x-2)];et([N(k,z-25),N(k-P*.55,z+(T-z)*.55-25),N(k+P*.55,z+(J-z)*.55-25)],[M,M,M])}}let D=new be;D.setAttribute("position",new Zt(S,3)),D.setAttribute("color",new Zt(v,3));let R=new Kt(D,i(new Se({vertexColors:!0,fog:!1,side:Ze})));R.frustumCulled=!1,e.add(R)}),e}function EA(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([h0,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new W;for(let h of i){let f=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();f.deleteAttribute("uv"),f.applyMatrix4(h.matrixWorld);let p=h.material.color,u=f.attributes.position.count,d=new Float32Array(u*3);for(let g=0;g<u;g++)d.set([p.r,p.g,p.b],g*3);f.setAttribute("color",new on(d,3));let y=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(y)||a.set(y,[]),a.get(y).push(f),h.geometry.dispose(),h.removeFromParent()}for(let[h,f]of a){let p=new Kt(eo(f),Nn);p.castShadow=!0,h.add(p),f.forEach(u=>u.dispose())}let c=new Map;for(let h of r){let f=t(l.setFromMatrixPosition(h.matrixWorld).z),p=f.id+"|"+h.material.id;c.has(p)||c.set(p,{into:f,material:h.material,list:[]}),c.get(p).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:f,list:p}of c.values())h.add(new Kt(eo(p),f)),p.forEach(u=>u.dispose())}function f0(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==gr&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function P_(n,t){let e=[new Uo(0,0,-60),new Uo(0,0,0),new Uo(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Rt(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Rt(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}function L_(n){let{out:t,h:e}=ed(n),i=t.at(-1),s=[[0,0,-60],[0,0,0],[0,0,70],...t.map(r=>[r.x,r.y,r.z])];for(let r=1;r<=3;r++)s.push([i.x+Math.sin(e)*55*r,i.y,i.z+Math.cos(e)*55*r]);return s.map(r=>new Uo(...r))}var D_=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},N_=391;function U_(n){let{base:t,layout:e,mirror:i,pieces:s}=us(n);if(s)return L_(s);let r=en(hn(t));for(let o=0;o<N_;o++)r();return D_(P_(r,n0(e)),i)}function O_(n,t,e){f0(n,e);let i=new Be,s=new Be;i.add(s),n.add(i);let r=new Map,o=(O,B=i)=>{let G=(B===s?"x":"w")+Math.floor(O/c0);if(!r.has(G)){let tt=new Be;tt.userData.z=(Math.floor(O/c0)+.5)*c0,B.add(tt),r.set(G,tt)}return r.get(G)},{name:a,place:l,layout:c,old:h,mirror:f,base:p,pieces:u}=us(t),d=No(us(t)),y=n0(c),g=en(hn(p)),x=en(hn(p+"scenery")),_=en(hn(p+"features"));for(let O=0;O<N_;O++)g();let S=u0(d,x);n.add(S),n.fog=new vo(d.fog,d.haze||.0023);let v=u?L_(u):D_(P_(g,y),f),E=new Ba(v,!1,"centripetal"),M=Math.floor(E.getLength()/un),m=[];for(let O=0;O<=M;O++){let B=O/M,G=E.getPointAt(B),tt=E.getTangentAt(B).setY(0).normalize();m.push({pos:G,t:tt,r:new Uo(tt.z,0,-tt.x),patch:!1,lift:0,curve:0,bank:0})}for(let O=3;O<M-3;O++)m[O].curve=Pe(Math.atan2(m[O-3].t.x,m[O-3].t.z),Math.atan2(m[O+3].t.x,m[O+3].t.z))/(6*un);let b=24,D=M-40,R=D-b,U=O=>Math.floor(b+R*O);for(let O=0;O<6&&!y.plain&&!u;O++){let B=U(.08+O*.15+g()*.05);for(let G=B;G<B+30;G++)m[G]&&(m[G].patch=!0)}for(let O=0;O<y.ramps;O++){let B=U(.14+O*.9/y.ramps+g()*.03);for(let G=0;G<8;G++)m[B+G].lift=2.6*(G+1)/8}let k=[],F=O=>{let B=0,G=1/0;return m.forEach((tt,K)=>{let Mt=(tt.pos.x-O.x)**2+(tt.pos.z-O.z)**2;Mt<G&&(G=Mt,B=K)}),B};[...u||""].forEach((O,B)=>{let G=cs[O].has,tt=G&&F(v[2+B*3]),K=G&&F(v[5+B*3]),Mt=Math.round((tt+K)/2);if(G==="ramp")for(let bt=0;bt<8;bt++)m[Mt+bt].lift=2.6*(bt+1)/8;if(G==="patch")for(let bt=tt+12;bt<K-12;bt++)m[bt].patch=!0;if(G==="tunnel"){k.push({a:tt+14,b:K-12});for(let bt=tt+14;bt<=K-12;bt++)m[bt].tunnel=!0}}),m.forEach(O=>O.y=O.pos.y+O.lift);let z=O=>m.slice(O-12,O+12).every(B=>!B.lift&&!B.tunnel),J=[1,2,3,4].map(O=>{let B=U(O/5)+10;for(let G=0;u&&G<90;G++){if(z(B+G))return B+G;if(z(B-G))return B-G}return B});for(let O=0;O<60&&!h&&k.length<y.tunnels;O++){let B=U(.07+_()*.8),G=B+34+Math.floor(_()*26);if(!(G>D-40||J.some(tt=>tt>B-10&&tt<G+10)||k.some(tt=>B<tt.b+70&&G>tt.a-70))&&!m.slice(B-14,G+20).some(tt=>tt.lift||Math.abs(tt.curve)>.02)){k.push({a:B,b:G});for(let tt=B;tt<=G;tt++)m[tt].tunnel=!0}}let it=(O,B=0)=>k.some(G=>O>G.a-B&&O<G.b+B),et=[];if(d.river)for(let O=0;O<4;O++){let B=U(.03+O*.24+_()*.05);et.push({from:B,to:Math.min(M-4,B+70+Math.floor(_()*70)),side:_()<.5?1:-1})}let Y=(O,B,G)=>G>12&&G<24&&et.some(tt=>tt.side===B&&O>tt.from-3&&O<tt.to+3),T=(O,B)=>O.map((G,tt)=>{let K=0,Mt=0;for(let bt=Math.max(0,tt-B);bt<=Math.min(M,tt+B);bt++)K+=O[bt],Mt++;return K/Mt}),P=T(m.map(O=>O.curve),8).map((O,B)=>m.slice(Math.max(0,B-6),B+12).some(G=>G.lift)||B<b+10?0:Rt(-O*6.5,-.12,.12));T(P,5).forEach((O,B)=>m[B].bank=O);let N=(O,B,G,tt,K,Mt,bt,Ct=!0,kt=0,xe=M)=>{let nn=[],Gn=[],Ti=[],Fi=new At,di=bt===gr;for(let pe=kt;pe<xe;pe++){let pn=m[pe],mn=m[pe+1],bn=(ai,Us,la)=>[ai.pos.x+ai.r.x*Us,(Mt&&!(mn.lift<pn.lift)?ai.y:ai.pos.y)+Kn(ai,Us)+la,ai.pos.z+ai.r.z*Us],An=[bn(pn,O,G),bn(pn,B,tt),bn(mn,B,tt),bn(pn,O,G),bn(mn,B,tt),bn(mn,O,G)];Fi.set(K(pe));for(let ai of An)nn.push(...ai),Gn.push(Fi.r,Fi.g,Fi.b);let Vn=pe*un/(le*2),ki=(pe+1)*un/(le*2);Ti.push(0,Vn,1,Vn,1,ki,0,Vn,1,ki,0,ki)}let pi=new be;pi.setAttribute("position",new Zt(nn,3)),pi.setAttribute("color",new Zt(Gn,3)),pi.setAttribute("uv",new Zt(Ti,2)),pi.computeVertexNormals();let oe=new Kt(pi,bt?.isMaterial?bt:Object.assign(new Mi({vertexColors:!0,side:Ze,map:di?gr:null}),{userData:{own:!di}}));di&&(oe.material.userData.own=!0),oe.receiveShadow=Ct,oe.frustumCulled=!1,i.add(oe)},H=d.storm==="rain"?Object.assign(new Gi({vertexColors:!0,side:Ze,map:gr,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,nt=O=>H?new At(O).multiplyScalar(.62):O;N(le,-le,0,0,O=>nt(m[O].lift?4033535:m[O].patch?d.patch:d.road),!0,H||gr),N(.16,-.16,.03,.03,O=>O%6<3&&!m[O].patch&&!m[O].lift?16774872:m[O].patch?d.patch:d.road,!0);for(let O of[-1,1]){let B=(tt,K,Mt,bt,Ct,kt=!0)=>O>0?N(K,tt,bt,Mt,Ct,kt):N(-tt,-K,Mt,bt,Ct,kt);B(le-.5,le-.2,.035,.035,tt=>m[tt].patch?d.patch:15922423);let G=tt=>tt%2?16250094:14689836;B(le-.05,le+.2,.02,.18,G),B(le+.2,le+.62,.18,.18,G),B(le+.62,le+.82,.18,0,G),B(le+.82,le+1.3,-.02,-.02,()=>3948359),B(le+1.3,26,-.05,-3,()=>d.ground,!1),B(26,80,-3,-28,()=>d.ground,!1),B(80,130,-28,-52,()=>d.ground,!1);for(let[tt,K]of[[.42,.62],[.74,.94]])N(O*(le+.98),O*(le+.98),tt,K,()=>16777215,!0,Oo,!1)}let q=d.sea&&Object.assign(new Eo({color:d.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),st=new Kt(new $n(6e3,6e3),q||td(d.ground));st.rotation.x=-Math.PI/2,st.position.set(0,d.sea?d.sea.y:-58,1200),st.userData.keep=!0,i.add(st);let dt=O=>Object.assign(new Se({color:new At(d.river.color).multiplyScalar(d.river.glow*O),side:Ze}),{userData:{own:!0}});for(let{from:O,to:B,side:G}of et){let tt=K=>-.05-(K-le-1.3)/16.7*2.95;N(G*14.5,G*21.5,tt(14.5)+.06,tt(21.5)+.06,()=>16777215,!1,dt(.55),!1,O,B),N(G*16,G*20,tt(16)+.1,tt(20)+.1,()=>16777215,!1,dt(1),!1,O,B)}for(let{a:O,b:B}of k){for(let oe of[-1,1])N(oe*(le+.8),oe*10.6,.01,.01,()=>4870504,!1,null,!0,O,B);let G=12,tt=[],K=[],Mt=new At,bt=(oe,pe,pn,mn,bn,An=0)=>{let Vn=m[oe],ki=pe/G*Math.PI,ai=Math.cos(ki)*(pn+An),Us=Vn.pos.y+bn+Math.sin(ki)*(mn+An);return[Vn.pos.x+Vn.r.x*ai,Us,Vn.pos.z+Vn.r.z*ai]},Ct=(oe,pe,pn,mn,bn)=>{tt.push(...oe,...pe,...pn,...oe,...pn,...mn),Mt.set(bn);for(let An=0;An<6;An++)K.push(Mt.r,Mt.g,Mt.b)},kt=Array.from({length:B-O+3},()=>Array.from({length:G+1},()=>_()*2.6)),xe=new At(d.ground).multiplyScalar(d.dim?1.25:.82),nn=xe.clone().multiplyScalar(.86);for(let oe=O;oe<B;oe+=2)for(let pe=0;pe<G;pe++){let pn=Math.min(B,oe+2),mn=oe-O,bn=pn-O;Ct(bt(oe,pe,10.4,9.5,-1.2),bt(oe,pe+1,10.4,9.5,-1.2),bt(pn,pe+1,10.4,9.5,-1.2),bt(pn,pe,10.4,9.5,-1.2),mn/2%6<1?9147832:5857919),Ct(bt(oe,pe,16,14.5,-4,kt[mn][pe]),bt(oe,pe+1,16,14.5,-4,kt[mn][pe+1]),bt(pn,pe+1,16,14.5,-4,kt[bn][pe+1]),bt(pn,pe,16,14.5,-4,kt[bn][pe]),(mn/2+pe)%2?xe:nn)}for(let oe of[O,B])for(let pe=0;pe<G;pe++)Ct(bt(oe,pe,10.4,9.5,-1.2),bt(oe,pe+1,10.4,9.5,-1.2),bt(oe,pe+1,16,14.5,-4,kt[oe-O][pe+1]),bt(oe,pe,16,14.5,-4,kt[oe-O][pe]),4870248);let Gn=new be;Gn.setAttribute("position",new Zt(tt,3)),Gn.setAttribute("color",new Zt(K,3)),Gn.computeVertexNormals();let Ti=new Kt(Gn,Object.assign(new Mi({vertexColors:!0,side:Ze}),{userData:{own:!0}}));Ti.castShadow=!0,i.add(Ti);let Fi=[],di=(oe,pe,pn,mn,bn)=>{let An=(la,Ap)=>bt(la,Ap,bn,bn-.9,-1.2),Vn=An(oe,pe),ki=An(oe,mn),ai=An(pn,mn),Us=An(pn,pe);Fi.push(...Vn,...ki,...ai,...Vn,...ai,...Us)};for(let oe=O;oe<B;oe+=2)for(let[pe,pn]of[[2.6,2.7],[G-2.7,G-2.6]])di(oe,pe,Math.min(B,oe+2),pn,10.25);for(let oe of[O,B]){let pe=m[oe],pn=oe===O?-.08:.08;for(let mn=0;mn<G;mn++){let bn=Vn=>(Vn[0]+=pe.t.x*pn,Vn[2]+=pe.t.z*pn,Vn),An=[bt(oe,mn,10.4,9.5,-1.2),bt(oe,mn+1,10.4,9.5,-1.2),bt(oe,mn+1,10.8,9.9,-1.2),bt(oe,mn,10.8,9.9,-1.2)].map(bn);Fi.push(...An[0],...An[1],...An[2],...An[0],...An[2],...An[3])}}let pi=new be;pi.setAttribute("position",new Zt(Fi,3)),i.add(new Kt(pi,Object.assign(new Se({color:new At(l==="city"?3135743:16763274).multiplyScalar(1.7),side:Ze}),{userData:{own:!0}})))}let ot=new tn,ut=(O,B,G,{parent:tt=i,shadow:K=!1}={})=>{let Mt=new Map;for(let bt of G){let Ct=o(bt.v.z,tt);Mt.has(Ct)||Mt.set(Ct,[]),Mt.get(Ct).push(bt)}for(let[bt,Ct]of Mt){let kt=new vi(O,B,Ct.length);Ct.forEach((xe,nn)=>{ot.position.copy(xe.v),ot.rotation.set(0,xe.rot||0,0),ot.scale.setScalar(xe.sc||1),ot.updateMatrix(),kt.setMatrixAt(nn,ot.matrix)}),kt.castShadow=K,kt.computeBoundingSphere(),bt.add(kt)}},Et=(O,B,G)=>O.pos.y+Kn(O,G*Math.min(B,le+1))-(B<26?.05+(B-le-1.3)/16.7*2.95:B<80?3+(B-26)/54*25:28+(B-80)/50*24),Bt=(O,B=le+5)=>m.every((G,tt)=>tt%4||(G.pos.x-O.x)**2+(G.pos.z-O.z)**2>(G.tunnel?Math.max(B,21):B)**2),Ot=O=>!d.sea||O.y>d.sea.y+1.5,Xt=[];for(let O=0;O<M;O+=3)for(let B of[-1,1]){if(g()<.25)continue;let G=13+g()*40,tt=m[O],K=tt.pos.clone().addScaledVector(tt.r,B*G);if(!Bt(K))continue;K.y=Et(tt,G,B);let Mt={v:K,sc:.7+g()*.8,rot:g()*7};Ot(K)&&!Y(O,B,G)&&Xt.push(Mt)}let[ge,gt,Dt,Lt,qt]=sd[l](),Ft=Xt.filter((O,B)=>B%5);ut(ge,Nn,Ft.filter((O,B)=>B%3),{shadow:!0}),ut(gt,Nn,Ft.filter((O,B)=>!(B%3)),{shadow:!0}),ut(Dt,Nn,Xt.filter((O,B)=>!(B%5))),Lt&&ut(Lt,Es,Ft.filter((O,B)=>!(B%3))),qt&&ut(qt,Es,Xt.filter((O,B)=>!(B%5)));let ie=[];for(let O=0;O<M;O+=2)for(let B of[-1,1]){let G=34+x()*60,tt=m[O],K=tt.pos.clone().addScaledVector(tt.r,B*G).addScaledVector(tt.t,x()*4);if(!Bt(K))continue;K.y=Et(tt,G,B);let Mt={v:K,sc:.9+x()*1.1,rot:x()*7};Ot(K)&&!d.towers&&ie.push(Mt)}if(ut(ge,Nn,ie.filter((O,B)=>B%3),{parent:s}),ut(gt,Nn,ie.filter((O,B)=>!(B%3)),{parent:s}),Lt&&ut(Lt,Es,ie.filter((O,B)=>!(B%3)),{parent:s}),d.towers){let O=[[],[],[]],B=tt=>Math.min(...m.map((K,Mt)=>Mt%3?1/0:Math.hypot(K.pos.x-tt.x,K.pos.z-tt.z))),G=[];for(let tt=4;tt<M;tt+=9)for(let K of[-1,1])for(let Mt of[25,48,72]){let bt=m[tt],Ct=Mt+_()*9,kt=bt.pos.clone().addScaledVector(bt.r,K*Ct);if(_()<.12||B(kt)<21||G.some(nn=>(nn.x-kt.x)**2+(nn.z-kt.z)**2<400))continue;kt.y=Et(bt,Ct,K),G.push(kt);let xe=Mt===25?_()<.75?0:1:Math.floor(_()*3);O[xe].push({v:kt,rot:Math.atan2(bt.t.x,bt.t.z),tone:Math.floor(_()*3),far:Mt>60})}od().forEach(({geo:tt,material:K,frames:Mt},bt)=>{ut(tt,K,O[bt].filter(Ct=>!Ct.far)),ut(tt,K,O[bt].filter(Ct=>Ct.far),{parent:s}),Mt.forEach((Ct,kt)=>ut(Ct,Es,O[bt].filter(xe=>xe.tone===kt)))})}let Vt=rd[l](),ne=[];for(let O=0;O<24&&ne.length<3;O++){let B=U(.06+O%3*.3+_()*.24),G=_()<.5?1:-1,tt=m[B],K=Vt.off+_()*6,Mt=tt.pos.clone().addScaledVector(tt.r,G*K);Mt.y=Et(tt,K,G)-.6,!(!Bt(Mt,Vt.off-12)||!Ot(Mt)||ne.some(bt=>bt.v.distanceTo(Mt)<250))&&ne.push({v:Mt,rot:Math.atan2(-tt.r.x*G,-tt.r.z*G),sc:Vt.grow||1})}if(ut(Vt.solid,Nn,ne,{shadow:!0}),Vt.glow&&ut(Vt.glow,Es,ne),d.sea){let O=[];for(let B=10;B<M;B+=26)for(let G of[-1,1]){let tt=m[B],K=tt.pos.clone().addScaledVector(tt.r,G*(105+_()*90));K.y=d.sea.y;let Mt={v:K,rot:_()*7,sc:1.2+_()*1.4};Bt(K,95)&&O.push(Mt)}ut(T_(),Nn,O)}let Te=[];for(let O=0;O<M;O+=2)for(let B of[-1,1]){let G=le+2.4+x()*5,tt=m[O],K=tt.pos.clone().addScaledVector(tt.r,B*G).addScaledVector(tt.t,x()*4);K.y=Et(tt,G,B);let Mt={v:K,sc:.22+x()*.3,rot:x()*7};!it(O,3)&&!Y(O,B,G)&&Te.push(Mt)}ut(ee([[Je(.9,1.6,5),d.tuft[0],0,.7],[Je(.7,1.1,5),d.tuft[1],.7,.5]]),Nn,Te,{parent:s});let Ee=[],j=[],Ge=[],Me=[];for(let O=8;O<M-4;O+=15){if(it(O,2))continue;let B=m[O],G=O/15%2<1?1:-1,tt=Math.atan2(B.t.x,B.t.z)+(G>0?0:Math.PI),K=B.pos.clone().addScaledVector(B.r,G*(le+2.1));K.y=B.y-B.lift+Kn(B,G*(le+1))-.1,Ee.push([O,G,3]),Me.push([O,G]),j.push({v:K,rot:tt}),Ge.push({v:K.clone().addScaledVector(B.r,-G*1.7).add(new Uo(0,6.35,0)),rot:tt})}if(ut(ee([[Jt(.1,.16,6.5,6),4870236,0,3.25],[Ut(1.9,.1,.1),4870236,-.9,6.5],[Ut(.66,.12,.36),2895928,-1.7,6.46]]),Nn,j),ut(Ut(.5,.07,.26),h0,Ge),d.night){let O=[],B=[],G=le-.6,tt=6;for(let[bt,Ct]of Me)for(let kt=-tt;kt<tt;kt++){let xe=m[bt+kt],nn=m[bt+kt+1];if(!xe||!nn||xe.tunnel||nn.tunnel)continue;let Gn=(di,pi,oe)=>{O.push(di.pos.x+di.r.x*pi,(nn.lift<xe.lift?di.pos.y:di.y)+Kn(di,pi)+.05,di.pos.z+di.r.z*pi),B.push(.5+(pi-Ct*4)/22,oe)},Ti=.5+kt/(tt*2),Fi=.5+(kt+1)/(tt*2);Gn(xe,G,Ti),Gn(xe,-G,Ti),Gn(nn,-G,Fi),Gn(xe,G,Ti),Gn(nn,-G,Fi),Gn(nn,G,Fi)}let K=new be;K.setAttribute("position",new Zt(O,3)),K.setAttribute("uv",new Zt(B,2));let Mt=new Kt(K,Qa(16762490,.4));Mt.material.side=Ze,Mt.frustumCulled=!1,Mt.userData.moving=!0,i.add(Mt)}let Xe=[];for(let O=0;O<=M;O+=2)for(let B of[-1,1]){let G=m[O],tt=G.pos.clone().addScaledVector(G.r,B*(le+1.04));tt.y=(O&&m[O-1].lift>G.lift?G.pos.y:G.y)+Kn(G,B*(le+1))+.42,Xe.push({v:tt,rot:Math.atan2(G.t.x,G.t.z)})}ut(Ut(.12,1.06,.16),td(5660009),Xe);let V=__(),xt=(O,B,G,tt=7.6)=>{let K=m[O],Mt=new Be,bt=le+1.7;Ee.push([O,1,3],[O,-1,3]);for(let kt of[-bt,bt])Si(.55,tt+3,.55,5857648,kt,(tt-3)/2,0,Mt),Si(1.2,.5,1.2,2764600,kt,.1,0,Mt);for(let kt of[tt-.2,tt+2.1])Si(bt*2+.55,.22,.3,5857648,0,kt,.12,Mt);for(let kt=-bt+1.2;kt<bt-1;kt+=2.4){let xe=Si(.12,2.6,.12,7634317,kt,tt+.95,.2,Mt);xe.rotation.z=Math.round(kt/2.4)%2?.75:-.75}let Ct=V.sign(B,le*2-1,2.1,"#11141d","#ffffff");Ct.position.set(0,tt+.95,-.14),Ct.rotation.y=Math.PI,Mt.add(Ct),Si(le*2-.7,.22,.12,G,0,tt+2,-.14,Mt),Si(le*2-.7,.22,.12,G,0,tt-.1,-.14,Mt);for(let kt of[-6,-2,2,6]){let xe=new Kt(new In(.5,.14,.2),h0);xe.position.set(kt,tt-.38,-.1),Mt.add(xe)}Mt.position.set(K.pos.x,K.y,K.pos.z),Mt.lookAt(Mt.position.clone().add(K.t)),i.add(Mt)};for(let O=150,B=0;O<M-60;O+=190,B++){if(m[O].lift||it(O,8)||J.some(K=>Math.abs(K-O)<30))continue;let[G,tt]=I_[B%I_.length];xt(O,G,tt)}let lt=[],vt=[b+6,b+20,D-20,D-6];for(let O of vt)for(let B of[-1,1]){let G=m[O],tt=new Be;Ee.push([O,B,8]);for(let Mt=0;Mt<5;Mt++)Si(1.7,1+Mt*.8,14,Mt%2?10134453:8555680,B*Mt*1.7,(1+Mt*.8)/2,0,tt);for(let Mt of[-7,0,7])Si(.22,9,.22,5857648,B*8.2,4.5,Mt,tt);let K=Si(7.6,.24,15,O<b+14?4033535:15025467,B*5,9,0,tt);K.rotation.z=B*.12,tt.position.copy(G.pos).addScaledVector(G.r,B*(le+3.6)),tt.position.y-=1,tt.rotation.y=Math.atan2(G.t.x,G.t.z),i.add(tt);for(let Mt=0;Mt<3;Mt++)for(let bt=-6;bt<=6;bt+=1.5){let Ct=G.pos.clone().addScaledVector(G.r,B*(le+3.6+Mt*2)).addScaledVector(G.t,bt+g()*.5);Ct.y=G.pos.y+1+Mt,lt.push({v:Ct,sc:1,rot:g()*7,row:Mt})}}let L=[15025467,4033535,15906852,15922423].map(O=>ee([[Ut(.36,.48,.24),O,0,.24],[new as(.15,0),13209446,0,.64]])),A=[];for(let O of vt)for(let B of[-1,1])for(let G=0;G<5;G++)for(let tt=-6.6;tt<=6.6;tt+=.8){if(x()<.25)continue;let K=m[O],Mt=K.pos.clone().addScaledVector(K.r,B*(le+3.6+G*1.7)).addScaledVector(K.t,tt);Mt.y=K.pos.y+G*.8,A.push({v:Mt,rot:Math.atan2(K.t.x,K.t.z),shirt:Math.floor(x()*4)})}L.forEach((O,B)=>ut(O,Nn,A.filter(G=>G.shirt===B),{parent:B<2?i:s}));let Z=[],rt=[];for(let O=30;O<M-30;O+=4){let B=m[O];if(Math.abs(B.curve)<.014||it(O,4))continue;let G=B.curve>0?-1:1,tt=B.pos.clone().addScaledVector(B.r,G*(le+2.4));tt.y=B.y+Kn(B,G*(le+1))-.2,Z.push({v:tt}),Ee.push([O,G,3]),O%12<4&&rt.push({i:O,outside:G})}let at=()=>{let O=new Xn(.55,.24,5,9);return O.rotateX(Math.PI/2),O};ut(ee([[at(),1513759,0,.25],[at(),15264752,0,.72],[at(),1513759,0,1.19]]),Nn,Z,{shadow:!0});for(let{i:O,outside:B}of rt){let G=m[O],tt=V.sign(G.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");tt.position.copy(G.pos).addScaledVector(G.r,B*(le+3.3)),tt.position.y+=2.2+Kn(G,B*(le+1)),tt.rotation.y=Math.atan2(G.t.x,G.t.z)+Math.PI,i.add(tt)}let St=[Di.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let O=55,B=0;O<D-10;O+=85,B++){if(it(O,6))continue;let G=m[O],tt=B%2?1:-1,K=new Be;Si(.3,4,.3,2764600,-4,2,0,K),Si(.3,4,.3,2764600,4,2,0,K);let Mt=V.sign(St[B%St.length],10,2.8);Mt.position.set(0,5.2,-.02),Mt.rotation.y=Math.PI,K.add(Mt),Si(10.2,3,.1,2764600,0,5.2,.07,K),K.position.copy(G.pos).addScaledVector(G.r,tt*(le+7)),K.position.y-=1.2,K.lookAt(K.position.clone().add(G.t)),i.add(K),Ee.push([O,tt,5])}xt(b,Di.gameName.toUpperCase(),"#3d8bff"),J.forEach((O,B)=>xt(O,"CHECKPOINT "+(B+1),"#ff7a1a")),xt(D,"FINISH","#3d8bff");let Tt=(O,B,G,tt)=>{let K=m[B];O.position.copy(K.pos).addScaledVector(K.r,G),O.position.y=Math.max(K.y,m[B+2].y)+Kn(K,G)+tt,O.rotation.order="YXZ",O.rotation.set(0,Math.atan2(K.t.x,K.t.z),Math.atan(K.bank)),i.add(O)},ht=new Hi([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(O=>new wt(...O))),yt=[],Pt=Object.assign(new Se({color:new At(3528447).multiplyScalar(2.4),side:Ze}),{userData:{own:!0}});for(let O=0;O<9;O++){let B=U(.05+O*.105+g()*.03),G=m[B];if(G.lift||m[B+6].lift)continue;let tt=Rt(G.curve*260,-4,4),K=new Be;for(let Mt=0;Mt<3;Mt++){let bt=new Kt(new wo(ht),Pt);bt.rotation.x=Math.PI/2,bt.position.z=Mt*2-2,K.add(bt)}Tt(K,B,tt,.12),yt.push({i:B,x:K.position.x,z:K.position.z})}let Wt=[.65,1.3].flatMap(O=>[0,1,2,3,4,5].map(B=>[Ut(.4,.42,.2),B%2?16250094:14689836,-1+B*.4,O,0])),X=[-1,1].flatMap(O=>[[Ut(.14,1.55,.14),2764600,O,.78,.14],[Ut(.3,.1,.8),2764600,O,.05,.14],[Ut(.22,.22,.22),16757279,O,1.66,.14]]),_t=[],It=ee([...Wt,...X]);for(let O=0;O<10&&!y.plain;O++){let B=U(.1+O*.088+g()*.02),G=m[B];if(m.slice(B-25,B+8).some(Mt=>Mt.lift||Mt.tunnel)||J.some(Mt=>Math.abs(Mt-B)<8))continue;let tt=(G.curve>0?-1:G.curve<0||g()<.5?1:-1)*(2.5+g()*3),K=new Kt(It,Nn);K.castShadow=!0,K.position.copy(G.pos).addScaledVector(G.r,tt),K.position.y=G.y+Kn(G,tt),K.rotation.y=Math.atan2(G.t.x,G.t.z),K.userData.moving=!0,i.add(K),_t.push({i:B,x:K.position.x,z:K.position.z,y:K.position.y,off:tt,mesh:K})}return V.paint(),EA(i,o,[Pt,V.surface]),{id:t,name:a,layout:c,S:m,n:M,start:b,finish:D,cps:J,pads:yt,hazards:_t,tunnels:k,biome:d,biomeName:l,mirror:f,wet:H,night:!!d.night,lights:d.night?l0(i):null,beside:Ee,world:i,sky:S,extra:s,slices:[...r.values()]}}var ld=[0,45,85,125,165,205],F_=Math.PI*.75,TA=Math.PI*2.25;function cd(n){let t=1;for(;t<ld.length&&n>=ld[t];)t++;let e=ld[t-1],i=ld[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function k_(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=cd(o);r+=(h-r)*Math.min(1,l*12);let f=i/2,p=s/2,u=Math.min(i,s)/2-9,d=g=>F_+(TA-F_)*g;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(f,p,u+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let g=0;g<30;g++){let x=g/30,_=x<r;t.beginPath(),t.arc(f,p,u,d(x),d(x+.025)),t.lineWidth=9,t.strokeStyle=_?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=_?a?14:6:0,t.stroke()}t.shadowBlur=0;let y=d(r);return t.beginPath(),t.moveTo(f+Math.cos(y)*u*.68,p+Math.sin(y)*u*.68),t.lineTo(f+Math.cos(y)*(u+5),p+Math.sin(y)*(u+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var d0=.621371,AA=3.28084,RA=()=>/-(US|GB|LR)$/i.test(navigator.language||""),xr=pt.get("miles")??RA(),B_=()=>xr;function z_(n){xr=n,pt.set("miles",n)}var p0=()=>xr?"mph":"km/h",m0=n=>n*(xr?d0:1),yr=n=>`${Math.round(m0(n))} ${p0()}`,ji=(n,t=1)=>`${(n*(xr?d0:1)).toFixed(t)} ${xr?"miles":"km"}`,Fo=n=>xr?`${+(n*d0).toFixed(n<50?1:0)} miles`:`${n} km`,Ts=(n,t=1)=>`${Math.round(n*(xr?AA:1)/t)*t} ${xr?"ft":"m"}`;var g0=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,Xc=["","Bronze","Silver","Gold"],CA=["","\u{1F949}","\u{1F948}","\u{1F947}"],hd=3528447,IA=11889663,PA=16761375,x0={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:g0},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:yr},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>Ts(n)}},qc=(n,t)=>t==null||!t?0:n.medals.filter(e=>x0[n.kind].low?t<=e:t>=e).length;function H_(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(N,H)=>[Math.sin(N)*H,Math.cos(N)*H],h=(N,H,nt,q)=>Array.from({length:q},(st,dt)=>c(H+(nt-H)*(dt+1)/q,N)),f=(N,H,nt,q)=>Array.from({length:q},(st,dt)=>c(s[N],H+(nt-H)*(dt+1)/q));function p(N,H,nt){let q=[],st=N;for(let dt=0;dt<nt;dt++){st+=.2;let ot=c(st,H);for(let ut=0;ut<40;ut++){let[Et,Bt]=c(st+t.random()*.06,H+(dt%2?1:-1)*(12+t.random()*34));if(r(Et,Bt,9)){ot=[Et,Bt];break}}q.push(ot)}return q}let u=t.trials({arc:h,spoke:f,wild:p,ring:e,S:s,TURN:l}).map((N,H)=>({id:`trial${H}`,kind:"trial",...N}));for(let N of u){let[H,nt]=N.route[0],[q,st]=N.from,dt=Math.atan2(H-q,nt-st),ot=[q,st];t:for(let ut=0;ut<60;ut+=4)for(let Et of N.open?[0,6,-6]:[i+4.5,-i-4.5]){let Bt=q-Math.sin(dt)*ut+Math.cos(dt)*Et,Ot=st-Math.cos(dt)*ut-Math.sin(dt)*Et;if(r(Bt,Ot,5)){ot=[Bt,Ot];break t}}[N.px,N.pz]=ot,N.h=Math.atan2(H-N.px,nt-N.pz),N.x=N.px-Math.sin(N.h)*14,N.z=N.pz-Math.cos(N.h)*14}t.zones.forEach(([N,H,nt=e],q)=>{let[st,dt]=c(N-34/nt,nt);u.push({id:`drift${q}`,kind:"drift",name:t.zoneNames[q],medals:t.driftMedals,from:N,to:H,r:nt,x:st,z:dt,h:N-34/nt+Math.PI/2});for(let ot of[-i+.5,i-.5])o(Array.from({length:21},(ut,Et)=>c(N+(H-N)*Et/20,nt+ot)),.4,.07,IA);for(let ot of[N,H])g("DRIFT ZONE",...c(ot,nt),ot+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((N,H)=>{let[nt,q]=c(N.a,40);u.push({id:`trap${H}`,kind:"trap",name:t.trapNames[H],medals:[190,225,245],x:nt,z:q,h:N.a})});{let N=t.ramp;u.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:N.x-Math.sin(N.dir)*70,z:N.z-Math.cos(N.dir)*70,h:N.dir})}let d=N=>Object.assign(N,{userData:{own:!0}}),y=(N,H=1)=>d(new Se({color:new At(N).multiplyScalar(1.6),transparent:H<1,opacity:H,depthWrite:H>=1,side:Ze}));function g(N,H,nt,q,st,dt,ot,ut){let Et=new Be,Bt=t.steel,Ot=st/2-.3;for(let ge of[-Ot,Ot]){let gt=new Kt(new In(ut?.5:.16,dt,ut?.5:.16),Bt);gt.position.set(ge,dt/2,0),Et.add(gt)}let Xt=to(N,st,ut?2:1.1,"#11141d",ot);Xt.position.y=dt,Et.add(Ka(Xt)),Et.position.set(H,0,nt),Et.rotation.y=q+Math.PI,n.add(Et)}let x=new gc(3.1,4,36),_=new li(.5,.5,26,8,1,!0),S=y(hd),v=y(hd,.2);for(let N of u)if(N.kind==="trial"){let H=new Kt(x,S),nt=new Kt(_,v);H.rotation.x=-Math.PI/2,H.position.set(N.px,.08,N.pz),nt.position.set(N.px,13,N.pz),n.add(H,nt),g("TIME TRIAL",N.px+Math.sin(N.h)*5,N.pz+Math.cos(N.h)*5,N.h,4.4,3.4,"#35d6ff")}let E=new Xn(i-.6,.26,8,40),M=new li(.6,.6,60,8,1,!0),m=[1,.3].map((N,H)=>{let nt=new Be,q=y(hd,N);return nt.add(new Kt(E,q)),H||nt.add(new Kt(M,v)),nt.children[0].position.y=1.6,nt.visible=!1,nt.userData.skin=q,n.add(nt),nt});function b(){m.forEach((N,H)=>{let nt=U&&U.route[k+H];if(N.visible=!!nt,!nt)return;let q=U.route[k+H-1]||[U.px,U.pz];N.position.set(nt[0],0,nt[1]),N.rotation.y=Math.atan2(nt[0]-q[0],nt[1]-q[1]),N.userData.skin.color.set(k+H===U.route.length-1?PA:hd).multiplyScalar(1.6)})}let D=()=>{let N=pt.get("events"+a);return N&&typeof N=="object"?N:{}},R=N=>N.kind==="trap"?pt.get(`trap${a}${N.id.slice(4)}`):N.kind==="jump"?pt.get("jump"+a):D()[N.id],U=null,k=0,F=0,z=null,J=0,it=null,et={};function Y(){let N=pt.get("eventWins")||{},H=Object.fromEntries(u.map(nt=>[t.id+"/"+nt.id,qc(nt,et[nt.id])]).filter(([nt,q])=>q>(N[nt]||0)));Object.keys(H).length&&pt.set("eventWins",{...N,...H})}et=Object.fromEntries(u.map(N=>[N.id,R(N)])),Y();function T(N,H){let nt=et[N.id],q=x0[N.kind],st=!nt||(q.low?H<nt:H>nt),dt=qc(N,H),ot=qc(N,nt);st&&((N.kind==="trial"||N.kind==="drift")&&pt.set("events"+a,{...D(),[N.id]:+H.toFixed(2)}),et[N.id]=H,Y());let ut=dt<3?`${Xc[dt+1]} is ${q.show(N.medals[dt])}`:"";return{text:`${CA[dt]} ${q.show(H)}${st&&nt?"  NEW BEST":""}`.trim(),more:`${N.name}. ${dt?`${Xc[dt]} medal. `:""}${ut}`,secs:2.4,tone:dt?1040:520,medal:dt,fresh:dt>ot}}let P=()=>{U=null,z=null,b()};return{events:u,stop:P,get target(){return U?{x:U.route[k][0],z:U.route[k][1],name:k===U.route.length-1?"Finish":`Gate ${k+1}`}:null},get line(){if(U){let N=[...U.medals].reverse().find(H=>F<=H);return`\u23F1\uFE0F ${g0(F)}   Gate ${k+1} of ${U.route.length}${N?`   ${Xc[U.medals.indexOf(N)+1]} ${g0(N)}`:""}`}if(z){let N=z.medals.find(H=>J<H);return`\u{1F300} ${Math.round(J)} points${N?`   ${Xc[z.medals.indexOf(N)+1]} ${N}`:"   Gold!"}`}return""},table:()=>u.map(N=>{let H=et[N.id],nt=qc(N,H),q=x0[N.kind];return{...N,icon:q.icon,word:q.word,medal:nt,best:H?q.show(H):"",want:nt<3?`${Xc[nt+1]}: ${q.show(N.medals[nt])}`:"Gold won"}}),won:()=>u.filter(N=>qc(N,et[N.id])).length,record(N,H){let nt=u.find(st=>st.id===N);return T(nt,H)},update(N,H,nt){if(nt)return null;let q=u.find(Et=>Et.kind==="trial"&&Math.hypot(N.x-Et.px,N.z-Et.pz)<4.2)||null,st=q&&q!==it;if(it=q,st)return U=q,k=0,F=0,z=null,b(),{text:q.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(U){F+=H;let[Et,Bt]=U.route[k];if(Math.hypot(N.x-Et,N.z-Bt)<i+1){if(k++,k<U.route.length)return b(),{tone:700+k*20};let Ot=U,Xt=F;return P(),T(Ot,Xt)}return F>U.medals[0]*1.6+8?(P(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let dt=Math.hypot(N.x,N.z),ot=(Math.atan2(N.x,N.z)+l*2)%l,ut=u.find(Et=>Et.kind==="drift"&&Math.abs(dt-Et.r)<i+6&&((ot-Et.from)%l+l)%l<Et.to-Et.from)||null;if(ut&&!z)return z=ut,J=0,{text:"DRIFT ZONE",more:"Swing left and right to stay sideways",secs:1,tone:880};if(z&&ut===z)N.drifting&&!N.air&&(J+=Math.abs(Math.sin(Rt(N.lead,-1.2,1.2)))*Math.hypot(N.vx,N.vz)*H*10);else if(z){let Et=z,Bt=J;if(z=null,Bt>20)return T(Et,Bt)}return null}}}var G_=3.4,LA=26,V_=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],As={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},DA={"Apex Annie":58,"Dusty Miles":53.5,"Backfire Bob":49},y0=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=Jt(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),ud=(n,t,e)=>[[Ut(1.5,.18,.06),16774088,0,e,n],[Ut(1.5,.18,.06),16726576,0,e,-t]],NA=[()=>ee([[Ut(1.8,.62,4),16777215,0,.72],[Ut(1.6,.58,2.2),1778224,0,1.3,-.35],[Ut(1.5,.12,1.8),16777215,0,1.62,-.4],...ud(2.02,2.02,.78),...y0(.82,1.25)]),()=>ee([[Ut(1.95,1.75,4.6),16777215,0,1.4],[Ut(1.75,.62,.1),1778224,0,1.75,2.3],[Ut(1.99,.5,1),1778224,0,1.75,1.35],...ud(2.33,2.33,.8),...y0(.86,1.5)]),()=>ee([[Ut(1.9,.6,4.9),16777215,0,.85],[Ut(1.7,.75,1.6),1778224,0,1.45,.45],[Ut(1.6,.12,1.4),16777215,0,1.86,.4],[Ut(1.5,.1,1.9),2764602,0,1.17,-1.4],...ud(2.47,2.47,.9),...y0(.86,1.55)])];function _0(n,t,e,i){let{car:s}=n,r=s.userData;s.visible=t.size>.02,s.position.set(t.x,0,t.z),s.scale.setScalar(Math.max(.02,t.size)),s.rotation.set(0,t.h,0),n.v=t.v,r.body.rotation.z=Rt(t.v*t.turn/42,-1,1)*.085,r.body.rotation.x=-Rt(t.push/36,-1,1)*.065;let o=t.push<-7;r.halo.visible=o,r.brake.emissiveIntensity=o?3.4:2;for(let a of r.wheels)a.spin.rotation.x+=t.v*e/.52,a.front&&(a.hub.rotation.y=Rt(t.turn*.5,-.4,.4));for(let a of r.flames)a.visible=i,i&&a.scale.set(1,1,.7+Math.random()*.5)}function W_(n,t,e){let i=Math.PI*2,s=(T,P)=>[Math.sin(T)*P,Math.cos(T)*P],r=(T,P,N)=>{let H=Math.ceil(Math.abs(N-P)*T/3);return Array.from({length:H},(nt,q)=>s(P+(N-P)*q/H,T))},o=(T,P,N)=>{let H=Math.ceil(Math.abs(N-P)/3);return Array.from({length:H},(nt,q)=>s(T,P+(N-P)*q/H))};function a(T){let P=T.length,N=dt=>T[(dt+P)%P],H=T.map((dt,ot)=>{let[ut,Et]=N(ot-1),[Bt,Ot]=N(ot+1),Xt=Math.hypot(Bt-ut,Ot-Et)||1;return[dt[0]-(Ot-Et)/Xt*G_,dt[1]+(Bt-ut)/Xt*G_]});for(let dt=0;dt<3;dt++)H=H.map((ot,ut)=>{let Et=[0,0];for(let Bt=-3;Bt<=3;Bt++){let Ot=H[(ut+Bt+P)%P];Et[0]+=Ot[0]/7,Et[1]+=Ot[1]/7}return Et});let nt=H.map((dt,ot)=>Math.hypot(H[(ot+1)%P][0]-dt[0],H[(ot+1)%P][1]-dt[1])||.01),q=H.map((dt,ot)=>Math.atan2(H[(ot+1)%P][0]-dt[0],H[(ot+1)%P][1]-dt[1])),st=q.map((dt,ot)=>Math.abs(Pe(q[(ot+P-2)%P],q[(ot+2)%P]))/(nt[ot]*4));return{pts:H,len:nt,h:q,bend:st,N:P}}let l=t.spokes,c=[];for(let T of t.rings)c.push(a(r(T,0,i)),a(r(T,i,0)));l.forEach((T,P)=>{let N=l[P+1]??l[0]+i,H=[...o(T,0,t.ring),...r(t.ring,T,N),...o(N,t.ring,0)];c.push(a(H),a([...H].reverse()))});let h=t.random,f=new tn,p=21,u=NA.map(T=>{let P=new vi(T(),Nn,p/3);return P.castShadow=!0,P.frustumCulled=!1,n.add(P),P}),d=T=>new $n(6,17).rotateX(-Math.PI/2).translate(0,.085,T+8),y=t.night&&Qa(16773324,.3),g=(T,P,N,H)=>{let nt=new vi(T,P,H);return nt.instanceMatrix=N,nt.frustumCulled=!1,n.add(nt),nt},x=new Hr(new Float32Array(48),16);if(t.night){let T=Object.assign(new Se({vertexColors:!0,color:new At(2.2,2.2,2.2)}),{userData:{own:!0}});[[2.06,.78],[2.37,.8],[2.51,.9]].forEach(([P,N],H)=>{g(ee(ud(P,P,N)),T,u[H].instanceMatrix,p/3),g(d(P),y,u[H].instanceMatrix,p/3)}),g(d(2),y,x,3)}let _=Array.from({length:p},(T,P)=>{let N=P%3,H=Math.floor(P/3),nt=c[P%c.length];return u[N].setColorAt(H,new At(V_[Math.floor(h()*V_.length)])),{kind:N,slot:H,road:nt,at:h()*nt.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9}}),S=e.map((T,P)=>({rival:T,road:c[P*2%c.length],at:(P+.5)/3*c[P*2%c.length].N,v:0,top:24+P*2,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9,calm:0,near:0})),v=[..._,...S],E=(T,P)=>{for(;P>0;){let N=Math.floor(T.at)%T.road.N,H=(1-T.at%1)*T.road.len[N];if(P<H){T.at+=P/T.road.len[N];break}P-=H,T.at=Math.floor(T.at)+1,T.at>=T.road.N&&(T.at-=T.road.N)}};function M(T){let{pts:P,h:N,N:H}=T.road,nt=Math.floor(T.at)%H,q=T.at%1,st=P[nt],dt=P[(nt+1)%H];T.x=Fe(st[0],dt[0],q)+T.knock[0],T.z=Fe(st[1],dt[1],q)+T.knock[1],T.h=N[nt]+Pe(N[nt],N[(nt+1)%H])*q}for(let T of v)M(T);let m=(T,P)=>{let N=Math.floor(T.at),H=99;for(let nt=0;nt<14;nt++)H=Math.min(H,Math.sqrt(P/Math.max(1e-4,T.road.bend[(N+nt)%T.road.N])+nt*3*14));return H},b=null,D=null,R=4,U=!1,k=new Be;{let T=(H,nt)=>Object.assign(new Se({color:new At(16761375).multiplyScalar(nt),transparent:H<1,opacity:H,depthWrite:H>=1,side:Ze}),{userData:{own:!0}}),P=new Kt(new Xn(6.4,.26,8,40),T(1,1.6)),N=new Kt(new li(.7,.7,70,8,1,!0),T(.22,1.4));P.position.y=1.6,N.position.y=35,k.add(P,N),k.visible=!1,n.add(k)}function F(T){let{road:P}=T,N=[],H=Math.floor(T.at),nt=0;for(;N.length<As.rings;)nt+=P.len[H%P.N],H++,nt>=As.length*(N.length+1)/As.rings&&N.push({x:P.pts[H%P.N][0],z:P.pts[H%P.N][1],h:P.h[H%P.N],after:nt});for(let q of N)q.after=nt-q.after;b={c:T,count:3,clock:0,route:N,next:0,left:nt,mine:nt},z(),D={text:`DUEL: ${T.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let z=()=>{let T=b.route[b.next];k.position.set(T.x,0,T.z),k.rotation.y=T.h,k.visible=!0};function J(T){b=null,k.visible=!1,R=As.rest,D=T||D}function it(T,P,N){let H=b?.c===T&&b.count<=0,nt=Math.sin(T.h),q=Math.cos(T.h);if(H)return Math.min(m(T,52),DA[T.rival.name]*(1-Rt((b.mine-b.left)/1400,-.05,.07)));let st=Math.min(T.top,m(T,9));if(b?.c===T)return Math.min(m(T,30),Math.max(st,Math.min(38,N)));let dt=!1;for(let ot of[...v,{x:P.x,z:P.z,v:N,h:P.h,me:!0}]){if(ot===T||ot.size<.5)continue;let ut=ot.x-T.x,Et=ot.z-T.z,Bt=ut*nt+Et*q;if(Bt<0||Bt>LA||Math.abs(ut*q-Et*nt)>2.3)continue;let Ot=Math.cos(Pe(T.h,ot.h));!ot.me&&Ot<.4||(st=Math.min(st,Math.max(0,ot.v*Ot)+Math.max(0,Bt-8)*.9),ot.me&&Bt<12&&N<3&&(dt=!0))}return T.blocked=dt,et(T,P,N)?0:st}function et(T,P,N){if(N<8||T.v<.1&&T.calm||Math.abs(T.x-P.x)>160||Math.abs(T.z-P.z)>160||Math.abs(Math.cos(Pe(T.h,Math.atan2(P.vx,P.vz))))>.75)return!1;let H=T.x-P.x,nt=T.z-P.z;if(Math.abs(H*P.vz-nt*P.vx)/N<4.2)return!1;let st=Math.max(T.v,7),dt=Math.sin(T.h)*st,ot=Math.cos(T.h)*st;for(let ut=.1;ut<2.1;ut+=.1)if(Math.hypot(H+(dt-P.vx)*ut,nt+(ot-P.vz)*ut)<6.5)return!0;return!1}function Y(T,P){t.night&&(f.position.set(P.x,0,P.z),f.rotation.set(0,P.h,0),f.scale.setScalar(Math.max(.001,P.size)),f.updateMatrix(),f.matrix.toArray(x.array,T*16),x.needsUpdate=!0)}return{beam:Y,solids:(T,P)=>v.filter(N=>N.size>.9&&Math.abs(N.x-T)<14&&Math.abs(N.z-P)<14).map(N=>({x:N.x,z:N.z,r:1.15,car:N})),bump(T,P,N){T.shove[0]=Rt(T.shove[0]-P*.9,-2,2),T.shove[1]=Rt(T.shove[1]-N*.9,-2,2),T.calm||(T.v*=.7),T.calm=2},get target(){if(!b)return null;let{x:T,z:P}=b.route[b.next];return{x:T,z:P,name:b.next===As.rings-1?"Finish":`Ring ${b.next+1}`}},get line(){if(!b)return"";if(b.count>0)return`\u{1F3C1} Duel with ${b.c.rival.name}`;let T=Math.round(b.left-b.mine);return`\u{1F3C1} ${Ts(b.mine,5)} to go, ${T<0?"behind":"ahead"} by ${Ts(Math.abs(T))}`},get busy(){return!!b||R>As.rest-3},get duel(){return b},cars:_,cruisers:S,get dots(){return e[0].car.visible&&!U?S.map(T=>({x:T.x,z:T.z,paint:T.rival.paint})):[]},get heard(){return v.filter(T=>T.size>.5)},lend(T){U=T;for(let P of S)P.size=0,P.rival.car.visible=!1},stop:()=>{b&&J({text:"",more:"Duel called off",tone:300})},summon(T,P){let N=S[T],H=0,nt=1e9;return N.road.pts.forEach((q,st)=>{let dt=(q[0]-P.x)**2+(q[1]-P.z)**2;dt<nt&&(nt=dt,H=st)}),N.at=H,M(N),R=0,N},update(T,P,N){let H=Math.hypot(T.vx,T.vz),nt=Math.sin(T.h),q=Math.cos(T.h),st=!1;for(let ot of v){let ut=ot.x-T.x,Et=ot.z-T.z;if(Math.abs(ut)>20||Math.abs(Et)>20||ot.size<.9){ot.side=9;continue}let Bt=ut*nt+Et*q,Ot=Math.abs(ut*q-Et*nt);ot.side>0&&ot.side<9&&Bt<=0&&Ot<3.5&&Ot>1.9&&!ot.calm&&H>27&&H-ot.v*Math.cos(Pe(T.h,ot.h))>14&&(st=!0),ot.side=Bt>0?Math.min(8,Bt):0,Bt<0&&(ot.side=-1)}if(b){let ot=b,ut=Math.ceil(ot.count),Et=ot.route[ot.next],Bt=Math.hypot(T.x-Et.x,T.z-Et.z);if(ot.mine=Bt+Et.after,ot.count>0)ot.count-=P,ot.count<=0?D={text:"GO",secs:.8,tone:990}:Math.ceil(ot.count)<ut&&(D={text:String(Math.ceil(ot.count)),secs:.8,tone:440});else{ot.clock+=P;let Ot=ot.c.rival.name;Bt<As.reach&&ot.next<As.rings-1?(ot.next++,z(),D={tone:700+ot.next*60}):Bt<As.reach?J({text:"YOU WIN!",more:`You beat ${Ot} by ${Ts(Math.max(1,ot.left))}`,secs:2.2,tone:1040,won:!0}):ot.left<=0?J({text:`${Ot.toUpperCase()} WINS`,more:`You were ${Ts(ot.mine)} away. Catch them again for another go.`,secs:2.2,tone:330}):(Bt>700||ot.clock>90)&&J({text:"",more:`${Ot} drove off`,tone:300})}}else if(N){R=Math.max(0,R-P);for(let ot of S){let ut=Math.hypot(ot.x-T.x,ot.z-T.z);if(ot.near=!R&&ot.size>.9&&ut<As.near&&H>9&&Math.abs(Pe(ot.h,T.h))<1?ot.near+P:0,ot.near>As.wait){ot.near=0,F(ot);break}}}let dt=D;return D=null,dt||(st?{near:!0}:null)},frame(T,P,N,H,nt){let q=Math.hypot(T.vx,T.vz);for(let st of v){let dt=N(st)&&!(H&&st.slot>3),ot=Math.hypot(st.x-T.x,st.z-T.z);dt&&st.size<.05&&ot<60&&P||(st.size=Rt(st.size+(dt?1:-1)*P*3,0,1));let ut=it(st,T,q),Et=b?.c===st&&b.count<=0;st.calm=Math.max(0,(st.calm||0)-P);let Bt=st.calm&&!Et?Math.min(ut,3):ut;st.push=Rt((Bt-st.v)*3,-24,Et?19:6),st.v=Math.max(0,st.v+st.push*P),E(st,st.v*P),Et&&(b.left-=st.v*P);for(let Xt of[0,1])st.shove[Xt]*=Math.exp(-P*.9),st.knock[Xt]+=(st.shove[Xt]-st.knock[Xt])*Math.min(1,P*16);let Ot=st.h;if(M(st),st.turn=P?Pe(Ot,st.h)/P:0,st.blocked&&ot<14?(st.stuck+=P,st.stuck>1.6&&(st.stuck=-5,nt())):st.stuck>0?st.stuck=0:st.stuck=Math.min(0,st.stuck+P),!st.rival){f.position.set(st.x,0,st.z),f.rotation.set(0,st.h,0),f.scale.setScalar(Math.max(.001,st.size)),f.updateMatrix(),u[st.kind].setMatrixAt(st.slot,f.matrix);continue}U||(Y(S.indexOf(st),st),_0(st.rival,st,P,Et&&st.push>5))}for(let st of u)st.instanceMatrix.needsUpdate=!0;k.children[0].rotation.y+=P*.8}}}var Yc={pins:{h:2.4,r:.42,flat:.42,spring:.3,make:()=>ee([[Jt(.3,.22,.5,10),16251131,0,-.95],[Jt(.42,.3,.5,10),16251131,0,-.45],[Jt(.2,.42,.8,10),16251131,0,.2],[Jt(.22,.2,.22,10),14689836,0,.64],[new Pn(.27,10,7),16251131,0,.95]])},crates:{h:1.3,r:.72,flat:.65,spring:.25,make:()=>ee([[Ut(1.24,1.24,1.24),13208906],[Ut(1.3,.16,1.3),10118448,0,.57],[Ut(1.3,.16,1.3),10118448,0,-.57],[Ut(1.3,.16,1.3),14725232]])},barrels:{h:1.3,r:.55,flat:.5,spring:.4,make:()=>ee([[Jt(.5,.5,1.3,12),3112182],[Jt(.53,.53,.1,12),16054011,0,.3],[Jt(.53,.53,.1,12),16054011,0,-.3]])},cones:{h:1.1,r:.4,flat:.3,spring:.35,make:()=>ee([[Je(.36,1.1,10),16738842],[Jt(.17,.24,.2,10),16777215,0,.1],[Ut(.85,.08,.85),16738842,0,-.51]])}},v0=(n,t,e,i)=>n.flatMap((s,r)=>Array.from({length:s},(o,a)=>[(a-(s-1)/2)*t,r*i,r*e])),UA={pins:v0([1,2,3,4],1.7,0,1.5),crates:v0([4,3,2],1.36,1.3,0),barrels:v0([3,2,1],1.12,1.3,0),cones:Array.from({length:8},(n,t)=>[t%2?1.2:-1.2,t*3.4,0])},OA=["pins","crates","barrels","pins","cones","crates"],FA=26,kA=130;function $_(n,t){let e=t.random,i=[],s={pins:[],crates:[],barrels:[],cones:[]};t.spokes.forEach(p=>OA.forEach(u=>{for(let d=0;d<400;d++){let y=p+(e()-.5)*2,g=60+e()*300,x=Math.sin(y)*g,_=Math.cos(y)*g,S=t.near(x,_);if(S.d<24||S.d>46||!t.clear(x,_)||i.some(R=>Math.hypot(R.x-x,R.z-_)<48))continue;let v=Math.atan2(x-S.x,_-S.z),E=Math.sin(v),M=Math.cos(v),m=u==="cones"?24:5,b=t.free(x,_,6);for(let R=-S.d+9;b&&R<=m;R+=5)b=t.free(x+E*R,_+M*R,3.4);if(!b)continue;let D={kind:u,x,z:_,h:v,items:[],awake:!1,down:0,clock:0};i.push(D);for(let[R,U,k]of UA[u]){let z={home:{x:x+M*R+E*U,y:k+Yc[u].h/2,z:_-E*R+M*U,face:v},n:s[u].length};s[u].push(z),D.items.push(z),r(z)}return}}));function r(p){Object.assign(p,{...p.home,vx:0,vy:0,vz:0,roll:0,spin:0,hit:!1,moving:!1,tip:!1})}let o=new tn;o.rotation.order="YXZ";let a=Object.fromEntries(Object.entries(Yc).map(([p,u])=>{let d=new vi(u.make(),Nn,Math.max(1,s[p].length));return d.castShadow=!0,d.frustumCulled=!1,n.add(d),s[p].forEach(y=>l(d,y)),[p,d]}));function l(p,u){o.position.set(u.x,u.y,u.z),o.rotation.set(u.roll,u.face,0),o.updateMatrix(),p.setMatrixAt(u.n,o.matrix),p.instanceMatrix.needsUpdate=!0}let c=0;function h(p,u,d,y,g){u.hit||(u.hit=!0,p.down++,c++),Object.assign(u,{vx:d,vz:y,vy:Math.max(u.vy,g),moving:!0,tip:!1});let x=Math.hypot(d,y);x>.5&&(u.face=Math.atan2(d,y),u.spin=Math.min(14,1.5+x/Yc[p.kind].h*.8)),p.awake=!0}function f(p,u,d){let y=Yc[p.kind],g=()=>y.h/2+(y.flat-y.h/2)*Math.abs(Math.sin(u.roll));if(u.tip){let S=Math.PI/2,v=p.kind==="crates"?Math.round(u.roll/S)*S:(Math.floor(u.roll/Math.PI)+.5)*Math.PI;u.roll+=(v-u.roll)*Math.min(1,d*9),Math.abs(v-u.roll)<.02&&(u.roll=v,u.moving=!1),u.y=g();return}if(u.vy-=FA*d,u.x+=u.vx*d,u.y+=u.vy*d,u.z+=u.vz*d,u.roll+=u.spin*d,u.y<1.6){let S=Math.exp(-d*1.3);u.vx*=S,u.vz*=S,u.spin*=S}let x=g();if(u.y>x)return;u.y=x,u.vy=u.vy<-2?-u.vy*y.spring:0;let _=Math.exp(-d*2.2);u.vx*=_,u.vz*=_,u.spin=Math.min(u.spin,1+Math.hypot(u.vx,u.vz)/y.flat*.5),Math.hypot(u.vx,u.vz)<1&&u.vy<=0&&(u.vx=u.vz=u.spin=0,u.tip=!0)}return{sites:i,count(){let p=c;return c=0,p},update(p,u){let d=null,y=Math.sin(p.h),g=Math.cos(p.h),x=Math.hypot(p.vx,p.vz);for(let _ of i){let S=Math.hypot(p.x-_.x,p.z-_.z);if(S>kA){if(_.down&&!_.awake){for(let E of _.items)r(E),l(a[_.kind],E);_.down=0}}else if(S<60&&x>1.5&&p.y<1.6){let{r:E}=Yc[_.kind],M=!_.down;for(let m of _.items){if(m.y-p.y>2.1||m.moving&&m.hit&&m.vy>0)continue;let b=m.x-p.x,D=m.z-p.z,R=Rt(b*y+D*g,-1.2,1.2),U=b-y*R,k=D-g*R,F=Math.hypot(U,k);if(F>E+.95)continue;let z=.8+Math.random()*.35,J=(1+x*.07)/Math.max(.3,F);h(_,m,p.vx*z+U*J,p.vz*z+k*J,Math.min(7,1+x*.09)*(.6+Math.random()*.5)),p.vx*=.994,p.vz*=.994}if(M&&_.down){if(_.clock=0,_.kind==="crates"||_.kind==="barrels"){for(let m of _.items)if(!m.hit){let b=.25+Math.random()*.45;h(_,m,p.vx*b+Math.random()*4-2,p.vz*b+Math.random()*4-2,Math.random()*3)}}_.kind!=="pins"&&(d={text:"SMASH!",secs:.8,tone:150,nitro:.3})}}if(!_.awake)continue;_.awake=!1;for(let E of _.items)if(E.moving&&(f(_,E,u),_.awake=_.awake||E.moving,E.moved=!0,_.kind==="pins"&&Math.hypot(E.vx,E.vz)>1.2&&E.y<2.4)){for(let M of _.items)if(!M.hit&&Math.hypot(M.x-E.x,M.z-E.z)<1.05){let m=Math.hypot(M.x-E.x,M.z-E.z)||1;h(_,M,E.vx*.55+(M.x-E.x)/m*1.6,E.vz*.55+(M.z-E.z)/m*1.6,1)}}let v=_.clock;_.clock+=u,_.kind==="pins"&&v<1.5&&_.clock>=1.5&&(d=_.down===10?{text:"STRIKE!",more:"All 10 pins down",secs:2,tone:1040,nitro:1,strike:!0}:{text:`${_.down} PIN${_.down===1?"":"S"}`,more:"Drive away and they stand up again",secs:1.6,tone:620,nitro:_.down*.06}),_.kind==="pins"&&_.clock<1.5&&(_.awake=!0)}return d},frame(p){for(let u of i)for(let d of u.items)d.moved&&(l(a[u.kind],d),d.moved=!1);for(let u in a)a[u].visible=i.some(d=>d.kind===u&&Math.hypot(d.x-p.x,d.z-p.z)<260)}}}var M0=150,X_=20,BA=.36;function zA(n,t,e){let i=Math.floor(e/M0),s=e-i*M0,r=o=>en(hn(`${n} weather ${o} ${t}`))()<BA;return r(i)?Math.min(1,r(i-1)?1:s/X_,r(i+1)?1:(M0-s)/X_):0}function q_(n,t,e,i){let s=new Pn(545,24,24),r=new Zt(new Float32Array(s.attributes.position.count*3),3);s.setAttribute("color",r);let o=Object.assign(new Se({vertexColors:!0,side:Ln,fog:!1,depthWrite:!1,transparent:!0,opacity:0}),{userData:{own:!0}}),a=new Kt(s,o);a.visible=!1,a.renderOrder=-1,n.traverse(g=>{g.renderOrder=-2}),n.add(a);let l=i?.16:1,c=g=>new At(g).multiplyScalar(l),h="",f=0,p="",u=null,d=new At;function y(g){h=g;let[x,_,S]=no[g].sky.map(c),v=new At,E=s.attributes.position;d=c(no[g].fog);for(let M=0;M<E.count;M++){let m=E.getY(M);m<80?v.lerpColors(S,_,Rt(m/80,0,1)):v.lerpColors(_,x,Rt((m-80)/200,0,1)),r.setXYZ(M,v.r,v.g,v.b)}r.needsUpdate=!0}return{on:!0,get kind(){return f>.3?h:""},get level(){return f},get dust(){return no[h].dust},force(g){u=g},word(){let g=p;return p="",g},frame(g,x){let _=u===null?i0[e[g]]||"rain":u.kind,S=this.on?u===null?zA(t,g,Date.now()/1e3):u.level:0,v=h&&_!==h?0:S;f<.02&&S>.02&&_!==h&&y(_);let E=f;f+=Rt((_===h?S:v)-f,-x*.4,x*.4),E<=.1&&f>.1&&S>.1&&(p=`${no[h].emoji} ${{rain:"Rain",snow:"A snowstorm",sand:"A sandstorm",ash:"Falling ash",meteors:"A meteor shower"}[h]} over ${Le[e[g]].label}`),a.visible=f>.01,o.opacity=f*.86},haze(g){return f>0&&h?g.lerp(d,f*.85):g},thick:g=>h?g+(no[h].haze*.8-g)*f:g,get light(){return h?1-(1-no[h].dim)*f*.85:1}}}var Rs=520,hi=300,Zs=7,Zc=160,Y_=.0023,Cs=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),ko={roam:{names:["woods","desert","highlands"],sky:()=>Le.desert,seed:"free-roam",save:"",rings:[hi],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...Le.coast,peak:Le.volcano.peak}),seed:"isles",save:"-isles",rings:[hi,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:Le.coast.sea.color},"roam-frontier":{names:["moon","city","jungle"],sky:()=>({...Le.moon,sky:[1053756,5523354,15900832],light:15129855,fill:[12170495,5063784],fog:9269150,dim:.8,hills:[7167132,5524102,4143724]}),haze:.55,towers:!0,seed:"frontier",save:"-frontier",rings:[hi,200,100],ramps:[[222,32,0],[140,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:2,turn:.5,far:250,r:34,place:"jungle",word:"wet",grip:2.6,color:3523248}}},fd=16761375,tl=Math.PI*2/3,b0={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[37,30,26]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[41,33,28]}],zones:[0,1,2].map(n=>[n*tl+.38,n*tl+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[47,38,33]}],zones:[0,1,2].map(n=>[n*tl+.38,n*tl+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]},"roam-frontier":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Frontier Lap",from:n(i,s[2],s[2]+.08,1)[0],route:n(i,s[2]+.1,s[2]+r,15),medals:[56,45,39]},{name:"Spider's Web",from:t(1,40,42,1)[0],route:[...t(1,50,90,1),...n(100,s[1]+.2,s[2]-.15,3),...t(2,110,190,2),...n(200,s[2]+.1,s[0]+r-.1,4),...t(0,210,i-10,2),...n(i,s[0]+r+.08,s[1]+r,4)],medals:[66,53,45]},{name:"Moonwalk",from:n(250,s[0]-.95,s[0]-.9,1)[0],open:!0,route:e(s[0]-.9,250,8),medals:[48,40,35]}],zones:[0,1,2].map(n=>[n*tl+.38,n*tl+.92]),zoneNames:["Stardust Slide","Neon Slide","Canopy Slide"],trapNames:["Orbit Trap","Downtown Trap","Ruins Trap"],jumpMedals:[60,95,130]}},Z_=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),el=(n,t)=>Math.floor(Z_(n,t)/(Math.PI*2/3))%3;function HA(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of Cs){let a=Rt(t*Math.sin(o)+e*Math.cos(o),0,hi),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var GA=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=Cs[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),ii={len:16,width:10,high:3,soft:2.5};function VA(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>ii.len+ii.soft||a>ii.width/2+ii.soft)continue;let l=o<=ii.len?o/ii.len:1-(o-ii.len)/ii.soft;return ii.high*l*Rt((ii.width/2+ii.soft-a)/ii.soft,0,1)}return 0}function J_(n,t,e="roam",i=()=>{},s=[],r=!1){f0(n,t);let o=ko[e]||ko.roam,a=o.names,l=GA(o),c=o.save,h=(V,xt)=>HA(o.rings,V,xt),f=(V,xt)=>VA(l,V,xt),p=Cs[o.lake.region]+o.lake.turn,u={x:Math.sin(p)*o.lake.far,z:Math.cos(p)*o.lake.far,r:o.lake.r},d=new Be,y=new Be;d.add(y),n.add(d);let g=en(hn(o.seed)),x=r?r0(o.sky()):o.sky(),_=(V,xt)=>(V.set(Le[a[xt]].fog),o.haze&&V.lerp(S,o.haze),r?R_(V):V),S=new At(x.fog),v=u0(x,en(5));n.add(v),n.fog=new vo(x.fog,Y_);let E=q_(v,o.save.slice(1)||"lands",a,r),M=V=>Object.assign(V,{userData:{own:!0}}),m=(V,xt,lt=!1)=>{let vt=new Kt(V,xt);return vt.receiveShadow=lt,d.add(vt),vt},b=(V,xt,lt,vt)=>{let L=new be;return L.setAttribute("position",new Zt(V,3)),L.setAttribute("color",new Zt(xt,3)),lt&&L.setAttribute("uv",new Zt(lt,2)),L.computeVertexNormals(),m(L,M(new Mi({vertexColors:!0,side:Ze,map:vt||null})),!0)};{let V=[],xt=[],lt=a.map(at=>new At(Le[at].ground)),vt=new At,L=180,A=[0,40,90,150,220,290,360,440,530,o.sea?560:720],Z=at=>{let St=(at/(Math.PI*2/3)%3+3)%3,Tt=Math.floor(St),ht=St-Tt;return vt.copy(lt[Tt]),ht<.06?vt.lerp(lt[(Tt+2)%3],.5-ht/.12):ht>.94&&vt.lerp(lt[(Tt+1)%3],.5-(1-ht)/.12),[vt.r,vt.g,vt.b]},rt=(at,St)=>[Math.sin(at)*St,-.02,Math.cos(at)*St];for(let at=0;at<L;at++){let St=at/L*Math.PI*2,Tt=(at+1)/L*Math.PI*2;for(let ht=0;ht<A.length-1;ht++)for(let[yt,Pt]of[[St,A[ht]],[Tt,A[ht+1]],[Tt,A[ht]],[St,A[ht]],[St,A[ht+1]],[Tt,A[ht+1]]])V.push(...rt(yt,Pt)),xt.push(...Z(yt))}if(b(V,xt),o.sea){let at=m(new $r(3e3,40),M(new Eo({color:o.sea,specular:16771520,shininess:38})));at.rotation.x=-Math.PI/2,at.position.y=-1.2}}let D=(V,xt,lt,vt,L)=>{let A=[],Z=[],rt=[],at=new At(vt),St=V.length,Tt=0,ht=St>3&&Math.hypot(V[0][0]-V[St-1][0],V[0][1]-V[St-1][1])<.01,yt=V.map(([Pt,Wt],X)=>{let[_t,It]=V[X?X-1:ht?St-2:0],[O,B]=V[X<St-1?X+1:ht?1:X],G=Math.hypot(O-_t,B-It),tt=(B-It)/G*xt,K=-(O-_t)/G*xt;return[Pt+tt,Wt+K,Pt-tt,Wt-K]});for(let Pt=0;Pt<St-1;Pt++){let[Wt,X]=V[Pt],[_t,It]=V[Pt+1],O=Math.hypot(_t-Wt,It-X),[B,G,tt,K]=yt[Pt],[Mt,bt,Ct,kt]=yt[Pt+1];for(let[xe,nn,Gn,Ti]of[[B,G,0,Tt],[tt,K,1,Tt],[Ct,kt,1,Tt+O],[B,G,0,Tt],[Ct,kt,1,Tt+O],[Mt,bt,0,Tt+O]])A.push(xe,lt,nn),Z.push(at.r,at.g,at.b),rt.push(Gn,Ti/16);Tt+=O}b(A,Z,rt,L)},R=o.rings.map(V=>Array.from({length:145},(xt,lt)=>[Math.sin(lt/144*Math.PI*2)*V,Math.cos(lt/144*Math.PI*2)*V])),U=[...R,...Cs.map(V=>[[0,0],[Math.sin(V)*hi,Math.cos(V)*hi]])];U.forEach((V,xt)=>{if(D(V,Zs,.02+xt*.002,5858432,gr),xt>=R.length)for(let lt=14;lt<hi-14;lt+=9){let[vt,L]=V[1],A=lt/hi,Z=(lt+4)/hi;D([[vt*A,L*A],[vt*Z,L*Z]],.16,.05,16774872)}});for(let V of R)D(V,.16,.05,16774872);let k=m(new $r(u.r,48),M(new Gi({color:o.lake.color||Le[o.lake.place].patch,roughness:.15,metalness:.4})),!0);k.rotation.x=-Math.PI/2,k.position.set(u.x,.04,u.z);let F=new Map,z=new Map,J=new tn,it=(V,xt,lt)=>Math.floor(V/lt)+","+Math.floor(xt/lt),et=(V,xt,lt)=>{let vt=(lt===y?"x":"w")+it(V,xt,Zc);if(!F.has(vt)){let L=new Be;L.userData={x:(Math.floor(V/Zc)+.5)*Zc,z:(Math.floor(xt/Zc)+.5)*Zc},lt.add(L),F.set(vt,L)}return F.get(vt)},Y=(V,xt,{parent:lt=d,shadow:vt=!1,material:L=Nn}={})=>{let A=new Map;for(let Z of xt){let rt=et(Z.x,Z.z,lt);A.has(rt)||A.set(rt,[]),A.get(rt).push(Z)}for(let[Z,rt]of A){let at=new vi(V,L,rt.length);rt.forEach((St,Tt)=>{J.position.set(St.x,0,St.z),J.rotation.set(0,St.rot||0,0),J.scale.setScalar(St.sc||1),J.updateMatrix(),at.setMatrixAt(Tt,J.matrix)}),at.castShadow=vt,at.computeBoundingSphere(),Z.add(at)}},T=a.map(()=>[[],[],[],[]]),P=a.map(V=>Le[V].thick),N=(V,xt)=>l.some(lt=>Math.hypot(V-lt.x-Math.sin(lt.dir)*24,xt-lt.z-Math.cos(lt.dir)*24)<52),H=[],nt=[[],[],[]];if(o.towers){let V=en(hn(o.seed+" towers"));for(let xt of[68,132,168,232,268,334,372,412])a.forEach((lt,vt)=>{if(lt!=="city")return;let L=Math.floor(xt*Math.PI*2/3/34);for(let A=0;A<L;A++){let Z=vt*Math.PI*2/3+(A+.5)/L*Math.PI*2/3,rt=Math.sin(Z)*xt,at=Math.cos(Z)*xt,St=Math.floor(V()*3),Tt=Math.floor(V()*3);if(V()<.3||h(rt,at).d<Zs+13||N(rt,at))continue;H.push({x:rt,z:at}),nt[St].push({x:rt,z:at,rot:Z,tone:Tt});let ht=it(rt,at,20);z.has(ht)||z.set(ht,[]),z.get(ht).push({x:rt,z:at,r:9})}});od().forEach(({geo:xt,material:lt,frames:vt},L)=>{Y(xt,nt[L],{shadow:!0,material:lt}),vt.forEach((A,Z)=>Y(A,nt[L].filter(rt=>rt.tone===Z),{material:Es}))})}for(let V=-Rs;V<Rs;V+=21)for(let xt=-Rs;xt<Rs;xt+=21){let lt=V+g()*17,vt=xt+g()*17,L=Math.hypot(lt,vt),A=g(),Z=.7+g()*.7,rt=g()*7;if(L>Rs-8||L<36||h(lt,vt).d<Zs+7||Math.hypot(lt-u.x,vt-u.z)<u.r+5||N(lt,vt)||A<.3||H.some(ht=>Math.hypot(ht.x-lt,ht.z-vt)<14))continue;let at=el(lt,vt),St=A<.55?3:A<.72?0:A<.88?1:2;if(T[at][St].push({x:lt,z:vt,sc:Z,rot:rt}),St===3)continue;let Tt=it(lt,vt,20);z.has(Tt)||z.set(Tt,[]),z.get(Tt).push({x:lt,z:vt,r:P[at][St]*Z})}a.forEach((V,xt)=>{let[lt,vt,L,A,Z]=sd[V](),rt=T[xt][3].filter(St=>Math.hypot(St.x,St.z)<hi),at=T[xt][3].filter(St=>Math.hypot(St.x,St.z)>=hi);for(let St of rt){let Tt=it(St.x,St.z,20);z.has(Tt)||z.set(Tt,[]),z.get(Tt).push({x:St.x,z:St.z,r:P[xt][0]*St.sc})}Y(lt,[...T[xt][0],...rt],{shadow:!0}),Y(lt,at,{parent:y}),Y(vt,T[xt][1],{shadow:!0}),Y(L,T[xt][2]),A&&Y(A,T[xt][1],{material:Es}),Z&&Y(Z,T[xt][2],{material:Es})});let q=Array.from({length:360},(V,xt)=>({x:Math.sin(xt/360*Math.PI*2)*(Rs+2),z:Math.cos(xt/360*Math.PI*2)*(Rs+2),rot:xt/360*Math.PI*2}));Y(ee([[Ut(.4,1.4,.4),14689836,0,.7],[Ut(9,.2,.1),16250094,0,1]]),q);for(let V of l){let xt=ii.width+ii.soft*2,lt=ii.len+ii.soft,vt=new $n(xt,lt,Math.round(xt/1.25),Math.round(lt/1.25)).toNonIndexed(),L=vt.attributes.position,A=[];for(let Z=0;Z<L.count;Z++){let rt=L.getX(Z),at=L.getY(Z)+lt/2,St=V.x+Math.sin(V.dir)*at+Math.cos(V.dir)*rt,Tt=V.z+Math.cos(V.dir)*at-Math.sin(V.dir)*rt;L.setXYZ(Z,St,f(St,Tt)+.06,Tt);let ht=new At(Math.abs(rt)>ii.width/2||at>ii.len?16742938:4033535);A.push(ht.r,ht.g,ht.b)}vt.setAttribute("color",new Zt(A,3)),vt.computeVertexNormals(),m(vt,M(new Mi({vertexColors:!0,side:Ze})),!0)}let st=Cs.map((V,xt)=>{let lt=new Be,vt=185;for(let A of[-Zs-1.2,Zs+1.2]){let Z=new Kt(new In(.6,8,.6),Oo);Z.position.set(A,4,0),lt.add(Z)}let L=to("SPEED TRAP",Zs*2+3,2.2,"#11141d","#ffd21f");return L.position.y=8,lt.add(Ka(L)),lt.position.set(Math.sin(V)*vt,0,Math.cos(V)*vt),lt.rotation.y=V+Math.PI,d.add(lt),{k:xt,a:V,far:vt}}),dt=new Set((pt.get("wheels"+c)||[]).filter(V=>Number.isInteger(V))),ot=[];for(let[V,xt]of Cs.entries()){ot.push([Math.sin(xt)*80,Math.cos(xt)*80,1.3],[Math.sin(xt)*265,Math.cos(xt)*265,1.3]);let lt=xt+Math.PI/3;ot.push([Math.sin(lt)*hi,Math.cos(lt)*hi,1.3]);let vt=l[V*o.ramps.length];ot.push([vt.x+Math.sin(vt.dir)*30,vt.z+Math.cos(vt.dir)*30,3.6])}for(ot.push([u.x,u.z,1.3]);ot.length<24;){let V=g()*Math.PI*2,xt=90+g()*(Rs-140),lt=Math.sin(V)*xt,vt=Math.cos(V)*xt;h(lt,vt).d>25&&!N(lt,vt)&&!(z.get(it(lt,vt,20))||[]).some(L=>Math.hypot(L.x-lt,L.z-vt)<L.r+4)&&ot.push([lt,vt,1.3])}a.forEach((V,xt)=>{let lt=rd[V]();for(let vt=0;vt<200;vt++){let L=Cs[xt]+(g()-.5)*1.7,A=70+g()*190,Z=Math.sin(L)*A,rt=Math.cos(L)*A,at=h(Z,rt),St=at.d>24&&!N(Z,rt)&&Math.hypot(Z-u.x,rt-u.z)>u.r+14&&!ot.some(([yt,Pt])=>Math.hypot(yt-Z,Pt-rt)<18);for(let yt=-1;yt<=1&&St;yt++)for(let Pt=-1;Pt<=1;Pt++)(z.get(it(Z+yt*20,rt+Pt*20,20))||[]).some(Wt=>Math.hypot(Wt.x-Z,Wt.z-rt)<9+Wt.r)&&(St=!1);if(!St&&vt<199)continue;let Tt=[{x:Z,z:rt,rot:Math.atan2(at.x-Z,at.z-rt)}];Y(lt.solid,Tt,{shadow:!0}),lt.glow&&Y(lt.glow,Tt,{material:Es});let ht=it(Z,rt,20);z.has(ht)||z.set(ht,[]),z.get(ht).push({x:Z,z:rt,r:5});break}});let ut=new li(.35,.35,30,8,1,!0),Et=ee([[new Xn(.8,.22,8,20),fd],[new Pn(.22,8,6),fd],...[0,1,2,3,4].map(V=>{let xt=V/5*Math.PI*2,lt=Ut(.14,.75,.14);return lt.rotateZ(xt),[lt,fd,-Math.sin(xt)*.38,Math.cos(xt)*.38]})]),Bt=M(new Se({color:new At(1.8,1.8,1.8),vertexColors:!0})),Ot=M(new Se({color:fd,transparent:!0,opacity:.22,depthWrite:!1,blending:qn,side:Ze})),Xt=ot.map(([V,xt,lt],vt)=>{let L=new Be,A=new Kt(Et.clone(),Bt),Z=new Kt(ut,Ot);return A.position.y=lt,Z.position.y=lt+17,L.add(A,Z),L.position.set(V,0,xt),L.visible=!dt.has(vt),d.add(L),{n:vt,x:V,y:lt,z:xt,group:L,spinner:A}});Et.dispose();let ge=(V,xt,lt)=>{if(Math.hypot(V,xt)>Rs-12||N(V,xt))return!1;for(let vt=-1;vt<=1;vt++)for(let L=-1;L<=1;L++)if((z.get(it(V+vt*20,xt+L*20,20))||[]).some(A=>Math.hypot(A.x-V,A.z-xt)<A.r+lt))return!1;return!0},gt=H_(d,{...b0[ko[e]?e:"roam"],id:ko[e]?e:"roam",ring:hi,half:Zs,spokes:Cs,free:ge,pave:D,steel:Oo,save:c,random:en(hn(o.seed+" events")),traps:st,ramp:l[0],driftMedals:[120,260,400],jumpMedals:b0[ko[e]?e:"roam"].jumpMedals||[35,50,65]}),Dt=$_(d,{spokes:Cs,near:h,free:ge,random:en(hn(o.seed+" smash")),clear:(V,xt)=>Math.hypot(V,xt)<Rs-40&&Math.hypot(V-u.x,xt-u.z)>u.r+12&&!ot.some(([lt,vt])=>Math.hypot(lt-V,vt-xt)<16)&&!gt.events.some(lt=>Math.hypot(lt.x-V,lt.z-xt)<22||lt.px!==void 0&&Math.hypot(lt.px-V,lt.pz-xt)<22)}),Lt=W_(d,{rings:o.rings,ring:hi,spokes:Cs,random:en(hn(o.seed+" traffic")),night:r},s),qt=b0[ko[e]?e:"roam"].zones,Ft=(V,xt)=>Math.abs(Math.hypot(V,xt)-hi)<20&&qt.some(([lt,vt])=>{let L=Z_(V,xt);return L>lt-.06&&L<vt+.06}),ie=C_(d,{rings:o.rings,ring:hi,spokes:Cs,half:Zs,night:r,clear:(V,xt)=>!N(V,xt)&&!Ft(V,xt)&&Math.hypot(V-u.x,xt-u.z)>u.r+4&&!st.some(lt=>Math.hypot(Math.sin(lt.a)*lt.far-V,Math.cos(lt.a)*lt.far-xt)<18)}),Vt={pos:new W,t:new W(0,0,1),r:new W(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},ne={...x},Te=new At,Ee=0,j=null,Ge=null,Me=0,Xe=null;return{id:ko[e]?e:"roam",roam:!0,S:[Vt],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:ne,biomeName:a[0],placeAt:V=>a[el(V.x,V.z)],world:d,sky:v,extra:y,wheels:Xt,found:dt,roads:U,lake:u,edge:Rs,heightAt:f,events:gt,traffic:Lt,smash:Dt,lamps:ie,night:r,weather:E,fallen:()=>Dt.count()+ie.count(),count:()=>`${dt.size}/${Xt.length} wheels, ${gt.won()}/${gt.events.length} events`,surface(V){Ee=el(V.x,V.z);let xt=Math.hypot(V.x-u.x,V.z-u.z)<u.r,lt=Le[a[Ee]];Vt.patch=xt||h(V.x,V.z).d>Zs+.5&&Math.hypot(V.x,V.z)>18,ne.grip=xt?o.lake.grip:lt.patchName==="ice"?4.2:lt.grip,ne.patchName=xt?o.lake.word:lt.patchName==="ice"?"snow":lt.patchName,ne.dust=lt.dust,ne.gravity=lt.gravity},near(V,xt){let lt=[],vt=Math.floor(V/20),L=Math.floor(xt/20);for(let A=-1;A<=1;A++)for(let Z=-1;Z<=1;Z++){let rt=z.get(`${vt+A},${L+Z}`);rt&&lt.push(...rt)}return lt.push(...Lt.solids(V,xt)),lt},nearestRoad:(V,xt)=>h(V,xt),update(V,xt,lt){let vt=lt?null:gt.update(V,xt,Lt.busy),L=Lt.update(V,xt,!lt&&!gt.line);vt=vt||L,ie.update(V,xt);let A=Dt.update(V,xt);A&&!vt&&(vt=gt.line?{nitro:A.nitro,strike:A.strike}:A);for(let rt of Xt)!dt.has(rt.n)&&Math.hypot(rt.x-V.x,rt.z-V.z)<3.2&&Math.abs(V.y+1-rt.y)<3&&(dt.add(rt.n),pt.set("wheels"+c,[...dt]),rt.group.visible=!1,vt={text:dt.size===Xt.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${dt.size}/${Xt.length}`,secs:2,tone:880});let Z=Math.round(Math.hypot(V.vx,V.vz)*3.6);for(let rt of st){let at=V.x*Math.sin(rt.a)+V.z*Math.cos(rt.a),St=Math.abs(V.x*Math.cos(rt.a)-V.z*Math.sin(rt.a));if(j&&St<Zs+1&&(j[rt.k]-rt.far)*(at-rt.far)<0&&Z>40){let Tt=pt.get("trap"+c+rt.k)||0;Z>Tt&&pt.set("trap"+c+rt.k,Z),vt=gt.record("trap"+rt.k,Z)}}if(j=st.map(rt=>V.x*Math.sin(rt.a)+V.z*Math.cos(rt.a)),V.air&&!Ge&&(Ge={x:V.x,z:V.z,t:0}),Ge&&V.air&&(Ge.t+=xt),Ge&&!V.air){let rt=Math.round(Math.hypot(V.x-Ge.x,V.z-Ge.z));if(Ge.t>.45&&rt>=5){let at=pt.get("jump"+c)||0;rt>at&&pt.set("jump"+c,rt),vt=gt.record("jump",rt)}Ge=null}return vt},moved(){j=null,Ge=null,gt.stop(),Lt.stop()},frame(V,xt,lt,vt,L){Lt.frame(V,xt,()=>!lt&&!gt.target,vt,L),Dt.frame(V),ie.frame(V),Me+=xt,E.frame(el(V.x,V.z),xt);let A=id[E.kind]||Le[a[el(V.x,V.z)]].air;A!==Xe&&(Xe=A,i(A));for(let Z of Xt)Z.spinner.rotation.y=Me*2+Z.n;for(let Z of F.values())Z.visible=Math.hypot(Z.userData.x-V.x,Z.userData.z-V.z)<430;n.fog.color.lerp(E.haze(_(Te,el(V.x,V.z))),Math.min(1,xt*1.5)),n.fog.density=E.thick(Y_)}}}var WA="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",K_=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>WA[n%32]).join(""),S0=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,w0=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],Jc="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?[sn]?|practice-[a-z0-9]{1,8}|made-[0-8][sz]?[b-df-hj-np]{6,20}",E0=["roam","roam-isles","roam-frontier"],Bo=E0.map(n=>n.slice(4)),bL=new RegExp(`^(?:${E0.join("|")})$`),SL=new RegExp(`^(?:${E0.join("|")}|${Jc})$`);var zo=40,$A=.045;function j_(n,t,e){let i=new Map,s=new W;function r(l){let c=document.createElement("div"),h=document.createElement("i"),f=document.createElement("span");c.className="tag",c.append(h,f),e.append(c);let p=new Float32Array(zo*12),u=new Float32Array(zo*16),d=[];for(let _=0;_<zo-1;_++)for(let S of[0,2]){let v=_*4+S;d.push(v,v+1,v+5,v,v+5,v+4)}let y=new be;y.setIndex(d),y.setAttribute("position",new on(p,3)),y.setAttribute("color",new on(u,4));let g=new Kt(y,new Se({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ze,fog:!1}));g.frustumCulled=!1,n.add(g);let x={tag:c,dot:h,text:f,ribbon:g,geo:y,pos:p,col:u,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let f=l.trail.at(-1);f&&Math.hypot(f.x-c.x,f.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=$A,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>zo-1&&l.trail.shift());let p=[...l.trail,c],u=new At(c.colour);for(let d=0;d<zo;d++){let y=p[Math.max(0,d-(zo-p.length))],g=Rt((d-(zo-p.length))/p.length,0,1),x=2.2,_=y.x-Math.sin(y.h)*x,S=y.z-Math.cos(y.h)*x,v=.3+g*.55,E=Math.cos(y.h)*v,M=-Math.sin(y.h)*v;l.pos.set([_-E,y.y+.75,S-M,_+E,y.y+.75,S+M,_,y.y+.45,S,_,y.y+1.15,S],d*12);for(let m=0;m<4;m++)l.col.set([u.r,u.g,u.b,g*.8],(d*4+m)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let u of i.keys())l.some(d=>d.id===u)||o(u);if(!l.length)return;t.updateMatrixWorld();let f=Math.tan(t.fov*Math.PI/360),p=[];for(let u of l){let d=i.get(u.id)||r(u.id);a(d,u,h),s.set(u.x,u.y+2.7,u.z).applyMatrix4(t.matrixWorldInverse);let y=s.z>-1,g=Math.max(1,Math.abs(s.z)),x=s.x/(g*f*t.aspect),_=y?-1:s.y/(g*f),S=y?"\u25BC ":x<-.92?"\u25C0 ":x>.92?"\u25B6 ":"";x=Rt(x,-.86,.86),_=Rt(_,innerHeight>innerWidth?-.42:-.62,.7);let v=Math.hypot(u.x-c.x,u.z-c.z),E=`${S}${u.name} ${Ts(v,v<100?1:10)}`;E!==d.said&&(d.said=E,d.text.textContent=E);let M=Math.min(innerWidth/2,E.length*3.9+20),m=innerWidth-(innerHeight>innerWidth||_>-.2?0:175),b=Rt((x+1)/2*innerWidth,M,m-M),D=(1-_)/2*innerHeight;for(let R of p)Math.abs(R.px-b)<R.half+M&&Math.abs(R.py-D)<26&&(D=R.py+(_<-.4?27:-27));p.push({px:b,py:D,half:M}),d.tag.style.transform=`translate(-50%,-100%) translate(${b.toFixed(1)}px,${D.toFixed(1)}px)`,d.dot.style.background=u.colour,d.tag.classList.toggle("hot",!!u.hot),d.tag.style.opacity=v<9&&!S?.35:1}}}}var jn={round:120,head:5,rest:3,reach:4.6,tell:2,gone:4,alone:12},dd=n=>Math.round(n*10)/10;function Q_(n,t){let e=null,i=(o,a=jn.round)=>({k:o.k,r:o.r,n:o.n,it:o.it,left:a,rest:jn.rest,times:{},told:{},late:{},missed:jn.round-a,over:0,lost:0,alone:0,wait:jn.tell}),s=o=>n({t:"tag",k:e.k,r:e.r,n:e.n,it:e.it,left:dd(Math.max(0,e.left)),go:o}),r=(o,a)=>{e.it=o,e.n++,e.rest=jn.rest,e.lost=0,e.wait=jn.tell,t("it",{id:o,by:a})};return{get on(){return!!e&&!e.over},get map(){return e?.k},get it(){return e&&!e.over?e.it:null},get left(){return e?Math.max(0,e.left):0},timeOf:o=>e?.times[o]||0,get ready(){return!!e&&e.rest<=0},begin(o,a){e=i({k:o,r:1+Math.floor(Math.random()*1e9),n:0,it:a[Math.floor(Math.random()*a.length)]}),e.rest=jn.head+1,s(!0),t("go",e)},stop(){e=null},hear(o,a,l){if(o.go)return e&&!e.over&&e.r!==o.r&&e.left>jn.round-3&&e.r>o.r?void 0:(e=i(o),e.rest=jn.head+1,t("go",e));if(!e||e.r!==o.r)return l!==o.k||e&&!e.over||o.left<3?void 0:(e=i(o,o.left),t("it",{id:o.it,joined:!0}));if(!e.over){if(o.n>e.n||o.n===e.n&&o.it<e.it){let c=e.it;e.it=o.it,e.n=o.n,e.rest=jn.rest,e.lost=0,e.wait=jn.tell,t("it",{id:o.it,by:c})}a===e.it&&Math.abs(o.left-e.left)>.7&&(e.left=o.left)}},heard({r:o,secs:a,late:l},c){e?.r===o&&(e.times[c]=a,e.told[c]=!0,l&&(e.late[c]=!0))},step(o,a,l,c){if(!e)return;if(e.over){let u=e.over;e.over+=o,u<2.5&&(e.over>=2.5||e.over>1&&(c||l.every(d=>e.told[d.id])))&&(e.over=3,t("end",this.table()));return}e.left-=o,e.rest-=o,e.times[e.it]=(e.times[e.it]||0)+o;let h=c?e.it:a,f=l.filter(u=>u.id!==h),p=l.find(u=>u.id===h);if((e.alone=f.length?0:e.alone+o)>jn.alone)return e=null,t("off");if((e.lost=l.some(u=>u.id===e.it)?0:e.lost+o)>jn.gone+(e.n?0:jn.head)&&l.length&&(r(l.map(u=>u.id).sort()[0],null),e.it===a&&s(!1)),e.it===h&&p){let u=f.map(d=>({id:d.id,d:Math.hypot(d.x-p.x,d.z-p.z),up:Math.abs(d.y-p.y)})).filter(d=>d.up<2.6).sort((d,y)=>d.d-y.d)[0];e.rest<=0&&u?.d<jn.reach?(r(u.id,h),s(!1)):(e.wait-=o)<=0&&(e.wait=jn.tell,s(!1))}if(e.left<=0&&e.alone>3)return e=null,t("off");if(e.left<=0){e.over=.001,e.told[a]=!0;let u=e.missed>jn.round/3;if(u&&(e.late[a]=!0),c)for(let d of l)e.told[d.id]=!0,e.times[d.id]=dd(e.times[d.id]||0);e.times[a]=dd(e.times[a]||0),n({t:"tagged",r:e.r,secs:e.times[a],late:u}),t("time")}},chase(o,a){if(!e||e.over||e.it!==o)return 0;let l=a.find(h=>h.id===o),c=Math.min(...a.filter(h=>h.id!==o).map(h=>l?Math.hypot(h.x-l.x,h.z-l.z):0));return Number.isFinite(c)?5+Math.min(10,Math.max(0,(c-20)/14)):0},table(){let o=Object.keys({...e.told,...e.times}).map(l=>({id:l,secs:dd(e.times[l]||0),late:!!e.late[l]})),a=Math.min(...o.filter(l=>!l.late).map(l=>l.secs));return o.map(l=>({...l,won:!l.late&&l.secs===a})).sort((l,c)=>l.late-c.late||l.secs-c.secs)}}}var XA={"Apex Annie":[50,53.5],"Dusty Miles":[47.5,52.5],"Backfire Bob":[45,51.5]},qA=13,YA=130;function tv(n,t){t.traffic.lend(!0);let e=n.map((r,o)=>({id:"bot"+o,rival:r,name:r.name,x:0,y:0,z:0,h:0,v:0,vy:0,turn:0,push:0,size:1,mood:o*2.1,scare:0,bend:0,after:"",tired:"",effort:0,ground:0}));function i(r,o,a,l,c,h){let f=o.find(y=>y.id===a),p=r.h,u=XA[r.name][a===r.id?1:0];if(a===r.id){let y=x=>Math.hypot(x.x-r.x,x.z-r.z)+x.secs*4+(x.id===r.tired?400:0),g=o.filter(x=>x.id!==r.id).map(x=>({p:x,d:y(x)})).sort((x,_)=>x.d-_.d)[0];if(g&&l&&(g.p.id!==r.after?(r.after=g.p.id,r.effort=0):(r.effort+=h)>qA&&(r.tired=r.after,r.after="")),g){let x=Math.min(1.1,Math.hypot(g.p.x-r.x,g.p.z-r.z)/60);p=Math.atan2(g.p.x+g.p.vx*x-r.x,g.p.z+g.p.vz*x-r.z)}u=l?u+c:12}else if(f&&Math.hypot(f.x-r.x,f.z-r.z)<YA){let y=Math.hypot(f.x-r.x,f.z-r.z);(r.scare-=h)<=0&&(r.scare=1.2+Math.random()*1.6,r.bend=(Math.random()-.5)*1.1),p=Math.atan2(r.x-f.x,r.z-f.z)+(r.bend||0)}else r.mood+=h*.35,u=30,p=Math.hypot(r.x,r.z)>220?Math.atan2(-r.x,-r.z)+Math.sin(r.mood)*.7:r.h+Math.sin(r.mood)*.5;let d=Math.hypot(r.x,r.z);if(d>t.edge-90){let y=Math.atan2(r.x,r.z),g=Pe(y,p);Math.abs(g)<1.9&&(p=y+(g<0?-1:1)*(1.45+Rt((d-t.edge+90)/90,0,1)*.8))}return{way:p,pace:u,hunts:a===r.id}}function s(r,o,a){let l=Math.sin(r.h),c=Math.cos(r.h),{way:h,pace:f}=a,p=Math.max(12,r.v*.8),u=[...t.near(r.x+l*18,r.z+c*18),...t.near(r.x,r.z)],d=null;for(let E of u){let M=E.x-r.x,m=E.z-r.z,b=M*l+m*c,D=M*c-m*l,R=E.r+2;b>0&&b<p&&Math.abs(D)<R&&(!d||b<d.ahead)&&(d={ahead:b,aside:D,need:R});let U=Math.hypot(M,m),k=E.r+1.1;U<k&&U>.01&&r.y<2.5&&(r.x-=M/U*(k-U),r.z-=m/U*(k-U),r.v*=Math.exp(-o*2.5))}let y=Pe(r.h,h);d&&(y=(d.aside>0?-1:1)*Math.max(.35,Math.atan2(d.need-Math.abs(d.aside),d.ahead)*2.2));let g=(a.hunts?2.5:1.7)*Math.min(1,r.v/12+.3)/(1+Math.max(0,r.v-24)*.013),x=Rt(y*4,-g,g);r.turn+=(x-r.turn)*Math.min(1,o*7),r.y<=r.ground+.1&&(r.h+=r.turn*o);let _=f*(1-Math.min(.5,Math.max(0,Math.abs(y)-(a.hunts?.4:.6))*.45));r.push=Rt((_-r.v)*3,-24,20),r.v=Math.max(0,r.v+r.push*o),r.x+=Math.sin(r.h)*r.v*o,r.z+=Math.cos(r.h)*r.v*o;let S=Math.hypot(r.x,r.z);S>t.edge-1&&(r.x*=(t.edge-1)/S,r.z*=(t.edge-1)/S);let v=r.ground;r.ground=t.heightAt(r.x,r.z),r.y>r.ground+.05?(r.vy-=24*o,r.y=Math.max(r.ground,r.y+r.vy*o)):(r.vy=Rt((r.ground-v)/o,0,14),r.y=r.ground,r.ground<v-.3&&(r.y=v+r.vy*o))}return{all:e,line(r,o){Object.assign(r,{x:Math.sin(o)*14,z:Math.cos(o)*14,h:o,v:0,y:0,vy:0,turn:0,ground:0})},step(r,o,a,l,c){for(let h=Math.min(r,.1);h>1e-4;h-=1/40){let f=Math.min(h,.025);for(let p of e)s(p,f,i(p,o,a,l,a===p.id?c(p.id):0,f))}e.forEach((h,f)=>{_0(h.rival,h,r,a===h.id&&l&&h.push>5),h.rival.car.position.y=h.y,t.traffic.beam(f,h)})},stop(){t.traffic.lend(!1)}}}var ev="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",nv=280,_r={go:.15,side:.25,turn:.06,high:.3};function T0(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(nv,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),f=n[Math.floor(h)],p=n[Math.min(n.length-1,Math.floor(h)+1)],u=h%1,d=Fe(f[0],p[0],u),y=Fe(f[1],p[1],u),g=Fe(f[2],p[2],u),x=f[3]+Pe(f[3],p[3])*u,_=1/0,S=o;for(let U=Math.max(0,o-10);U<=Math.min(i.length-1,o+45);U++){let k=(i[U].pos.x-d)**2+(i[U].pos.z-g)**2;k<_&&(_=k,S=U)}o=S;let v=i[o],E=d-v.pos.x,M=g-v.pos.z,m=E*v.r.x+M*v.r.z,b=Rt(Math.round(((o-s)*un+E*v.t.x+M*v.t.z-a)/_r.go),0,255);a+=b*_r.go;let D=y-v.pos.y-Kn(v,m)-(E*v.t.x+M*v.t.z)*ZA(i,o),R=b*65536+Rt(Math.round(m/_r.side)+32,0,63)*1024+Rt(Math.round(Pe(Math.atan2(v.t.x,v.t.z),x)/_r.turn)+16,0,31)*32+Rt(Math.round(D/_r.high),0,31);for(let U of[262144,4096,64,1])l+=ev[Math.floor(R/U)%64]}return l}var ZA=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/un:0;function A0(n,t,e){if(n.length%4||n.length<40||n.length>nv*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,f)=>h*64+ev.indexOf(f),0);o+=Math.floor(c/65536)*_r.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*_r.side,turn:(Math.floor(c/32)%32-16)*_r.turn,high:c%32*_r.high})}let a=(l,c,h)=>{let[f,p,u,d]=[c-1,c,c+1,c+2].map(y=>r[Rt(y,0,r.length-1)][l]);return p+.5*h*(u-f+h*(2*f-5*p+4*u-d+h*(3*(p-u)+d-f)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),f=Math.floor(h),p=h-f,u=Rt(s+a("gone",f,p)/un,0,i.length-1.001),d=Math.floor(u),y=u-d,g=i[d],x=i[d+1],_=Rt(a("side",f,p),-8,8),S=Math.atan2(g.t.x,g.t.z),v=E=>Fe(g.pos[E]+g.r[E]*_,x.pos[E]+x.r[E]*_,y);return[v("x"),Fe(g.pos.y,x.pos.y,y)+Kn(g,_)+Math.max(0,Fe(r[f].high,r[f+1].high,p)),v("z"),S+Pe(S,Math.atan2(x.t.x,x.t.z))*y+Fe(r[f].turn,r[f+1].turn,p)]})}var io={Plain:{need:0,look:()=>0,glsl:"0.0"},Stripes:{need:0,look:n=>Math.abs(n)>.09&&Math.abs(n)<.3?1:0,glsl:"within( abs( p.x ), .09, .3 )"},"Two-tone":{need:2,look:(n,t)=>t<.68?1:0,glsl:"1.0 - soft( p.y, .68 )"},Flash:{need:4,look:(n,t,e)=>Math.abs(n)>.55&&Math.abs(t-.7-e*.035)<.15*(1-(e+2.2)/4.8)?1:0,glsl:"soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )"},Fade:{need:6,look:(n,t,e)=>Xa.smoothstep(e,-1.2,1.7),glsl:"smoothstep( -1.2, 1.7, p.z )"},Slash:{need:9,look:(n,t,e)=>{let i=(e+t*.8+1.5)/.42;return i>0&&i<3&&i%1<.55?1:0},glsl:"within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )"},Checks:{need:12,look:(n,t,e)=>e<-.35&&(Math.floor(n/.22)+Math.floor(t/.22)+Math.floor(e/.22))%2?1:0,glsl:"( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )"}},R0=Object.keys(io),JA=`
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${R0.slice(1).map((n,t)=>`  if ( uPattern == ${t+1} ) return ${io[n].glsl};`).join(`
`)}
  return 0.0;
}
`,pd="1.5",iv=n=>n.setRGB(n.r**pd,n.g**pd,n.b**pd);function sv(n){let t={uPattern:{value:0},uSecond:{value:new At(16777215)}},e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBody;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBody = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+JA).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );
diffuseColor.rgb = pow( diffuseColor.rgb, vec3( `+pd+" ) );")},t}var rv=(n,t,e)=>{n.uPattern.value=Math.max(0,R0.indexOf(t)),n.uSecond.value.set(e)},ov=(n,t,e,i)=>io[R0[n.uPattern.value]].look(t,e,i);var KA=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float most = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
if ( most > .5 ) outgoingLight *= ( .5 + .62 * ( 1. - exp( ( .5 - most ) / .62 ) ) ) / most;
#include <opaque_fragment>`)},xd=n=>Object.assign(new xc(n),{onBeforeCompile:KA}),jA=(n,t)=>new Se({color:new At(n).multiplyScalar(t)}),av=xd({color:857638,metalness:.7,roughness:.06,clearcoat:1}),md=xd({color:14278374,metalness:1,roughness:.18}),QA=new Gi({color:1316379,metalness:.2,roughness:.6}),lv=new Gi({color:1052948,roughness:.85}),tR=jA(16773583,2.3),eR=new Gi({color:14100014,roughness:.4});function gd(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],f=Xa.clamp((t-r)/(a-r),0,1),p=a-r,u=(l-s)/Math.max(.001,a-i)*p,d=(h-o)/Math.max(.001,c-r)*p,y=f*f,g=y*f;return(2*g-3*y+1)*o+(g-2*y+f)*u+(-2*g+3*y)*l+(g-y)*d}}var Re=-2.16,rn=2.3,fv={Comet:{width:[[Re,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[rn,.8]],shoulder:[[Re,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[rn,.47]],deck:[[Re,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[rn,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Re,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[rn,.96]],shoulder:[[Re,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[rn,.72]],deck:[[Re,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[rn,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Re,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[rn,.6]],shoulder:[[Re,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[rn,.4]],deck:[[Re,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[rn,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Re,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[rn,1]],shoulder:[[Re,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[rn,.8]],deck:[[Re,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[rn,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Re,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[rn,.72]],shoulder:[[Re,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[rn,.52]],deck:[[Re,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[rn,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9},Pebble:{width:[[Re,.8],[-1.9,1.02],[-1.3,1.18],[-.7,1.16],[-.15,1.14],[.55,1.14],[1.35,1.16],[1.9,1],[rn,.74]],shoulder:[[Re,.86],[-1.9,1.02],[-1.3,1.12],[-.7,1.08],[-.15,1.04],[.55,1.02],[1.35,1.08],[1.9,.96],[rn,.74]],deck:[[Re,.94],[-1.9,1.08],[-1.3,1.16],[-.7,1.16],[-.15,1.14],[.55,1.12],[1.35,1.06],[1.9,.94],[rn,.74]],roof:[[-1.8,1.08],[-1.3,1.62],[-.6,1.94],[.1,1.94],[.75,1.62],[1.4,1.04]],from:-1.8,front:1.4,glassTail:-1.2,lift:0,wheel:.96,spokes:6,size:.8},Mammoth:{width:[[Re,1.08],[-1.9,1.1],[-1.3,1.12],[-.7,1.1],[-.15,1.08],[.55,1.08],[1.35,1.12],[1.9,1.1],[rn,1]],shoulder:[[Re,.9],[-1.9,.92],[-1.3,.94],[-.75,.95],[-.5,1.02],[.55,1.04],[1.35,1.06],[1.9,1.02],[rn,.9]],deck:[[Re,.9],[-1.9,.9],[-1.3,.9],[-.75,.92],[-.5,1.06],[.55,1.08],[1.35,1.06],[1.9,1.02],[rn,.9]],roof:[[-.62,1],[-.5,1.62],[-.1,1.76],[.35,1.72],[1.05,1.08]],from:-.62,front:1.05,glassTail:-.48,lift:.26,wheel:1.34,spokes:6}},nR=n=>({width:gd(n.width),shoulder:gd(n.shoulder),deck:gd(n.deck)}),vr=.46,il=[[1.36,.99],[-1.32,1.05]];function iR(n){let t=.32;for(let[e]of il){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,vr+Math.sqrt(s*s-i*i)))}return t}function sR({width:n,shoulder:t,deck:e},i){let s=n(i),r=iR(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function nl(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((f,p)=>{for(let u=e;u<=i;u++)r.push(n[p][u][0]*c,n[p][u][1],f)});for(let f=0;f<t.length-1;f++)if(s((t[f]+t[f+1])/2))for(let p=0;p<a-1;p++){let u=h+f*a+p,d=u+1,y=u+a,g=y+1;c>0?o.push(u,d,y,d,g,y):o.push(u,y,d,d,y,g)}}let l=new be;return l.setAttribute("position",new Zt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function cv(n,t,e){let i=new Hi([...n.map(([r,o])=>new wt(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new wt(-r,o))]),s=new wo(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function hv(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new Ye().compose(new W(i,s,r),new Bi().setFromEuler(new Yi(o,a,l)),new W(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,eo(e)]))}}}var fe=(n,t,e)=>new In(n,t,e),Un=(n,t,e=16,i=n)=>new li(n,i,t,e),rR={};function oR(n){let t=fv[n],e=nR(t),{width:i,deck:s}=e,r=hv(),o=[];for(let M=0;M<=72;M++)o.push(Re+(rn-Re)*M/72);let a=o.map(M=>sR(e,M));r.add("trim",nl(a,o,0,3)),r.add("paint",nl(a,o,3,9)),r.add("paint",cv(a[0],Re,!1)),r.add("paint",cv(a.at(-1),rn,!0));let l=gd(t.roof),c=[];for(let M=0;M<=40;M++)c.push(t.from+(t.front-t.from)*M/40);let h=c.map(M=>{let m=l(M),b=s(M)-.02,D=Math.max(0,m-b),R=Math.min(1,D/.5);return[[.86-.06*R,b],[.84-.26*R,b+D*.9],[(.84-.26*R)*.86,b+D*.975],[0,b+D]]});r.add("glass",nl(h,c,0,1)),r.add("paint",nl(h,c,1,2));let f=t.front-.72;r.add("paint",nl(h,c,2,3,M=>M>t.glassTail&&M<f)),r.add("glass",nl(h,c,2,3,M=>M<=t.glassTail||M>=f));for(let M of[-1,1]){let m=Math.max(t.glassTail+.1,-.62),b=s(m);r.add("paint",fe(.05,l(m)-b,.11),M*.71,(l(m)+b)/2-.02,m,0,0,M*.42);for(let D of[-.62,.62])r.add("trim",fe(.012,.42,.018),M*(i(D)+.003),.66,D,0,0,M*-.04);r.add("chrome",fe(.03,.03,.16),M*(i(-.42)+.005),.78,-.42)}let p=i(2.2),u=s(rn)-.43;if(r.add("trim",fe(p*1.85,.05,.24),0,.29,2.2),r.add("trim",fe(p*1.1,.1+u*.7,.05),0,.38+u*.3,2.31),n==="Pebble"){for(let M of[-1,1])r.add("chrome",Un(.2,.1,20),M*.56,.82,2.14,Math.PI/2-.12),r.add("head",Un(.155,.1,20),M*.56,.825,2.16,Math.PI/2-.12);r.add("chrome",fe(.5,.03,.03),0,.62,2.32),r.add("chrome",fe(.38,.03,.03),0,.54,2.32)}else if(["Badger","Thumper","Mammoth"].includes(n)){r.add("trim",fe(p*1.8,.2,.04),0,s(rn)-.13,2.3);for(let M of n!=="Thumper"?[-.66,.66]:[-.76,-.5,.5,.76])r.add("chrome",Un(.115,.05,18),M,s(rn)-.13,2.32,Math.PI/2),r.add("head",Un(.09,.05,18),M,s(rn)-.13,2.335,Math.PI/2);for(let M of[-.2,-.13,-.06])r.add("chrome",fe(.74,.014,.03),0,s(rn)+M,2.325)}else if(n==="Wisp")r.add("head",fe(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let M of[-.54,.54])r.add("trim",fe(.56,.04,.24),M*p/.85,s(2.04)+.012,2.04,.36,M>0?.14:-.14),r.add("head",fe(.46,.045,.085),M*p/.85,s(2.07)+.032,2.07,.36,M>0?.14:-.14);for(let M of[-1,1]){if(r.add("trim",fe(.12,.1,1.5),M*1,.33,0),n==="Comet"||n==="Arrow")for(let D=0;D<3;D++)r.add("trim",fe(.05,.035,.5),M*(i(-.9)-.06+D*.012),.56+D*.085,-.9,.12);let m=s(t.front-.28)+.1,b=i(t.front-.28);r.add("trim",fe(.2,.035,.05),M*(b-.14),m-.03,t.front-.28),r.add("paint",fe(.14,.085,.1),M*b,m,t.front-.28,0,M*.2)}let d=i(Re),y=s(Re)-.16;if(r.add("trim",fe(d*1.8,.26,.05),0,y-.02,Re-.015),n==="Badger"||n==="Pebble")for(let M of[-1,1])for(let m of[0,.15])r.add("brake",Un(.075,.05,16),M*(d-.2),y-.08+m,Re-.04,Math.PI/2);else if(n==="Thumper")for(let M of[-1,1])for(let m=0;m<3;m++)r.add("brake",fe(.15,.16,.04),M*(d-.2-m*.2),y,Re-.045);else{if(r.add("brake",fe(d*1.67,.085,.04),0,y+.02,Re-.045),n==="Comet")for(let M of[-.72,.72])r.add("brake",fe(.3,.05,.04),M,y-.08,Re-.045);if(n==="Arrow")for(let M of[-1,1])r.add("brake",Un(.07,.05,16),M*.62,y-.1,Re-.04,Math.PI/2)}r.add("chrome",fe(.44,.12,.02),0,y-.085,Re-.05),r.add("trim",fe(.34,.05,.02),0,y-.085,Re-.055),r.add("trim",fe(1.7,.14,.3),0,.36,Re+.08,-.25);for(let M of[-.24,0,.24])r.add("trim",fe(.035,.13,.36),M,.31,Re);for(let M of[-.55,.55])r.add("chrome",Un(.095,.2),M,.47,Re-.04,Math.PI/2),r.add("trim",Un(.068,.02),M,.47,Re-.145,Math.PI/2);for(let[M,m]of il)for(let b of[-1,1])r.add("trim",Un(.25,.04,20),b*(m+.08),vr,M,0,0,Math.PI/2),r.add("caliper",fe(.07,.14,.2),b*(m+.125),vr+.15,M);if(n==="Comet"){let M=new Hi;M.moveTo(-.22,0),M.quadraticCurveTo(.02,.09,.22,.02),M.quadraticCurveTo(0,-.02,-.22,0);let m=new cr(M,{depth:2.08,bevelEnabled:!1,curveSegments:6});m.translate(0,0,-1.04),m.rotateY(-Math.PI/2),r.add("paint",m,0,1.27,-1.93,-.08);for(let b of[-1,1])r.add("trim",fe(.05,.2,.46),b*1.05,1.3,-1.93),r.add("trim",fe(.07,.3,.16),b*.66,1.11,-1.89,-.2);for(let b=0;b<5;b++)r.add("trim",fe(.9,.03,.06),0,s(-1.34-b*.12)+.03,-1.34-b*.12)}else if(n==="Badger"){r.add("paint",fe(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",fe(1,.05,.09),0,1.57,.02);for(let m of[-.36,-.12,.12,.36])r.add("trim",fe(.19,.14,.09),m,1.65,.02),r.add("head",fe(.14,.09,.02),m,1.65,.07);for(let m of[-1,1])r.add("trim",fe(.36,.32,.04),m*1.02,.3,-1.92);let M=new Xn(.62,.055,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[m]of il)for(let b of[-1,1])r.add("trim",M,b*(i(m)-.01),vr-.02,m)}else if(n==="Thumper"){let M=(m,b,D)=>{for(let R of[-1,1])for(let U=0;U<16;U++){let k=m+(b-m)*U/16,F=m+(b-m)*(U+1)/16,z=D(k),J=D(F);r.add("trim",fe(.2,.012,Math.hypot(F-k,J-z)+.012),R*.2,(z+J)/2+.034,(k+F)/2,-Math.atan2(J-z,F-k))}};M(t.front,rn-.06,s),M(t.glassTail,f,m=>l(m)-.03),r.add("paint",fe(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",fe(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",fe(2,.07,.26),0,s(Re)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",fe(1.7,.045,.3),0,1.16,-2,-.1);for(let M of[-1,1])r.add("paint",fe(.045,.32,.3),M*.84,1.02,-1.98,-.15),r.add("trim",fe(.03,.1,1.1),M*(i(1.36)-.02),.4,.55)}else if(n==="Pebble"){for(let M of[-1,1])r.add("chrome",fe(.04,.04,.9),M*.42,1.98,-.3);for(let M of[-.62,0])r.add("chrome",fe(.88,.03,.04),0,2,M);r.add("caliper",fe(.66,.22,.44),0,2.12,-.32);for(let M of[-1,1])r.add("trim",fe(.05,.235,.455),M*.2,2.12,-.32);r.add("trim",Un(.012,.7,6),.6,1.75,-1.4,-.3),r.add("head",new as(.055,1),.6,2.1,-1.51)}else if(n==="Mammoth"){for(let m of[-1,1])r.add("paint",fe(.1,.34,1.5),m*1.03,1.05,-1.38),r.add("trim",fe(.13,.04,1.52),m*1.03,1.235,-1.38);r.add("paint",fe(2,.34,.09),0,1.05,-2.1),r.add("trim",fe(1.94,.03,1.42),0,.925,-1.38);for(let m of[-1,1])r.add("trim",Un(.05,.72,10),m*.82,1.52,-.86),r.add("trim",Un(.045,.95,10),m*.82,1.45,-1.18,.72);r.add("trim",Un(.05,1.7,10),0,1.86,-.86,0,0,Math.PI/2);for(let m of[-.54,-.18,.18,.54])r.add("trim",Un(.12,.1,14),m,1.98,-.86,Math.PI/2),r.add("head",Un(.095,.1,14),m,1.98,-.84,Math.PI/2);for(let m of[-.42,.42])r.add("chrome",Un(.04,.62,10),m,.62,2.44);for(let m of[.4,.66,.92])r.add("chrome",Un(.04,m>.9?.9:1.5,10),0,m,2.45,0,0,Math.PI/2);r.add("trim",Un(.05,.95,10),1,1.42,.78),r.add("trim",fe(.13,.13,.16),1,1.9,.82);let M=new Xn(.64,.07,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[m]of il)for(let b of[-1,1])r.add("trim",M,b*(i(m)-.01),vr-.02,m);r.add("caliper",Un(.3,.16,16),-.35,1.03,-1.5),r.add("rubber",new Xn(.36,.14,8,18),-.35,1.06,-1.5,Math.PI/2)}else{let M=new Hi;M.moveTo(-.5,0),M.lineTo(.45,0),M.lineTo(-.4,.42),M.lineTo(-.55,.4);let m=new cr(M,{depth:.05,bevelEnabled:!1});m.translate(0,0,-.025),m.rotateY(-Math.PI/2);for(let b of[-1,1])r.add("paint",m,b*.9,.96,-1.65),r.add("paint",Un(.04,.75,12,.2),b*.42,1.02,-1.45,-Math.PI/2+.2)}let g=[[.27,-.2],[.4,-.22],[.455,-.17],[vr,-.08],[vr,.08],[.455,.17],[.4,.22],[.27,.2]].map(([M,m])=>new wt(M,m)),x=new mc(g,24);x.rotateZ(Math.PI/2);let _=hv(),S=t.spokes,v=new Xn(.29,.035,8,24);v.rotateY(Math.PI/2);for(let M of[-1,1]){_.add("rim",v,M*.19);for(let m=0;m<S*2;m++){let b=(Math.floor(m/2)/S+(m%2?.2:-.2)/S)*Math.PI*2;_.add("rim",fe(.035,.27,.15/S+.006),M*.19,Math.cos(b)*.15,Math.sin(b)*.15,b)}_.add("rim",Un(.085,.05,12),M*.2,0,0,0,0,Math.PI/2)}let E=(M,m)=>{let b=new Xr(M,m,12,1,!0);return b.translate(0,m/2,0),b.rotateX(-Math.PI/2),b};return{lamp:y,body:r.merged(),tyre:x,rim:_.merged().rim,flameOuter:E(.2,2),flameInner:E(.11,1.1)}}var dv=(n,t)=>new Se({color:new At(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:qn,depthWrite:!1,side:Ze}),aR=dv(16738836,1.15),lR=dv(3120383,1.25),cR=new Pi({map:ls(),color:16722462,transparent:!0,opacity:0,blending:qn,depthWrite:!1});function C0(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=xd({color:t,metalness:.75,roughness:.24,envMap:md.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var uv=85,hR=new Mi({vertexColors:!0});function uR(n,t,e,i){let s=i.uSecond.value,r=new At,o={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462,caliper:14100014,rubber:1052948},a=[],l=new At,c=(f,p,u=0,d=0,y=0,g=1)=>{let x=f.index?f.toNonIndexed():f.clone(),_=x.attributes.position.count,S=new Float32Array(_*3);l.set(p);for(let v=0;v<_;v++)l.toArray(S,v*3);if(p===e)for(let v=0,E=x.attributes.position;v<_;v++)iv(r.copy(l).lerp(s,ov(i,E.getX(v),E.getY(v),E.getZ(v)))).toArray(S,v*3);x.deleteAttribute("uv"),x.scale(g,g,g),x.translate(u,d,y),x.setAttribute("color",new on(S,3)),a.push(x)};for(let[f,p]of Object.entries(n.body))o[f]!==void 0&&c(p,o[f],0,t.lift,0);for(let[f,p]of il)for(let u of[-1,1]){let d=[u*p,vr*t.wheel,f,t.wheel];c(n.tyre,1052948,...d),c(n.rim,13225430,...d)}let h=new Kt(eo(a).scale(t.size||1,t.size||1,t.size||1),hR);return h.castShadow=!0,h.visible=!1,a.forEach(f=>f.dispose()),h}function I0(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?uv-10:uv);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function Kc(n,t,e="Plain",i=16777215){let s=n.userData;if(s.skin.color.set(t),rv(s.art,e,i),s.far){s.far.geometry.dispose(),s.far.removeFromParent(),s.far=null,s.body.visible=!0;for(let r of s.wheels)r.hub.visible=!0}}function Js(n=15659509,t=!1,e="Comet"){let i=fv[e],s=rR[e]||=oR(e),r=new Be,o=new Be,a=i.size||1;r.add(o);let l=new Be;l.position.y=i.lift,l.scale.setScalar(a),o.add(l),r.rotation.order="YXZ";let c=xd({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),h=sv(c),f=new Gi({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),p={paint:c,trim:QA,glass:av,chrome:md,head:tR,brake:f,caliper:eR,rubber:lv};for(let[x,_]of Object.entries(s.body)){let S=new Kt(_,p[x]);S.castShadow=x==="paint"||x==="trim",S.receiveShadow=x==="paint",l.add(S)}let u=[],d=[];for(let[x,_]of il)for(let S of[-1,1]){let v=new Be,E=new Be;v.position.set(S*_*a,vr*i.wheel*a,x*a),v.scale.setScalar(i.wheel*a),v.add(E);let M=new Kt(s.tyre,lv);M.castShadow=!0;let m=new Kt(s.rim,md);d.push(m),E.add(M,m),r.add(v),u.push({hub:v,spin:E,front:x>0})}let y=[];for(let x of[-.55,.55]){let _=new Be;_.position.set(x,.47,Re-.14),_.visible=!1,_.add(new Kt(s.flameOuter,aR),new Kt(s.flameInner,lR)),l.add(_),y.push(_)}let g=new zi(cR.clone());if(g.position.set(0,s.lamp,Re-.12),g.scale.set(2.6,.7,1),g.visible=!1,l.add(g),t){let x=new Se({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(_=>{_.isMesh&&(_.material=x,_.castShadow=_.receiveShadow=!1)})}return r.userData={art:h,makeFar:()=>uR(s,i,c.color,h),body:o,wheels:u,rims:d,flames:y,halo:g,skin:c,brake:f,shiny:[c,av,md]},r}var Is={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}},Pebble:{about:"Tiny bubble car: nitro fills faster, lower top speed",top:-3,accel:1.16,grip:1.12,loose:1,fill:1.4,need:{medals:7,wheels:18}},Mammoth:{about:"Monster pickup: barriers barely slow it down",top:-1,accel:1.06,grip:.96,loose:1.4,tough:!0,need:{medals:11,wheels:32}}},Ho={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},yd={Bronze:1,Silver:2,Gold:3},Go=()=>{let n=pt.get("tour");return n&&typeof n=="object"?n:{}},pv=(n,t)=>{let e=yd[n]||0;e>(pt.get("rank")||0)&&pt.set("rank",e);let i=Go();t.startsWith("tour-")&&e>(i[t]||0)&&pt.set("tour",{...i,[t]:e})},mv=n=>yd[n]||0,P0=n=>Object.keys(yd).find(t=>yd[t]===n)||"",fR=()=>Bo.reduce((n,t)=>n+(pt.get("wheels"+t)?.length||0),0),L0=n=>{let t=Is[n].need;if(!t)return!0;let e=Object.values(Go());return fR()>=t.wheels||t.medal&&(pt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},gv=n=>{let t=Is[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var D0=[{name:"Apex Annie",medal:"Gold",ease:1.07,body:"Arrow",paint:15906852,art:"Flash",second:2303534,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",ease:1.18,body:"Thumper",paint:10135480,art:"Stripes",second:2572395,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",ease:1.36,body:"Badger",paint:13201727,art:"Two-tone",second:15853264,top:50,corner:40,accel:13,lane:0}];function xv(n){return D0.map(t=>{let e=Js(t.paint,!1,t.body);return Kc(e,t.paint,t.art,t.second),n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function dR({S:n,start:t,finish:e}){let i=n.reduce((s,r)=>s+Math.min(1,Math.abs(r.curve)/.02),0)/n.length;return(e-t)*un/(53.5+17*i)}function yv(n,t){let{S:e,start:i,finish:s}=t,r=dR(t);for(let o of n){let a=t.biome.slick?.5+t.biome.slick/2:1,l=e.map(f=>Math.min(o.top,Math.sqrt(o.corner*a/Math.max(Math.abs(f.curve),1e-4))));for(let f=l.length-2;f>=0;f--)l[f]=Math.min(l[f],Math.sqrt(l[f+1]**2+44*un));l[i]=0;for(let f=i+1;f<l.length;f++)l[f]=Math.min(l[f],Math.sqrt(l[f-1]**2+2*o.accel*un));o.times=new Array(e.length).fill(0);for(let f=i+1;f<e.length;f++)o.times[f]=o.times[f-1]+un/Math.max(3,(l[f]+l[f-1])/2);let c=r*o.ease/o.times[s],h=l.map(f=>f/c);o.times=o.times.map(f=>f*c),o.finishTime=o.times[s],mR(o,t,h,a/c/c)}}var pR={Gold:.955,Silver:.985,Bronze:1.035};function _v(n,t,e){let i=n.find(r=>r.medal==="Bronze").finishTime,s=Math.min(t*i,e?e*1.03:1/0);for(let r of n)r.form=Math.min(1,r.finishTime/(s*pR[r.medal]))}var _d=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function mR(n,t,e,i){let{S:s}=t,r=s.length,o=_d(s.map((u,d)=>Rt(n.lane*(1-Math.min(1,n.times[d]/6)*.6)+u.curve*180,-5.5,5.5)),3);for(let u of t.hazards){let d=o[u.i]>=u.off?1:-1,y=3.2;if(Math.abs(o[u.i]-u.off)>y)continue;let g=Math.abs(u.off+d*y)<6?u.off+d*y:u.off-d*y;for(let x=-30;x<=22;x++){let _=u.i+x;if(_<0||_>=r)continue;let S=Rt(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[_]=Fe(o[_],g,S*S*(3-2*S))}}let a=s.map((u,d)=>[u.pos.x+u.r.x*o[d],u.pos.z+u.r.z*o[d]]),l=a.map((u,d)=>{let y=a[Math.min(d,r-2)],g=a[Math.min(d,r-2)+1];return Math.atan2(g[0]-y[0],g[1]-y[1])}),c=_d(l.map((u,d)=>d?Pe(l[d-1],u)/un:0),3),h=_d(c.map((u,d)=>Math.sign(u)*.34*Rt((e[d]*e[d]*Math.abs(u)/(n.corner*i)-.62)/.3,0,1)),5),f=_d(e.map((u,d)=>d<r-1?(e[d+1]**2-u*u)/(2*un):0),2),p=[];for(let u=1;u<r-1;u++)s[u].lift-s[u+1].lift>1&&p.push({at:n.times[u],y:s[u].y,up:(s[u].y-s[u-1].y)/un*e[u]});n.plan={line:o,h:l,bend:c,slip:h,push:f,v:e,jumps:p,pull:t.biome.gravity||30}}function vd(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=Rt((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1,h.out=0;else if(h.out){let f=h.plan.line[h.i],p=f+h.dodge<0?-6:6;h.out+=e,h.chasing=!1,h.clock+=e*Math.max(0,1-h.out/2.4)*(h.form||1),h.dodge+=(p-f-h.dodge)*Math.min(1,e*1.6)}else{let f=(h.i-i)*un,p=Math.sign(f)*Rt((Math.abs(f)-30)/1500,0,.06);h.clock+=e*(1-p*a)*(h.form||1),h.chasing=p*a<-.02;let u=0,d=h.plan.line[h.i];for(let y of s?[c,...n]:[]){let g=y===c?y.side:y.plan.line[y.i]+y.dodge,x=d+h.dodge-g;y!==h&&Math.abs(h.i-y.i)*un<5.5&&Math.abs(x)<2.7&&(u+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=Rt(h.dodge+(u?u*5:-h.dodge*.8)*e,-6-d,6-d)}jc(h,t)}}function jc(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=g=>Fe(g[s],g[s+1],c),c=Rt((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,f=n.car.userData;n.x=Fe(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Fe(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v)*(n.out?Math.max(0,1-n.out/2.4):1):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let p=Fe(r.y,o.lift<r.lift-1?r.y:o.y,c)+Kn(r,h),u=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/un;n.air=!1;for(let g of a.jumps){let x=i-g.at,_=g.y+g.up*x-a.pull/2*x*x;x>0&&x<4&&_>p&&(p=_,u=(g.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,p,n.z);let d=a.h[s]+Pe(a.h[s],a.h[s+1])*c,y=l(a.bend);n.car.rotation.set(-Math.atan(u),d+n.slip,n.air?0:Math.atan(r.bank)),f.body.rotation.z=Rt(n.v*n.v*y/42,-1,1)*.085,f.body.rotation.x=-Rt(n.push/36,-1,1)*.065,n.braking=n.push<-7,f.brake.emissiveIntensity=n.braking?3.4:2,f.halo.visible=n.braking;for(let g of f.wheels)g.spin.rotation.x=i*40,g.front&&(g.hub.rotation.y=Rt(y*9-n.slip*1.1,-.5,.5))}var Ls=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"},{name:"Moonlight Cup",emoji:"\u{1F319}",tracks:[8,10,13,18],how:"n",prize:"Navy"}],Ps="week",th=2;function Qc(n=new Date){let t=new Date(n.getFullYear(),n.getMonth(),n.getDate()-(n.getDay()+6)%7);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}var N0=null;function bd(n=Qc()){if(N0?.week===n)return N0;let t=en(hn("week "+n)),e=en(hn("week nights "+n)),i=[0,1,2,3,4,5,6,7,8],s=[];for(;s.length<3;)s.push($c(i.splice(Math.floor(t()*i.length),1)[0],t()<.25?"s":n>"2026-12-28"&&e()<.3?"z":"",nd(t)));return N0={name:"Cup of the Week",emoji:"\u{1F4C5}",week:n,tracks:s}}var Vo=n=>n.k===Ps?bd(n.week):Ls[n.k],eh={Relaxed:.93,Normal:1,Expert:1.05},vv=[10,7,5,3],Wo="You",U0=(n,t)=>({k:n,...n===Ps&&{week:Qc()},level:t,race:0,points:Object.fromEntries([Wo,...D0.map(e=>e.name)].map(e=>[e,0])),last:[]}),Sd=n=>n.k===Ps?Vo(n).tracks[n.race]:`tour-${Ls[n.k].tracks[n.race]}${Ls[n.k].how||""}`,sl=n=>n.race>=Vo(n).tracks.length,gR={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function Mv(n,t){let[e,i]=gR[t.medal],s=en(hn(`cup ${n.k}${n.week||""} ${n.race} ${t.name}`))();return(e+(i-e)*s)*eh[n.level]}function bv(n,t){t.forEach((e,i)=>{n.points[e]+=vv[i]}),n.last=t,n.race++,pt.set("cupNow",sl(n)?null:n)}var O0=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:vv[n.last.indexOf(t)]||0})),$o=()=>{let n=pt.get("cups");return n&&typeof n=="object"?n:{}};function Sv(n,t){if(n.k===Ps){let s=wv(),r=t===1&&s.place!==1;return n.week<s.week?!1:(pt.set("week",{week:n.week,place:Math.min(t,s.week===n.week&&s.place||9),won:s.won+(r?1:0)}),r)}let e=$o(),i=Ls[n.k].name;t<(e[i]||9)&&pt.set("cups",{...e,[i]:t})}function wv(){let n=pt.get("week"),t=Number.isInteger(n?.won)&&n.won>0?n.won:0;return n?.week===Qc()?{week:n.week,place:n.place,won:t}:{week:Qc(),place:0,won:t}}function wd(){let n=pt.get("cupNow"),t=n&&(Ls[n.k]||n.k===Ps&&n.week===Qc())&&eh[n.level]&&U0(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||sl(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var Md={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function Ev(n){let t=$o(),e=wd(),i=wv(),s=r=>["1st","2nd","3rd","4th"][r-1];return[[Ps,bd()],...Ls.entries()].map(([r,o])=>{let a=document.createElement("button"),l=document.createElement("strong"),c=document.createElement("span"),h=document.createElement("small");l.textContent=`${o.emoji} ${o.name}`,c.textContent=r===Ps?o.tracks.map(d=>{let y=us(d);return`${No(y).emoji} ${y.name}${y.night?" \u{1F319}":""}`}).join(", "):o.tracks.map(d=>`${(o.how==="s"?s0(Dn[d-1][1]):Le[Dn[d-1][1]]).emoji} ${Dn[d-1][0]}`).join(", ");let f=t[o.name],p=f?`${Md[f]||""} Best: ${s(f)}`:`Win it for ${o.prize} paint`,u=`${i.place?`${Md[i.place]||""} This week: ${s(i.place)}`:`New tracks every Monday. Win it for ${th} stars`}${i.won?`. Weeks won: ${i.won}`:""}`;return h.textContent=e?.k===r?`Continue: race ${e.race+1} of ${o.tracks.length}`:r===Ps?u:p,a.type="button",a.className="cuppick"+(r===Ps?" week":""),a.append(l," ",c," ",h),a.onclick=()=>n(r),a})}var Tv=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],xR=[14723374,12174550,12154431];function Av(n){let t=null,e=0,i=new W;function s(){t=new Be,Tv.slice(0,3).forEach(({x:o,h:a},l)=>{Si(3.7,a,5.6,1778227,o,a/2,0,t),Si(3.8,.12,5.7,xR[l],o,a-.04,0,t);let c=to(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:f,car:p},u)=>{let{x:d,h:y,z:g=0}=Tv[u],x=new W(d,y+.02,g).applyAxisAngle(new W(0,1,0),c).add(t.position);f?h={x:x.x,y:x.y,z:x.z,h:c}:(p.position.copy(x),p.rotation.set(0,c,0),p.visible=!0,r(p.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var nh=20,Ed=["TV","Chase","Low","Above","Free"],Rv=["roadside","low","roadside","above","front","roadside","chase","circle"],Pv=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],Cv=10,Iv=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function Lv(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,f=0,p=0,u=0,d=new W,y=new W;function g(v,E,M){let m=Math.max(0,E),b=1/0;for(let D=m;D<=Math.min(t.n,M);D++){let R=t.S[D].pos,U=(R.x-v[0])**2+(R.z-v[2])**2;U<b&&(b=U,m=D)}return m}let x=(v,E=v.i)=>{let M=t.S[E];return(v.x-M.pos.x)*M.r.x+(v.z-M.pos.z)*M.r.z};function _(v){let E=n.position,M=g([E.x,0,E.z],v.i-10,v.i+10),m=t.S[M],b=x(E,M),D=b-Rt(b,-le-.3,le+.3);E.x-=m.r.x*D,E.z-=m.r.z*D,E.y=Math.max(E.y,m.y+Kn(m,b)+.5)}function S(v,E,M){h-=M;let m=c==="roadside"&&v.i>u&&Math.hypot(d.x-v.x,d.z-v.z)>46;if(h>0&&!m)return c;let b=D=>t.S.slice(v.i,v.i+D).some(R=>R.tunnel);if(c=Rv[l++%Rv.length],h=4.2+l*7%5*.4,f=v.h,c==="roadside"){let D=v.i+Math.round(Rt(E*1.5,24,88)/un),R=l%4<2?1:-1,U=0,k=0;for(let F=0;F<24&&!k;F++){let z=D+(F>>1)*2,J=F%2?-R:R;!t.beside.some(([it,et,Y])=>et===J&&Math.abs(it-z)<=Y)&&!t.S.slice(Math.max(0,z-30),z+4).some(it=>it.lift)&&(U=z,k=J)}if(!k||U>t.n-3||b(U-v.i+14))c="low";else{let F=t.S[U],z=k*(le+2.6);d.set(F.pos.x+F.r.x*z,F.pos.y+Kn(F,z)+1.8+l%3*.9,F.pos.z+F.r.z*z),u=U,h=7}}else(c==="above"||c==="circle")&&b(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/nh)},load(v){({track:t,path:e,tape:i=null,hits:s=[]}=v),l=0,this.seek(0)},seek(v){r=Rt(v,0,this.length),a=0,h=0;let E=Math.floor(r*nh);o=i?i[E][0]:g(e[E],0,t.n)},play(v){return this.paused?!1:r>=this.length?(a+=v)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+v*this.speed),!1)},pose(v,E){let M=Math.min(e.length-2,Math.floor(r*nh)),m=Rt(r*nh-M,0,1),b=Y=>e[Rt(Y,0,e.length-1)],[D,R,U,k]=[M-1,M,M+1,M+2].map(b),F=Math.hypot(U[0]-R[0],U[2]-R[2])>12;v.x=F?R[0]:Iv(D[0],R[0],U[0],k[0],m),v.z=F?R[2]:Iv(D[2],R[2],U[2],k[2],m),v.y=F?R[1]:Fe(R[1],U[1],m),v.h=R[3]+Pe(R[3],U[3])*m;let z=r>=this.length||F?0:nh;if(v.vx=(U[0]-R[0])*z,v.vz=(U[2]-R[2])*z,v.vy=(U[1]-R[1])*z,!i)return v.i=o=g(R,o-2,o+12),v.drifting=v.air=!1,v.boost=v.steer=v.charge=0,null;let J=i[M],it=i[M+1]||J,et=Y=>Fe(J[Y],it[Y],m);return v.i=J[0],v.drifting=!!J[1],v.boost=J[2],v.air=!!J[3],v.steer=et(4),v.charge=J[5],v.lead=et(6),E.roll=et(7),E.pitch=et(8),E.y=et(9),v.drifting&&(v.h-=v.steer*.2),J.slice(Cv).map((Y,T)=>et(Cv+T))},hitsSoFar:()=>s.filter(v=>v.at<=r),film(v,E){let M=Math.hypot(v.vx,v.vz),m=n.aspect<1?1.35:1;f+=Pe(f,v.h)*(1-Math.exp(-7*E)),p+=E*.3;let b=(U,k,F)=>n.position.set(v.x+Math.sin(U)*k*m,v.y+F,v.z+Math.cos(U)*k*m),D=50;y.set(v.x,v.y+.8,v.z);let R=this.shot==="TV"?S(v,M,E):this.shot.toLowerCase();if(R==="roadside")n.position.copy(d),D=Rt(Math.atan(5.5*m/Math.max(4,d.distanceTo(y)))*115,12,62);else if(R==="chase")b(f+Math.PI,7.4,2.7),y.y+=.5,D=62;else if(R==="low")b(f+Math.PI*(x(v)>0?1.2:.8),5,.75),y.x+=Math.sin(v.h)*3,y.z+=Math.cos(v.h)*3,D=66;else if(R==="front")b(f+.35,6.4,1.3),D=56;else if(R==="above")b(f+Math.PI*.85,19,15),D=44;else if(R==="circle")b(p,9.5,2.6),D=52;else{let{yaw:U,up:k,far:F}=this.free,z=Math.cos(k)*F;n.position.set(v.x+Math.sin(U)*z,v.y+.7+Math.sin(k)*F,v.z+Math.cos(U)*z)}["chase","low","front","circle"].includes(R)&&_(v),n.lookAt(y),n.fov=D,n.updateProjectionMatrix()}}}async function Dv(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)return"The photo could not be made.";let f=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[f]}))try{return await navigator.share({files:[f]}),""}catch(u){if(u.name==="AbortError")return""}let p=document.createElement("a");return p.href=URL.createObjectURL(h),p.download=e,p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),1e4),"Photo saved to your downloads."}var rl={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},Nv=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,Uv=()=>Object.fromEntries(Object.entries(rl).map(([n,[,t]])=>[n,[...t]])),Qi=Uv();{let n=pt.get("keys");n&&Object.keys(rl).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>Nv.test(e)))&&(Qi=Object.fromEntries(Object.keys(rl).map(t=>[t,n[t].slice(0,2)])))}var Td=n=>Object.keys(Qi).find(t=>Qi[t].includes(n));function Ov(n,t){if(!Nv.test(t))return!1;let e=Qi[n][0],i=Td(t);return i===n?Qi[n].sort((s,r)=>(r===t)-(s===t)):(i&&(Qi[i]=Qi[i].filter(s=>s!==t),Qi[i].length||(Qi[i]=[e])),Qi[n][0]=t),pt.set("keys",Qi),!0}function Fv(){Qi=Uv(),pt.drop(n=>n==="keys")}var kv=null,Bv=async()=>{try{kv=await navigator.keyboard?.getLayoutMap?.()}catch{}},F0={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},yR=n=>(!F0[n]||F0[n].length===1&&!n.startsWith("Arrow"))&&kv?.get(n)?.toUpperCase()||F0[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),si=n=>[...new Set(Qi[n].map(yR))];var Hv="BOOTSPRINT1.",Mr=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,Ad=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},ol=(n,t,e=()=>!1)=>{let i={...Ad(n)};for(let[s,r]of Object.entries(Ad(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&Mr(r)&&(i[s]=Mr(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},k0=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),al={tour:ol,drifts:ol,stats:ol,eventWins:ol,cups:(n,t)=>ol(n,t,()=>!0),week:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.week)||!Mr(t.won)||!Mr(t.place)?n:{...!n||t.week>n.week||t.week===n.week&&t.place&&t.place<(n.place||9)?{week:t.week,place:t.place}:{week:n.week,place:n.place},won:Math.max(n?.won||0,t.won)},made:(n,t)=>k0(n,t,e=>typeof e=="string"&&!!ws(e)).slice(0,8),badges:(n,t)=>k0(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!Mr(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of Bo)al["events"+n]=(t,e)=>ol(t,e,i=>i.startsWith("trial")),al["wheels"+n]=(t,e)=>k0(t,e,i=>Number.isInteger(i)&&i>=0&&i<24);for(let n of["rank",...Bo.flatMap(t=>["jump"+t,...[0,1,2].map(e=>"trap"+t+e)])])al[n]=(t,e)=>Mr(e)?Mr(t)?Math.max(t,e):e:t;var _R=new RegExp(`^(?:${Jc})$`);async function Gv(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var zv=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},vR=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function Vv(){let n={best:{}};for(let e in al){let i=pt.get(e);i!==null&&(n[e]=i)}for(let e of pt.names())if(e.startsWith("best4.")&&!e.includes("practice")){let i=pt.get(e);Mr(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return Hv+(typeof CompressionStream=="function"?"z"+zv(await Gv(t,new CompressionStream("deflate-raw"))):"p"+zv(t))}async function Wv(n){let t=new RegExp(`${Hv.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=vR(t[2]);if(t[1]==="z"&&(s=await Gv(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=Ad(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}for(let s in al)if(e[s]!==void 0&&e[s]!==null){let r=al[s](pt.get(s),e[s]);r!=null&&pt.set(s,r)}let i=0;for(let[s,r]of Object.entries(Ad(e.best)).slice(0,1e3)){if(!_R.test(s)||!Array.isArray(r)||!r.every(Mr)||r[0]<12||r.length>8)continue;let o=pt.get("best4."+s);o&&o.time<=r[0]||(pt.set("best4."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var MR=100,bR=5,B0=55,$v=60,z0=n=>({id:n,score:0,chain:0,metres:0,gap:0,far:0,top:0}),ll=n=>Math.min(bR,1+Math.floor(n.metres/MR));function Xv(n,t,e){let i=Math.hypot(t.vx,t.vz),s=t.i>=n.far-2;n.far=Math.max(n.far,t.i),t.drifting&&!t.air?(s&&(n.chain+=Math.sin(Rt(Math.abs(t.lead),0,1.2))*i*e*10*Rt(i/50,.4,1.2),n.metres+=i*e),n.gap=0):n.chain&&!t.air&&(n.gap+=Math.max(5,i)*e)}function qv(n){let t=Math.round(n.chain*ll(n));return n.score+=t,n.top=Math.max(n.top,t),n.chain=n.metres=n.gap=0,t>=$v?t:0}function Yv(n){let t=Math.round(n.chain*ll(n));return n.chain=n.metres=n.gap=0,t>=$v?t:0}var cl=[["Gold",9e3],["Silver",5500],["Bronze",2500]],ih=n=>cl.find(([,t])=>n>=t)?.[0]||"",hl=()=>{let n=pt.get("drifts");return n&&typeof n=="object"?n:{}};function Zv(n){let t=hl();n.score>(t[n.id]||0)&&pt.set("drifts",{...t,[n.id]:n.score})}var kn=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),Kv=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,ui=()=>Kv(new Date),SR=()=>{let n=new Date;return n.setDate(n.getDate()-1),Kv(n)};function H0(){let n=pt.get("streak");return n&&(n.day===ui()||n.day===SR())?n.n|0:0}function jv(){let n=pt.get("streak");if(n?.day===ui())return n.n|0;let t=H0()+1;return pt.set("streak",{day:ui(),n:t}),t}function Qv(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function G0(n){let t=new RegExp(`^#race=(${Jc}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t?.[1].startsWith("made-")&&!ws(t[1])?null:t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function ul(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function t1(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var Xo={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},Jv=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function e1({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:f}){let p=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":/n$/.test(t)?", night":""}`:t.startsWith("made-")?" built track":" practice",u=[`\u{1F525} ${Jv(l,"drift boost")}`,c?`\u{1F4A5} ${Jv(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+p,`${i} ${e}`,`${Xo[r||""]} ${kn(s)}, ${o} place`,a.map(d=>Xo[d]).join(""),u.join("  "),f&&`Beat my time: ${f}`].filter(Boolean).join(`
`)}var o1=n=>{let t=pt.get(n);return t&&typeof t=="object"?t:{}},fl=o1("stats"),Rd=o1("goals"),dl=!1;function Cd(){let n=ui();return Rd.day!==n&&(Rd={day:n,n:{},done:[]}),Rd}var V0=!1,W0=n=>{V0=n};function Ve(n,t=1){if(V0)return;let e=Cd();fl[n]=(fl[n]||0)+t,e.n[n]=(e.n[n]||0)+t,dl=!0}function Ks(n,t){if(V0)return;let e=Cd();t>(fl[n]||0)&&(fl[n]=t,dl=!0),t>(e.n[n]||0)&&(e.n[n]=t,dl=!0)}function Sr(){!dl||Sr.off||(dl=!1,pt.set("stats",fl),pt.set("goals",Rd))}function $0(){dl=!1,Sr.off=!0}var ve=n=>fl[n]||0,br=n=>n===1?"":"s",n1=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${br(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${br(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${br(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${br(n)}`,[1,2]],["km",n=>`Drive ${Fo(n)}`,[6,9,15]],["roamKm",n=>`Drive ${Fo(n)} in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${br(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${br(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${br(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${br(n)} in free roam`,[1,2]],...Object.entries(Le).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${br(e)} in ${t.label}`,[1,2]])];function Id(){let n=Cd(),t=en(hn("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[s,r,o]=n1[Math.floor(t()*n1.length)];e.some(a=>a[0]===s)||e.push([s,r,o[Math.floor(t()*o.length)]])}let i=(s,r)=>{let o=Math.min(r,n.n[s]||0);return/km$/i.test(s)?`${ji(o).split(" ")[0]} of ${Fo(r)}`:`${Math.floor(o*10)/10} of ${r}`};return e.map(([s,r,o],a)=>({text:r(o),far:i(s,o),n:o,have:Math.min(o,n.n[s]||0),done:n.done.includes(a)}))}function X0(){let n=Id().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)Cd().done.push(t.i),Ve("stars");return n.length&&Sr(),n}var qo=()=>Math.floor(ve("stars")),i1=()=>Bo.reduce((n,t)=>n+(pt.get("wheels"+t)?.length||0),0),sh=(n,t=1)=>Object.entries(Go()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,s1=()=>Object.values($o()).filter(n=>n===1).length,r1=n=>Fo(Math.floor(n)),wR=[["\u{1F3C1}","First Finish","Finish a race",()=>ve("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>ve("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>ve("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>ve("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>ve("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>ve("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>ve("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>ve("passed"),100],["\u{1F680}","Flat Out",()=>`Reach ${yr(285)}`,()=>ve("top"),285,yr],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>ve("clean"),10],["\u{1F6E3}\uFE0F","Road Trip",()=>`Drive ${Fo(500)}`,()=>ve("km"),500,r1],["\u{1F949}","Medal Wall",`Win a medal on all ${Dn.length} tracks`,()=>sh(""),Dn.length],["\u{1F947}","Golden",`Win gold on all ${Dn.length} tracks`,()=>sh("",3),Dn.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>sh("s$"),7],["\u{1F989}","Night Owl","Win medals on 7 night tracks",()=>sh("n$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>sh("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",s1,1],["\u{1F451}","Clean Sweep",`Win all ${Ls.length} cups`,s1,Ls.length],["\u{1F6DE}","Explorer","Find 48 gold wheels in the open maps",i1,48],["\u{1F5FA}\uFE0F","Open Road","Win medals in 20 events in the open maps",()=>Object.keys(pt.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>ve("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>ve("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>ve("duels"),10],["\u{1F3B3}","Strike","Knock over all 10 pins in one go in an open map",()=>ve("strike"),1],["\u{1F528}","Wrecking Ball","Knock over 300 things in the open maps",()=>ve("smash"),300],["\u{1F3C3}","Long Haul",()=>`Drive ${Fo(15)} in one marathon`,()=>ve("marathonKm"),15,r1],["\u{1F94A}","Last One Standing","Win 5 rounds in one knockout",()=>ve("knockRounds"),5],["\u{1F32A}\uFE0F","Slide Show","Win a drift medal on 6 tracks",()=>Object.values(hl()).filter(ih).length,6],["\u{1F3D7}\uFE0F","Road Builder","Finish a track built from pieces",()=>ve("built"),1],["\u{1F3F7}\uFE0F","Untouchable","Win a game of tag",()=>ve("tagWins"),1],["\u{1F6F8}","Pathfinder","Find all 72 gold wheels in the open maps",i1,72]],rh=()=>wR.map(([n,t,e,i,s,r=Math.floor])=>({far:s===1?"":` (${String(r(Math.min(s,i()))).split(" ")[0]} of ${r(s)})`,icon:n,name:t,how:e.call?e():e,n:s,have:Math.min(s,i()),won:i()>=s}));function q0(){let n=pt.get("badges")||[],t=rh().filter(e=>e.won&&!n.includes(e.name));return t.length&&pt.set("badges",[...n,...t.map(e=>e.name)]),t}function a1(){let n=[...pt.get("made")||[],...bd().tracks];pt.drop(i=>/^best4\.practice-/.test(i)||/^best4\.made-/.test(i)&&!n.includes(i.slice(6)));let t=new Date;t.setDate(t.getDate()-14);let e=t.toISOString().slice(0,10);for(let i of pt.names())if(/^best4\.\d{4}-/.test(i)&&i.slice(6)<e){let s=pt.get(i);s?.path&&pt.set(i,{time:s.time,splits:s.splits})}}var ER={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},oh=[56,20,56],l1={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},TR=l1.rain.drops,AR=120,Y0=30,Z0=1400;function c1(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(T,P)=>{let N=Math.random()*Math.PI*2,H=4+Math.random()*7;i.set([Math.cos(N)*H,Math.sin(N)*H*.65,P],T*3)};for(let T=0;T<70;T++)r(T,-5-Math.random()*40);let o=new be;o.setAttribute("position",new on(s,3));let a=new Vr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new bo(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:AR},()=>{let T=new zi(new Pi({map:ls(),transparent:!0,depthWrite:!1}));return T.visible=!1,n.add(T),{m:T,life:0,max:1,v:new W,grow:0,alpha:1}}),h=new $n(.38,1);h.rotateX(-Math.PI/2);let f=new vi(h,new Se({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Z0);f.frustumCulled=!1,f.count=0,n.add(f);let p=[null,null],u=new tn,d=new W,y=new Float32Array(Y0*6),g=new be;g.setAttribute("position",new on(y,3));let x=new bo(g,new Vr({color:new At(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:qn}));x.frustumCulled=!1,n.add(x);let _=Array.from({length:Y0},()=>({p:new W,v:new W,life:0})),S=0,v=0,E=0,M=420,m=Float32Array.from({length:M*4},()=>Math.random()),b=new Float32Array(M*3),D=new be;D.setAttribute("position",new on(b,3));let R=new ar({map:ls(),transparent:!0,depthWrite:!1,opacity:.85}),U=new Wr(D,R);U.frustumCulled=!1,U.visible=!1,n.add(U);let k=null,F=0,z=new Float32Array(TR*6),J=new be;J.setAttribute("position",new on(z,3));let it=new bo(J,new Vr({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));it.frustumCulled=!1,it.visible=!1,n.add(it);let et=null,Y=(T,P)=>(T%P+P)%P;return{air(T){if(et=l1[T]||null,et&&it.material.color.set(et.color).multiplyScalar(et.bright),k=ER[T]||null,!k)return;let[P,N,,,H,nt]=k;R.color.set(P).multiplyScalar(nt?2:1),R.size=N*2,R.blending=nt?qn:Kr,R.needsUpdate=!0,D.setDrawRange(0,H)},drift(T,P,N,H){if(it.visible=!!et&&N,F+=T,it.visible){let{box:ut,up:Et,speed:Bt,drift:Ot,tail:Xt}=et,ge=Math.floor(et.drops*(H?.4:1)),gt=[P.x,P.y+Et,P.z];J.setDrawRange(0,ge*2);for(let Dt=0;Dt<ge;Dt++){let Lt=m[Dt*2%m.length],qt=m[(Dt*2+1)%m.length],Ft=m[Dt*3%m.length],ie=Bt*(1+Lt*.32),Vt=[Lt*97*ut[0]/44+F*Ot[0],qt*61*ut[1]/22-F*ie,Ft*83*ut[2]/44+F*Ot[1]];for(let ne=0;ne<3;ne++)Vt[ne]=gt[ne]+Y(Vt[ne]-gt[ne],ut[ne])-ut[ne]/2;z.set([Vt[0],Vt[1],Vt[2],Vt[0]+Xt[0],Vt[1]+Xt[1],Vt[2]+Xt[2]],Dt*6)}J.attributes.position.needsUpdate=!0}if(U.visible=!!k&&N,!U.visible)return;let[,,nt,q,st,,dt=0]=k,ot=[P.x,P.y+2,P.z];for(let ut=0;ut<st;ut++){let Et=m[ut*4],Bt=m[ut*4+1],Ot=m[ut*4+2],Xt=.7+m[ut*4+3]*.6,ge=[Et*oh[0]+F*dt*Xt+Math.sin(F*Xt+Et*40)*q,Bt*oh[1]-F*nt*Xt,Ot*oh[2]+Math.cos(F*Xt*.8+Ot*40)*q];for(let gt=0;gt<3;gt++)b[ut*3+gt]=ot[gt]+Y(ge[gt]-ot[gt],oh[gt])-oh[gt]/2}D.attributes.position.needsUpdate=!0},puff(T,P,N,H,nt=0,q=1,st=0,dt=.7,ot=2,ut=.6,Et=.65){let Bt=c[S++%c.length];Bt.m.position.set(T,P,N),Bt.m.scale.setScalar(ut),Bt.m.material.color.set(H),Bt.m.visible=!0,Bt.v.set(nt,q,st),Bt.life=Bt.max=dt,Bt.grow=ot,Bt.alpha=Et},mark(T,P,N,H){d.set(P,N+.06,H);let nt=p[T];if(!nt||nt.distanceTo(d)>6){p[T]=d.clone();return}let q=nt.distanceTo(d);q<.7||(u.position.copy(nt).lerp(d,.5),u.lookAt(d),u.scale.set(1,1,q*1.05),u.updateMatrix(),f.setMatrixAt(v++%Z0,u.matrix),f.count=Math.min(v,Z0),f.instanceMatrix.needsUpdate=!0,nt.copy(d))},lift(){p[0]=p[1]=null},spark(T,P,N,H,nt){let q=_[E++%Y0];q.p.set(T,P,N),q.v.set(H+(Math.random()-.5)*9,2+Math.random()*5,nt+(Math.random()-.5)*9),q.life=.25+Math.random()*.3},clear(){c.forEach(T=>{T.life=0,T.m.visible=!1}),_.forEach(T=>T.life=0),v=f.count=0,this.lift()},streak(T,P,N){if(a.opacity=N,l.visible=N>.01,!!l.visible){for(let H=0;H<70;H++){i[H*3+2]+=P*T*1.4,i[H*3+2]>-3&&r(H,-35-Math.random()*10);let nt=i[H*3],q=i[H*3+1],st=i[H*3+2];s.set([nt,q,st,nt,q,st-P*.06],H*6)}o.attributes.position.needsUpdate=!0}},update(T){for(let P of c)P.life<=0||(P.life-=T,P.m.position.addScaledVector(P.v,T),P.m.scale.addScalar(P.grow*T),P.m.material.opacity=Math.max(0,P.life/P.max)*P.alpha,P.m.visible=P.life>0);_.forEach((P,N)=>{P.life>0&&(P.life-=T,P.v.y-=22*T,P.p.addScaledVector(P.v,T));let H=P.life>0?.025:0;y.set([P.p.x,P.p.y,P.p.z,P.p.x-P.v.x*H,P.p.y-P.v.y*H,P.p.z-P.v.z*H],N*6)}),g.attributes.position.needsUpdate=!0}}}function h1(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,f=(u,d,y,g)=>{t.save(),t.translate(u,d),t.rotate(-y),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+g.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function p(u,d,y){let g=S=>i/2-(S-u.x)*h,x=S=>s/2-(S-u.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(g(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[S,v]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=S,t.strokeStyle=v;for(let E of c.roads)t.beginPath(),E.forEach(([M,m],b)=>b?t.lineTo(g(M),x(m)):t.moveTo(g(M),x(m))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(g(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let S of c.events.events){let v=g(S.px??S.x),E=x(S.pz??S.z);if(t.lineWidth=2.4,S.kind==="trial"&&v>-5&&v<i+5&&E>-5&&E<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(v,E,5,0,Math.PI*2),t.stroke()),S.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let M=0;M<=8;M++){let m=S.from+(S.to-S.from)*M/8;t.lineTo(g(Math.sin(m)*S.r),x(Math.cos(m)*S.r))}t.stroke()}}t.fillStyle="#ffffff";for(let S of c.smash.sites){let v=g(S.x),E=x(S.z);v>0&&v<i&&E>0&&E<s&&t.fillRect(v-2,E-2,4,4)}let _=c.events.target;_&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Rt(g(_.x),7,i-7),Rt(x(_.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let S of c.wheels)if(!c.found.has(S.n)){let v=Rt(g(S.x),5,i-5),E=Rt(x(S.z),5,s-5),M=v===g(S.x)&&E===x(S.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(v,E,M?3.6:2,0,Math.PI*2),t.fill()}for(let S of y){let v=Rt(g(S.x),9,i-9),E=Rt(x(S.z),9,s-9);t.fillStyle="#"+S.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(v,E,5,0,Math.PI*2),t.fill(),t.stroke(),S.hot&&(t.strokeStyle="#ff3b4e",t.lineWidth=3,t.beginPath(),t.arc(v,E,8,0,Math.PI*2),t.stroke())}f(i/2,s/2,u.h,d)}return{load(u){if(c=u.roam?u:null,c)return;let d=u.S.slice(u.start,u.finish).map(b=>b.pos),y=d.map(b=>b.x),g=d.map(b=>b.z),x=Math.min(...y),_=Math.max(...y),S=Math.min(...g),v=Math.max(...g),E=Math.min((i-r*2)/Math.max(1,_-x),(s-r*2)/Math.max(1,v-S));a=b=>i/2-(b.x-(x+_)/2)*E,l=b=>s/2-(b.z-(S+v)/2)*E;let M=e.getContext("2d");M.setTransform(o,0,0,o,0,0),M.clearRect(0,0,i,s),M.lineJoin=M.lineCap="round";for(let[b,D]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])M.lineWidth=b,M.strokeStyle=D,M.beginPath(),d.forEach((R,U)=>U?M.lineTo(a(R),l(R)):M.moveTo(a(R),l(R))),M.stroke();let m=d.at(-1);M.fillStyle="#ffd21f",M.fillRect(a(m)-5,l(m)-3,10,6)},draw(u,d,y){if(c)return p(u,y,d);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let g of d)t.beginPath(),t.arc(a(g),l(g),4.5,0,Math.PI*2),t.fillStyle="#"+g.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();f(a(u),l(u),u.h,y)}}}var We,$i,pl,lh,ch,hh,J0,K0,j0,uh,Q0,tg,eg,ng,ig,fh,dh,Pd,Ni={muted:!!pt.get("muted"),volume:Rt(pt.get("volume")??.7,0,1)};function Ld(n){Object.assign(Ni,n),pt.set("muted",Ni.muted),pt.set("volume",Ni.volume),$i&&($i.gain.value=Ni.muted?0:Ni.volume*1.4)}var Bn=(n,t,...e)=>{let i=n==="gain"?We.createGain():We.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},ah=()=>{let n=We.createBufferSource();return n.buffer=pl,n.loop=!0,n.start(),n};function Dd(){if(We)return void(We.state==="suspended"&&We.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;We=new n,$i=Bn("gain",{}),$i.connect(We.destination),Ld({}),hh=Bn("lowpass",{frequency:600}),J0=Bn("gain",{gain:0}),hh.connect(J0).connect($i),lh=We.createOscillator(),lh.type="sawtooth",lh.connect(hh),lh.start(),ch=We.createOscillator(),ch.type="square";let t=Bn("gain",{gain:.35});ch.connect(t).connect(hh),ch.start(),fh=We.createOscillator(),fh.type="sawtooth",dh=Bn("gain",{gain:0}),Pd=We.createStereoPanner?.(),fh.connect(Bn("lowpass",{frequency:900})).connect(dh),(Pd?dh.connect(Pd):dh).connect($i),fh.start(),pl=We.createBuffer(1,We.sampleRate,We.sampleRate);let e=pl.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;K0=Bn("bandpass",{frequency:1250,Q:14}),j0=Bn("bandpass",{frequency:2100,Q:18}),uh=Bn("gain",{gain:0}),ah().connect(K0).connect(uh),ah().connect(j0).connect(uh),uh.connect($i),Q0=Bn("gain",{gain:0}),ah().connect(Bn("highpass",{frequency:2600})).connect(Q0).connect($i),eg=Bn("bandpass",{frequency:500,Q:.7}),tg=Bn("gain",{gain:0}),ah().connect(eg).connect(tg).connect($i),ig=Bn("bandpass",{frequency:2400,Q:.4}),ng=Bn("gain",{gain:0}),ah().connect(ig).connect(ng).connect($i)}var u1=()=>({ac:We,master:$i,noise:pl,silent:Ni.muted||!Ni.volume});function de(n,t=.15,e=.08){if(!We||Ni.muted)return;let i=We.createOscillator(),s=Bn("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,We.currentTime),s.gain.exponentialRampToValueAtTime(.001,We.currentTime+t),i.connect(s).connect($i),i.start(),i.stop(We.currentTime+t)}function f1(){if(!We||Ni.muted)return;let n=We.currentTime,t=We.createBufferSource(),e=Bn("bandpass",{Q:1.3}),i=Bn("gain",{gain:0});t.buffer=pl,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect($i),t.start(n),t.stop(n+.95)}function d1(n=1){if(!We||Ni.muted)return;let t=We.currentTime,e=We.createBufferSource(),i=Bn("lowpass",{frequency:700+Math.random()*900}),s=Bn("gain",{gain:0});e.buffer=pl,e.playbackRate.value=.6+Math.random()*.5,s.gain.setValueAtTime(Math.min(.5,.16+n*.05),t),s.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(i).connect(s).connect($i),e.start(t,Math.random()*.5),e.stop(t+.25)}function Nd(n,t=99,e=0,i=0,s=0){if(!We)return;let r=We.currentTime,{gear:o,rpm:a}=cd(i*3.6);fh.frequency.setTargetAtTime((50+a*128+o*6)*Rt(1+s/160,.75,1.3),r,.05),dh.gain.setTargetAtTime(n?.085*Rt(1-t/38,0,1)**2:0,r,.06),Pd?.pan.setTargetAtTime(Rt(e,-1,1)*.8,r,.06)}function p1(n,t){We&&(ig.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,We.currentTime,.1),ng.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,We.currentTime,.15))}function Ud(n,t=0,e=0,i=!1,s=!1){if(!We)return;n||Nd(!1);let r=We.currentTime,o=(h,f,p=.04)=>h.setTargetAtTime(f,r,p),{gear:a,rpm:l}=cd(t*3.6),c=42+l*118+a*6+(i?22:0);o(lh.frequency,c),o(ch.frequency,c*.5),o(hh.frequency,380+l*900),o(J0.gain,n?.04+l*.02:0),o(K0.frequency,1150+e*250+Math.random()*120),o(j0.frequency,2e3+Math.random()*220),o(uh.gain,n?e*.5:0,.05),o(Q0.gain,n&&s?.07:0,.02),o(eg.frequency,400+t*10),o(tg.gain,n?i?.09:t*6e-4:0,.08)}var ph=[0,2,3,5,7,8,10],m1=[0,2,4,5,7,9,11],g1=[0,2,3,5,7,9,10],Od={woods:{bpm:124,key:45,scale:ph,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:g1,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:ph,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:m1,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:ph,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:m1,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:ph,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:g1,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:ph,chords:[0,6,3,4],warm:1,swing:.12}},RR=n=>440*2**((n-69)/12);function og(n,t,e){let i=(g,x)=>{let _=n.createGain();return _.gain.value=g,x&&_.connect(x),_},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(g,x,_,S,v,E,M,m=0,b=0,D=.006)=>{let R=n.createOscillator(),U=n.createBiquadFilter(),k=i(0);if(R.type=g,R.frequency.value=x,R.detune.value=b,U.type="lowpass",U.Q.value=1.2,U.frequency.automationRate="k-rate",U.frequency.setValueAtTime(E,_),U.frequency.exponentialRampToValueAtTime(Math.max(90,E*.35),_+S),k.gain.setValueAtTime(1e-4,_),k.gain.linearRampToValueAtTime(v,_+D),k.gain.setValueAtTime(v,_+Math.max(D,S*.55)),k.gain.exponentialRampToValueAtTime(1e-4,_+S),R.connect(U).connect(k).connect(M),m){let F=i(m,a);k.connect(F)}R.start(_),R.stop(_+S+.02)},f=(g,x,_,S,v)=>{let E=n.createBufferSource(),M=n.createBiquadFilter(),m=i(0);E.buffer=e,M.type=S,M.frequency.value=v,m.gain.setValueAtTime(_,g),m.gain.exponentialRampToValueAtTime(1e-4,g+x),E.connect(M).connect(m).connect(o),E.start(g,g*7.3%.5),E.stop(g+x+.02)},p=(g,x)=>{let _=n.createOscillator(),S=i(0);_.frequency.setValueAtTime(150,g),_.frequency.exponentialRampToValueAtTime(46,g+.11),S.gain.setValueAtTime(x,g),S.gain.exponentialRampToValueAtTime(1e-4,g+.24),_.connect(S).connect(o),_.start(g),_.stop(g+.26),r.gain.setValueAtTime(.5,g),r.gain.linearRampToValueAtTime(1,g+.2)},u=null,d="";function y(g){let x=en(hn("tune "+g)),_=()=>{let E=2+Math.floor(x()*4);return Array.from({length:16},(M,m)=>x()>(m%4===0?.85:m%2===0?.5:.14)?null:(E=Rt(E+Math.floor(x()*5)-2,0,9),E))},[S,v]=[_(),_()];u=[S,S,v,S],d=g,u.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(g,x,_,S,v){S!==d&&y(S);let E=Od[_]||Od.woods,M=60/E.bpm,m=g%16,b=Math.floor(g/16),D=E.chords[b%4];a.delayTime.setValueAtTime(M*.75,x),m%2&&(x+=E.swing*M/4);let R=(F,z=0)=>RR(E.key+12*z+E.scale[(F%7+7)%7]+12*Math.floor(F/7)),U=[0,2,4,5,7,9,11];if(m===0)for(let F of[0,2,4])for(let z of[-7,7])h("sawtooth",R(D+F,1),x,M*3.95,.022,620*E.warm+v*700,r,0,z,.12);(v>.1||m%2===0)&&h("square",R(D+[0,2,4,7][u.picks[m]],2),x,M*.3,v>.1?.024:.016,(900+v*1500)*E.warm,r,.5),v>.1&&(m%2===0&&h("sawtooth",R(D,m%8===6?1:0),x,M*.42,.1,340+v*260,r),f(x,m%4===2?.09:.03,m%4===2?.05:.022,"highpass",8200)),v>.3&&(m%4===0&&p(x,.42),m%8===4&&(f(x,.15,.12,"bandpass",1900),f(x,.06,.06,"highpass",4200)),b%4===3&&m>12&&f(x,.08,.04+(m-12)*.02,"bandpass",1500));let k=u[b%4][m];if(v>.6&&k!==null&&b%8<4+(v>.85?4:0)){let F=R(D+U[k%7]%7+(k>6?7:0),2);h("triangle",F,x,M*.85,.06,2600,s,.45),h("sawtooth",F,x,M*.7,.014,1900*E.warm,s,.3,6)}},beat:g=>60/(Od[g]||Od.woods).bpm/4}}var Yo={volume:Rt(pt.get("music")??.5,0,1)},Fd=null,kd=null,ml=null,sg=0,gl=0,rg={place:"woods",seed:"",heat:0,muffled:!1};function ag(n){Yo.volume=Rt(n,0,1),pt.set("music",Yo.volume),kd&&(kd.gain.value=Yo.volume*1.1)}function x1(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=u1();if(s){if(Fd||(ml=s.createBiquadFilter(),ml.type="lowpass",ml.frequency.value=12e3,kd=s.createGain(),ml.connect(kd).connect(r),Fd=og(s,ml,o),ag(Yo.volume)),rg.muffled!==i&&ml.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),rg.place!==n&&(sg=Math.ceil(sg/16)*16),rg={place:n,seed:t,heat:e,muffled:i},a||!Yo.volume||document.hidden||s.state!=="running"){gl=0;return}for(gl<s.currentTime&&(gl=s.currentTime+.05);gl<s.currentTime+.2;)Fd.step(sg++,gl,n,t,e),gl+=Fd.beat(n)}}function y1(n){let t=pt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${si("gas").join(" or ")} just before GO`,drift:`Tap ${si("drift")[0]}${l?` or ${si("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${si("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,C("#tip").textContent=o?i[o]:"",C("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:f}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&f&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,pt.set("learned2",t))},hide:()=>r("")}}var Zo=[{title:"Speed up",keys:()=>`Hold ${si("gas").join(" or ")} to accelerate.`,touch:"Hold Gas to accelerate.",pad:"Hold the right trigger to accelerate.",auto:"Your car accelerates by itself. Just steer.",need:n=>n.speed>24},{title:"Steer",keys:()=>`Steer left with ${si("left").join(" or ")} and right with ${si("right").join(" or ")}. Try both.`,touch:"Slide your thumb on the arrows, left and right. Try both.",pad:"Push the left stick left and right. Try both.",need:(n,t)=>t.left>.4&&t.right>.4},{title:"Drift",keys:()=>`Steer and hold ${si("drift")[0]}. The back of the car slides out.`,touch:"Steer and hold Drift. The back of the car slides out.",pad:"Steer and hold X. The back of the car slides out.",help:()=>`Go faster than ${yr(80)} first, and keep steering the same way.`,need:(n,t)=>t.drift>.5},{title:"Drift boost",all:"Drift until your smoke turns blue, then let go of the steering for a boost.",help:"Keep steering into the slide for a full second before you let go.",need:(n,t)=>t.boost>0},{title:"Nitro",keys:()=>`Drifting fills the nitro bar. It is full now: press ${si("nitro")[0]}.`,touch:"Drifting fills the nitro bar. It is full now: tap Nitro.",pad:"Drifting fills the nitro bar. It is full now: press LB or RB.",begin:n=>{n.nitro=1},need:(n,t)=>t.nitro>0},{title:"Back on track",keys:()=>`Stuck or facing the wrong way? Press ${si("reset")[0]}. Try it now.`,touch:"Stuck or facing the wrong way? Tap \u21BA. Try it now.",pad:"Stuck or facing the wrong way? Press Y. Try it now.",need:(n,t)=>t.reset>0}],CR=14,IR=1.3;function _1({done:n,over:t}){let e=-1,i=null,s=0,r="",o=l=>{let c=Zo[e],h=c.all||l.auto&&c.auto||c[l.pad?"pad":l.touch?"touch":"keys"];return typeof h=="function"?h():h},a=l=>{e++,i={left:0,right:0,drift:0,boost:0,nitro:0,reset:0,secs:0},Zo[e]?.begin?.(l)};return{get at(){return e},steps:Zo.length,did(l){i&&i[l]++},update(l,c,h,f){if(e<0&&a(h),e>=Zo.length)return;if(s>0)if((s-=l)<=0){if(a(h),e>=Zo.length)return t()}else return;i.secs+=l,c.steer>.3&&(i.left+=l),c.steer<-.3&&(i.right+=l),c.drifting&&(i.drift+=l);let p=Zo[e],u=p.need(c,i)&&i.secs>1.2,d=u?"Nice!":o(f)+(p.help&&i.secs>CR?" "+(p.help.call?p.help():p.help):"");d!==r&&(r=d,C("#lesson").className=u?"good":"",C("#lessonStep").textContent=`${e+1} of ${Zo.length}: ${p.title}`,C("#lessonText").textContent=d),u&&(s=IR,n(e))}}}var PR=8,v1=Object.keys(Le).slice(0,9),M1=[["#buildDay",""],["#buildNight","z"],["#buildStorm","s"]],LR={ramp:"#ff8a3d",tunnel:"#9fb0d0",patch:"#c08a55"};function lg(n,t,{wide:e=5,extras:i=!0,room:s=16}={}){let r=n.getContext("2d"),o=n.width,a=n.height,l=[{x:0,y:0,z:i?0:40},{x:0,y:0,z:70},...ed(t).out],c=l.map(v=>v.x),h=l.map(v=>v.z),f=Math.min(...c),p=Math.max(...c),u=Math.min(...h),d=Math.max(...h),y=Math.min((o-s*2)/Math.max(p-f,1),(a-s*2)/Math.max(d-u,1),i?.5:.2),g=v=>o/2-(v.x-(f+p)/2)*y,x=v=>a/2-(v.z-(u+d)/2)*y,_=(v,E,M,m)=>{r.lineWidth=M,r.strokeStyle=m,r.beginPath(),r.moveTo(g(l[v]),x(l[v]));for(let b=v;b<E;b++){let[D,R,U,k]=[l[Math.max(0,b-1)],l[b],l[b+1],l[Math.min(l.length-1,b+2)]];r.bezierCurveTo(g(R)+(g(U)-g(D))/6,x(R)+(x(U)-x(D))/6,g(U)-(g(k)-g(R))/6,x(U)-(x(k)-x(R))/6,g(U),x(U))}r.stroke()};r.clearRect(0,0,o,a),r.lineJoin=r.lineCap="round";let S=l.length-1;_(0,S,e+6,"rgba(8,11,20,.8)"),_(0,S,e,"#ffffff"),i&&([...t].forEach((v,E)=>{let M=LR[cs[v].has];M&&_(1+E*3,4+E*3,e,M)}),t.length&&_(S-3,S,e,"#ffd21f"),r.fillStyle="#5ad27a",r.beginPath(),r.arc(g(l[0]),x(l[0]),e+1,0,7),r.fill())}function b1({race:n,best:t}){let e=String(pt.get("draft")||"").split("."),i=[...e[2]||""].filter((h,f,p)=>cs[h]&&!ja(p.slice(0,f),h)),s=Math.min(8,Math.max(0,Math.floor(+e[0])||0)),r=["s","z"].includes(e[1])?e[1]:"",o=()=>(pt.get("made")||[]).filter(h=>typeof h=="string"&&ws(h)),a=Object.entries(cs).map(([h,f])=>{let p=document.createElement("button"),u=document.createElement("span"),d;return f.icon?(d=document.createElement("i"),d.textContent=f.icon):(d=document.createElement("canvas"),d.width=d.height=64,lg(d,h,{wide:7,extras:!1,room:9})),d.ariaHidden="true",u.textContent=f.name,p.type="button",p.append(d,u),p.onclick=()=>{let y=ja(i,h);if(y){C("#buildInfo").textContent=y;return}i.push(h),l()},[h,p]});C("#pieceList").replaceChildren(...a.map(([,h])=>h)),C("#buildPlace").append(...v1.map((h,f)=>new Option(`${Le[h].emoji} ${Le[h].label}`,f)));function l(){pt.set("draft",`${s}.${r}.${i.join("")}`),C("#buildPlace").value=s;for(let[u,d]of M1)C(u).ariaPressed=String(d===r);lg(C("#buildMap"),i.join(""));let h=b_-i.length,f=(i.length*186+230)/1e3;C("#buildMap").ariaLabel=i.length?`Map of your track: ${i.map(u=>cs[u].name.toLowerCase()).join(", ")}`:"Map of your track, still empty",C("#buildInfo").textContent=h>0?`${i.length?"":"Start with any piece. "}${h} more piece${h===1?"":"s"} and you can race it.`:`${us($c(s,r,i)).name}: ${ji(f)}, ${i.length} of ${Qm} pieces.`;for(let[u,d]of a)d.ariaDisabled=String(!!ja(i,u));C("#buildGo").disabled=h>0,C("#buildUndo").disabled=C("#buildClear").disabled=!i.length;let p=o();C("#madeHead").hidden=C("#madeNote").hidden=!p.length,C("#madeList").replaceChildren(...p.map(u=>{let{pieces:d}=ws(u),y=us(u),g=document.createElement("button"),x=document.createElement("canvas"),_=document.createElement("span"),S=document.createElement("small");return x.width=x.height=96,x.ariaHidden="true",lg(x,d,{wide:4,room:10}),_.textContent=`${Le[y.place].emoji} ${y.name}`,S.textContent=t(u)||"Not finished yet",g.type="button",g.className="trackpick",g.append(x,_," ",S),g.onclick=()=>{c(u),C("#buildGo").focus()},g}))}function c(h){let f=ws(h);f&&(s=f.place,r=f.sky,i=[...f.pieces],l())}C("#buildPlace").onchange=h=>{s=+h.target.value,l()};for(let[h,f]of M1)C(h).onclick=()=>{r=f,l()};return C("#buildUndo").onclick=()=>{i.pop(),l(),i.length||a[0][1].focus()},C("#buildClear").onclick=()=>{i=[],l(),a[0][1].focus()},C("#buildLuck").onclick=()=>{i=nd(),s=Math.floor(Math.random()*v1.length),l()},C("#buildGo").onclick=()=>n($c(s,r,i)),{refresh:l,edit:c,offer(h){h.querySelector("optgroup")?.remove();let f=o();if(!f.length)return;let p=document.createElement("optgroup");p.label="Built tracks",h.append(p),p.append(...f.map(u=>{let d=us(u);return new Option(`${Le[d.place].emoji} ${d.name}${d.storm?", storm":d.night?", night":""}`,u)}))},remember(h){ws(h)&&pt.set("made",[h,...o().filter(f=>f!==h)].slice(0,PR))}}}var Jo=[1,3],DR=1.33,NR=1.65,UR=.965,OR=[1,1.012,1.03];function S1(n,t){let e=Math.max(...n.map(s=>s.ease)),i={round:0,first:Math.min(NR,Math.max(DR,(t||1.1)*e*1.02)),bag:[],id:""};return cg(i)}function cg(n){n.bag.length||(n.bag=Dn.map((i,s)=>s+1).sort(()=>Math.random()-.5)),n.round++,n.cut=n.over=0,n.won=!1;let t=n.bag.pop(),e=(i,s)=>n.round>=i&&Math.random()<s;return n.id=`tour-${t}${e(3,.5)?"m":""}${e(6,.4)?"s":e(4,.4)?"n":""}`,n}function w1(n,t){let e=[...OR].sort(()=>Math.random()-.5),i=n.first*UR**(n.round-1);t.forEach((s,r)=>{s.out=0,s.form=s.ease/(i*e[r])})}var E1=n=>Jo.includes(n),Bd=(n,t)=>Jo.map(e=>n.cps[e]).find(e=>e>t)??n.finish,mh=n=>Jo.length+2-n.cut;function T1(n,t,e,i){let s=n.cut<Jo.length?t.cps[Jo[n.cut]]:t.finish,r=i.filter(l=>!l.out),o=r.filter(l=>l.i<s);if(e<s)return o.length?null:"you";if(o.length>1)return null;n.cut++;let a=o[0]||r.sort((l,c)=>l.i-c.i)[0];return a.out=.001,a}function A1(n){let t=null;return{show(e){t||(t=Jo.map(()=>{let i=Ka(to("LAST CAR OUT",le*1.5,1.5,"#c0281f"));return i.material.color.setScalar(1.25),n.add(i),i})),t.forEach((i,s)=>{let{pos:r,y:o,t:a}=e.S[e.cps[Jo[s]]];i.position.set(r.x-a.x*.2,o+6.55,r.z-a.z*.2),i.rotation.y=Math.atan2(-a.x,-a.z),i.visible=!0})},hide(){for(let e of t||[])e.visible=!1}}}var FR=2,hg=2,kR=32,BR=4,zR=n=>1.62*.885**(n-1);function R1(){let n={stage:0,left:BR,metres:0,out:0,id:"",bag:[]};return ug(n),n}function ug(n){n.bag.length||(n.bag=Dn.map((e,i)=>i+1).sort(()=>Math.random()-.5)),n.stage++;let t=n.bag.pop();n.id=`tour-${t}${n.stage>3&&Math.random()<.5?"m":""}${n.stage>5&&Math.random()<.5?"s":n.stage>2&&Math.random()<.4?"n":""}`}function fg(n,t,e,i){let s=[t.start,...t.cps,t.finish];return(e.times[s[i+1]]-e.times[s[i]])/e.ease*zR(n.stage)}function zd(n,t){n.left=Math.min(kR,Math.max(0,n.left)+t),n.out=0}var Hd=(n,t,e)=>(n.metres+Math.max(0,Math.min(e,t.finish)-t.start)*FR)/1e3,C1=[330,190,75],I1=.8;var HR=["Red","Blue","White","Lime"],GR=[5,3,2,1];function P1(n,t){let e=HR.slice(0,n),i=Dn.map((r,o)=>`tour-${o+1}`),s=[];for(;s.length<t;)s.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);return{seats:e,tracks:s,race:0,order:[...e],turn:0,runs:[],points:Object.fromEntries(e.map(r=>[r,0]))}}var gh=n=>n.tracks[n.race],yl=n=>n.order[n.turn],xl=n=>[...n.runs].sort((t,e)=>(t.time??1e9)-(e.time??1e9)),xh=n=>xl(n).find(t=>t.time!==null)||null;function L1(n,t){return n.runs.push({seat:yl(n),...t}),n.turn++,n.turn<n.order.length?!1:(xl(n).forEach((e,i)=>{e.got=e.time===null?0:GR[i],n.points[e.seat]+=e.got}),!0)}var dg=n=>n.race===n.tracks.length-1&&n.turn>=n.order.length;function D1(n){n.order=Gd(n).map(t=>t.seat),n.race++,n.turn=0,n.runs=[]}var Gd=n=>n.seats.map(t=>({seat:t,points:n.points[t]})).sort((t,e)=>e.points-t.points||xl(n).findIndex(i=>i.seat===t.seat)-xl(n).findIndex(i=>i.seat===e.seat));var N1=null;function U1(n,t){let e={},i="",s=0;return function(o=performance.now()){let a=N1=[...navigator.getGamepads?.()||[]].find(Boolean)||null;if(!a)return!1;let l=y=>(a.buttons[y]?.value||0)>.3,c=a.axes[0]||0,h={gas:l(7)||l(0),brake:l(6)||l(1),drift:l(2),left:l(14),right:l(15),axis:Math.abs(c)<.14?0:-Math.sign(c)*Math.min(1,(Math.abs(c)-.14)/.72)**1.25};h.axis!==(e.axis||0)&&(n.axis=h.axis,e.axis=h.axis),delete h.axis;for(let y in h)h[y]!==!!e[y]&&(n[y]=h[y],e[y]=h[y]);for(let[y,g]of[["ok",0],["back",1],["reset",3],["nitro",4],["nitro",5],["pause",9]])l(g)&&!e[g]&&t(y),e[g]=l(g);let f=a.axes[0]||0,p=a.axes[1]||0,u=Math.max(Math.abs(f),Math.abs(p))>.6,d=l(12)?"up":l(13)?"down":l(14)?"left":l(15)?"right":u?Math.abs(p)>=Math.abs(f)?p<0?"up":"down":f<0?"left":"right":"";return d&&(d!==i||o>s)&&(s=o+(d===i?130:380),t(d)),i=d,!0}}function O1(n,t){let e=Math.min(1,n);try{N1?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6})?.catch?.(()=>{})}catch{}}var VR="button, a[href], select, input, textarea";function pg(n,t){let e=[...n.querySelectorAll(VR)].filter(o=>!o.disabled&&o.offsetParent),i=document.activeElement;if(!e.length)return;let s=t==="left"?-1:t==="right"?1:0;if(s&&i.tagName==="SELECT"&&e.includes(i)){let o=i.selectedIndex+s;o>=0&&o<i.options.length&&(i.selectedIndex=o,i.dispatchEvent(new Event("change",{bubbles:!0})));return}if(s&&i.type==="range"&&e.includes(i)){s>0?i.stepUp():i.stepDown();for(let o of["input","change"])i.dispatchEvent(new Event(o,{bubbles:!0}));return}let r=null;if(!e.includes(i))r=e.find(o=>o.classList.contains("primary"))||e[0];else{let o=i.getBoundingClientRect(),a=o.left+o.width/2,l=o.top+o.height/2,c=1e9;for(let h of e){if(h===i)continue;let f=h.getBoundingClientRect(),p=f.left+f.width/2-a,u=f.top+f.height/2-l,d=t==="up"?o.top-f.bottom:t==="down"?f.top-o.bottom:t==="left"?o.left-f.right:f.left-o.right;if(d<-4)continue;let y=s?Math.max(0,Math.abs(u)-(o.height+f.height)/2)*3+Math.abs(u)*.2:Math.max(0,f.left-o.right,o.left-f.right)+Math.abs(p)*.2;d+y<c&&(c=d+y,r=h)}}if(r)r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest"});else if(!s)for(let o of[n,n.firstElementChild])o.scrollBy(0,t==="up"?-160:160)}var _l={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ts=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},WR=new Ao(-1,1,1,-1,0,1),mg=class extends be{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},$R=new mg,so=class{constructor(t){this._mesh=new Kt($R,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,WR)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Vd=class extends ts{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ni?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=pr.clone(t.uniforms),this.material=new ni({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new so(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var yh=class extends ts{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Wd=class extends ts{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var $d=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new wt);this._width=i.width,this._height=i.height,e=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vd(_l),this.copyPass.material.blending=hr,this.timer=new Ec}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}yh!==void 0&&(o instanceof yh?i=!0:o instanceof Wd&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Xd=class extends ts{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new At}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var F1={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new At(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var vl=class n extends ts{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new wt(t.x,t.y):new wt(256,256),this.clearColor=new At(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(r,o,{type:Yn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Cn(r,o,{type:Yn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new Cn(r,o,{type:Yn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=F1;this.highPassUniforms=pr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ni({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new wt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pr.clone(_l.uniforms),this.blendMaterial=new ni({uniforms:this.copyUniforms,vertexShader:_l.vertexShader,fragmentShader:_l.fragmentShader,premultipliedAlpha:!0,blending:qn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new At,this._oldClearAlpha=1,this._basic=new Se,this._fsQuad=new so(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new wt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new ni({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new wt(.5,.5)},direction:{value:new wt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ni({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};vl.BlurDirectionX=new wt(1,0);vl.BlurDirectionY=new wt(0,1);var _h={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var qd=class extends ts{constructor(){super(),this.isOutputPass=!0,this.uniforms=pr.clone(_h.uniforms),this.material=new Ha({name:_h.name,uniforms:this.uniforms,vertexShader:_h.vertexShader,fragmentShader:_h.fragmentShader}),this._fsQuad=new so(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ue.getTransfer(this._outputColorSpace)===Ke&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ac?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Rc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Cc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Io?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Pc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Lc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ic&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var gg=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],k1=n=>gg.filter(([t,e],i)=>!i||gg[i-1][0]!==t||Math.min(n,gg[i-1][1])!==Math.min(n,e));function B1(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var Yd={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},Ko=["shadows","glow","shake","particles"];function z1(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function H1({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=v=>({level:v,...Yd[v],shake:s}),o=pt.get("gfx"),a=o&&Yd[o.level]&&Ko.every(v=>typeof o[v]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(Ko.map(v=>[v,o[v]]))}:r(z1()),h=null,f=()=>Math.floor(Date.now()/864e5),p=7,u=null;function d(){let v=k1(devicePixelRatio||1),E=pt.get("autogfx"),M=E&&f()-E.day<p?v.findIndex(([D,R])=>D===E.level&&R===E.sharp):-1,m=M>=0?M:v.findIndex(D=>D[0]===z1()),b=([D,R])=>Object.assign(c,r(D),{sharp:R});b(v[m]),u=M>=0&&E.settled?null:B1(v,m,(D,R)=>{b(D),pt.set("autogfx",{level:D[0],sharp:D[1],settled:R,day:f()}),_()})}a||d();let y=null,g=null;function x(){y=new $d(n,new Cn(1,1,{type:Yn,samples:4}));let v=new vl(new wt(256,256),.55,.4,1.75),E=v.materialHighPassFilter;E.fragmentShader=E.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),E.fragmentShader=E.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),y.addPass(new Xd(t,e)),y.addPass(v),y.addPass(new qd)}function _(){let v=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(v),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!y&&x(),y&&(y.setPixelRatio(v),y.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",_),_();let S=()=>{l=!0,pt.set("gfx",Object.fromEntries(["level",...Ko].map(v=>[v,c[v]])))};return{settings:c,watch(v){h=v,v(c)},get chosen(){return l},get match(){return Ko.every(v=>v==="shake"||c[v]===Yd[c.level][v])?c.level:""},pick(v){Object.assign(c,Yd[v],{level:v}),S(),_()},toggle(v,E){c[v]=E,S(),_()},automatic(){l=!1,pt.set("gfx",null),pt.set("autogfx",null),d(),_()},report(v){return!l&&!!u?.report(v)},reflections(v){let E=new Mo,[M,m,b]=v.sky.map(Y=>new At(Y)),D=new At(v.ground),R=new At,U=new Pn(20,32,24),k=U.attributes.position,F=[];for(let Y=0;Y<k.count;Y++){let T=k.getY(Y)/20;T<0?R.copy(D).multiplyScalar(.45):T<.25?R.lerpColors(b,m,T*4):R.lerpColors(m,M,Math.min(1,(T-.25)*2)),F.push(R.r,R.g,R.b)}U.setAttribute("color",new Zt(F,3)),E.add(new Kt(U,new Se({vertexColors:!0,side:Ln})));let z=(Y,T)=>new Se({color:new At(Y).multiplyScalar(T)}),J=new Kt(new Pn(2.6,12,8),z(v.sun,6));J.position.set(8,6,16),E.add(J);for(let Y of[-12,12]){let T=new Kt(new In(.5,1.6,22),z(16777215,2));T.position.set(Y,9,0),E.add(T)}let it=new Ya(n),et=it.fromScene(E,.02);return it.dispose(),E.traverse(Y=>{Y.geometry?.dispose(),Y.material?.dispose()}),g?.dispose(),g=et,g.texture},render(){c.glow?y.render():n.render(t,e)}}}var an={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},xg={roll:[95,11],pitch:[120,13],heave:[190,13]},Nr;try{Nr=new Kf({canvas:C("#game"),antialias:!0})}catch(n){throw C("#nogl").hidden=!1,n}Nr.shadowMap.enabled=!0;Nr.shadowMap.type=Ro;Nr.toneMapping=Io;Nr.toneMappingExposure=1;gr.anisotropy=Nr.capabilities.getMaxAnisotropy();var Mn=new Mo,De=new _i(62,1,.5,1600),Eg=new _c(14478591,5591103,2.3);Mn.add(Eg);Mn.add(new wc(16765600,.35));var ps=new Sc(16763024,3.3);Object.assign(ps.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});ps.shadow.bias=-4e-4;ps.shadow.normalBias=.03;ps.shadow.radius=1.5;Mn.add(ps,ps.target);var vn=H1({renderer:Nr,scene:Mn,camera:De,sun:ps}),Qn=matchMedia("(prefers-reduced-motion: reduce)").matches,nM=h1(C("#map")),qR=k_(C("#tach")),Oi=Is[pt.get("car")]&&L0(pt.get("car"))?pt.get("car"):"Comet",oi=Js(16777215,!1,Oi);oi.rotation.order="YXZ";var iM=Js(16777215,!0);Mn.add(oi,iM);var ue=xv(Mn),sn=c1(Mn,De),Hn={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779,Navy:2307455},Eh={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},Tg=n=>Ls.find(t=>t.prize===n),mp=n=>!Tg(n)||$o()[Tg(n).name]===1,tr=Hn[pt.get("paint")]&&mp(pt.get("paint"))?pt.get("paint"):"White",sM=()=>rh().filter(n=>n.won).length,YR=n=>sM()>=io[n].need,Tl=io[pt.get("pattern")]&&YR(pt.get("pattern"))?pt.get("pattern"):"Plain",Th=Hn[pt.get("second")]&&mp(pt.get("second"))?pt.get("second"):"Blue",Lr=(n=Hn[tr],t=Tl,e=Hn[Th])=>Kc(oi,n,t,e);Lr();var fn={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},Ag=1/3,wi=matchMedia("(pointer: coarse)").matches,lo=y1(wi),Rg=n=>{wi&&!Qn&&navigator.vibrate?.(n)},Ds=pt.get("auto")??wi,np=!!pt.get("night"),ip=pt.get("weather")!==!1,yg=()=>$.roam?$.weather.kind:$.biome.storm,sp=pt.get("matched")??!0,rp=pt.get("help")??!0,Ir=pt.get("brakeDrift")??!0,is=G0(location.hash),$=null,Nt="menu",Ph={boosts:0,crashes:0},w,Dr,Qs,es,we=0,ze=0,ri=0,Ar=0,Cg=0,fi=0,Ml=null,op=new W,zn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},bl=0,bh=0,Sh=0,Qd=0,_g=0,G1=0,Er=0,wh=0,Al=0,Ah=0,V1=0,ap=!1,W1=0,Gt=null,ta=null,Cr=new Map,ZR=j_(Mn,De,C("#tags")),Ns=null,se=null,Pr=new Map,ce=null,_e=null,lp=A1(Mn),Oe=null,rM=()=>!!(Gt||Ns||se||Oe),Rh=()=>rM()?[]:ue,ea=()=>Gt?[...Gt.peers.values()].filter(n=>n.p&&n.k===$.id):[],Ig=0,dn=(n,t=1.4)=>{C("#msg").textContent=n,Cg=t},na=n=>"best4."+n;pt.drop(n=>/^best[23]?\./.test(n));var oM=[-1.05,1.05],Bg=(n=!!$.night)=>{for(let t of ue)ad(t.car,n&&!$.roam);for(let t of Cr.values())ad(t,n)};function gp(n){let t=n.startsWith("roam")&&np;if($?.id===n&&!!$.night===t)return;$=n.startsWith("roam")?J_(Mn,$,n,i=>sn.air(i),ue,t):O_(Mn,n,$),sn.air(id[$.biome.storm]||$.biome.air),$.roam&&($.weather.on=ip),$.roam||yv(ue,$);for(let i of ue)i.car.visible=!$.roam&&!Gt&&!se,i.car.scale.setScalar(1);document.body.classList.toggle("roam",!!$.roam),nM.load($),ps.color.set($.biome.light),Eg.color.set($.biome.fill[0]),Eg.groundColor.set($.biome.fill[1]),ps.intensity=3.3*($.biome.dim||1);let e=ta=vn.reflections($.biome);for(let i of Cr.values())bp(i,e);for(let i of[oi,...ue.map(s=>s.car)])for(let s of i.userData.shiny)s.envMap=e,s.envMapIntensity=.95,s.needsUpdate=!0;Oo.envMap=e,Oo.needsUpdate=!0,$.wet&&($.wet.envMap=e,$.wet.envMapIntensity=.8),aM(vn.settings),Bg()}function aM({detail:n}){$&&($.extra.visible=n);for(let t of[oi,...ue.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}vn.watch(aM);function co(n){let t=$.S[n];w={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in zn)zn[e]=0;Ah=0,op.set(w.x-t.t.x*9,w.y+4.2,w.z-t.t.z*9),Er=w.h,wh=0,bl=w.y,bh=Sh=Qd=0}var Ie=null,Nh=Av(Mn),Ui=null;function JR(){let n=!Oe&&is?.id===$.id?is.ghost:null,t=Object.keys(Is)[n?.car],e=Object.keys(Hn)[n?.paint];Ui&&(Mn.remove(Ui.car),Ui=null);let i=t&&e&&A0(n.run,is.time,$);i&&(Ui={path:i,colour:e,car:Js(Hn[e],!0,t)},Mn.add(Ui.car))}function xn(n){Dd(),gp(n),Bg(),Ie&&n!==Sd(Ie)&&(Ie=null),n.startsWith("made-")&&!Ie&&wp.remember(n),se&&n!==gh(se)&&Wg(),ce&&n!==ce.id&&(ce=null),_e&&n!==_e.id&&(_e=null),Oe&&(Oe=n===Oe.id?z0(n):null),n!==He.map&&Jg();for(let t of ue)t.form=Ie?Mv(Ie,t):1;!Ie&&!ce&&!_e&&!$.roam&&sp&&_v(ue,pt.get("pace")??1.2,pt.get(na(n))?.time),Nh.hide(),JR(),Ll(),Ng++,lM(n==="lesson"),es=$.roam||ce||_e||Oe?null:se?xh(se):pt.get(na(n)),Ph={boosts:0,crashes:0},C("#split").textContent="",Dr=[],yp=[],Hg=[],Qs=[],we=0,ze=$.roam||Ns||ce?.stage>1?0:3,ri=0,Ar=$.start,Ml=null,fi=0,co($.roam?0:$.start-3),sn.clear(),$.roam||vd(ue,$,0),Oh(),Ei=0;for(let t of ue)$.roam||(t.car.visible=!rM()),t.ahead=!1;Nt="race",$e(null),C("#where").textContent=$.roam?"":(Ie?`Race ${Ie.race+1} of ${Vo(Ie).tracks.length}: `:_e?`Round ${_e.round}: `:Oe?"Drift run: ":se?`${yl(se)}'s turn: `:"")+$.name+Fh($),$.roam?($.moved(),dn("Find the gold wheels",2.2)):ce?.stage>1?dn(`Stage ${ce.stage}`,1.6):Ns||dn("3",1),ce&&o3(),_e?(w1(_e,ue),lp.show($)):lp.hide(),de(440)}function lM(n){document.body.classList.toggle("lesson",n),Ns=n?_1({done:()=>{de(660,.12),de(880,.25)},over:()=>{pt.set("lesson",!0),ho(),$e("taught")}}):null}function KR(){let n=Math.hypot(w.vx,w.vz),{nitro:t}=w;co($.start),Object.assign(w,{vx:Math.sin(w.h)*n,vz:Math.cos(w.h)*n,nitro:t}),ri=0,Ar=$.start,Dr=[],yp=[],we=0,dn("Round again",1)}function zg(n,t,e){let{nitro:i}=w;co(0),Object.assign(w,{x:n,z:t,h:e,nitro:i}),Er=e,op.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),$.moved(),sn.clear()}function xp(){let{nitro:n,x:t,z:e}=w;if(_M(),$.roam){let i=$.nearestRoad(t,e);zg(i.x,i.z,i.h)}else co(Ar);w.nitro=n,Ns?.did("reset"),de(220),dn($.roam?"Back on the road":"Back to checkpoint")}var fs=(n,t="")=>{w.boost=Math.max(w.boost,n),w.punch=1,t&&dn(t,.9),$1[t]&&Ve($1[t]),f1()},$1={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function Uh(){if(!(Nt!=="race"||ze>0||_e?.over)){if(w.nitro<Ag-.001){dn("DRIFT TO FILL NITRO",.7),de(150,.08);return}w.nitro=Math.max(0,w.nitro-Ag),lo.learn("nitro"),Ns?.did("nitro"),fs(Math.min(2.6,Math.max(0,w.boost)+1.3),"NITRO")}}function Zd(n){let t=w.charge;w.drifting=!1,w.charge=0,w.latch=0,!(!n||t<an.longDrift)&&(lo.learn("drift"),Ns?.did("boost"),Ph.boosts++,t>2.4?fs(1.7,"MEGA BOOST"):t>1.7?fs(1.2,"SUPER BOOST"):fs(.8,"BOOST"))}function Oh(){for(let n of $.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2($.S[n.i].t.x,$.S[n.i].t.z),0)}var Ei=0,Ch=()=>1+(se?se.runs.filter(n=>ri&&n.splits?.[ri-1]<Qs[ri-1]).length:Gt?ea().filter(n=>n.p[6]>w.i).length:ue.filter(n=>n.i>w.i).length),oo=n=>n+(["th","st","nd","rd"][n]||"th");function jR(){if(Gt||Oe)return"";if(ce)return ji(Hd(ce,$,w.i));if(se){let i=xh(se);return i?`${i.seat}: ${kn(i.time)}`:""}let n=ue.filter(i=>i.i>w.i).sort((i,s)=>i.i-s.i)[0],t=n||ue.filter(i=>!i.out).sort((i,s)=>s.i-i.i)[0],e=(Math.abs(t.clock-t.times[w.i])/t.form).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function vg(n,t,e,[i,s],r){zn[t]+=((e-zn[n])*i-zn[t]*(Qn?2*Math.sqrt(i):s))*r,zn[n]+=zn[t]*r}function cM(n,t,e){if($.roam&&w.vy>2&&w.y+w.vy*n>t+.008||w.y>t+.25||w.air&&w.y+w.vy*n>t){w.air=!0,w.airTime+=n,w.vy-=($.biome.gravity||30)*n,w.y=Math.max(t,w.y+w.vy*n);return}if(w.air&&w.airTime>.25){if(vn.settings.particles)for(let s=0;s<10;s++)sn.spark(w.x,w.y+.2,w.z,w.vx*.6,w.vz*.6);de(90,.2),fi=.35,zn.yV-=Math.min(3.4,-w.vy*.22),zn.pitchV+=Math.min(.7,-w.vy*.05),Math.abs(Pe(w.h,e))<.25&&w.airTime>.45&&fs(.6,"CLEAN LANDING")}w.air=!1,w.airTime=0,w.vy=Rt((t-w.y)/n,-20,15),w.y=t}function hM(n){vg("roll","rollV",Rt(w.latG/42,-1,1)*.085,xg.roll,n),vg("pitch","pitchV",-Rt(w.longG/36,-1,1)*.065,xg.pitch,n),vg("y","yV",w.air?.06:-Math.min(.05,Math.abs(w.longG)*.0012),xg.heave,n)}function QR(n,t,e,i,s){let r=Math.sin(n.h)*n.v,o=Math.cos(n.h)*n.v,a=w.vx-r,l=w.vz-o,c=Math.hypot(a,l);if(c>12&&n.calm>1.5)return;let h=c>8?-(a*t+l*e)/c:0,f=t,p=e;if(h>.7){let u=a*e-l*t>0?1:-1,d=a/c,y=l/c;f=y*u*2.2,p=-d*u*2.2,t=-d*.7+y*u*.714,e=-y*.7-d*u*.714}w.vx=a,w.vz=l,s(t,e,i),w.vx+=r,w.vz+=o,$.traffic.bump(n,f,p)}function t3(n,t){let e=(o,a,l)=>{w.x+=o*l,w.z+=a*l;let c=w.vx*o+w.vz*a;if(c>=0)return;let h=Math.hypot(w.vx,w.vz);w.vx-=o*c,w.vz-=a*c;let f=Math.hypot(w.vx,w.vz),p=h*(1-Rt((-c-4)/80,0,.35));f>1&&f<p&&(w.vx*=p/f,w.vz*=p/f),(t||h>8)&&(w.h+=Math.sign(Pe(w.h,Math.atan2(f>1?w.vx:a,f>1?w.vz:-o)))*3*n),-c>9&&w.scrape<=0&&(de(110,.12),fi=Math.min(.5,-c/40),w.scrape=.25)};for(let o of $.near(w.x,w.z)){let a=w.x-o.x,l=w.z-o.z,c=Math.hypot(a,l),h=o.r+1.1;if(c<h&&c>.01&&w.y<2.5){if(!o.car){e(a/c,l/c,h-c);continue}QR(o.car,a/c,l/c,h-c,e)}}let i=Math.hypot(w.x,w.z);i>$.edge&&e(-w.x/i,-w.z/i,i-$.edge),cM(n,$.heightAt(w.x,w.z),Math.atan2(w.vx,w.vz)),hM(n);let s=$.update(w,n,He.on),r=$.fallen();if(r&&(Ve("smash",r),d1(r),fi=Math.max(fi,.12),vn.settings.particles))for(let o=0;o<4;o++)sn.spark(w.x+Math.sin(w.h)*2,w.y+.8,w.z+Math.cos(w.h)*2,w.vx*.7,w.vz*.7);s?.nitro&&(w.nitro=Math.min(1,w.nitro+s.nitro)),s?.strike&&(Ve("strike"),Ei=1.2),s?.near?fs(.45,"NEAR MISS"):s&&(s.text&&dn(s.text,s.secs),s.more&&ds(s.more),s.tone&&de(s.tone,.2),s.medal&&Ve("events"),s.won&&(Ve("duels"),Ei=1.2,fs(1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>de(o,.18),120+a*110))),s.fresh&&(s.medal===3&&(Ei=1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>de(o,.18),120+a*110)))),w.wrong=0}function uM(n){if(ze>0){let Y=fn.gas||Ds&&wi&&fn.drift;Y&&Ml===null&&(Ml=ze),Y||(Ml=null);let T=Math.ceil(ze);ze-=n,Math.ceil(ze)<T&&(dn(ze>0?String(Math.ceil(ze)):"GO",.8),de(ze>0?440:880,.25),ze<=0&&Ml!==null&&Ml<.7&&(fs(1.1,"PERFECT START"),lo.learn("start")));return}if(we+=n,w.hurt-=n,w.boost-=n,w.scrape-=n,w.tap-=n,w.punch=Math.max(0,w.punch-n*2.5),ce&&(ce.left-=n)<=0){if(ce.out||(dn("TIME'S UP",2),de(196,.5,.1),w.boost=0),ce.out+=n,ce.out>7||ce.out>1&&Math.hypot(w.vx,w.vz)<4)return l3()}else ce&&ce.left<5&&Math.ceil(ce.left)!==Math.ceil(ce.left+n)&&de(620,.08);if(_e?.over&&(_e.over-=n)<=0)return q1();let t=!(ce?.left<=0)&&!_e?.over&&(fn.gas||Ds&&!fn.brake);$.roam&&$.surface(w);let{S:e,biome:i,roam:s}=$,r=e[w.i],o=Math.sin(w.h),a=Math.cos(w.h),l=w.vx*o+w.vz*a,c=w.vx*a-w.vz*o,h=Math.hypot(w.vx,w.vz),f=Math.atan2(w.vx,w.vz),p=w.boost>0,u=w.draft>.3,d=Is[Oi],y=an.top+d.top+(p?an.boostExtra:0)+(u?6:0)+hp,g=Rt((fn.left?1:0)-(fn.right?1:0)+(fn.axis||0),-1,1),x=Math.abs(g)>.2?Math.sign(g):0;if(w.steer+=(g-w.steer)*Math.min(1,n*10),w.air)w.yaw=w.steer*.7,w.lead=0,w.h+=w.yaw*n;else{if(!w.drifting&&(fn.drift||fn.brake&&Ir||w.tap>0)&&x!==0&&l>an.driftFrom&&(w.drifting=!0,w.latch=x,w.kick=.16,w.loose=0,w.charge=0),w.drifting&&(fn.drift&&x!==0&&(w.latch=x),w.loose=x===w.latch||fn.drift?0:w.loose+n,l<14?Zd(!1):w.loose>(x===-w.latch?.12:.25)&&Zd(!0)),w.drifting&&Math.abs(w.steer)>.3){let dt=n*(.6+.4*Math.abs(w.steer)),ot=w.charge;w.charge+=dt,w.nitro=Math.min(1,w.nitro+dt*an.fill*(d.fill||1)),ot<an.longDrift&&w.charge>=an.longDrift&&de(990,.09,.05)}let Y=w.drifting;t&&(l<-.5?l+=an.brake*n:l+=(an.accel*d.accel*(1-Rt(l/y,0,1)**2.2)+1)*n),p&&l<y&&(l=Math.min(y,l+30*n)),u&&t&&(l+=7*n),fn.brake&&(l-=(l>1?Y?9:an.brake:l>-12?14:0)*n),!t&&!fn.brake&&(l-=l*.45*n),l>y&&(l-=(l-y)*1.6*n),r.patch&&i.patchName!=="ice"&&!p&&(l-=l*.22*n),s||(l-=(e[Math.min($.n,w.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[w.i].t.x*o+e[w.i].t.z*a));let T=r.patch?i.grip*d.loose:an.grip*d.grip*(i.slick||1);Y&&(T=Math.min(T,an.driftGrip));let P=c*(1-Math.exp(-T*n));if(c-=P,Y){let dt=Math.max(0,l)*Math.tan(an.slip),ot=Math.abs(c)-dt;ot>0&&(c=Math.sign(c)*dt,P+=Math.sign(P)*ot),l+=Math.abs(P)*.55}let N=Rt(l/12,-1,1);t&&l>=-.5&&N<.4&&(N=.4);let H=w.steer*(Y?an.driftTurn:an.turn)*N/(1+Math.max(0,l-24)*.013);if(w.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,Y&&(s||(H+=(e[Math.min($.n,w.i+6)].curve*Math.max(0,l)-H)*an.assist),H-=Math.sign(w.lead)*Math.max(0,Math.abs(w.lead)-.3)*an.steady),rp&&!s&&!Y){let dt=e[Math.min($.n,w.i+5)].t,ot=Pe(Math.atan2(dt.x,dt.z),w.h);Math.sign(ot)===Math.sign(H)&&Math.abs(ot)<1.5&&(H*=Rt(1-(Math.abs(ot)-.22)/.3,0,1))}let nt=Fe(an.turnInSlow,an.turnInFast,Rt(Math.abs(l)/an.top,0,1));w.yaw+=(H-w.yaw)*(1-Math.exp(-nt*n));let q=w.yaw;Y&&w.kick>0&&(q+=w.latch*an.kick,w.kick-=n);let st=Pe(Math.atan2(r.t.x,r.t.z),w.h);!s&&Y&&Math.abs(st)>1.05&&Math.sign(q)===Math.sign(st)&&(q=w.yaw=0),w.h+=q*n}w.vx=o*l+a*c,w.vz=a*l-o*c,w.x+=w.vx*n,w.z+=w.vz*n;let _=Math.hypot(w.vx,w.vz),S=w.air||ze>0?0:Rt((_-h)/n,-45,45),v=w.air||h<3?0:Rt(_*Pe(f,Math.atan2(w.vx,w.vz))/n,-45,45);if(w.longG+=(S-w.longG)*Math.min(1,n*14),w.latG+=(v-w.latG)*Math.min(1,n*14),s)return t3(n,t);let E=w.i,M=1/0;for(let Y=Math.max(0,w.i-8);Y<=Math.min($.n,w.i+12);Y++){let T=(e[Y].pos.x-w.x)**2+(e[Y].pos.z-w.z)**2;T<M&&(M=T,E=Y)}w.i=E;let m=e[E],b=Math.atan2(m.t.x,m.t.z),D=(w.x-m.pos.x)*m.r.x+(w.z-m.pos.z)*m.r.z,R=(w.x-m.pos.x)*m.t.x+(w.z-m.pos.z)*m.t.z,U=le-.55;if(w.rub=Math.max(0,w.rub-n*.8),Math.abs(D)>U){let Y=Math.sign(D),T=D-Y*U;w.x-=m.r.x*T,w.z-=m.r.z*T;let P=w.vx*m.r.x+w.vz*m.r.z;if(P*Y>0){let N=Math.hypot(w.vx,w.vz),H=Math.abs(P),nt=w.vx*m.t.x+w.vz*m.t.z,q=Math.sign(nt)||(Math.cos(Pe(w.h,b))<0?-1:1);nt=q*Math.max(Math.abs(nt),N*(1-Rt((H-4)/80,0,an.railHit))),w.rub=Math.min(1,w.rub+n*2.6),nt-=q*Math.max(0,Math.abs(nt)-an.railSpeed)*w.rub**1.5*an.railDrag*n,w.vx=m.t.x*nt,w.vz=m.t.z*nt;let st=b+(q<0&&N>12?Math.PI:0),dt=Pe(w.h,st),ot=Y*(Math.sin(w.h)*m.r.x+Math.cos(w.h)*m.r.z)>.05;H>7&&ot?w.h+=dt*.7:(ot||N<8)&&(t||N>8)&&(w.h+=Math.sign(dt)*Math.min(Math.abs(dt),2.8*n)),H>7&&Oe&&Lg(),H>9&&w.scrape<=0&&(de(110,.12),fi=Math.min(.5,H/40)),H>22&&w.drifting&&Zd(!1)}Math.hypot(w.vx,w.vz)>8&&(w.scrape=.12,vn.settings.particles&&Math.random()<n*90&&sn.spark(w.x+m.r.x*Y*.9,w.y+.5,w.z+m.r.z*Y*.9,w.vx*.5,w.vz*.5)),D=Y*U}if(E===0&&R<0){w.x-=m.t.x*R,w.z-=m.t.z*R,w.vx=w.vz=0;let Y=Pe(w.h,b);t&&(w.h+=Math.sign(Y)*Math.min(Math.abs(Y),2.8*n))}let k=e[Rt(E+(R>=0?1:-1),0,$.n)],F=Rt(Math.abs(R)/un,0,1),z=(Math.abs(k.lift-m.lift)>1?m.y:m.y+(k.y-m.y)*F)+Kn({bank:m.bank+(k.bank-m.bank)*F},D);cM(n,z,b),hM(n);for(let Y of $.pads)!w.air&&Math.hypot(Y.x-w.x,Y.z-w.z)<3&&w.boost<.9&&fs(1.1,"BOOST PAD");for(let Y of $.hazards){let T=Math.hypot(Y.x-w.x,Y.z-w.z),P=w.y-Y.y<1.6;if(!Y.hit&&P&&T<2.3){Y.hit=!0,Y.fly={x:w.vx*.7,y:9,z:w.vz*.7},Hg.push({at:we,hz:Y,fly:{...Y.fly}});let N=Is[Oi].tough?.85:.55;w.vx*=N,w.vz*=N,w.hurt=1,w.boost=0,Zd(!1),fi=.6,Ph.crashes++,dn("CRASH!"),de(70,.35,.14),Rg(60),_M()}else if(!Y.hit&&!Y.passed&&w.i>Y.i&&(Y.passed=!0,P&&T<4.2&&Math.hypot(w.vx,w.vz)>30&&(fs(.45,"NEAR MISS"),vn.settings.particles)))for(let N=0;N<9;N++)sn.spark((w.x+Y.x)/2,w.y+.5+Math.random(),(w.z+Y.z)/2,w.vx*.7,w.vz*.7)}vd(ue,$,n,w.i,Gt?null:w);for(let Y of Rh())Y.i>w.i+2?Y.ahead=!0:Y.ahead&&w.i>Y.i+2&&(Y.ahead=!1,Ve("passed"),ce&&zd(ce,hg),dn(ce?`Passed ${Y.name}  +${hg} s`:`Passed ${Y.name}!`,.9),de(600,.12));let J=!1;for(let Y of Rh()){let T=(Y.x-w.x)*o+(Y.z-w.z)*a,P=Math.abs((Y.x-w.x)*a-(Y.z-w.z)*o);T>3&&T<18&&P<2.2&&l>30&&(J=!0)}let it=w.draft;w.draft=J?w.draft+n:Math.max(0,w.draft-n*2),it<=.3&&w.draft>.3&&dn("SLIPSTREAM",.8),w.draft>1.6&&(fs(.9,"SLINGSHOT"),w.draft=0);for(let Y of Rh()){let T=w.x-Y.x,P=w.z-Y.z,N=Math.hypot(T,P);if(N<2.5&&N>.01&&Math.abs(w.y-Y.car.position.y)<2){let H=(2.5-N)*.5;w.x+=T/N*H,w.z+=P/N*H,fi=Math.max(fi,.12)}}if(_e&&!_e.over&&c3(n))return;if(Oe&&(Xv(Oe,w,n),Oe.gap>B0&&Lg()),Ns){if(E>=$.cps[ri]&&(Ar=$.cps[ri++]),Ns.update(n,{speed:Math.hypot(w.vx,w.vz),steer:w.steer,drifting:w.drifting},w,{touch:wi,auto:Ds,pad:ap}),Nt!=="race")return}else if(ri<$.cps.length&&E>=$.cps[ri]){if(Oe){Ar=$.cps[ri++],Qs.push(we),de(780);return}if(_e){Ar=$.cps[ri++],Qs.push(we),de(780),!_e.over&&_e.told!==we&&dn(E1(ri-1)?"You are through!":"LAST CAR OUT NEXT",1.6);return}if(ce){Ar=$.cps[ri++],Qs.push(we);let N=fg(ce,$,ue[0],ri);zd(ce,N),dn(`Checkpoint  +${N.toFixed(0)} s`),de(780);return}Ar=$.cps[ri];let Y=es?.splits?.[ri];Qs.push(we),ri++,dn(`Checkpoint ${ri} \xB7 ${oo(Ch())}`);let T=we-(Y||ue[0].times[Ar]),P=T<0;if(C("#split").textContent=`${P?"\u2212":"+"}${Math.abs(T).toFixed(2)}`,!Y){let N=document.createElement("span");N.textContent=" to gold",C("#split").append(N)}C("#split").className=P?"gain":"loss",Ig=3,de(P?780:560)}w.wrong=Math.abs(Pe(w.h,b))>2&&Math.hypot(w.vx,w.vz)>3?w.wrong+n:0,w.wrong>1&&dn(wi?"WRONG WAY":`WRONG WAY  (${si("reset")[0]} to reset)`,.3);let et=Math.floor(we*20);for(;Dr.length<=et;)Dr.push([+w.x.toFixed(2),+w.y.toFixed(2),+w.z.toFixed(2),+Yg().toFixed(3)]),yp.push(Pv(w,zn,ue));E>=$.finish&&(Ns?KR():_e?q1():Oe?u3():e3())}var Fh=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:n.biome.night?", night \u{1F319}":""),aa="",cp="";function e3(){if(se)return bM(we);if(ce)return a3();Nt="done",kh=1.5;let n=!es||we<es.time,t=1+(Gt?ea().filter(d=>d.time&&d.timeOn===$.id&&d.time<we).length:ue.filter(d=>d.i>=$.finish).length);n&&pt.set(na($.id),{time:we,splits:Qs,path:Dr});let e=ue.find(d=>we<=d.finishTime)?.medal,i=Rt(we/ue[2].finishTime,.6,1.6),s=pt.get("pace");pt.set("pace",+(s?Fe(s,i,.4):i).toFixed(3)),pv(e,$.id),Ve("races"),Ve("in-"+$.biomeName),t===1&&Ve("wins"),e&&Ve("medals"),e==="Gold"&&Ve("golds"),Ph.crashes||Ve("clean"),$.biome.storm&&Ve("storm"),$.mirror&&Ve("mirror"),$.id===ui()&&(Ve("daily"),pt.get("streak")?.day!==ui()&&Ve("days"));let r=[...ue].reverse().find(d=>d.finishTime<we);Ei=1.6,C("#resTitle").textContent=e&&!Ie?`${e} medal, ${oo(t)} place`:`${oo(t)} place`,C("#resTime").textContent=kn(we);let o=es&&Math.abs(we-es.time)<.005;C("#resNote").textContent=o?`Exactly your best (${kn(es.time)})`:n?es?`New best, ${(es.time-we).toFixed(2)} s faster`:"First finish on this track":`+${(we-es.time).toFixed(2)} s off your best (${kn(es.time)})`,C("#resGoal").textContent=r?`Only ${(we-r.finishTime).toFixed(2)} s off the ${r.medal.toLowerCase()} time`:"You beat the gold time",C("#resMedals").replaceChildren(...ue.map(d=>qg(d,we<=d.finishTime,`${d.medal}
${kn(d.finishTime)}`)));let a=t1(Qs,we,ue,[...$.cps,$.finish]);C("#resPace").textContent=a.map(d=>Xo[d]).join(" "),C("#resPace").ariaLabel="Pace, part by part: "+a.map(d=>d.toLowerCase()||"slower than bronze").join(", "),C("#resWhere").textContent=`${Le[$.biomeName].emoji} ${$.name}${Fh($)}`,Ie&&bv(Ie,[{name:Wo,at:we},...ue.map(d=>({name:d.name,at:we+(d.finishTime-d.clock)/d.form}))].sort((d,y)=>d.at-y.at).map(d=>d.name)),s3(),dM();let l=Qv(Qs,we,es);C("#resSplits").replaceChildren(...l.map((d,y)=>{let g=document.createElement("li"),x=Math.abs(d)<.005;return g.className=x?"":d<0?"gain":"loss",g.textContent=`Part ${y+1}
${x?"even":(d<0?"\u2212":"+")+Math.abs(d).toFixed(2)}`,g})),C("#resSplits").hidden=!l.length;let c=$.id.startsWith("made-")&&!Ie;C("#rebuild").hidden=!c,c&&Ve("built");let h=$.id===ui()?jv():0;C("#resStreak").textContent=h>1?`${h} days in a row on the daily track`:"";let f=is?.id===$.id?we-is.time:null;C("#resChallenge").textContent=f===null?"":f<0?`You beat their time by ${(-f).toFixed(2)} s. Send it back!`:`${f.toFixed(2)} s behind the time you were sent`;let p=ul($.id,we);aa=e1({game:Di.gameName,id:$.id,name:$.name,emoji:$.biome.emoji,time:we,medal:e,place:oo(t),pace:a,...Ph,days:h,link:p});let u=(d,y)=>Object.keys(d).indexOf(y).toString(36);cp=$.id&&ul($.id,we,`${u(Is,Oi)}${u(Hn,tr)}${T0(Dr,we,$)}`),C("#shareGhost").textContent="Send my ghost",C("#shareGhost").hidden=!cp,C("#share").textContent="Share result",Gt&&Gt.done($.id,+we.toFixed(2)),Ug(),$e("results"),[523,659,784].forEach((d,y)=>setTimeout(()=>de(d,.2),y*130))}var Mg=0,Jd=0,X1=0;function fM(n){if(Nt!=="race"||ze>0)return;let t=Math.hypot(w.vx,w.vz),e=t*n/1e3;if(Ve("km",e),Ve("secs",n),$.roam&&Ve("roamKm",e),Ks("top",t*3.6),w.drifting&&!w.air?(Mg+=n,Ve("drift",n),Ks("longDrift",Mg)):w.drifting||(Mg=0),w.air?(Jd+=n,Jd>.25&&Ve("air",n),Ks("longAir",Jd)):Jd=0,(X1-=n)<0){X1=1;for(let i of X0())ds(`\u2B50 Goal done: ${i.text}`,!0)}}var Pg=0,ds=(n,t=!1)=>{C("#toast").textContent=n,Pg=4,t&&de(1040,.18,.05)};function dM(n="#resNews"){let t=[...X0().map(e=>`\u2B50 Goal done: ${e.text}`),...q0().map(e=>`${e.icon} New badge: ${e.name}`)];C(n).replaceChildren(...t.map(e=>{let i=document.createElement("li");return i.textContent=e,i})),C(n).hidden=!t.length,Sr()}var Tn="",yp=[],Hg=[],ro=null,kh=0,je=Lv(De);Qn&&(je.shot="Chase");var pM=0;function mM(n,t={path:Dr,tape:yp,hits:Hg,time:we}){if(n!=="photo"&&!ro){if(t.path.length<40)return;pM=t.time,ro={car:{...w},clocks:ue.map(e=>e.clock),aside:ue.map(e=>e.dodge)},je.load({track:$,...t}),sn.clear(),Oh(),Ei=0}Tn=n}function Ll(){ro&&(Object.assign(w,ro.car),ue.forEach((n,t)=>{n.clock=ro.clocks[t],n.dodge=ro.aside[t],$.roam||jc(n,$)}),sn.clear()),Tn="",ro=null,je.paused=!1}function n3(n){je.play(n)&&(sn.clear(),Oh());let t=je.pose(w,zn);ue.forEach((e,i)=>{e.clock=t?t[i]:je.time,e.dodge=t?t[i+ue.length]:0,jc(e,$)});for(let{hz:e,fly:i}of je.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});Tn==="watch"&&document.activeElement!==C("#filmAt")&&(C("#filmAt").value=je.time),C("#filmTime").textContent=kn(je.time)}function Gg(n,t){mM(n,t),Tn===n&&(C("#film").dataset.how=n,C("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",C("#filmAt").max=je.length,C("#filmNote").textContent="Drag the picture to look around",Bh(),$e("film"))}function Vg(){if(Tn==="photo")return Tn="",$e("pause");if(Nt==="menu")return ho(),FM(),$e("records");Qn||Gt||se?Ll():Tn="back",$e("results")}function Bh(){C("#filmPlay").textContent=je.paused?"Play":"Pause",C("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[je.speed]}`,C("#filmShot").textContent=`Camera: ${je.shot}`}var i3=()=>{Tn==="watch"&&je.shot!=="Free"&&(je.shot="Free",je.free.yaw=Math.atan2(De.position.x-w.x,De.position.z-w.z),Bh())},tp=(n,t,e=1)=>{i3();let i=je.free;i.yaw+=n,i.up=Rt(i.up+t,.02,1.45),i.far=Rt(i.far*e,3.6,40)};function s3(){C("#resCup").hidden=!Ie,C("#again").textContent=Ie?sl(Ie)?"To the podium":"Next race":"Race again",Ie&&(C("#resCupName").textContent=`${Vo(Ie).name}, ${sl(Ie)?"final points":`after race ${Ie.race} of ${Vo(Ie).tracks.length}`}`,C("#resCupList").replaceChildren(...O0(Ie).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===Wo&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function gM(n){let t=wd();if(Gt){C("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Ie=t?.k===n?t:U0(n,C("#cupLevel").value),xn(Sd(Ie))}function r3(){let n=O0(Ie),t=1+n.findIndex(l=>l.name===Wo),{name:e,prize:i}=Vo(Ie),s=$o()[e]===1,r=Ie.k===Ps;Ll();let o=Sv(Ie,t);o&&Ve("stars",th),pt.set("cupLevel",Ie.level),Bg(!1),Nt="podium";let a=Nh.show($,n.map(l=>l.name===Wo?{me:!0}:{car:ue.find(c=>c.name===l.name).car}));Object.assign(w,{x:a.x,y:a.y,z:a.z,h:a.h,i:$.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Al=0;for(let l in zn)zn[l]=0;sn.clear(),Ei=t<4?6:0,C("#podTitle").textContent=`${Md[t]||"\u{1F3C1}"} ${oo(t)} in the ${e}`,C("#podText").textContent=r?o?`You won this week's cup and earned ${th} stars for wheel colours. New tracks come on Monday.`:t===1?`You won it again, on ${Ie.level}.`:`Win it to earn ${th} stars. ${n[0].name} took it this time. The tracks stay until Monday.`:t===1?s?`You won it again, on ${Ie.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,C("#podList").replaceChildren(...n.map(l=>{let c=document.createElement("li"),h=document.createElement("b");return l.name===Wo&&(c.className="you"),h.textContent=l.points,c.append(l.name+" ",h),c})),C("#podAgain").onclick=(l=>()=>gM(l))(Ie.k),Ie=null,IM(),$e("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((l,c)=>setTimeout(()=>de(l,.3),c*170))}function xM(){C("#cupList").replaceChildren(...Ev(gM)),C("#cupLevel").value=eh[pt.get("cupLevel")]?pt.get("cupLevel"):"Normal",C("#cupNote").textContent=wd()?"You can carry on with the cup you started. Starting another one replaces it.":""}function _p(){Gt&&zh(),ce=R1(),xn(ce.id)}function o3(){ue.forEach((n,t)=>{n.form=I1,n.clock=n.times[Math.min($.finish,$.start+C1[t])],jc(n,$),n.ahead=!0}),zd(ce,fg(ce,$,ue[0],0))}function a3(){let n=Math.hypot(w.vx,w.vz),{nitro:t}=w;ce.metres=Hd(ce,$,$.finish)*1e3,ug(ce),xn(ce.id),co($.start),Object.assign(w,{vx:Math.sin(w.h)*n,vz:Math.cos(w.h)*n,nitro:t}),Ve("races"),de(660,.12),setTimeout(()=>de(880,.2),120)}function l3(){let n=Hd(ce,$,w.i),t=ve("marathonKm"),e=n>t;Ks("marathonKm",n),Ks("marathonStage",ce.stage),e&&(Ei=1.6),Mp("Time's up",ji(n,2),`You reached stage ${ce.stage}, ${$.name}.`,e?t?`New best, ${ji(n-t,2)} further`:"Your first marathon. Now try to beat it.":`Your best is ${ji(t,2)}, on stage ${ve("marathonStage")}.`),aa=`${Di.gameName} marathon: ${ji(n,2)}, stage ${ce.stage}
How far can you get?
${ul("",0).split("#")[0]}`,[523,440,392].forEach((i,s)=>setTimeout(()=>de(i,.25),s*150))}function vp(){Gt&&zh(),_e=S1(ue,pt.get("pace")),xn(_e.id)}function c3(n){if(w.i>=$.finish)return h3(),!0;let t=T1(_e,$,w.i,ue),e=(Bd($,w.i)-w.i)*un;return Ch()===mh(_e)&&e<320&&(up-=n)<=0&&(up=Rt(e/260,.3,1),de(150,.08,.06)),t?(_e.told=we,t==="you"?(_e.over=2,w.boost=0,dn("KNOCKED OUT",2),de(196,.5,.1),!1):(dn(`${t.name} is out!`,1.6),de(660,.12),setTimeout(()=>de(880,.2),120),!1)):!1}function Mp(n,t,e,i){Nt="done",kh=1e9,lp.hide(),C("#overTitle").textContent=n,C("#overKm").textContent=t,C("#overStage").textContent=e,C("#overBest").textContent=i,C("#overAgain").textContent=_e?.won?"Next round":"Go again",C("#overShare").hidden=!!_e?.won,C("#overShare").textContent="Share result",C("#overMedals").replaceChildren(),C("#overTracks").hidden=!Oe,dM("#overNews"),$e("over")}function h3(){let n=ve("knockRounds");_e.won=!0,Ve("races"),Ve("wins"),Ve("knockWins"),Ks("knockRounds",_e.round),Ei=1.6,Mp(`Round ${_e.round} won`,kn(we),`The last car running on ${$.name}. The next round is a little faster.`,_e.round>n?n?"That is your best knockout so far.":"":`Your best is ${n} ${n===1?"round":"rounds"}.`),[523,659,784].forEach((t,e)=>setTimeout(()=>de(t,.2),e*130))}function q1(){let n=_e.round-1,t=ve("knockRounds"),e=i=>`${i} ${i===1?"round":"rounds"}`;Ve("races"),aa=`${Di.gameName} knockout: ${e(n)} won
How long can you stay in?
${ul("",0).split("#")[0]}`,Mp("Knocked out",`${e(n)} won`,`You went out ${oo(mh(_e))} in round ${_e.round}, on ${$.name}.`,t>n?`Your best is ${e(t)}.`:t?"That equals your best.":"Win a round and the next one is a little faster."),[523,440,392].forEach((i,s)=>setTimeout(()=>de(i,.25),s*150))}function yM(n){Oe=z0(n),xn(n)}function Lg(){let n=qv(Oe);n&&(dn(`+${n.toLocaleString("en")}`,.9),de(880,.1))}function _M(){if(!Oe||Nt!=="race")return;let n=Yv(Oe);n&&(dn(`CHAIN LOST  \u2212${n.toLocaleString("en")}`,1.2),de(150,.25))}function u3(){Lg();let n=hl()[Oe.id]||0,{score:t}=Oe,e=ih(t),i=[...cl].reverse().find(([,r])=>r>t),s=r=>r.toLocaleString("en");Zv(Oe),Ks("driftScore",t),Ks("driftChain",Oe.top),Ve("races"),Nt="done",kh=1e9,e&&t>n&&(Ei=1.6),Mp(e?`${e} drift medal`:"Drift run",s(t),`points on ${$.name}${Fh($)}. ${Oe.top?`Your best chain was ${s(Oe.top)}.`:"Drift through the bends to score."}`,[t>n?n?`New best, ${s(t-n)} more.`:"":`Your best here is ${s(n)}.`,i&&`${s(i[1]-t)} more for ${i[0].toLowerCase()}.`].filter(Boolean).join(" ")),C("#overMedals").replaceChildren(...cl.map(([r,o])=>qg({medal:r},t>=o,`${r}
${s(o)}`))),aa=`${Di.gameName} drift run: ${s(t)} points on ${$.name}${e?`, ${e.toLowerCase()} medal`:""}
Can you slide further?
${ul("",0).split("#")[0]}`,(e?[523,659,784]:[523,440]).forEach((r,o)=>setTimeout(()=>de(r,.2),o*130))}function vM(n,t){Wg(),ho(),se=P1(n,t),W0(!0);for(let e of se.seats){let i=Js(Hn[e],!0,Oi);i.visible=!1,Mn.add(i),Pr.set(e,i)}C("#restart").textContent="Skip this turn",$g("Get ready")}function Wg(){if(se){se=null,W0(!1);for(let n of Pr.values())Mn.remove(n);Pr.clear(),C("#restart").textContent="Restart",C("#podDone").hidden=!1,Lr()}}function $g(n){let t=yl(se);if(Lr(Hn[t],"Plain"),$.id!==gh(se)){gp(gh(se)),co($.start-3),we=0,sn.clear(),Nt="menu";for(let e of ue)e.car.visible=!1}C("#turnTitle").textContent=`${t}, it's your turn`,C("#turnNews").textContent=n,C("#turnTrack").textContent=`${$.biome.emoji||Le[$.biomeName].emoji} ${$.name}, track ${se.race+1} of ${se.tracks.length}`,MM(),C("#turnGo").textContent=`Start ${t}'s turn`,$e("turns")}function MM(){let n=(e,i,s="")=>{let r=document.createElement("li"),o=document.createElement("b");return o.textContent=i,r.append(e+s+" ",o),r};C("#turnTimes").replaceChildren(...xl(se).map(e=>n(e.seat,e.time===null?"skipped":kn(e.time),e.got===void 0?"":` (+${e.got})`))),C("#turnTimes").hidden=!se.runs.length;let t=se.tracks.length>1&&(se.race>0||se.turn>=se.order.length);C("#turnPoints").hidden=C("#turnPointsName").hidden=!t,C("#turnPoints").replaceChildren(...Gd(se).map(e=>n(e.seat,e.points)))}function bM(n){let t=yl(se),e=xh(se),i=L1(se,n===null?{time:n}:{time:n,splits:Qs,path:Dr});Nt="done",kh=1e9;let s=xh(se);n!==null&&(Ei=1.6,[523,659,784].forEach((o,a)=>setTimeout(()=>de(o,.2),a*130)));let r=n===null?`${t} skipped a turn.`:e?s.seat===t?`${t} takes the lead by ${(e.time-n).toFixed(2)} s.`:`${t} finished ${(n-e.time).toFixed(2)} s behind ${e.seat}.`:`${t} finished in ${kn(n)}.`;if(!i)return $g(r);C("#turnTitle").textContent=s?`${s.seat} wins ${$.name}`:"Nobody finished",C("#turnNews").textContent=r,C("#turnTrack").textContent=`Track ${se.race+1} of ${se.tracks.length} is done.`,MM(),C("#turnGo").textContent=dg(se)?"To the podium":"Next track",$e("turns")}function Xg(){if(Nt==="podium")return;if(se.turn<se.order.length)return xn(gh(se));if(!dg(se))return D1(se),$g("The player in front drives first.");let n=Gd(se),t=n[0];Lr(Hn[t.seat],"Plain");for(let[i,s]of Pr){Mn.remove(s);let r=Js(Hn[i],!1,Oi);Mn.add(r),ta&&bp(r,ta),r.visible=!1,Pr.set(i,r)}Ll(),Nt="podium";let e=Nh.show($,n.map((i,s)=>s?{car:Pr.get(i.seat)}:{me:!0}));Object.assign(w,{x:e.x,y:e.y,z:e.z,h:e.h,i:$.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Al=0;for(let i in zn)zn[i]=0;sn.clear(),Ei=6,C("#podTitle").textContent=t.points?`${t.seat} wins!`:"No winner this time",C("#podText").textContent="",C("#podList").replaceChildren(...n.map(i=>{let s=document.createElement("li"),r=document.createElement("b");return r.textContent=i.points,s.append(i.seat+" ",r),s})),C("#podDone").hidden=!0,C("#podAgain").onclick=((i,s)=>()=>vM(i,s))(se.seats.length,se.tracks.length),$e("podium"),[523,659,784,1047].forEach((i,s)=>setTimeout(()=>de(i,.3),s*170))}function qg(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var Yg=(n=w)=>n.h+(n.drifting?n.steer*.2:0);function bp(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=vn.settings.detail?1:0}function f3(n,t){let e=new Set;for(let a of Tn&&Tn!=="photo"?[]:ea()){let l=Cr.get(a.id),c=a.paint+a.pattern+a.second+a.rims;l&&l.userData.kind!==a.car&&(Mn.remove(l),l=null),l||(l=Js(Hn[a.paint],!1,a.car),l.userData.kind=a.car,Mn.add(l),Cr.set(a.id,l),ad(l,!!$.night),ta&&bp(l,ta),l.position.set(a.p[0],a.p[1],a.p[2])),l.userData.look!==c&&(l.userData.look=c,Kc(l,Hn[a.paint],a.pattern,Hn[a.second]),(a.rims!=="Chrome"||l.userData.rimSkin)&&C0(l,Ho[a.rims][0]));let[h,f,p,u,d,y]=a.p,g=Math.min(.4,(t-a.seen)/1e3),x=h+d*g,_=p+y*g,S=Math.hypot(x-l.position.x,_-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Fe(l.position.x,x,S),Fe(l.position.y,f,S),Fe(l.position.z,_,S)),l.rotation.y+=Pe(l.rotation.y,u)*S;for(let v of l.userData.wheels)v.spin.rotation.x+=Math.hypot(d,y)*n/.52;e.add(a.id)}let i=Nt==="race"||Nt==="paused"||Nt==="done",s=Ui?.car.visible?[{id:"ghost",name:"Their ghost",colour:Eh[Ui.colour],x:Ui.car.position.x,y:Ui.car.position.y,z:Ui.car.position.z,h:Ui.car.rotation.y}]:[];if(En)for(let a of En.all)s.push({id:a.id,hot:He.it===a.id,name:(He.it===a.id?"IT: ":"")+a.name,colour:"#"+a.rival.paint.toString(16).padStart(6,"0"),x:a.x,y:a.y,z:a.z,h:a.h});if(se)for(let[a,l]of Pr)l.visible&&s.push({id:a,name:a,colour:Eh[a],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y});let r=$.roam&&Nt==="race"&&($.events.target||$.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];ZR.update(i&&(!Tn||Tn==="photo")?ea().map(a=>{let l=Cr.get(a.id);return{id:a.id,hot:He.it===a.id,name:(He.it===a.id?"IT: ":"")+ia(a),colour:Eh[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],w,n);for(let[a,l]of Cr)l.visible=e.has(a)&&Nt!=="menu",(Gt&&!Gt.peers.has(a)||!Gt)&&(Mn.remove(l),Cr.delete(a))}function ia(n){let t=i=>`${i.paint} ${i.car}`,e=Gt?[{id:Gt.id,paint:tr,car:Oi},...Gt.peers.values()].filter(i=>t(i)===t(n)).map(i=>i.id).sort():[];return t(n)+(e.length>1?` ${e.indexOf(n.id)+1}`:"")}function SM(){let n=document.createElement("li");n.textContent=`You: ${ia({id:Gt?.id,paint:tr,car:Oi})}`;let t=Gt&&[...Gt.peers.values()].find(e=>e.k);C("#mpFollow").hidden=!t,C("#mpWins").textContent=Zg(),t&&(C("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),C("#mpList").replaceChildren(n,...Gt?[...Gt.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${ia(e)}`,i}):[])}var ao={},Dg=0,Ng=0,Zg=()=>Gt&&Object.keys(ao).length?`Wins so far: you: ${ao.me||0}${[...Gt.peers.values()].map(n=>`, ${ia(n)}: ${ao[n.id]||0}`).join("")}`:"";function Ug(){let n=Gt&&!$.roam?[...Gt.peers.values()].filter(e=>e.time&&e.timeOn===$.id):[];if(C("#resFriends").hidden=!n.length,!(Gt&&!$.roam&&Nt==="done"?ea().some(e=>!(e.time&&e.timeOn===$.id)):!0)&&n.length&&Dg!==Ng&&!n.some(e=>e.counted)){Dg=Ng;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+we.toFixed(2)?e.id:"me";ao[i]=(ao[i]||0)+1}C("#resWins").textContent=Zg();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!Gt;C("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${ia(e)}: ${kn(e.time)}`,i}))}var d3=(n=ro?.car||w)=>({k:Nt==="menu"||!n?"":$.id,p:n?[n.x,n.y,n.z,Yg(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function js(n){let t=!!(Di.multiplayer.url&&Di.multiplayer.key),e=pt.get("mpAge");C("#mpWho").hidden=!t,C("#mpAge").hidden=!t||e!==null,C("#mpOut").hidden=!t||!!Gt||e!==!0,C("#mpIn").hidden=!Gt,C("#mpHere").hidden=!!Gt,C("#mpRoom").textContent=Gt?Gt.code:"",n!==void 0?C("#mpNote").textContent=n:t?e===!1&&(C("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):C("#mpNote").textContent="Playing with friends isn't switched on yet.",SM()}var Y1=null,Og=0,Sl=null,p3=()=>Y1||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{Y1=null,e.remove(),t()},document.head.append(e)});async function wM(n){if(pt.get("mpAge")!==!0)return;zh(),js("Joining\u2026");let t=++Og,e;try{e=await p3()}catch{return js("Can't load the friends part of the game. Check your connection and try again.")}t!==Og||Gt||(Gt=e.joinRoom(Di.multiplayer,n,{paint:tr,car:Oi,pattern:Tl,second:Th,rims:Qo},{paint:Object.keys(Hn),car:Object.keys(Is),pattern:Object.keys(io),second:Object.keys(Hn),rims:Object.keys(Ho)},d3,{players(){SM()},go(i){Nt==="race"&&$.id===i&&!$.roam||xn(i)},done(){Nt==="done"&&Ug()},tag(i,s){He.hear(s,i.id,$.roam&&Nt!=="menu"?$.id:"")},tagged(i,s){He.heard(s,i.id)},news(i,s){ds(`${ia(i)} ${s==="in"?"joined":s==="out"?"left":`says: ${w0[s]}`}`),de(s==="out"?330:740,.1,.05),Nt==="done"&&Ug()},status(i){i==="full"?(Gt=null,js(`That room is full (${4} players).`)):js(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&Sl?ds("Connection to your friends lost. Trying again\u2026"):i==="in"&&Sl===!1&&ds("Back with your friends"),i==="in"?Sl=!0:Sl&&(Sl=!1)}}),js("Joining\u2026"))}function zh(){Jg(),Og++,Sl=null,ao={},Dg=0;let n=Gt;Gt=null,n?.leave(),js("")}var hp=0,up=0,En=null,He=Q_(n=>Gt?.tell(n),g3),Jg=()=>{He.stop(),hp=0,En?.stop(),En=null},ns=()=>Gt?Gt.id:"me",wl=n=>n===ns()?"You":En?En.all.find(t=>t.id===n)?.name:Gt?.peers.has(n)?ia(Gt.peers.get(n)):"Someone who left",EM=()=>Gt?[Gt.id,...Gt.peers.keys()]:["me",...ue.map((n,t)=>"bot"+t)],TM=n=>[...$.roam&&Nt!=="menu"?[{id:ns(),x:w.x,y:w.y,z:w.z,vx:w.vx,vz:w.vz}]:[],...En?En.all.map(t=>({id:t.id,x:t.x,y:t.y,z:t.z,vx:Math.sin(t.h)*t.v,vz:Math.cos(t.h)*t.v})):[],...ea().filter(t=>n-t.seen<2e3).map(t=>{let e=Math.min(.4,(n-t.seen)/1e3);return{id:t.id,x:t.p[0]+t.p[4]*e,y:t.p[1],z:t.p[2]+t.p[5]*e,vx:t.p[4],vz:t.p[5]}})],m3=()=>{let n=Math.ceil(He.left),t=`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`;return He.it===ns()?`You're it! Touch another car  ${t}`:`${wl(He.it)} is it. Keep away!  ${t}`};function AM(n){let t="Nobody else is in your room yet. Tag needs at least one friend, or leave the room to play the rivals.";if(Gt&&!Gt.peers.size){C("#mpNote").textContent=C("#mapNote").textContent=t,Nt!=="menu"&&ds(t);return}Dd(),He.begin(typeof n=="string"?n:$.roam&&Nt!=="menu"?$.id:"roam",EM())}function g3(n,t){if(n==="go"){xn(t.k);let e=s=>EM().sort().indexOf(s)*Math.PI/2,i=e(ns());if(zg(Math.sin(i)*14,Math.cos(i)*14,i),!Gt){En=tv(ue,$);for(let s of En.all)En.line(s,e(s.id))}ze=t.it===ns()?jn.head:0,dn(ze?"YOU'RE IT!":"DRIVE AWAY!",2),ds(ze?"Count to five, then touch another car":`${wl(t.it)} is it`),Rg([60,40,60])}else if(n==="it"){let e=t.id===ns();t.joined?ds(`A game of tag is on. ${e?"You are":`${wl(t.id)} is`} it`):t.by===ns()?(dn("GOT THEM!",1.4),fs(.8),Ve("tagged"),[784,1047].forEach((i,s)=>setTimeout(()=>de(i,.15),s*90))):e?(dn("YOU'RE IT!",2),fi=Math.max(fi,.35),de(180,.4,.1),Rg([80,40,80])):(ds(`${wl(t.id)} is it now`),de(520,.1,.05))}else if(n==="time")dn("TIME'S UP",2),de(196,.5,.1);else if(n==="off")ds("Nobody else is here, so the game of tag is over");else if(n==="end"){let e=r=>r===ns()?"me":r;if(Gt)for(let r of t)r.won&&(ao[e(r.id)]=(ao[e(r.id)]||0)+1);let i=t.find(r=>r.id===ns())?.won,s=t.filter(r=>r.won).map(r=>wl(r.id));if(i&&Ve("tagWins"),Nt==="menu"||!$.roam)return;Nt==="race"&&Hh(),C("#tagTitle").textContent=i&&s.length===1?"You win!":s.length?`${s.join(" and ")} ${s.length>1?"win":"wins"}`:"Time's up",C("#tagRows").replaceChildren(...t.map(r=>{let o=document.createElement("li"),a=document.createElement("span"),l=document.createElement("b");return a.textContent=(r.won?"\u{1F3C6} ":"")+wl(r.id),l.textContent=r.late?"joined late":`${r.secs.toFixed(1)} s`,o.append(a,l),o})),C("#tagWins").textContent=Zg(),Ll(),$e("tagDone"),i&&(Ei=1.5,[523,659,784,1047].forEach((r,o)=>setTimeout(()=>de(r,.25),o*130))),En?.stop(),En=null}}function RM(n,t){if(hp=0,!He.map||En&&Nt!=="race")return;let e=En?Math.min(.1,n):n,i=TM(t);if(He.step(e,ns(),i,!!En),En)for(let o of i)o.secs=He.timeOf(o.id);if(En?.step(e,i,He.it,He.ready,o=>He.chase(o,i)),!He.on)return;if(He.it===ns()){hp=He.ready?He.chase(ns(),i):0,Nt==="race"&&ze<=0&&(w.nitro=Math.min(1,w.nitro+e*.05));return}let s=i.find(o=>o.id===He.it),r=s?Math.hypot(s.x-w.x,s.z-w.z):999;r<70&&Nt==="race"&&(up-=e)<=0&&(up=Rt(r/60,.3,1),de(150,.08,.06))}for(let n of["#mpTag","#tagGo","#tagAgain"])C(n).onclick=AM;C("#tagRoam").onclick=()=>Il();function bg(n,t){let e=Math.max(0,we-pp)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(Nt==="race"||Nt==="paused")&&ze<=0&&!!r,n.visible&&(n.position.set(Fe(s[0],r[0],o),Fe(s[1],r[1],o),Fe(s[2],r[2],o)),n.rotation.y=s[3]+Pe(s[3],r[3])*o)}function x3(n,t,e,i){if($.roam)return Math.atan(($.heightAt(n+e*1.4,t+i*1.4)-$.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=$.S[Math.max(0,w.i-1)],r=$.S[Math.min($.n,w.i+1)];return s.lift>r.lift+1?Ah:Math.atan((r.y-s.y)/(2*un))*(s.t.x*e+s.t.z*i)}function y3(n,t){if(!$.roam)for(let e of Rh()){let i=Math.abs(e.i-w.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&Nt==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Qn?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!vn.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of oM)Math.random()<n*26&&sn.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,$.S[e.i].patch?$.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function Lh(n,t){let e=Math.hypot(w.vx,w.vz),i=Nt==="race"||!!Tn,s=w.boost>0&&i,r=Math.sin(w.h),o=Math.cos(w.h),a=oi.userData;oi.position.set(w.x,w.y,w.z),oi.rotation.y=Yg();let l=Qn?.5:1;a.body.rotation.z=Rt(zn.roll,-.12,.12)*l,a.body.rotation.x=Rt(zn.pitch+(w.air?-.06:0),-.11,.11)*l,a.body.position.y=Rt(zn.y,-.22,.1)*l;for(let T of $.hazards)T.fly&&T.hit&&Nt!=="paused"&&(T.mesh.position.x+=T.fly.x*n,T.mesh.position.y+=T.fly.y*n,T.mesh.position.z+=T.fly.z*n,T.fly.y-=24*n,T.mesh.rotation.x+=9*n,T.mesh.position.y<-60&&(T.fly=null));let c=fn.brake&&Nt==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,Al=Fe(Al,w.air?0:Math.atan($.S[w.i].bank),Math.min(1,n*10)),oi.rotation.z=Al,Ah=Fe(Ah,w.air?Math.atan(w.vy/Math.max(20,e))*.6:x3(w.x,w.z,r,o),Math.min(1,n*14)),oi.rotation.x=-Ah;for(let T of a.flames)T.visible=s,s&&T.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Qn?1:.75+Math.random()*.6);let{particles:h,shake:f}=vn.settings,p=!!yg(),u=!$.roam&&!!$.S[w.i].tunnel;for(let T of a.wheels)T.spin.rotation.x+=e*n/.52,T.front&&(T.hub.rotation.y=Rt(w.steer*.42-(w.drifting?w.lead*.9:0),-.5,.5));if(i&&!w.air&&ze<=0){let T=!w.drifting&&Math.abs(w.steer)>.8&&e>32;if(oM.forEach((P,N)=>{let H=w.x-r*1.32+o*P,nt=w.z-o*1.32-r*P,q=w.y+Math.sin(Al)*P;w.drifting&&sn.mark(N,H,q,nt),h&&(w.drifting?(Math.random()<n*40&&sn.puff(H,q+.35,nt,w.charge>2.4?16743092:w.charge>1.7?16755797:w.charge>=an.longDrift?8837375:16053752,-w.vx*.1,1.4,-w.vz*.1,.7,2.5,.7,.42),w.charge>=an.longDrift&&Math.random()<n*14&&sn.spark(H,q+.1,nt,w.vx*.55,w.vz*.55)):p&&e>16&&!$.S[w.i].tunnel?Math.random()<n*e*.5&&sn.puff(H,q+.25,nt,$.roam?$.weather.dust:$.biome.dust,w.vx*.35,1.6,w.vz*.35,.5,3,.4,.3):$.S[w.i].patch&&e>10?Math.random()<n*25&&sn.puff(H,q+.3,nt,$.biome.dust,-w.vx*.08,1,-w.vz*.08):T&&Math.random()<n*40&&sn.puff(H,q+.25,nt,14672874,w.vx*.6,.7,w.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(fn.gas||Ds)&&!fn.brake)for(let P of[-.55,.55])Math.random()<n*10&&sn.puff(w.x-r*2.45+o*P,w.y+.47,w.z-o*2.45-r*P,11449792,w.vx*.86,.4,w.vz*.86,.24,1.2,.2,.3)}if((!w.drifting||w.air||!i)&&sn.lift(),sn.streak(n,e,Qn||Nt!=="race"?0:Math.max(Rt((e-38)/30,0,1)*.55,w.draft>.1?.8:0)),Ei>0&&!Qn&&h){Ei-=n;for(let T=0;T<3;T++)sn.puff(w.x+r*12+(Math.random()-.5)*14,w.y+6+Math.random()*3,w.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}sn.update(n),sn.drift(n,De.position,!u&&!Qn&&(h||!!yg()),!h);let d=Nt==="race"||Tn==="watch"&&!je.paused;if(p1(d||Nt==="menu"?yg():"",u),p&&!$.roam&&h&&i&&ze<=0){for(let T of Rh())if(Math.abs(T.i-w.i)<45&&Math.random()<n*14){let P=$.S[T.i].t;sn.puff(T.x-P.x*1.6,T.car.position.y+.4,T.z-P.z*1.6,$.biome.dust,P.x*14,1.8,P.z*14,.55,3.4,.5,.3)}}if(Nt!=="paused"&&y3(n,i&&ze<=0),bg(iM,se?null:es?.path),Ui&&bg(Ui.car,Ui.path),se)for(let[T,P]of Pr)Nt!=="podium"&&bg(P,se.runs.find(N=>N.seat===T)?.path);let y=De.aspect<1?1.3:1,g=jo==="Far"?1.6:1,x=(8.4+(s&&!Qn?1.2:0))*y*g,_=w.drifting?w.h+Pe(w.h,Math.atan2(w.vx,w.vz))*.5:w.h;if(Qn||Nt!=="race")Er=_,wh=0;else for(let T=n;T>0;T-=.01){let P=Math.min(.01,T);wh+=(Pe(Er,_)*200-wh*24)*P,Er+=wh*P}let S=new W(w.x-Math.sin(Er)*x,w.y+3.35*y*g,w.z-Math.cos(Er)*x);op.lerp(S,1-Math.exp(-11*n)),De.position.copy(op);let v=w.vx*o-w.vz*r,E=!Qn&&Nt==="race";for(let T=n;T>0;T-=.01){let P=Math.min(.01,T);Qd+=(((E?Rt(-v*.09,-1.7,1.7):0)-Sh)*55-Qd*11)*P,Sh+=Qd*P,bh+=((w.y+(E?zn.y*2.2:0)-bl)*110-bh*15)*P,bl+=bh*P}E||(bl=w.y,bh=0),De.position.x+=Math.cos(Er)*Sh,De.position.z-=Math.sin(Er)*Sh,De.position.y=bl+3.35*y*g,ap&&f&&fi>W1+.04&&O1(fi*1.5,90+fi*350),W1=fi=Math.max(0,fi-n*1.6);let M=f?fi+(s?.06:0)+Rt((e-42)/12,0,1)*.055:0;if(De.position.x+=(Math.random()-.5)*M,De.position.y+=(Math.random()-.5)*M,De.lookAt(w.x+r*6,Fe(w.y,bl,.5)+1.5,w.z+o*6),jo==="Bonnet"&&Nt!=="menu"){let T=Math.sin(_),P=Math.cos(_);De.position.set(w.x+T*.8,w.y+1.62,w.z+P*.8),De.position.x+=(Math.random()-.5)*M*.4,De.position.y+=(Math.random()-.5)*M*.4,De.lookAt(w.x+T*14,w.y+1.1,w.z+P*14)}if(Nt==="podium")Nh.film(De,n);else if(Kg){El+=Qn?0:n*.35;let T=De.aspect<1?9.5:7.4;De.position.set(w.x+Math.sin(w.h+El)*T,w.y+2.3,w.z+Math.cos(w.h+El)*T),De.lookAt(w.x,w.y+.75,w.z)}else if(Nt==="menu"){El+=Qn?0:n*.13;let T=w.h+Math.sin(El)*.55-.35,P=De.aspect<1?17:13;De.position.set(w.x+r*3+Math.sin(T)*P,w.y+2.6,w.z+o*3+Math.cos(T)*P),De.lookAt(w.x+r*3,w.y+1.1,w.z+o*3)}LM(Tn!=="watch"&&["podium","menu","done"].includes(Nt)),_g=Fe(_g,Qn||Nt!=="race"?0:Rt(zn.roll,-.1,.1)*.45,Math.min(1,n*6)),De.rotateZ(-_g);let m=Qn?64:62+Rt(e/an.top,0,1.2)**1.5*17+(s?7+w.punch*9:0);if(De.fov=Fe(De.fov,m,Math.min(1,n*(s&&w.punch>.5?10:5))),De.updateProjectionMatrix(),Tn&&je.film(w,n),f3(n,performance.now()),$.sky.position.set(De.position.x,0,De.position.z),$.roam?$.frame(w,Nt==="paused"?0:n,!!Gt||!!En,vn.settings.level==="low",()=>{de(392,.35,.05),de(494,.35,.05)}):$.lights?.frame(w),$.roam){ps.intensity=3.3*($.biome.dim||1)*$.weather.light;let T=$.weather.word();T&&Nt==="race"&&ds(T)}for(let T of ue)T.car.visible&&I0(T.car,De);for(let T of Cr.values())T.visible&&I0(T,De);for(let T of $.slices)T.visible=T.userData.z-w.z>-350&&T.userData.z-w.z<750;ps.position.set(w.x-38,w.y+44,w.z-28),ps.target.position.set(w.x,w.y,w.z),C("#time").textContent=ce?Math.max(0,ce.left).toFixed(1):kn(we),C("#clockChip").classList.toggle("hurry",!!ce&&ce.left<6);let b=He.on?m3():$.roam?$.events.line||$.traffic.line:"";C("#event").classList.toggle("hot",He.on&&He.it===ns()),C("#event").textContent!==b&&(C("#event").textContent=b),Ig>0&&(Ig-=n)<=0&&(C("#split").textContent="");let D=C("#lights"),R=Nt==="race"&&!$.roam&&!(ce?.stage>1)&&we<.8?ze>0?String(3-Math.ceil(ze)+1):"go":"";D.dataset.n!==R&&(D.dataset.n=R),D.classList.toggle("now",ze>0&&ze<.7);let U=Math.round(e*3.6);C("#speed").textContent=Math.round(m0(e*3.6)),C("#gear").textContent=qR.draw(U,s,n),C("#place").textContent=$.roam?$.count():Oe?`${Oe.score.toLocaleString("en")} points`:ce?`Stage ${ce.stage}`:_e?`${oo(Ch())} of ${mh(_e)}`:oo(Ch());let k=!!_e&&Nt==="race"&&ze<=0&&Ch()===mh(_e);C("#partsChip").classList.toggle("last",k),_e&&Nt==="race"&&!_e.over&&(C("#split").textContent=`${Bd($,w.i)<$.finish?"Cut":"Finish"} in ${Ts(Math.max(0,Bd($,w.i)-w.i)*un,10)}`,C("#split").className=k?"loss":"gain");let F=Oe&&Nt==="race"&&Oe.chain>=1;if(C("#chain").hidden=!F,F&&(C("#chainPoints").textContent=Math.round(Oe.chain).toLocaleString("en"),C("#chainTimes").textContent=`\xD7${ll(Oe)}`,C("#chain").dataset.n=ll(Oe),C("#chain").style.opacity=Rt(1.15-Oe.gap/B0,.25,1)),Oe&&Nt==="race"){let T=[...cl].reverse().find(([,P])=>P>Oe.score);C("#split").textContent=T?`${T[0]} ${T[1].toLocaleString("en")}`:"Gold!",C("#split").className=T?"":"gain"}(G1-=n)<=0&&(G1=.2,C("#gap").textContent=Nt==="race"&&ze<=0&&!$.roam?jR():""),C("#progress").style.width=Rt((w.i-$.start)/($.finish-$.start),0,1)*100+"%";let z=w.nitro>=Ag-.001&&Nt==="race"&&ze<=0;C("#charge").style.width=w.nitro*100+"%",C("#meter").classList.toggle("ready",z),C("#tNitro").classList.toggle("ready",z);let J=z?wi?"NITRO READY":ap?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${si("nitro")[0].toUpperCase()}`:"NITRO";C("#meterName").textContent!==J&&(C("#meterName").textContent=J),C("#rush").classList.toggle("on",s&&!Qn);let it=0,et=Rt(Math.round(e*1.8/un),25,70);for(let T=w.i+8;T<Math.min($.n,w.i+et);T++)if(Math.abs($.S[T].curve)>.016){it=Math.sign($.S[T].curve);break}(Nt!=="race"||ze>0)&&(it=0),it!==V1&&(V1=it,C("#turn").textContent=it?it>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",it&&de(it>0?700:760,.07,.045)),Nt==="race"&&!Ns?lo.update({counting:ze>0,bend:it,speed:e,drifting:w.drifting,ready:w.charge>=an.longDrift,nitro:z}):lo.hide(),nM.draw(w,Gt?ea().map(T=>({x:T.p[0],z:T.p[2],hot:He.it===T.id,paint:parseInt(Eh[T.paint].slice(1),16)})):se?[...Pr].filter(([,T])=>T.visible).map(([T,P])=>({x:P.position.x,z:P.position.z,paint:parseInt(Eh[T].slice(1),16)})):En?En.all.map(T=>({x:T.x,z:T.z,paint:T.rival.paint,hot:He.it===T.id})):$.roam?$.traffic.dots:ue,Hn[se&&yl(se)||tr]);let Y=w.drifting&&!w.air?Rt(.35+Math.abs(Pe(w.h,Math.atan2(w.vx,w.vz)))*1.2,0,1):0;Ud(d,e,Y,s,Nt==="race"&&w.scrape>0),_3(d&&ze<=0,n,r,o),CM()}var vh=0;function _3(n,t,e,i){let s=99,r=null,o=Gt?[...Cr.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(w.vx,w.vz)})):En?En.all:$.roam?$.traffic.heard:ue.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-w.x,c.z-w.z);h<s&&(s=h,r=c)}if(!r||!n){Nd(!1),vh=0;return}let a=r.x-w.x,l=r.z-w.z;Nd(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,vh&&t>0&&Math.abs(vh-s)<6?(vh-s)/t:0),vh=s}var Mh=0;function CM(){let n=$.roam?.3:Rt((w.i-$.start)/($.finish-$.start),0,1),t=Nt==="podium"?.9:Nt==="paused"?Mh:Nt!=="race"?0:ze>0?.2:w.boost>0||w.charge>1?1:n>.8?.9:.4+n*.4;Mh+=(t-Mh)*(t>Mh?.05:.01),x1($.roam?$.placeAt(w):$.biomeName,$.id,Mh,Nt==="paused")}function $e(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&C(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==Kg&&S3(n==="garage"),n==="title"&&$&&v3()}function v3(){let n=pt.get(na($.id)),t=is?.id===$.id,e=n&&ue.find(r=>n.time<=r.finishTime)?.medal,i=Le[$.biomeName];C("#trackName").textContent=`${i.emoji} ${$.id===ui()?"Today: ":""}${$.name}, ${i.label}${Fh($)}`,C("#bestLine").textContent=n?`Your best on this track: ${kn(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Beat these times to win a medal.",C("#titleMedals").replaceChildren(...ue.map(r=>qg(r,n&&n.time<=r.finishTime,`${r.medal}
${kn(r.finishTime)}`)));let s=H0();C("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",C("#challenge").hidden=!t,t&&(C("#challenge").textContent=`You've been challenged: beat ${kn(is.time)} on this track.${is.ghost?" Their ghost will race you.":""}`),C("#daily").textContent=t?"Race the challenge":"Race today's track",C("#lessonOpen").hidden=t||ve("races")>0||!!pt.get("lesson"),C("#toToday").hidden=!t||$.id===ui()}function ho(){Jg(),Ll(),Sr(),Nt="menu",Ie=null,ce=_e=Oe=null,lp.hide(),Wg(),lM(!1),Nh.hide(),gp(is?.id||ui()),co($.start-3),we=0,sn.clear(),vd(ue,$,0),Oh(),Ei=0,$e("title")}var Hh=()=>{if(Nt==="race"){Sr(),Nt="paused";for(let n in fn)fn[n]=!1;C("#tagGo").hidden=!$.roam||He.on&&!!Gt,C("#tagGo").textContent=He.on?"New game of tag":"Play tag",C("#restart").hidden=He.on,C("#events").classList.toggle("off",He.on),$e("pause")}},Il=()=>{Nt==="paused"&&(Nt="race",$e(null))};document.title=`${Di.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Di.gameName);var IM=()=>C("#paints").replaceChildren(...Object.entries(Hn).map(([n,t])=>{let e=document.createElement("button"),i=mp(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===tr),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(Lr(t),C("#paintNote").textContent=i?"":`Win the ${Tg(n).name} to unlock ${n} paint.`,!!i){tr=n,pt.set("paint",n),Gt?.change({paint:n});for(let s of C("#paints").children)s.ariaPressed=String(s===e)}},e}));IM();var M3=()=>{let n=sM();C("#patterns").replaceChildren(...Object.entries(io).map(([t,{need:e}])=>{let i=document.createElement("button"),s=n>=e;return i.type="button",i.className="carpick"+(s?"":" locked"),i.textContent=s?t:`\u{1F512} ${t}`,i.ariaPressed=String(t===Tl),i.onclick=()=>{if(Lr(void 0,t),C("#patternNote").textContent=s?"":`${t} needs ${e} badges. You have ${n}. The record book lists them.`,!!s){Tl=t,pt.set("pattern",t),Gt?.change({pattern:Tl}),C("#seconds").hidden=t==="Plain";for(let r of C("#patterns").children)r.ariaPressed=String(r===i)}},i})),C("#seconds").hidden=Tl==="Plain",C("#seconds").replaceChildren(...Object.entries(Hn).filter(([t])=>mp(t)).map(([t,e])=>{let i=document.createElement("button");return i.type="button",i.className="swatch",i.ariaLabel=`${t} pattern`,i.title=t,i.ariaPressed=String(t===Th),i.style.background="#"+e.toString(16).padStart(6,"0"),i.onclick=()=>{Th=t,pt.set("second",t),Lr(),Gt?.change({second:Th});for(let s of C("#seconds").children)s.ariaPressed=String(s===i)},i}))},Qo=Ho[pt.get("rims")]&&qo()>=Ho[pt.get("rims")][1]?pt.get("rims"):"Chrome",Sp=n=>{(n!=="Chrome"||oi.userData.rimSkin)&&C0(oi,Ho[n][0])},b3=()=>C("#rims").replaceChildren(...Object.entries(Ho).map(([n,[t,e]])=>{let i=document.createElement("button"),s=qo()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===Qo),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(Sp(n),C("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${qo()}. Daily goals and the Cup of the Week earn them.`,!!s){Qo=n,pt.set("rims",n),Gt?.change({rims:Qo});for(let r of C("#rims").children)r.ariaPressed=String(r===i)}},i}));Sp(Qo);function PM(){C("#cars").replaceChildren(...Object.entries(Is).map(([n,t])=>{let e=document.createElement("button"),i=L0(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===Oi),e.onclick=()=>{if(!i){jg(n),Z1(n),C("#carNote").textContent=gv(n);return}w3(n),PM(),C("#cars [aria-pressed=true]").focus()},e})),Z1(Oi)}function Z1(n){let t=Is[n];C("#carNote").textContent=t.about,C("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var Kg=!1,El=0;function S3(n){Kg=n,El=.6;for(let t of ue)t.car.visible=!n&&!$?.roam&&!Gt&&!se;n?(PM(),b3(),M3(),C("#paintNote").textContent=C("#rimNote").textContent=C("#patternNote").textContent=""):(jg(Oi),Lr(),Sp(Qo))}function LM(n){if(!n){De.view?.enabled&&De.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=C(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return LM(!1);t>e?De.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):De.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function w3(n){jg(n),n!==Oi&&(Oi=n,pt.set("car",n),Gt?.change({car:n}))}var J1=Oi;function jg(n){if(n===J1)return;J1=n;let t=oi;oi=Js(Hn[tr],!1,n),oi.position.copy(t.position),oi.rotation.copy(t.rotation),Lr(),Sp(Qo),Mn.remove(t),Mn.add(oi),ta&&bp(oi,ta),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var ep=["Chase","Far","Bonnet"],jo=ep.includes(pt.get("view"))?pt.get("view"):"Chase",DM=()=>{C("#view").textContent=`Camera: ${jo}`};function NM(){jo=ep[(ep.indexOf(jo)+1)%ep.length],pt.set("view",jo),DM(),Nt==="race"&&dn(`${jo} camera`,.8)}C("#view").onclick=NM;DM();C("#daily").onclick=()=>xn(is?.id||ui());var UM=()=>{C("#byDay").ariaPressed=String(!np),C("#byNight").ariaPressed=String(np)};for(let[n,t]of[["#byDay",!1],["#byNight",!0]])C(n).onclick=()=>{np=t,pt.set("night",t),UM()};C("#fickle").checked=ip;C("#fickle").onchange=n=>{ip=n.target.checked,pt.set("weather",ip)};UM();var OM=!1,E3=[C("#mapNote").textContent,'One car is "it" and has to touch another. After two minutes, whoever was it for the shortest time wins. Alone you play the three rivals, in a private room you play your friends.'];for(let[n,t]of[["#toExplore",!1],["#toTag",!0]])C(n).onclick=()=>{OM=t,C("#toExplore").ariaPressed=String(!t),C("#toTag").ariaPressed=String(t),C("#mapNote").textContent=E3[+t]};for(let[n,t]of[["#roam","roam"],["#isles","roam-isles"],["#frontier","roam-frontier"]])C(n).onclick=()=>OM?AM(t):xn(t);C("#tourOpen").onclick=()=>{Gh(),$e("tour")};C("#podDone").onclick=()=>{ho(),xM(),$e("cups")};C("#garageOpen").onclick=()=>$e("garage");C("#endlessOpen").onclick=()=>{let n=ve("marathonKm"),t=ve("knockRounds");$e("endless"),C("#endlessBest").textContent=[n&&`Your longest marathon is ${ji(n,2)}.`,t&&`Your best knockout is ${t} ${t===1?"round":"rounds"}.`].filter(Boolean).join(" ")};C("#cupsOpen").onclick=()=>{xM(),$e("cups")};C("#cupLevel").append(...Object.keys(eh).map(n=>new Option(n,n)));C("#cupLevel").onchange=n=>pt.set("cupLevel",n.target.value);C("#recordsOpen").onclick=()=>{FM(),$e("records")};function FM(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};C("#starCount").textContent=`You have ${qo()} star${qo()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,C("#goalList").replaceChildren(...Id().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":a.far),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;C("#totals").replaceChildren(...[["Races",ve("races")],["First places",ve("wins")],["Distance",ji(ve("km"),ve("km")<10?1:0)],["Time driving",e(ve("secs"))],["Top speed",yr(ve("top"))],["Longest drift",`${ve("longDrift").toFixed(1)} s`],["Longest jump",`${ve("longAir").toFixed(1)} s`],["Near misses",ve("near")],["Rivals passed",ve("passed")],["Things knocked over",ve("smash")],["Strikes",ve("strike")],["Longest marathon",ji(ve("marathonKm"))],["Best knockout",ve("knockRounds")],["Best drift run",ve("driftScore").toLocaleString("en")]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=rh();C("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,C("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won?"":a.far)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=pt.names().filter(a=>/^best4\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=Go(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];C("#bestNone").hidden=!!o.length,C("#bestRuns").replaceChildren(...o.map(a=>{let l=pt.get(na(a)),c=us(a),h=n("li",""),f=`${c.name}${Fh({mirror:c.mirror,biome:No(c)})}`;h.append(n("span",`${Le[c.place].emoji} ${f}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?Xo[P0(r[a])]+" ":""}${kn(l.time)}`));let p=n("button","Race");if(p.ariaLabel=`Race ${f}`,p.onclick=()=>xn(a),h.append(p),l.path){let u=n("button","Watch");u.ariaLabel=`Watch ${f}`,u.onclick=()=>{gp(a),co($.start),Gg("watch",{path:l.path,time:l.time})},h.append(u)}return h}))}var fp=!1,Rl="",Rr=!1,K1=()=>(fp?"m":"")+Rl;C("#tourMirror").onclick=()=>{fp=!fp,Gh()};C("#tourDrift").onclick=()=>{Rr=!Rr,Gh()};C("#slideGo").onclick=C("#overTracks").onclick=()=>{Gt&&zh(),Rr=!0,Gh(),$e("tour")};for(let[n,t]of[["#tourNight","n"],["#tourStorm","s"]])C(n).onclick=()=>{Rl=Rl===t?"":t,Gh()};function Gh(){Gt&&(Rr=!1),C("#tourDrift").hidden=!!Gt,C("#tourDrift").ariaPressed=String(Rr);let n=hl(),t=Rr?Object.fromEntries(Object.entries(n).map(([i,s])=>[i,mv(ih(s))])):Go(),e=Object.fromEntries(Dn.map((i,s)=>`tour-${s+1}${K1()}`).filter(i=>t[i]).map(i=>[i,t[i]]));C("#tourMirror").ariaPressed=String(fp),C("#tourNight").ariaPressed=String(Rl==="n"),C("#tourStorm").ariaPressed=String(Rl==="s"),C("#tourCount").textContent=`Medals on ${Object.keys(e).length} of ${Dn.length} tracks, ${Object.values(e).filter(i=>i===3).length} of them gold.${Rr?` Drive alone and slide for points: ${[...cl].reverse().map(([i,s])=>`${i.toLowerCase()} ${s.toLocaleString("en")}`).join(", ")}.`:""}`,C("#tourList").replaceChildren(...Dn.map(([i,s],r)=>{let o=`tour-${r+1}${K1()}`,a=document.createElement("button"),l=pt.get(na(o)),c=P0(e[o]),h=document.createElement("canvas"),f=document.createElement("span"),p=document.createElement("small");return h.width=h.height=96,h.ariaHidden="true",T3(h,o),f.textContent=`${No({place:s,storm:Rl==="s"}).emoji} ${i}`,p.textContent=Rr?n[o]?`${c?Xo[c]+" ":""}${n[o].toLocaleString("en")}`:"No score yet":l?`${c?Xo[c]+" ":""}${kn(l.time)}`:"Not raced yet",a.type="button",a.className="trackpick",a.append(h,f," ",p),a.ariaLabel=`${f.textContent} ${p.textContent}, ${Le[s].label}${c?`, ${c.toLowerCase()} medal`:""}`,a.onclick=()=>{if(Rr)return yM(o);Oe=null,Gt?.go(o),xn(o)},a}))}function T3(n,t){let e=U_(t),i=n.getContext("2d"),s=e.map(y=>y.x),r=e.map(y=>y.z),o=n.width,a=9,[l,c,h,f]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],p=(o-a*2)/Math.max(c-l,f-h),u=y=>o/2-(y.x-(l+c)/2)*p,d=y=>o/2-(y.z-(h+f)/2)*p;i.lineJoin=i.lineCap="round";for(let[y,g]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=y,i.strokeStyle=g,i.beginPath(),i.moveTo(u(e[0]),d(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(u(e[x]),d(e[x]),(u(e[x])+u(e[x+1]))/2,(d(e[x])+d(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(u(e.at(-1))-5,d(e.at(-1))-5,10,10)}var wp=b1({race:n=>{Gt?.go(n),xn(n)},best:n=>{let t=pt.get(na(n));return t?kn(t.time):""}});C("#buildOpen").onclick=()=>{wp.refresh(),$e("build")};C("#rebuild").onclick=()=>{let{id:n}=$;ho(),wp.edit(n),$e("build")};C("#mpOpen").onclick=()=>{let n=C("#mpTrack").value;wp.offer(C("#mpTrack")),C("#mpTrack").value=n,C("#mpTrack").selectedIndex<0&&(C("#mpTrack").value=""),$e("mp"),js(""),js()};C("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));C("#ageGo").onclick=()=>{let n=+C("#ageMonth").value,t=+C("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){C("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);pt.set("mpAge",i>=13),C("#ageYear").value="",C("#ageMonth").value="",C("#mpNote").textContent="",js(),C("#mp h2").focus()};C("#mpCreate").onclick=()=>wM(K_());var kM=()=>{let n=S0(C("#mpCode").value);n?wM(n):C("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};C("#mpJoin").onclick=kM;C("#mpCode").onkeydown=n=>{n.key==="Enter"&&kM()};C("#mpLeave").onclick=zh;C("#mpFollow").onclick=()=>{let n=Gt&&[...Gt.peers.values()].find(t=>t.k);n&&xn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...w0.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(Gt){Gt.say(e),ds(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));C("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${Gt.code}`:Gt.code;try{await navigator.clipboard.writeText(t),C("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{C("#mpNote").textContent=t}};C("#mpTrack").append(new Option("Today's track",""),...Dn.map(([n,t],e)=>new Option(`${Le[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>C("#mpTrack").value.startsWith("made-")?C("#mpTrack").value:C("#mpTrack").value?C("#mpTrack").value+(C("#mpMirror").checked?"m":"")+C("#mpSky").value:ui()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"],["#mpFrontier",()=>"roam-frontier"]])C(n).onclick=()=>{let e=t();Gt?.go(e),xn(e)};addEventListener("pagehide",()=>{Sr(),Gt?.leave()});C("#toToday").onclick=()=>{is=null,ho()};for(let n of document.querySelectorAll("[data-lesson]"))n.onclick=()=>xn("lesson");C("#taughtRace").onclick=()=>xn(ui());C("#random").onclick=()=>xn("practice-"+Math.random().toString(36).slice(2,8));var Ep=()=>ce?_p():_e?_e.won?xn(cg(_e).id):vp():se?Xg():Ie?sl(Ie)?r3():xn(Sd(Ie)):(Gt?.go($.id),xn($.id));C("#again").onclick=Ep;C("#marathonGo").onclick=()=>_p();C("#knockGo").onclick=()=>vp();C("#overAgain").onclick=Ep;C("#overShare").onclick=n=>Qg(n.currentTarget,aa);C("#turnGo").onclick=()=>Xg();C("#partyGo").onclick=()=>vM(+C("#partySize").value,+C("#partyRaces").value);C("#restart").onclick=()=>se?bM(null):ce?_p():_e?vp():xn($.id);C("#resume").onclick=Il;async function Qg(n,t){if(wi&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{C("#resNote").textContent=t}}C("#watch").onclick=()=>{je.paused=!1,Gg("watch")};C("#events").onclick=()=>{A3(),$e("eventList")};C("#eventsBack").onclick=()=>$e("pause");function A3(){C("#eventRows").replaceChildren(...$.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{zg(n.x,n.z,n.h),Il(),dn(n.name,1.6)},t.append(e,i,r),t}))}C("#photo").onclick=()=>{je.shot="Free",je.free.yaw=w.h+2.6,Gg("photo")};C("#filmBack").onclick=Vg;C("#filmPlay").onclick=()=>{je.paused=!je.paused,Bh()};C("#filmSpeed").onclick=()=>{je.speed={1:.5,.5:.25,.25:1}[je.speed],Bh()};C("#filmShot").onclick=()=>{je.shot=Ed[(Ed.indexOf(je.shot)+1)%Ed.length],Bh()};C("#filmAt").oninput=n=>{je.seek(+n.target.value),sn.clear(),Oh()};C("#filmSnap").onclick=async()=>{vn.render();let n=[Di.gameName,$.name+($.mirror?" (mirrored)":""),Tn==="watch"&&kn(pM)].filter(Boolean).join(", ");C("#filmNote").textContent=await Dv(Nr.domElement,n,`boot-sprint-${$.id}.png`,wi)};{let n=new Map,t=C("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?tp(-r*.008,o*.006):n.size===2&&tp(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>tp(0,0,Math.exp(Rt(i.deltaY,-120,120)*.002)),{passive:!0})}C("#share").onclick=n=>Qg(n.currentTarget,aa);C("#shareGhost").onclick=n=>Qg(n.currentTarget,cp);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?ho():$e(n.dataset.go));C("#mute").textContent=Ni.muted?"Sound off":"Sound on";C("#mute").onclick=n=>{Ld({muted:!Ni.muted}),n.currentTarget.textContent=Ni.muted?"Sound off":"Sound on",n.currentTarget.blur()};var j1=document.querySelectorAll("input.vol");for(let n of j1)n.value=Math.round(Ni.volume*100),n.oninput=()=>{Ld({volume:n.value/100});for(let t of j1)t.value=n.value},n.onchange=()=>de(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(Yo.volume*100),n.oninput=()=>{ag(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,Dd,{capture:!0});C("#auto").checked=Ds;C("#matched").checked=sp;C("#miles").checked=B_();C("#steerHelp").checked=rp;C("#brakeDrift").checked=Ir;C("#auto").onchange=n=>{tx(n.target.checked),pt.set("auto",Ds)};var BM=()=>{C("#unit").textContent=p0()};C("#miles").onchange=n=>{z_(n.target.checked),BM()};BM();C("#matched").onchange=n=>{sp=n.target.checked,pt.set("matched",sp)};C("#steerHelp").onchange=n=>{rp=n.target.checked,pt.set("help",rp)};C("#brakeDrift").onchange=n=>{Ir=n.target.checked,pt.set("brakeDrift",Ir),lo.words(wi,Ds,Ir)};function tx(n){Ds=n,C("#auto").checked=n,document.body.classList.toggle("auto",n),lo.words(wi,Ds,Ir)}tx(Ds);C("#pauseBtn").onclick=n=>{n.currentTarget.blur(),Hh()};function Tp(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===vn.match);for(let n of Ko)C("#gfx-"+n).checked=vn.settings[n];C("#gfxAuto").hidden=!vn.chosen,C("#gfxNote").textContent=vn.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${vn.settings.level[0].toUpperCase()+vn.settings.level.slice(1)}. It steps down if the race runs slowly.`}var zM=()=>{Tp(),$e("gfx")},dp=()=>$e(Nt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=zM;C("#gfxBack").onclick=dp;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{vn.pick(n.dataset.preset),Tp()};for(let n of Ko)C("#gfx-"+n).onchange=t=>{vn.toggle(n,t.target.checked),Tp()};C("#gfxAuto").onclick=()=>{vn.automatic(),Tp(),C("#gfxBack").focus()};var sa=null;function ra(n=""){C("#keyRows").replaceChildren(...Object.entries(rl).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=si(t).join(" or "),o.textContent=sa===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{sa=t,ra(`Press the new key for "${e}". Esc cancels.`),C(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),C("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=si(t.dataset.key).join(" or ");lo.words(wi,Ds,Ir)}function R3(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=sa,e=rl[t][0];sa=null,n.code==="Escape"?ra("Nothing changed."):ra(Ov(t,n.code)?`"${e}" is now ${si(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),C(`#keyRows [data-action=${t}]`).focus()}C("#keysOpen").onclick=()=>{ra(),$e("keys")};C("#keysReset").onclick=()=>{sa=null,Fv(),ra("The keys are back to how they started.")};C("#keysBack").onclick=C("#savesBack").onclick=()=>{sa=null,zM()};ra();Bv().then(()=>ra());var Fg=!1;C("#savesOpen").onclick=()=>{Fg=!1,C("#wipe").textContent="Delete everything saved",C("#saveNote").textContent="",C("#saveText").value="",$e("saves")};C("#saveCopy").onclick=async()=>{Sr();let n=await Vv();C("#saveText").value=n;try{await navigator.clipboard.writeText(n),C("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{C("#saveText").select(),C("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};C("#saveLoad").onclick=async()=>{let n=await Wv(C("#saveText").value);if(n<0)return void(C("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");C("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,$0(),setTimeout(()=>location.reload(),1400)};C("#wipe").onclick=()=>{if(!Fg){Fg=!0,C("#wipe").textContent="Press again to delete it all",C("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}$0(),pt.drop(()=>!0),location.reload()};var HM=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(C("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?Vg():e&&n.target!==C("#filmAt")?(n.preventDefault(),tp(...e)):n.code==="Space"&&Tn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),C("#filmPlay").click());return}if(sa)return void R3(n);if(n.code==="Escape")return C("#gfx").classList.contains("on")?dp():void(Nt==="paused"?Il():Hh());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(Nt==="done")return Ep();if(Nt==="menu"&&C("#title").classList.contains("on"))return xn(is?.id||ui());if(C("#turns").classList.contains("on"))return Xg()}if(Nt!=="race"&&Nt!=="done")return;let t=Td(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!se&&!(Ie&&Nt==="done"))return ce?_p():_e?vp():xn($.id);if(Nt==="race"){if(t==="camera")return NM();if(t==="reset"&&ze<=0)return xp();if(t==="nitro"){n.preventDefault(),n.repeat||Uh();return}HM.includes(t)&&(fn[t]=!0,n.preventDefault(),wi&&GM(!1),!n.repeat&&(t==="drift"||t==="brake"&&Ir)&&(w.tap=.2))}}});addEventListener("keyup",n=>{let t=Td(n.code);HM.includes(t)&&(fn[t]=!1)});addEventListener("blur",Hh);addEventListener("contextmenu",n=>{Nt==="race"&&n.preventDefault()});function GM(n){n===wi&&document.body.classList.contains("touch")===n||(wi=n,document.body.classList.toggle("touch",n),tx(pt.get("auto")??n))}wi&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&GM(!0)},{capture:!0});var C3=U1(fn,n=>{if(C("#film").classList.contains("on")){(n==="ok"||n==="pause")&&Vg();return}n==="pause"?C("#gfx").classList.contains("on")?dp():Nt==="paused"?Il():Hh():n==="reset"&&Nt==="race"&&ze<=0?xp():n==="nitro"&&Uh();let t=document.querySelector(".screen.on");if(!t)return;if(document.body.classList.add("pad"),["up","down","left","right"].includes(n))return pg(t,n);let e=t.contains(document.activeElement)&&document.activeElement.matches("button, a, input")&&document.activeElement;n==="ok"&&(e?e.click():Nt==="done"?Ep():t.id==="title"?xn(is?.id||ui()):t.querySelector(".primary")?.click()),n==="back"&&!["title","results","podium","turns","over"].includes(t.id)&&(t.id==="pause"?Il():t.id==="gfx"?dp():[...t.querySelectorAll("[data-go], #keysBack, #savesBack, #eventsBack, #tagRoam")].at(-1)?.click())});addEventListener("pointerdown",()=>document.body.classList.remove("pad"));document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),fn[n.dataset.k]=e,e&&w&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&Ir)&&(w.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var oa=C("#steer"),kg=oa.querySelectorAll("b"),Dh=null,VM=n=>{let t=oa.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);fn.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),kg[0].classList.toggle("on",fn.axis>0),kg[1].classList.toggle("on",fn.axis<0)},I3=n=>{if(n.pointerId===Dh){Dh=null,fn.axis=0;for(let t of kg)t.classList.remove("on")}};oa.addEventListener("pointerdown",n=>{n.preventDefault(),Dh=n.pointerId,oa.setPointerCapture?.(Dh),VM(n)});oa.addEventListener("pointermove",n=>{n.pointerId===Dh&&VM(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])oa.addEventListener(n,I3);oa.addEventListener("contextmenu",n=>n.preventDefault());C("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),Uh()});C("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());C("#tNitro").onclick=n=>{n.detail===0&&Uh()};C("#tReset").onclick=()=>{Nt==="race"&&ze<=0&&xp()};var Kd=0,jd=0;function P3(n){Nt==="race"&&(++Kd<=0||(jd+=Math.min(1,n),!(Kd<120&&jd<3)&&(Kd=vn.report(Kd/jd)?-30:0,jd=0)))}var Cl=!!pt.get("fps"),Sg=0,wg=performance.now();C("#fps").hidden=!Cl;C("#gfx-fps").checked=Cl;C("#gfx-fps").onchange=n=>{Cl=n.target.checked,pt.set("fps",Cl),C("#fps").hidden=!Cl};function L3(n){Sg++,!(n-wg<500)&&(Cl&&(C("#fps").textContent=`${Math.round(Sg*1e3/(n-wg))} fps`),Sg=0,wg=n)}var Pl=1/120,Q1=performance.now(),Ih=0,pp=0,tM=0,wr=null,Tr=ue.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function D3(){wr={P:w,x:w.x,y:w.y,z:w.z,h:w.h},ue.forEach((n,t)=>Tr[t].from.copy(Tr[t].to)),uM(Pl),fM(Pl),ue.forEach((n,t)=>{Tr[t].to.copy(n.car.position),Tr[t].from.distanceToSquared(Tr[t].to)>16&&Tr[t].from.copy(Tr[t].to)})}function N3(n,t){if(Nt!=="race"||wr?.P!==w||Math.hypot(w.x-wr.x,w.z-wr.z)>4)return pp=0,Lh(n,t);let e=Ih/Pl,{x:i,y:s,z:r,h:o}=w;pp=Pl-Ih,w.x=Fe(wr.x,i,e),w.y=Fe(wr.y,s,e),w.z=Fe(wr.z,r,e),w.h=wr.h+Pe(wr.h,o)*e,$.roam||ue.forEach((a,l)=>a.car.position.lerpVectors(Tr[l].from,Tr[l].to,e)),Lh(n,t),Object.assign(w,{x:i,y:s,z:r,h:o})}function WM(n){let t=(n-Q1)/1e3,e=Math.min(.1,t);for(Q1=n,Ih+=e,ap=C3(),P3(t),L3(n),RM(t,n);Ih>=Pl;)Nt==="race"&&D3(),Ih-=Pl;Nt==="done"&&!Tn&&!Gt&&!Qn&&(kh-=e)<0&&mM("back"),Tn==="photo"?(Lh(0,n),Ud(!1,0)):Tn?(n3(e),Lh(je.paused?0:e*je.speed,n)):Nt!=="paused"?N3(e,n):(Ud(!1,0),CM()),Cg>0&&(Cg-=e)<=0&&(C("#msg").textContent=""),Pg>0&&(Pg-=e)<=0&&(C("#toast").textContent=""),(Nt!=="paused"||Tn||(tM-=e)<=0)&&(vn.render(),tM=1/6),requestAnimationFrame(WM)}a1();q0();ho();addEventListener("hashchange",()=>{(G0(location.hash)||location.hash.startsWith("#room="))&&location.reload()});var eM=location.hash.startsWith("#room=")&&S0(location.hash);eM&&(C("#mpCode").value=eM,$e("mp"),js(Di.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(WM);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={get slides(){return Oe},startSlides:yM,times:ll,keys:fn,step:n=>{uM(n),fM(n)},start:xn,rivals:ue,nitro:Uh,get P(){return w},get track(){return $},get state(){return Nt},get clock(){return we},gfx:vn,skip:()=>{ze=0},respawn:xp,get share(){return aa},get ghostLink(){return cp},get guest(){return Ui},get rec(){return Dr},packGhost:T0,unpackGhost:A0,makeBand:og,get cup(){return Ie},add:Ve,most:Ks,goals:Id,badges:rh,total:ve,stars:qo,reel:je,get film(){return Tn},get late(){return pp},camera:De,renderer:Nr,scene:Mn,draw:Lh,moveFocus:pg,tag:{get it(){return He.it},get on(){return He.on},get left(){return He.left},players:()=>TM(performance.now()),frame:n=>RM(n,performance.now())}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
