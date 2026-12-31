(()=>{var C0=0,Ad=1,I0=2;var Ur=1,P0=2,Xo=3,fr=0,Tn=1,De=2,Ls=0,dr=1,Zn=2,Rd=3,Cd=4,L0=5;var Fr=100,D0=101,N0=102,U0=103,F0=104,O0=200,B0=201,z0=202,k0=203,Id=204,Pd=205,H0=206,G0=207,V0=208,W0=209,X0=210,$0=211,q0=212,Y0=213,Z0=214,oh=0,ah=1,lh=2,Ao=3,ch=4,hh=5,uh=6,fh=7,dl=0,J0=1,K0=2,fs=0,pl=1,ml=2,gl=3,Or=4,xl=5,_l=6,yl=7;var Ld=300,Ds=301,pr=302,vl=303,Ml=304,ir=1e3,rs=1001,dh=1002,an=1003,Hh=1004;var Dd=1005;var ni=1006,j0=1007;var Br=1008;var di=1009,Nd=1010,Ud=1011,$o=1012,Gh=1013,Yi=1014,si=1015,An=1016,Vh=1017,Wh=1018,zr=1020,Fd=35902,Od=35899,Bd=1021,zd=1022,Zi=1023,as=1026,ds=1027,Xh=1028,$h=1029,mr=1030,qh=1031;var Yh=1033,Sl=33776,bl=33777,El=33778,wl=33779,Zh=35840,Jh=35841,Kh=35842,jh=35843,Qh=36196,tu=37492,eu=37496,nu=37488,iu=37489,Tl=37490,su=37491,ru=37808,ou=37809,au=37810,lu=37811,cu=37812,hu=37813,uu=37814,fu=37815,du=37816,pu=37817,mu=37818,gu=37819,xu=37820,_u=37821,yu=36492,vu=36494,Mu=36495,Su=36283,bu=36284,Al=36285,Eu=36286;var Oa=2300,ph=2301,sh=2302,md=2303,gd=2400,xd=2401,_d=2402;var Q0=3200;var qo=0,tg=1,Ns="",vn="srgb",Ba="srgb-linear",za="linear",Oe="srgb";var rh=7680;var eg=519,ng=512,ig=513,sg=514,kd=515,rg=516,og=517,Hd=518,Gd=519,Vd=35044;var Wd="300 es",Di=2e3,Ro=2001;function Sy(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var by={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(by.Float16Array=Float16Array);function Ey(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ag(){let n=ka("canvas");return n.style.display="block",n}var zm={},Co=null;function Ha(...n){let t="THREE."+n.shift();Co?Co("log",t,...n):console.log(t,...n)}function lg(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function le(...n){n=lg(n);let t="THREE."+n.shift();if(Co)Co("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function he(...n){n=lg(n);let t="THREE."+n.shift();if(Co)Co("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ni(...n){let t=n.join(" ");t in zm||(zm[t]=!0,le(...n))}function cg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var hg={[oh]:oh,[lh]:uh,[ch]:ch,[Ao]:hh,[ah]:ah,[uh]:lh,[fh]:fh,[hh]:Ao},ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],km=1234567,Da=Math.PI/180,Io=180/Math.PI;function Us(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]+"-"+qn[t&255]+qn[t>>8&255]+"-"+qn[t>>16&15|64]+qn[t>>24&255]+"-"+qn[e&63|128]+qn[e>>8&255]+"-"+qn[e>>16&255]+qn[e>>24&255]+qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]).toLowerCase()}function ye(n,t,e){return Math.max(t,Math.min(e,n))}function Xd(n,t){return(n%t+t)%t}function wy(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Ty(n,t,e){return n!==t?(e-n)/(t-n):0}function Na(n,t,e){return(1-e)*n+e*t}function Ay(n,t,e,i){return Na(n,t,1-Math.exp(-e*i))}function Ry(n,t=1){return t-Math.abs(Xd(n,t*2)-t)}function Cy(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Iy(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Py(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ly(n,t){return n+Math.random()*(t-n)}function Dy(n){return n*(.5-Math.random())}function Ny(n){n!==void 0&&(km=n);let t=km+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Uy(n){return n*Da}function Fy(n){return n*Io}function Oy(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function By(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Rl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function zy(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),m=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*m,a*c);break;case"YZY":n.set(l*m,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*m,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $d(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function qd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Tu={DEG2RAD:Da,RAD2DEG:Io,generateUUID:Us,clamp:ye,euclideanModulo:Xd,mapLinear:wy,inverseLerp:Ty,lerp:Na,damp:Ay,pingpong:Ry,smoothstep:Cy,smootherstep:Iy,randInt:Py,randFloat:Ly,randFloatSpread:Dy,seededRandom:Ny,degToRad:Uy,radToDeg:Fy,isPowerOfTwo:Oy,ceilPowerOfTwo:By,floorPowerOfTwo:Rl,setQuaternionFromProperEuler:zy,normalize:qd,denormalize:$d},dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ui=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],m=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(u!==_||l!==m||c!==d||h!==g){let f=l*m+c*d+h*g+u*_;f<0&&(m=-m,d=-d,g=-g,_=-_,f=-f);let x=1-a;if(f<.9995){let M=Math.acos(f),E=Math.sin(M);x=Math.sin(x*M)/E,a=Math.sin(a*M)/E,l=l*x+m*a,c=c*x+d*a,h=h*x+g*a,u=u*x+_*a}else{l=l*x+m*a,c=c*x+d*a,h=h*x+g*a,u=u*x+_*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],m=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*m,t[e+1]=l*g+h*m+c*u-a*d,t[e+2]=c*g+h*d+a*m-l*u,t[e+3]=h*g-a*u-l*m-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),m=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=m*h*u+c*d*g,this._y=c*d*u-m*h*g,this._z=c*h*g+m*d*u,this._w=c*h*u-m*d*g;break;case"YXZ":this._x=m*h*u+c*d*g,this._y=c*d*u-m*h*g,this._z=c*h*g-m*d*u,this._w=c*h*u+m*d*g;break;case"ZXY":this._x=m*h*u-c*d*g,this._y=c*d*u+m*h*g,this._z=c*h*g+m*d*u,this._w=c*h*u-m*d*g;break;case"ZYX":this._x=m*h*u-c*d*g,this._y=c*d*u+m*h*g,this._z=c*h*g-m*d*u,this._w=c*h*u+m*d*g;break;case"YZX":this._x=m*h*u+c*d*g,this._y=c*d*u+m*h*g,this._z=c*h*g-m*d*u,this._w=c*h*u-m*d*g;break;case"XZY":this._x=m*h*u-c*d*g,this._y=c*d*u-m*h*g,this._z=c*h*g+m*d*u,this._w=c*h*u+m*d*g;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],m=i+a+u;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gf.copy(this).projectOnVector(t),this.sub(Gf)}reflect(t){return this.sub(Gf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gf=new $,Hm=new Ui,xe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],m=i[2],d=i[5],g=i[8],_=s[0],f=s[3],x=s[6],M=s[1],E=s[4],v=s[7],w=s[2],y=s[5],p=s[8];return r[0]=o*_+a*M+l*w,r[3]=o*f+a*E+l*y,r[6]=o*x+a*v+l*p,r[1]=c*_+h*M+u*w,r[4]=c*f+h*E+u*y,r[7]=c*x+h*v+u*p,r[2]=m*_+d*M+g*w,r[5]=m*f+d*E+g*y,r[8]=m*x+d*v+g*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,m=a*l-h*r,d=c*r-o*l,g=e*u+i*m+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=m*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vf.makeScale(t,e)),this}rotate(t){return Ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vf.makeRotation(-t)),this}translate(t,e){return Ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vf=new xe,Gm=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vm=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ky(){let n={enabled:!0,workingColorSpace:Ba,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(s.r=To(s.r),s.g=To(s.g),s.b=To(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ns?za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ba]:{primaries:t,whitePoint:i,transfer:za,toXYZ:Gm,fromXYZ:Vm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:i,transfer:Oe,toXYZ:Gm,fromXYZ:Vm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}var be=ky();function Rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function To(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ao,mh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ao===void 0&&(ao=ka("canvas")),ao.width=t.width,ao.height=t.height;let s=ao.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ao}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ka("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Rs(e[i]/255)*255):e[i]=Rs(e[i]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hy=0,Po=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hy++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wf(s[o].image)):r.push(Wf(s[o]))}else r=Wf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Wf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var Gy=0,Xf=new $,ii=class n extends ls{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=rs,s=rs,r=ni,o=Br,a=Zi,l=di,c=n.DEFAULT_ANISOTROPY,h=Ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=Us(),this.name="",this.source=new Po(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xf).x}get height(){return this.source.getSize(Xf).y}get depth(){return this.source.getSize(Xf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ld)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ir:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case dh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ir:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case dh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=Ld;ii.DEFAULT_ANISOTROPY=1;var $e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ye(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],m=l[1],d=l[5],g=l[9],_=l[2],f=l[6],x=l[10];if(Math.abs(h-m)<.01&&Math.abs(u-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,v=(d+1)/2,w=(x+1)/2,y=(h+m)/4,p=(u+_)/4,S=(g+f)/4;return E>v&&E>w?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=y/i,r=p/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=y/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=p/r,s=S/r),this.set(i,s,r,e),this}let M=Math.sqrt((f-g)*(f-g)+(u-_)*(u-_)+(m-h)*(m-h));return Math.abs(M)<.001&&(M=1),this.x=(f-g)/M,this.y=(u-_)/M,this.z=(m-h)/M,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gh=class extends ls{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ii({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Po(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends gh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ga=class extends ii{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xh=class extends ii{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,m,d,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,m,d,g,_,f)}set(t,e,i,s,r,o,a,l,c,h,u,m,d,g,_,f){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=m,x[3]=d,x[7]=g,x[11]=_,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/lo.setFromMatrixColumn(t,0).length(),r=1/lo.setFromMatrixColumn(t,1).length(),o=1/lo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let m=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=m-_*c,e[9]=-a*l,e[2]=_-m*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let m=l*h,d=l*u,g=c*h,_=c*u;e[0]=m+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+m*a,e[10]=o*l}else if(t.order==="ZXY"){let m=l*h,d=l*u,g=c*h,_=c*u;e[0]=m-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-m*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let m=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=m*c+_,e[1]=l*u,e[5]=_*c+m,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let m=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-m*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=m-_*u}else if(t.order==="XZY"){let m=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=m*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vy,t,Wy)}lookAt(t,e,i){let s=this.elements;return _i.subVectors(t,e),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),Qs.crossVectors(i,_i),Qs.lengthSq()===0&&(Math.abs(i.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),Qs.crossVectors(i,_i)),Qs.normalize(),bc.crossVectors(_i,Qs),s[0]=Qs.x,s[4]=bc.x,s[8]=_i.x,s[1]=Qs.y,s[5]=bc.y,s[9]=_i.y,s[2]=Qs.z,s[6]=bc.z,s[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],m=i[9],d=i[13],g=i[2],_=i[6],f=i[10],x=i[14],M=i[3],E=i[7],v=i[11],w=i[15],y=s[0],p=s[4],S=s[8],U=s[12],A=s[1],N=s[5],R=s[9],C=s[13],D=s[2],G=s[6],K=s[10],k=s[14],F=s[3],W=s[7],H=s[11],z=s[15];return r[0]=o*y+a*A+l*D+c*F,r[4]=o*p+a*N+l*G+c*W,r[8]=o*S+a*R+l*K+c*H,r[12]=o*U+a*C+l*k+c*z,r[1]=h*y+u*A+m*D+d*F,r[5]=h*p+u*N+m*G+d*W,r[9]=h*S+u*R+m*K+d*H,r[13]=h*U+u*C+m*k+d*z,r[2]=g*y+_*A+f*D+x*F,r[6]=g*p+_*N+f*G+x*W,r[10]=g*S+_*R+f*K+x*H,r[14]=g*U+_*C+f*k+x*z,r[3]=M*y+E*A+v*D+w*F,r[7]=M*p+E*N+v*G+w*W,r[11]=M*S+E*R+v*K+w*H,r[15]=M*U+E*C+v*k+w*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],m=t[10],d=t[14],g=t[3],_=t[7],f=t[11],x=t[15],M=l*d-c*m,E=a*d-c*u,v=a*m-l*u,w=o*d-c*h,y=o*m-l*h,p=o*u-a*h;return e*(_*M-f*E+x*v)-i*(g*M-f*w+x*y)+s*(g*E-_*w+x*p)-r*(g*v-_*y+f*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],m=t[10],d=t[11],g=t[12],_=t[13],f=t[14],x=t[15],M=e*a-i*o,E=e*l-s*o,v=e*c-r*o,w=i*l-s*a,y=i*c-r*a,p=s*c-r*l,S=h*_-u*g,U=h*f-m*g,A=h*x-d*g,N=u*f-m*_,R=u*x-d*_,C=m*x-d*f,D=M*C-E*R+v*N+w*A-y*U+p*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/D;return t[0]=(a*C-l*R+c*N)*G,t[1]=(s*R-i*C-r*N)*G,t[2]=(_*p-f*y+x*w)*G,t[3]=(m*y-u*p-d*w)*G,t[4]=(l*A-o*C-c*U)*G,t[5]=(e*C-s*A+r*U)*G,t[6]=(f*v-g*p-x*E)*G,t[7]=(h*p-m*v+d*E)*G,t[8]=(o*R-a*A+c*S)*G,t[9]=(i*A-e*R-r*S)*G,t[10]=(g*y-_*v+x*M)*G,t[11]=(u*v-h*y-d*M)*G,t[12]=(a*U-o*N-l*S)*G,t[13]=(e*N-i*U+s*S)*G,t[14]=(_*E-g*w-f*M)*G,t[15]=(h*w-u*E+m*M)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,m=r*c,d=r*h,g=r*u,_=o*h,f=o*u,x=a*u,M=l*c,E=l*h,v=l*u,w=i.x,y=i.y,p=i.z;return s[0]=(1-(_+x))*w,s[1]=(d+v)*w,s[2]=(g-E)*w,s[3]=0,s[4]=(d-v)*y,s[5]=(1-(m+x))*y,s[6]=(f+M)*y,s[7]=0,s[8]=(g+E)*p,s[9]=(f-M)*p,s[10]=(1-(m+_))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=lo.set(s[0],s[1],s[2]).length(),a=lo.set(s[4],s[5],s[6]).length(),l=lo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Hi.copy(this);let c=1/o,h=1/a,u=1/l;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=h,Hi.elements[5]*=h,Hi.elements[6]*=h,Hi.elements[8]*=u,Hi.elements[9]*=u,Hi.elements[10]*=u,e.setFromRotationMatrix(Hi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Di,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),m=(e+t)/(e-t),d=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Di)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ro)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Di,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),m=-(e+t)/(e-t),d=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Di)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ro)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},lo=new $,Hi=new Fe,Vy=new $(0,0,0),Wy=new $(1,1,1),Qs=new $,bc=new $,_i=new $,Wm=new Fe,Xm=new Ui,vi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xm.setFromEuler(this),this.setFromQuaternion(Xm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var Va=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xy=0,$m=new $,co=new Ui,bs=new Fe,Ec=new $,Sa=new $,$y=new $,qy=new Ui,qm=new $(1,0,0),Ym=new $(0,1,0),Zm=new $(0,0,1),Jm={type:"added"},Yy={type:"removed"},ho={type:"childadded",child:null},$f={type:"childremoved",child:null},qf=!0,Yf=!0,nn=class n extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xy++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new $,e=new vi,i=new Ui,s=new $(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new xe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=qf,this.matrixWorldAutoUpdate=Yf,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return co.setFromAxisAngle(t,e),this.quaternion.multiply(co),this}rotateOnWorldAxis(t,e){return co.setFromAxisAngle(t,e),this.quaternion.premultiply(co),this}rotateX(t){return this.rotateOnAxis(qm,t)}rotateY(t){return this.rotateOnAxis(Ym,t)}rotateZ(t){return this.rotateOnAxis(Zm,t)}translateOnAxis(t,e){return $m.copy(t).applyQuaternion(this.quaternion),this.position.add($m.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qm,t)}translateY(t){return this.translateOnAxis(Ym,t)}translateZ(t){return this.translateOnAxis(Zm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ec.copy(t):Ec.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(Sa,Ec,this.up):bs.lookAt(Ec,Sa,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),co.setFromRotationMatrix(bs),this.quaternion.premultiply(co.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jm),ho.child=t,this.dispatchEvent(ho),ho.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yy),$f.child=t,this.dispatchEvent($f),$f.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bs.multiply(t.parent.matrixWorld)),t.applyMatrix4(bs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jm),ho.child=t,this.dispatchEvent(ho),ho.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,$y),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,qy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),m=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),m.length>0&&(i.skeletons=m),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yf=t}};nn.DEFAULT_UP=new $(0,1,0);var Te=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zy={type:"move"},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let f=e.getJointPose(_,i),x=this._getHandJoint(c,_);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],m=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&m>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ug={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},br={h:0,s:0,l:0};function Zf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Et=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=be.workingColorSpace){if(t=Xd(t,1),e=ye(e,0,1),i=ye(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Zf(o,r,t+1/3),this.g=Zf(o,r,t),this.b=Zf(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function i(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let i=ug[t.toLowerCase()];return i!==void 0?this.setHex(i,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}copyLinearToSRGB(t){return this.r=To(t.r),this.g=To(t.g),this.b=To(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return be.workingToColorSpace(Yn.copy(this),t),Math.round(ye(Yn.r*255,0,255))*65536+Math.round(ye(Yn.g*255,0,255))*256+Math.round(ye(Yn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Yn.copy(this),e);let i=Yn.r,s=Yn.g,r=Yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=vn){be.workingToColorSpace(Yn.copy(this),t);let e=Yn.r,i=Yn.g,s=Yn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(br),Gi.s===0&&(Gi.h=br.h),br.s===0&&(br.h=Gi.h);let i=Na(Gi.h,br.h,e),s=Na(Gi.s,br.s,e),r=Na(Gi.l,br.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Et;Et.NAMES=ug;var Rr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Cr=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vi=new $,Es=new $,Jf=new $,ws=new $,uo=new $,fo=new $,Km=new $,Kf=new $,jf=new $,Qf=new $,td=new $e,ed=new $e,nd=new $e,Do=class n{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vi.subVectors(t,e),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vi.subVectors(s,e),Es.subVectors(i,e),Jf.subVectors(t,e);let o=Vi.dot(Vi),a=Vi.dot(Es),l=Vi.dot(Jf),c=Es.dot(Es),h=Es.dot(Jf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let m=1/u,d=(c*l-a*h)*m,g=(o*h-a*l)*m;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ws.x),l.addScaledVector(o,ws.y),l.addScaledVector(a,ws.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return td.setScalar(0),ed.setScalar(0),nd.setScalar(0),td.fromBufferAttribute(t,e),ed.fromBufferAttribute(t,i),nd.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(td,r.x),o.addScaledVector(ed,r.y),o.addScaledVector(nd,r.z),o}static isFrontFacing(t,e,i,s){return Vi.subVectors(i,e),Es.subVectors(t,e),Vi.cross(Es).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Vi.cross(Es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;uo.subVectors(s,i),fo.subVectors(r,i),Kf.subVectors(t,i);let l=uo.dot(Kf),c=fo.dot(Kf);if(l<=0&&c<=0)return e.copy(i);jf.subVectors(t,s);let h=uo.dot(jf),u=fo.dot(jf);if(h>=0&&u<=h)return e.copy(s);let m=l*u-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(uo,o);Qf.subVectors(t,r);let d=uo.dot(Qf),g=fo.dot(Qf);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(fo,a);let f=h*g-d*u;if(f<=0&&u-h>=0&&d-g>=0)return Km.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Km,a);let x=1/(f+_+m);return o=_*x,a=m*x,e.copy(i).addScaledVector(uo,o).addScaledVector(fo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cs=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wi):Wi.fromBufferAttribute(r,o),Wi.applyMatrix4(t.matrixWorld),this.expandByPoint(Wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wc.copy(i.boundingBox)),wc.applyMatrix4(t.matrixWorld),this.union(wc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wi),Wi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ba),Tc.subVectors(this.max,ba),po.subVectors(t.a,ba),mo.subVectors(t.b,ba),go.subVectors(t.c,ba),!id(Jy,po,mo,go,Tc)))return!1;tr.subVectors(mo,po),er.subVectors(go,mo),Er.subVectors(po,go);let e=[0,-tr.z,tr.y,0,-er.z,er.y,0,-Er.z,Er.y,tr.z,0,-tr.x,er.z,0,-er.x,Er.z,0,-Er.x,-tr.y,tr.x,0,-er.y,er.x,0,-Er.y,Er.x,0];return id(e,po,mo,go,Tc)?(Ac.crossVectors(tr,er),e=[Ac.x,Ac.y,Ac.z],id(e,po,mo,go,Tc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ts=[new $,new $,new $,new $,new $,new $,new $,new $],Wi=new $,wc=new cs,po=new $,mo=new $,go=new $,tr=new $,er=new $,Er=new $,ba=new $,Tc=new $,Ac=new $,wr=new $,Jy=[1,0,0,0,1,0,0,0,1];function id(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){wr.fromArray(n,r);let a=s.x*Math.abs(wr.x)+s.y*Math.abs(wr.y)+s.z*Math.abs(wr.z),l=t.dot(wr),c=e.dot(wr),h=i.dot(wr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var yn=new $,Rc=new dt,Ky=0,Qe=class extends ls{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ky++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vd,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?wu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Rc.fromBufferAttribute(this,e),Rc.applyMatrix3(t),this.setXY(e,Rc.x,Rc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$d(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qd(t,this.array)}};var No=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Uo=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},jy=new cs,Ea=new $,sd=new $,hs=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):jy.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ea.subVectors(t,this.center);let e=Ea.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ea,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ea.copy(t.center).add(sd)),this.expandByPoint(Ea.copy(t.center).sub(sd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qy=0,Li=new Fe,rd=new nn,xo=new $,yi=new cs,wa=new cs,is=new $,Cc=new $,Ic=new $,_e=class n extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sy(t)?Uo:No)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new xe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,i){return Li.makeTranslation(t,e,i),this.applyMatrix4(Li),this}scale(t,e,i){return Li.makeScale(t,e,i),this.applyMatrix4(Li),this}lookAt(t){return rd.lookAt(t),rd.updateMatrix(),this.applyMatrix4(rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(Cc.addVectors(this.boundingBox.min,yi.min),Ic.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Cc),this.boundingBox.expandByPoint(Ic)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wa.setFromBufferAttribute(a),this.morphTargetsRelative?(Cc.addVectors(yi.min,wa.min),Ic.addVectors(yi.max,wa.max),yi.expandByPoint(Cc),yi.expandByPoint(Ic)):(yi.expandByPoint(wa.min),yi.expandByPoint(wa.max))}yi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)is.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(is));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)is.fromBufferAttribute(a,c),l&&(xo.fromBufferAttribute(t,c),is.add(xo)),s=Math.max(s,i.distanceToSquared(is))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Qe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)a[U]=new $,l[U]=new $;let h=new $,u=new $,m=new $,d=new dt,g=new dt,_=new dt,f=new $,x=new $;function M(U,A,N){c[U]=c[A]=c[N]=1,h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,A),m.fromBufferAttribute(i,N),d.fromBufferAttribute(r,U),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,N),u.sub(h),m.sub(h),g.sub(d),_.sub(d);let R=1/(g.x*_.y-_.x*g.y);isFinite(R)&&(f.copy(u).multiplyScalar(_.y).addScaledVector(m,-g.y).multiplyScalar(R),x.copy(m).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(R),a[U].add(f),a[A].add(f),a[N].add(f),l[U].add(x),l[A].add(x),l[N].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let U=0,A=E.length;U<A;++U){let N=E[U],R=N.start,C=N.count;for(let D=R,G=Math.min(t.count,R+C);D<G;D+=3)M(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new $,w=new $,y=new $,p=new $;function S(U){y.fromBufferAttribute(s,U),p.copy(y);let A=a[U];v.copy(A),v.sub(y.multiplyScalar(y.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(p.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(p,v).normalize()),w.crossVectors(p,A);let R=w.dot(l[U])<0?-1:1;o.setXYZW(U,v.x,v.y,v.z,R)}for(let U=0,A=i.count;U<A;++U)c[U]&&S(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,d=i.count;m<d;m++)i.setXYZ(m,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,h=new $,u=new $;if(t)for(let m=0,d=t.count;m<d;m+=3){let g=t.getX(m+0),_=t.getX(m+1),f=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,f),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(m+0,h.x,h.y,h.z),i.setXYZ(m+1,h.x,h.y,h.z),i.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)is.fromBufferAttribute(t,e),is.normalize(),t.setXYZ(e,is.x,is.y,is.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,m=new c.constructor(l.length*h),d=0,g=0;for(let _=0,f=l.length;_<f;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let x=0;x<h;x++)m[g++]=c[d++]}return new Qe(m,h,u)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let m=c[h],d=t(m,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,m=c.length;u<m;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let m=0,d=u.length;m<d;m++)h.push(u[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vd,this.updateRanges=[],this.version=0,this.uuid=Us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function jm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Us()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ti=new $,Fo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?wu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ti.fromBufferAttribute(this,e),ti.applyMatrix4(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ti.fromBufferAttribute(this,e),ti.applyNormalMatrix(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ti.fromBufferAttribute(this,e),ti.transformDirection(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$d(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qd(t,this.data.array)}},od=new $,tv=new $,ev=new xe,Xi=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=od.subVectors(i,e).cross(tv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(od),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ev.getNormalMatrix(t),s=this.coplanarPoint(od).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},nv=0,Mi=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=dr,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Pd,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rh,this.stencilZFail=rh,this.stencilZPass=rh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Si=class extends Mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_o,Ta=new $,yo=new $,vo=new $,Mo=new dt,Aa=new dt,fg=new Fe,Pc=new $,Ra=new $,Lc=new $,Qm=new dt,ad=new dt,t0=new dt,Fi=class extends nn{constructor(t=new Si){if(super(),this.isSprite=!0,this.type="Sprite",_o===void 0){_o=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Wa(e,5);_o.setIndex([0,1,2,0,2,3]),_o.setAttribute("position",new Fo(i,3,0,!1)),_o.setAttribute("uv",new Fo(i,2,3,!1))}this.geometry=_o,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&he('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yo.setFromMatrixScale(this.matrixWorld),fg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yo.multiplyScalar(-vo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Dc(Pc.set(-.5,-.5,0),vo,o,yo,s,r),Dc(Ra.set(.5,-.5,0),vo,o,yo,s,r),Dc(Lc.set(.5,.5,0),vo,o,yo,s,r),Qm.set(0,0),ad.set(1,0),t0.set(1,1);let a=t.ray.intersectTriangle(Pc,Ra,Lc,!1,Ta);if(a===null&&(Dc(Ra.set(-.5,.5,0),vo,o,yo,s,r),ad.set(0,1),a=t.ray.intersectTriangle(Pc,Lc,Ra,!1,Ta),a===null))return;let l=t.ray.origin.distanceTo(Ta);l<t.near||l>t.far||e.push({distance:l,point:Ta.clone(),uv:Do.getInterpolation(Ta,Pc,Ra,Lc,Qm,ad,t0,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Dc(n,t,e,i,s,r){Mo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Aa.x=r*Mo.x-s*Mo.y,Aa.y=s*Mo.x+r*Mo.y):Aa.copy(Mo),n.copy(t),n.x+=Aa.x,n.y+=Aa.y,n.applyMatrix4(fg)}var As=new $,ld=new $,Nc=new $,Uc=new $,Oo=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,As)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=As.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(As.copy(this.origin).addScaledVector(this.direction,e),As.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ld.copy(t).add(e).multiplyScalar(.5),Nc.copy(e).sub(t).normalize(),Uc.copy(this.origin).sub(ld);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Nc),a=Uc.dot(this.direction),l=-Uc.dot(Nc),c=Uc.lengthSq(),h=Math.abs(1-o*o),u,m,d,g;if(h>0)if(u=o*l-a,m=o*a-l,g=r*h,u>=0)if(m>=-g)if(m<=g){let _=1/h;u*=_,m*=_,d=u*(u+o*m+2*a)+m*(o*u+m+2*l)+c}else m=r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*l)+c;else m=-r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*l)+c;else m<=-g?(u=Math.max(0,-(-o*r+a)),m=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+m*(m+2*l)+c):m<=g?(u=0,m=Math.min(Math.max(-r,-l),r),d=m*(m+2*l)+c):(u=Math.max(0,-(o*r+a)),m=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+m*(m+2*l)+c);else m=o>0?-r:r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ld).addScaledVector(Nc,m),d}intersectSphere(t,e){if(t.radius<0)return null;As.subVectors(t.center,this.origin);let i=As.dot(this.direction),s=As.dot(As)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return c>=0?(i=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(i=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),h>=0?(r=(t.min.y-m.y)*h,o=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,o=(t.min.y-m.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-m.z)*u,l=(t.max.z-m.z)*u):(a=(t.max.z-m.z)*u,l=(t.min.z-m.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,As)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,m=t.y-o.y,d=t.z-o.z,g=e.x-o.x,_=e.y-o.y,f=e.z-o.z,x=i.x-o.x,M=i.y-o.y,E=i.z-o.z,v=Math.abs(l),w=Math.abs(c),y=Math.abs(h),p,S,U,A,N,R,C,D,G,K,k,F;if(v>=w&&v>=y?(U=l,R=u,G=g,F=x,l>=0?(p=c,S=h,A=m,N=d,C=_,D=f,K=M,k=E):(p=h,S=c,A=d,N=m,C=f,D=_,K=E,k=M)):w>=y?(U=c,R=m,G=_,F=M,c>=0?(p=h,S=l,A=d,N=u,C=f,D=g,K=E,k=x):(p=l,S=h,A=u,N=d,C=g,D=f,K=x,k=E)):(U=h,R=d,G=f,F=E,h>=0?(p=l,S=c,A=u,N=m,C=g,D=_,K=x,k=M):(p=c,S=l,A=m,N=u,C=_,D=g,K=M,k=x)),U===0)return null;let W=p/U,H=S/U,z=1/U,Z=A-W*R,rt=N-H*R,J=C-W*G,pt=D-H*G,lt=K-W*F,Ct=k-H*F,ft=lt*pt-Ct*J,At=Z*Ct-rt*lt,Qt=J*rt-pt*Z;if(s){if(ft<0||At<0||Qt<0)return null}else if((ft<0||At<0||Qt<0)&&(ft>0||At>0||Qt>0))return null;let Gt=ft+At+Qt;if(Gt===0)return null;let ee=z*(ft*R+At*G+Qt*F);return(Gt>0?ee<0:ee>0)?null:this.at(ee/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},e0=new Fe,Tr=new Oo,Fc=new hs,n0=new $,Oc=new $,Bc=new $,zc=new $,i0=new $,s0=new $,r0=new $,kc=new dt,Hc=new dt,Gc=new dt,cd=new $e,Vc=new $e,o0=new $,Wc=new $,re=class extends nn{constructor(t=new _e,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Vc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(cd.fromBufferAttribute(o[c],e),a?Vc.addScaledVector(cd,u):Vc.addScaledVector(cd.sub(i),u))}i.add(Vc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fc.copy(i.boundingSphere),Fc.applyMatrix4(r),Tr.copy(t.ray).recast(t.near),!(Fc.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(Fc,n0)===null||Tr.origin.distanceToSquared(n0)>(t.far-t.near)**2))&&(e0.copy(r).invert(),Tr.copy(t.ray).applyMatrix4(e0),!(i.boundingBox!==null&&Tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Tr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,m=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=m.length;g<_;g++){let f=m[g],x=o[f.materialIndex],M=Math.max(f.start,d.start),E=Math.min(a.count,Math.min(f.start+f.count,d.start+d.count));for(let v=M,w=E;v<w;v+=3){let y=a.getX(v),p=a.getX(v+1),S=a.getX(v+2);s=Xc(this,x,t,i,c,h,u,y,p,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let f=g,x=_;f<x;f+=3){let M=a.getX(f),E=a.getX(f+1),v=a.getX(f+2);s=Xc(this,o,t,i,c,h,u,M,E,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=m.length;g<_;g++){let f=m[g],x=o[f.materialIndex],M=Math.max(f.start,d.start),E=Math.min(l.count,Math.min(f.start+f.count,d.start+d.count));for(let v=M,w=E;v<w;v+=3){let y=v,p=v+1,S=v+2;s=Xc(this,x,t,i,c,h,u,y,p,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let f=g,x=_;f<x;f+=3){let M=f,E=f+1,v=f+2;s=Xc(this,o,t,i,c,h,u,M,E,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function iv(n,t,e,i,s,r,o,a){let l;if(t.side===Tn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===fr,a),l===null)return null;Wc.copy(a),Wc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Wc);return c<e.near||c>e.far?null:{distance:c,point:Wc.clone(),object:n}}function Xc(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Oc),n.getVertexAttribute("position",l,Bc),n.getVertexAttribute("position",c,zc);let h=iv(n,t,e,i,Oc,Bc,zc,o0);if(h){let u=new $;Do.getBarycoord(o0,Oc,Bc,zc,u),s&&(n.getVertexAttribute("uv",a,kc),n.getVertexAttribute("uv",l,Hc),n.getVertexAttribute("uv",c,Gc),h.uv=new dt().addScaledVector(kc,u.x).addScaledVector(Hc,u.y).addScaledVector(Gc,u.z)),r&&(n.getVertexAttribute("uv1",a,kc),n.getVertexAttribute("uv1",l,Hc),n.getVertexAttribute("uv1",c,Gc),h.uv1=new dt().addScaledVector(kc,u.x).addScaledVector(Hc,u.y).addScaledVector(Gc,u.z)),o&&(n.getVertexAttribute("normal",a,i0),n.getVertexAttribute("normal",l,s0),n.getVertexAttribute("normal",c,r0),h.normal=new $().addScaledVector(i0,u.x).addScaledVector(s0,u.y).addScaledVector(r0,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new $,materialIndex:0};Do.getNormal(Oc,Bc,zc,m.normal),h.face=m,h.barycoord=u}return h}var Xa=class extends ii{constructor(t=null,e=1,i=1,s,r,o,a,l,c=an,h=an,u,m){super(null,o,a,l,c,h,s,r,u,m),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bo=class extends Qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},So=new Fe,a0=new Fe,$c=[],l0=new cs,sv=new Fe,Ca=new re,Ia=new hs,$i=class extends re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,sv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,So),l0.copy(t.boundingBox).applyMatrix4(So),this.boundingBox.union(l0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,So),Ia.copy(t.boundingSphere).applyMatrix4(So),this.boundingSphere.union(Ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(i),t.ray.intersectsSphere(Ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,So),a0.multiplyMatrices(i,So),Ca.matrixWorld=a0,Ca.raycast(t,$c);for(let o=0,a=$c.length;o<a;o++){let l=$c[o];l.instanceId=r,l.object=this,e.push(l)}$c.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xa(new Float32Array(s*this.count),s,this.count,Xh,si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ar=new hs,rv=new dt(.5,.5),qc=new $,sr=class{constructor(t=new Xi,e=new Xi,i=new Xi,s=new Xi,r=new Xi,o=new Xi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Di,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],m=r[6],d=r[7],g=r[8],_=r[9],f=r[10],x=r[11],M=r[12],E=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,x-g,w-M).normalize(),s[1].setComponents(c+o,d+h,x+g,w+M).normalize(),s[2].setComponents(c+a,d+u,x+_,w+E).normalize(),s[3].setComponents(c-a,d-u,x-_,w-E).normalize(),i)s[4].setComponents(l,m,f,v).normalize(),s[5].setComponents(c-l,d-m,x-f,w-v).normalize();else if(s[4].setComponents(c-l,d-m,x-f,w-v).normalize(),e===Di)s[5].setComponents(c+l,d+m,x+f,w+v).normalize();else if(e===Ro)s[5].setComponents(l,m,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(t){Ar.center.set(0,0,0);let e=rv.distanceTo(t.center);return Ar.radius=.7071067811865476+e,Ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(qc.x=s.normal.x>0?t.max.x:t.min.x,qc.y=s.normal.y>0?t.max.y:t.min.y,qc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},c0=new Fe,_h=class n{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];c0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new sr),i[s].setFromProjectionMatrix(c0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new sr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var rr=class extends Mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},yh=new $,vh=new $,h0=new Fe,Pa=new Oo,Yc=new hs,hd=new $,u0=new $,Mh=class extends nn{constructor(t=new _e,e=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)yh.fromBufferAttribute(e,s-1),vh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=yh.distanceTo(vh);t.setAttribute("lineDistance",new qt(i,1))}else le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yc.copy(i.boundingSphere),Yc.applyMatrix4(s),Yc.radius+=r,t.ray.intersectsSphere(Yc)===!1)return;h0.copy(s).invert(),Pa.copy(t.ray).applyMatrix4(h0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,m=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,f=g-1;_<f;_+=c){let x=h.getX(_),M=h.getX(_+1),E=Zc(this,t,Pa,l,x,M,_);E&&e.push(E)}if(this.isLineLoop){let _=h.getX(g-1),f=h.getX(d),x=Zc(this,t,Pa,l,_,f,g-1);x&&e.push(x)}}else{let d=Math.max(0,o.start),g=Math.min(m.count,o.start+o.count);for(let _=d,f=g-1;_<f;_+=c){let x=Zc(this,t,Pa,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=Zc(this,t,Pa,l,g-1,d,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(yh.fromBufferAttribute(a,s),vh.fromBufferAttribute(a,r),e.distanceSqToSegment(yh,vh,hd,u0)>i)return;hd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(hd);if(!(c<t.near||c>t.far))return{distance:c,point:u0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var f0=new $,d0=new $,Ir=class extends Mh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)f0.fromBufferAttribute(e,s),d0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+f0.distanceTo(d0);t.setAttribute("lineDistance",new qt(i,1))}else le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cs=class extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},p0=new Fe,yd=new Oo,Jc=new hs,Kc=new $,or=class extends nn{constructor(t=new _e,e=new Cs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jc.copy(i.boundingSphere),Jc.applyMatrix4(s),Jc.radius+=r,t.ray.intersectsSphere(Jc)===!1)return;p0.copy(s).invert(),yd.copy(t.ray).applyMatrix4(p0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let m=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=m,_=d;g<_;g++){let f=c.getX(g);Kc.fromBufferAttribute(u,f),m0(Kc,f,l,s,t,e,this)}}else{let m=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=m,_=d;g<_;g++)Kc.fromBufferAttribute(u,g),m0(Kc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function m0(n,t,e,i,s,r,o){let a=yd.distanceSqToPoint(n);if(a<e){let l=new $;yd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $a=class extends ii{constructor(t=[],e=Ds,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qi=class extends ii{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Is=class extends ii{constructor(t,e,i=Yi,s,r,o,a=an,l=an,c,h=as,u=1){if(h!==as&&h!==ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:u};super(m,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Po(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qa=class extends Is{constructor(t,e=Yi,i=Ds,s,r,o=an,a=an,l,c=as){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ya=class extends ii{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xn=class n extends _e{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],m=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function g(_,f,x,M,E,v,w,y,p,S,U){let A=v/p,N=w/S,R=v/2,C=w/2,D=y/2,G=p+1,K=S+1,k=0,F=0,W=new $;for(let H=0;H<K;H++){let z=H*N-C;for(let Z=0;Z<G;Z++){let rt=Z*A-R;W[_]=rt*M,W[f]=z*E,W[x]=D,c.push(W.x,W.y,W.z),W[_]=0,W[f]=0,W[x]=y>0?1:-1,h.push(W.x,W.y,W.z),u.push(Z/p),u.push(1-H/S),k+=1}}for(let H=0;H<S;H++)for(let z=0;z<p;z++){let Z=m+z+G*H,rt=m+z+G*(H+1),J=m+(z+1)+G*(H+1),pt=m+(z+1)+G*H;l.push(Z,rt,pt),l.push(rt,J,pt),F+=6}a.addGroup(d,F,U),d+=F,m+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ar=class n extends _e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new $,h=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,m=3;u<=e;u++,m+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[m]/t+1)/2,h.y=(o[m+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},kn=class n extends _e{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],m=[],d=[],g=0,_=[],f=i/2,x=0;M(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(m,3)),this.setAttribute("uv",new qt(d,2));function M(){let v=new $,w=new $,y=0,p=(e-t)/i;for(let S=0;S<=r;S++){let U=[],A=S/r,N=A*(e-t)+t;for(let R=0;R<=s;R++){let C=R/s,D=C*l+a,G=Math.sin(D),K=Math.cos(D);w.x=N*G,w.y=-A*i+f,w.z=N*K,u.push(w.x,w.y,w.z),v.set(G,p,K).normalize(),m.push(v.x,v.y,v.z),d.push(C,1-A),U.push(g++)}_.push(U)}for(let S=0;S<s;S++)for(let U=0;U<r;U++){let A=_[U][S],N=_[U+1][S],R=_[U+1][S+1],C=_[U][S+1];(t>0||U!==0)&&(h.push(A,N,C),y+=3),(e>0||U!==r-1)&&(h.push(N,R,C),y+=3)}c.addGroup(x,y,0),x+=y}function E(v){let w=g,y=new dt,p=new $,S=0,U=v===!0?t:e,A=v===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,f*A,0),m.push(0,A,0),d.push(.5,.5),g++;let N=g;for(let R=0;R<=s;R++){let D=R/s*l+a,G=Math.cos(D),K=Math.sin(D);p.x=U*K,p.y=f*A,p.z=U*G,u.push(p.x,p.y,p.z),m.push(0,A,0),y.x=G*.5+.5,y.y=K*.5*A+.5,d.push(y.x,y.y),g++}for(let R=0;R<s;R++){let C=w+R,D=N+R;v===!0?h.push(D,D+1,C):h.push(D+1,D,C),S+=3}c.addGroup(x,S,v===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lr=class n extends kn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Za=class n extends _e{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let E=new $,v=new $,w=new $;for(let y=0;y<e.length;y+=3)d(e[y+0],E),d(e[y+1],v),d(e[y+2],w),l(E,v,w,M)}function l(M,E,v,w){let y=w+1,p=[];for(let S=0;S<=y;S++){p[S]=[];let U=M.clone().lerp(v,S/y),A=E.clone().lerp(v,S/y),N=y-S;for(let R=0;R<=N;R++)R===0&&S===y?p[S][R]=U:p[S][R]=U.clone().lerp(A,R/N)}for(let S=0;S<y;S++)for(let U=0;U<2*(y-S)-1;U++){let A=Math.floor(U/2);U%2===0?(m(p[S][A+1]),m(p[S+1][A]),m(p[S][A])):(m(p[S][A+1]),m(p[S+1][A+1]),m(p[S+1][A]))}}function c(M){let E=new $;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(M),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){let M=new $;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let v=f(M)/2/Math.PI+.5,w=x(M)/Math.PI+.5;o.push(v,1-w)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let E=o[M+0],v=o[M+2],w=o[M+4],y=Math.max(E,v,w),p=Math.min(E,v,w);y>.9&&p<.1&&(E<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),w<.2&&(o[M+4]+=1))}}function m(M){r.push(M.x,M.y,M.z)}function d(M,E){let v=M*3;E.x=t[v+0],E.y=t[v+1],E.z=t[v+2]}function g(){let M=new $,E=new $,v=new $,w=new $,y=new dt,p=new dt,S=new dt;for(let U=0,A=0;U<r.length;U+=9,A+=6){M.set(r[U+0],r[U+1],r[U+2]),E.set(r[U+3],r[U+4],r[U+5]),v.set(r[U+6],r[U+7],r[U+8]),y.set(o[A+0],o[A+1]),p.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),w.copy(M).add(E).add(v).divideScalar(3);let N=f(w);_(y,A+0,M,N),_(p,A+2,E,N),_(S,A+4,v,N)}}function _(M,E,v,w){w<0&&M.x===1&&(o[E]=M.x-1),v.x===0&&v.z===0&&(o[E]=w/2/Math.PI+.5)}function f(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Ln=class n extends Za{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],m=i[s+1]-h,d=(o-h)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new $,s=[],r=[],o=[],a=new $,l=new Fe;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),m<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ye(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ye(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zo=class extends bi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=l-this.aX,d=c-this.aY;l=m*h-d*u+this.aX,c=m*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sh=class extends zo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yd(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let m=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;m*=h,d*=h,s(o,a,m,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var g0=new $,x0=new $,ud=new Yd,fd=new Yd,dd=new Yd,ko=class extends bi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new $){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(x0.subVectors(s[0],s[1]).add(s[0]),c=x0);let u=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(g0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=g0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(m),d),f=Math.pow(m.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),f<1e-4&&(f=_),ud.initNonuniformCatmullRom(c.x,u.x,m.x,h.x,g,_,f),fd.initNonuniformCatmullRom(c.y,u.y,m.y,h.y,g,_,f),dd.initNonuniformCatmullRom(c.z,u.z,m.z,h.z,g,_,f)}else this.curveType==="catmullrom"&&(ud.initCatmullRom(c.x,u.x,m.x,h.x,this.tension),fd.initCatmullRom(c.y,u.y,m.y,h.y,this.tension),dd.initCatmullRom(c.z,u.z,m.z,h.z,this.tension));return i.set(ud.calc(l),fd.calc(l),dd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function ov(n,t){let e=1-n;return e*e*t}function av(n,t){return 2*(1-n)*n*t}function lv(n,t){return n*n*t}function Ua(n,t,e,i){return ov(n,t)+av(n,e)+lv(n,i)}function cv(n,t){let e=1-n;return e*e*e*t}function hv(n,t){let e=1-n;return 3*e*e*n*t}function uv(n,t){return 3*(1-n)*n*n*t}function fv(n,t){return n*n*n*t}function Fa(n,t,e,i,s){return cv(n,t)+hv(n,e)+uv(n,i)+fv(n,s)}var Ja=class extends bi{constructor(t=new dt,e=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fa(t,s.x,r.x,o.x,a.x),Fa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bh=class extends bi{constructor(t=new $,e=new $,i=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fa(t,s.x,r.x,o.x,a.x),Fa(t,s.y,r.y,o.y,a.y),Fa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ka=class extends bi{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eh=class extends bi{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends bi{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ua(t,s.x,r.x,o.x),Ua(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wh=class extends bi{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ua(t,s.x,r.x,o.x),Ua(t,s.y,r.y,o.y),Ua(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(_0(a,l.x,c.x,h.x,u.x),_0(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},vd=Object.freeze({__proto__:null,ArcCurve:Sh,CatmullRomCurve3:ko,CubicBezierCurve:Ja,CubicBezierCurve3:bh,EllipseCurve:zo,LineCurve:Ka,LineCurve3:Eh,QuadraticBezierCurve:ja,QuadraticBezierCurve3:wh,SplineCurve:Qa}),Th=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vd[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new vd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},tl=class extends Th{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ka(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ja(this.currentPoint.clone(),new dt(t,e),new dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ja(this.currentPoint.clone(),new dt(t,e),new dt(i,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Qa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new zo(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},hi=class extends tl{constructor(t){super(t),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new tl().fromJSON(s))}return this}};function dv(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=dg(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=_v(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let m=e;m<s;m+=e){let d=n[m],g=n[m+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return el(r,o,e,a,l,c,0),o}function dg(n,t,e,i,s){let r;if(s===Cv(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=y0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=y0(o/i|0,n[o],n[o+1],r);return r&&Ho(r,r.next)&&(il(r),r=r.next),r}function Pr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ho(e,e.next)||on(e.prev,e,e.next)===0)){if(il(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function el(n,t,e,i,s,r,o){if(!n)return;!o&&r&&bv(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?mv(n,i,s,r):pv(n)){t.push(l.i,n.i,c.i),il(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=gv(Pr(n),t),el(n,t,e,i,s,r,2)):o===2&&xv(n,t,e,i,s,r):el(Pr(n),t,e,i,s,r,1);break}}}function pv(n){let t=n.prev,e=n,i=n.next;if(on(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),m=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=m&&g.y>=u&&g.y<=d&&La(s,a,r,l,o,c,g.x,g.y)&&on(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mv(n,t,e,i){let s=n.prev,r=n,o=n.next;if(on(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,m=o.y,d=Math.min(a,l,c),g=Math.min(h,u,m),_=Math.max(a,l,c),f=Math.max(h,u,m),x=Md(d,g,t,e,i),M=Md(_,f,t,e,i),E=n.prevZ,v=n.nextZ;for(;E&&E.z>=x&&v&&v.z<=M;){if(E.x>=d&&E.x<=_&&E.y>=g&&E.y<=f&&E!==s&&E!==o&&La(a,h,l,u,c,m,E.x,E.y)&&on(E.prev,E,E.next)>=0||(E=E.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=f&&v!==s&&v!==o&&La(a,h,l,u,c,m,v.x,v.y)&&on(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;E&&E.z>=x;){if(E.x>=d&&E.x<=_&&E.y>=g&&E.y<=f&&E!==s&&E!==o&&La(a,h,l,u,c,m,E.x,E.y)&&on(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=f&&v!==s&&v!==o&&La(a,h,l,u,c,m,v.x,v.y)&&on(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function gv(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ho(i,s)&&mg(i,e,e.next,s)&&nl(i,s)&&nl(s,i)&&(t.push(i.i,e.i,s.i),il(e),il(e.next),e=n=s),e=e.next}while(e!==n);return Pr(e)}function xv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tv(o,a)){let l=gg(o,a);o=Pr(o,o.next),l=Pr(l,l.next),el(o,t,e,i,s,r,0),el(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function _v(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=dg(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(wv(c))}s.sort(yv);for(let r=0;r<s.length;r++)e=vv(s[r],e);return e}function yv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function vv(n,t){let e=Mv(n,t);if(!e)return t;let i=gg(e,n);return Pr(i,i.next),Pr(e,e.next)}function Mv(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Ho(n,e))return e;do{if(Ho(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&pg(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);nl(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Sv(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Sv(n,t){return on(n.prev,n,t.prev)<0&&on(t.next,n,n.next)<0}function bv(n,t,e,i){let s=n;do s.z===0&&(s.z=Md(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ev(s)}function Ev(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Md(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function wv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function pg(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function La(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&pg(n,t,e,i,s,r,o,a)}function Tv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Av(n,t)&&(nl(n,t)&&nl(t,n)&&Rv(n,t)&&(on(n.prev,n,t.prev)||on(n,t.prev,t))||Ho(n,t)&&on(n.prev,n,n.next)>0&&on(t.prev,t,t.next)>0)}function on(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ho(n,t){return n.x===t.x&&n.y===t.y}function mg(n,t,e,i){let s=Qc(on(n,t,e)),r=Qc(on(n,t,i)),o=Qc(on(e,i,n)),a=Qc(on(e,i,t));return!!(s!==r&&o!==a||s===0&&jc(n,e,t)||r===0&&jc(n,i,t)||o===0&&jc(e,n,i)||a===0&&jc(e,t,i))}function jc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Qc(n){return n>0?1:n<0?-1:0}function Av(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&mg(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function nl(n,t){return on(n.prev,n,n.next)<0?on(n,t,n.next)>=0&&on(n,n.prev,t)>=0:on(n,t,n.prev)<0||on(n,n.next,t)<0}function Rv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function gg(n,t){let e=Sd(n.i,n.x,n.y),i=Sd(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function y0(n,t,e,i){let s=Sd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function il(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Sd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var bd=class{static triangulate(t,e,i=2){return dv(t,e,i)}},os=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];v0(t),M0(i,t);let o=t.length;e.forEach(v0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,M0(i,e[l]);let a=bd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function v0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function M0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ps=class n extends _e{constructor(t=new hi([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Iv,E,v=!1,w,y,p,S;if(x){E=x.getSpacedPoints(h),v=!0,m=!1;let ut=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(h,ut),y=new $,p=new $,S=new $}m||(f=0,d=0,g=0,_=0);let U=a.extractPoints(c),A=U.shape,N=U.holes;!os.isClockWise(A)&&(A=A.reverse());for(let ut=0,wt=N.length;ut<wt;ut++){let It=N[ut];os.isClockWise(It)&&(N[ut]=It.reverse())}function C(ut){let It=10000000000000001e-36,zt=ut[0];for(let j=1;j<=ut.length;j++){let ht=j%ut.length,st=ut[ht],mt=st.x-zt.x,Tt=st.y-zt.y,vt=mt*mt+Tt*Tt,V=Math.max(Math.abs(st.x),Math.abs(st.y),Math.abs(zt.x),Math.abs(zt.y)),jt=It*V*V;if(vt<=jt){ut.splice(ht,1),j--;continue}zt=st}}C(A),N.forEach(C);let D=N.length,G=A;for(let ut=0;ut<D;ut++){let wt=N[ut];A=A.concat(wt)}function K(ut,wt,It){return wt||he("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(wt,It)}let k=A.length;function F(ut,wt,It){let zt,j,ht,st=ut.x-wt.x,mt=ut.y-wt.y,Tt=It.x-ut.x,vt=It.y-ut.y,V=st*st+mt*mt,jt=st*vt-mt*Tt;if(Math.abs(jt)>Number.EPSILON){let Ot=Math.sqrt(V),kt=Math.sqrt(Tt*Tt+vt*vt),yt=wt.x-mt/Ot,ae=wt.y+st/Ot,Xt=It.x-vt/kt,Yt=It.y+Tt/kt,O=((Xt-yt)*vt-(Yt-ae)*Tt)/(st*vt-mt*Tt);zt=yt+st*O-ut.x,j=ae+mt*O-ut.y;let T=zt*zt+j*j;if(T<=2)return new dt(zt,j);ht=Math.sqrt(T/2)}else{let Ot=!1;st>Number.EPSILON?Tt>Number.EPSILON&&(Ot=!0):st<-Number.EPSILON?Tt<-Number.EPSILON&&(Ot=!0):Math.sign(mt)===Math.sign(vt)&&(Ot=!0),Ot?(zt=-mt,j=st,ht=Math.sqrt(V)):(zt=st,j=mt,ht=Math.sqrt(V/2))}return new dt(zt/ht,j/ht)}let W=[];for(let ut=0,wt=G.length,It=wt-1,zt=ut+1;ut<wt;ut++,It++,zt++)It===wt&&(It=0),zt===wt&&(zt=0),W[ut]=F(G[ut],G[It],G[zt]);let H=[],z,Z=W.concat();for(let ut=0,wt=D;ut<wt;ut++){let It=N[ut];z=[];for(let zt=0,j=It.length,ht=j-1,st=zt+1;zt<j;zt++,ht++,st++)ht===j&&(ht=0),st===j&&(st=0),z[zt]=F(It[zt],It[ht],It[st]);H.push(z),Z=Z.concat(z)}let rt;if(f===0)rt=os.triangulateShape(G,N);else{let ut=[],wt=[];for(let It=0;It<f;It++){let zt=It/f,j=d*Math.cos(zt*Math.PI/2),ht=g*Math.sin(zt*Math.PI/2)+_;for(let st=0,mt=G.length;st<mt;st++){let Tt=K(G[st],W[st],ht);At(Tt.x,Tt.y,-j),zt===0&&ut.push(Tt)}for(let st=0,mt=D;st<mt;st++){let Tt=N[st];z=H[st];let vt=[];for(let V=0,jt=Tt.length;V<jt;V++){let Ot=K(Tt[V],z[V],ht);At(Ot.x,Ot.y,-j),zt===0&&vt.push(Ot)}zt===0&&wt.push(vt)}}rt=os.triangulateShape(ut,wt)}let J=rt.length,pt=g+_;for(let ut=0;ut<k;ut++){let wt=m?K(A[ut],Z[ut],pt):A[ut];v?(p.copy(w.normals[0]).multiplyScalar(wt.x),y.copy(w.binormals[0]).multiplyScalar(wt.y),S.copy(E[0]).add(p).add(y),At(S.x,S.y,S.z)):At(wt.x,wt.y,0)}for(let ut=1;ut<=h;ut++)for(let wt=0;wt<k;wt++){let It=m?K(A[wt],Z[wt],pt):A[wt];v?(p.copy(w.normals[ut]).multiplyScalar(It.x),y.copy(w.binormals[ut]).multiplyScalar(It.y),S.copy(E[ut]).add(p).add(y),At(S.x,S.y,S.z)):At(It.x,It.y,u/h*ut)}for(let ut=f-1;ut>=0;ut--){let wt=ut/f,It=d*Math.cos(wt*Math.PI/2),zt=g*Math.sin(wt*Math.PI/2)+_;for(let j=0,ht=G.length;j<ht;j++){let st=K(G[j],W[j],zt);At(st.x,st.y,u+It)}for(let j=0,ht=N.length;j<ht;j++){let st=N[j];z=H[j];for(let mt=0,Tt=st.length;mt<Tt;mt++){let vt=K(st[mt],z[mt],zt);v?At(vt.x,vt.y+E[h-1].y,E[h-1].x+It):At(vt.x,vt.y,u+It)}}}lt(),Ct();function lt(){let ut=s.length/3;if(m){let wt=0,It=k*wt;for(let zt=0;zt<J;zt++){let j=rt[zt];Qt(j[2]+It,j[1]+It,j[0]+It)}wt=h+f*2,It=k*wt;for(let zt=0;zt<J;zt++){let j=rt[zt];Qt(j[0]+It,j[1]+It,j[2]+It)}}else{for(let wt=0;wt<J;wt++){let It=rt[wt];Qt(It[2],It[1],It[0])}for(let wt=0;wt<J;wt++){let It=rt[wt];Qt(It[0]+k*h,It[1]+k*h,It[2]+k*h)}}i.addGroup(ut,s.length/3-ut,0)}function Ct(){let ut=s.length/3,wt=0;ft(G,wt),wt+=G.length;for(let It=0,zt=N.length;It<zt;It++){let j=N[It];ft(j,wt),wt+=j.length}i.addGroup(ut,s.length/3-ut,1)}function ft(ut,wt){let It=ut.length;for(;--It>=0;){let zt=It,j=It-1;j<0&&(j=ut.length-1);for(let ht=0,st=h+f*2;ht<st;ht++){let mt=k*ht,Tt=k*(ht+1),vt=wt+zt+mt,V=wt+j+mt,jt=wt+j+Tt,Ot=wt+zt+Tt;Gt(vt,V,jt,Ot)}}}function At(ut,wt,It){l.push(ut),l.push(wt),l.push(It)}function Qt(ut,wt,It){ee(ut),ee(wt),ee(It);let zt=s.length/3,j=M.generateTopUV(i,s,zt-3,zt-2,zt-1);ge(j[0]),ge(j[1]),ge(j[2])}function Gt(ut,wt,It,zt){ee(ut),ee(wt),ee(zt),ee(wt),ee(It),ee(zt);let j=s.length/3,ht=M.generateSideWallUV(i,s,j-6,j-3,j-2,j-1);ge(ht[0]),ge(ht[1]),ge(ht[3]),ge(ht[1]),ge(ht[2]),ge(ht[3])}function ee(ut){s.push(l[ut*3+0]),s.push(l[ut*3+1]),s.push(l[ut*3+2])}function ge(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Pv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vd[s.type]().fromJSON(s)),new n(i,t.options)}},Iv={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],m=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],f=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-u),new dt(m,1-g),new dt(_,1-x)]:[new dt(a,1-l),new dt(h,1-u),new dt(d,1-g),new dt(f,1-x)]}};function Pv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var us=class n extends Za{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},sl=class n extends _e{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new $,m=new dt,d=new $,g=new $,_=new $,f=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:f=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,d.x=x*1,d.y=-f,d.z=x*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:f=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,d.x=x*1,d.y=-f,d.z=x*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let M=0;M<=e;M++){let E=i+M*h*s,v=Math.sin(E),w=Math.cos(E);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*v,u.y=t[y].y,u.z=t[y].x*w,o.push(u.x,u.y,u.z),m.x=M/e,m.y=y/(t.length-1),a.push(m.x,m.y);let p=l[3*y+0]*v,S=l[3*y+1],U=l[3*y+0]*w;c.push(p,S,U)}}for(let M=0;M<e;M++)for(let E=0;E<t.length-1;E++){let v=E+M*t.length,w=v,y=v+t.length,p=v+t.length+1,S=v+1;r.push(w,y,S),r.push(p,S,y)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ei=class n extends _e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,m=e/l,d=[],g=[],_=[],f=[];for(let x=0;x<h;x++){let M=x*m-o;for(let E=0;E<c;E++){let v=E*u-r;g.push(v,-M,0),_.push(0,0,1),f.push(E/a),f.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let E=M+c*x,v=M+c*(x+1),w=M+1+c*(x+1),y=M+1+c*x;d.push(E,v,y),d.push(v,w,y)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},rl=class n extends _e{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,m=(e-t)/s,d=new $,g=new dt;for(let _=0;_<=s;_++){for(let f=0;f<=i;f++){let x=r+f/i*o;d.x=u*Math.cos(x),d.y=u*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=m}for(let _=0;_<s;_++){let f=_*(i+1);for(let x=0;x<i;x++){let M=x+f,E=M,v=M+i+1,w=M+i+2,y=M+1;a.push(E,v,y),a.push(v,w,y)}}this.setIndex(a),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Lr=class n extends _e{constructor(t=new hi([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(r,3)),this.setAttribute("uv",new qt(o,2));function c(h){let u=s.length/3,m=h.extractPoints(e),d=m.shape,g=m.holes;os.isClockWise(d)===!1&&(d=d.reverse());for(let f=0,x=g.length;f<x;f++){let M=g[f];os.isClockWise(M)===!0&&(g[f]=M.reverse())}let _=os.triangulateShape(d,g);for(let f=0,x=g.length;f<x;f++){let M=g[f];d=d.concat(M)}for(let f=0,x=d.length;f<x;f++){let M=d[f];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let f=0,x=_.length;f<x;f++){let M=_[f],E=M[0]+u,v=M[1]+u,w=M[2]+u;i.push(E,v,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Lv(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Lv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Hn=class n extends _e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new $,m=new $,d=[],g=[],_=[],f=[];for(let x=0;x<=i;x++){let M=[],E=x/i,v=o+E*a,w=t*Math.cos(v),y=Math.sqrt(t*t-w*w),p=0;x===0&&o===0?p=.5/e:x===i&&l===Math.PI&&(p=-.5/e);for(let S=0;S<=e;S++){let U=S/e,A=s+U*r;u.x=-y*Math.cos(A),u.y=w,u.z=y*Math.sin(A),g.push(u.x,u.y,u.z),m.copy(u).normalize(),_.push(m.x,m.y,m.z),f.push(U+p,1-E),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<e;M++){let E=h[x][M+1],v=h[x][M],w=h[x+1][M],y=h[x+1][M+1];(x!==0||o>0)&&d.push(E,v,y),(x!==i-1||l<Math.PI)&&d.push(v,w,y)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Gn=class n extends _e{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],m=new $,d=new $,g=new $;for(let _=0;_<=i;_++){let f=o+_/i*a;for(let x=0;x<=s;x++){let M=x/s*r;d.x=(t+e*Math.cos(f))*Math.cos(M),d.y=(t+e*Math.cos(f))*Math.sin(M),d.z=e*Math.sin(f),c.push(d.x,d.y,d.z),m.x=t*Math.cos(M),m.y=t*Math.sin(M),g.subVectors(d,m).normalize(),h.push(g.x,g.y,g.z),u.push(x/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let f=1;f<=s;f++){let x=(s+1)*_+f-1,M=(s+1)*(_-1)+f-1,E=(s+1)*(_-1)+f,v=(s+1)*_+f;l.push(x,M,v),l.push(M,E,v)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function kr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(S0(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(S0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Jn(n){let t={};for(let e=0;e<n.length;e++){let i=kr(n[e]);for(let s in i)t[s]=i[s]}return t}function S0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Dv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var Fs={clone:kr,merge:Jn},Nv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nv,this.fragmentShader=Uv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kr(t.uniforms),this.uniformsGroups=Dv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Et().setHex(s.value);break;case"v2":this.uniforms[i].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[i].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Go=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ui=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ol=class extends ui{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Dr=class extends Mi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Et(16777215),this.specular=new Et(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=dl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fi=class extends Mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=dl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ah=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Q0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rh=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function th(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var cr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ch=class extends cr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gd,endingEnd:gd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xd:r=t,a=2*e-i;break;case _d:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xd:o=t,l=2*i-e;break;case _d:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),_=g*g,f=_*g,x=-m*f+2*m*_-m*g,M=(1+m)*f+(-1.5-2*m)*_+(-.5+m)*g+1,E=(-1-d)*f+(1.5+d)*_+.5*g,v=d*f-d*_;for(let w=0;w!==a;++w)r[w]=x*o[h+w]+M*o[c+w]+E*o[l+w]+v*o[u+w];return r}},Ih=class extends cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let m=0;m!==a;++m)r[m]=o[c+m]*u+o[l+m]*h;return r}},Ph=class extends cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Lh=class extends cr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),_=1-g;for(let f=0;f!==a;++f)r[f]=o[c+f]*_+o[l+f]*g;return r}let m=a*2,d=t-1;for(let g=0;g!==a;++g){let _=o[c+g],f=o[l+g],x=d*m+g*2,M=u[x],E=u[x+1],v=t*m+g*2,w=h[v],y=h[v+1],p=Ov(i,e,M,w,s);r[g]=xg(p,_,E,y,f)}return r}};function xg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Fv(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Ov(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=xg(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Fv(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var wi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bo(e,this.TimeBufferType),this.values=bo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:bo(t.times,Array),values:bo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),th(t.settings)&&(i.settings={inTangents:bo(t.settings.inTangents,Array),outTangents:bo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Lh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Oa:e=this.InterpolantFactoryMethodDiscrete;break;case ph:e=this.InterpolantFactoryMethodLinear;break;case sh:e=this.InterpolantFactoryMethodSmooth;break;case md:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return le("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oa;case this.InterpolantFactoryMethodLinear:return ph;case this.InterpolantFactoryMethodSmooth:return sh;case this.InterpolantFactoryMethodBezier:return md}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;th(this.settings)&&(b0(this.settings.inTangents,t),b0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;th(this.settings)&&(E0(this.settings.inTangents,t),E0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){he("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){he("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ey(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){he("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,m=u-i,d=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[m+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,m=o*i;for(let d=0;d!==i;++d)e[m+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,th(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function b0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function E0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=ph;var hr=class extends wi{constructor(t,e,i){super(t,e,i)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Oa;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dh=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};Dh.prototype.ValueTypeName="color";var Nh=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};Nh.prototype.ValueTypeName="number";var Uh=class extends cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ui.slerpFlat(r,0,o,c-a,o,c,l);return r}},al=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Uh(this.times,this.values,this.getValueSize(),t)}};al.prototype.ValueTypeName="quaternion";al.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends wi{constructor(t,e,i){super(t,e,i)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Oa;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Fh=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};Fh.prototype.ValueTypeName="vector";var Oh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=c.length;u<m;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_g=new Oh,Bh=class{constructor(t){this.manager=t!==void 0?t:_g,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vo=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ll=class extends Vo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},pd=new Fe,w0=new $,T0=new $,zh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;w0.setFromMatrixPosition(t.matrixWorld),e.position.copy(w0),T0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(T0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){pd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(pd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ro||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(pd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},eh=new $,nh=new Ui,ss=new $,cl=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(eh,nh,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eh,nh,ss.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(eh,nh,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eh,nh,ss.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},nr=new $,A0=new dt,R0=new dt,ei=class extends cl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(nr.x,nr.y).multiplyScalar(-t/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(nr.x,nr.y).multiplyScalar(-t/nr.z)}getViewSize(t,e){return this.getViewBounds(t,A0,R0),e.subVectors(R0,A0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Da*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nr=class extends cl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ed=class extends zh{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hl=class extends Vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Ed}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ul=class extends Vo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Eo=-90,wo=1,Wo=class extends nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ei(Eo,wo,t,e);s.layers=this.layers,this.add(s);let r=new ei(Eo,wo,t,e);r.layers=this.layers,this.add(r);let o=new ei(Eo,wo,t,e);o.layers=this.layers,this.add(o);let a=new ei(Eo,wo,t,e);a.layers=this.layers,this.add(a);let l=new ei(Eo,wo,t,e);l.layers=this.layers,this.add(l);let c=new ei(Eo,wo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,m,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},kh=class extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},fl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Bv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Bv(){this._document.hidden===!1&&this.reset()}var Jd="\\[\\]\\.:\\/",zv=new RegExp("["+Jd+"]","g"),Kd="[^"+Jd+"]",kv="[^"+Jd.replace("\\.","")+"]",Hv=/((?:WC+[\/:])*)/.source.replace("WC",Kd),Gv=/(WCOD+)?/.source.replace("WCOD",kv),Vv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kd),Wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kd),Xv=new RegExp("^"+Hv+Gv+Vv+Wv+"$"),$v=["material","materials","bones","map"],ih=["__proto__","constructor","prototype"],wd=class{constructor(t,e,i){let s=i||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},en=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zv,"")}static parseTrackName(t){let e=Xv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$v.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(ih.includes(i)||ih.includes(e.objectIndex)||ih.includes(s)||ih.includes(r)){he("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;he("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){he("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=wd;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gT=new Float32Array(1);var Td=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function jd(n,t,e,i){let s=qv(i);switch(e){case Bd:return n*t;case Xh:return n*t/s.components*s.byteLength;case $h:return n*t/s.components*s.byteLength;case mr:return n*t*2/s.components*s.byteLength;case qh:return n*t*2/s.components*s.byteLength;case zd:return n*t*3/s.components*s.byteLength;case Zi:return n*t*4/s.components*s.byteLength;case Yh:return n*t*4/s.components*s.byteLength;case Sl:case bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case El:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jh:case jh:return Math.max(n,16)*Math.max(t,8)/4;case Zh:case Kh:return Math.max(n,8)*Math.max(t,8)/2;case Qh:case tu:case nu:case iu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case eu:case Tl:case su:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ru:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ou:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case au:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case lu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case cu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case hu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case uu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case fu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case du:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case pu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case mu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case gu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case xu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case _u:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case yu:case vu:case Mu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Su:case bu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Al:case Eu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qv(n){switch(n){case di:case Nd:return{byteLength:1,components:1};case $o:case Ud:case An:return{byteLength:2,components:1};case Vh:case Wh:return{byteLength:2,components:4};case Yi:case Gh:case si:return{byteLength:4,components:1};case Fd:case Od:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kg(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function jv(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,m=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:m}}function i(l,c,h){let u=c.array,m=c.updateRanges;if(n.bindBuffer(h,l),m.length===0)n.bufferSubData(h,0,u);else{m.sort(s);let d=0;for(let g=1;g<m.length;g++){let _=m[d],f=m[g];f.start<=_.start+_.count+1?_.count=Math.max(_.count,f.start+f.count-_.start):(++d,m[d]=f)}m.length=d+1;for(let g=0,_=m.length;g<_;g++){let f=m[g];n.bufferSubData(h,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Qv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tM=`#ifdef USE_ALPHAHASH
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
#endif`,eM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rM=`#ifdef USE_AOMAP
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
#endif`,oM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aM=`#ifdef USE_BATCHING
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
#endif`,lM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fM=`#ifdef USE_IRIDESCENCE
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
#endif`,dM=`#ifdef USE_BUMPMAP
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
#endif`,pM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_M=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,MM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,SM=`#define PI 3.141592653589793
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
} // validated`,bM=`vec3 transformedNormal = objectNormal;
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
#endif`,EM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,RM="gl_FragColor = linearToOutputTexel( gl_FragColor );",CM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,IM=`#ifdef USE_ENVMAP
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
#endif`,PM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,LM=`#ifdef USE_ENVMAP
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
#endif`,DM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,NM=`#ifdef USE_ENVMAP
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
#endif`,UM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,FM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,OM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,BM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zM=`#ifdef USE_GRADIENTMAP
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
}`,kM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,GM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,WM=`#ifdef USE_ANISOTROPY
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
#endif`,XM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$M=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,YM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ZM=`PhysicalMaterial material;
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
#endif`,JM=`uniform sampler2D dfgLUT;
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
}`,KM=`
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
#endif`,jM=`#if defined( RE_IndirectDiffuse )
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
#endif`,QM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l1=`#if defined( USE_POINTS_UV )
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
#endif`,c1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f1=`#if defined( USE_MORPHCOLORS )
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
#endif`,d1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`#ifdef USE_MORPHTARGETS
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
#endif`,m1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M1=`#ifdef USE_NORMALMAP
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
#endif`,S1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O1=`float getShadowMask() {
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
}`,B1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z1=`#ifdef USE_SKINNING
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
#endif`,k1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H1=`#ifdef USE_SKINNING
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
#endif`,G1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#ifdef USE_TRANSMISSION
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q1=`uniform sampler2D t2D;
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
}`,tS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eS=`uniform float backgroundBlurriness;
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
}`,nS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sS=`#include <common>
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
}`,rS=`#if DEPTH_PACKING == 3200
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
}`,oS=`#define DISTANCE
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
}`,aS=`#define DISTANCE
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
}`,lS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hS=`uniform float scale;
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
}`,uS=`uniform vec3 diffuse;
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
}`,fS=`#include <common>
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
}`,dS=`uniform vec3 diffuse;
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
}`,pS=`#define LAMBERT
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
}`,mS=`#define LAMBERT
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
}`,gS=`#define MATCAP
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
}`,xS=`#define MATCAP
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
}`,_S=`#define NORMAL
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
}`,yS=`#define NORMAL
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
}`,vS=`#define PHONG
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
}`,MS=`#define PHONG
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
}`,SS=`#define STANDARD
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
}`,bS=`#define STANDARD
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
}`,ES=`#define TOON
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
}`,wS=`#define TOON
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
}`,TS=`uniform float size;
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
}`,AS=`uniform vec3 diffuse;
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
}`,RS=`#include <common>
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
}`,CS=`uniform vec3 color;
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
}`,IS=`uniform float rotation;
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
}`,PS=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:Qv,alphahash_pars_fragment:tM,alphamap_fragment:eM,alphamap_pars_fragment:nM,alphatest_fragment:iM,alphatest_pars_fragment:sM,aomap_fragment:rM,aomap_pars_fragment:oM,batching_pars_vertex:aM,batching_vertex:lM,begin_vertex:cM,beginnormal_vertex:hM,bsdfs:uM,iridescence_fragment:fM,bumpmap_pars_fragment:dM,clipping_planes_fragment:pM,clipping_planes_pars_fragment:mM,clipping_planes_pars_vertex:gM,clipping_planes_vertex:xM,color_fragment:_M,color_pars_fragment:yM,color_pars_vertex:vM,color_vertex:MM,common:SM,defaultnormal_vertex:bM,displacementmap_pars_vertex:EM,displacementmap_vertex:wM,emissivemap_fragment:TM,emissivemap_pars_fragment:AM,colorspace_fragment:RM,colorspace_pars_fragment:CM,envmap_fragment:IM,envmap_common_pars_fragment:PM,envmap_pars_fragment:LM,envmap_pars_vertex:DM,envmap_physical_pars_fragment:WM,envmap_vertex:NM,fog_vertex:UM,fog_pars_vertex:FM,fog_fragment:OM,fog_pars_fragment:BM,gradientmap_pars_fragment:zM,lightmap_pars_fragment:kM,lights_lambert_fragment:HM,lights_lambert_pars_fragment:GM,lights_pars_begin:VM,lights_toon_fragment:XM,lights_toon_pars_fragment:$M,lights_phong_fragment:qM,lights_phong_pars_fragment:YM,lights_physical_fragment:ZM,lights_physical_pars_fragment:JM,lights_fragment_begin:KM,lights_fragment_maps:jM,lights_fragment_end:QM,lightprobes_pars_fragment:t1,logdepthbuf_fragment:e1,logdepthbuf_pars_fragment:n1,logdepthbuf_pars_vertex:i1,logdepthbuf_vertex:s1,map_fragment:r1,map_pars_fragment:o1,map_particle_fragment:a1,map_particle_pars_fragment:l1,metalnessmap_fragment:c1,metalnessmap_pars_fragment:h1,morphinstance_vertex:u1,morphcolor_vertex:f1,morphnormal_vertex:d1,morphtarget_pars_vertex:p1,morphtarget_vertex:m1,normal_fragment_begin:g1,normal_fragment_maps:x1,normal_pars_fragment:_1,normal_pars_vertex:y1,normal_vertex:v1,normalmap_pars_fragment:M1,clearcoat_normal_fragment_begin:S1,clearcoat_normal_fragment_maps:b1,clearcoat_pars_fragment:E1,iridescence_pars_fragment:w1,opaque_fragment:T1,packing:A1,premultiplied_alpha_fragment:R1,project_vertex:C1,dithering_fragment:I1,dithering_pars_fragment:P1,roughnessmap_fragment:L1,roughnessmap_pars_fragment:D1,shadowmap_pars_fragment:N1,shadowmap_pars_vertex:U1,shadowmap_vertex:F1,shadowmask_pars_fragment:O1,skinbase_vertex:B1,skinning_pars_vertex:z1,skinning_vertex:k1,skinnormal_vertex:H1,specularmap_fragment:G1,specularmap_pars_fragment:V1,tonemapping_fragment:W1,tonemapping_pars_fragment:X1,transmission_fragment:$1,transmission_pars_fragment:q1,uv_pars_fragment:Y1,uv_pars_vertex:Z1,uv_vertex:J1,worldpos_vertex:K1,background_vert:j1,background_frag:Q1,backgroundCube_vert:tS,backgroundCube_frag:eS,cube_vert:nS,cube_frag:iS,depth_vert:sS,depth_frag:rS,distance_vert:oS,distance_frag:aS,equirect_vert:lS,equirect_frag:cS,linedashed_vert:hS,linedashed_frag:uS,meshbasic_vert:fS,meshbasic_frag:dS,meshlambert_vert:pS,meshlambert_frag:mS,meshmatcap_vert:gS,meshmatcap_frag:xS,meshnormal_vert:_S,meshnormal_frag:yS,meshphong_vert:vS,meshphong_frag:MS,meshphysical_vert:SS,meshphysical_frag:bS,meshtoon_vert:ES,meshtoon_frag:wS,points_vert:TS,points_frag:AS,shadow_vert:RS,shadow_frag:CS,sprite_vert:IS,sprite_frag:PS},Pl=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new $a(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:Ls});r.uniforms.tEquirect.value=e;let o=new re(s,r),a=e.minFilter;return e.minFilter===Br&&(e.minFilter=ni),new Wo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Cu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Wo(1,10,null),this._boxMesh=new re(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ds||t.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=vg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Iu(n,t,e){return new Pl(n,{minFilter:Br,generateMipmaps:t,type:An,colorSpace:Ba,depthBuffer:e})}function Jo(n,t,e){return new Dn({name:n,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:Tn,blending:Ls,depthTest:!1,depthWrite:!1})}function yg(n){return Jo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vg(n){return Jo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var LS=256,Mg=256,DS=512,ep=class{constructor(t){this._cubeMapGenerator=new Cu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Rl(6/r),16),LS),a=Math.min(2*o,Mg),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Iu(o,!1,!1),i.texture.minFilter=ni);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=NS());let m=this._blurMaterial.uniforms;return m.envMap.value=u.texture,m.falloff.value=-.5/(h*h),m.level.value=Math.log2(u.width/a),m.sourceSize.value=a,m.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ds||t.mapping===pr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Rl(s),Mg),DS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Iu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function NS(){return Jo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ht={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},ms={basic:{uniforms:Jn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Jn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Jn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Jn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Jn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Et(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Jn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Jn([Ht.points,Ht.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Jn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Jn([Ht.common,Ht.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Jn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Jn([Ht.sprite,Ht.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Jn([Ht.common,Ht.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Jn([Ht.lights,Ht.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};ms.physical={uniforms:Jn([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var Au={r:0,b:0,g:0},US=new Fe,Hg=new xe;Hg.set(-1,0,0,0,1,0,0,0,1);function FS(n,t,e,i,s,r){let o=new Et(0),a=s===!0?0:1,l,c,h=null,u=0,m=null,d=new WeakMap,g=null;function _(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let p=y.mapping;(p===Ds||p===pr||p===vl||p===Ml)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=f(w):y=t.get(y)}return y}function f(w){let y=w.background,p=d.get(w);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(w,p));let S=w.backgroundBlurriness;if(p.texture!==y||p.version!==y.pmremVersion||p.blurriness!==S){let U=y.image;if(!(U&&(y.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;g===null&&(g=new ep(n)),p.renderTarget=g.fromTexture(y,S,p.renderTarget),p.texture!==y&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),y.addEventListener("dispose",p.onTextureDispose),p.texture=y),p.version=y.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function x(w){let y=!1,p=_(w);p===null?E(o,a):p&&p.isColor&&(E(p,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(w,y){let p=_(y);p&&p.isCubeTexture?(c===void 0&&(c=new re(new xn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:kr(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,U,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(US.makeRotationFromEuler(y.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hg),c.material.toneMapped=be.getTransfer(p.colorSpace)!==Oe,(h!==p||u!==p.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,m=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new re(new Ei(2,2),new Dn({name:"BackgroundMaterial",uniforms:kr(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=be.getTransfer(p.colorSpace)!==Oe,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,m=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,y){w.getRGB(Au,Zd(n)),e.buffers.color.setClear(Au.r,Au.g,Au.b,y,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),a=y,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,E(o,a)},render:x,addToRenderList:M,dispose:v}}function OS(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(N,R,C,D,G){let K=!1,k=u(N,D,C,R);r!==k&&(r=k,c(r.object)),K=d(N,D,C,G),K&&g(N,D,C,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(N,R,C,D),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function u(N,R,C,D){let G=D.wireframe===!0,K=i[R.id];K===void 0&&(K={},i[R.id]=K);let k=N.isInstancedMesh===!0?N.id:0,F=K[k];F===void 0&&(F={},K[k]=F);let W=F[C.id];W===void 0&&(W={},F[C.id]=W);let H=W[G];return H===void 0&&(H=m(l()),W[G]=H),H}function m(N){let R=[],C=[],D=[];for(let G=0;G<e;G++)R[G]=0,C[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:D,object:N,attributes:{},index:null}}function d(N,R,C,D){let G=r.attributes,K=R.attributes,k=0,F=C.getAttributes();for(let W in F)if(F[W].location>=0){let z=G[W],Z=K[W];if(Z===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),z===void 0||z.attribute!==Z||Z&&z.data!==Z.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function g(N,R,C,D){let G={},K=R.attributes,k=0,F=C.getAttributes();for(let W in F)if(F[W].location>=0){let z=K[W];z===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(z=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(z=N.instanceColor));let Z={};Z.attribute=z,z&&z.data&&(Z.data=z.data),G[W]=Z,k++}r.attributes=G,r.attributesNum=k,r.index=D}function _(){let N=r.newAttributes;for(let R=0,C=N.length;R<C;R++)N[R]=0}function f(N){x(N,0)}function x(N,R){let C=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;C[N]=1,D[N]===0&&(n.enableVertexAttribArray(N),D[N]=1),G[N]!==R&&(n.vertexAttribDivisor(N,R),G[N]=R)}function M(){let N=r.newAttributes,R=r.enabledAttributes;for(let C=0,D=R.length;C<D;C++)R[C]!==N[C]&&(n.disableVertexAttribArray(C),R[C]=0)}function E(N,R,C,D,G,K,k){k===!0?n.vertexAttribIPointer(N,R,C,G,K):n.vertexAttribPointer(N,R,C,D,G,K)}function v(N,R,C,D){_();let G=D.attributes,K=C.getAttributes(),k=R.defaultAttributeValues;for(let F in K){let W=K[F];if(W.location>=0){let H=G[F];if(H===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(H=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(H=N.instanceColor)),H!==void 0){let z=H.normalized,Z=H.itemSize,rt=t.get(H);if(rt===void 0)continue;let J=rt.buffer,pt=rt.type,lt=rt.bytesPerElement,Ct=pt===n.INT||pt===n.UNSIGNED_INT||H.gpuType===Gh;if(H.isInterleavedBufferAttribute){let ft=H.data,At=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Qt=H.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Gt=0;Gt<W.locationSize;Gt++)x(W.location+Gt,ft.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Gt=0;Gt<W.locationSize;Gt++)f(W.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Gt=0;Gt<W.locationSize;Gt++)E(W.location+Gt,Z/W.locationSize,pt,z,At*lt,(Qt+Z/W.locationSize*Gt)*lt,Ct)}else{if(H.isInstancedBufferAttribute){for(let ft=0;ft<W.locationSize;ft++)x(W.location+ft,H.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ft=0;ft<W.locationSize;ft++)f(W.location+ft);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ft=0;ft<W.locationSize;ft++)E(W.location+ft,Z/W.locationSize,pt,z,Z*lt,Z/W.locationSize*ft*lt,Ct)}}else if(k!==void 0){let z=k[F];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(W.location,z);break;case 3:n.vertexAttrib3fv(W.location,z);break;case 4:n.vertexAttrib4fv(W.location,z);break;default:n.vertexAttrib1fv(W.location,z)}}}}M()}function w(){U();for(let N in i){let R=i[N];for(let C in R){let D=R[C];for(let G in D){let K=D[G];for(let k in K)h(K[k].object),delete K[k];delete D[G]}}delete i[N]}}function y(N){if(i[N.id]===void 0)return;let R=i[N.id];for(let C in R){let D=R[C];for(let G in D){let K=D[G];for(let k in K)h(K[k].object),delete K[k];delete D[G]}}delete i[N.id]}function p(N){for(let R in i){let C=i[R];for(let D in C){let G=C[D];if(G[N.id]===void 0)continue;let K=G[N.id];for(let k in K)h(K[k].object),delete K[k];delete G[N.id]}}}function S(N){for(let R in i){let C=i[R],D=N.isInstancedMesh===!0?N.id:0,G=C[D];if(G!==void 0){for(let K in G){let k=G[K];for(let F in k)h(k[F].object),delete k[F];delete G[K]}delete C[D],Object.keys(C).length===0&&delete i[R]}}}function U(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:f,disableUnusedAttributes:M}}function BS(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let m=0;for(let d=0;d<h;d++)m+=c[d];e.update(m,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function zS(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Zi&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let S=p===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==di&&p!==si&&!S&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:x,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:v,maxSamples:w,samples:y}}function kS(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Xi,a=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let d=u.length!==0||m||i!==0||s;return s=m,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){e=h(u,m,0)},this.setState=function(u,m,d){let g=u.clippingPlanes,_=u.clipIntersection,f=u.clipShadows,x=n.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let M=r?0:i,E=M*4,v=x.clippingState||null;l.value=v,v=h(g,m,E,d);for(let w=0;w!==E;++w)v[w]=e[w];x.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,m,d,g){let _=u!==null?u.length:0,f=null;if(_!==0){if(f=l.value,g!==!0||f===null){let x=d+_*4,M=m.matrixWorldInverse;a.getNormalMatrix(M),(f===null||f.length<x)&&(f=new Float32Array(x));for(let E=0,v=d;E!==_;++E,v+=4)o.copy(u[E]).applyMatrix4(M,a),o.normal.toArray(f,v),f[v+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}var Sg=256,HS=3,GS=20,Gg=256,Vg=16,VS=3,WS=new $,XS=new Et,Zo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=WS}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,m=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(XS));let f=new Wo(i,s,h);return f.position.copy(a),f.update(l,t),l.autoClear=u,l.autoClearColor=m,l.autoClearDepth=d,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Sg,Rl(t))}_fromTexture(t,e){t.mapping===Ds||t.mapping===pr?this._setSize(t.image.length===0?Sg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Iu(t,!1,!1),i=Math.log2(t)-HS;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Iu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$S(),this._integrationMaterial=qS());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vg);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-VS)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Gg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=YS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function $S(){return Jo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gg}u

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
	`)}function qS(){return Jo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vg}},`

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
	`)}function YS(){return Jo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${GS}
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
	`)}function ZS(n){let t=new WeakMap,e=new WeakMap,i=null;function s(m,d=!1){return m==null?null:d?o(m):r(m)}function r(m){if(m&&m.isTexture){let d=m.mapping;if(d===vl||d===Ml)if(t.has(m)){let g=t.get(m).texture;return a(g,m.mapping)}else{let g=m.image;if(g&&g.height>0){let _=new Pl(g.height);return _.fromEquirectangularTexture(n,m),t.set(m,_),m.addEventListener("dispose",c),a(_.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let d=m.mapping,g=d===vl||d===Ml,_=d===Ds||d===pr;if(g||_){let f=e.get(m),x=f!==void 0?f.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==x)return i===null&&(i=new Zo(n)),f=g?i.fromEquirectangular(m,f):i.fromCubemap(m,f),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),f.texture;if(f!==void 0)return f.texture;{let M=m.image;return g&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new Zo(n)),f=g?i.fromEquirectangular(m):i.fromCubemap(m),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),m.addEventListener("dispose",h),f.texture):null}}}return m}function a(m,d){return d===vl?m.mapping=Ds:d===Ml&&(m.mapping=pr),m}function l(m){let d=0,g=6;for(let _=0;_<g;_++)m[_]!==void 0&&d++;return d===g}function c(m){let d=m.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(m){let d=m.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function JS(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ni("WebGLRenderer: "+i+" extension not supported."),s}}}function KS(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let f in _)t.update(_[f],n.ARRAY_BUFFER)}function u(g){let _=g.index,f=g.attributes.position,x=0;if(f===void 0)return;let M=_!==null?_.count:f.count-1,E=f.count>=65535?Uo:No,v=new E(Math.ceil(M/3)*6,1),w=v.array;if(_!==null){let p=_.array;x=_.version;for(let S=0,U=0;S<M;S+=3){let A=p[S+0],N=p[S+1],R=p[S+2];w[U++]=A,w[U++]=N,w[U++]=N,w[U++]=R,w[U++]=R,w[U++]=A}}else{x=f.version;for(let p=0,S=0;p<M;p+=3){let U=p+0,A=p+1,N=p+2;w[S++]=U,w[S++]=A,w[S++]=A,w[S++]=N,w[S++]=N,w[S++]=U}}v.version=x;let y=r.get(g);y&&t.remove(y),r.set(g,v)}function m(g){let _=r.get(g);if(_){let f=g.index;f!==null&&_.version<f.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:m,dispose:d}}function jS(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,m){n.drawElements(i,m,r,u*o),e.update(m,i,1)}function c(u,m,d){d!==0&&(n.drawElementsInstanced(i,m,r,u*o,d),e.update(m,i,d))}function h(u,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,d);let _=0;for(let f=0;f<d;f++)_+=m[f];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function QS(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:he("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function tb(n,t,e){let i=new WeakMap,s=new $e;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,m=i.get(a);if(m===void 0||m.count!==u){let U=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",U)};m!==void 0&&m.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let v=a.attributes.position.count*E,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let y=new Float32Array(v*w*4*u),p=new Ga(y,v,w,u);p.type=si,p.needsUpdate=!0;let S=E*4;for(let A=0;A<u;A++){let N=f[A],R=x[A],C=M[A],D=v*w*4*A;for(let G=0;G<N.count;G++){let K=G*S;d===!0&&(s.fromBufferAttribute(N,G),y[D+K+0]=s.x,y[D+K+1]=s.y,y[D+K+2]=s.z,y[D+K+3]=0),g===!0&&(s.fromBufferAttribute(R,G),y[D+K+4]=s.x,y[D+K+5]=s.y,y[D+K+6]=s.z,y[D+K+7]=0),_===!0&&(s.fromBufferAttribute(C,G),y[D+K+8]=s.x,y[D+K+9]=s.y,y[D+K+10]=s.z,y[D+K+11]=C.itemSize===4?s.w:1)}}m={count:u,texture:p,size:new dt(v,w)},i.set(a,m),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function eb(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,m=t.get(c,u);if(r.get(m)!==h&&(t.update(m),r.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return m}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var nb={[pl]:"LINEAR_TONE_MAPPING",[ml]:"REINHARD_TONE_MAPPING",[gl]:"CINEON_TONE_MAPPING",[Or]:"ACES_FILMIC_TONE_MAPPING",[_l]:"AGX_TONE_MAPPING",[yl]:"NEUTRAL_TONE_MAPPING",[xl]:"CUSTOM_TONE_MAPPING"};function ib(n,t,e,i,s,r){let o=new gn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new _e;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let u=new Go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new re(h,u),d=new Nr(-1,1,1,-1,0,1),g=null,_=null,f=!1,x,M=null,E=[],v=!1,w=performance.now();this.setSize=function(y,p){o.setSize(y,p),a!==null&&a.setSize(y,p),l!==null&&l.setSize(y,p);for(let S=0;S<E.length;S++){let U=E[S];U.setSize&&U.setSize(y,p)}},this.setEffects=function(y){E=y,v=E.length>0&&E[0].isRenderPass===!0;let p=o.width,S=o.height;E.length>0&&a===null&&(a=new gn(p,S,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new gn(p,S,{type:An,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&E.some(A=>A.needsDepthTexture===!0);U!==(o.depthTexture!==null)&&(U===!0&&c===null&&(c=new Is(p,S),r===!0&&(c.format=ds,c.type=zr)),o.dispose(),o.depthTexture=U?c:null,o.resolveDepthBuffer=U,o.storeMultisampledDepthBuffer=U);for(let A=0;A<E.length;A++){let N=E[A];N.setSize&&N.setSize(p,S),U&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(y,p){if(f||y.toneMapping===fs&&E.length===0)return!1;if(M=p,p!==null){let S=p.width,U=p.height;(o.width!==S||o.height!==U)&&this.setSize(S,U)}return v===!1&&y.setRenderTarget(o),x=y.toneMapping,y.toneMapping=fs,!0},this.hasRenderPass=function(){return v},this.end=function(y){y.toneMapping=x,f=!0;let p=performance.now(),S=(p-w)/1e3;w=p;let U=o,A=a;for(let N=0;N<E.length;N++){let R=E[N];R.enabled!==!1&&(R.render(y,A,U,S),R.needsSwap!==!1&&(U=A,A=A===a?l:a))}if(g!==y.outputColorSpace||_!==y.toneMapping){g=y.outputColorSpace,_=y.toneMapping,u.defines={},be.getTransfer(g)===Oe&&(u.defines.SRGB_TRANSFER="");let N=nb[_];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=U.texture,y.setRenderTarget(M),y.render(m,d),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Wg=new ii,Xg=new Is(1,1),$g=new qa(1),qg=new Ga,Yg=new xh,Zg=new $a,bg=[],Eg=[],wg=new Float32Array(16),Tg=new Float32Array(9),Ag=new Float32Array(4);function Ko(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=bg[s];if(r===void 0&&(r=new Float32Array(s),bg[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Lu(n,t){let e=Eg[t];e===void 0&&(e=new Int32Array(t),Eg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function sb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function rb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2fv(this.addr,t),Cn(e,t)}}function ob(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;n.uniform3fv(this.addr,t),Cn(e,t)}}function ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4fv(this.addr,t),Cn(e,t)}}function lb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;Ag.set(i),n.uniformMatrix2fv(this.addr,!1,Ag),Cn(e,i)}}function cb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;Tg.set(i),n.uniformMatrix3fv(this.addr,!1,Tg),Cn(e,i)}}function hb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;wg.set(i),n.uniformMatrix4fv(this.addr,!1,wg),Cn(e,i)}}function ub(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function fb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2iv(this.addr,t),Cn(e,t)}}function db(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;n.uniform3iv(this.addr,t),Cn(e,t)}}function pb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4iv(this.addr,t),Cn(e,t)}}function mb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function gb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2uiv(this.addr,t),Cn(e,t)}}function xb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;n.uniform3uiv(this.addr,t),Cn(e,t)}}function _b(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4uiv(this.addr,t),Cn(e,t)}}function Du(n){return n.version===0&&(n.compareFunction=Gd,n.needsUpdate=!0),n}function yb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Du(Xg):r=Wg,e.setTexture2D(t||r,s)}function vb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Yg,s)}function Mb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Du($g):r=Zg,e.setTextureCube(t||r,s)}function Sb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||qg,s)}function bb(n){switch(n){case 5126:return sb;case 35664:return rb;case 35665:return ob;case 35666:return ab;case 35674:return lb;case 35675:return cb;case 35676:return hb;case 5124:case 35670:return ub;case 35667:case 35671:return fb;case 35668:case 35672:return db;case 35669:case 35673:return pb;case 5125:return mb;case 36294:return gb;case 36295:return xb;case 36296:return _b;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return Mb;case 36289:case 36303:case 36311:case 36292:return Sb}}function Eb(n,t){n.uniform1fv(this.addr,t)}function wb(n,t){let e=Ko(t,this.size,2);n.uniform2fv(this.addr,e)}function Tb(n,t){let e=Ko(t,this.size,3);n.uniform3fv(this.addr,e)}function Ab(n,t){let e=Ko(t,this.size,4);n.uniform4fv(this.addr,e)}function Rb(n,t){let e=Ko(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Cb(n,t){let e=Ko(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ib(n,t){let e=Ko(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Pb(n,t){n.uniform1iv(this.addr,t)}function Lb(n,t){n.uniform2iv(this.addr,t)}function Db(n,t){n.uniform3iv(this.addr,t)}function Nb(n,t){n.uniform4iv(this.addr,t)}function Ub(n,t){n.uniform1uiv(this.addr,t)}function Fb(n,t){n.uniform2uiv(this.addr,t)}function Ob(n,t){n.uniform3uiv(this.addr,t)}function Bb(n,t){n.uniform4uiv(this.addr,t)}function zb(n,t,e){let i=this.cache,s=t.length,r=Lu(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Du(Xg):o=Wg;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function kb(n,t,e){let i=this.cache,s=t.length,r=Lu(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yg,r[o])}function Hb(n,t,e){let i=this.cache,s=t.length,r=Lu(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Du($g):o=Zg;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Gb(n,t,e){let i=this.cache,s=t.length,r=Lu(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qg,r[o])}function Vb(n){switch(n){case 5126:return Eb;case 35664:return wb;case 35665:return Tb;case 35666:return Ab;case 35674:return Rb;case 35675:return Cb;case 35676:return Ib;case 5124:case 35670:return Pb;case 35667:case 35671:return Lb;case 35668:case 35672:return Db;case 35669:case 35673:return Nb;case 5125:return Ub;case 36294:return Fb;case 36295:return Ob;case 36296:return Bb;case 35678:case 36198:case 36298:case 36306:case 35682:return zb;case 35679:case 36299:case 36307:return kb;case 35680:case 36300:case 36308:case 36293:return Hb;case 36289:case 36303:case 36311:case 36292:return Gb}}var np=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bb(e.type)}},ip=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vb(e.type)}},sp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Qd=/(\w+)(\])?(\[|\.)?/g;function Rg(n,t){n.seq.push(t),n.map[t.id]=t}function Wb(n,t,e){let i=n.name,s=i.length;for(Qd.lastIndex=0;;){let r=Qd.exec(i),o=Qd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rg(e,c===void 0?new np(a,n,t):new ip(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new sp(a),Rg(e,u)),e=u}}}var Yo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Wb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Cg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Xb=37297,$b=0;function qb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ig=new xe;function Yb(n){be._getMatrix(Ig,be.workingColorSpace,n);let t=`mat3( ${Ig.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(n)){case za:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Pg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+qb(n.getShaderSource(t),a)}else return r}function Zb(n,t){let e=Yb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jb={[pl]:"Linear",[ml]:"Reinhard",[gl]:"Cineon",[Or]:"ACESFilmic",[_l]:"AgX",[yl]:"Neutral",[xl]:"Custom"};function Kb(n,t){let e=Jb[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ru=new $;function jb(){be.getLuminanceCoefficients(Ru);let n=Ru.x.toFixed(4),t=Ru.y.toFixed(4),e=Ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function tE(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function eE(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Il(n){return n!==""}function Lg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Dg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nE=/^[ \t]*#include +<([\w\d./]+)>/gm;function rp(n){return n.replace(nE,iE)}function iE(n,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rp(e)}var sE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ng(n){return n.replace(sE,rE)}function rE(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ug(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var oE={[Ur]:"SHADOWMAP_TYPE_PCF",[Xo]:"SHADOWMAP_TYPE_VSM"};function aE(n){return oE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lE={[pr]:"ENVMAP_MODE_REFRACTION"};function cE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":lE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hE={[dl]:"ENVMAP_BLENDING_MULTIPLY",[J0]:"ENVMAP_BLENDING_MIX",[K0]:"ENVMAP_BLENDING_ADD"};function uE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":hE[n.combine]||"ENVMAP_BLENDING_NONE"}function fE(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=aE(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cE(e),u=uE(e),m=Qb(e),d=tE(r),g=s.createProgram(),_,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Il).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Il).join(`
`),f.length>0&&(f+=`
`)):(_=[Ug(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Il).join(`
`),f=[Ug(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?ve.tonemapping_pars_fragment:"",e.toneMapping!==fs?Kb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,Zb("linearToOutputTexel",e.outputColorSpace),jb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Il).join(`
`)),o=rp(o),o=Lg(o,e),o=Dg(o,e),a=rp(a),a=Lg(a,e),a=Dg(a,e),o=Ng(o),a=Ng(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",e.glslVersion===Wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=x+_+o,E=x+f+a,v=Cg(s,s.VERTEX_SHADER,M),w=Cg(s,s.FRAGMENT_SHADER,E);s.attachShader(g,v),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(A){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(v)||"",C=s.getShaderInfoLog(w)||"",D=N.trim(),G=R.trim(),K=C.trim(),k=!0,F=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,w);else{let W=Pg(s,v,"vertex"),H=Pg(s,w,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+W+`
`+H)}else D!==""?le("WebGLProgram: Program Info Log:",D):(G===""||K==="")&&(F=!1);F&&(A.diagnostics={runnable:k,programLog:D,vertexShader:{log:G,prefix:_},fragmentShader:{log:K,prefix:f}})}s.deleteShader(v),s.deleteShader(w),p=new Yo(s,g),S=eE(s,g)}let p;this.getUniforms=function(){return p===void 0&&y(this),p};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,Xb)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$b++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=w,this}var dE=0,op=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ap(t),e.set(t,i)),i}},ap=class{constructor(t){this.id=dE++,this.code=t,this.usedTimes=0}};function pE(n){return n===mr||n===Tl||n===Al}function mE(n,t,e,i,s,r){let o=new Va,a=new op,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,S,U,A,N,R){let C=A.fog,D=N.geometry,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,K=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,k=t.get(p.envMap||G,K),F=m[p.type],W=i.precision;p.precision!==null&&(W=i.getMaxPrecision(p.precision),W!==p.precision&&le("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let H=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,z=H!==void 0?H.length:0,Z=0;D.morphAttributes.position!==void 0&&(Z=1),D.morphAttributes.normal!==void 0&&(Z=2),D.morphAttributes.color!==void 0&&(Z=3);let rt,J,pt,lt;if(F){let Nt=ms[F];rt=Nt.vertexShader,J=Nt.fragmentShader}else{rt=p.vertexShader,J=p.fragmentShader;let Nt=a.getVertexShaderStage(p),fe=a.getFragmentShaderStage(p);a.update(p,Nt,fe),pt=Nt.id,lt=fe.id}let Ct=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),At=N.isInstancedMesh===!0,Qt=N.isBatchedMesh===!0,Gt=!!p.map,ee=!!p.matcap,ge=!!k,ut=ge&&k.isPMREMTexture===!0,wt=!!p.aoMap,It=!!p.lightMap,zt=!!p.bumpMap&&p.wireframe===!1,j=!!p.normalMap,ht=!!p.displacementMap,st=!!p.emissiveMap,mt=!!p.metalnessMap,Tt=!!p.roughnessMap,vt=p.anisotropy>0,V=p.clearcoat>0,jt=p.diffuseRoughness>0,Ot=p.dispersion>0,kt=p.retroreflectivity>0,yt=p.iridescence>0,ae=p.sheen>0,Xt=p.transmission>0,Yt=vt&&!!p.anisotropyMap,O=V&&!!p.clearcoatMap,T=V&&!!p.clearcoatNormalMap,nt=V&&!!p.clearcoatRoughnessMap,St=jt&&!!p.diffuseRoughnessMap,gt=yt&&!!p.iridescenceMap,Lt=yt&&!!p.iridescenceThicknessMap,Dt=ae&&!!p.sheenColorMap,P=ae&&!!p.sheenRoughnessMap,B=!!p.specularMap,q=!!p.specularColorMap,tt=!!p.specularIntensityMap,L=Xt&&!!p.transmissionMap,Y=Xt&&!!p.thicknessMap,it=!!p.gradientMap,xt=!!p.alphaMap,_t=p.alphaTest>0,Pt=!!p.alphaHash,ne=!!p.extensions,bt=fs;p.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(bt=n.toneMapping);let me=ut?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,$t={shaderID:F,shaderType:p.type,shaderName:p.name,vertexShader:rt,fragmentShader:J,defines:p.defines,customVertexShaderID:pt,customFragmentShaderID:lt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:Qt,batchingColor:Qt&&N._colorsTexture!==null,instancing:At,instancingColor:At&&N.instanceColor!==null,instancingMorph:At&&N.morphTexture!==null,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Gt,matcap:ee,envMap:ge,envMapMode:ge&&k.mapping,envMapPMREM:ut,envMapMaxLod:ut?me.length-1:null,envMapSize:ut?me[0].width:null,aoMap:wt,lightMap:It,bumpMap:zt,normalMap:j,displacementMap:ht,emissiveMap:st,normalMapObjectSpace:j&&p.normalMapType===tg,normalMapTangentSpace:j&&p.normalMapType===qo,packedNormalMap:j&&p.normalMapType===qo&&pE(p.normalMap.format),metalnessMap:mt,roughnessMap:Tt,anisotropy:vt,anisotropyMap:Yt,clearcoat:V,clearcoatMap:O,clearcoatNormalMap:T,clearcoatRoughnessMap:nt,diffuseRoughness:jt,diffuseRoughnessMap:St,dispersion:Ot,retroreflection:kt,iridescence:yt,iridescenceMap:gt,iridescenceThicknessMap:Lt,sheen:ae,sheenColorMap:Dt,sheenRoughnessMap:P,specularMap:B,specularColorMap:q,specularIntensityMap:tt,transmission:Xt,transmissionMap:L,thicknessMap:Y,gradientMap:it,opaque:p.transparent===!1&&p.blending===dr&&p.alphaToCoverage===!1,alphaMap:xt,alphaTest:_t,alphaHash:Pt,combine:p.combine,mapUv:Gt&&d(p.map.channel),aoMapUv:wt&&d(p.aoMap.channel),lightMapUv:It&&d(p.lightMap.channel),bumpMapUv:zt&&d(p.bumpMap.channel),normalMapUv:j&&d(p.normalMap.channel),displacementMapUv:ht&&d(p.displacementMap.channel),emissiveMapUv:st&&d(p.emissiveMap.channel),metalnessMapUv:mt&&d(p.metalnessMap.channel),roughnessMapUv:Tt&&d(p.roughnessMap.channel),anisotropyMapUv:Yt&&d(p.anisotropyMap.channel),clearcoatMapUv:O&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:P&&d(p.sheenRoughnessMap.channel),specularMapUv:B&&d(p.specularMap.channel),specularColorMapUv:q&&d(p.specularColorMap.channel),specularIntensityMapUv:tt&&d(p.specularIntensityMap.channel),transmissionMapUv:L&&d(p.transmissionMap.channel),thicknessMapUv:Y&&d(p.thicknessMap.channel),alphaMapUv:xt&&d(p.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(j||vt),vertexNormals:!!D.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Gt||xt),fog:!!C,useFog:p.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||D.attributes.normal===void 0&&j===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:Z,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:Gt&&p.map.isVideoTexture===!0&&be.getTransfer(p.map.colorSpace)===Oe,decodeVideoTextureEmissive:st&&p.emissiveMap.isVideoTexture===!0&&be.getTransfer(p.emissiveMap.colorSpace)===Oe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===De,flipSided:p.side===Tn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ne&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&p.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function _(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let U in p.defines)S.push(U),S.push(p.defines[U]);return p.isRawShaderMaterial===!1&&(f(S,p),x(S,p)),S.push(p.customProgramCacheKey),S.join()}function f(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function x(p,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function M(p){let S=m[p.type],U;if(S){let A=ms[S];U=Fs.clone(A.uniforms)}else U=p.uniforms;return U}function E(p,S){let U=h.get(S);return U!==void 0?++U.usedTimes:(U=new fE(n,S,p,s),c.push(U),h.set(S,U)),U}function v(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function w(p){a.remove(p)}function y(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:E,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:y}}function gE(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function xE(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Fg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Og(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(m){let d=0;return m.isInstancedMesh&&(d+=2),m.isSkinnedMesh&&(d+=1),d}function a(m,d,g,_,f,x){let M=n[t];return M===void 0?(M={id:m.id,object:m,geometry:d,material:g,materialVariant:o(m),groupOrder:_,renderOrder:m.renderOrder,z:f,group:x},n[t]=M):(M.id=m.id,M.object=m,M.geometry=d,M.material=g,M.materialVariant=o(m),M.groupOrder=_,M.renderOrder=m.renderOrder,M.z=f,M.group=x),t++,M}function l(m,d,g,_,f,x,M){M.reversedDepth===!0&&(f=-f);let E=a(m,d,g,_,f,x);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(m,d,g,_,f,x){let M=a(m,d,g,_,f,x);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(m,d){e.length>1&&e.sort(m||xE),i.length>1&&i.sort(d||Fg),s.length>1&&s.sort(d||Fg)}function u(){for(let m=t,d=n.length;m<d;m++){let g=n[m];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function _E(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Og,n.set(i,[o])):s>=r.length?(o=new Og,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function yE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new Et};break;case"SpotLight":e={position:new $,direction:new $,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function vE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ME=0;function SE(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function bE(n){let t=new yE,e=vE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new Fe,o=new Fe;function a(c){let h=0,u=0,m=0,d=0,g=0,_=0,f=0,x=0,M=0,E=0,v=0,w=0,y=0,p=0,S=0,U=0;c.sort(SE);for(let N=0,R=c.length;N<R;N++){let C=c[N],D=C.color,G=C.intensity,K=C.distance,k=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===mr?k=C.shadow.map.texture:k=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=D.r*G,u+=D.g*G,m+=D.b*G;else if(C.isSunLight){let F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,H=e.get(C);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=H,i.sunShadowMap[g]=k;let z=W.getViewportCount();for(let Z=0;Z<z;Z++)i.sunShadowMatrix[_+Z]=W.getMatrix(Z),i.sunShadowCascade[_+Z]=W._cascadeData[Z];_+=z,g++}i.sun[d]=F,d++}else if(C.isDirectionalLight){let F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,H=e.get(C);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=k,i.directionalShadowMatrix[f]=C.shadow.matrix,w++}i.directional[f]=F,f++}else if(C.isSpotLight){let F=t.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(D).multiplyScalar(G),F.distance=K,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,i.spot[M]=F;let W=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,W.updateMatrices(C),C.castShadow&&U++),i.spotLightMatrix[M]=W.matrix,C.castShadow){let H=e.get(C);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,i.spotShadow[M]=H,i.spotShadowMap[M]=k,p++}M++}else if(C.isRectAreaLight){let F=t.get(C);F.color.copy(D).multiplyScalar(G),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),i.rectArea[E]=F,E++}else if(C.isPointLight){let F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){let W=C.shadow,H=e.get(C);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,H.shadowCameraNear=W.camera.near,H.shadowCameraFar=W.camera.far,i.pointShadow[x]=H,i.pointShadowMap[x]=k,i.pointShadowMatrix[x]=C.shadow.matrix,y++}i.point[x]=F,x++}else if(C.isHemisphereLight){let F=t.get(C);F.skyColor.copy(C.color).multiplyScalar(G),F.groundColor.copy(C.groundColor).multiplyScalar(G),i.hemi[v]=F,v++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ht.LTC_FLOAT_1,i.rectAreaLTC2=Ht.LTC_FLOAT_2):(i.rectAreaLTC1=Ht.LTC_HALF_1,i.rectAreaLTC2=Ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=m;let A=i.hash;(A.sunLength!==d||A.directionalLength!==f||A.pointLength!==x||A.spotLength!==M||A.rectAreaLength!==E||A.hemiLength!==v||A.numSunShadows!==g||A.numDirectionalShadows!==w||A.numPointShadows!==y||A.numSpotShadows!==p||A.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=f,i.spot.length=M,i.rectArea.length=E,i.point.length=x,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+S-U,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=U,A.sunLength=d,A.directionalLength=f,A.pointLength=x,A.spotLength=M,A.rectAreaLength=E,A.hemiLength=v,A.numSunShadows=g,A.numDirectionalShadows=w,A.numPointShadows=y,A.numSpotShadows=p,A.numSpotMaps=S,i.version=ME++)}function l(c,h){let u=0,m=0,d=0,g=0,_=0,f=0,x=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let v=c[M];if(v.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(x),u++}else if(v.isDirectionalLight){let w=i.directional[m];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),m++}else if(v.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),g++}else if(v.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let w=i.hemi[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(x),f++}}}return{setup:a,setupView:l,state:i}}function Bg(n){let t=new bE(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,m)=>u.priority-m.priority||u.id-m.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function EE(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Bg(n),t.set(s,[a])):r>=o.length?(a=new Bg(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var wE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,TE=`uniform sampler2D shadow_pass;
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
}`,AE=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],RE=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],zg=new Fe,Cl=new $,tp=new $;function CE(n,t,e){let i=new sr,s=new dt,r=new dt,o=new $e,a=new Ah,l=new Rh,c={},h=e.maxTextureSize,u={[fr]:Tn,[Tn]:fr,[De]:De},m=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:wE,fragmentShader:TE}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let g=new _e;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new re(g,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let x=this.type;this.render=function(y,p,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||y.length===0)return;this.type===P0&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ur);let U=n.getRenderTarget(),A=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ls),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=x!==this.type;C&&p.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=y.length;D<G;D++){let K=y[D],k=K.shadow;if(k===void 0){le("WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let F=k.getFrameExtents();s.multiply(F),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,k.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||C===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Xo){if(K.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new gn(s.x,s.y,{format:mr,type:An,minFilter:ni,magFilter:ni,generateMipmaps:!1}),k.map.texture.name=K.name+".shadowMap",k.map.depthTexture=new Is(s.x,s.y,si),k.map.depthTexture.name=K.name+".shadowMapDepth",k.map.depthTexture.format=as,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=an,k.map.depthTexture.magFilter=an}else K.isPointLight?(k.map=new Pl(s.x),k.map.depthTexture=new qa(s.x,Yi)):(k.map=new gn(s.x,s.y),k.map.depthTexture=new Is(s.x,s.y,Yi)),k.map.depthTexture.name=K.name+".shadowMap",k.map.depthTexture.format=as,this.type===Ur?(k.map.depthTexture.compareFunction=W?Hd:kd,k.map.depthTexture.minFilter=ni,k.map.depthTexture.magFilter=ni):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=an,k.map.depthTexture.magFilter=an);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let H=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();K.isPointLight!==!0&&k.updateMatrices(K,S);let z=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let Z=0;Z<H;Z++){let rt=k.getCamera(Z);if(K.isPointLight){let J=k.camera,pt=k.matrix,lt=K.distance||J.far;lt!==J.far&&(J.far=lt,J.updateProjectionMatrix()),Cl.setFromMatrixPosition(K.matrixWorld),J.position.copy(Cl),tp.copy(J.position),tp.add(AE[Z]),J.up.copy(RE[Z]),J.lookAt(tp),J.updateMatrixWorld(),pt.makeTranslation(-Cl.x,-Cl.y,-Cl.z),zg.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(zg,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(k.map),n.clear());let J=k.getViewport(Z);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),R.viewport(o)}i=k.getFrustum(Z),v(p,S,rt,K,z,this.type)}k.isPointLightShadow!==!0&&this.type===Xo&&M(k,S),k.needsUpdate=!1}x=this.type,f.needsUpdate=!1,n.setRenderTarget(U,A,N)};function M(y,p){let S=t.update(_);m.defines.VSM_SAMPLES!==y.blurSamples&&(m.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new gn(s.x,s.y,{format:mr,type:An}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),m.uniforms.shadow_pass.value=y.map.depthTexture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(p,null,S,m,_,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(p,null,S,d,_,null)}function E(y,p,S,U){let A=null,N=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)A=N;else if(A=S.isPointLight===!0?l:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let R=A.uuid,C=p.uuid,D=c[R];D===void 0&&(D={},c[R]=D);let G=D[C];G===void 0&&(G=A.clone(),D[C]=G,p.addEventListener("dispose",w)),A=G}if(A.visible=p.visible,A.wireframe=p.wireframe,U===Xo?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:u[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let R=n.properties.get(A);R.light=S}return A}function v(y,p,S,U,A,N){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===Xo)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let D=t.update(y),G=y.material;if(Array.isArray(G)){let K=D.groups;for(let k=0,F=K.length;k<F;k++){let W=K[k],H=G[W.materialIndex];if(H&&H.visible){let z=E(y,H,U,N);y.onBeforeShadow(n,y,p,S,D,z,W),n.renderBufferDirect(S,null,D,z,y,W),y.onAfterShadow(n,y,p,S,D,z,W)}}}else if(G.visible){let K=E(y,G,U,N);y.onBeforeShadow(n,y,p,S,D,K,null),n.renderBufferDirect(S,null,D,K,y,null),y.onAfterShadow(n,y,p,S,D,K,null)}}let C=y.children;for(let D=0,G=C.length;D<G;D++)v(C[D],p,S,U,A,N)}function w(y){y.target.removeEventListener("dispose",w);for(let S in c){let U=c[S],A=y.target.uuid;A in U&&(U[A].dispose(),delete U[A])}}}function IE(n,t){function e(){let L=!1,Y=new $e,it=null,xt=new $e(0,0,0,0);return{setMask:function(_t){it!==_t&&!L&&(n.colorMask(_t,_t,_t,_t),it=_t)},setLocked:function(_t){L=_t},setClear:function(_t,Pt,ne,bt,me){me===!0&&(_t*=bt,Pt*=bt,ne*=bt),Y.set(_t,Pt,ne,bt),xt.equals(Y)===!1&&(n.clearColor(_t,Pt,ne,bt),xt.copy(Y))},reset:function(){L=!1,it=null,xt.set(-1,0,0,0)}}}function i(){let L=!1,Y=!1,it=null,xt=null,_t=null;return{setReversed:function(Pt){if(Y!==Pt){let ne=t.get("EXT_clip_control");Pt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),Y=Pt;let bt=_t;_t=null,this.setClear(bt)}},getReversed:function(){return Y},setTest:function(Pt){Pt?ft(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(Pt){it!==Pt&&!L&&(n.depthMask(Pt),it=Pt)},setFunc:function(Pt){if(Y&&(Pt=hg[Pt]),xt!==Pt){switch(Pt){case oh:n.depthFunc(n.NEVER);break;case ah:n.depthFunc(n.ALWAYS);break;case lh:n.depthFunc(n.LESS);break;case Ao:n.depthFunc(n.LEQUAL);break;case ch:n.depthFunc(n.EQUAL);break;case hh:n.depthFunc(n.GEQUAL);break;case uh:n.depthFunc(n.GREATER);break;case fh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=Pt}},setLocked:function(Pt){L=Pt},setClear:function(Pt){_t!==Pt&&(_t=Pt,Y&&(Pt=1-Pt),n.clearDepth(Pt))},reset:function(){L=!1,it=null,xt=null,_t=null,Y=!1}}}function s(){let L=!1,Y=null,it=null,xt=null,_t=null,Pt=null,ne=null,bt=null,me=null;return{setTest:function($t){L||($t?ft(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function($t){Y!==$t&&!L&&(n.stencilMask($t),Y=$t)},setFunc:function($t,Nt,fe){(it!==$t||xt!==Nt||_t!==fe)&&(n.stencilFunc($t,Nt,fe),it=$t,xt=Nt,_t=fe)},setOp:function($t,Nt,fe){(Pt!==$t||ne!==Nt||bt!==fe)&&(n.stencilOp($t,Nt,fe),Pt=$t,ne=Nt,bt=fe)},setLocked:function($t){L=$t},setClear:function($t){me!==$t&&(n.clearStencil($t),me=$t)},reset:function(){L=!1,Y=null,it=null,xt=null,_t=null,Pt=null,ne=null,bt=null,me=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},m={},d=new WeakMap,g=[],_=null,f=!1,x=null,M=null,E=null,v=null,w=null,y=null,p=null,S=new Et(0,0,0),U=0,A=!1,N=null,R=null,C=null,D=null,G=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,F=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=F>=1):W.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=F>=2);let H=null,z={},Z=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),J=new $e().fromArray(Z),pt=new $e().fromArray(rt);function lt(L,Y,it,xt){let _t=new Uint8Array(4),Pt=n.createTexture();n.bindTexture(L,Pt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<it;ne++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(Y+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return Pt}let Ct={};Ct[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(n.DEPTH_TEST),o.setFunc(Ao),j(!1),ht(Ad),ft(n.CULL_FACE),It(Ls);function ft(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function At(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Qt(L,Y){return L===n.FRAMEBUFFER?m[n.DRAW_FRAMEBUFFER]===Y&&m[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),m[n.DRAW_FRAMEBUFFER]=Y,m[n.READ_FRAMEBUFFER]=Y,!0):m[L]===Y?!1:(n.bindFramebuffer(L,Y),m[L]=Y,!0)}function Gt(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),m[L]||null}function ee(L,Y){let it=g,xt=!1;if(L){it=d.get(Y),it===void 0&&(it=[],d.set(Y,it));let _t=L.textures;if(it.length!==_t.length||it[0]!==n.COLOR_ATTACHMENT0){for(let Pt=0,ne=_t.length;Pt<ne;Pt++)it[Pt]=n.COLOR_ATTACHMENT0+Pt;it.length=_t.length,xt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,xt=!0);xt&&n.drawBuffers(it)}function ge(L){return _!==L?(n.useProgram(L),_=L,!0):!1}let ut={[Fr]:n.FUNC_ADD,[D0]:n.FUNC_SUBTRACT,[N0]:n.FUNC_REVERSE_SUBTRACT};ut[U0]=n.MIN,ut[F0]=n.MAX;let wt={[O0]:n.ZERO,[B0]:n.ONE,[z0]:n.SRC_COLOR,[Id]:n.SRC_ALPHA,[X0]:n.SRC_ALPHA_SATURATE,[V0]:n.DST_COLOR,[H0]:n.DST_ALPHA,[k0]:n.ONE_MINUS_SRC_COLOR,[Pd]:n.ONE_MINUS_SRC_ALPHA,[W0]:n.ONE_MINUS_DST_COLOR,[G0]:n.ONE_MINUS_DST_ALPHA,[$0]:n.CONSTANT_COLOR,[q0]:n.ONE_MINUS_CONSTANT_COLOR,[Y0]:n.CONSTANT_ALPHA,[Z0]:n.ONE_MINUS_CONSTANT_ALPHA};function It(L,Y,it,xt,_t,Pt,ne,bt,me,$t){if(L===Ls){f===!0&&(At(n.BLEND),f=!1);return}if(f===!1&&(ft(n.BLEND),f=!0),L!==L0){if(L!==x||$t!==A){if((M!==Fr||w!==Fr)&&(n.blendEquation(n.FUNC_ADD),M=Fr,w=Fr),$t)switch(L){case dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zn:n.blendFunc(n.ONE,n.ONE);break;case Rd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:he("WebGLState: Invalid blending: ",L);break}else switch(L){case dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rd:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cd:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",L);break}E=null,v=null,y=null,p=null,S.set(0,0,0),U=0,x=L,A=$t}return}_t=_t||Y,Pt=Pt||it,ne=ne||xt,(Y!==M||_t!==w)&&(n.blendEquationSeparate(ut[Y],ut[_t]),M=Y,w=_t),(it!==E||xt!==v||Pt!==y||ne!==p)&&(n.blendFuncSeparate(wt[it],wt[xt],wt[Pt],wt[ne]),E=it,v=xt,y=Pt,p=ne),(bt.equals(S)===!1||me!==U)&&(n.blendColor(bt.r,bt.g,bt.b,me),S.copy(bt),U=me),x=L,A=!1}function zt(L,Y){L.side===De?At(n.CULL_FACE):ft(n.CULL_FACE);let it=L.side===Tn;Y&&(it=!it),j(it),L.blending===dr&&L.transparent===!1?It(Ls):It(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let xt=L.stencilWrite;a.setTest(xt),xt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),mt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ft(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(L){N!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),N=L)}function ht(L){L!==C0?(ft(n.CULL_FACE),L!==R&&(L===Ad?n.cullFace(n.BACK):L===I0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),R=L}function st(L){L!==C&&(k&&n.lineWidth(L),C=L)}function mt(L,Y,it){L?(ft(n.POLYGON_OFFSET_FILL),(D!==Y||G!==it)&&(D=Y,G=it,o.getReversed()&&(Y=-Y,it=-it),n.polygonOffset(Y,it))):At(n.POLYGON_OFFSET_FILL)}function Tt(L){L?ft(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function vt(L){L===void 0&&(L=n.TEXTURE0+K-1),H!==L&&(n.activeTexture(L),H=L)}function V(L,Y,it){it===void 0&&(H===null?it=n.TEXTURE0+K-1:it=H);let xt=z[it];xt===void 0&&(xt={type:void 0,texture:void 0},z[it]=xt),(xt.type!==L||xt.texture!==Y)&&(H!==it&&(n.activeTexture(it),H=it),n.bindTexture(L,Y||Ct[L]),xt.type=L,xt.texture=Y)}function jt(){let L=z[H];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ot(){try{n.compressedTexImage2D(...arguments)}catch(L){he("WebGLState:",L)}}function kt(){try{n.compressedTexImage3D(...arguments)}catch(L){he("WebGLState:",L)}}function yt(){try{n.texSubImage2D(...arguments)}catch(L){he("WebGLState:",L)}}function ae(){try{n.texSubImage3D(...arguments)}catch(L){he("WebGLState:",L)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){he("WebGLState:",L)}}function Yt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){he("WebGLState:",L)}}function O(){try{n.texStorage2D(...arguments)}catch(L){he("WebGLState:",L)}}function T(){try{n.texStorage3D(...arguments)}catch(L){he("WebGLState:",L)}}function nt(){try{n.texImage2D(...arguments)}catch(L){he("WebGLState:",L)}}function St(){try{n.texImage3D(...arguments)}catch(L){he("WebGLState:",L)}}function gt(L){return u[L]!==void 0?u[L]:n.getParameter(L)}function Lt(L,Y){u[L]!==Y&&(n.pixelStorei(L,Y),u[L]=Y)}function Dt(L){J.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),J.copy(L))}function P(L){pt.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),pt.copy(L))}function B(L,Y){let it=c.get(Y);it===void 0&&(it=new WeakMap,c.set(Y,it));let xt=it.get(L);xt===void 0&&(xt=n.getUniformBlockIndex(Y,L.name),n.uniformBlockBinding(Y,xt,xt),it.set(L,xt))}function q(L,Y,it){let _t=c.get(Y).get(L);l[_t]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,_t,it),l[_t]=it)}function tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},H=null,z={},m={},l={},d=new WeakMap,g=[],_=null,f=!1,x=null,M=null,E=null,v=null,w=null,y=null,p=null,S=new Et(0,0,0),U=0,A=!1,N=null,R=null,C=null,D=null,G=null,J.set(0,0,n.canvas.width,n.canvas.height),pt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:At,bindFramebuffer:Qt,getBoundFramebuffer:Gt,drawBuffers:ee,useProgram:ge,setBlending:It,setMaterial:zt,setFlipSided:j,setCullFace:ht,setLineWidth:st,setPolygonOffset:mt,setScissorTest:Tt,activeTexture:vt,bindTexture:V,unbindTexture:jt,compressedTexImage2D:Ot,compressedTexImage3D:kt,texImage2D:nt,texImage3D:St,pixelStorei:Lt,getParameter:gt,updateUBOMapping:B,uniformBlockBinding:q,texStorage2D:O,texStorage3D:T,texSubImage2D:yt,texSubImage3D:ae,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Yt,scissor:Dt,viewport:P,reset:tt}}function PE(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,u=new Set,m,d=new WeakMap,g=new Set,_=new FinalizationRegistry(O=>g.delete(O)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,T){return f?new OffscreenCanvas(O,T):ka("canvas")}function M(O,T,nt){let St=1,gt=Yt(O);if((gt.width>nt||gt.height>nt)&&(St=nt/Math.max(gt.width,gt.height)),St<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Lt=Math.floor(St*gt.width),Dt=Math.floor(St*gt.height);m===void 0&&(m=x(Lt,Dt));let P=T?x(Lt,Dt):m;return P.width=Lt,P.height=Dt,P.getContext("2d").drawImage(O,0,0,Lt,Dt),le("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Lt+"x"+Dt+")."),P}else return"data"in O&&le("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),O;return O}function E(O){return O.type===si&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function v(O){n.generateMipmap(O)}function w(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(O,T,nt,St,gt,Lt=!1){if(O!==null){if(n[O]!==void 0)return n[O];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Dt;St&&(Dt=t.get("EXT_texture_norm16"),Dt||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let P=T;if(T===n.RED&&(nt===n.FLOAT&&(P=n.R32F),nt===n.HALF_FLOAT&&(P=n.R16F),nt===n.UNSIGNED_BYTE&&(P=n.R8),nt===n.UNSIGNED_SHORT&&Dt&&(P=Dt.R16_EXT),nt===n.SHORT&&Dt&&(P=Dt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(nt===n.UNSIGNED_BYTE&&(P=n.R8UI),nt===n.UNSIGNED_SHORT&&(P=n.R16UI),nt===n.UNSIGNED_INT&&(P=n.R32UI),nt===n.BYTE&&(P=n.R8I),nt===n.SHORT&&(P=n.R16I),nt===n.INT&&(P=n.R32I)),T===n.RG&&(nt===n.FLOAT&&(P=n.RG32F),nt===n.HALF_FLOAT&&(P=n.RG16F),nt===n.UNSIGNED_BYTE&&(P=n.RG8),nt===n.UNSIGNED_SHORT&&Dt&&(P=Dt.RG16_EXT),nt===n.SHORT&&Dt&&(P=Dt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(nt===n.UNSIGNED_BYTE&&(P=n.RG8UI),nt===n.UNSIGNED_SHORT&&(P=n.RG16UI),nt===n.UNSIGNED_INT&&(P=n.RG32UI),nt===n.BYTE&&(P=n.RG8I),nt===n.SHORT&&(P=n.RG16I),nt===n.INT&&(P=n.RG32I)),T===n.RGB_INTEGER&&(nt===n.UNSIGNED_BYTE&&(P=n.RGB8UI),nt===n.UNSIGNED_SHORT&&(P=n.RGB16UI),nt===n.UNSIGNED_INT&&(P=n.RGB32UI),nt===n.BYTE&&(P=n.RGB8I),nt===n.SHORT&&(P=n.RGB16I),nt===n.INT&&(P=n.RGB32I)),T===n.RGBA_INTEGER&&(nt===n.UNSIGNED_BYTE&&(P=n.RGBA8UI),nt===n.UNSIGNED_SHORT&&(P=n.RGBA16UI),nt===n.UNSIGNED_INT&&(P=n.RGBA32UI),nt===n.BYTE&&(P=n.RGBA8I),nt===n.SHORT&&(P=n.RGBA16I),nt===n.INT&&(P=n.RGBA32I)),T===n.RGB&&(nt===n.UNSIGNED_SHORT&&Dt&&(P=Dt.RGB16_EXT),nt===n.SHORT&&Dt&&(P=Dt.RGB16_SNORM_EXT),nt===n.UNSIGNED_INT_5_9_9_9_REV&&(P=n.RGB9_E5),nt===n.UNSIGNED_INT_10F_11F_11F_REV&&(P=n.R11F_G11F_B10F)),T===n.RGBA){let B=Lt?za:be.getTransfer(gt);nt===n.FLOAT&&(P=n.RGBA32F),nt===n.HALF_FLOAT&&(P=n.RGBA16F),nt===n.UNSIGNED_BYTE&&(P=B===Oe?n.SRGB8_ALPHA8:n.RGBA8),nt===n.UNSIGNED_SHORT&&Dt&&(P=Dt.RGBA16_EXT),nt===n.SHORT&&Dt&&(P=Dt.RGBA16_SNORM_EXT),nt===n.UNSIGNED_SHORT_4_4_4_4&&(P=n.RGBA4),nt===n.UNSIGNED_SHORT_5_5_5_1&&(P=n.RGB5_A1)}return(P===n.R16F||P===n.R32F||P===n.RG16F||P===n.RG32F||P===n.RGBA16F||P===n.RGBA32F)&&t.get("EXT_color_buffer_float"),P}function p(O,T){let nt;return O?T===null||T===Yi||T===zr?nt=n.DEPTH24_STENCIL8:T===si?nt=n.DEPTH32F_STENCIL8:T===$o&&(nt=n.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yi||T===zr?nt=n.DEPTH_COMPONENT24:T===si?nt=n.DEPTH_COMPONENT32F:T===$o&&(nt=n.DEPTH_COMPONENT16),nt}function S(O,T){return E(O)===!0||O.isFramebufferTexture&&O.minFilter!==an&&O.minFilter!==ni?Math.log2(Math.max(T.width,T.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?T.mipmaps.length:1}function U(O){let T=new WeakRef(O);i.get(O).__ref=T,g.add(T),_.register(O,T,T)}function A(O){let T=i.get(O).__ref;T!==void 0&&(g.delete(T),_.unregister(T))}function N(O){C(O.target)}function R(O){D(O.target)}function C(O){O.removeEventListener("dispose",N),A(O),K(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&u.delete(O)}function D(O){O.removeEventListener("dispose",R),A(O),F(O)}function G(){for(let O of g){let T=O.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):C(T))}g.clear(),u.clear()}function K(O){let T=i.get(O);if(T.__webglInit===void 0)return;let nt=O.source,St=d.get(nt);if(St){let gt=St[T.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&k(O),Object.keys(St).length===0&&d.delete(nt)}i.remove(O)}function k(O){let T=i.get(O);n.deleteTexture(T.__webglTexture);let nt=O.source,St=d.get(nt);delete St[T.__cacheKey],o.memory.textures--}function F(O){let T=i.get(O);T.__depthDisposeCallback&&T.__depthDisposeCallback();let nt=O.depthTexture;if(nt&&nt.renderTarget===O&&C(nt),O.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let Lt=0;Lt<T.__webglFramebuffer[gt].length;Lt++)n.deleteFramebuffer(T.__webglFramebuffer[gt][Lt]);else n.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)n.deleteFramebuffer(T.__webglFramebuffer[gt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let St=O.textures;for(let gt=0,Lt=St.length;gt<Lt;gt++){let Dt=i.get(St[gt]);Dt.__webglTexture&&(n.deleteTexture(Dt.__webglTexture),o.memory.textures--),i.remove(St[gt])}i.remove(O)}let W=0;function H(){W=0}function z(){return W}function Z(O){W=O}function rt(){let O=W;return O>=s.maxTextures&&le("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,O}function J(O){let T=[];return T.push(O.wrapS),T.push(O.wrapT),T.push(O.wrapR||0),T.push(O.magFilter),T.push(O.minFilter),T.push(O.anisotropy),T.push(O.internalFormat),T.push(O.format),T.push(O.type),T.push(O.generateMipmaps),T.push(O.mipmapsAutoUpdate),T.push(O.premultiplyAlpha),T.push(O.flipY),T.push(O.unpackAlignment),T.push(O.colorSpace),T.join()}function pt(O,T){let nt=i.get(O);if(O.isVideoTexture&&ae(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&nt.__version!==O.version){let St=O.image;if(St===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{It(nt,O,T);return}}else O.isExternalTexture&&(nt.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture,n.TEXTURE0+T)}function lt(O,T){let nt=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){It(nt,O,T);return}else O.isExternalTexture&&(nt.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,nt.__webglTexture,n.TEXTURE0+T)}function Ct(O,T){let nt=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){It(nt,O,T);return}e.bindTexture(n.TEXTURE_3D,nt.__webglTexture,n.TEXTURE0+T)}function ft(O,T){let nt=i.get(O);if(O.version>0&&nt.__version!==O.version){zt(nt,O,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture,n.TEXTURE0+T)}let At={[ir]:n.REPEAT,[rs]:n.CLAMP_TO_EDGE,[dh]:n.MIRRORED_REPEAT},Qt={[an]:n.NEAREST,[Hh]:n.NEAREST_MIPMAP_NEAREST,[Dd]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[j0]:n.LINEAR_MIPMAP_NEAREST,[Br]:n.LINEAR_MIPMAP_LINEAR},Gt={[ng]:n.NEVER,[Gd]:n.ALWAYS,[ig]:n.LESS,[kd]:n.LEQUAL,[sg]:n.EQUAL,[Hd]:n.GEQUAL,[rg]:n.GREATER,[og]:n.NOTEQUAL};function ee(O,T){let nt=T.magFilter,St=T.minFilter;if(T.type===si&&T.format!==as&&T.format!==ds&&t.has("OES_texture_float_linear")===!1&&((nt!==an||St!==an&&St!==Hh)&&Ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),nt=an,St=St!==an&&St!==ni&&T.mipmaps.length>0?Hh:an),n.texParameteri(O,n.TEXTURE_WRAP_S,At[T.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,At[T.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,At[T.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,Qt[nt]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,Qt[St]),T.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,Gt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===an||T.minFilter!==Dd&&T.minFilter!==Br||T.type===si&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let gt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(O,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ge(O,T){let nt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,T.addEventListener("dispose",N),U(T));let St=T.source,gt=d.get(St);gt===void 0&&(gt={},d.set(St,gt));let Lt=J(T);if(Lt!==O.__cacheKey){gt[Lt]===void 0&&(gt[Lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),gt[Lt].usedTimes++;let Dt=gt[O.__cacheKey];Dt!==void 0&&(gt[O.__cacheKey].usedTimes--,Dt.usedTimes===0&&k(T)),O.__cacheKey=Lt,O.__webglTexture=gt[Lt].texture}return nt}function ut(O,T,nt){return Math.floor(Math.floor(O/nt)/T)}function wt(O,T,nt,St){let Lt=O.updateRanges;if(Lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,nt,St,T.data);else{Lt.sort((tt,L)=>tt.start-L.start);let Dt=0;for(let tt=1;tt<Lt.length;tt++){let L=Lt[Dt],Y=Lt[tt],it=L.start+L.count,xt=ut(Y.start,T.width,4),_t=ut(L.start,T.width,4);Y.start<=it+1&&xt===_t&&ut(Y.start+Y.count-1,T.width,4)===xt?L.count=Math.max(L.count,Y.start+Y.count-L.start):(++Dt,Lt[Dt]=Y)}Lt.length=Dt+1;let P=e.getParameter(n.UNPACK_ROW_LENGTH),B=e.getParameter(n.UNPACK_SKIP_PIXELS),q=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let tt=0,L=Lt.length;tt<L;tt++){let Y=Lt[tt],it=Math.floor(Y.start/4),xt=Math.ceil(Y.count/4),_t=it%T.width,Pt=Math.floor(it/T.width),ne=xt,bt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(n.TEXTURE_2D,0,_t,Pt,ne,bt,nt,St,T.data)}O.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,P),e.pixelStorei(n.UNPACK_SKIP_PIXELS,B),e.pixelStorei(n.UNPACK_SKIP_ROWS,q)}}function It(O,T,nt){let St=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(St=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(St=n.TEXTURE_3D);let gt=ge(O,T),Lt=T.source;e.bindTexture(St,O.__webglTexture,n.TEXTURE0+nt);let Dt=i.get(Lt);if(Lt.version!==Dt.__version||gt===!0){if(e.activeTexture(n.TEXTURE0+nt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let bt=be.getPrimaries(be.workingColorSpace),me=T.colorSpace===Ns?null:be.getPrimaries(T.colorSpace),$t=T.colorSpace===Ns||bt===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let B=M(T.image,!1,s.maxTextureSize);B=Xt(T,B);let q=r.convert(T.format,T.colorSpace),tt=r.convert(T.type),L=y(T.internalFormat,q,tt,T.normalized,T.colorSpace,T.isVideoTexture);ee(St,T);let Y,it=T.mipmaps,xt=T.isVideoTexture!==!0,_t=Dt.__version===void 0||gt===!0,Pt=Lt.dataReady,ne=S(T,B);if(T.isDepthTexture)L=p(T.format===ds,T.type),_t&&(xt?e.texStorage2D(n.TEXTURE_2D,1,L,B.width,B.height):e.texImage2D(n.TEXTURE_2D,0,L,B.width,B.height,0,q,tt,null));else if(T.isDataTexture)if(it.length>0){xt&&_t&&e.texStorage2D(n.TEXTURE_2D,ne,L,it[0].width,it[0].height);for(let bt=0,me=it.length;bt<me;bt++)Y=it[bt],xt?Pt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,Y.width,Y.height,q,tt,Y.data):e.texImage2D(n.TEXTURE_2D,bt,L,Y.width,Y.height,0,q,tt,Y.data);T.generateMipmaps=!1}else xt?(_t&&e.texStorage2D(n.TEXTURE_2D,ne,L,B.width,B.height),Pt&&wt(T,B,q,tt)):e.texImage2D(n.TEXTURE_2D,0,L,B.width,B.height,0,q,tt,B.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){xt&&_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ne,L,it[0].width,it[0].height,B.depth);for(let bt=0,me=it.length;bt<me;bt++)if(Y=it[bt],T.format!==Zi)if(q!==null)if(xt){if(Pt)if(T.layerUpdates.size>0){let $t=jd(Y.width,Y.height,T.format,T.type);for(let Nt of T.layerUpdates){let fe=Y.data.subarray(Nt*$t/Y.data.BYTES_PER_ELEMENT,(Nt+1)*$t/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,Nt,Y.width,Y.height,1,q,fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,Y.width,Y.height,B.depth,q,Y.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,bt,L,Y.width,Y.height,B.depth,0,Y.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,Y.width,Y.height,B.depth,q,tt,Y.data):e.texImage3D(n.TEXTURE_2D_ARRAY,bt,L,Y.width,Y.height,B.depth,0,q,tt,Y.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{xt&&_t&&e.texStorage2D(n.TEXTURE_2D,ne,L,it[0].width,it[0].height);for(let bt=0,me=it.length;bt<me;bt++)Y=it[bt],T.format!==Zi?q!==null?xt?Pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,bt,0,0,Y.width,Y.height,q,Y.data):e.compressedTexImage2D(n.TEXTURE_2D,bt,L,Y.width,Y.height,0,Y.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Pt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,Y.width,Y.height,q,tt,Y.data):e.texImage2D(n.TEXTURE_2D,bt,L,Y.width,Y.height,0,q,tt,Y.data)}else if(T.isDataArrayTexture)if(xt){if(_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ne,L,B.width,B.height,B.depth),Pt)if(T.layerUpdates.size>0){let bt=jd(B.width,B.height,T.format,T.type);for(let me of T.layerUpdates){let $t=B.data.subarray(me*bt/B.data.BYTES_PER_ELEMENT,(me+1)*bt/B.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,me,B.width,B.height,1,q,tt,$t)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,q,tt,B.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,L,B.width,B.height,B.depth,0,q,tt,B.data);else if(T.isData3DTexture)xt?(_t&&e.texStorage3D(n.TEXTURE_3D,ne,L,B.width,B.height,B.depth),Pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,q,tt,B.data)):e.texImage3D(n.TEXTURE_3D,0,L,B.width,B.height,B.depth,0,q,tt,B.data);else if(T.isFramebufferTexture){if(_t)if(xt)e.texStorage2D(n.TEXTURE_2D,ne,L,B.width,B.height);else{let bt=B.width,me=B.height;for(let $t=0;$t<ne;$t++)e.texImage2D(n.TEXTURE_2D,$t,L,bt,me,0,q,tt,null),bt>>=1,me>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let bt=n.canvas;if(bt.getAttribute("content")!=="drawable"&&bt.setAttribute("content","drawable"),B.hasAttribute("drawable")||B.setAttribute("drawable",""),B.parentNode!==bt){bt.appendChild(B),u.add(T),bt.onpaint=fe=>{let Zt=fe.changedElements;for(let se of u)Zt.includes(se.image)&&(se.needsUpdate=!0)},bt.requestPaint();return}let me;try{me=bt.getElementImageDefaultSize(B)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;bt.requestPaint();return}let $t=Math.ceil(me.width),Nt=Math.ceil(me.height);if($t===0||Nt===0)return;(_t||O.__width!==$t||O.__height!==Nt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,$t,Nt,0,n.RGBA,n.UNSIGNED_BYTE,null),O.__width=$t,O.__height=Nt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,B,{width:$t,height:Nt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(xt&&_t){let bt=Yt(it[0]);e.texStorage2D(n.TEXTURE_2D,ne,L,bt.width,bt.height)}for(let bt=0,me=it.length;bt<me;bt++)Y=it[bt],xt?Pt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,q,tt,Y):e.texImage2D(n.TEXTURE_2D,bt,L,q,tt,Y);T.generateMipmaps=!1}else if(xt){if(_t){let bt=Yt(B);e.texStorage2D(n.TEXTURE_2D,ne,L,bt.width,bt.height)}Pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,q,tt,B)}else e.texImage2D(n.TEXTURE_2D,0,L,q,tt,B);E(T)&&T.mipmapsAutoUpdate===!0&&v(St),Dt.__version=Lt.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function zt(O,T,nt){if(T.image.length!==6)return;let St=ge(O,T),gt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+nt);let Lt=i.get(gt);if(gt.version!==Lt.__version||St===!0){e.activeTexture(n.TEXTURE0+nt);let Dt=be.getPrimaries(be.workingColorSpace),P=T.colorSpace===Ns?null:be.getPrimaries(T.colorSpace),B=T.colorSpace===Ns||Dt===P?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let q=T.isCompressedTexture||T.image[0].isCompressedTexture,tt=T.image[0]&&T.image[0].isDataTexture,L=[];for(let Nt=0;Nt<6;Nt++)!q&&!tt?L[Nt]=M(T.image[Nt],!0,s.maxCubemapSize):L[Nt]=tt?T.image[Nt].image:T.image[Nt],L[Nt]=Xt(T,L[Nt]);let Y=L[0],it=r.convert(T.format,T.colorSpace),xt=r.convert(T.type),_t=y(T.internalFormat,it,xt,T.normalized,T.colorSpace),Pt=T.isVideoTexture!==!0,ne=Lt.__version===void 0||St===!0,bt=gt.dataReady,me=S(T,Y);ee(n.TEXTURE_CUBE_MAP,T);let $t;if(T.isDepthTexture){if(_t=p(T.format===ds,T.type),ne)if(Pt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,_t,Y.width,Y.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,_t,Y.width,Y.height,0,it,xt,null)}else if(q){Pt&&ne&&e.texStorage2D(n.TEXTURE_CUBE_MAP,me,_t,Y.width,Y.height);for(let Nt=0;Nt<6;Nt++){$t=L[Nt].mipmaps;for(let fe=0;fe<$t.length;fe++){let Zt=$t[fe];T.format!==Zi?it!==null?Pt?bt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,fe,0,0,Zt.width,Zt.height,it,Zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,fe,_t,Zt.width,Zt.height,0,Zt.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,fe,0,0,Zt.width,Zt.height,it,xt,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,fe,_t,Zt.width,Zt.height,0,it,xt,Zt.data)}}}else{if($t=T.mipmaps,Pt&&ne){$t.length>0&&me++;let Nt=Yt(L[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,me,_t,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(tt){Pt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,L[Nt].width,L[Nt].height,it,xt,L[Nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,_t,L[Nt].width,L[Nt].height,0,it,xt,L[Nt].data);for(let fe=0;fe<$t.length;fe++){let se=$t[fe].image[Nt].image;Pt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,fe+1,0,0,se.width,se.height,it,xt,se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,fe+1,_t,se.width,se.height,0,it,xt,se.data)}}else{Pt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,it,xt,L[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,_t,it,xt,L[Nt]);for(let fe=0;fe<$t.length;fe++){let Zt=$t[fe];Pt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,fe+1,0,0,it,xt,Zt.image[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,fe+1,_t,it,xt,Zt.image[Nt])}}}E(T)&&T.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Lt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function j(O,T,nt,St,gt,Lt){let Dt=r.convert(nt.format,nt.colorSpace),P=r.convert(nt.type),B=y(nt.internalFormat,Dt,P,nt.normalized,nt.colorSpace),q=i.get(T),tt=i.get(nt);if(tt.__renderTarget=T,!q.__hasExternalTextures){let L=Math.max(1,T.width>>Lt),Y=Math.max(1,T.height>>Lt);gt===n.TEXTURE_3D||gt===n.TEXTURE_2D_ARRAY?e.texImage3D(gt,Lt,B,L,Y,T.depth,0,Dt,P,null):e.texImage2D(gt,Lt,B,L,Y,0,Dt,P,null)}e.bindFramebuffer(n.FRAMEBUFFER,O),yt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,gt,tt.__webglTexture,0,kt(T)):(gt===n.TEXTURE_2D||gt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,St,gt,tt.__webglTexture,Lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(O,T,nt){if(n.bindRenderbuffer(n.RENDERBUFFER,O),T.depthBuffer){let St=T.depthTexture,gt=St&&St.isDepthTexture?St.type:null,Lt=p(T.stencilBuffer,gt),Dt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(T),Lt,T.width,T.height):nt?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(T),Lt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,O)}else{let St=T.textures;for(let gt=0;gt<St.length;gt++){let Lt=St[gt],Dt=r.convert(Lt.format,Lt.colorSpace),P=r.convert(Lt.type),B=y(Lt.internalFormat,Dt,P,Lt.normalized,Lt.colorSpace);yt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(T),B,T.width,T.height):nt?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(T),B,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,B,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function st(O,T,nt){let St=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,O),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=i.get(T.depthTexture);gt.__renderTarget=T;let Lt=St?T.depthTexture.image[0]:T.depthTexture.image;(!gt.__webglTexture||Lt.width!==T.width||Lt.height!==T.height)&&(Lt.width=T.width,Lt.height=T.height,T.depthTexture.needsUpdate=!0),St?ft(T.depthTexture,0):pt(T.depthTexture,0);let Dt=gt.__webglTexture,P=kt(T),B=St?n.TEXTURE_CUBE_MAP_POSITIVE_X+nt:n.TEXTURE_2D,q=T.depthTexture.format===ds?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===as)yt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,B,Dt,0,P):n.framebufferTexture2D(n.FRAMEBUFFER,q,B,Dt,0);else if(T.depthTexture.format===ds)yt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,B,Dt,0,P):n.framebufferTexture2D(n.FRAMEBUFFER,q,B,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(O){let T=i.get(O),nt=O.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==O.depthTexture){let St=O.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),St){let gt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,St.removeEventListener("dispose",gt)};St.addEventListener("dispose",gt),T.__depthDisposeCallback=gt}T.__boundDepthTexture=St}if(O.depthTexture&&!T.__autoAllocateDepthBuffer)if(nt)for(let St=0;St<6;St++)st(T.__webglFramebuffer[St],O,St);else O.texture.mipmaps.length>0?st(T.__webglFramebuffer[0],O,0):st(T.__webglFramebuffer,O,0);else if(nt){T.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[St]),T.__webglDepthbuffer[St]===void 0)T.__webglDepthbuffer[St]=n.createRenderbuffer(),ht(T.__webglDepthbuffer[St],O,!1);else{let gt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=T.__webglDepthbuffer[St];n.bindRenderbuffer(n.RENDERBUFFER,Lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,Lt)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ht(T.__webglDepthbuffer,O,!1);else{let gt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,Lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(O,T,nt){let St=i.get(O);T!==void 0&&j(St.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),nt!==void 0&&mt(O)}function vt(O){let T=O.texture,nt=i.get(O),St=i.get(T);O.addEventListener("dispose",R),U(O);let gt=O.textures,Lt=O.isWebGLCubeRenderTarget===!0,Dt=gt.length>1;if(Dt||(St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture()),St.__version=T.version,o.memory.textures++),Lt){nt.__webglFramebuffer=[];for(let P=0;P<6;P++)if(T.mipmaps.length>0){nt.__webglFramebuffer[P]=[];for(let B=0;B<T.mipmaps.length;B++)nt.__webglFramebuffer[P][B]=n.createFramebuffer()}else nt.__webglFramebuffer[P]=n.createFramebuffer()}else{if(T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let P=0;P<T.mipmaps.length;P++)nt.__webglFramebuffer[P]=n.createFramebuffer()}else nt.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let P=0,B=gt.length;P<B;P++){let q=i.get(gt[P]);q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&yt(O)===!1){nt.__webglMultisampledFramebuffer=n.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let P=0;P<gt.length;P++){let B=gt[P];nt.__webglColorRenderbuffer[P]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,nt.__webglColorRenderbuffer[P]);let q=r.convert(B.format,B.colorSpace),tt=r.convert(B.type),L=y(B.internalFormat,q,tt,B.normalized,B.colorSpace,O.isXRRenderTarget===!0),Y=kt(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,L,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+P,n.RENDERBUFFER,nt.__webglColorRenderbuffer[P])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(nt.__webglDepthRenderbuffer=n.createRenderbuffer(),ht(nt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(n.TEXTURE_CUBE_MAP,St.__webglTexture),ee(n.TEXTURE_CUBE_MAP,T);for(let P=0;P<6;P++)if(T.mipmaps.length>0)for(let B=0;B<T.mipmaps.length;B++)j(nt.__webglFramebuffer[P][B],O,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+P,B);else j(nt.__webglFramebuffer[P],O,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);E(T)?v(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let P=0,B=gt.length;P<B;P++){let q=gt[P],tt=i.get(q),L=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(L=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(L,tt.__webglTexture),ee(L,q),j(nt.__webglFramebuffer,O,q,n.COLOR_ATTACHMENT0+P,L,0),E(q)&&v(L)}e.unbindTexture()}else{let P=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(P=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,St.__webglTexture),ee(P,T),T.mipmaps.length>0)for(let B=0;B<T.mipmaps.length;B++)j(nt.__webglFramebuffer[B],O,T,n.COLOR_ATTACHMENT0,P,B);else j(nt.__webglFramebuffer,O,T,n.COLOR_ATTACHMENT0,P,0);E(T)?v(P):T.mipmaps.length>0&&n.texParameteri(P,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&mt(O)}function V(O){let T=O.textures;for(let nt=0,St=T.length;nt<St;nt++){let gt=T[nt];if(E(gt)&&gt.mipmapsAutoUpdate===!0){let Lt=w(O),Dt=i.get(gt).__webglTexture;e.bindTexture(Lt,Dt),v(Lt),e.unbindTexture()}}}let jt=[];function Ot(O){if(O.samples>0){if(yt(O)===!1){let T=O.textures,nt=O.width,St=O.height,gt=n.COLOR_BUFFER_BIT,Lt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(O),P=T.length>1;if(P)for(let q=0;q<T.length;q++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let q=0;q<T.length;q++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(gt|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(gt|=n.STENCIL_BUFFER_BIT)),P){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[q]);let tt=i.get(T[q]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,tt,0)}n.blitFramebuffer(0,0,nt,St,0,0,nt,St,gt,n.NEAREST),l===!0&&(jt.length=0,jt.push(n.COLOR_ATTACHMENT0+q),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&jt.push(Lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),P)for(let q=0;q<T.length;q++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[q]);let tt=i.get(T[q]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.TEXTURE_2D,tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let T=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function kt(O){return Math.min(s.maxSamples,O.samples)}function yt(O){let T=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ae(O){let T=o.render.frame;h.get(O)!==T&&(h.set(O,T),O.update())}function Xt(O,T){let nt=O.colorSpace,St=O.format,gt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||nt!==Ba&&nt!==Ns&&(be.getTransfer(nt)===Oe?(St!==Zi||gt!==di)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",nt)),T}function Yt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=rt,this.resetTextureUnits=H,this.getTextureUnits=z,this.setTextureUnits=Z,this.setTexture2D=pt,this.setTexture2DArray=lt,this.setTexture3D=Ct,this.setTextureCube=ft,this.rebindTextures=Tt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=j,this.useMultisampledRTT=yt,this.dispose=G}function LE(n,t){function e(i,s=Ns){let r,o=be.getTransfer(s);if(i===di)return n.UNSIGNED_BYTE;if(i===Vh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Od)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nd)return n.BYTE;if(i===Ud)return n.SHORT;if(i===$o)return n.UNSIGNED_SHORT;if(i===Gh)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===An)return n.HALF_FLOAT;if(i===Bd)return n.ALPHA;if(i===zd)return n.RGB;if(i===Zi)return n.RGBA;if(i===as)return n.DEPTH_COMPONENT;if(i===ds)return n.DEPTH_STENCIL;if(i===Xh)return n.RED;if(i===$h)return n.RED_INTEGER;if(i===mr)return n.RG;if(i===qh)return n.RG_INTEGER;if(i===Yh)return n.RGBA_INTEGER;if(i===Sl||i===bl||i===El||i===wl)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===El)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zh||i===Jh||i===Kh||i===jh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qh||i===tu||i===eu||i===nu||i===iu||i===Tl||i===su)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qh||i===tu)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===eu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===nu)return r.COMPRESSED_R11_EAC;if(i===iu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Tl)return r.COMPRESSED_RG11_EAC;if(i===su)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ru||i===ou||i===au||i===lu||i===cu||i===hu||i===uu||i===fu||i===du||i===pu||i===mu||i===gu||i===xu||i===_u)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ru)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ou)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===au)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===du)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_u)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yu||i===vu||i===Mu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===yu)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Su||i===bu||i===Al||i===Eu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Su)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var DE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NE=`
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

}`,lp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Dn({vertexShader:DE,fragmentShader:NE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cp=class extends ls{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,m=null,d=null,g=null,_=typeof XRWebGLBinding<"u",f=new lp,x={},M=e.getContextAttributes(),E=null,v=null,w=[],y=[],p=new dt,S=null,U=null,A=new ei;A.viewport=new $e;let N=new ei;N.viewport=new $e;let R=[A,N],C=new kh,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pt=w[J];return pt===void 0&&(pt=new Lo,w[J]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(J){let pt=w[J];return pt===void 0&&(pt=new Lo,w[J]=pt),pt.getGripSpace()},this.getHand=function(J){let pt=w[J];return pt===void 0&&(pt=new Lo,w[J]=pt),pt.getHandSpace()};function K(J){let pt=y.indexOf(J.inputSource);if(pt===-1)return;let lt=w[pt];lt!==void 0&&(lt.update(J.inputSource,J.frame,c||o),lt.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",F);for(let J=0;J<w.length;J++){let pt=y[J];pt!==null&&(y[J]=null,w[J].disconnect(pt))}D=null,G=null,f.reset();for(let J in x)delete x[J];if(t.setRenderTarget(E),d=null,m=null,u=null,s=null,v=null,rt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(p.width,p.height,!1),U!==null){let J=U.camera;J.fov=U.fov,J.zoom=U.zoom,J.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",k),s.addEventListener("inputsourceschange",F),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,Ct=null,ft=null;M.depth&&(ft=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=M.stencil?ds:as,Ct=M.stencil?zr:Yi);let At={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=this.getBinding(),m=u.createProjectionLayer(At),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),v=new gn(m.textureWidth,m.textureHeight,{format:Zi,type:di,depthTexture:new Is(m.textureWidth,m.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let lt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new gn(d.framebufferWidth,d.framebufferHeight,{format:Zi,type:di,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function F(J){for(let pt=0;pt<J.removed.length;pt++){let lt=J.removed[pt],Ct=y.indexOf(lt);Ct>=0&&(y[Ct]=null,w[Ct].disconnect(lt))}for(let pt=0;pt<J.added.length;pt++){let lt=J.added[pt],Ct=y.indexOf(lt);if(Ct===-1){for(let At=0;At<w.length;At++)if(At>=y.length){y.push(lt),Ct=At;break}else if(y[At]===null){y[At]=lt,Ct=At;break}if(Ct===-1)break}let ft=w[Ct];ft&&ft.connect(lt)}}function W(J,pt){pt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let pt=J.near,lt=J.far;f.texture!==null&&(f.depthNear>0&&(pt=f.depthNear),f.depthFar>0&&(lt=f.depthFar)),C.near=N.near=A.near=pt,C.far=N.far=A.far=lt,(D!==C.near||G!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,G=C.far),C.layers.mask=J.layers.mask|6,A.layers.mask=C.layers.mask&-5,N.layers.mask=C.layers.mask&-3;let Ct=J.parent,ft=C.cameras;W(C,Ct);for(let At=0;At<ft.length;At++)W(ft[At],Ct);C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),U===null&&J.isPerspectiveCamera&&(U={camera:J,fov:J.fov,zoom:J.zoom}),H(J,C,Ct)};function H(J,pt,lt){lt===null?J.matrix.copy(pt.matrixWorld):(J.matrix.copy(lt.matrixWorld),J.matrix.invert(),J.matrix.multiply(pt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pt.projectionMatrix),J.projectionMatrixInverse.copy(pt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Io*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(m===null&&d===null))return l},this.setFoveation=function(J){l=J,m!==null&&(m.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(C)},this.getCameraTexture=function(J){return x[J]};let z=null;function Z(J,pt){if(h=pt.getViewerPose(c||o),g=pt,h!==null){let lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Ct=!1;lt.length!==C.cameras.length&&(C.cameras.length=0,Ct=!0);for(let Gt=0;Gt<lt.length;Gt++){let ee=lt[Gt],ge=null;if(d!==null)ge=d.getViewport(ee);else{let wt=u.getViewSubImage(m,ee);ge=wt.viewport,Gt===0&&(t.setRenderTargetTextures(v,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(v))}let ut=R[Gt];ut===void 0&&(ut=new ei,ut.layers.enable(Gt),ut.viewport=new $e,R[Gt]=ut),ut.matrix.fromArray(ee.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(ee.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(ge.x,ge.y,ge.width,ge.height),Gt===0&&(C.matrix.copy(ut.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ct===!0&&C.cameras.push(ut)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Gt=u.getDepthInformation(lt[0]);Gt&&Gt.isValid&&Gt.texture&&f.init(Gt,s.renderState)}if(ft&&ft.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Gt=0;Gt<lt.length;Gt++){let ee=lt[Gt].camera;if(ee){let ge=x[ee];ge||(ge=new Ya,x[ee]=ge);let ut=u.getCameraImage(ee);ge.sourceTexture=ut}}}}for(let lt=0;lt<w.length;lt++){let Ct=y[lt],ft=w[lt];Ct!==null&&ft!==void 0&&ft.update(Ct,pt,c||o)}z&&z(J,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),g=null}let rt=new kg;rt.setAnimationLoop(Z),this.setAnimationLoop=function(J){z=J},this.dispose=function(){}}},UE=new Fe,Jg=new xe;Jg.set(-1,0,0,0,1,0,0,0,1);function FE(n,t){function e(f,x){f.matrixAutoUpdate===!0&&f.updateMatrix(),x.value.copy(f.matrix)}function i(f,x){x.color.getRGB(f.fogColor.value,Zd(n)),x.isFog?(f.fogNear.value=x.near,f.fogFar.value=x.far):x.isFogExp2&&(f.fogDensity.value=x.density)}function s(f,x,M,E,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(f,x):x.isMeshLambertMaterial?(r(f,x),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(f,x),u(f,x)):x.isMeshPhongMaterial?(r(f,x),h(f,x),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(f,x),m(f,x),x.isMeshPhysicalMaterial&&d(f,x,v)):x.isMeshMatcapMaterial?(r(f,x),g(f,x)):x.isMeshDepthMaterial?r(f,x):x.isMeshDistanceMaterial?(r(f,x),_(f,x)):x.isMeshNormalMaterial?r(f,x):x.isLineBasicMaterial?(o(f,x),x.isLineDashedMaterial&&a(f,x)):x.isPointsMaterial?l(f,x,M,E):x.isSpriteMaterial?c(f,x):x.isShadowMaterial?(f.color.value.copy(x.color),f.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(f,x){f.opacity.value=x.opacity,x.color&&f.diffuse.value.copy(x.color),x.emissive&&f.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.bumpMap&&(f.bumpMap.value=x.bumpMap,e(x.bumpMap,f.bumpMapTransform),f.bumpScale.value=x.bumpScale,x.side===Tn&&(f.bumpScale.value*=-1)),x.normalMap&&(f.normalMap.value=x.normalMap,e(x.normalMap,f.normalMapTransform),f.normalScale.value.copy(x.normalScale),x.side===Tn&&f.normalScale.value.negate()),x.displacementMap&&(f.displacementMap.value=x.displacementMap,e(x.displacementMap,f.displacementMapTransform),f.displacementScale.value=x.displacementScale,f.displacementBias.value=x.displacementBias),x.emissiveMap&&(f.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,f.emissiveMapTransform)),x.specularMap&&(f.specularMap.value=x.specularMap,e(x.specularMap,f.specularMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest);let M=t.get(x),E=M.envMap,v=M.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(UE.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Jg),f.reflectivity.value=x.reflectivity,f.ior.value=x.ior,f.refractionRatio.value=x.refractionRatio),x.lightMap&&(f.lightMap.value=x.lightMap,f.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,f.lightMapTransform)),x.aoMap&&(f.aoMap.value=x.aoMap,f.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,f.aoMapTransform))}function o(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform))}function a(f,x){f.dashSize.value=x.dashSize,f.totalSize.value=x.dashSize+x.gapSize,f.scale.value=x.scale}function l(f,x,M,E){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.size.value=x.size*M,f.scale.value=E*.5,x.map&&(f.map.value=x.map,e(x.map,f.uvTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function c(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.rotation.value=x.rotation,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function h(f,x){f.specular.value.copy(x.specular),f.shininess.value=Math.max(x.shininess,1e-4)}function u(f,x){x.gradientMap&&(f.gradientMap.value=x.gradientMap)}function m(f,x){f.metalness.value=x.metalness,x.metalnessMap&&(f.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,f.metalnessMapTransform)),f.roughness.value=x.roughness,x.roughnessMap&&(f.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,f.roughnessMapTransform)),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)}function d(f,x,M){f.ior.value=x.ior,x.diffuseRoughness>0&&(f.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),x.sheen>0&&(f.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),f.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(f.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,f.sheenColorMapTransform)),x.sheenRoughnessMap&&(f.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,f.sheenRoughnessMapTransform))),x.clearcoat>0&&(f.clearcoat.value=x.clearcoat,f.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(f.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,f.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(f.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Tn&&f.clearcoatNormalScale.value.negate())),x.dispersion>0&&(f.dispersion.value=x.dispersion),x.retroreflectivity>0&&(f.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(f.iridescence.value=x.iridescence,f.iridescenceIOR.value=x.iridescenceIOR,f.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(f.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,f.iridescenceMapTransform)),x.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),x.transmission>0&&(f.transmission.value=x.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(f.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,f.transmissionMapTransform)),f.thickness.value=x.thickness,x.thicknessMap&&(f.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=x.attenuationDistance,f.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(f.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(f.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=x.specularIntensity,f.specularColor.value.copy(x.specularColor),x.specularColorMap&&(f.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,f.specularColorMapTransform)),x.specularIntensityMap&&(f.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,x){x.matcap&&(f.matcap.value=x.matcap)}function _(f,x){let M=t.get(x).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function OE(n,t,e,i){let s={},r={};function o(M,E){let v=E.program;i.uniformBlockBinding(M,v,s[M.id])}function a(M,E){let v=s[M.id];v===void 0&&(g(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",f));let w=E.program;i.updateUBOMapping(M,w);let y=t.render.frame;r[M.id]!==y&&(c(M),r[M.id]=y)}function l(M){let E=n.createBuffer(),v=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,v,w),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],v=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let y=0,p=v.length;y<p;y++){let S=v[y];if(Array.isArray(S))for(let U=0,A=S.length;U<A;U++)h(S[U],y,U,w);else h(S,y,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,E,v,w){if(m(M,E,v,w)===!0){let y=M.__offset,p=M.value;if(Array.isArray(p)){let S=0;for(let U=0;U<p.length;U++){let A=p[U],N=_(A,!0);u(A,M.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,M.__data)}}function u(M,E,v){typeof M=="number"||typeof M=="boolean"?E[v]=M:M.isMatrix3?(E[v]=M.elements[0],E[v+1]=M.elements[1],E[v+2]=M.elements[2],E[v+3]=0,E[v+4]=M.elements[3],E[v+5]=M.elements[4],E[v+6]=M.elements[5],E[v+7]=0,E[v+8]=M.elements[6],E[v+9]=M.elements[7],E[v+10]=M.elements[8],E[v+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-v),v):M.toArray(E,v)}function m(M,E,v,w){let y=M.value,p=E+"_"+v;if(Array.isArray(y)){w[p]===void 0&&(w[p]=[]);let S=w[p],U=!1;for(let A=0;A<y.length;A++)d(y[A],S,A)===!0&&(U=!0);return U}return d(y,w,p)}function d(M,E,v){if(E[v]===void 0)return typeof M=="number"||typeof M=="boolean"?E[v]=M:ArrayBuffer.isView(M)?E[v]=M.slice():E[v]=M.clone(),!0;{let w=E[v];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return E[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function g(M){let E=M.uniforms,v=0,w=16;for(let p=0,S=E.length;p<S;p++){let U=Array.isArray(E[p])?E[p]:[E[p]];for(let A=0,N=U.length;A<N;A++){let R=U[A],C=Array.isArray(R.value)?R.value:[R.value],D=Array.isArray(E[p])||Array.isArray(R.value),G=v;for(let k=0,F=C.length;k<F;k++){let W=C[k],H=_(W,D),z=v%w,Z=z%H.boundary,rt=z+Z;v+=Z,rt!==0&&w-rt<H.storage&&(v+=w-rt),k===0&&(G=v),v+=H.storage}let K=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new K((v-G)/Float32Array.BYTES_PER_ELEMENT),R.__offset=G}}let y=v%w;return y>0&&(v+=w-y),M.__size=v,M.__cache={},this}function _(M,E){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):le("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(M){let E=M.target;E.removeEventListener("dispose",f),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var BE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;function zE(){return ps===null&&(ps=new Xa(BE,16,16,mr,An),ps.name="DFG_LUT",ps.minFilter=ni,ps.magFilter=ni,ps.wrapS=rs,ps.wrapT=rs,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var Pu=class{constructor(t={}){let{canvas:e=ag(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1,outputBufferType:d=di}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=d,f=new Set([Yh,qh,$h]),x=new Set([di,Yi,$o,zr,Vh,Wh]),M=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,p=[],S=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,R=null,C=null,D=null,G=null;this._outputColorSpace=vn;let K=0,k=0,F=null,W=-1,H=null,z=new $e,Z=new $e,rt=null,J=new Et(0),pt=0,lt=e.width,Ct=e.height,ft=1,At=null,Qt=null,Gt=new $e(0,0,lt,Ct),ee=new $e(0,0,lt,Ct),ge=!1,ut=new sr,wt=new _h,It=!1,zt=!1,j=new Fe,ht=new $,st=new $e,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function vt(){return F===null?ft:1}let V=i;function jt(I,Q){return e.getContext(I,Q)}let Ot,kt,yt,ae,Xt,Yt,O,T,nt,St,gt,Lt,Dt,P,B,q,tt,L,Y,it,xt,_t,Pt;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),V===null){let Q="webgl2";if(V=jt(Q,I),V===null)throw jt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(I){throw e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),he("WebGLRenderer: "+I.message),I}function ne(){Ot=new JS(V),Ot.init(),xt=new LE(V,Ot),kt=new zS(V,Ot,t,xt),yt=new IE(V,Ot),kt.reversedDepthBuffer&&m&&yt.buffers.depth.setReversed(!0),C=V.createFramebuffer(),D=V.createFramebuffer(),G=V.createFramebuffer(),ae=new QS(V),Xt=new gE,Yt=new PE(V,Ot,yt,Xt,kt,xt,ae),O=new ZS(A),T=new jv(V),_t=new OS(V,T),nt=new KS(V,T,ae,_t),St=new eb(V,nt,T,_t,ae),L=new tb(V,kt,Yt),B=new kS(Xt),gt=new mE(A,O,Ot,kt,_t,B),Lt=new FE(A,Xt),Dt=new _E,P=new EE(Ot),tt=new FS(A,O,yt,St,g,l),q=new CE(A,St,kt),Pt=new OE(V,ae,kt,yt),Y=new BS(V,Ot,ae),it=new jS(V,Ot,ae),ae.programs=gt.programs,A.capabilities=kt,A.extensions=Ot,A.properties=Xt,A.renderLists=Dt,A.shadowMap=q,A.state=yt,A.info=ae}_!==di&&(U=new ib(_,e.width,e.height,a,s,r));let bt=new cp(A,V);this.xr=bt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let I=Ot.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ot.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(I){I===void 0||I===ft||(ft=I,this.setSize(lt,Ct,!1))},this.getSize=function(I){return I.set(lt,Ct)},this.setSize=function(I,Q,ct=!0){if(bt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=I,Ct=Q,e.width=Math.floor(I*ft),e.height=Math.floor(Q*ft),ct===!0&&(e.style.width=I+"px",e.style.height=Q+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,I,Q)},this.getDrawingBufferSize=function(I){return I.set(lt*ft,Ct*ft).floor()},this.setDrawingBufferSize=function(I,Q,ct){lt=I,Ct=Q,ft=ct,e.width=Math.floor(I*ct),e.height=Math.floor(Q*ct),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,I,Q)},this.setEffects=function(I){if(_===di){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Q=0;Q<I.length;Q++)if(I[Q].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(z)},this.getViewport=function(I){return I.copy(Gt)},this.setViewport=function(I,Q,ct,ot){I.isVector4?Gt.set(I.x,I.y,I.z,I.w):Gt.set(I,Q,ct,ot),yt.viewport(z.copy(Gt).multiplyScalar(vt()).round())},this.getScissor=function(I){return I.copy(ee)},this.setScissor=function(I,Q,ct,ot){I.isVector4?ee.set(I.x,I.y,I.z,I.w):ee.set(I,Q,ct,ot),yt.scissor(Z.copy(ee).multiplyScalar(vt()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(I){yt.setScissorTest(ge=I)},this.setOpaqueSort=function(I){At=I},this.setTransparentSort=function(I){Qt=I},this.getClearColor=function(I){return I.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(I=!0,Q=!0,ct=!0){let ot=0;if(I){let at=!1;if(F!==null){let Ut=F.texture.format;at=f.has(Ut)}if(at){let Ut=F.texture.type,Jt=x.has(Ut),Ft=tt.getClearColor(),Vt=tt.getClearAlpha(),oe=Ft.r,pe=Ft.g,Re=Ft.b;Jt?(M[0]=oe,M[1]=pe,M[2]=Re,M[3]=Vt,V.clearBufferuiv(V.COLOR,0,M)):(E[0]=oe,E[1]=pe,E[2]=Re,E[3]=Vt,V.clearBufferiv(V.COLOR,0,E))}else ot|=V.COLOR_BUFFER_BIT}Q&&(ot|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(ot|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&V.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),U!==null&&U.dispose(),tt.dispose(),Dt.dispose(),P.dispose(),Yt.dispose(),Xt.dispose(),O.dispose(),St.dispose(),nt.dispose(),_t.dispose(),Pt.dispose(),gt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",un),bt.removeEventListener("sessionend",bn),Wn.stop()};function me(I){I.preventDefault(),Ha("WebGLRenderer: Context Lost."),N=!0}function $t(){Ha("WebGLRenderer: Context Restored."),N=!1;let I=ae.autoReset,Q=q.enabled,ct=q.autoUpdate,ot=q.needsUpdate,at=q.type;ne(),ae.autoReset=I,q.enabled=Q,q.autoUpdate=ct,q.needsUpdate=ot,q.type=at}function Nt(I){he("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function fe(I){let Q=I.target;Q.removeEventListener("dispose",fe),Zt(Q)}function Zt(I){se(I),Xt.remove(I)}function se(I){let Q=Xt.get(I).programs;Q!==void 0&&(Q.forEach(function(ct){gt.releaseProgram(ct)}),(I.isShaderMaterial||I.isNodeMaterial)&&gt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Q,ct,ot,at,Ut){Q===null&&(Q=mt);let Jt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Ft=yy(I,Q,ct,ot,at);yt.setMaterial(ot,Jt);let Vt=ct.index,oe=1;if(ot.wireframe===!0){if(Vt=nt.getWireframeAttribute(ct),Vt===void 0)return;oe=2}let pe=ct.drawRange,Re=ct.attributes.position,te=pe.start*oe,Se=(pe.start+pe.count)*oe;Ut!==null&&(te=Math.max(te,Ut.start*oe),Se=Math.min(Se,(Ut.start+Ut.count)*oe)),Vt!==null?(te=Math.max(te,0),Se=Math.min(Se,Vt.count)):Re!=null&&(te=Math.max(te,0),Se=Math.min(Se,Re.count));let fn=Se-te;if(fn<0||fn===1/0)return;_t.setup(at,ot,Ft,ct,Vt);let je,Xe=Y;if(Vt!==null&&(je=T.get(Vt),Xe=it,Xe.setIndex(je)),at.isMesh)ot.wireframe===!0?(yt.setLineWidth(ot.wireframeLinewidth*vt()),Xe.setMode(V.LINES)):Xe.setMode(V.TRIANGLES);else if(at.isLine){let Xn=ot.linewidth;Xn===void 0&&(Xn=1),yt.setLineWidth(Xn*vt()),at.isLineSegments?Xe.setMode(V.LINES):at.isLineLoop?Xe.setMode(V.LINE_LOOP):Xe.setMode(V.LINE_STRIP)}else at.isPoints?Xe.setMode(V.POINTS):at.isSprite&&Xe.setMode(V.TRIANGLES);if(at.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))Xe.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let Xn=at._multiDrawStarts,Kt=at._multiDrawCounts,Qn=at._multiDrawCount,ze=Vt?T.get(Vt).bytesPerElement:1,Mr=Xt.get(ot).currentProgram.getUniforms();for(let $n=0;$n<Qn;$n++)Mr.setValue(V,"_gl_DrawID",$n),Xe.render(Xn[$n]/ze,Kt[$n])}else if(at.isInstancedMesh)Xe.renderInstances(te,fn,at.count);else if(ct.isInstancedBufferGeometry){let Xn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Kt=Math.min(ct.instanceCount,Xn);Xe.renderInstances(te,fn,Kt)}else Xe.render(te,fn)};function Ke(I,Q,ct,ot){R!==null&&I.isNodeMaterial&&R.setObject(ot,I),It===!0&&B.setState(I,ct,!1),I.transparent===!0&&I.side===De&&I.forceSinglePass===!1?(I.side=Tn,I.needsUpdate=!0,Ma(I,Q,ot),I.side=fr,I.needsUpdate=!0,Ma(I,Q,ot),I.side=De):Ma(I,Q,ot)}this.compile=function(I,Q,ct=null){ct===null&&(ct=I),R!==null&&R.renderStart(I,Q,ct),y=P.get(ct),y.init(Q),S.push(y),ct.traverseVisible(function(at){at.isLight&&at.layers.test(Q.layers)&&(y.pushLight(at),at.castShadow&&y.pushShadow(at))}),I!==ct&&I.traverseVisible(function(at){at.isLight&&at.layers.test(Q.layers)&&(y.pushLight(at),at.castShadow&&y.pushShadow(at))}),y.setupLights(),R!==null&&R.updateLights(y.state.lightsArray),zt=this.localClippingEnabled,It=B.init(this.clippingPlanes,zt),It===!0&&B.setGlobalState(this.clippingPlanes,Q),R!==null&&q.render(y.state.shadowsArray,ct,Q);let ot=new Set;return I.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Ut=at.material;if(Ut)if(Array.isArray(Ut))for(let Jt=0;Jt<Ut.length;Jt++){let Ft=Ut[Jt];Ke(Ft,ct,Q,at),ot.add(Ft)}else Ke(Ut,ct,Q,at),ot.add(Ut)}),y=S.pop(),R!==null&&R.renderEnd(),ot},this.compileAsync=function(I,Q,ct=null){let ot=this.compile(I,Q,ct);return new Promise(at=>{function Ut(){if(ot.forEach(function(Jt){let Vt=Xt.get(Jt).currentProgram;(Vt===void 0||Vt.isReady())&&ot.delete(Jt)}),ot.size===0){at(I);return}setTimeout(Ut,10)}Ot.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let We=null;function _n(I){We&&We(I)}function un(){Wn.stop()}function bn(){Wn.start()}let Wn=new kg;Wn.setAnimationLoop(_n),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(I){We=I,bt.setAnimationLoop(I),I===null?Wn.stop():Wn.start()},bt.addEventListener("sessionstart",un),bt.addEventListener("sessionend",bn),this.render=function(I,Q){if(Q!==void 0&&Q.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;R!==null&&R.renderStart(I,Q);let ct=bt.enabled===!0&&bt.isPresenting===!0,ot=U!==null&&(F===null||ct)&&U.begin(A,F);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(Q),Q=bt.getCamera()),I.isScene===!0&&I.onBeforeRender(A,I,Q,F),y=P.get(I,S.length),y.init(Q),y.state.textureUnits=Yt.getTextureUnits(),S.push(y),j.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?wt.setFromArrayCamera(Q):ut.setFromProjectionMatrix(j,Di,Q.reversedDepth),zt=this.localClippingEnabled,It=B.init(this.clippingPlanes,zt),w=Dt.get(I,p.length),w.init(),p.push(w),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let Jt=A.xr.getDepthSensingMesh();Jt!==null&&En(Jt,Q,-1/0,A.sortObjects)}En(I,Q,0,A.sortObjects),w.finish(),R!==null&&R.updateLights(y.state.lightsArray),A.sortObjects===!0&&w.sort(At,Qt),Tt=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,Tt&&tt.addToRenderList(w,I),this.info.autoReset===!0&&this.info.reset(),It===!0&&B.beginShadows();let at=y.state.shadowsArray;if(q.render(at,I,Q),It===!0&&B.endShadows(),(ot&&U.hasRenderPass())===!1){let Jt=w.opaque,Ft=w.transmissive;if(y.setupLights(),Q.isArrayCamera){let Vt=Q.cameras;if(Ft.length>0)for(let oe=0,pe=Vt.length;oe<pe;oe++){let Re=Vt[oe];ro(Jt,Ft,I,Re)}Tt&&tt.render(I);for(let oe=0,pe=Vt.length;oe<pe;oe++){let Re=Vt[oe];es(w,I,Re,Re.viewport)}}else Ft.length>0&&ro(Jt,Ft,I,Q),Tt&&tt.render(I),es(w,I,Q)}F!==null&&k===0&&(Yt.updateMultisampleRenderTarget(F),Yt.updateRenderTargetMipmap(F)),ot&&U.end(A),I.isScene===!0&&I.onAfterRender(A,I,Q),_t.resetDefaultState(),W=-1,H=null,S.pop(),S.length>0?(y=S[S.length-1],Yt.setTextureUnits(y.state.textureUnits),It===!0&&B.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,R!==null&&R.renderEnd()};function En(I,Q,ct,ot){if(I.visible===!1)return;if(I.layers.test(Q.layers)){if(I.isGroup)ct=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Q);else if(I.isLight)y.pushLight(I),I.castShadow&&y.pushShadow(I);else if(I.isSprite){let Jt=Q.isArrayCamera?wt:ut;if(!I.frustumCulled||I.intersectsFrustum(Jt)){ot&&st.setFromMatrixPosition(I.matrixWorld).applyMatrix4(j);let Ft=St.update(I),Vt=I.material;Vt.visible&&w.push(I,Ft,Vt,ct,st.z,null,Q)}}else if(I.isMesh||I.isLine||I.isPoints){let Jt=Q.isArrayCamera?wt:ut;if(!I.frustumCulled||I.intersectsFrustum(Jt)){let Ft=St.update(I),Vt=I.material;if(ot&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),st.copy(I.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),st.copy(Ft.boundingSphere.center)),st.applyMatrix4(I.matrixWorld).applyMatrix4(j)),Array.isArray(Vt)){let oe=Ft.groups;for(let pe=0,Re=oe.length;pe<Re;pe++){let te=oe[pe],Se=Vt[te.materialIndex];Se&&Se.visible&&w.push(I,Ft,Se,ct,st.z,te,Q)}}else Vt.visible&&w.push(I,Ft,Vt,ct,st.z,null,Q)}}}let Ut=I.children;for(let Jt=0,Ft=Ut.length;Jt<Ft;Jt++)En(Ut[Jt],Q,ct,ot)}function es(I,Q,ct,ot){let{opaque:at,transmissive:Ut,transparent:Jt}=I;y.setupLightsView(ct),It===!0&&B.setGlobalState(A.clippingPlanes,ct),ot&&yt.viewport(z.copy(ot)),at.length>0&&oo(at,Q,ct),Ut.length>0&&oo(Ut,Q,ct),Jt.length>0&&oo(Jt,Q,ct),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function ro(I,Q,ct,ot){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ot.id]===void 0){let te=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ot.id]=new gn(1,1,{generateMipmaps:!0,type:te?An:di,minFilter:Br,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Ut=y.state.transmissionRenderTarget[ot.id],Jt=ot.viewport||z;Ut.setSize(Jt.z*A.transmissionResolutionScale,Jt.w*A.transmissionResolutionScale);let Ft=A.getRenderTarget(),Vt=A.getActiveCubeFace(),oe=A.getActiveMipmapLevel();A.setRenderTarget(Ut),A.getClearColor(J),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),Tt&&tt.render(ct);let pe=A.toneMapping;A.toneMapping=fs;let Re=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),y.setupLightsView(ot),It===!0&&B.setGlobalState(A.clippingPlanes,ot),oo(I,ct,ot),Yt.updateMultisampleRenderTarget(Ut),Yt.updateRenderTargetMipmap(Ut),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Se=0,fn=Q.length;Se<fn;Se++){let je=Q[Se],{object:Xe,geometry:Xn,material:Kt,group:Qn}=je;if(Kt.side===De&&Xe.layers.test(ot.layers)){let ze=Kt.side;Kt.side=Tn,Kt.needsUpdate=!0,Dm(Xe,ct,ot,Xn,Kt,Qn),Kt.side=ze,Kt.needsUpdate=!0,te=!0}}te===!0&&(Yt.updateMultisampleRenderTarget(Ut),Yt.updateRenderTargetMipmap(Ut))}A.setRenderTarget(Ft,Vt,oe),A.setClearColor(J,pt),Re!==void 0&&(ot.viewport=Re),A.toneMapping=pe}function oo(I,Q,ct){let ot=Q.isScene===!0?Q.overrideMaterial:null;for(let at=0,Ut=I.length;at<Ut;at++){let Jt=I[at],{object:Ft,geometry:Vt,group:oe}=Jt,pe=Jt.material;pe.allowOverride===!0&&ot!==null&&(pe=ot),Ft.layers.test(ct.layers)&&Dm(Ft,Q,ct,Vt,pe,oe)}}function Dm(I,Q,ct,ot,at,Ut){R!==null&&at.isNodeMaterial&&R.setObject(I,at),I.onBeforeRender(A,Q,ct,ot,at,Ut),I.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),at.onBeforeRender(A,Q,ct,ot,I,Ut),at.transparent===!0&&at.side===De&&at.forceSinglePass===!1?(at.side=Tn,at.needsUpdate=!0,A.renderBufferDirect(ct,Q,ot,at,I,Ut),at.side=fr,at.needsUpdate=!0,A.renderBufferDirect(ct,Q,ot,at,I,Ut),at.side=De):A.renderBufferDirect(ct,Q,ot,at,I,Ut),I.onAfterRender(A,Q,ct,ot,at,Ut)}function Nm(I){let Q=0;for(let ct of I)ct.texture!==null&&Q++;return Q}function Ma(I,Q,ct){Q.isScene!==!0&&(Q=mt);let ot=Xt.get(I),at=y.state.lights,Ut=y.state.shadowsArray,Jt=at.state.version,Ft=gt.getParameters(I,at.state,Ut,Q,ct,y.state.lightProbeGridArray),Vt=gt.getProgramCacheKey(Ft),oe=ot.programs;ot.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Q.environment:null,ot.fog=Q.fog;let pe=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ot.envMap=O.get(I.envMap||ot.environment,pe),ot.envMapRotation=ot.environment!==null&&I.envMap===null?Q.environmentRotation:I.envMapRotation,oe===void 0&&(I.addEventListener("dispose",fe),oe=new Map,ot.programs=oe,ot.programVariants=new Map);let Re=oe.get(Vt);if(Re!==void 0){if(ot.currentProgram===Re&&ot.lightsStateVersion===Jt)return Fm(I,Ft),Re}else Ft.uniforms=gt.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,ct,Ft),I.onBeforeCompile(Ft,A),Re=gt.acquireProgram(Ft,Vt),oe.set(Vt,Re),ot.uniforms=Ft.uniforms;let te=ot.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(te.clippingPlanes=B.uniform),Fm(I,Ft),ot.needsLights=My(I),ot.lightsStateVersion=Jt,ot.needsLights&&(te.ambientLightColor.value=at.state.ambient,te.sunLights.value=at.state.sun,te.sunLightShadows.value=at.state.sunShadow,te.directionalLights.value=at.state.directional,te.directionalLightShadows.value=at.state.directionalShadow,te.spotLights.value=at.state.spot,te.spotLightShadows.value=at.state.spotShadow,te.rectAreaLights.value=at.state.rectArea,te.ltc_1.value=at.state.rectAreaLTC1,te.ltc_2.value=at.state.rectAreaLTC2,te.pointLights.value=at.state.point,te.pointLightShadows.value=at.state.pointShadow,te.hemisphereLights.value=at.state.hemi,te.sunShadowMatrix.value=at.state.sunShadowMatrix,te.sunShadowCascade.value=at.state.sunShadowCascade,te.directionalShadowMatrix.value=at.state.directionalShadowMatrix,te.spotLightMatrix.value=at.state.spotLightMatrix,te.spotLightMap.value=at.state.spotLightMap,te.pointShadowMatrix.value=at.state.pointShadowMatrix),ot.numLightProbeGrids=Nm(y.state.lightProbeGridArray),ot.currentProgram=Re,ot.uniformsList=null,Re}function _y(I,Q,ct,ot,at){let Ut=Xt.get(I),Jt=Ut.currentProgram.id+","+ot+","+at,Ft=Ut.programVariants.get(Jt);return Ft===void 0?(Ft=Ma(I,Q,ct),Ut.programVariants.set(Jt,Ft)):(Ut.currentProgram=Ft,Ut.uniformsList=null,Ut.outputColorSpace=ot,Ut.toneMapping=at),Ft}function Um(I){if(I.uniformsList===null){let Q=I.currentProgram.getUniforms();I.uniformsList=Yo.seqWithValue(Q.seq,I.uniforms)}return I.uniformsList}function Fm(I,Q){let ct=Xt.get(I);ct.outputColorSpace=Q.outputColorSpace,ct.batching=Q.batching,ct.batchingColor=Q.batchingColor,ct.instancing=Q.instancing,ct.instancingColor=Q.instancingColor,ct.instancingMorph=Q.instancingMorph,ct.skinning=Q.skinning,ct.morphTargets=Q.morphTargets,ct.morphNormals=Q.morphNormals,ct.morphColors=Q.morphColors,ct.morphTargetsCount=Q.morphTargetsCount,ct.numClippingPlanes=Q.numClippingPlanes,ct.numIntersection=Q.numClipIntersection,ct.vertexAlphas=Q.vertexAlphas,ct.vertexTangents=Q.vertexTangents,ct.toneMapping=Q.toneMapping}function yy(I,Q,ct,ot,at){Q.isScene!==!0&&(Q=mt),Yt.resetTextureUnits();let Ut=Q.fog,Jt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?Q.environment:null,Ft=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:be.workingColorSpace,Vt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,oe=O.get(ot.envMap||Jt,Vt),pe=ot.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Re=!!ct.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),te=!!ct.morphAttributes.position,Se=!!ct.morphAttributes.normal,fn=!!ct.morphAttributes.color,je=fs;ot.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(je=A.toneMapping);let Xe=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Xn=Xe!==void 0?Xe.length:0,Kt=Xt.get(ot),Qn=y.state.lights;if(It===!0&&(zt===!0||I!==H)){let tn=I===H&&ot.id===W;B.setState(ot,I,tn)}let ze=!1,Mr=!1;ot.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Qn.state.version||at.isBatchedMesh&&Kt.batching===!1||!at.isBatchedMesh&&Kt.batching===!0||at.isBatchedMesh&&Kt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Kt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Kt.instancing===!1||!at.isInstancedMesh&&Kt.instancing===!0||at.isSkinnedMesh&&Kt.skinning===!1||!at.isSkinnedMesh&&Kt.skinning===!0||at.isInstancedMesh&&Kt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Kt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Kt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Kt.instancingMorph===!1&&at.morphTexture!==null||Kt.envMap!==oe||ot.fog===!0&&Kt.fog!==Ut||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==B.numPlanes||Kt.numIntersection!==B.numIntersection)||Kt.vertexAlphas!==pe||Kt.vertexTangents!==Re||Kt.morphTargets!==te||Kt.morphNormals!==Se||Kt.morphColors!==fn||Kt.morphTargetsCount!==Xn||Kt.numLightProbeGrids!==Nm(y.state.lightProbeGridArray)?ze=!0:(Kt.outputColorSpace!==Ft||Kt.toneMapping!==je)&&(Mr=!0):(ze=!0,Kt.__version=ot.version);let $n=Kt.currentProgram;(ze===!0||Mr===!0)&&($n=Mr===!0?_y(ot,Q,at,Ft,je):Ma(ot,Q,at),R&&ot.isNodeMaterial&&R.onUpdateProgram(ot,$n,Kt));let Sc=!1,js=!1,Sr=!1,Ue=$n.getUniforms(),Pn=Kt.uniforms;if(yt.useProgram($n.program)&&(Sc=!0,js=!0,Sr=!0),ot.id!==W&&(W=ot.id,js=!0),Sc||H!==I){yt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ue.setValue(V,"projectionMatrix",I.projectionMatrix),Ue.setValue(V,"viewMatrix",I.matrixWorldInverse);let wn=Ue.map.cameraPosition;wn!==void 0&&wn.setValue(V,ht.setFromMatrixPosition(I.matrixWorld)),kt.logarithmicDepthBuffer&&Ue.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Ue.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),H!==I&&(H=I,js=!0,Sr=!0)}if(Kt.needsLights&&(Qn.state.sunShadowMap.length>0&&Ue.setValue(V,"sunShadowMap",Qn.state.sunShadowMap,Yt),Qn.state.directionalShadowMap.length>0&&Ue.setValue(V,"directionalShadowMap",Qn.state.directionalShadowMap,Yt),Qn.state.spotShadowMap.length>0&&Ue.setValue(V,"spotShadowMap",Qn.state.spotShadowMap,Yt),Qn.state.pointShadowMap.length>0&&Ue.setValue(V,"pointShadowMap",Qn.state.pointShadowMap,Yt)),at.isSkinnedMesh){Ue.setOptional(V,at,"bindMatrix"),Ue.setOptional(V,at,"bindMatrixInverse");let tn=at.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Ue.setValue(V,"boneTexture",tn.boneTexture,Yt))}at.isBatchedMesh&&(Ue.setOptional(V,at,"batchingTexture"),Ue.setValue(V,"batchingTexture",at._matricesTexture,Yt),Ue.setOptional(V,at,"batchingIdTexture"),Ue.setValue(V,"batchingIdTexture",at._indirectTexture,Yt),Ue.setOptional(V,at,"batchingColorTexture"),at._colorsTexture!==null&&Ue.setValue(V,"batchingColorTexture",at._colorsTexture,Yt));let ki=ct.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&L.update(at,ct,$n),(js||Kt.receiveShadow!==at.receiveShadow)&&(Kt.receiveShadow=at.receiveShadow,Ue.setValue(V,"receiveShadow",at.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&Q.environment!==null&&(Pn.envMapIntensity.value=Q.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=zE()),js){if(Ue.setValue(V,"toneMappingExposure",A.toneMappingExposure),Kt.needsLights&&vy(Pn,Sr),Ut&&ot.fog===!0&&Lt.refreshFogUniforms(Pn,Ut),Lt.refreshMaterialUniforms(Pn,ot,ft,Ct,y.state.transmissionRenderTarget[I.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let tn=v,wn=0;for(let ns of y.state.lightProbeGridArray)ns.texture!==null&&(tn.textures[wn]=ns.texture,tn.min[wn]=ns.boundingBox.min,tn.max[wn]=ns.boundingBox.max,tn.resolution[wn]=ns.resolution,tn.intensity[wn]=ns.intensity,wn++);for(let ns in tn)tn[ns].length=wn;Pn.probesSH.value=tn.textures,Pn.probesMin.value=tn.min,Pn.probesMax.value=tn.max,Pn.probesResolution.value=tn.resolution,Pn.probesIntensity.value=tn.intensity}Yo.upload(V,Um(Kt),Pn,Yt)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Yo.upload(V,Um(Kt),Pn,Yt),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Ue.setValue(V,"center",at.center),Ue.setValue(V,"modelViewMatrix",at.modelViewMatrix),Ue.setValue(V,"normalMatrix",at.normalMatrix),Ue.setValue(V,"modelMatrix",at.matrixWorld),ot.uniformsGroups!==void 0){let tn=ot.uniformsGroups;for(let wn=0,ns=tn.length;wn<ns;wn++){let Bm=tn[wn];Pt.update(Bm,$n),Pt.bind(Bm,$n)}}return $n}function vy(I,Q){I.ambientLightColor.needsUpdate=Q,I.sunLights.needsUpdate=Q,I.sunLightShadows.needsUpdate=Q,I.directionalLights.needsUpdate=Q,I.directionalLightShadows.needsUpdate=Q,I.pointLights.needsUpdate=Q,I.pointLightShadows.needsUpdate=Q,I.spotLights.needsUpdate=Q,I.spotLightShadows.needsUpdate=Q,I.rectAreaLights.needsUpdate=Q,I.hemisphereLights.needsUpdate=Q}function My(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(I,Q,ct){let ot=Xt.get(I);ot.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),Xt.get(I.texture).__webglTexture=Q,Xt.get(I.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ct,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Q){let ct=Xt.get(I);ct.__webglFramebuffer=Q,ct.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(I,Q=0,ct=0){F=I,K=Q,k=ct;let ot=null,at=!1,Ut=!1;if(I){let Ft=Xt.get(I);if(Ft.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(V.FRAMEBUFFER,Ft.__webglFramebuffer),z.copy(I.viewport),Z.copy(I.scissor),rt=I.scissorTest,yt.viewport(z),yt.scissor(Z),yt.setScissorTest(rt),W=-1;return}else if(Ft.__webglFramebuffer===void 0)Yt.setupRenderTarget(I);else if(Ft.__hasExternalTextures)Yt.rebindTextures(I,Xt.get(I.texture).__webglTexture,Xt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let pe=I.depthTexture;if(Ft.__boundDepthTexture!==pe){if(pe!==null&&Xt.has(pe)&&(I.width!==pe.image.width||I.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(I)}}let Vt=I.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Ut=!0);let oe=Xt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(oe[Q])?ot=oe[Q][ct]:ot=oe[Q],at=!0):I.samples>0&&Yt.useMultisampledRTT(I)===!1?ot=Xt.get(I).__webglMultisampledFramebuffer:Array.isArray(oe)?ot=oe[ct]:ot=oe,z.copy(I.viewport),Z.copy(I.scissor),rt=I.scissorTest}else z.copy(Gt).multiplyScalar(ft).round(),Z.copy(ee).multiplyScalar(ft).round(),rt=ge;if(ct!==0&&(ot=C),yt.bindFramebuffer(V.FRAMEBUFFER,ot)&&yt.drawBuffers(I,ot),yt.viewport(z),yt.scissor(Z),yt.setScissorTest(rt),at){let Ft=Xt.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ft.__webglTexture,ct)}else if(Ut){let Ft=Q;for(let Vt=0;Vt<I.textures.length;Vt++){let oe=Xt.get(I.textures[Vt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Vt,oe.__webglTexture,ct,Ft)}}else if(I!==null&&ct!==0){let Ft=Xt.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ft.__webglTexture,ct)}W=-1};function Om(I){let Q=Xt.get(I);return(Q.__readFormat!==I.format||Q.__readType!==I.type)&&(Q.__readFormat=I.format,Q.__readType=I.type,Q.__formatReadable=kt.textureFormatReadable(I.format),Q.__typeReadable=kt.textureTypeReadable(I.type)),Q}this.readRenderTargetPixels=function(I,Q,ct,ot,at,Ut,Jt,Ft=0){if(!(I&&I.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Jt!==void 0&&(Vt=Vt[Jt]),Array.isArray(Vt)&&(Vt=Vt[0]),Vt){let oe=yt.getBoundFramebuffer(V.READ_FRAMEBUFFER);yt.bindFramebuffer(V.READ_FRAMEBUFFER,Vt);try{let pe=I.textures[Ft],Re=pe.format,te=pe.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ft);let Se=Om(pe);if(Se.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=I.width-ot&&ct>=0&&ct<=I.height-at&&V.readPixels(Q,ct,ot,at,xt.convert(Re),xt.convert(te),Ut)}finally{yt.bindFramebuffer(V.READ_FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(I,Q,ct,ot,at,Ut,Jt,Ft=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Jt!==void 0&&(Vt=Vt[Jt]),Array.isArray(Vt)&&(Vt=Vt[0]),Vt)if(Q>=0&&Q<=I.width-ot&&ct>=0&&ct<=I.height-at){let oe=yt.getBoundFramebuffer(V.READ_FRAMEBUFFER);yt.bindFramebuffer(V.READ_FRAMEBUFFER,Vt);let pe=I.textures[Ft],Re=pe.format,te=pe.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ft);let Se=Om(pe);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fn=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,fn),V.bufferData(V.PIXEL_PACK_BUFFER,Ut.byteLength,V.STREAM_READ),V.readPixels(Q,ct,ot,at,xt.convert(Re),xt.convert(te),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(V.READ_FRAMEBUFFER,oe);let je=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await cg(V,je,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,fn),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ut),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(fn),V.deleteSync(je),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Q=null,ct=0){let ot=Math.pow(2,-ct),at=Math.floor(I.image.width*ot),Ut=Math.floor(I.image.height*ot),Jt=Q!==null?Q.x:0,Ft=Q!==null?Q.y:0;Yt.setTexture2D(I,0),yt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,ct,0,0,Jt,Ft,at,Ut),yt.unbindTexture()},this.copyTextureToTexture=function(I,Q,ct=null,ot=null,at=0,Ut=0){let Jt,Ft,Vt,oe,pe,Re,te,Se,fn,je=I.isCompressedTexture?I.mipmaps[Ut]:I.image;if(ct!==null)Jt=ct.max.x-ct.min.x,Ft=ct.max.y-ct.min.y,Vt=ct.isBox3?ct.max.z-ct.min.z:1,oe=ct.min.x,pe=ct.min.y,Re=ct.isBox3?ct.min.z:0;else{let Ue=Math.pow(2,-at);Jt=Math.floor(I.width*Ue),Ft=Math.floor(I.height*Ue),I.isDataArrayTexture?Vt=je.depth:I.isData3DTexture?Vt=Math.floor(je.depth*Ue):Vt=1,oe=0,pe=0,Re=0}ot!==null?(te=ot.x,Se=ot.y,fn=ot.z):(te=0,Se=0,fn=0);let Xe=xt.convert(Q.format),Xn=xt.convert(Q.type),Kt;Q.isData3DTexture?(Yt.setTexture3D(Q,0),Kt=V.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Yt.setTexture2DArray(Q,0),Kt=V.TEXTURE_2D_ARRAY):(Yt.setTexture2D(Q,0),Kt=V.TEXTURE_2D),yt.activeTexture(V.TEXTURE0),yt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Q.flipY),yt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),yt.pixelStorei(V.UNPACK_ALIGNMENT,Q.unpackAlignment);let Qn=yt.getParameter(V.UNPACK_ROW_LENGTH),ze=yt.getParameter(V.UNPACK_IMAGE_HEIGHT),Mr=yt.getParameter(V.UNPACK_SKIP_PIXELS),$n=yt.getParameter(V.UNPACK_SKIP_ROWS),Sc=yt.getParameter(V.UNPACK_SKIP_IMAGES);yt.pixelStorei(V.UNPACK_ROW_LENGTH,je.width),yt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,je.height),yt.pixelStorei(V.UNPACK_SKIP_PIXELS,oe),yt.pixelStorei(V.UNPACK_SKIP_ROWS,pe),yt.pixelStorei(V.UNPACK_SKIP_IMAGES,Re);let js=I.isDataArrayTexture||I.isData3DTexture,Sr=Q.isDataArrayTexture||Q.isData3DTexture;if(I.isDepthTexture){let Ue=Xt.get(I),Pn=Xt.get(Q),ki=Xt.get(Ue.__renderTarget),tn=Xt.get(Pn.__renderTarget);yt.bindFramebuffer(V.READ_FRAMEBUFFER,ki.__webglFramebuffer),yt.bindFramebuffer(V.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let wn=0;wn<Vt;wn++)js&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xt.get(I).__webglTexture,at,Re+wn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xt.get(Q).__webglTexture,Ut,fn+wn)),V.blitFramebuffer(oe,pe,oe+Jt,pe+Ft,te,Se,te+Jt,Se+Ft,V.DEPTH_BUFFER_BIT,V.NEAREST);yt.bindFramebuffer(V.READ_FRAMEBUFFER,null),yt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(at!==0||I.isRenderTargetTexture||Xt.has(I)){let Ue=Xt.get(I),Pn=Xt.get(Q);yt.bindFramebuffer(V.READ_FRAMEBUFFER,D),yt.bindFramebuffer(V.DRAW_FRAMEBUFFER,G);for(let ki=0;ki<Vt;ki++)js?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ue.__webglTexture,at,Re+ki):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ue.__webglTexture,at),Sr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pn.__webglTexture,Ut,fn+ki):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pn.__webglTexture,Ut),at!==0?V.blitFramebuffer(oe,pe,oe+Jt,pe+Ft,te,Se,te+Jt,Se+Ft,V.COLOR_BUFFER_BIT,V.NEAREST):Sr?V.copyTexSubImage3D(Kt,Ut,te,Se,fn+ki,oe,pe,Jt,Ft):V.copyTexSubImage2D(Kt,Ut,te,Se,oe,pe,Jt,Ft);yt.bindFramebuffer(V.READ_FRAMEBUFFER,null),yt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Sr?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(Kt,Ut,te,Se,fn,Jt,Ft,Vt,Xe,Xn,je.data):Q.isCompressedArrayTexture?V.compressedTexSubImage3D(Kt,Ut,te,Se,fn,je.width,je.height,Vt,Xe,je.data):V.texSubImage3D(Kt,Ut,te,Se,fn,Jt,Ft,Vt,Xe,Xn,je):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ut,te,Se,Jt,Ft,Xe,Xn,je.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ut,te,Se,je.width,je.height,Xe,je.data):V.texSubImage2D(V.TEXTURE_2D,Ut,te,Se,Jt,Ft,Xe,Xn,je);yt.pixelStorei(V.UNPACK_ROW_LENGTH,Qn),yt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ze),yt.pixelStorei(V.UNPACK_SKIP_PIXELS,Mr),yt.pixelStorei(V.UNPACK_SKIP_ROWS,$n),yt.pixelStorei(V.UNPACK_SKIP_IMAGES,Sc),Ut===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&V.generateMipmap(Kt),yt.unbindTexture()},this.initRenderTarget=function(I){Xt.get(I).__webglFramebuffer===void 0&&Yt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Yt.setTextureCube(I,0):I.isData3DTexture?Yt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Yt.setTexture2DArray(I,0):Yt.setTexture2D(I,0),yt.unbindTexture()},this.resetState=function(){K=0,k=0,F=null,yt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var Oi={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var X=n=>document.querySelector(n),Rt=(n,t,e)=>Math.max(t,Math.min(e,n)),Ce=(n,t,e)=>n+(t-n)*e,Ie=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),Mt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},hp=new Map;function Nu(n,t){let e=n+JSON.stringify(t||{});return hp.has(e)||hp.set(e,new fi({color:n,flatShading:!0,...t})),hp.get(e)}function Mn(n,t,e,i,s=0,r=0,o=0,a){let l=new re(new xn(n,t,e),Nu(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function gs(n,t,e,i="#10141c",s="#ffffff"){let r=document.createElement("canvas");r.width=512,r.height=Math.round(512*e/t);let o=r.getContext("2d");o.fillStyle=i,o.fillRect(0,0,r.width,r.height),o.fillStyle="#3d8bff",o.fillRect(0,r.height-10,r.width,10);let a=r.height*.5;for(o.font=`700 ${a}px system-ui, sans-serif`;o.measureText(n).width>470;)o.font=`700 ${--a}px system-ui, sans-serif`;o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",o.fillText(n,256,r.height/2);let l=new qi(r);return l.colorSpace=vn,new re(new Ei(t,e),new Ee({map:l}))}function dn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Nn(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var up=null;function Os(){if(up)return up;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),up=new qi(n)}function jo(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new _e;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],m=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let m=0;m<n.length;++m){let d=n[m].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[m].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Kg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<u;++m){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][m]);let g=Kg(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Kg(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?si:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Qe(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let m=0,d=h.count;m<d;m++)for(let g=0;g<e;g++){let _=h.getComponent(m,g);a.setComponent(m+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var kE=new Float64Array(1),cR=new Int32Array(kE.buffer);var qe={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},Uu={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},ri=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],HE={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},GE={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"};function Hr(n){let t=GE[n]||"rain",e=qe[n],i=HE[t],s=e.dim?.6:1,r=(o,a)=>new Et(o).lerp(new Et(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new Et(o).lerp(new Et(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new Et(e.ground).lerp(new Et(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}function Ll(n){let t=/^tour-(\d{1,2})(m?)(s?)$/.exec(n),e=ri[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:!!t[3],base:`tour-${t[1]}`};let i=/^\d{4}-/.test(n)&&n<"2027-01-01",s=/^\d/.test(n)?n>="2027-01-08":/^practice-.{6}/.test(n),r=dn(Nn(n))(),o=Object.keys(qe).slice(0,i?3:s?void 0:7),a=o[Math.floor(r*o.length)],l=dn(Nn(n+"name")),[c,h]=qe[a].names,u=_=>_[Math.floor(l()*_.length)],m=`${u(c)} ${u(h)}`,d=Object.keys(Uu),g=i?"classic":d[Math.floor(l()*d.length)];return{name:m,place:a,layout:g,old:i,mirror:!1,storm:!i&&l()<.2,base:n}}function ue(n){return jo(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new Et(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h.set([l.r,l.g,l.b],u*3);return a.setAttribute("color",new Qe(h,3)),a}))}var ie=(n,t,e,i=7)=>new kn(n,t,e,i),ke=(n,t,e=8)=>new lr(n,t,e),Bt=(n,t,e)=>new xn(n,t,e),pi=(n,t=0)=>new us(n,t),Bs=(n,t)=>{let e=new Hn(n,10,5);return e.scale(1,t/n*2,1),e},jg=(n,t,e,i)=>{let s=new lr(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},VE=(n,t,e)=>{let i=new hi([new dt(-n/2,0),new dt(n/2,0),new dt(0,t)]),s=new Ps(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},WE=()=>{let n=new hi([new dt(-2.1,0),new dt(.2,0),new dt(.2,5.6)]),t=new Ps(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},xs=new Ee({vertexColors:!0}),Bi=n=>{let t=ue(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},Fu={woods:()=>[ue([[ie(.3,.45,2),7030572,0,1],[ke(2.7,3.6),2256956,0,3.3],[ke(2.1,3.2),2918471,0,4.9],[ke(1.4,2.6),4629589,0,6.4]]),ue([[ie(.28,.4,2.6),7030572,0,1.3],[new us(2.1,0),6989882,0,3.9],[new us(1.5,0),9223234,1.1,4.8],[new us(1.3,0),5216828,-1.2,3.4]]),ue([[new Ln(1.5),9147012,0,.6]])],desert:()=>[ue([[ie(.55,.65,5,8),4160850,0,2.5],[new Hn(.55,8,4),4160850,0,5],[ie(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[ie(.36,.36,1.8),4951388,1.6,3.2],[new Hn(.36,7,4),4951388,1.6,4.1],[ie(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[ie(.33,.33,1.3),4951388,-1.35,3.8]]),ue([[ie(1.9,2.4,3.2,7),11558975,0,1.6],[ie(1.4,1.75,2.2,7),12875082,.2,4.2],[ie(1.1,1.3,.7,7),9324084,.2,5.6]]),ue([[new Ln(1.6),11888703,0,.5],[new Ln(.8),13206614,1.7,.2]])],highlands:()=>[ue([[ie(.25,.35,1.4),5917252,0,.7],[ke(2.2,4.2,7),3036240,0,3],[ke(1.6,3.2,7),3893344,0,4.9],[ke(.95,2,7),15922943,0,6.2]]),ue([[ke(2.6,4.6,5),7831708,0,2.3],[ke(1.15,2,5),16054271,0,3.75]]),ue([[new Ln(1.7),9410476,0,.6],[new Ln(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([ie(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([jg(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[ue([...n,...t,[pi(.26),7031340,e(6)-.3,7.45,.2],[pi(.26),7031340,e(6)+.15,7.4,-.25]]),ue([[pi(1.3,1),5085768,0,.7],[pi(1,1),7189070,1.1,.5],[pi(.3),16740241,.3,1.9,.5],[pi(.26),16765788,1.3,1.4,.3],[pi(.26),16740241,-.6,1.5,-.6]]),ue([[new Ln(1.4),13218956,0,.4],[new Ln(.8),14469538,1.4,.1]])]},city:()=>[ue([[Bt(1.8,.8,1.8),5857656,0,.4],[ie(.16,.2,2.4,6),5522236,0,1.9],[pi(1.35,1),4164188,0,3.8],[pi(.9,1),5217644,.8,4.5]]),ue([[ie(.12,.16,6,6),3817560,0,3],[Bt(.5,3.2,1.5),1448492,0,5.2]]),ue([[Bt(3.2,1.1,1.3),5660280,0,.5],[Bt(3.4,.2,1.5),8094882,0,1.1]]),Bi([[Bt(.6,2.7,.12),16727972,0,5.2,.55],[Bt(.6,2.7,.12),3135743,0,5.2,-.55],[Bt(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[ue([[ie(.26,.42,2.8,6),5980216,0,1.4],[pi(1.9,1),15967936,0,3.9],[pi(1.4,1),16368597,1.4,4.3,.4],[pi(1.35,1),15239854,-1.4,3.6,-.3],[pi(1.1,1),16504803,.1,5.2,-.5]]),ue([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[ie(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[ke(.55,1.5,4),9420894,t*1.2,i,e],[ke(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),ue([[Bt(1,.3,1),10133664,0,.15],[ie(.2,.26,1.1,6),9080976,0,.8],[Bt(.8,.16,.8),10133664,0,1.4],[Bt(.14,.5,.14),9080976,.27,1.7,.27],[Bt(.14,.5,.14),9080976,-.27,1.7,.27],[Bt(.14,.5,.14),9080976,.27,1.7,-.27],[Bt(.14,.5,.14),9080976,-.27,1.7,-.27],[ke(.85,.5,4),8225924,0,2.2]]),null,Bi([[Bt(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[ue([[ie(.16,.4,4.6,6),2826790,0,2.3],[ie(.07,.14,2,5),3484206,.75,3.5,0,-.9],[ie(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[ie(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),ue([[ie(.85,.95,4.6,6),4866896,0,2.3],[ie(.75,.85,3.3,6),3946050,1.35,1.6,.4],[ie(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[ie(.65,.75,1.6,6),4537930,.4,.8,1.4]]),ue([[new Ln(1.5),3813432,0,.5],[new Ln(.75),4865092,1.6,.2]]),null,Bi([[Bs(2.5,.14),16734740,.3,.02],[Bs(1.5,.2),16752688,.5,.03]])],moon:()=>[ue([[new Ln(1.7),9277854,0,.7],[new Ln(1.05),10725299,1.9,.35,.5],[new Ln(.7),7633030,-1.5,.25,.9]]),ue([[ke(.7,3.4,5),5925532,0,1.6],[ke(.5,2.3,5),7044272,.8,1,.3,-.35],[ke(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new Ln(.9),7633030,0,.1,.6]]),ue([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[ke(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[Bs(2.6,.1),5001310,0,.12]]),Bi([[ke(.3,1.45,5),8381439,0,2.62],[ke(.2,.9,5),12033023,1.16,1.95,.3,-.35],[ke(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[ue([[ie(.34,.75,6.4,7),6967094,0,3.2],[ke(1,1.3,5),5915184,.4,.5,.3],[Bs(3.4,1),2323514,0,6.6],[Bs(2.6,.9),3117128,.7,7.6,.4],[Bs(1.7,.8),5615694,-.4,8.5,-.3],[ie(.05,.05,3,4),5216828,2.2,5,.6],[ie(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[ie(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),ue([[ie(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[jg(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[ke(.24,.9,5),16734794,0,2.7]]),ue([[Bt(1.5,1.1,1.5),10132614,0,.5],[ie(.55,.62,2.6,8),11184527,.1,2.2],[Bt(1.4,.4,1.4),9145976,.1,3.6],[Bt(1.1,.8,.9),9145976,1.8,.3,.5,.3],[Bs(.95,.2),6266954,.1,3.82],[Bs(.8,.16),6266954,1.8,.72,.5]])]},Ou={woods:()=>({solid:ue([[ie(2.1,3.3,13,8),15327954,0,6.5],[ie(2.5,2.5,.5,8),8016440,0,12.8],[ke(2.6,3,8),10829871,0,14.6],[Bt(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Bt(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Bt(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:ue([[ie(3.4,5,10,8),11031866,0,5],[ie(2.2,3,6,8),12875082,0,13],[new Ln(4.2),11558975,.4,19],[ie(4.6,6,8,9),12083778,11,4,-3],[ie(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:ue([[Bt(9,4,7),8015412,0,2],[Bt(9.2,.5,7.2),6109734,0,4.1],[VE(10.4,3.6,8.6),15922943,0,4.3],[Bt(1.1,3.4,1.1),7171964,2.8,7,-1],[Bt(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:Bi([[Bt(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Bt(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:ue([[ie(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[ie(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[ie(2.3,2.3,.4,12),3095116,0,18.4],[ke(1.7,1.7,12),13184820,0,21.4]]),glow:Bi([[ie(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:ue([[new Gn(13,.35,6,40),8423592,0,17],[Bt(1,19,1),5857656,-4,8.6,1.6,-.42],[Bt(1,19,1),5857656,4,8.6,1.6,.42],[Bt(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Bt(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:Bi([[new Gn(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Bt(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:ue([[Bt(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Bt(t,2.4,t),n%2?15852752:15325376,0,e],[ke(t*1.06,1.3,4),4020840,0,e+1.75],[Bt(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[ie(.1,.16,3,5),14066748,0,18]]),glow:Bi([0,1,2,3].map(n=>[Bt(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:ue([[ke(4.6,22,6),3090224,0,10.5],[ke(3.4,14,6),3879484,5.6,6.6,1.5],[ke(2.8,10,6),2761258,-4.6,4.6,2]]),glow:Bi([[Bs(7.4,.3),16734740,.6,.1,.6],[Bt(.34,7,.3),16742946,.7,5,3.05,.12],[Bt(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:ue([[new Hn(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[ie(6.3,6.6,1.2,14),9146790,0,.4],[new Hn(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[ie(3.8,4,1,12),9146790,9.4,.3,1.5],[ie(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new Hn(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[ie(3,3.2,.9,12),9146790,-8.6,.3,2],[ie(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[ie(.18,.34,15,6),10133942,-3,7.5,-6.5],[Bt(2.6,.16,.16),10133942,-3,11.5,-6.5],[ie(.25,.35,5,6),10133942,12.6,2.5,-5],[ie(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:Bi([...[-2,-1,0,1,2].map(n=>[Bt(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Bt(1.5,.7,.3),8381439,9.4,1.8,4.9],[Bt(1.2,.6,.3),8381439,-8.6,1.6,4.6],[pi(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:ue([...[0,1,2,3,4].map(n=>[Bt(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Bt(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Bt(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Bt(4.6,3.4,4.2),10132614,0,16.6],[Bt(5.4,.7,5),11907993,0,18.6],[Bt(1.6,2.4,.3),3095092,0,16.2,2.1],[ie(.5,.7,1.6,7),9145976,-4.6,.9,12],[ie(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:Bi([[ke(.5,1.3,6),16752688,-4.6,2.3,12],[ke(.5,1.3,6),16752688,4.6,2.3,12],[Bt(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},Qg=()=>ue([[Bt(1.6,.7,4.6),16250094,0,.3],[Bt(1.7,.2,4.7),3108804,0,.62],[ie(.07,.09,6.4,5),9071176,0,3.8,.3],[WE(),16777215,0,1]]);function tx(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=dn(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new qi(n);r.wrapS=r.wrapT=ir,r.colorSpace=vn;let o=Object.assign(new fi({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let u=new xn(l,c+24,h),m=u.attributes.uv,d=u.attributes.normal;for(let _=0;_<m.count;_++)m.setXY(_,d.getY(_)?.01:m.getX(_)*l/16,d.getY(_)?.01:m.getY(_)*(c+24)/32);u.translate(0,c/2-12,0);let g=_=>Bi([[Bt(l+.5,.35,.3),_,0,c-.6,h/2+.1],[Bt(l+.5,.35,.3),_,0,c-.6,-h/2-.1],[Bt(.3,.35,h+.5),_,l/2+.1,c-.6],[Bt(.3,.35,h+.5),_,-l/2-.1,c-.6],[Bt(.4,c*.55,.4),_,l/2+.05,c*.7,h/2+.05]]);return{geo:u,material:o,frames:[16727972,3135743,16763210].map(g)}})}var de=8,sn=2,Qo=$,fp=200,Un=(n,t)=>n.bank*Rt(t,-de-1,de+1),ex=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function XE(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=dn(7),s=o=>(o+de)/(de*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let u=0;u<5;u++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new qi(t);return r.wrapS=r.wrapT=ir,r.colorSpace=vn,r}var zs=XE(),Gr=new ui({color:14673132,metalness:.8,roughness:.38,side:De}),Kn=new fi({vertexColors:!0,flatShading:!0}),nx=new Ee({color:new Et(16767392).multiplyScalar(2.4)});function dp(n,t){let e=new Te,i=_=>Object.assign(_,{userData:{own:!0}}),s=new Hn(760,32,40),r=[],o=new Et,[a,l,c]=n.sky.map(_=>new Et(_)),h=s.attributes.position;for(let _=0;_<h.count;_++){let f=h.getY(_);f<110?o.lerpColors(c,l,Rt(f/110,0,1)):o.lerpColors(l,a,Rt((f-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new qt(r,3)),e.add(new re(s,i(new Ee({vertexColors:!0,side:Tn,fog:!1,depthWrite:!1,toneMapped:!0}))));let u=new Qo(190,115,600),m=new Fi(i(new Si({map:Os(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.stars?.3:.75,blending:Zn,depthWrite:!1})));m.position.copy(u),m.scale.set(n.clear?170:420,n.clear?170:300,1),e.add(m);let d=new re(new ar(30,32),i(new Ee({color:new Et(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));d.position.copy(u),d.lookAt(0,0,0),n.storm||e.add(d);for(let _=0;_<(n.clear?0:12);_++){let f=_/12*Math.PI*2+t()*.3,x=560,M=90+t()*150,E=new Fi(i(new Si({map:Os(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));E.position.set(Math.sin(f)*x,M,Math.cos(f)*x),E.scale.set(160+t()*180,18+t()*30,1),e.add(E)}if(n.stars){let _=[];for(let M=0;M<260;M++){let E=t()*Math.PI*2,v=.25+t()*1.2,w=740;_.push(Math.sin(E)*Math.cos(v)*w,Math.sin(v)*w,Math.cos(E)*Math.cos(v)*w)}let f=new _e;f.setAttribute("position",new qt(_,3));let x=new or(f,i(new Cs({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let _=document.createElement("canvas");_.width=_.height=256;let f=_.getContext("2d"),x=dn(5);f.beginPath(),f.arc(128,128,120,0,7),f.clip(),f.fillStyle="#2a6fd0",f.fillRect(0,0,256,256);for(let w=0;w<9;w++){f.fillStyle=w%3?"#4fa564":"#c2a765",f.beginPath();let y=x()*256,p=x()*256;for(let S=0;S<9;S++){let U=S/9*6.283,A=14+x()*32;f.lineTo(y+Math.cos(U)*A*1.3,p+Math.sin(U)*A)}f.fill()}f.strokeStyle="rgba(255,255,255,.75)",f.lineCap="round";for(let w=0;w<16;w++){f.lineWidth=3+x()*8;let y=x()*256,p=x()*256;f.beginPath(),f.moveTo(y,p),f.quadraticCurveTo(y+24,p-10,y+30+x()*44,p+4),f.stroke()}let M=f.createRadialGradient(168,96,30,128,128,128);M.addColorStop(0,"rgba(4,6,16,0)"),M.addColorStop(.62,"rgba(4,6,16,.18)"),M.addColorStop(1,"rgba(4,6,16,.94)"),f.fillStyle=M,f.fillRect(0,0,256,256);let E=new qi(_);E.colorSpace=vn;let v=new Fi(Object.assign(new Si({map:E,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[E]}}));v.position.set(-190,205,610),v.scale.setScalar(150),e.add(v)}if(n.peak){let{x:_,r:f,h:x,color:M,top:E,glow:v}=n.peak,w=.72,y=A=>new Et(A).lerp(c,v?.14:.32),p=(A,N,R,C,D,G=1)=>{let K=new re(new kn(N,A,C-R,18,1,!0),i(new Ee({color:v&&G>1?new Et(D).multiplyScalar(G):y(D),fog:!1})));K.position.set(_,(R+C)/2-45,590),e.add(K)},S=v?26:8,U=A=>f+(S-f)*(1-(1-A)**1.7);for(let A=0;A<6;A++)p(U(A/6),U((A+1)/6),x*A/6,x*(A+1)/6,!v&&(A+1)/6>w?E:M);if(v){p(S-1,S-5,x-1,x+3,E,2.4);let A=new Fi(i(new Si({map:Os(),color:E,fog:!1,transparent:!0,opacity:.55,blending:Zn,depthWrite:!1})));A.position.set(_,x-30,560),A.scale.set(230,170,1),e.add(A)}}function g(_,f,x,M){let E=[],v=[],w=[],y=[],S=(C,D,G,K)=>{E.push(Math.sin(C)*G,D,Math.cos(C)*G),v.push(K.r,K.g,K.b)};for(let C=0;C<84;C++){let D=C/84*Math.PI*2,G=D+Math.PI*2/84*(.7+t()*.3),K=f*(.3+t()**2*.7)-25;S(D,-70,_,M),S(G,-70,_,M),S(G,K,_,x),S(D,-70,_,M),S(G,K,_,x),S(D,K,_,x);for(let k=0;k<9;k++){let F=D+(G-D)*(.12+t()*.76),W=-20+t()*(K+14);if(W>K-5)continue;w.push(Math.sin(F)*(_-3),W,Math.cos(F)*(_-3));let H=new Et(t()<.7?16765066:t()<.5?8378623:16748496);y.push(H.r,H.g,H.b)}}let U=new _e;U.setAttribute("position",new qt(E,3)),U.setAttribute("color",new qt(v,3));let A=new re(U,i(new Ee({vertexColors:!0,fog:!1,side:De})));A.frustumCulled=!1,e.add(A);let N=new _e;N.setAttribute("position",new qt(w,3)),N.setAttribute("color",new qt(y,3));let R=new or(N,i(new Cs({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));R.frustumCulled=!1,e.add(R)}return n.hills.forEach((_,f)=>{let x=660-f*55,M=96,E=[],v=[],w=new Et(_).lerp(c,[.5,.28,.08][f]),y=n.patchName==="ice"?new Et(16180978).lerp(c,[.35,.2,.05][f]):null,p=(n.tall||[150,100,55])[f],S=[];if(n.skyline)return g(x,p,w,w.clone().lerp(c,.3));for(let N=0;N<M;N++)S.push((N%2?.35+t()*.3:.65+t()*.35)*p*(.75+.25*Math.sin(N*.37+f*2)));for(let N=0;N<M;N++){let R=N/M*Math.PI*2,C=(N+1)/M*Math.PI*2,D=S[N],G=S[(N+1)%M],K=(z,Z)=>[Math.sin(z)*x,Z,Math.cos(z)*x],k=(z,Z)=>z.forEach((rt,J)=>{E.push(...rt),v.push(Z[J].r,Z[J].g,Z[J].b)}),F=w.clone().lerp(c,.35);k([K(R,-70),K(C,-70),K(C,G-25)],[F,F,w]),k([K(R,-70),K(C,G-25),K(R,D-25)],[F,w,w]);let W=S[(N+M-1)%M],H=C-R;if(y&&D>p*.62&&D>=W&&D>=G){let z=(Z,rt)=>[Math.sin(Z)*(x-2),rt,Math.cos(Z)*(x-2)];k([z(R,D-25),z(R-H*.55,D+(W-D)*.55-25),z(R+H*.55,D+(G-D)*.55-25)],[y,y,y])}}let U=new _e;U.setAttribute("position",new qt(E,3)),U.setAttribute("color",new qt(v,3));let A=new re(U,i(new Ee({vertexColors:!0,fog:!1,side:De})));A.frustumCulled=!1,e.add(A)}),e}function $E(n,t){n.updateMatrixWorld(!0);let e=[],i=o=>{o.userData.moving||o.userData.keep||(o.isMesh&&!o.isInstancedMesh&&o.material.isMeshLambertMaterial&&!o.material.map&&!o.material.vertexColors&&e.push(o),o.children.forEach(i))};i(n);let s=new Map,r=new $;for(let o of e){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.deleteAttribute("uv"),a.applyMatrix4(o.matrixWorld);let l=o.material.color,c=a.attributes.position.count,h=new Float32Array(c*3);for(let m=0;m<c;m++)h.set([l.r,l.g,l.b],m*3);a.setAttribute("color",new Qe(h,3));let u=t(r.setFromMatrixPosition(o.matrixWorld).z);s.has(u)||s.set(u,[]),s.get(u).push(a),o.geometry.dispose(),o.removeFromParent()}for(let[o,a]of s){let l=new re(jo(a),Kn);l.castShadow=!0,o.add(l),a.forEach(c=>c.dispose())}}function pp(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==zs&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function ix(n,t){let e=[new Qo(0,0,-60),new Qo(0,0,0),new Qo(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Rt(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Rt(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}var sx=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},rx=391;function ox(n){let{base:t,layout:e,mirror:i}=Ll(n),s=dn(Nn(t));for(let r=0;r<rx;r++)s();return sx(ix(s,Uu[e]),i)}function ax(n,t,e){pp(n,e);let i=new Te,s=new Te;i.add(s),n.add(i);let r=new Map,o=(P,B=i)=>{let q=(B===s?"x":"w")+Math.floor(P/fp);if(!r.has(q)){let tt=new Te;tt.userData.z=(Math.floor(P/fp)+.5)*fp,B.add(tt),r.set(q,tt)}return r.get(q)},{name:a,place:l,layout:c,old:h,mirror:u,storm:m,base:d}=Ll(t),g=m?Hr(l):qe[l],_=Uu[c],f=dn(Nn(d)),x=dn(Nn(d+"scenery")),M=dn(Nn(d+"features"));for(let P=0;P<rx;P++)f();let E=dp(g,x);n.add(E),n.fog=new Rr(g.fog,g.haze||.0023);let v=sx(ix(f,_),u),w=new ko(v,!1,"centripetal"),y=Math.floor(w.getLength()/sn),p=[];for(let P=0;P<=y;P++){let B=P/y,q=w.getPointAt(B),tt=w.getTangentAt(B).setY(0).normalize();p.push({pos:q,t:tt,r:new Qo(tt.z,0,-tt.x),patch:!1,lift:0,curve:0,bank:0})}for(let P=3;P<y-3;P++)p[P].curve=Ie(Math.atan2(p[P-3].t.x,p[P-3].t.z),Math.atan2(p[P+3].t.x,p[P+3].t.z))/(6*sn);let S=24,U=y-40,A=U-S,N=P=>Math.floor(S+A*P);for(let P=0;P<6;P++){let B=N(.08+P*.15+f()*.05);for(let q=B;q<B+30;q++)p[q]&&(p[q].patch=!0)}for(let P=0;P<_.ramps;P++){let B=N(.14+P*.9/_.ramps+f()*.03);for(let q=0;q<8;q++)p[B+q].lift=2.6*(q+1)/8}p.forEach(P=>P.y=P.pos.y+P.lift);let R=[1,2,3,4].map(P=>N(P/5)+10),C=[];for(let P=0;P<60&&!h&&C.length<_.tunnels;P++){let B=N(.07+M()*.8),q=B+34+Math.floor(M()*26);if(!(q>U-40||R.some(tt=>tt>B-10&&tt<q+10)||C.some(tt=>B<tt.b+70&&q>tt.a-70))&&!p.slice(B-14,q+20).some(tt=>tt.lift||Math.abs(tt.curve)>.02)){C.push({a:B,b:q});for(let tt=B;tt<=q;tt++)p[tt].tunnel=!0}}let D=(P,B=0)=>C.some(q=>P>q.a-B&&P<q.b+B),G=[];if(g.river)for(let P=0;P<4;P++){let B=N(.03+P*.24+M()*.05);G.push({from:B,to:Math.min(y-4,B+70+Math.floor(M()*70)),side:M()<.5?1:-1})}let K=(P,B,q)=>q>12&&q<24&&G.some(tt=>tt.side===B&&P>tt.from-3&&P<tt.to+3),k=(P,B)=>P.map((q,tt)=>{let L=0,Y=0;for(let it=Math.max(0,tt-B);it<=Math.min(y,tt+B);it++)L+=P[it],Y++;return L/Y}),F=k(p.map(P=>P.curve),8).map((P,B)=>p.slice(Math.max(0,B-6),B+12).some(q=>q.lift)||B<S+10?0:Rt(-P*6.5,-.12,.12));k(F,5).forEach((P,B)=>p[B].bank=P);let W=(P,B,q,tt,L,Y,it,xt=!0,_t=0,Pt=y)=>{let ne=[],bt=[],me=[],$t=new Et,Nt=it===zs;for(let se=_t;se<Pt;se++){let Ke=p[se],We=p[se+1],_n=(En,es,ro)=>[En.pos.x+En.r.x*es,(Y&&!(We.lift<Ke.lift)?En.y:En.pos.y)+Un(En,es)+ro,En.pos.z+En.r.z*es],un=[_n(Ke,P,q),_n(Ke,B,tt),_n(We,B,tt),_n(Ke,P,q),_n(We,B,tt),_n(We,P,q)];$t.set(L(se));for(let En of un)ne.push(...En),bt.push($t.r,$t.g,$t.b);let bn=se*sn/(de*2),Wn=(se+1)*sn/(de*2);me.push(0,bn,1,bn,1,Wn,0,bn,1,Wn,0,Wn)}let fe=new _e;fe.setAttribute("position",new qt(ne,3)),fe.setAttribute("color",new qt(bt,3)),fe.setAttribute("uv",new qt(me,2)),fe.computeVertexNormals();let Zt=new re(fe,it?.isMaterial?it:Object.assign(new fi({vertexColors:!0,side:De,map:Nt?zs:null}),{userData:{own:!Nt}}));Nt&&(Zt.material.userData.own=!0),Zt.receiveShadow=xt,Zt.frustumCulled=!1,i.add(Zt)},H=g.storm==="rain"?Object.assign(new ui({vertexColors:!0,side:De,map:zs,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,z=P=>H?new Et(P).multiplyScalar(.62):P;W(de,-de,0,0,P=>z(p[P].lift?4033535:p[P].patch?g.patch:g.road),!0,H||zs),W(.16,-.16,.03,.03,P=>P%6<3&&!p[P].patch&&!p[P].lift?16774872:p[P].patch?g.patch:g.road,!0);for(let P of[-1,1]){let B=(tt,L,Y,it,xt,_t=!0)=>P>0?W(L,tt,it,Y,xt,_t):W(-tt,-L,Y,it,xt,_t);B(de-.5,de-.2,.035,.035,tt=>p[tt].patch?g.patch:15922423);let q=tt=>tt%2?16250094:14689836;B(de-.05,de+.2,.02,.18,q),B(de+.2,de+.62,.18,.18,q),B(de+.62,de+.82,.18,0,q),B(de+.82,de+1.3,-.02,-.02,()=>3948359),B(de+1.3,26,-.05,-3,()=>g.ground,!1),B(26,80,-3,-28,()=>g.ground,!1),B(80,130,-28,-52,()=>g.ground,!1);for(let[tt,L]of[[.42,.62],[.74,.94]])W(P*(de+.98),P*(de+.98),tt,L,()=>16777215,!0,Gr,!1)}let Z=g.sea&&Object.assign(new Dr({color:g.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),rt=new re(new Ei(6e3,6e3),Z||Nu(g.ground));rt.rotation.x=-Math.PI/2,rt.position.set(0,g.sea?g.sea.y:-58,1200),rt.userData.keep=!0,i.add(rt);let J=P=>Object.assign(new Ee({color:new Et(g.river.color).multiplyScalar(g.river.glow*P),side:De}),{userData:{own:!0}});for(let{from:P,to:B,side:q}of G){let tt=L=>-.05-(L-de-1.3)/16.7*2.95;W(q*14.5,q*21.5,tt(14.5)+.06,tt(21.5)+.06,()=>16777215,!1,J(.55),!1,P,B),W(q*16,q*20,tt(16)+.1,tt(20)+.1,()=>16777215,!1,J(1),!1,P,B)}for(let{a:P,b:B}of C){for(let Zt of[-1,1])W(Zt*(de+.8),Zt*10.6,.01,.01,()=>4870504,!1,null,!0,P,B);let q=12,tt=[],L=[],Y=new Et,it=(Zt,se,Ke,We,_n,un=0)=>{let bn=p[Zt],Wn=se/q*Math.PI,En=Math.cos(Wn)*(Ke+un),es=bn.pos.y+_n+Math.sin(Wn)*(We+un);return[bn.pos.x+bn.r.x*En,es,bn.pos.z+bn.r.z*En]},xt=(Zt,se,Ke,We,_n)=>{tt.push(...Zt,...se,...Ke,...Zt,...Ke,...We),Y.set(_n);for(let un=0;un<6;un++)L.push(Y.r,Y.g,Y.b)},_t=Array.from({length:B-P+3},()=>Array.from({length:q+1},()=>M()*2.6)),Pt=new Et(g.ground).multiplyScalar(g.dim?1.25:.82),ne=Pt.clone().multiplyScalar(.86);for(let Zt=P;Zt<B;Zt+=2)for(let se=0;se<q;se++){let Ke=Math.min(B,Zt+2),We=Zt-P,_n=Ke-P;xt(it(Zt,se,10.4,9.5,-1.2),it(Zt,se+1,10.4,9.5,-1.2),it(Ke,se+1,10.4,9.5,-1.2),it(Ke,se,10.4,9.5,-1.2),We/2%6<1?9147832:5857919),xt(it(Zt,se,16,14.5,-4,_t[We][se]),it(Zt,se+1,16,14.5,-4,_t[We][se+1]),it(Ke,se+1,16,14.5,-4,_t[_n][se+1]),it(Ke,se,16,14.5,-4,_t[_n][se]),(We/2+se)%2?Pt:ne)}for(let Zt of[P,B])for(let se=0;se<q;se++)xt(it(Zt,se,10.4,9.5,-1.2),it(Zt,se+1,10.4,9.5,-1.2),it(Zt,se+1,16,14.5,-4,_t[Zt-P][se+1]),it(Zt,se,16,14.5,-4,_t[Zt-P][se]),4870248);let bt=new _e;bt.setAttribute("position",new qt(tt,3)),bt.setAttribute("color",new qt(L,3)),bt.computeVertexNormals();let me=new re(bt,Object.assign(new fi({vertexColors:!0,side:De}),{userData:{own:!0}}));me.castShadow=!0,i.add(me);let $t=[],Nt=(Zt,se,Ke,We,_n)=>{let un=(ro,oo)=>it(ro,oo,_n,_n-.9,-1.2),bn=un(Zt,se),Wn=un(Zt,We),En=un(Ke,We),es=un(Ke,se);$t.push(...bn,...Wn,...En,...bn,...En,...es)};for(let Zt=P;Zt<B;Zt+=2)for(let[se,Ke]of[[2.6,2.7],[q-2.7,q-2.6]])Nt(Zt,se,Math.min(B,Zt+2),Ke,10.25);for(let Zt of[P,B]){let se=p[Zt],Ke=Zt===P?-.08:.08;for(let We=0;We<q;We++){let _n=bn=>(bn[0]+=se.t.x*Ke,bn[2]+=se.t.z*Ke,bn),un=[it(Zt,We,10.4,9.5,-1.2),it(Zt,We+1,10.4,9.5,-1.2),it(Zt,We+1,10.8,9.9,-1.2),it(Zt,We,10.8,9.9,-1.2)].map(_n);$t.push(...un[0],...un[1],...un[2],...un[0],...un[2],...un[3])}}let fe=new _e;fe.setAttribute("position",new qt($t,3)),i.add(new re(fe,Object.assign(new Ee({color:new Et(l==="city"?3135743:16763274).multiplyScalar(1.7),side:De}),{userData:{own:!0}})))}let pt=new nn,lt=(P,B,q,{parent:tt=i,shadow:L=!1}={})=>{let Y=new Map;for(let it of q){let xt=o(it.v.z,tt);Y.has(xt)||Y.set(xt,[]),Y.get(xt).push(it)}for(let[it,xt]of Y){let _t=new $i(P,B,xt.length);xt.forEach((Pt,ne)=>{pt.position.copy(Pt.v),pt.rotation.set(0,Pt.rot||0,0),pt.scale.setScalar(Pt.sc||1),pt.updateMatrix(),_t.setMatrixAt(ne,pt.matrix)}),_t.castShadow=L,_t.computeBoundingSphere(),it.add(_t)}},Ct=(P,B,q)=>P.pos.y+Un(P,q*Math.min(B,de+1))-(B<26?.05+(B-de-1.3)/16.7*2.95:B<80?3+(B-26)/54*25:28+(B-80)/50*24),ft=(P,B=de+5)=>p.every((q,tt)=>tt%4||(q.pos.x-P.x)**2+(q.pos.z-P.z)**2>(q.tunnel?Math.max(B,21):B)**2),At=P=>!g.sea||P.y>g.sea.y+1.5,Qt=[];for(let P=0;P<y;P+=3)for(let B of[-1,1]){if(f()<.25)continue;let q=13+f()*40,tt=p[P],L=tt.pos.clone().addScaledVector(tt.r,B*q);if(!ft(L))continue;L.y=Ct(tt,q,B);let Y={v:L,sc:.7+f()*.8,rot:f()*7};At(L)&&!K(P,B,q)&&Qt.push(Y)}let[Gt,ee,ge,ut,wt]=Fu[l](),It=Qt.filter((P,B)=>B%5);lt(Gt,Kn,It.filter((P,B)=>B%3),{shadow:!0}),lt(ee,Kn,It.filter((P,B)=>!(B%3)),{shadow:!0}),lt(ge,Kn,Qt.filter((P,B)=>!(B%5))),ut&&lt(ut,xs,It.filter((P,B)=>!(B%3))),wt&&lt(wt,xs,Qt.filter((P,B)=>!(B%5)));let zt=[];for(let P=0;P<y;P+=2)for(let B of[-1,1]){let q=34+x()*60,tt=p[P],L=tt.pos.clone().addScaledVector(tt.r,B*q).addScaledVector(tt.t,x()*4);if(!ft(L))continue;L.y=Ct(tt,q,B);let Y={v:L,sc:.9+x()*1.1,rot:x()*7};At(L)&&!g.towers&&zt.push(Y)}if(lt(Gt,Kn,zt.filter((P,B)=>B%3),{parent:s}),lt(ee,Kn,zt.filter((P,B)=>!(B%3)),{parent:s}),ut&&lt(ut,xs,zt.filter((P,B)=>!(B%3)),{parent:s}),g.towers){let P=[[],[],[]],B=tt=>Math.min(...p.map((L,Y)=>Y%3?1/0:Math.hypot(L.pos.x-tt.x,L.pos.z-tt.z))),q=[];for(let tt=4;tt<y;tt+=9)for(let L of[-1,1])for(let Y of[25,48,72]){let it=p[tt],xt=Y+M()*9,_t=it.pos.clone().addScaledVector(it.r,L*xt);if(M()<.12||B(_t)<21||q.some(ne=>(ne.x-_t.x)**2+(ne.z-_t.z)**2<400))continue;_t.y=Ct(it,xt,L),q.push(_t);let Pt=Y===25?M()<.75?0:1:Math.floor(M()*3);P[Pt].push({v:_t,rot:Math.atan2(it.t.x,it.t.z),tone:Math.floor(M()*3),far:Y>60})}tx().forEach(({geo:tt,material:L,frames:Y},it)=>{lt(tt,L,P[it].filter(xt=>!xt.far)),lt(tt,L,P[it].filter(xt=>xt.far),{parent:s}),Y.forEach((xt,_t)=>lt(xt,xs,P[it].filter(Pt=>Pt.tone===_t)))})}let j=Ou[l](),ht=[];for(let P=0;P<24&&ht.length<3;P++){let B=N(.06+P%3*.3+M()*.24),q=M()<.5?1:-1,tt=p[B],L=j.off+M()*6,Y=tt.pos.clone().addScaledVector(tt.r,q*L);Y.y=Ct(tt,L,q)-.6,!(!ft(Y,j.off-12)||!At(Y)||ht.some(it=>it.v.distanceTo(Y)<250))&&ht.push({v:Y,rot:Math.atan2(-tt.r.x*q,-tt.r.z*q),sc:j.grow||1})}if(lt(j.solid,Kn,ht,{shadow:!0}),j.glow&&lt(j.glow,xs,ht),g.sea){let P=[];for(let B=10;B<y;B+=26)for(let q of[-1,1]){let tt=p[B],L=tt.pos.clone().addScaledVector(tt.r,q*(105+M()*90));L.y=g.sea.y;let Y={v:L,rot:M()*7,sc:1.2+M()*1.4};ft(L,95)&&P.push(Y)}lt(Qg(),Kn,P)}let st=[];for(let P=0;P<y;P+=2)for(let B of[-1,1]){let q=de+2.4+x()*5,tt=p[P],L=tt.pos.clone().addScaledVector(tt.r,B*q).addScaledVector(tt.t,x()*4);L.y=Ct(tt,q,B);let Y={v:L,sc:.22+x()*.3,rot:x()*7};!D(P,3)&&!K(P,B,q)&&st.push(Y)}lt(ue([[ke(.9,1.6,5),g.tuft[0],0,.7],[ke(.7,1.1,5),g.tuft[1],.7,.5]]),Kn,st,{parent:s});let mt=[],Tt=[],vt=[];for(let P=8;P<y-4;P+=15){if(D(P,2))continue;let B=p[P],q=P/15%2<1?1:-1,tt=Math.atan2(B.t.x,B.t.z)+(q>0?0:Math.PI),L=B.pos.clone().addScaledVector(B.r,q*(de+2.1));L.y=B.y-B.lift+Un(B,q*(de+1))-.1,mt.push([P,q,3]),Tt.push({v:L,rot:tt}),vt.push({v:L.clone().addScaledVector(B.r,-q*1.7).add(new Qo(0,6.35,0)),rot:tt})}lt(ue([[ie(.1,.16,6.5,6),4870236,0,3.25],[Bt(1.9,.1,.1),4870236,-.9,6.5],[Bt(.66,.12,.36),2895928,-1.7,6.46]]),Kn,Tt),lt(Bt(.5,.07,.26),nx,vt);let V=[];for(let P=0;P<=y;P+=2)for(let B of[-1,1]){let q=p[P],tt=q.pos.clone().addScaledVector(q.r,B*(de+1.04));tt.y=(P&&p[P-1].lift>q.lift?q.pos.y:q.y)+Un(q,B*(de+1))+.42,V.push({v:tt,rot:Math.atan2(q.t.x,q.t.z)})}lt(Bt(.12,1.06,.16),Nu(5660009),V);let jt=(P,B,q,tt=7.6)=>{let L=p[P],Y=new Te,it=de+1.7;mt.push([P,1,3],[P,-1,3]);for(let _t of[-it,it])Mn(.55,tt+3,.55,5857648,_t,(tt-3)/2,0,Y),Mn(1.2,.5,1.2,2764600,_t,.1,0,Y);for(let _t of[tt-.2,tt+2.1])Mn(it*2+.55,.22,.3,5857648,0,_t,.12,Y);for(let _t=-it+1.2;_t<it-1;_t+=2.4){let Pt=Mn(.12,2.6,.12,7634317,_t,tt+.95,.2,Y);Pt.rotation.z=Math.round(_t/2.4)%2?.75:-.75}let xt=gs(B,de*2-1,2.1,"#11141d","#ffffff");xt.position.set(0,tt+.95,-.14),xt.rotation.y=Math.PI,Y.add(xt),Mn(de*2-.7,.22,.12,q,0,tt+2,-.14,Y),Mn(de*2-.7,.22,.12,q,0,tt-.1,-.14,Y);for(let _t of[-6,-2,2,6]){let Pt=new re(new xn(.5,.14,.2),nx);Pt.position.set(_t,tt-.38,-.1),Y.add(Pt)}Y.position.set(L.pos.x,L.y,L.pos.z),Y.lookAt(Y.position.clone().add(L.t)),i.add(Y)};for(let P=150,B=0;P<y-60;P+=190,B++){if(p[P].lift||D(P,8)||R.some(L=>Math.abs(L-P)<30))continue;let[q,tt]=ex[B%ex.length];jt(P,q,tt)}let Ot=[],kt=[S+6,S+20,U-20,U-6];for(let P of kt)for(let B of[-1,1]){let q=p[P],tt=new Te;mt.push([P,B,8]);for(let Y=0;Y<5;Y++)Mn(1.7,1+Y*.8,14,Y%2?10134453:8555680,B*Y*1.7,(1+Y*.8)/2,0,tt);for(let Y of[-7,0,7])Mn(.22,9,.22,5857648,B*8.2,4.5,Y,tt);let L=Mn(7.6,.24,15,P<S+14?4033535:15025467,B*5,9,0,tt);L.rotation.z=B*.12,tt.position.copy(q.pos).addScaledVector(q.r,B*(de+3.6)),tt.position.y-=1,tt.rotation.y=Math.atan2(q.t.x,q.t.z),i.add(tt);for(let Y=0;Y<3;Y++)for(let it=-6;it<=6;it+=1.5){let xt=q.pos.clone().addScaledVector(q.r,B*(de+3.6+Y*2)).addScaledVector(q.t,it+f()*.5);xt.y=q.pos.y+1+Y,Ot.push({v:xt,sc:1,rot:f()*7,row:Y})}}let yt=[15025467,4033535,15906852,15922423].map(P=>ue([[Bt(.36,.48,.24),P,0,.24],[new us(.15,0),13209446,0,.64]])),ae=[];for(let P of kt)for(let B of[-1,1])for(let q=0;q<5;q++)for(let tt=-6.6;tt<=6.6;tt+=.8){if(x()<.25)continue;let L=p[P],Y=L.pos.clone().addScaledVector(L.r,B*(de+3.6+q*1.7)).addScaledVector(L.t,tt);Y.y=L.pos.y+q*.8,ae.push({v:Y,rot:Math.atan2(L.t.x,L.t.z),shirt:Math.floor(x()*4)})}yt.forEach((P,B)=>lt(P,Kn,ae.filter(q=>q.shirt===B),{parent:B<2?i:s}));let Xt=[],Yt=[];for(let P=30;P<y-30;P+=4){let B=p[P];if(Math.abs(B.curve)<.014||D(P,4))continue;let q=B.curve>0?-1:1,tt=B.pos.clone().addScaledVector(B.r,q*(de+2.4));tt.y=B.y+Un(B,q*(de+1))-.2,Xt.push({v:tt}),mt.push([P,q,3]),P%12<4&&Yt.push({i:P,outside:q})}let O=()=>{let P=new Gn(.55,.24,5,9);return P.rotateX(Math.PI/2),P};lt(ue([[O(),1513759,0,.25],[O(),15264752,0,.72],[O(),1513759,0,1.19]]),Kn,Xt,{shadow:!0});for(let{i:P,outside:B}of Yt){let q=p[P],tt=gs(q.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");tt.position.copy(q.pos).addScaledVector(q.r,B*(de+3.3)),tt.position.y+=2.2+Un(q,B*(de+1)),tt.rotation.y=Math.atan2(q.t.x,q.t.z)+Math.PI,i.add(tt)}let T=[Oi.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let P=55,B=0;P<U-10;P+=85,B++){if(D(P,6))continue;let q=p[P],tt=B%2?1:-1,L=new Te;Mn(.3,4,.3,2764600,-4,2,0,L),Mn(.3,4,.3,2764600,4,2,0,L);let Y=gs(T[B%T.length],10,2.8);Y.position.set(0,5.2,-.02),Y.rotation.y=Math.PI,L.add(Y),Mn(10.2,3,.1,2764600,0,5.2,.07,L),L.position.copy(q.pos).addScaledVector(q.r,tt*(de+7)),L.position.y-=1.2,L.lookAt(L.position.clone().add(q.t)),i.add(L),mt.push([P,tt,5])}jt(S,Oi.gameName.toUpperCase(),"#3d8bff"),R.forEach((P,B)=>jt(P,"CHECKPOINT "+(B+1),"#ff7a1a")),jt(U,"FINISH","#3d8bff");let nt=(P,B,q,tt)=>{let L=p[B];P.position.copy(L.pos).addScaledVector(L.r,q),P.position.y=Math.max(L.y,p[B+2].y)+Un(L,q)+tt,P.rotation.order="YXZ",P.rotation.set(0,Math.atan2(L.t.x,L.t.z),Math.atan(L.bank)),i.add(P)},St=new hi([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(P=>new dt(...P))),gt=[],Lt=Object.assign(new Ee({color:new Et(3528447).multiplyScalar(2.4),side:De}),{userData:{own:!0}});for(let P=0;P<9;P++){let B=N(.05+P*.105+f()*.03),q=p[B];if(q.lift||p[B+6].lift)continue;let tt=Rt(q.curve*260,-4,4),L=new Te;for(let Y=0;Y<3;Y++){let it=new re(new Lr(St),Lt);it.rotation.x=Math.PI/2,it.position.z=Y*2-2,L.add(it)}nt(L,B,tt,.12),L.userData.moving=!0,gt.push({i:B,x:L.position.x,z:L.position.z})}let Dt=[];for(let P=0;P<10;P++){let B=N(.1+P*.088+f()*.02),q=p[B];if(p.slice(B-25,B+8).some(Y=>Y.lift||Y.tunnel)||R.some(Y=>Math.abs(Y-B)<8))continue;let tt=(q.curve>0?-1:q.curve<0||f()<.5?1:-1)*(2.5+f()*3),L=new Te;for(let Y of[.65,1.3])for(let it=0;it<6;it++)Mn(.4,.42,.2,it%2?16250094:14689836,-1+it*.4,Y,0,L);for(let Y of[-1,1])Mn(.14,1.55,.14,2764600,Y,.78,.14,L),Mn(.3,.1,.8,2764600,Y,.05,.14,L),Mn(.22,.22,.22,16757279,Y,1.66,.14,L);L.position.copy(q.pos).addScaledVector(q.r,tt),L.position.y=q.y+Un(q,tt),L.rotation.y=Math.atan2(q.t.x,q.t.z),L.userData.moving=!0,i.add(L),Dt.push({i:B,x:L.position.x,z:L.position.z,y:L.position.y,off:tt,mesh:L})}return $E(i,o),{id:t,name:a,layout:c,S:p,n:y,start:S,finish:U,cps:R,pads:gt,hazards:Dt,tunnels:C,biome:g,biomeName:l,mirror:u,wet:H,beside:mt,world:i,sky:E,extra:s,slices:[...r.values()]}}var Bu=[0,45,85,125,165,205],lx=Math.PI*.75,qE=Math.PI*2.25;function zu(n){let t=1;for(;t<Bu.length&&n>=Bu[t];)t++;let e=Bu[t-1],i=Bu[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function cx(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=zu(o);r+=(h-r)*Math.min(1,l*12);let u=i/2,m=s/2,d=Math.min(i,s)/2-9,g=f=>lx+(qE-lx)*f;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(u,m,d+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let f=0;f<30;f++){let x=f/30,M=x<r;t.beginPath(),t.arc(u,m,d,g(x),g(x+.025)),t.lineWidth=9,t.strokeStyle=M?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=M?a?14:6:0,t.stroke()}t.shadowBlur=0;let _=g(r);return t.beginPath(),t.moveTo(u+Math.cos(_)*d*.68,m+Math.sin(_)*d*.68),t.lineTo(u+Math.cos(_)*(d+5),m+Math.sin(_)*(d+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var mp=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,Dl=["","Bronze","Silver","Gold"],YE=["","\u{1F949}","\u{1F948}","\u{1F947}"],ku=3528447,ZE=11889663,JE=16761375,gp={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:mp},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:n=>`${Math.round(n)} km/h`},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>`${Math.round(n)} m`}},Nl=(n,t)=>t==null||!t?0:n.medals.filter(e=>gp[n.kind].low?t<=e:t>=e).length;function hx(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(z,Z)=>[Math.sin(z)*Z,Math.cos(z)*Z],h=(z,Z,rt,J)=>Array.from({length:J},(pt,lt)=>c(Z+(rt-Z)*(lt+1)/J,z)),u=(z,Z,rt,J)=>Array.from({length:J},(pt,lt)=>c(s[z],Z+(rt-Z)*(lt+1)/J));function m(z,Z,rt){let J=[],pt=z;for(let lt=0;lt<rt;lt++){pt+=.2;let Ct=c(pt,Z);for(let ft=0;ft<40;ft++){let[At,Qt]=c(pt+t.random()*.06,Z+(lt%2?1:-1)*(12+t.random()*34));if(r(At,Qt,9)){Ct=[At,Qt];break}}J.push(Ct)}return J}let d=t.trials({arc:h,spoke:u,wild:m,ring:e,S:s,TURN:l}).map((z,Z)=>({id:`trial${Z}`,kind:"trial",...z}));for(let z of d){let[Z,rt]=z.route[0],[J,pt]=z.from,lt=Math.atan2(Z-J,rt-pt),Ct=[J,pt];t:for(let ft=0;ft<60;ft+=4)for(let At of z.open?[0,6,-6]:[i+4.5,-i-4.5]){let Qt=J-Math.sin(lt)*ft+Math.cos(lt)*At,Gt=pt-Math.cos(lt)*ft-Math.sin(lt)*At;if(r(Qt,Gt,5)){Ct=[Qt,Gt];break t}}[z.px,z.pz]=Ct,z.h=Math.atan2(Z-z.px,rt-z.pz),z.x=z.px-Math.sin(z.h)*14,z.z=z.pz-Math.cos(z.h)*14}t.zones.forEach(([z,Z,rt=e],J)=>{let[pt,lt]=c(z-34/rt,rt);d.push({id:`drift${J}`,kind:"drift",name:t.zoneNames[J],medals:t.driftMedals,from:z,to:Z,r:rt,x:pt,z:lt,h:z-34/rt+Math.PI/2});for(let Ct of[-i+.5,i-.5])o(Array.from({length:21},(ft,At)=>c(z+(Z-z)*At/20,rt+Ct)),.4,.07,ZE);for(let Ct of[z,Z])f("DRIFT ZONE",...c(Ct,rt),Ct+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((z,Z)=>{let[rt,J]=c(z.a,40);d.push({id:`trap${Z}`,kind:"trap",name:t.trapNames[Z],medals:[190,225,245],x:rt,z:J,h:z.a})});{let z=t.ramp;d.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:z.x-Math.sin(z.dir)*70,z:z.z-Math.cos(z.dir)*70,h:z.dir})}let g=z=>Object.assign(z,{userData:{own:!0}}),_=(z,Z=1)=>g(new Ee({color:new Et(z).multiplyScalar(1.6),transparent:Z<1,opacity:Z,depthWrite:Z>=1,side:De}));function f(z,Z,rt,J,pt,lt,Ct,ft){let At=new Te,Qt=t.steel,Gt=pt/2-.3;for(let ge of[-Gt,Gt]){let ut=new re(new xn(ft?.5:.16,lt,ft?.5:.16),Qt);ut.position.set(ge,lt/2,0),At.add(ut)}let ee=gs(z,pt,ft?2:1.1,"#11141d",Ct);ee.position.y=lt,ee.material.side=De,At.add(ee),At.position.set(Z,0,rt),At.rotation.y=J+Math.PI,n.add(At)}let x=new rl(3.1,4,36),M=new kn(.5,.5,26,8,1,!0),E=_(ku),v=_(ku,.2);for(let z of d)if(z.kind==="trial"){let Z=new re(x,E),rt=new re(M,v);Z.rotation.x=-Math.PI/2,Z.position.set(z.px,.08,z.pz),rt.position.set(z.px,13,z.pz),n.add(Z,rt),f("TIME TRIAL",z.px+Math.sin(z.h)*5,z.pz+Math.cos(z.h)*5,z.h,4.4,3.4,"#35d6ff")}let w=new Gn(i-.6,.26,8,40),y=new kn(.6,.6,60,8,1,!0),p=[1,.3].map((z,Z)=>{let rt=new Te,J=_(ku,z);return rt.add(new re(w,J)),Z||rt.add(new re(y,v)),rt.children[0].position.y=1.6,rt.visible=!1,rt.userData.skin=J,n.add(rt),rt});function S(){p.forEach((z,Z)=>{let rt=N&&N.route[R+Z];if(z.visible=!!rt,!rt)return;let J=N.route[R+Z-1]||[N.px,N.pz];z.position.set(rt[0],0,rt[1]),z.rotation.y=Math.atan2(rt[0]-J[0],rt[1]-J[1]),z.userData.skin.color.set(R+Z===N.route.length-1?JE:ku).multiplyScalar(1.6)})}let U=()=>{let z=Mt.get("events"+a);return z&&typeof z=="object"?z:{}},A=z=>z.kind==="trap"?Mt.get(`trap${a}${z.id.slice(4)}`):z.kind==="jump"?Mt.get("jump"+a):U()[z.id],N=null,R=0,C=0,D=null,G=0,K=null,k={};function F(){let z=Mt.get("eventWins")||{},Z=Object.fromEntries(d.map(rt=>[t.id+"/"+rt.id,Nl(rt,k[rt.id])]).filter(([rt,J])=>J>(z[rt]||0)));Object.keys(Z).length&&Mt.set("eventWins",{...z,...Z})}k=Object.fromEntries(d.map(z=>[z.id,A(z)])),F();function W(z,Z){let rt=k[z.id],J=gp[z.kind],pt=!rt||(J.low?Z<rt:Z>rt),lt=Nl(z,Z),Ct=Nl(z,rt);pt&&((z.kind==="trial"||z.kind==="drift")&&Mt.set("events"+a,{...U(),[z.id]:+Z.toFixed(2)}),k[z.id]=Z,F());let ft=lt<3?`${Dl[lt+1]} is ${J.show(z.medals[lt])}`:"";return{text:`${YE[lt]} ${J.show(Z)}${pt&&rt?"  NEW BEST":""}`.trim(),more:`${z.name}. ${lt?`${Dl[lt]} medal. `:""}${ft}`,secs:2.4,tone:lt?1040:520,medal:lt,fresh:lt>Ct}}let H=()=>{N=null,D=null,S()};return{events:d,stop:H,get target(){return N?{x:N.route[R][0],z:N.route[R][1],name:R===N.route.length-1?"Finish":`Gate ${R+1}`}:null},get line(){if(N){let z=[...N.medals].reverse().find(Z=>C<=Z);return`\u23F1\uFE0F ${mp(C)}   Gate ${R+1} of ${N.route.length}${z?`   ${Dl[N.medals.indexOf(z)+1]} ${mp(z)}`:""}`}if(D){let z=D.medals.find(Z=>G<Z);return`\u{1F300} ${Math.round(G)} points${z?`   ${Dl[D.medals.indexOf(z)+1]} ${z}`:"   Gold!"}`}return""},table:()=>d.map(z=>{let Z=k[z.id],rt=Nl(z,Z),J=gp[z.kind];return{...z,icon:J.icon,word:J.word,medal:rt,best:Z?J.show(Z):"",want:rt<3?`${Dl[rt+1]}: ${J.show(z.medals[rt])}`:"Gold won"}}),won:()=>d.filter(z=>Nl(z,k[z.id])).length,record(z,Z){let rt=d.find(pt=>pt.id===z);return W(rt,Z)},update(z,Z,rt){if(rt)return null;let J=d.find(At=>At.kind==="trial"&&Math.hypot(z.x-At.px,z.z-At.pz)<4.2)||null,pt=J&&J!==K;if(K=J,pt)return N=J,R=0,C=0,D=null,S(),{text:J.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(N){C+=Z;let[At,Qt]=N.route[R];if(Math.hypot(z.x-At,z.z-Qt)<i+1){if(R++,R<N.route.length)return S(),{tone:700+R*20};let Gt=N,ee=C;return H(),W(Gt,ee)}return C>N.medals[0]*1.6+8?(H(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let lt=Math.hypot(z.x,z.z),Ct=(Math.atan2(z.x,z.z)+l*2)%l,ft=d.find(At=>At.kind==="drift"&&Math.abs(lt-At.r)<i+6&&((Ct-At.from)%l+l)%l<At.to-At.from)||null;if(ft&&!D)return D=ft,G=0,{text:"DRIFT ZONE",more:"Stay sideways to the end",secs:1,tone:880};if(D&&ft===D)z.drifting&&!z.air&&(G+=Math.abs(Math.sin(Rt(z.lead,-1.2,1.2)))*Math.hypot(z.vx,z.vz)*Z*10);else if(D){let At=D,Qt=G;if(D=null,Qt>20)return W(At,Qt)}return null}}}var ux=3.4,KE=26,fx=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],Ji={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},jE={"Apex Annie":58,"Dusty Miles":53.5,"Backfire Bob":49},xp=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=ie(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),_p=(n,t,e)=>[[Bt(1.5,.18,.06),16774088,0,e,n],[Bt(1.5,.18,.06),16726576,0,e,-t]],QE=[()=>ue([[Bt(1.8,.62,4),16777215,0,.72],[Bt(1.6,.58,2.2),1778224,0,1.3,-.35],[Bt(1.5,.12,1.8),16777215,0,1.62,-.4],..._p(2.02,2.02,.78),...xp(.82,1.25)]),()=>ue([[Bt(1.95,1.75,4.6),16777215,0,1.4],[Bt(1.75,.62,.1),1778224,0,1.75,2.3],[Bt(1.99,.5,1),1778224,0,1.75,1.35],..._p(2.33,2.33,.8),...xp(.86,1.5)]),()=>ue([[Bt(1.9,.6,4.9),16777215,0,.85],[Bt(1.7,.75,1.6),1778224,0,1.45,.45],[Bt(1.6,.12,1.4),16777215,0,1.86,.4],[Bt(1.5,.1,1.9),2764602,0,1.17,-1.4],..._p(2.47,2.47,.9),...xp(.86,1.55)])];function dx(n,t,e){let i=Math.PI*2,s=(R,C)=>[Math.sin(R)*C,Math.cos(R)*C],r=(R,C,D)=>{let G=Math.ceil(Math.abs(D-C)*R/3);return Array.from({length:G},(K,k)=>s(C+(D-C)*k/G,R))},o=(R,C,D)=>{let G=Math.ceil(Math.abs(D-C)/3);return Array.from({length:G},(K,k)=>s(R,C+(D-C)*k/G))};function a(R){let C=R.length,D=W=>R[(W+C)%C],G=R.map((W,H)=>{let[z,Z]=D(H-1),[rt,J]=D(H+1),pt=Math.hypot(rt-z,J-Z)||1;return[W[0]-(J-Z)/pt*ux,W[1]+(rt-z)/pt*ux]});for(let W=0;W<3;W++)G=G.map((H,z)=>{let Z=[0,0];for(let rt=-3;rt<=3;rt++){let J=G[(z+rt+C)%C];Z[0]+=J[0]/7,Z[1]+=J[1]/7}return Z});let K=G.map((W,H)=>Math.hypot(G[(H+1)%C][0]-W[0],G[(H+1)%C][1]-W[1])||.01),k=G.map((W,H)=>Math.atan2(G[(H+1)%C][0]-W[0],G[(H+1)%C][1]-W[1])),F=k.map((W,H)=>Math.abs(Ie(k[(H+C-2)%C],k[(H+2)%C]))/(K[H]*4));return{pts:G,len:K,h:k,bend:F,N:C}}let l=t.spokes,c=[];for(let R of t.rings)c.push(a(r(R,0,i)),a(r(R,i,0)));l.forEach((R,C)=>{let D=l[C+1]??l[0]+i,G=[...o(R,0,t.ring),...r(t.ring,R,D),...o(D,t.ring,0)];c.push(a(G),a([...G].reverse()))});let h=t.random,u=new nn,m=21,d=QE.map(R=>{let C=new $i(R(),Kn,m/3);return C.castShadow=!0,C.frustumCulled=!1,n.add(C),C}),g=Array.from({length:m},(R,C)=>{let D=C%3,G=Math.floor(C/3),K=c[C%c.length];return d[D].setColorAt(G,new Et(fx[Math.floor(h()*fx.length)])),{kind:D,slot:G,road:K,at:h()*K.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],stuck:0,side:9}}),_=e.map((R,C)=>({rival:R,road:c[C*2%c.length],at:(C+.5)/3*c[C*2%c.length].N,v:0,top:24+C*2,x:0,z:0,h:0,size:1,knock:[0,0],stuck:0,side:9,calm:0,near:0})),f=[...g,..._],x=(R,C)=>{for(;C>0;){let D=Math.floor(R.at)%R.road.N,G=(1-R.at%1)*R.road.len[D];if(C<G){R.at+=C/R.road.len[D];break}C-=G,R.at=Math.floor(R.at)+1,R.at>=R.road.N&&(R.at-=R.road.N)}};function M(R){let{pts:C,h:D,N:G}=R.road,K=Math.floor(R.at)%G,k=R.at%1,F=C[K],W=C[(K+1)%G];R.x=Ce(F[0],W[0],k)+R.knock[0],R.z=Ce(F[1],W[1],k)+R.knock[1],R.h=D[K]+Ie(D[K],D[(K+1)%G])*k}for(let R of f)M(R);let E=(R,C)=>{let D=Math.floor(R.at),G=99;for(let K=0;K<14;K++)G=Math.min(G,Math.sqrt(C/Math.max(1e-4,R.road.bend[(D+K)%R.road.N])+K*3*14));return G},v=null,w=null,y=4,p=new Te;{let R=(G,K)=>Object.assign(new Ee({color:new Et(16761375).multiplyScalar(K),transparent:G<1,opacity:G,depthWrite:G>=1,side:De}),{userData:{own:!0}}),C=new re(new Gn(6.4,.26,8,40),R(1,1.6)),D=new re(new kn(.7,.7,70,8,1,!0),R(.22,1.4));C.position.y=1.6,D.position.y=35,p.add(C,D),p.visible=!1,n.add(p)}function S(R){let{road:C}=R,D=[],G=Math.floor(R.at),K=0;for(;D.length<Ji.rings;)K+=C.len[G%C.N],G++,K>=Ji.length*(D.length+1)/Ji.rings&&D.push({x:C.pts[G%C.N][0],z:C.pts[G%C.N][1],h:C.h[G%C.N],after:K});for(let k of D)k.after=K-k.after;v={c:R,count:3,clock:0,route:D,next:0,left:K,mine:K},U(),w={text:`DUEL: ${R.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let U=()=>{let R=v.route[v.next];p.position.set(R.x,0,R.z),p.rotation.y=R.h,p.visible=!0};function A(R){v=null,p.visible=!1,y=Ji.rest,w=R||w}function N(R,C,D){let G=v?.c===R&&v.count<=0,K=Math.sin(R.h),k=Math.cos(R.h);if(G)return Math.min(E(R,52),jE[R.rival.name]*(1-Rt((v.mine-v.left)/1400,-.05,.07)));let F=Math.min(R.top,E(R,9));if(v?.c===R)return Math.min(E(R,30),Math.max(F,Math.min(38,D)));let W=!1;for(let H of[...f,{x:C.x,z:C.z,v:D,h:C.h,me:!0}]){if(H===R||H.size<.5)continue;let z=H.x-R.x,Z=H.z-R.z,rt=z*K+Z*k;if(rt<0||rt>KE||Math.abs(z*k-Z*K)>2.3)continue;let J=Math.cos(Ie(R.h,H.h));!H.me&&J<.4||(F=Math.min(F,Math.max(0,H.v*J)+Math.max(0,rt-8)*.9),H.me&&rt<12&&D<3&&(W=!0))}return R.blocked=W,F}return{solids:(R,C)=>f.filter(D=>D.size>.9&&Math.abs(D.x-R)<14&&Math.abs(D.z-C)<14).map(D=>({x:D.x,z:D.z,r:1.15,car:D})),bump(R,C,D){R.knock[0]=Rt(R.knock[0]-C*.9,-2,2),R.knock[1]=Rt(R.knock[1]-D*.9,-2,2),R.calm||(R.v*=.7),R.calm=2},get target(){if(!v)return null;let{x:R,z:C}=v.route[v.next];return{x:R,z:C,name:v.next===Ji.rings-1?"Finish":`Ring ${v.next+1}`}},get line(){if(!v)return"";if(v.count>0)return`\u{1F3C1} Duel with ${v.c.rival.name}`;let R=Math.round(v.left-v.mine);return`\u{1F3C1} ${Math.round(v.mine)} m to go, ${R<0?"behind":"ahead"} by ${Math.abs(R)} m`},get busy(){return!!v||y>Ji.rest-3},get duel(){return v},cars:g,cruisers:_,get dots(){return e[0].car.visible?_.map(R=>({x:R.x,z:R.z,paint:R.rival.paint})):[]},get heard(){return f.filter(R=>R.size>.5)},stop:()=>{v&&A({text:"",more:"Duel called off",tone:300})},summon(R,C){let D=_[R],G=0,K=1e9;return D.road.pts.forEach((k,F)=>{let W=(k[0]-C.x)**2+(k[1]-C.z)**2;W<K&&(K=W,G=F)}),D.at=G,M(D),y=0,D},update(R,C,D){let G=Math.hypot(R.vx,R.vz),K=Math.sin(R.h),k=Math.cos(R.h),F=!1;for(let H of f){let z=H.x-R.x,Z=H.z-R.z;if(Math.abs(z)>20||Math.abs(Z)>20||H.size<.9){H.side=9;continue}let rt=z*K+Z*k,J=Math.abs(z*k-Z*K);H.side>0&&H.side<9&&rt<=0&&J<3.5&&J>1.9&&!H.calm&&G>27&&G-H.v*Math.cos(Ie(R.h,H.h))>14&&(F=!0),H.side=rt>0?Math.min(8,rt):0,rt<0&&(H.side=-1)}if(v){let H=v,z=Math.ceil(H.count);if(gate=H.route[H.next],off=Math.hypot(R.x-gate.x,R.z-gate.z),H.mine=off+gate.after,H.count>0)H.count-=C,H.count<=0?w={text:"GO",secs:.8,tone:990}:Math.ceil(H.count)<z&&(w={text:String(Math.ceil(H.count)),secs:.8,tone:440});else{H.clock+=C;let Z=H.c.rival.name;off<Ji.reach&&H.next<Ji.rings-1?(H.next++,U(),w={tone:700+H.next*60}):off<Ji.reach?A({text:"YOU WIN!",more:`You beat ${Z} by ${Math.max(1,Math.round(H.left))} m`,secs:2.2,tone:1040,won:!0}):H.left<=0?A({text:`${Z.toUpperCase()} WINS`,more:`You were ${Math.round(H.mine)} m away. Catch them again for another go.`,secs:2.2,tone:330}):(off>700||H.clock>90)&&A({text:"",more:`${Z} drove off`,tone:300})}}else if(D){y=Math.max(0,y-C);for(let H of _){let z=Math.hypot(H.x-R.x,H.z-R.z);if(H.near=!y&&H.size>.9&&z<Ji.near&&G>9&&Math.abs(Ie(H.h,R.h))<1?H.near+C:0,H.near>Ji.wait){H.near=0,S(H);break}}}let W=w;return w=null,W||(F?{near:!0}:null)},frame(R,C,D,G,K){let k=Math.hypot(R.vx,R.vz);for(let F of f){let W=D(F)&&!(G&&F.slot>3),H=Math.hypot(F.x-R.x,F.z-R.z);W&&F.size<.05&&H<60&&C||(F.size=Rt(F.size+(W?1:-1)*C*3,0,1));let z=N(F,R,k),Z=v?.c===F&&v.count<=0;F.calm=Math.max(0,(F.calm||0)-C);let rt=F.calm&&!Z?Math.min(z,3):z;F.push=Rt((rt-F.v)*3,-24,Z?19:6),F.v=Math.max(0,F.v+F.push*C),x(F,F.v*C),Z&&(v.left-=F.v*C);for(let ft of[0,1])F.knock[ft]*=Math.exp(-C*.9);let J=F.h;if(M(F),F.turn=C?Ie(J,F.h)/C:0,F.blocked&&H<14?(F.stuck+=C,F.stuck>1.6&&(F.stuck=-5,K())):F.stuck>0?F.stuck=0:F.stuck=Math.min(0,F.stuck+C),!F.rival){u.position.set(F.x,0,F.z),u.rotation.set(0,F.h,0),u.scale.setScalar(Math.max(.001,F.size)),u.updateMatrix(),d[F.kind].setMatrixAt(F.slot,u.matrix);continue}let{car:pt}=F.rival,lt=pt.userData;pt.visible=F.size>.02,pt.position.set(F.x,0,F.z),pt.scale.setScalar(Math.max(.02,F.size)),pt.rotation.set(0,F.h,0),F.rival.v=F.v,lt.body.rotation.z=Rt(F.v*F.turn/42,-1,1)*.085,lt.body.rotation.x=-Rt(F.push/36,-1,1)*.065;let Ct=F.push<-7;lt.halo.visible=Ct,lt.brake.emissiveIntensity=Ct?3.4:2;for(let ft of lt.wheels)ft.spin.rotation.x+=F.v*C/.52,ft.front&&(ft.hub.rotation.y=Rt(F.turn*.5,-.4,.4));for(let ft of lt.flames)ft.visible=Z&&F.push>5,ft.visible&&ft.scale.set(1,1,.7+Math.random()*.5)}for(let F of d)F.instanceMatrix.needsUpdate=!0;p.children[0].rotation.y+=C*.8}}}var _s=520,mi=300,gr=7,Ul=160,ks=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),Fl={roam:{names:["woods","desert","highlands"],sky:()=>qe.desert,seed:"free-roam",save:"",rings:[mi],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...qe.coast,peak:qe.volcano.peak}),seed:"isles",save:"-isles",rings:[mi,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:qe.coast.sea.color}},Hu=16761375,Gu=Math.PI*2/3,tw={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[37,30,26]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[41,33,28]}],zones:[0,1,2].map(n=>[n*Gu+.38,n*Gu+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[47,38,33]}],zones:[0,1,2].map(n=>[n*Gu+.38,n*Gu+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]}},ew=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),Ol=(n,t)=>Math.floor(ew(n,t)/(Math.PI*2/3))%3;function nw(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of ks){let a=Rt(t*Math.sin(o)+e*Math.cos(o),0,mi),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var iw=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=ks[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),Fn={len:16,width:10,high:3,soft:2.5};function sw(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>Fn.len+Fn.soft||a>Fn.width/2+Fn.soft)continue;let l=o<=Fn.len?o/Fn.len:1-(o-Fn.len)/Fn.soft;return Fn.high*l*Rt((Fn.width/2+Fn.soft-a)/Fn.soft,0,1)}return 0}function px(n,t,e="roam",i=()=>{},s=[]){pp(n,t);let r=Fl[e]||Fl.roam,o=r.names,a=iw(r),l=r.save,c=(j,ht)=>nw(r.rings,j,ht),h=(j,ht)=>sw(a,j,ht),u=ks[r.lake.region]+r.lake.turn,m={x:Math.sin(u)*r.lake.far,z:Math.cos(u)*r.lake.far,r:r.lake.r},d=new Te,g=new Te;d.add(g),n.add(d);let _=dn(Nn(r.seed)),f=r.sky(),x=dp(f,dn(5));n.add(x),n.fog=new Rr(f.fog,.0023);let M=j=>Object.assign(j,{userData:{own:!0}}),E=(j,ht,st=!1)=>{let mt=new re(j,ht);return mt.receiveShadow=st,d.add(mt),mt},v=(j,ht,st,mt)=>{let Tt=new _e;return Tt.setAttribute("position",new qt(j,3)),Tt.setAttribute("color",new qt(ht,3)),st&&Tt.setAttribute("uv",new qt(st,2)),Tt.computeVertexNormals(),E(Tt,M(new fi({vertexColors:!0,side:De,map:mt||null})),!0)};{let j=[],ht=[],st=o.map(Ot=>new Et(qe[Ot].ground)),mt=new Et,Tt=180,vt=[0,40,90,150,220,290,360,440,530,r.sea?560:720],V=Ot=>{let kt=(Ot/(Math.PI*2/3)%3+3)%3,yt=Math.floor(kt),ae=kt-yt;return mt.copy(st[yt]),ae<.06?mt.lerp(st[(yt+2)%3],.5-ae/.12):ae>.94&&mt.lerp(st[(yt+1)%3],.5-(1-ae)/.12),[mt.r,mt.g,mt.b]},jt=(Ot,kt)=>[Math.sin(Ot)*kt,-.02,Math.cos(Ot)*kt];for(let Ot=0;Ot<Tt;Ot++){let kt=Ot/Tt*Math.PI*2,yt=(Ot+1)/Tt*Math.PI*2;for(let ae=0;ae<vt.length-1;ae++)for(let[Xt,Yt]of[[kt,vt[ae]],[yt,vt[ae+1]],[yt,vt[ae]],[kt,vt[ae]],[kt,vt[ae+1]],[yt,vt[ae+1]]])j.push(...jt(Xt,Yt)),ht.push(...V(Xt))}if(v(j,ht),r.sea){let Ot=E(new ar(3e3,40),M(new Dr({color:r.sea,specular:16771520,shininess:38})));Ot.rotation.x=-Math.PI/2,Ot.position.y=-1.2}}let w=(j,ht,st,mt,Tt)=>{let vt=[],V=[],jt=[],Ot=new Et(mt),kt=0;for(let yt=0;yt<j.length-1;yt++){let[ae,Xt]=j[yt],[Yt,O]=j[yt+1],T=Math.hypot(Yt-ae,O-Xt),nt=(O-Xt)/T*ht,St=-(Yt-ae)/T*ht;for(let[gt,Lt,Dt,P]of[[ae+nt,Xt+St,0,kt],[ae-nt,Xt-St,1,kt],[Yt-nt,O-St,1,kt+T],[ae+nt,Xt+St,0,kt],[Yt-nt,O-St,1,kt+T],[Yt+nt,O+St,0,kt+T]])vt.push(gt,st,Lt),V.push(Ot.r,Ot.g,Ot.b),jt.push(Dt,P/16);kt+=T}v(vt,V,jt,Tt)},y=r.rings.map(j=>Array.from({length:145},(ht,st)=>[Math.sin(st/144*Math.PI*2)*j,Math.cos(st/144*Math.PI*2)*j])),p=[...y,...ks.map(j=>[[0,0],[Math.sin(j)*mi,Math.cos(j)*mi]])];p.forEach((j,ht)=>{if(w(j,gr,.02+ht*.002,5858432,zs),ht>=y.length)for(let st=14;st<mi-14;st+=9){let[mt,Tt]=j[1],vt=st/mi,V=(st+4)/mi;w([[mt*vt,Tt*vt],[mt*V,Tt*V]],.16,.05,16774872)}});for(let j of y)w(j,.16,.05,16774872);let S=E(new ar(m.r,48),M(new ui({color:r.lake.color||qe[r.lake.place].patch,roughness:.15,metalness:.4})),!0);S.rotation.x=-Math.PI/2,S.position.set(m.x,.04,m.z);let U=new Map,A=new Map,N=new nn,R=(j,ht,st)=>Math.floor(j/st)+","+Math.floor(ht/st),C=(j,ht,st)=>{let mt=(st===g?"x":"w")+R(j,ht,Ul);if(!U.has(mt)){let Tt=new Te;Tt.userData={x:(Math.floor(j/Ul)+.5)*Ul,z:(Math.floor(ht/Ul)+.5)*Ul},st.add(Tt),U.set(mt,Tt)}return U.get(mt)},D=(j,ht,{parent:st=d,shadow:mt=!1,material:Tt=Kn}={})=>{let vt=new Map;for(let V of ht){let jt=C(V.x,V.z,st);vt.has(jt)||vt.set(jt,[]),vt.get(jt).push(V)}for(let[V,jt]of vt){let Ot=new $i(j,Tt,jt.length);jt.forEach((kt,yt)=>{N.position.set(kt.x,0,kt.z),N.rotation.set(0,kt.rot||0,0),N.scale.setScalar(kt.sc||1),N.updateMatrix(),Ot.setMatrixAt(yt,N.matrix)}),Ot.castShadow=mt,Ot.computeBoundingSphere(),V.add(Ot)}},G=o.map(()=>[[],[],[],[]]),K=o.map(j=>qe[j].thick),k=(j,ht)=>a.some(st=>Math.hypot(j-st.x-Math.sin(st.dir)*24,ht-st.z-Math.cos(st.dir)*24)<52);for(let j=-_s;j<_s;j+=21)for(let ht=-_s;ht<_s;ht+=21){let st=j+_()*17,mt=ht+_()*17,Tt=Math.hypot(st,mt),vt=_(),V=.7+_()*.7,jt=_()*7;if(Tt>_s-8||Tt<36||c(st,mt).d<gr+7||Math.hypot(st-m.x,mt-m.z)<m.r+5||k(st,mt)||vt<.3)continue;let Ot=Ol(st,mt),kt=vt<.55?3:vt<.72?0:vt<.88?1:2;if(G[Ot][kt].push({x:st,z:mt,sc:V,rot:jt}),kt===3)continue;let yt=R(st,mt,20);A.has(yt)||A.set(yt,[]),A.get(yt).push({x:st,z:mt,r:K[Ot][kt]*V})}o.forEach((j,ht)=>{let[st,mt,Tt,vt,V]=Fu[j](),jt=G[ht][3].filter(kt=>Math.hypot(kt.x,kt.z)<mi),Ot=G[ht][3].filter(kt=>Math.hypot(kt.x,kt.z)>=mi);for(let kt of jt){let yt=R(kt.x,kt.z,20);A.has(yt)||A.set(yt,[]),A.get(yt).push({x:kt.x,z:kt.z,r:K[ht][0]*kt.sc})}D(st,[...G[ht][0],...jt],{shadow:!0}),D(st,Ot,{parent:g}),D(mt,G[ht][1],{shadow:!0}),D(Tt,G[ht][2]),vt&&D(vt,G[ht][1],{material:xs}),V&&D(V,G[ht][2],{material:xs})});let F=Array.from({length:360},(j,ht)=>({x:Math.sin(ht/360*Math.PI*2)*(_s+2),z:Math.cos(ht/360*Math.PI*2)*(_s+2),rot:ht/360*Math.PI*2}));D(ue([[Bt(.4,1.4,.4),14689836,0,.7],[Bt(9,.2,.1),16250094,0,1]]),F);for(let j of a){let ht=Fn.width+Fn.soft*2,st=Fn.len+Fn.soft,mt=new Ei(ht,st,Math.round(ht/1.25),Math.round(st/1.25)).toNonIndexed(),Tt=mt.attributes.position,vt=[];for(let V=0;V<Tt.count;V++){let jt=Tt.getX(V),Ot=Tt.getY(V)+st/2,kt=j.x+Math.sin(j.dir)*Ot+Math.cos(j.dir)*jt,yt=j.z+Math.cos(j.dir)*Ot-Math.sin(j.dir)*jt;Tt.setXYZ(V,kt,h(kt,yt)+.06,yt);let ae=new Et(Math.abs(jt)>Fn.width/2||Ot>Fn.len?16742938:4033535);vt.push(ae.r,ae.g,ae.b)}mt.setAttribute("color",new qt(vt,3)),mt.computeVertexNormals(),E(mt,M(new fi({vertexColors:!0,side:De})),!0)}let W=ks.map((j,ht)=>{let st=new Te,mt=185;for(let vt of[-gr-1.2,gr+1.2]){let V=new re(new xn(.6,8,.6),Gr);V.position.set(vt,4,0),st.add(V)}let Tt=gs("SPEED TRAP",gr*2+3,2.2,"#11141d","#ffd21f");return Tt.position.y=8,Tt.material.side=De,st.add(Tt),st.position.set(Math.sin(j)*mt,0,Math.cos(j)*mt),st.rotation.y=j+Math.PI,d.add(st),{k:ht,a:j,far:mt}}),H=new Set((Mt.get("wheels"+l)||[]).filter(j=>Number.isInteger(j))),z=[];for(let[j,ht]of ks.entries()){z.push([Math.sin(ht)*80,Math.cos(ht)*80,1.3],[Math.sin(ht)*265,Math.cos(ht)*265,1.3]);let st=ht+Math.PI/3;z.push([Math.sin(st)*mi,Math.cos(st)*mi,1.3]);let mt=a[j*r.ramps.length];z.push([mt.x+Math.sin(mt.dir)*30,mt.z+Math.cos(mt.dir)*30,3.6])}for(z.push([m.x,m.z,1.3]);z.length<24;){let j=_()*Math.PI*2,ht=90+_()*(_s-140),st=Math.sin(j)*ht,mt=Math.cos(j)*ht;c(st,mt).d>25&&!k(st,mt)&&!(A.get(R(st,mt,20))||[]).some(Tt=>Math.hypot(Tt.x-st,Tt.z-mt)<Tt.r+4)&&z.push([st,mt,1.3])}o.forEach((j,ht)=>{let st=Ou[j]();for(let mt=0;mt<200;mt++){let Tt=ks[ht]+(_()-.5)*1.7,vt=70+_()*190,V=Math.sin(Tt)*vt,jt=Math.cos(Tt)*vt,Ot=c(V,jt),kt=Ot.d>24&&!k(V,jt)&&Math.hypot(V-m.x,jt-m.z)>m.r+14&&!z.some(([Xt,Yt])=>Math.hypot(Xt-V,Yt-jt)<18);for(let Xt=-1;Xt<=1&&kt;Xt++)for(let Yt=-1;Yt<=1;Yt++)(A.get(R(V+Xt*20,jt+Yt*20,20))||[]).some(O=>Math.hypot(O.x-V,O.z-jt)<9+O.r)&&(kt=!1);if(!kt&&mt<199)continue;let yt=[{x:V,z:jt,rot:Math.atan2(Ot.x-V,Ot.z-jt)}];D(st.solid,yt,{shadow:!0}),st.glow&&D(st.glow,yt,{material:xs});let ae=R(V,jt,20);A.has(ae)||A.set(ae,[]),A.get(ae).push({x:V,z:jt,r:5});break}});let Z=new kn(.35,.35,30,8,1,!0),rt=ue([[new Gn(.8,.22,8,20),Hu],[new Hn(.22,8,6),Hu],...[0,1,2,3,4].map(j=>{let ht=j/5*Math.PI*2,st=Bt(.14,.75,.14);return st.rotateZ(ht),[st,Hu,-Math.sin(ht)*.38,Math.cos(ht)*.38]})]),J=M(new Ee({color:new Et(1.8,1.8,1.8),vertexColors:!0})),pt=M(new Ee({color:Hu,transparent:!0,opacity:.22,depthWrite:!1,blending:Zn,side:De})),lt=z.map(([j,ht,st],mt)=>{let Tt=new Te,vt=new re(rt.clone(),J),V=new re(Z,pt);return vt.position.y=st,V.position.y=st+17,Tt.add(vt,V),Tt.position.set(j,0,ht),Tt.visible=!H.has(mt),d.add(Tt),{n:mt,x:j,y:st,z:ht,group:Tt,spinner:vt}});rt.dispose();let Ct=(j,ht,st)=>{if(Math.hypot(j,ht)>_s-12||k(j,ht))return!1;for(let mt=-1;mt<=1;mt++)for(let Tt=-1;Tt<=1;Tt++)if((A.get(R(j+mt*20,ht+Tt*20,20))||[]).some(vt=>Math.hypot(vt.x-j,vt.z-ht)<vt.r+st))return!1;return!0},ft=hx(d,{...tw[Fl[e]?e:"roam"],id:Fl[e]?e:"roam",ring:mi,half:gr,spokes:ks,free:Ct,pave:w,steel:Gr,save:l,random:dn(Nn(r.seed+" events")),traps:W,ramp:a[0],driftMedals:[120,260,400],jumpMedals:[35,50,65]}),At=dx(d,{rings:r.rings,ring:mi,spokes:ks,random:dn(Nn(r.seed+" traffic"))},s),Qt={pos:new $,t:new $(0,0,1),r:new $(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},Gt={...f},ee=new Et,ge=0,ut=null,wt=null,It=0,zt=null;return{id:Fl[e]?e:"roam",roam:!0,S:[Qt],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:Gt,biomeName:o[0],placeAt:j=>o[Ol(j.x,j.z)],world:d,sky:x,extra:g,wheels:lt,found:H,roads:p,lake:m,edge:_s,heightAt:h,events:ft,traffic:At,count:()=>`${H.size}/${lt.length} wheels, ${ft.won()}/${ft.events.length} events`,surface(j){ge=Ol(j.x,j.z);let ht=Math.hypot(j.x-m.x,j.z-m.z)<m.r,st=qe[o[ge]];Qt.patch=ht||c(j.x,j.z).d>gr+.5&&Math.hypot(j.x,j.z)>18,Gt.grip=ht?r.lake.grip:st.patchName==="ice"?4.2:st.grip,Gt.patchName=ht?r.lake.word:st.patchName==="ice"?"snow":st.patchName,Gt.dust=st.dust},near(j,ht){let st=[],mt=Math.floor(j/20),Tt=Math.floor(ht/20);for(let vt=-1;vt<=1;vt++)for(let V=-1;V<=1;V++){let jt=A.get(`${mt+vt},${Tt+V}`);jt&&st.push(...jt)}return st.push(...At.solids(j,ht)),st},nearestRoad:(j,ht)=>c(j,ht),update(j,ht){let st=ft.update(j,ht,At.busy),mt=At.update(j,ht,!ft.line);st=st||mt;for(let vt of lt)!H.has(vt.n)&&Math.hypot(vt.x-j.x,vt.z-j.z)<3.2&&Math.abs(j.y+1-vt.y)<3&&(H.add(vt.n),Mt.set("wheels"+l,[...H]),vt.group.visible=!1,st={text:H.size===lt.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${H.size}/${lt.length}`,secs:2,tone:880});let Tt=Math.round(Math.hypot(j.vx,j.vz)*3.6);for(let vt of W){let V=j.x*Math.sin(vt.a)+j.z*Math.cos(vt.a),jt=Math.abs(j.x*Math.cos(vt.a)-j.z*Math.sin(vt.a));if(ut&&jt<gr+1&&(ut[vt.k]-vt.far)*(V-vt.far)<0&&Tt>40){let Ot=Mt.get("trap"+l+vt.k)||0;Tt>Ot&&Mt.set("trap"+l+vt.k,Tt),st=ft.record("trap"+vt.k,Tt)}}if(ut=W.map(vt=>j.x*Math.sin(vt.a)+j.z*Math.cos(vt.a)),j.air&&!wt&&(wt={x:j.x,z:j.z,t:0}),wt&&j.air&&(wt.t+=ht),wt&&!j.air){let vt=Math.round(Math.hypot(j.x-wt.x,j.z-wt.z));if(wt.t>.45&&vt>=5){let V=Mt.get("jump"+l)||0;vt>V&&Mt.set("jump"+l,vt),st=ft.record("jump",vt)}wt=null}return st},moved(){ut=null,wt=null,ft.stop(),At.stop()},frame(j,ht,st,mt,Tt){At.frame(j,ht,()=>!st&&!ft.target,mt,Tt),It+=ht;let vt=qe[o[Ol(j.x,j.z)]].air;vt!==zt&&(zt=vt,i(vt));for(let V of lt)V.spinner.rotation.y=It*2+V.n;for(let V of U.values())V.visible=Math.hypot(V.userData.x-j.x,V.userData.z-j.z)<430;n.fog.color.lerp(ee.set(qe[o[Ol(j.x,j.z)]].fog),Math.min(1,ht*1.5))}}}var rw="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",mx=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>rw[n%32]).join(""),yp=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,vp=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],Bl="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?s?|practice-[a-z0-9]{1,8}",NR=new RegExp(`^(?:roam|roam-isles|${Bl})$`);var Vr=40,ow=.045;function gx(n,t,e){let i=new Map,s=new $;function r(l){let c=document.createElement("div"),h=document.createElement("i"),u=document.createElement("span");c.className="tag",c.append(h,u),e.append(c);let m=new Float32Array(Vr*12),d=new Float32Array(Vr*16),g=[];for(let M=0;M<Vr-1;M++)for(let E of[0,2]){let v=M*4+E;g.push(v,v+1,v+5,v,v+5,v+4)}let _=new _e;_.setIndex(g),_.setAttribute("position",new Qe(m,3)),_.setAttribute("color",new Qe(d,4));let f=new re(_,new Ee({vertexColors:!0,transparent:!0,depthWrite:!1,side:De,fog:!1}));f.frustumCulled=!1,n.add(f);let x={tag:c,dot:h,text:u,ribbon:f,geo:_,pos:m,col:d,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let u=l.trail.at(-1);u&&Math.hypot(u.x-c.x,u.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=ow,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>Vr-1&&l.trail.shift());let m=[...l.trail,c],d=new Et(c.colour);for(let g=0;g<Vr;g++){let _=m[Math.max(0,g-(Vr-m.length))],f=Rt((g-(Vr-m.length))/m.length,0,1),x=2.2,M=_.x-Math.sin(_.h)*x,E=_.z-Math.cos(_.h)*x,v=.3+f*.55,w=Math.cos(_.h)*v,y=-Math.sin(_.h)*v;l.pos.set([M-w,_.y+.75,E-y,M+w,_.y+.75,E+y,M,_.y+.45,E,M,_.y+1.15,E],g*12);for(let p=0;p<4;p++)l.col.set([d.r,d.g,d.b,f*.8],(g*4+p)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let m of i.keys())l.some(d=>d.id===m)||o(m);if(!l.length)return;t.updateMatrixWorld();let u=Math.tan(t.fov*Math.PI/360);for(let m of l){let d=i.get(m.id)||r(m.id);a(d,m,h),s.set(m.x,m.y+2.7,m.z).applyMatrix4(t.matrixWorldInverse);let g=s.z>-1,_=Math.max(1,Math.abs(s.z)),f=s.x/(_*u*t.aspect),x=g?-1:s.y/(_*u),M=g?"\u25BC ":f<-.92?"\u25C0 ":f>.92?"\u25B6 ":"";f=Rt(f,-.86,.86),x=Rt(x,-.62,.7),d.tag.style.transform=`translate(-50%,-100%) translate(${((f+1)/2*innerWidth).toFixed(1)}px,${((1-x)/2*innerHeight).toFixed(1)}px)`;let E=Math.hypot(m.x-c.x,m.z-c.z),v=`${M}${m.name} ${E<100?Math.round(E):Math.round(E/10)*10} m`;v!==d.said&&(d.said=v,d.text.textContent=v),d.dot.style.background=m.colour,d.tag.style.opacity=E<9&&!M?.35:1}}}}var xx="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",_x=280,Hs={go:.15,side:.25,turn:.06,high:.3};function Mp(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(_x,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),u=n[Math.floor(h)],m=n[Math.min(n.length-1,Math.floor(h)+1)],d=h%1,g=Ce(u[0],m[0],d),_=Ce(u[1],m[1],d),f=Ce(u[2],m[2],d),x=u[3]+Ie(u[3],m[3])*d,M=1/0,E=o;for(let N=Math.max(0,o-10);N<=Math.min(i.length-1,o+45);N++){let R=(i[N].pos.x-g)**2+(i[N].pos.z-f)**2;R<M&&(M=R,E=N)}o=E;let v=i[o],w=g-v.pos.x,y=f-v.pos.z,p=w*v.r.x+y*v.r.z,S=Rt(Math.round(((o-s)*sn+w*v.t.x+y*v.t.z-a)/Hs.go),0,255);a+=S*Hs.go;let U=_-v.pos.y-Un(v,p)-(w*v.t.x+y*v.t.z)*aw(i,o),A=S*65536+Rt(Math.round(p/Hs.side)+32,0,63)*1024+Rt(Math.round(Ie(Math.atan2(v.t.x,v.t.z),x)/Hs.turn)+16,0,31)*32+Rt(Math.round(U/Hs.high),0,31);for(let N of[262144,4096,64,1])l+=xx[Math.floor(A/N)%64]}return l}var aw=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/sn:0;function Sp(n,t,e){if(n.length%4||n.length<40||n.length>_x*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,u)=>h*64+xx.indexOf(u),0);o+=Math.floor(c/65536)*Hs.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*Hs.side,turn:(Math.floor(c/32)%32-16)*Hs.turn,high:c%32*Hs.high})}let a=(l,c,h)=>{let[u,m,d,g]=[c-1,c,c+1,c+2].map(_=>r[Rt(_,0,r.length-1)][l]);return m+.5*h*(d-u+h*(2*u-5*m+4*d-g+h*(3*(m-d)+g-u)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),u=Math.floor(h),m=h-u,d=Rt(s+a("gone",u,m)/sn,0,i.length-1.001),g=Math.floor(d),_=d-g,f=i[g],x=i[g+1],M=Rt(a("side",u,m),-8,8),E=Math.atan2(f.t.x,f.t.z),v=w=>Ce(f.pos[w]+f.r[w]*M,x.pos[w]+x.r[w]*M,_);return[v("x"),Ce(f.pos.y,x.pos.y,_)+Un(f,M)+Math.max(0,Ce(r[u].high,r[u+1].high,m)),v("z"),E+Ie(E,Math.atan2(x.t.x,x.t.z))*_+Ce(r[u].turn,r[u+1].turn,m)]})}var lw=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = min( outgoingLight, vec3( 1.5 ) );
#include <opaque_fragment>`)},$u=n=>Object.assign(new ol(n),{onBeforeCompile:lw}),cw=(n,t)=>new Ee({color:new Et(n).multiplyScalar(t)}),yx=$u({color:857638,metalness:.7,roughness:.06,clearcoat:1}),Vu=$u({color:14278374,metalness:1,roughness:.18}),hw=new ui({color:1316379,metalness:.2,roughness:.6}),uw=new ui({color:1052948,roughness:.85}),fw=cw(16773583,2.3),dw=new ui({color:14100014,roughness:.4});function Wu(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],u=Tu.clamp((t-r)/(a-r),0,1),m=a-r,d=(l-s)/Math.max(.001,a-i)*m,g=(h-o)/Math.max(.001,c-r)*m,_=u*u,f=_*u;return(2*f-3*_+1)*o+(f-2*_+u)*d+(-2*f+3*_)*l+(f-_)*g}}var Pe=-2.16,ln=2.3,Sx={Comet:{width:[[Pe,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[ln,.8]],shoulder:[[Pe,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[ln,.47]],deck:[[Pe,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[ln,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Pe,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[ln,.96]],shoulder:[[Pe,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[ln,.72]],deck:[[Pe,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[ln,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Pe,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[ln,.6]],shoulder:[[Pe,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[ln,.4]],deck:[[Pe,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[ln,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Pe,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[ln,1]],shoulder:[[Pe,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[ln,.8]],deck:[[Pe,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[ln,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Pe,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[ln,.72]],shoulder:[[Pe,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[ln,.52]],deck:[[Pe,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[ln,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9}},pw=n=>({width:Wu(n.width),shoulder:Wu(n.shoulder),deck:Wu(n.deck)}),Wr=.46,Xu=[[1.36,.99],[-1.32,1.05]];function mw(n){let t=.32;for(let[e]of Xu){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,Wr+Math.sqrt(s*s-i*i)))}return t}function gw({width:n,shoulder:t,deck:e},i){let s=n(i),r=mw(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function ta(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((u,m)=>{for(let d=e;d<=i;d++)r.push(n[m][d][0]*c,n[m][d][1],u)});for(let u=0;u<t.length-1;u++)if(s((t[u]+t[u+1])/2))for(let m=0;m<a-1;m++){let d=h+u*a+m,g=d+1,_=d+a,f=_+1;c>0?o.push(d,g,_,g,f,_):o.push(d,_,g,g,_,f)}}let l=new _e;return l.setAttribute("position",new qt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function vx(n,t,e){let i=new hi([...n.map(([r,o])=>new dt(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new dt(-r,o))]),s=new Lr(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function Mx(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new Fe().compose(new $(i,s,r),new Ui().setFromEuler(new vi(o,a,l)),new $(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,jo(e)]))}}}var Me=(n,t,e)=>new xn(n,t,e),Gs=(n,t,e=16,i=n)=>new kn(n,i,t,e),xw={};function _w(n){let t=Sx[n],e=pw(t),{width:i,deck:s}=e,r=Mx(),o=[];for(let y=0;y<=72;y++)o.push(Pe+(ln-Pe)*y/72);let a=o.map(y=>gw(e,y));r.add("trim",ta(a,o,0,3)),r.add("paint",ta(a,o,3,9)),r.add("paint",vx(a[0],Pe,!1)),r.add("paint",vx(a.at(-1),ln,!0));let l=Wu(t.roof),c=[];for(let y=0;y<=40;y++)c.push(t.from+(t.front-t.from)*y/40);let h=c.map(y=>{let p=l(y),S=s(y)-.02,U=Math.max(0,p-S),A=Math.min(1,U/.5);return[[.86-.06*A,S],[.84-.26*A,S+U*.9],[(.84-.26*A)*.86,S+U*.975],[0,S+U]]});r.add("glass",ta(h,c,0,1)),r.add("paint",ta(h,c,1,2));let u=t.front-.72;r.add("paint",ta(h,c,2,3,y=>y>t.glassTail&&y<u)),r.add("glass",ta(h,c,2,3,y=>y<=t.glassTail||y>=u));for(let y of[-1,1]){let p=Math.max(t.glassTail+.1,-.62),S=s(p);r.add("paint",Me(.05,l(p)-S,.11),y*.71,(l(p)+S)/2-.02,p,0,0,y*.42);for(let U of[-.62,.62])r.add("trim",Me(.012,.42,.018),y*(i(U)+.003),.66,U,0,0,y*-.04);r.add("chrome",Me(.03,.03,.16),y*(i(-.42)+.005),.78,-.42)}let m=i(2.2),d=s(ln)-.43;if(r.add("trim",Me(m*1.85,.05,.24),0,.29,2.2),r.add("trim",Me(m*1.1,.1+d*.7,.05),0,.38+d*.3,2.31),n==="Badger"||n==="Thumper"){r.add("trim",Me(m*1.8,.2,.04),0,s(ln)-.13,2.3);for(let y of n==="Badger"?[-.62,.62]:[-.76,-.5,.5,.76])r.add("chrome",Gs(.115,.05,18),y,s(ln)-.13,2.32,Math.PI/2),r.add("head",Gs(.09,.05,18),y,s(ln)-.13,2.335,Math.PI/2);for(let y of[-.2,-.13,-.06])r.add("chrome",Me(.74,.014,.03),0,s(ln)+y,2.325)}else if(n==="Wisp")r.add("head",Me(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let y of[-.54,.54])r.add("trim",Me(.56,.04,.24),y*m/.85,s(2.04)+.012,2.04,.36,y>0?.14:-.14),r.add("head",Me(.46,.045,.085),y*m/.85,s(2.07)+.032,2.07,.36,y>0?.14:-.14);for(let y of[-1,1]){if(r.add("trim",Me(.12,.1,1.5),y*1,.33,0),n==="Comet"||n==="Arrow")for(let U=0;U<3;U++)r.add("trim",Me(.05,.035,.5),y*(i(-.9)-.06+U*.012),.56+U*.085,-.9,.12);let p=s(t.front-.28)+.1,S=i(t.front-.28);r.add("trim",Me(.2,.035,.05),y*(S-.14),p-.03,t.front-.28),r.add("paint",Me(.14,.085,.1),y*S,p,t.front-.28,0,y*.2)}let g=i(Pe),_=s(Pe)-.16;if(r.add("trim",Me(g*1.8,.26,.05),0,_-.02,Pe-.015),n==="Badger")for(let y of[-1,1])for(let p of[0,.15])r.add("brake",Gs(.075,.05,16),y*(g-.2),_-.08+p,Pe-.04,Math.PI/2);else if(n==="Thumper")for(let y of[-1,1])for(let p=0;p<3;p++)r.add("brake",Me(.15,.16,.04),y*(g-.2-p*.2),_,Pe-.045);else{if(r.add("brake",Me(g*1.67,.085,.04),0,_+.02,Pe-.045),n==="Comet")for(let y of[-.72,.72])r.add("brake",Me(.3,.05,.04),y,_-.08,Pe-.045);if(n==="Arrow")for(let y of[-1,1])r.add("brake",Gs(.07,.05,16),y*.62,_-.1,Pe-.04,Math.PI/2)}r.add("chrome",Me(.44,.12,.02),0,_-.085,Pe-.05),r.add("trim",Me(.34,.05,.02),0,_-.085,Pe-.055),r.add("trim",Me(1.7,.14,.3),0,.36,Pe+.08,-.25);for(let y of[-.24,0,.24])r.add("trim",Me(.035,.13,.36),y,.31,Pe);for(let y of[-.55,.55])r.add("chrome",Gs(.095,.2),y,.47,Pe-.04,Math.PI/2),r.add("trim",Gs(.068,.02),y,.47,Pe-.145,Math.PI/2);for(let[y,p]of Xu)for(let S of[-1,1])r.add("trim",Gs(.25,.04,20),S*(p+.08),Wr,y,0,0,Math.PI/2),r.add("caliper",Me(.07,.14,.2),S*(p+.125),Wr+.15,y);if(n==="Comet"){let y=new hi;y.moveTo(-.22,0),y.quadraticCurveTo(.02,.09,.22,.02),y.quadraticCurveTo(0,-.02,-.22,0);let p=new Ps(y,{depth:2.08,bevelEnabled:!1,curveSegments:6});p.translate(0,0,-1.04),p.rotateY(-Math.PI/2),r.add("paint",p,0,1.27,-1.93,-.08);for(let S of[-1,1])r.add("trim",Me(.05,.2,.46),S*1.05,1.3,-1.93),r.add("trim",Me(.07,.3,.16),S*.66,1.11,-1.89,-.2);for(let S=0;S<5;S++)r.add("trim",Me(.9,.03,.06),0,s(-1.34-S*.12)+.03,-1.34-S*.12)}else if(n==="Badger"){r.add("paint",Me(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",Me(1,.05,.09),0,1.57,.02);for(let p of[-.36,-.12,.12,.36])r.add("trim",Me(.19,.14,.09),p,1.65,.02),r.add("head",Me(.14,.09,.02),p,1.65,.07);for(let p of[-1,1])r.add("trim",Me(.36,.32,.04),p*1.02,.3,-1.92);let y=new Gn(.62,.055,6,16,Math.PI);y.rotateY(Math.PI/2);for(let[p]of Xu)for(let S of[-1,1])r.add("trim",y,S*(i(p)-.01),Wr-.02,p)}else if(n==="Thumper"){let y=(p,S,U)=>{for(let A of[-1,1])for(let N=0;N<16;N++){let R=p+(S-p)*N/16,C=p+(S-p)*(N+1)/16,D=U(R),G=U(C);r.add("trim",Me(.2,.012,Math.hypot(C-R,G-D)+.012),A*.2,(D+G)/2+.034,(R+C)/2,-Math.atan2(G-D,C-R))}};y(t.front,ln-.06,s),y(t.glassTail,u,p=>l(p)-.03),r.add("paint",Me(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",Me(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",Me(2,.07,.26),0,s(Pe)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",Me(1.7,.045,.3),0,1.16,-2,-.1);for(let y of[-1,1])r.add("paint",Me(.045,.32,.3),y*.84,1.02,-1.98,-.15),r.add("trim",Me(.03,.1,1.1),y*(i(1.36)-.02),.4,.55)}else{let y=new hi;y.moveTo(-.5,0),y.lineTo(.45,0),y.lineTo(-.4,.42),y.lineTo(-.55,.4);let p=new Ps(y,{depth:.05,bevelEnabled:!1});p.translate(0,0,-.025),p.rotateY(-Math.PI/2);for(let S of[-1,1])r.add("paint",p,S*.9,.96,-1.65),r.add("paint",Gs(.04,.75,12,.2),S*.42,1.02,-1.45,-Math.PI/2+.2)}let f=[[.27,-.2],[.4,-.22],[.455,-.17],[Wr,-.08],[Wr,.08],[.455,.17],[.4,.22],[.27,.2]].map(([y,p])=>new dt(y,p)),x=new sl(f,24);x.rotateZ(Math.PI/2);let M=Mx(),E=t.spokes,v=new Gn(.29,.035,8,24);v.rotateY(Math.PI/2);for(let y of[-1,1]){M.add("rim",v,y*.19);for(let p=0;p<E*2;p++){let S=(Math.floor(p/2)/E+(p%2?.2:-.2)/E)*Math.PI*2;M.add("rim",Me(.035,.27,.15/E+.006),y*.19,Math.cos(S)*.15,Math.sin(S)*.15,S)}M.add("rim",Gs(.085,.05,12),y*.2,0,0,0,0,Math.PI/2)}let w=(y,p)=>{let S=new lr(y,p,12,1,!0);return S.translate(0,p/2,0),S.rotateX(-Math.PI/2),S};return{lamp:_,body:r.merged(),tyre:x,rim:M.merged().rim,flameOuter:w(.2,2),flameInner:w(.11,1.1)}}var bx=(n,t)=>new Ee({color:new Et(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:Zn,depthWrite:!1,side:De}),yw=bx(16742942,1.8),vw=bx(4175103,2.6),Mw=new Si({map:Os(),color:16722462,transparent:!0,opacity:0,blending:Zn,depthWrite:!1});function Ex(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=$u({color:t,metalness:.75,roughness:.24,envMap:Vu.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}function xr(n=15659509,t=!1,e="Comet"){let i=Sx[e],s=xw[e]||=_w(e),r=new Te,o=new Te;r.add(o);let a=new Te;a.position.y=i.lift,o.add(a),r.rotation.order="YXZ";let l=$u({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),c=new ui({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),h={paint:l,trim:hw,glass:yx,chrome:Vu,head:fw,brake:c,caliper:dw};for(let[_,f]of Object.entries(s.body)){let x=new re(f,h[_]);x.castShadow=_==="paint"||_==="trim",x.receiveShadow=_==="paint",a.add(x)}let u=[],m=[];for(let[_,f]of Xu)for(let x of[-1,1]){let M=new Te,E=new Te;M.position.set(x*f,Wr*i.wheel,_),M.scale.setScalar(i.wheel),M.add(E);let v=new re(s.tyre,uw);v.castShadow=!0;let w=new re(s.rim,Vu);m.push(w),E.add(v,w),r.add(M),u.push({hub:M,spin:E,front:_>0})}let d=[];for(let _ of[-.55,.55]){let f=new Te;f.position.set(_,.47,Pe-.14),f.visible=!1,f.add(new re(s.flameOuter,yw),new re(s.flameInner,vw)),a.add(f),d.push(f)}let g=new Fi(Mw.clone());if(g.position.set(0,s.lamp,Pe-.12),g.scale.set(2.6,.7,1),g.visible=!1,a.add(g),t){let _=new Ee({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(f=>{f.isMesh&&(f.material=_,f.castShadow=f.receiveShadow=!1)})}return r.userData={body:o,wheels:u,rims:m,flames:d,halo:g,skin:l,brake:c,shiny:[l,yx,Vu]},r}var ys={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}}},zl={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},bp={Bronze:1,Silver:2,Gold:3},Xr=()=>{let n=Mt.get("tour");return n&&typeof n=="object"?n:{}},wx=(n,t)=>{let e=bp[n]||0;e>(Mt.get("rank")||0)&&Mt.set("rank",e);let i=Xr();t.startsWith("tour-")&&e>(i[t]||0)&&Mt.set("tour",{...i,[t]:e})},Ep=n=>Object.keys(bp).find(t=>bp[t]===n)||"",Sw=()=>(Mt.get("wheels")?.length||0)+(Mt.get("wheels-isles")?.length||0),wp=n=>{let t=ys[n].need;if(!t)return!0;let e=Object.values(Xr());return Sw()>=t.wheels||t.medal&&(Mt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},Tx=n=>{let t=ys[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var Tp=[{name:"Apex Annie",medal:"Gold",body:"Arrow",paint:15906852,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",body:"Thumper",paint:10135480,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",body:"Badger",paint:13201727,top:50,corner:40,accel:13,lane:0}];function Ax(n){return Tp.map(t=>{let e=xr(t.paint,!1,t.body);return n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function Rx(n,t){let{S:e,start:i,finish:s}=t;for(let r of n){let o=t.biome.slick?.5+t.biome.slick/2:1,a=e.map(l=>Math.min(r.top,Math.sqrt(r.corner*o/Math.max(Math.abs(l.curve),1e-4))));for(let l=a.length-2;l>=0;l--)a[l]=Math.min(a[l],Math.sqrt(a[l+1]**2+44*sn));a[i]=0;for(let l=i+1;l<a.length;l++)a[l]=Math.min(a[l],Math.sqrt(a[l-1]**2+2*r.accel*sn));r.times=new Array(e.length).fill(0);for(let l=i+1;l<e.length;l++)r.times[l]=r.times[l-1]+sn/Math.max(3,(a[l]+a[l-1])/2);r.finishTime=r.times[s],bw(r,t,a,o)}}var qu=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function bw(n,t,e,i){let{S:s}=t,r=s.length,o=qu(s.map((d,g)=>Rt(n.lane*(1-Math.min(1,n.times[g]/6)*.6)+d.curve*180,-5.5,5.5)),3);for(let d of t.hazards){let g=o[d.i]>=d.off?1:-1,_=3.2;if(Math.abs(o[d.i]-d.off)>_)continue;let f=Math.abs(d.off+g*_)<6?d.off+g*_:d.off-g*_;for(let x=-30;x<=22;x++){let M=d.i+x;if(M<0||M>=r)continue;let E=Rt(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[M]=Ce(o[M],f,E*E*(3-2*E))}}let a=s.map((d,g)=>[d.pos.x+d.r.x*o[g],d.pos.z+d.r.z*o[g]]),l=a.map((d,g)=>{let _=a[Math.min(g,r-2)],f=a[Math.min(g,r-2)+1];return Math.atan2(f[0]-_[0],f[1]-_[1])}),c=qu(l.map((d,g)=>g?Ie(l[g-1],d)/sn:0),3),h=qu(c.map((d,g)=>Math.sign(d)*.34*Rt((e[g]*e[g]*Math.abs(d)/(n.corner*i)-.62)/.3,0,1)),5),u=qu(e.map((d,g)=>g<r-1?(e[g+1]**2-d*d)/(2*sn):0),2),m=[];for(let d=1;d<r-1;d++)s[d].lift-s[d+1].lift>1&&m.push({at:n.times[d],y:s[d].y,up:(s[d].y-s[d-1].y)/sn*e[d]});n.plan={line:o,h:l,bend:c,slip:h,push:u,v:e,jumps:m,pull:t.biome.gravity||30}}function Yu(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=Rt((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1;else{let u=(h.i-i)*sn,m=Math.sign(u)*Rt((Math.abs(u)-30)/1500,0,.06);h.clock+=e*(1-m*a)*(h.form||1),h.chasing=m*a<-.02;let d=0,g=h.plan.line[h.i];for(let _ of s?[c,...n]:[]){let f=_===c?_.side:_.plan.line[_.i]+_.dodge,x=g+h.dodge-f;_!==h&&Math.abs(h.i-_.i)*sn<5.5&&Math.abs(x)<2.7&&(d+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=Rt(h.dodge+(d?d*5:-h.dodge*.8)*e,-6-g,6-g)}Zu(h,t)}}function Zu(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=f=>Ce(f[s],f[s+1],c),c=Rt((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,u=n.car.userData;n.x=Ce(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Ce(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let m=Ce(r.y,o.lift<r.lift-1?r.y:o.y,c)+Un(r,h),d=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/sn;n.air=!1;for(let f of a.jumps){let x=i-f.at,M=f.y+f.up*x-a.pull/2*x*x;x>0&&x<4&&M>m&&(m=M,d=(f.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,m,n.z);let g=a.h[s]+Ie(a.h[s],a.h[s+1])*c,_=l(a.bend);n.car.rotation.set(-Math.atan(d),g+n.slip,n.air?0:Math.atan(r.bank)),u.body.rotation.z=Rt(n.v*n.v*_/42,-1,1)*.085,u.body.rotation.x=-Rt(n.push/36,-1,1)*.065,n.braking=n.push<-7,u.brake.emissiveIntensity=n.braking?3.4:2,u.halo.visible=n.braking;for(let f of u.wheels)f.spin.rotation.x=i*40,f.front&&(f.hub.rotation.y=Rt(_*9-n.slip*1.1,-.5,.5))}var oi=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"}],kl={Relaxed:.93,Normal:1,Expert:1.05},Cx=[10,7,5,3],$r="You",Ap=(n,t)=>({k:n,level:t,race:0,points:Object.fromEntries([$r,...Tp.map(e=>e.name)].map(e=>[e,0])),last:[]}),Ju=n=>`tour-${oi[n.k].tracks[n.race]}${oi[n.k].how||""}`,ea=n=>n.race>=oi[n.k].tracks.length,Ew={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function Ix(n,t){let[e,i]=Ew[t.medal],s=dn(Nn(`cup ${n.k} ${n.race} ${t.name}`))();return(e+(i-e)*s)*kl[n.level]}function Px(n,t){t.forEach((e,i)=>{n.points[e]+=Cx[i]}),n.last=t,n.race++,Mt.set("cupNow",ea(n)?null:n)}var Rp=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:Cx[n.last.indexOf(t)]||0})),qr=()=>{let n=Mt.get("cups");return n&&typeof n=="object"?n:{}};function Lx(n,t){let e=qr(),i=oi[n.k].name;t<(e[i]||9)&&Mt.set("cups",{...e,[i]:t})}function Ku(){let n=Mt.get("cupNow"),t=n&&oi[n.k]&&kl[n.level]&&Ap(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||ea(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var Cp={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function Dx(n){let t=qr(),e=Ku();return oi.map((i,s)=>{let r=document.createElement("button"),o=document.createElement("strong"),a=document.createElement("span"),l=document.createElement("small");o.textContent=`${i.emoji} ${i.name}`,a.textContent=i.tracks.map(u=>`${(i.how==="s"?Hr(ri[u-1][1]):qe[ri[u-1][1]]).emoji} ${ri[u-1][0]}`).join(", ");let c=t[i.name],h=c?`${Cp[c]||""} Best: ${["1st","2nd","3rd","4th"][c-1]}`:`Win it for ${i.prize} paint`;return l.textContent=e?.k===s?`Continue: race ${e.race+1} of ${i.tracks.length}`:h,r.type="button",r.className="cuppick",r.append(o," ",a," ",l),r.onclick=()=>n(s),r})}var Nx=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],ww=[14723374,12174550,12154431];function Ux(n){let t=null,e=0,i=new $;function s(){t=new Te,Nx.slice(0,3).forEach(({x:o,h:a},l)=>{Mn(3.7,a,5.6,1778227,o,a/2,0,t),Mn(3.8,.12,5.7,ww[l],o,a-.04,0,t);let c=gs(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:u,car:m},d)=>{let{x:g,h:_,z:f=0}=Nx[d],x=new $(g,_+.02,f).applyAxisAngle(new $(0,1,0),c).add(t.position);u?h={x:x.x,y:x.y,z:x.z,h:c}:(m.position.copy(x),m.rotation.set(0,c,0),m.visible=!0,r(m.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var Hl=20,ju=["TV","Chase","Low","Above","Free"],Fx=["roadside","low","roadside","above","front","roadside","chase","circle"],zx=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],Ox=10,Bx=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function kx(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,u=0,m=0,d=0,g=new $,_=new $;function f(v,w,y){let p=Math.max(0,w),S=1/0;for(let U=p;U<=Math.min(t.n,y);U++){let A=t.S[U].pos,N=(A.x-v[0])**2+(A.z-v[2])**2;N<S&&(S=N,p=U)}return p}let x=(v,w=v.i)=>{let y=t.S[w];return(v.x-y.pos.x)*y.r.x+(v.z-y.pos.z)*y.r.z};function M(v){let w=n.position,y=f([w.x,0,w.z],v.i-10,v.i+10),p=t.S[y],S=x(w,y),U=S-Rt(S,-de-.3,de+.3);w.x-=p.r.x*U,w.z-=p.r.z*U,w.y=Math.max(w.y,p.y+Un(p,S)+.5)}function E(v,w,y){h-=y;let p=c==="roadside"&&v.i>d&&Math.hypot(g.x-v.x,g.z-v.z)>46;if(h>0&&!p)return c;let S=U=>t.S.slice(v.i,v.i+U).some(A=>A.tunnel);if(c=Fx[l++%Fx.length],h=4.2+l*7%5*.4,u=v.h,c==="roadside"){let U=v.i+Math.round(Rt(w*1.5,24,88)/sn),A=l%4<2?1:-1,N=0,R=0;for(let C=0;C<24&&!R;C++){let D=U+(C>>1)*2,G=C%2?-A:A;!t.beside.some(([K,k,F])=>k===G&&Math.abs(K-D)<=F)&&!t.S.slice(Math.max(0,D-30),D+4).some(K=>K.lift)&&(N=D,R=G)}if(!R||N>t.n-3||S(N-v.i+14))c="low";else{let C=t.S[N],D=R*(de+2.6);g.set(C.pos.x+C.r.x*D,C.pos.y+Un(C,D)+1.8+l%3*.9,C.pos.z+C.r.z*D),d=N,h=7}}else(c==="above"||c==="circle")&&S(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/Hl)},load(v){({track:t,path:e,tape:i=null,hits:s=[]}=v),l=0,this.seek(0)},seek(v){r=Rt(v,0,this.length),a=0,h=0;let w=Math.floor(r*Hl);o=i?i[w][0]:f(e[w],0,t.n)},play(v){return this.paused?!1:r>=this.length?(a+=v)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+v*this.speed),!1)},pose(v,w){let y=Math.min(e.length-2,Math.floor(r*Hl)),p=Rt(r*Hl-y,0,1),S=F=>e[Rt(F,0,e.length-1)],[U,A,N,R]=[y-1,y,y+1,y+2].map(S),C=Math.hypot(N[0]-A[0],N[2]-A[2])>12;v.x=C?A[0]:Bx(U[0],A[0],N[0],R[0],p),v.z=C?A[2]:Bx(U[2],A[2],N[2],R[2],p),v.y=C?A[1]:Ce(A[1],N[1],p),v.h=A[3]+Ie(A[3],N[3])*p;let D=r>=this.length||C?0:Hl;if(v.vx=(N[0]-A[0])*D,v.vz=(N[2]-A[2])*D,v.vy=(N[1]-A[1])*D,!i)return v.i=o=f(A,o-2,o+12),v.drifting=v.air=!1,v.boost=v.steer=v.charge=0,null;let G=i[y],K=i[y+1]||G,k=F=>Ce(G[F],K[F],p);return v.i=G[0],v.drifting=!!G[1],v.boost=G[2],v.air=!!G[3],v.steer=k(4),v.charge=G[5],v.lead=k(6),w.roll=k(7),w.pitch=k(8),w.y=k(9),v.drifting&&(v.h-=v.steer*.2),G.slice(Ox).map((F,W)=>k(Ox+W))},hitsSoFar:()=>s.filter(v=>v.at<=r),film(v,w){let y=Math.hypot(v.vx,v.vz),p=n.aspect<1?1.35:1;u+=Ie(u,v.h)*(1-Math.exp(-7*w)),m+=w*.3;let S=(N,R,C)=>n.position.set(v.x+Math.sin(N)*R*p,v.y+C,v.z+Math.cos(N)*R*p),U=50;_.set(v.x,v.y+.8,v.z);let A=this.shot==="TV"?E(v,y,w):this.shot.toLowerCase();if(A==="roadside")n.position.copy(g),U=Rt(Math.atan(5.5*p/Math.max(4,g.distanceTo(_)))*115,12,62);else if(A==="chase")S(u+Math.PI,7.4,2.7),_.y+=.5,U=62;else if(A==="low")S(u+Math.PI*(x(v)>0?1.2:.8),5,.75),_.x+=Math.sin(v.h)*3,_.z+=Math.cos(v.h)*3,U=66;else if(A==="front")S(u+.35,6.4,1.3),U=56;else if(A==="above")S(u+Math.PI*.85,19,15),U=44;else if(A==="circle")S(m,9.5,2.6),U=52;else{let{yaw:N,up:R,far:C}=this.free,D=Math.cos(R)*C;n.position.set(v.x+Math.sin(N)*D,v.y+.7+Math.sin(R)*C,v.z+Math.cos(N)*D)}["chase","low","front","circle"].includes(A)&&M(v),n.lookAt(_),n.fov=U,n.updateProjectionMatrix()}}}async function Hx(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(d=>s.toBlob(d,"image/png"));if(!h)return"The photo could not be made.";let u=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[u]}))try{return await navigator.share({files:[u]}),""}catch(d){if(d.name==="AbortError")return""}let m=document.createElement("a");return m.href=URL.createObjectURL(h),m.download=e,m.click(),setTimeout(()=>URL.revokeObjectURL(m.href),1e4),"Photo saved to your downloads."}var na={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},Gx=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,Vx=()=>Object.fromEntries(Object.entries(na).map(([n,[,t]])=>[n,[...t]])),Ai=Vx();{let n=Mt.get("keys");n&&Object.keys(na).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>Gx.test(e)))&&(Ai=Object.fromEntries(Object.keys(na).map(t=>[t,n[t].slice(0,2)])))}var Qu=n=>Object.keys(Ai).find(t=>Ai[t].includes(n));function Wx(n,t){if(!Gx.test(t))return!1;let e=Ai[n][0],i=Qu(t);return i===n?Ai[n].sort((s,r)=>(r===t)-(s===t)):(i&&(Ai[i]=Ai[i].filter(s=>s!==t),Ai[i].length||(Ai[i]=[e])),Ai[n][0]=t),Mt.set("keys",Ai),!0}function Xx(){Ai=Vx(),Mt.drop(n=>n==="keys")}var $x=null,qx=async()=>{try{$x=await navigator.keyboard?.getLayoutMap?.()}catch{}},Ip={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},Tw=n=>(!Ip[n]||Ip[n].length===1&&!n.startsWith("Arrow"))&&$x?.get(n)?.toUpperCase()||Ip[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),Ki=n=>[...new Set(Ai[n].map(Tw))];var Zx="BOOTSPRINT1.",Yr=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,tf=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},ia=(n,t,e=()=>!1)=>{let i={...tf(n)};for(let[s,r]of Object.entries(tf(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&Yr(r)&&(i[s]=Yr(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},Pp=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),ef={tour:ia,stats:ia,eventWins:ia,cups:(n,t)=>ia(n,t,()=>!0),events:(n,t)=>ia(n,t,e=>e.startsWith("trial")),"events-isles":(n,t)=>ia(n,t,e=>e.startsWith("trial")),wheels:(n,t)=>Pp(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),"wheels-isles":(n,t)=>Pp(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),badges:(n,t)=>Pp(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!Yr(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of["rank","jump","jump-isles",...[0,1,2].flatMap(t=>["trap"+t,"trap-isles"+t])])ef[n]=(t,e)=>Yr(e)?Yr(t)?Math.max(t,e):e:t;var Aw=new RegExp(`^(?:${Bl})$`);async function Jx(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var Yx=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},Rw=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function Kx(){let n={best:{}};for(let e in ef){let i=Mt.get(e);i!==null&&(n[e]=i)}for(let e of Mt.names())if(e.startsWith("best4.")&&!e.includes("practice")){let i=Mt.get(e);Yr(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return Zx+(typeof CompressionStream=="function"?"z"+Yx(await Jx(t,new CompressionStream("deflate-raw"))):"p"+Yx(t))}async function jx(n){let t=new RegExp(`${Zx.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=Rw(t[2]);if(t[1]==="z"&&(s=await Jx(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=tf(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}for(let s in ef)if(e[s]!==void 0&&e[s]!==null){let r=ef[s](Mt.get(s),e[s]);r!=null&&Mt.set(s,r)}let i=0;for(let[s,r]of Object.entries(tf(e.best)).slice(0,1e3)){if(!Aw.test(s)||!Array.isArray(r)||!r.every(Yr)||r[0]<20||r.length>8)continue;let o=Mt.get("best4."+s);o&&o.time<=r[0]||(Mt.set("best4."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var ai=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),t_=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,jn=()=>t_(new Date),Cw=()=>{let n=new Date;return n.setDate(n.getDate()-1),t_(n)};function Lp(){let n=Mt.get("streak");return n&&(n.day===jn()||n.day===Cw())?n.n|0:0}function e_(){let n=Mt.get("streak");if(n?.day===jn())return n.n|0;let t=Lp()+1;return Mt.set("streak",{day:jn(),n:t}),t}function n_(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function i_(n){let t=new RegExp(`^#race=(${Bl}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function Dp(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function s_(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var sa={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},Qx=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function r_({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:u}){let m=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":""}`:" practice",d=[`\u{1F525} ${Qx(l,"drift boost")}`,c?`\u{1F4A5} ${Qx(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+m,`${i} ${e}`,`${sa[r||""]} ${ai(s)}, ${o} place`,a.map(g=>sa[g]).join(""),d.join("  "),u&&`Beat my time: ${u}`].filter(Boolean).join(`
`)}var l_=n=>{let t=Mt.get(n);return t&&typeof t=="object"?t:{}},ra=l_("stats"),sf=l_("goals"),oa=!1;function rf(){let n=jn();return sf.day!==n&&(sf={day:n,n:{},done:[]}),sf}function pn(n,t=1){let e=rf();ra[n]=(ra[n]||0)+t,e.n[n]=(e.n[n]||0)+t,oa=!0}function Gl(n,t){let e=rf();t>(ra[n]||0)&&(ra[n]=t,oa=!0),t>(e.n[n]||0)&&(e.n[n]=t,oa=!0)}function Ws(){!oa||Ws.off||(oa=!1,Mt.set("stats",ra),Mt.set("goals",sf))}function Np(){oa=!1,Ws.off=!0}var Ye=n=>ra[n]||0,Vs=n=>n===1?"":"s",o_=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${Vs(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${Vs(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${Vs(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${Vs(n)}`,[1,2]],["km",n=>`Drive ${n} km`,[6,9,15]],["roamKm",n=>`Drive ${n} km in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${Vs(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${Vs(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${Vs(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${Vs(n)} in free roam`,[1,2]],...Object.entries(qe).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${Vs(e)} in ${t.label}`,[1,2]])];function of(){let n=rf(),t=dn(Nn("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[i,s,r]=o_[Math.floor(t()*o_.length)];e.some(o=>o[0]===i)||e.push([i,s,r[Math.floor(t()*r.length)]])}return e.map(([i,s,r],o)=>({text:s(r),n:r,have:Math.min(r,n.n[i]||0),done:n.done.includes(o)}))}function Up(){let n=of().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)rf().done.push(t.i),pn("stars");return n.length&&Ws(),n}var Zr=()=>Math.floor(Ye("stars")),Iw=()=>(Mt.get("wheels")?.length||0)+(Mt.get("wheels-isles")?.length||0),nf=(n,t=1)=>Object.entries(Xr()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,a_=()=>Object.values(qr()).filter(n=>n===1).length,Pw=[["\u{1F3C1}","First Finish","Finish a race",()=>Ye("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>Ye("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>Ye("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>Ye("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>Ye("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>Ye("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>Ye("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>Ye("passed"),100],["\u{1F680}","Flat Out","Reach 285 km/h",()=>Ye("top"),285],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>Ye("clean"),10],["\u{1F6E3}\uFE0F","Road Trip","Drive 500 km",()=>Ye("km"),500],["\u{1F949}","Medal Wall",`Win a medal on all ${ri.length} tracks`,()=>nf(""),ri.length],["\u{1F947}","Golden",`Win gold on all ${ri.length} tracks`,()=>nf("",3),ri.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>nf("s$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>nf("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",a_,1],["\u{1F451}","Clean Sweep",`Win all ${oi.length} cups`,a_,oi.length],["\u{1F6DE}","Explorer","Find all 48 gold wheels in the open maps",Iw,48],["\u{1F5FA}\uFE0F","Open Road","Win a medal in all 20 events in the open maps",()=>Object.keys(Mt.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>Ye("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>Ye("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>Ye("duels"),10]],af=()=>Pw.map(([n,t,e,i,s])=>({icon:n,name:t,how:e,n:s,have:Math.min(s,i()),won:i()>=s}));function Fp(){let n=Mt.get("badges")||[],t=af().filter(e=>e.won&&!n.includes(e.name));return t.length&&Mt.set("badges",[...n,...t.map(e=>e.name)]),t}function c_(){Mt.drop(e=>/^best4\.practice-/.test(e));let n=new Date;n.setDate(n.getDate()-14);let t=n.toISOString().slice(0,10);for(let e of Mt.names())if(/^best4\.\d{4}-/.test(e)&&e.slice(6)<t){let i=Mt.get(e);i?.path&&Mt.set(e,{time:i.time,splits:i.splits})}}var Lw={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},Vl=[56,20,56],h_={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},Dw=h_.rain.drops,Nw=120,Op=30,Bp=1400;function u_(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(W,H)=>{let z=Math.random()*Math.PI*2,Z=4+Math.random()*7;i.set([Math.cos(z)*Z,Math.sin(z)*Z*.65,H],W*3)};for(let W=0;W<70;W++)r(W,-5-Math.random()*40);let o=new _e;o.setAttribute("position",new Qe(s,3));let a=new rr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new Ir(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:Nw},()=>{let W=new Fi(new Si({map:Os(),transparent:!0,depthWrite:!1}));return W.visible=!1,n.add(W),{m:W,life:0,max:1,v:new $,grow:0,alpha:1}}),h=new Ei(.38,1);h.rotateX(-Math.PI/2);let u=new $i(h,new Ee({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Bp);u.frustumCulled=!1,u.count=0,n.add(u);let m=[null,null],d=new nn,g=new $,_=new Float32Array(Op*6),f=new _e;f.setAttribute("position",new Qe(_,3));let x=new Ir(f,new rr({color:new Et(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:Zn}));x.frustumCulled=!1,n.add(x);let M=Array.from({length:Op},()=>({p:new $,v:new $,life:0})),E=0,v=0,w=0,y=420,p=Float32Array.from({length:y*4},()=>Math.random()),S=new Float32Array(y*3),U=new _e;U.setAttribute("position",new Qe(S,3));let A=new Cs({map:Os(),transparent:!0,depthWrite:!1,opacity:.85}),N=new or(U,A);N.frustumCulled=!1,N.visible=!1,n.add(N);let R=null,C=0,D=new Float32Array(Dw*6),G=new _e;G.setAttribute("position",new Qe(D,3));let K=new Ir(G,new rr({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));K.frustumCulled=!1,K.visible=!1,n.add(K);let k=null,F=(W,H)=>(W%H+H)%H;return{air(W){if(k=h_[W]||null,k&&K.material.color.set(k.color).multiplyScalar(k.bright),R=Lw[W]||null,!R)return;let[H,z,,,Z,rt]=R;A.color.set(H).multiplyScalar(rt?2:1),A.size=z*2,A.blending=rt?Zn:dr,A.needsUpdate=!0,U.setDrawRange(0,Z)},drift(W,H,z,Z){if(K.visible=!!k&&z,C+=W,K.visible){let{box:ft,up:At,speed:Qt,drift:Gt,tail:ee}=k,ge=Math.floor(k.drops*(Z?.4:1)),ut=[H.x,H.y+At,H.z];G.setDrawRange(0,ge*2);for(let wt=0;wt<ge;wt++){let It=p[wt*2%p.length],zt=p[(wt*2+1)%p.length],j=p[wt*3%p.length],ht=Qt*(1+It*.32),st=[It*97*ft[0]/44+C*Gt[0],zt*61*ft[1]/22-C*ht,j*83*ft[2]/44+C*Gt[1]];for(let mt=0;mt<3;mt++)st[mt]=ut[mt]+F(st[mt]-ut[mt],ft[mt])-ft[mt]/2;D.set([st[0],st[1],st[2],st[0]+ee[0],st[1]+ee[1],st[2]+ee[2]],wt*6)}G.attributes.position.needsUpdate=!0}if(N.visible=!!R&&z,!N.visible)return;let[,,rt,J,pt,,lt=0]=R,Ct=[H.x,H.y+2,H.z];for(let ft=0;ft<pt;ft++){let At=p[ft*4],Qt=p[ft*4+1],Gt=p[ft*4+2],ee=.7+p[ft*4+3]*.6,ge=[At*Vl[0]+C*lt*ee+Math.sin(C*ee+At*40)*J,Qt*Vl[1]-C*rt*ee,Gt*Vl[2]+Math.cos(C*ee*.8+Gt*40)*J];for(let ut=0;ut<3;ut++)S[ft*3+ut]=Ct[ut]+F(ge[ut]-Ct[ut],Vl[ut])-Vl[ut]/2}U.attributes.position.needsUpdate=!0},puff(W,H,z,Z,rt=0,J=1,pt=0,lt=.7,Ct=2,ft=.6,At=.65){let Qt=c[E++%c.length];Qt.m.position.set(W,H,z),Qt.m.scale.setScalar(ft),Qt.m.material.color.set(Z),Qt.m.visible=!0,Qt.v.set(rt,J,pt),Qt.life=Qt.max=lt,Qt.grow=Ct,Qt.alpha=At},mark(W,H,z,Z){g.set(H,z+.06,Z);let rt=m[W];if(!rt||rt.distanceTo(g)>6){m[W]=g.clone();return}let J=rt.distanceTo(g);J<.7||(d.position.copy(rt).lerp(g,.5),d.lookAt(g),d.scale.set(1,1,J*1.05),d.updateMatrix(),u.setMatrixAt(v++%Bp,d.matrix),u.count=Math.min(v,Bp),u.instanceMatrix.needsUpdate=!0,rt.copy(g))},lift(){m[0]=m[1]=null},spark(W,H,z,Z,rt){let J=M[w++%Op];J.p.set(W,H,z),J.v.set(Z+(Math.random()-.5)*9,2+Math.random()*5,rt+(Math.random()-.5)*9),J.life=.25+Math.random()*.3},clear(){c.forEach(W=>{W.life=0,W.m.visible=!1}),M.forEach(W=>W.life=0),v=u.count=0,this.lift()},streak(W,H,z){if(a.opacity=z,l.visible=z>.01,!!l.visible){for(let Z=0;Z<70;Z++){i[Z*3+2]+=H*W*1.4,i[Z*3+2]>-3&&r(Z,-35-Math.random()*10);let rt=i[Z*3],J=i[Z*3+1],pt=i[Z*3+2];s.set([rt,J,pt,rt,J,pt-H*.06],Z*6)}o.attributes.position.needsUpdate=!0}},update(W){for(let H of c)H.life<=0||(H.life-=W,H.m.position.addScaledVector(H.v,W),H.m.scale.addScalar(H.grow*W),H.m.material.opacity=Math.max(0,H.life/H.max)*H.alpha,H.m.visible=H.life>0);M.forEach((H,z)=>{H.life>0&&(H.life-=W,H.v.y-=22*W,H.p.addScaledVector(H.v,W));let Z=H.life>0?.025:0;_.set([H.p.x,H.p.y,H.p.z,H.p.x-H.v.x*Z,H.p.y-H.v.y*Z,H.p.z-H.v.z*Z],z*6)}),f.attributes.position.needsUpdate=!0}}}function f_(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,u=(d,g,_,f)=>{t.save(),t.translate(d,g),t.rotate(-_),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+f.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function m(d,g,_){let f=E=>i/2-(E-d.x)*h,x=E=>s/2-(E-d.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(f(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[E,v]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=E,t.strokeStyle=v;for(let w of c.roads)t.beginPath(),w.forEach(([y,p],S)=>S?t.lineTo(f(y),x(p)):t.moveTo(f(y),x(p))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(f(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let E of c.events.events){let v=f(E.px??E.x),w=x(E.pz??E.z);if(t.lineWidth=2.4,E.kind==="trial"&&v>-5&&v<i+5&&w>-5&&w<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(v,w,5,0,Math.PI*2),t.stroke()),E.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let y=0;y<=8;y++){let p=E.from+(E.to-E.from)*y/8;t.lineTo(f(Math.sin(p)*E.r),x(Math.cos(p)*E.r))}t.stroke()}}let M=c.events.target;M&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Rt(f(M.x),7,i-7),Rt(x(M.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let E of c.wheels)if(!c.found.has(E.n)){let v=Rt(f(E.x),5,i-5),w=Rt(x(E.z),5,s-5),y=v===f(E.x)&&w===x(E.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(v,w,y?3.6:2,0,Math.PI*2),t.fill()}for(let E of _)t.fillStyle="#"+E.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Rt(f(E.x),7,i-7),Rt(x(E.z),7,s-7),5,0,Math.PI*2),t.fill(),t.stroke();u(i/2,s/2,d.h,g)}return{load(d){if(c=d.roam?d:null,c)return;let g=d.S.slice(d.start,d.finish).map(S=>S.pos),_=g.map(S=>S.x),f=g.map(S=>S.z),x=Math.min(..._),M=Math.max(..._),E=Math.min(...f),v=Math.max(...f),w=Math.min((i-r*2)/Math.max(1,M-x),(s-r*2)/Math.max(1,v-E));a=S=>i/2-(S.x-(x+M)/2)*w,l=S=>s/2-(S.z-(E+v)/2)*w;let y=e.getContext("2d");y.setTransform(o,0,0,o,0,0),y.clearRect(0,0,i,s),y.lineJoin=y.lineCap="round";for(let[S,U]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])y.lineWidth=S,y.strokeStyle=U,y.beginPath(),g.forEach((A,N)=>N?y.lineTo(a(A),l(A)):y.moveTo(a(A),l(A))),y.stroke();let p=g.at(-1);y.fillStyle="#ffd21f",y.fillRect(a(p)-5,l(p)-3,10,6)},draw(d,g,_){if(c)return m(d,_,g);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let f of g)t.beginPath(),t.arc(a(f),l(f),4.5,0,Math.PI*2),t.fillStyle="#"+f.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();u(a(d),l(d),d.h,_)}}}var He,Ri,Kl,Xl,$l,ql,zp,kp,Hp,Yl,Gp,Vp,Wp,Xp,$p,Zl,Jl,lf,gi={muted:!!Mt.get("muted"),volume:Rt(Mt.get("volume")??.7,0,1)};function cf(n){Object.assign(gi,n),Mt.set("muted",gi.muted),Mt.set("volume",gi.volume),Ri&&(Ri.gain.value=gi.muted?0:gi.volume*1.4)}var On=(n,t,...e)=>{let i=n==="gain"?He.createGain():He.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},Wl=()=>{let n=He.createBufferSource();return n.buffer=Kl,n.loop=!0,n.start(),n};function qp(){if(He)return void(He.state==="suspended"&&He.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;He=new n,Ri=On("gain",{}),Ri.connect(He.destination),cf({}),ql=On("lowpass",{frequency:600}),zp=On("gain",{gain:0}),ql.connect(zp).connect(Ri),Xl=He.createOscillator(),Xl.type="sawtooth",Xl.connect(ql),Xl.start(),$l=He.createOscillator(),$l.type="square";let t=On("gain",{gain:.35});$l.connect(t).connect(ql),$l.start(),Zl=He.createOscillator(),Zl.type="sawtooth",Jl=On("gain",{gain:0}),lf=He.createStereoPanner?.(),Zl.connect(On("lowpass",{frequency:900})).connect(Jl),(lf?Jl.connect(lf):Jl).connect(Ri),Zl.start(),Kl=He.createBuffer(1,He.sampleRate,He.sampleRate);let e=Kl.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;kp=On("bandpass",{frequency:1250,Q:14}),Hp=On("bandpass",{frequency:2100,Q:18}),Yl=On("gain",{gain:0}),Wl().connect(kp).connect(Yl),Wl().connect(Hp).connect(Yl),Yl.connect(Ri),Gp=On("gain",{gain:0}),Wl().connect(On("highpass",{frequency:2600})).connect(Gp).connect(Ri),Wp=On("bandpass",{frequency:500,Q:.7}),Vp=On("gain",{gain:0}),Wl().connect(Wp).connect(Vp).connect(Ri),$p=On("bandpass",{frequency:2400,Q:.4}),Xp=On("gain",{gain:0}),Wl().connect($p).connect(Xp).connect(Ri)}var d_=()=>({ac:He,master:Ri,noise:Kl,silent:gi.muted||!gi.volume});function cn(n,t=.15,e=.08){if(!He||gi.muted)return;let i=He.createOscillator(),s=On("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,He.currentTime),s.gain.exponentialRampToValueAtTime(.001,He.currentTime+t),i.connect(s).connect(Ri),i.start(),i.stop(He.currentTime+t)}function p_(){if(!He||gi.muted)return;let n=He.currentTime,t=He.createBufferSource(),e=On("bandpass",{Q:1.3}),i=On("gain",{gain:0});t.buffer=Kl,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Ri),t.start(n),t.stop(n+.95)}function hf(n,t=99,e=0,i=0,s=0){if(!He)return;let r=He.currentTime,{gear:o,rpm:a}=zu(i*3.6);Zl.frequency.setTargetAtTime((50+a*128+o*6)*Rt(1+s/160,.75,1.3),r,.05),Jl.gain.setTargetAtTime(n?.085*Rt(1-t/38,0,1)**2:0,r,.06),lf?.pan.setTargetAtTime(Rt(e,-1,1)*.8,r,.06)}function m_(n,t){He&&($p.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,He.currentTime,.1),Xp.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,He.currentTime,.15))}function uf(n,t=0,e=0,i=!1,s=!1){if(!He)return;n||hf(!1);let r=He.currentTime,o=(h,u,m=.04)=>h.setTargetAtTime(u,r,m),{gear:a,rpm:l}=zu(t*3.6),c=42+l*118+a*6+(i?22:0);o(Xl.frequency,c),o($l.frequency,c*.5),o(ql.frequency,380+l*900),o(zp.gain,n?.04+l*.02:0),o(kp.frequency,1150+e*250+Math.random()*120),o(Hp.frequency,2e3+Math.random()*220),o(Yl.gain,n?e*.5:0,.05),o(Gp.gain,n&&s?.07:0,.02),o(Wp.frequency,400+t*10),o(Vp.gain,n?i?.09:t*6e-4:0,.08)}var jl=[0,2,3,5,7,8,10],g_=[0,2,4,5,7,9,11],x_=[0,2,3,5,7,9,10],ff={woods:{bpm:124,key:45,scale:jl,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:x_,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:jl,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:g_,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:jl,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:g_,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:jl,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:x_,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:jl,chords:[0,6,3,4],warm:1,swing:.12}},Uw=n=>440*2**((n-69)/12);function Jp(n,t,e){let i=(f,x)=>{let M=n.createGain();return M.gain.value=f,x&&M.connect(x),M},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(f,x,M,E,v,w,y,p=0,S=0,U=.006)=>{let A=n.createOscillator(),N=n.createBiquadFilter(),R=i(0);if(A.type=f,A.frequency.value=x,A.detune.value=S,N.type="lowpass",N.Q.value=1.2,N.frequency.automationRate="k-rate",N.frequency.setValueAtTime(w,M),N.frequency.exponentialRampToValueAtTime(Math.max(90,w*.35),M+E),R.gain.setValueAtTime(1e-4,M),R.gain.linearRampToValueAtTime(v,M+U),R.gain.setValueAtTime(v,M+Math.max(U,E*.55)),R.gain.exponentialRampToValueAtTime(1e-4,M+E),A.connect(N).connect(R).connect(y),p){let C=i(p,a);R.connect(C)}A.start(M),A.stop(M+E+.02)},u=(f,x,M,E,v)=>{let w=n.createBufferSource(),y=n.createBiquadFilter(),p=i(0);w.buffer=e,y.type=E,y.frequency.value=v,p.gain.setValueAtTime(M,f),p.gain.exponentialRampToValueAtTime(1e-4,f+x),w.connect(y).connect(p).connect(o),w.start(f,f*7.3%.5),w.stop(f+x+.02)},m=(f,x)=>{let M=n.createOscillator(),E=i(0);M.frequency.setValueAtTime(150,f),M.frequency.exponentialRampToValueAtTime(46,f+.11),E.gain.setValueAtTime(x,f),E.gain.exponentialRampToValueAtTime(1e-4,f+.24),M.connect(E).connect(o),M.start(f),M.stop(f+.26),r.gain.setValueAtTime(.5,f),r.gain.linearRampToValueAtTime(1,f+.2)},d=null,g="";function _(f){let x=dn(Nn("tune "+f)),M=()=>{let w=2+Math.floor(x()*4);return Array.from({length:16},(y,p)=>x()>(p%4===0?.85:p%2===0?.5:.14)?null:(w=Rt(w+Math.floor(x()*5)-2,0,9),w))},[E,v]=[M(),M()];d=[E,E,v,E],g=f,d.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(f,x,M,E,v){E!==g&&_(E);let w=ff[M]||ff.woods,y=60/w.bpm,p=f%16,S=Math.floor(f/16),U=w.chords[S%4];a.delayTime.setValueAtTime(y*.75,x),p%2&&(x+=w.swing*y/4);let A=(C,D=0)=>Uw(w.key+12*D+w.scale[(C%7+7)%7]+12*Math.floor(C/7)),N=[0,2,4,5,7,9,11];if(p===0)for(let C of[0,2,4])for(let D of[-7,7])h("sawtooth",A(U+C,1),x,y*3.95,.022,620*w.warm+v*700,r,0,D,.12);(v>.1||p%2===0)&&h("square",A(U+[0,2,4,7][d.picks[p]],2),x,y*.3,v>.1?.024:.016,(900+v*1500)*w.warm,r,.5),v>.1&&(p%2===0&&h("sawtooth",A(U,p%8===6?1:0),x,y*.42,.1,340+v*260,r),u(x,p%4===2?.09:.03,p%4===2?.05:.022,"highpass",8200)),v>.3&&(p%4===0&&m(x,.42),p%8===4&&(u(x,.15,.12,"bandpass",1900),u(x,.06,.06,"highpass",4200)),S%4===3&&p>12&&u(x,.08,.04+(p-12)*.02,"bandpass",1500));let R=d[S%4][p];if(v>.6&&R!==null&&S%8<4+(v>.85?4:0)){let C=A(U+N[R%7]%7+(R>6?7:0),2);h("triangle",C,x,y*.85,.06,2600,s,.45),h("sawtooth",C,x,y*.7,.014,1900*w.warm,s,.3,6)}},beat:f=>60/(ff[f]||ff.woods).bpm/4}}var Jr={volume:Rt(Mt.get("music")??.5,0,1)},df=null,pf=null,aa=null,Yp=0,la=0,Zp={place:"woods",seed:"",heat:0,muffled:!1};function Kp(n){Jr.volume=Rt(n,0,1),Mt.set("music",Jr.volume),pf&&(pf.gain.value=Jr.volume*1.1)}function __(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=d_();if(s){if(df||(aa=s.createBiquadFilter(),aa.type="lowpass",aa.frequency.value=12e3,pf=s.createGain(),aa.connect(pf).connect(r),df=Jp(s,aa,o),Kp(Jr.volume)),Zp.muffled!==i&&aa.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),Zp.place!==n&&(Yp=Math.ceil(Yp/16)*16),Zp={place:n,seed:t,heat:e,muffled:i},a||!Jr.volume||document.hidden||s.state!=="running"){la=0;return}for(la<s.currentTime&&(la=s.currentTime+.05);la<s.currentTime+.2;)df.step(Yp++,la,n,t,e),la+=df.beat(n)}}function y_(n){let t=Mt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${Ki("gas").join(" or ")} just before GO`,drift:`Tap ${Ki("drift")[0]}${l?` or ${Ki("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${Ki("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,X("#tip").textContent=o?i[o]:"",X("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:u}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&u&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,Mt.set("learned2",t))},hide:()=>r("")}}function v_(n,t){let e={};return function(){let s=[...navigator.getGamepads?.()||[]].find(Boolean);if(!s)return!1;let r=l=>(s.buttons[l]?.value||0)>.3,o=s.axes[0]||0,a={gas:r(7)||r(0),brake:r(6)||r(1),drift:r(2),left:r(14),right:r(15),axis:Math.abs(o)<.14?0:-Math.sign(o)*Math.min(1,(Math.abs(o)-.14)/.72)**1.25};a.axis!==(e.axis||0)&&(n.axis=a.axis,e.axis=a.axis),delete a.axis;for(let l in a)a[l]!==!!e[l]&&(n[l]=a[l],e[l]=a[l]);for(let[l,c]of[["ok",0],["reset",3],["nitro",4],["nitro",5],["pause",9]])r(c)&&!e[c]&&t(l),e[c]=r(c);return!0}}var ca={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ci=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Fw=new Nr(-1,1,1,-1,0,1),jp=class extends _e{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},Ow=new jp,_r=class{constructor(t){this._mesh=new re(Ow,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Fw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var mf=class extends Ci{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Dn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Fs.clone(t.uniforms),this.material=new Dn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new _r(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ql=class extends Ci{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},gf=class extends Ci{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var xf=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new dt);this._width=i.width,this._height=i.height,e=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mf(ca),this.copyPass.material.blending=Ls,this.timer=new fl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ql!==void 0&&(o instanceof Ql?i=!0:o instanceof gf&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var _f=class extends Ci{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Et}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var M_={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ha=class n extends Ci{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new dt(t.x,t.y):new dt(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,o,{type:An,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new gn(r,o,{type:An,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let m=new gn(r,o,{type:An,depthBuffer:!1});m.texture.name="UnrealBloomPass.v"+h,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}let a=M_;this.highPassUniforms=Fs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new dt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fs.clone(ca.uniforms),this.blendMaterial=new Dn({uniforms:this.copyUniforms,vertexShader:ca.vertexShader,fragmentShader:ca.fragmentShader,premultipliedAlpha:!0,blending:Zn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new Ee,this._fsQuad=new _r(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new dt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Dn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new dt(.5,.5)},direction:{value:new dt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Dn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ha.BlurDirectionX=new dt(1,0);ha.BlurDirectionY=new dt(0,1);var tc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var yf=class extends Ci{constructor(){super(),this.isOutputPass=!0,this.uniforms=Fs.clone(tc.uniforms),this.material=new Go({name:tc.name,uniforms:this.uniforms,vertexShader:tc.vertexShader,fragmentShader:tc.fragmentShader}),this._fsQuad=new _r(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},be.getTransfer(this._outputColorSpace)===Oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ml?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Or?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var vf={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},Kr=["shadows","glow","shake","particles"];function S_(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function b_({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=f=>({level:f,...vf[f],shake:s}),o=Mt.get("gfx"),a=o&&vf[o.level]&&Kr.every(f=>typeof o[f]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(Kr.map(f=>[f,o[f]]))}:r(S_()),h=null,u=null,m=null;function d(){u=new xf(n,new gn(1,1,{type:An,samples:4}));let f=new ha(new dt(256,256),.55,.4,1.75),x=f.materialHighPassFilter;x.fragmentShader=x.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),x.fragmentShader=x.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),u.addPass(new _f(t,e)),u.addPass(f),u.addPass(new yf)}function g(){let f=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(f),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!u&&d(),u&&(u.setPixelRatio(f),u.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",g),g();let _=()=>{l=!0,Mt.set("gfx",Object.fromEntries(["level",...Kr].map(f=>[f,c[f]])))};return{settings:c,watch(f){h=f,f(c)},get chosen(){return l},get match(){return Kr.every(f=>f==="shake"||c[f]===vf[c.level][f])?c.level:""},pick(f){Object.assign(c,vf[f],{level:f}),_(),g()},toggle(f,x){c[f]=x,_(),g()},automatic(){l=!1,Mt.set("gfx",null),Object.assign(c,r(S_())),g()},slow(){let f={high:"medium",medium:"low"}[c.level];l||!f||(Object.assign(c,r(f)),g())},reflections(f){let x=new Cr,[M,E,v]=f.sky.map(D=>new Et(D)),w=new Et(f.ground),y=new Et,p=new Hn(20,32,24),S=p.attributes.position,U=[];for(let D=0;D<S.count;D++){let G=S.getY(D)/20;G<0?y.copy(w).multiplyScalar(.45):G<.25?y.lerpColors(v,E,G*4):y.lerpColors(E,M,Math.min(1,(G-.25)*2)),U.push(y.r,y.g,y.b)}p.setAttribute("color",new qt(U,3)),x.add(new re(p,new Ee({vertexColors:!0,side:Tn})));let A=(D,G)=>new Ee({color:new Et(D).multiplyScalar(G)}),N=new re(new Hn(2.6,12,8),A(f.sun,6));N.position.set(8,6,16),x.add(N);for(let D of[-12,12]){let G=new re(new xn(.5,1.6,22),A(16777215,2));G.position.set(D,9,0),x.add(G)}let R=new Zo(n),C=R.fromScene(x,.02);return R.dispose(),x.traverse(D=>{D.geometry?.dispose(),D.material?.dispose()}),m?.dispose(),m=C,m.texture},render(){c.glow?u.render():n.render(t,e)}}}var Ve={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},Qp={roll:[95,11],pitch:[120,13],heave:[190,13]},Ks;try{Ks=new Pu({canvas:X("#game"),antialias:!0})}catch(n){throw X("#nogl").hidden=!1,n}Ks.shadowMap.enabled=!0;Ks.shadowMap.type=Ur;Ks.toneMapping=Or;Ks.toneMappingExposure=1;zs.anisotropy=Ks.capabilities.getMaxAnisotropy();var zn=new Cr,Ae=new ei(62,1,.5,1600),om=new ll(14478591,5591103,2.3);zn.add(om);zn.add(new ul(16765600,.35));var Qi=new hl(16763024,3.3);Object.assign(Qi.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});Qi.shadow.bias=-4e-4;Qi.shadow.normalBias=.03;Qi.shadow.radius=1.5;zn.add(Qi,Qi.target);var hn=b_({renderer:Ks,scene:zn,camera:Ae,sun:Qi}),In=matchMedia("(prefers-reduced-motion: reduce)").matches,F_=f_(X("#map")),zw=cx(X("#tach")),ts=ys[Mt.get("car")]&&wp(Mt.get("car"))?Mt.get("car"):"Comet",Sn=xr(16777215,!1,ts);Sn.rotation.order="YXZ";var O_=xr(16777215,!0);zn.add(Sn,O_);var we=Ax(zn),Ze=u_(zn,Ae),zi={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779},am={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},lm=n=>oi.find(t=>t.prize===n),B_=n=>!lm(n)||qr()[lm(n).name]===1,Zs=zi[Mt.get("paint")]&&B_(Mt.get("paint"))?Mt.get("paint"):"White";Sn.userData.skin.color.set(zi[Zs]);var Je={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},cm=1/3,ci=matchMedia("(pointer: coarse)").matches,vr=y_(ci),kw=n=>{ci&&!In&&navigator.vibrate?.(n)},Ss=Mt.get("auto")??ci,Af=Mt.get("help")??!0,Ys=Mt.get("brakeDrift")??!0,Pi=i_(location.hash),et=null,Wt="menu",uc={boosts:0,crashes:0},b,eo,ac,Ii,Ne=0,Ge=0,jr=0,Rf=0,hm=0,Ms=0,ua=null,Cf=new $,Bn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},fa=0,ic=0,sc=0,Ef=0,tm=0,E_=0,$s=0,rc=0,oc=0,lc=0,w_=0,z_=!1,ce=null,fc=null,Qr=new Map,Hw=gx(zn,Ae,X("#tags")),cc=()=>ce?[]:we,ya=()=>ce?[...ce.peers.values()].filter(n=>n.p&&n.k===et.id):[],um=0,xi=(n,t=1.4)=>{X("#msg").textContent=n,hm=t},gc=n=>"best4."+n;Mt.drop(n=>/^best[23]?\./.test(n));var k_=[-1.05,1.05];function ym(n){if(et?.id===n)return;et=n.startsWith("roam")?px(zn,et,n,e=>Ze.air(e),we):ax(zn,n,et),Ze.air({rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"}[et.biome.storm]||et.biome.air),et.roam||Rx(we,et);for(let e of we)e.car.visible=!et.roam&&!ce,e.car.scale.setScalar(1);document.body.classList.toggle("roam",!!et.roam),F_.load(et),Qi.color.set(et.biome.light),om.color.set(et.biome.fill[0]),om.groundColor.set(et.biome.fill[1]),Qi.intensity=3.3*(et.biome.dim||1);let t=fc=hn.reflections(et.biome);for(let e of Qr.values())Tm(e,t);for(let e of[Sn,...we.map(i=>i.car)])for(let i of e.userData.shiny)i.envMap=t,i.envMapIntensity=.95,i.needsUpdate=!0;Gr.envMap=t,Gr.needsUpdate=!0,et.wet&&(et.wet.envMap=t,et.wet.envMapIntensity=.8),H_(hn.settings)}function H_({detail:n}){et&&(et.extra.visible=n);for(let t of[Sn,...we.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}hn.watch(H_);function xc(n){let t=et.S[n];b={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in Bn)Bn[e]=0;lc=0,Cf.set(b.x-t.t.x*9,b.y+4.2,b.z-t.t.z*9),$s=b.h,rc=0,fa=b.y,ic=sc=Ef=0}var Le=null,Nf=Ux(zn),li=null;function Gw(){let n=Pi?.id===et.id?Pi.ghost:null,t=Object.keys(ys)[n?.car],e=Object.keys(zi)[n?.paint];li&&(zn.remove(li.car),li=null);let i=t&&e&&Sp(n.run,Pi.time,et);i&&(li={path:i,colour:e,car:xr(zi[e],!0,t)},zn.add(li.car))}function Vn(n){qp(),ym(n),Le&&n!==Ju(Le)&&(Le=null);for(let t of we)t.form=Le?Ix(Le,t):1;Nf.hide(),Gw(),Of(),pm++,Ii=et.roam?null:Mt.get(gc(n)),uc={boosts:0,crashes:0},X("#split").textContent="",eo=[],Mm=[],Sm=[],ac=[],Ne=0,Ge=et.roam?0:3,jr=0,Rf=et.start,ua=null,Ms=0,xc(et.roam?0:et.start-3),Ze.clear(),et.roam||Yu(we,et,0),yc(),Js=0;for(let t of we)et.roam||(t.car.visible=!ce),t.ahead=!1;Wt="race",rn(null),X("#where").textContent=et.roam?"":(Le?`Race ${Le.race+1} of ${oi[Le.k].tracks.length}: `:"")+et.name+Ff(et),et.roam?(et.moved(),xi("Find the gold wheels",2.2)):xi("3",1),cn(440)}function G_(n,t,e){let{nitro:i}=b;xc(0),Object.assign(b,{x:n,z:t,h:e,nitro:i}),$s=e,Cf.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),et.moved(),Ze.clear()}function Uf(){let{nitro:n,x:t,z:e}=b;if(et.roam){let i=et.nearestRoad(t,e);G_(i.x,i.z,i.h)}else xc(Rf);b.nitro=n,cn(220),xi(et.roam?"Back on the road":"Back to checkpoint")}var ji=(n,t="")=>{b.boost=Math.max(b.boost,n),b.punch=1,t&&xi(t,.9),T_[t]&&pn(T_[t]),p_()},T_={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function _c(){if(!(Wt!=="race"||Ge>0)){if(b.nitro<cm-.001){xi("DRIFT TO FILL NITRO",.7),cn(150,.08);return}b.nitro=Math.max(0,b.nitro-cm),vr.learn("nitro"),ji(Math.min(2.6,Math.max(0,b.boost)+1.3),"NITRO")}}function Mf(n){let t=b.charge;b.drifting=!1,b.charge=0,b.latch=0,!(!n||t<Ve.longDrift)&&(vr.learn("drift"),uc.boosts++,t>2.4?ji(1.7,"MEGA BOOST"):t>1.7?ji(1.2,"SUPER BOOST"):ji(.8,"BOOST"))}function yc(){for(let n of et.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(et.S[n.i].t.x,et.S[n.i].t.z),0)}var Js=0,V_=()=>1+(ce?ya().filter(n=>n.p[6]>b.i).length:we.filter(n=>n.i>b.i).length),ma=n=>n+(["th","st","nd","rd"][n]||"th");function Vw(){if(ce)return"";let n=we.filter(i=>i.i>b.i).sort((i,s)=>i.i-s.i)[0],t=n||[...we].sort((i,s)=>s.i-i.i)[0],e=Math.abs(t.clock-t.times[b.i]).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function em(n,t,e,[i,s],r){Bn[t]+=((e-Bn[n])*i-Bn[t]*(In?2*Math.sqrt(i):s))*r,Bn[n]+=Bn[t]*r}function W_(n,t,e){if(b.y>t+.25||b.air&&b.y+b.vy*n>t){b.air=!0,b.airTime+=n,b.vy-=(et.biome.gravity||30)*n,b.y=Math.max(t,b.y+b.vy*n);return}if(b.air&&b.airTime>.25){if(hn.settings.particles)for(let i=0;i<10;i++)Ze.spark(b.x,b.y+.2,b.z,b.vx*.6,b.vz*.6);cn(90,.2),Ms=.35,Bn.yV-=Math.min(3.4,-b.vy*.22),Bn.pitchV+=Math.min(.7,-b.vy*.05),Math.abs(Ie(b.h,e))<.25&&b.airTime>.45&&ji(.6,"CLEAN LANDING")}b.air=!1,b.airTime=0,b.vy=Rt((t-b.y)/n,-20,15),b.y=t}function X_(n){em("roll","rollV",Rt(b.latG/42,-1,1)*.085,Qp.roll,n),em("pitch","pitchV",-Rt(b.longG/36,-1,1)*.065,Qp.pitch,n),em("y","yV",b.air?.06:-Math.min(.05,Math.abs(b.longG)*.0012),Qp.heave,n)}function Ww(n,t){let e=(r,o,a)=>{b.x+=r*a,b.z+=o*a;let l=b.vx*r+b.vz*o;if(l>=0)return;let c=Math.hypot(b.vx,b.vz);b.vx-=r*l,b.vz-=o*l;let h=Math.hypot(b.vx,b.vz),u=c*(1-Rt((-l-4)/80,0,.35));h>1&&h<u&&(b.vx*=u/h,b.vz*=u/h),(t||c>8)&&(b.h+=Math.sign(Ie(b.h,Math.atan2(h>1?b.vx:o,h>1?b.vz:-r)))*3*n),-l>9&&b.scrape<=0&&(cn(110,.12),Ms=Math.min(.5,-l/40),b.scrape=.25)};for(let r of et.near(b.x,b.z)){let o=b.x-r.x,a=b.z-r.z,l=Math.hypot(o,a),c=r.r+1.1;if(l<c&&l>.01&&b.y<2.5){let h=r.car?Math.sin(r.car.h)*r.car.v:0,u=r.car?Math.cos(r.car.h)*r.car.v:0;b.vx-=h,b.vz-=u,e(o/l,a/l,c-l),b.vx+=h,b.vz+=u,r.car&&et.traffic.bump(r.car,o/l,a/l)}}let i=Math.hypot(b.x,b.z);i>et.edge&&e(-b.x/i,-b.z/i,i-et.edge),W_(n,et.heightAt(b.x,b.z),Math.atan2(b.vx,b.vz)),X_(n);let s=et.update(b,n);s?.near?ji(.45,"NEAR MISS"):s&&(s.text&&xi(s.text,s.secs),s.more&&ga(s.more),cn(s.tone,.2),s.medal&&pn("events"),s.won&&(pn("duels"),Js=1.2,ji(1.2),[784,988,1175].forEach((r,o)=>setTimeout(()=>cn(r,.18),120+o*110))),s.fresh&&(s.medal===3&&(Js=1.2),[784,988,1175].forEach((r,o)=>setTimeout(()=>cn(r,.18),120+o*110)))),b.wrong=0}function $_(n){if(Ge>0){let F=Je.gas||Ss&&ci&&Je.drift;F&&ua===null&&(ua=Ge),F||(ua=null);let W=Math.ceil(Ge);Ge-=n,Math.ceil(Ge)<W&&(xi(Ge>0?String(Math.ceil(Ge)):"GO",.8),cn(Ge>0?440:880,.25),Ge<=0&&ua!==null&&ua<.7&&(ji(1.1,"PERFECT START"),vr.learn("start")));return}Ne+=n,b.hurt-=n,b.boost-=n,b.scrape-=n,b.tap-=n,b.punch=Math.max(0,b.punch-n*2.5);let t=Je.gas||Ss&&!Je.brake;et.roam&&et.surface(b);let{S:e,biome:i,roam:s}=et,r=e[b.i],o=Math.sin(b.h),a=Math.cos(b.h),l=b.vx*o+b.vz*a,c=b.vx*a-b.vz*o,h=Math.hypot(b.vx,b.vz),u=Math.atan2(b.vx,b.vz),m=b.boost>0,d=b.draft>.3,g=ys[ts],_=Ve.top+g.top+(m?Ve.boostExtra:0)+(d?6:0),f=Rt((Je.left?1:0)-(Je.right?1:0)+(Je.axis||0),-1,1),x=Math.abs(f)>.2?Math.sign(f):0;if(b.steer+=(f-b.steer)*Math.min(1,n*10),b.air)b.yaw=b.steer*.7,b.lead=0,b.h+=b.yaw*n;else{if(!b.drifting&&(Je.drift||Je.brake&&Ys||b.tap>0)&&x!==0&&l>Ve.driftFrom&&(b.drifting=!0,b.latch=x,b.kick=.16,b.loose=0,b.charge=0),b.drifting&&(Je.drift&&x!==0&&(b.latch=x),b.loose=x===b.latch||Je.drift?0:b.loose+n,l<14?Mf(!1):b.loose>(x===-b.latch?.12:.25)&&Mf(!0)),b.drifting&&Math.abs(b.steer)>.3){let lt=n*(.6+.4*Math.abs(b.steer)),Ct=b.charge;b.charge+=lt,b.nitro=Math.min(1,b.nitro+lt*Ve.fill),Ct<Ve.longDrift&&b.charge>=Ve.longDrift&&cn(990,.09,.05)}let F=b.drifting;t&&(l<-.5?l+=Ve.brake*n:l+=(Ve.accel*g.accel*(1-Rt(l/_,0,1)**2.2)+1)*n),m&&l<_&&(l=Math.min(_,l+30*n)),d&&t&&(l+=7*n),Je.brake&&(l-=(l>1?F?9:Ve.brake:l>-12?14:0)*n),!t&&!Je.brake&&(l-=l*.45*n),l>_&&(l-=(l-_)*1.6*n),r.patch&&i.patchName!=="ice"&&!m&&(l-=l*.22*n),s||(l-=(e[Math.min(et.n,b.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[b.i].t.x*o+e[b.i].t.z*a));let W=r.patch?i.grip*g.loose:Ve.grip*g.grip*(i.slick||1);F&&(W=Math.min(W,Ve.driftGrip));let H=c*(1-Math.exp(-W*n));if(c-=H,F){let lt=Math.max(0,l)*Math.tan(Ve.slip),Ct=Math.abs(c)-lt;Ct>0&&(c=Math.sign(c)*lt,H+=Math.sign(H)*Ct),l+=Math.abs(H)*.55}let z=Rt(l/12,-1,1);t&&l>=-.5&&z<.4&&(z=.4);let Z=b.steer*(F?Ve.driftTurn:Ve.turn)*z/(1+Math.max(0,l-24)*.013);if(b.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,F&&(s||(Z+=(e[Math.min(et.n,b.i+6)].curve*Math.max(0,l)-Z)*Ve.assist),Z-=Math.sign(b.lead)*Math.max(0,Math.abs(b.lead)-.3)*Ve.steady),Af&&!s&&!F){let lt=e[Math.min(et.n,b.i+5)].t,Ct=Ie(Math.atan2(lt.x,lt.z),b.h);Math.sign(Ct)===Math.sign(Z)&&Math.abs(Ct)<1.5&&(Z*=Rt(1-(Math.abs(Ct)-.22)/.3,0,1))}let rt=Ce(Ve.turnInSlow,Ve.turnInFast,Rt(Math.abs(l)/Ve.top,0,1));b.yaw+=(Z-b.yaw)*(1-Math.exp(-rt*n));let J=b.yaw;F&&b.kick>0&&(J+=b.latch*Ve.kick,b.kick-=n);let pt=Ie(Math.atan2(r.t.x,r.t.z),b.h);!s&&F&&Math.abs(pt)>1.05&&Math.sign(J)===Math.sign(pt)&&(J=b.yaw=0),b.h+=J*n}b.vx=o*l+a*c,b.vz=a*l-o*c,b.x+=b.vx*n,b.z+=b.vz*n;let M=Math.hypot(b.vx,b.vz),E=b.air||Ge>0?0:Rt((M-h)/n,-45,45),v=b.air||h<3?0:Rt(M*Ie(u,Math.atan2(b.vx,b.vz))/n,-45,45);if(b.longG+=(E-b.longG)*Math.min(1,n*14),b.latG+=(v-b.latG)*Math.min(1,n*14),s)return Ww(n,t);let w=b.i,y=1/0;for(let F=Math.max(0,b.i-8);F<=Math.min(et.n,b.i+12);F++){let W=(e[F].pos.x-b.x)**2+(e[F].pos.z-b.z)**2;W<y&&(y=W,w=F)}b.i=w;let p=e[w],S=Math.atan2(p.t.x,p.t.z),U=(b.x-p.pos.x)*p.r.x+(b.z-p.pos.z)*p.r.z,A=(b.x-p.pos.x)*p.t.x+(b.z-p.pos.z)*p.t.z,N=de-.55;if(b.rub=Math.max(0,b.rub-n*.8),Math.abs(U)>N){let F=Math.sign(U),W=U-F*N;b.x-=p.r.x*W,b.z-=p.r.z*W;let H=b.vx*p.r.x+b.vz*p.r.z;if(H*F>0){let z=Math.hypot(b.vx,b.vz),Z=Math.abs(H),rt=b.vx*p.t.x+b.vz*p.t.z,J=Math.sign(rt)||(Math.cos(Ie(b.h,S))<0?-1:1);rt=J*Math.max(Math.abs(rt),z*(1-Rt((Z-4)/80,0,Ve.railHit))),b.rub=Math.min(1,b.rub+n*2.6),rt-=J*Math.max(0,Math.abs(rt)-Ve.railSpeed)*b.rub**1.5*Ve.railDrag*n,b.vx=p.t.x*rt,b.vz=p.t.z*rt;let pt=S+(J<0&&z>12?Math.PI:0),lt=Ie(b.h,pt),Ct=F*(Math.sin(b.h)*p.r.x+Math.cos(b.h)*p.r.z)>.05;Z>7&&Ct?b.h+=lt*.7:(Ct||z<8)&&(t||z>8)&&(b.h+=Math.sign(lt)*Math.min(Math.abs(lt),2.8*n)),Z>9&&b.scrape<=0&&(cn(110,.12),Ms=Math.min(.5,Z/40)),Z>22&&b.drifting&&Mf(!1)}Math.hypot(b.vx,b.vz)>8&&(b.scrape=.12,hn.settings.particles&&Math.random()<n*90&&Ze.spark(b.x+p.r.x*F*.9,b.y+.5,b.z+p.r.z*F*.9,b.vx*.5,b.vz*.5)),U=F*N}if(w===0&&A<0){b.x-=p.t.x*A,b.z-=p.t.z*A,b.vx=b.vz=0;let F=Ie(b.h,S);t&&(b.h+=Math.sign(F)*Math.min(Math.abs(F),2.8*n))}let R=e[Rt(w+(A>=0?1:-1),0,et.n)],C=Rt(Math.abs(A)/sn,0,1),D=(Math.abs(R.lift-p.lift)>1?p.y:p.y+(R.y-p.y)*C)+Un({bank:p.bank+(R.bank-p.bank)*C},U);W_(n,D,S),X_(n);for(let F of et.pads)!b.air&&Math.hypot(F.x-b.x,F.z-b.z)<3&&b.boost<.9&&ji(1.1,"BOOST PAD");for(let F of et.hazards){let W=Math.hypot(F.x-b.x,F.z-b.z),H=b.y-F.y<1.6;if(!F.hit&&H&&W<2.3)F.hit=!0,F.fly={x:b.vx*.7,y:9,z:b.vz*.7},Sm.push({at:Ne,hz:F,fly:{...F.fly}}),b.vx*=.55,b.vz*=.55,b.hurt=1,b.boost=0,Mf(!1),Ms=.6,uc.crashes++,xi("CRASH!"),cn(70,.35,.14),kw(60);else if(!F.hit&&!F.passed&&b.i>F.i&&(F.passed=!0,H&&W<4.2&&Math.hypot(b.vx,b.vz)>30&&(ji(.45,"NEAR MISS"),hn.settings.particles)))for(let z=0;z<9;z++)Ze.spark((b.x+F.x)/2,b.y+.5+Math.random(),(b.z+F.z)/2,b.vx*.7,b.vz*.7)}Yu(we,et,n,b.i,ce?null:b);for(let F of cc())F.i>b.i+2?F.ahead=!0:F.ahead&&b.i>F.i+2&&(F.ahead=!1,pn("passed"),xi(`Passed ${F.name}!`,.9),cn(600,.12));let G=!1;for(let F of cc()){let W=(F.x-b.x)*o+(F.z-b.z)*a,H=Math.abs((F.x-b.x)*a-(F.z-b.z)*o);W>3&&W<18&&H<2.2&&l>30&&(G=!0)}let K=b.draft;b.draft=G?b.draft+n:Math.max(0,b.draft-n*2),K<=.3&&b.draft>.3&&xi("SLIPSTREAM",.8),b.draft>1.6&&(ji(.9,"SLINGSHOT"),b.draft=0);for(let F of cc()){let W=b.x-F.x,H=b.z-F.z,z=Math.hypot(W,H);if(z<2.5&&z>.01&&Math.abs(b.y-F.car.position.y)<2){let Z=(2.5-z)*.5;b.x+=W/z*Z,b.z+=H/z*Z,Ms=Math.max(Ms,.12)}}if(jr<et.cps.length&&w>=et.cps[jr]){Rf=et.cps[jr];let F=Ii?.splits?.[jr];ac.push(Ne),jr++,xi(`Checkpoint ${jr} \xB7 ${ma(V_())}`);let W=Ne-(F||we[0].times[Rf]),H=W<0;if(X("#split").textContent=`${H?"\u2212":"+"}${Math.abs(W).toFixed(2)}`,!F){let z=document.createElement("span");z.textContent=" to gold",X("#split").append(z)}X("#split").className=H?"gain":"loss",um=3,cn(H?780:560)}b.wrong=Math.abs(Ie(b.h,S))>2&&Math.hypot(b.vx,b.vz)>3?b.wrong+n:0,b.wrong>1&&xi(ci?"WRONG WAY":`WRONG WAY  (${Ki("reset")[0]} to reset)`,.3);let k=Math.floor(Ne*20);for(;eo.length<=k;)eo.push([+b.x.toFixed(2),+b.y.toFixed(2),+b.z.toFixed(2),+wm().toFixed(3)]),Mm.push(zx(b,Bn,we));w>=et.finish&&Xw()}var Ff=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:""),vm="",If="";function Xw(){Wt="done",Y_=1.5;let n=!Ii||Ne<Ii.time,t=1+(ce?ya().filter(u=>u.time&&u.timeOn===et.id&&u.time<Ne).length:we.filter(u=>u.i>=et.finish).length);n&&Mt.set(gc(et.id),{time:Ne,splits:ac,path:eo});let e=we.find(u=>Ne<=u.finishTime)?.medal;wx(e,et.id),pn("races"),pn("in-"+et.biomeName),t===1&&pn("wins"),e&&pn("medals"),e==="Gold"&&pn("golds"),uc.crashes||pn("clean"),et.biome.storm&&pn("storm"),et.mirror&&pn("mirror"),et.id===jn()&&(pn("daily"),Mt.get("streak")?.day!==jn()&&pn("days"));let i=[...we].reverse().find(u=>u.finishTime<Ne);Js=1.6,X("#resTitle").textContent=e&&!Le?`${e} medal, ${ma(t)} place`:`${ma(t)} place`,X("#resTime").textContent=ai(Ne);let s=Ii&&Math.abs(Ne-Ii.time)<.005;X("#resNote").textContent=s?`Exactly your best (${ai(Ii.time)})`:n?Ii?`New best, ${(Ii.time-Ne).toFixed(2)} s faster`:"First finish on this track":`+${(Ne-Ii.time).toFixed(2)} s off your best (${ai(Ii.time)})`,X("#resGoal").textContent=i?`Only ${(Ne-i.finishTime).toFixed(2)} s off the ${i.medal.toLowerCase()} time`:"You beat the gold time",X("#resMedals").replaceChildren(...we.map(u=>Q_(u,Ne<=u.finishTime,`${u.medal}
${ai(u.finishTime)}`)));let r=s_(ac,Ne,we,[...et.cps,et.finish]);X("#resPace").textContent=r.map(u=>sa[u]).join(" "),X("#resPace").ariaLabel="Pace, part by part: "+r.map(u=>u.toLowerCase()||"slower than bronze").join(", "),X("#resWhere").textContent=`${qe[et.biomeName].emoji} ${et.name}${Ff(et)}`,Le&&Px(Le,[{name:$r,at:Ne},...we.map(u=>({name:u.name,at:Ne+(u.finishTime-u.clock)/u.form}))].sort((u,m)=>u.at-m.at).map(u=>u.name)),Zw(),$w();let o=n_(ac,Ne,Ii);X("#resSplits").replaceChildren(...o.map((u,m)=>{let d=document.createElement("li"),g=Math.abs(u)<.005;return d.className=g?"":u<0?"gain":"loss",d.textContent=`Part ${m+1}
${g?"even":(u<0?"\u2212":"+")+Math.abs(u).toFixed(2)}`,d})),X("#resSplits").hidden=!o.length;let a=et.id===jn()?e_():0;X("#resStreak").textContent=a>1?`${a} days in a row on the daily track`:"";let l=Pi?.id===et.id?Ne-Pi.time:null;X("#resChallenge").textContent=l===null?"":l<0?`You beat their time by ${(-l).toFixed(2)} s. Send it back!`:`${l.toFixed(2)} s behind the time you were sent`;let c=Dp(et.id,Ne);vm=r_({game:Oi.gameName,id:et.id,name:et.name,emoji:et.biome.emoji,time:Ne,medal:e,place:ma(t),pace:r,...uc,days:a,link:c});let h=(u,m)=>Object.keys(u).indexOf(m).toString(36);If=et.id&&Dp(et.id,Ne,`${h(ys,ts)}${h(zi,Zs)}${Mp(eo,Ne,et)}`),X("#shareGhost").textContent="Send my ghost",X("#shareGhost").hidden=!If,X("#share").textContent="Share result",ce&&ce.done(et.id,+Ne.toFixed(2)),mm(),rn("results"),[523,659,784].forEach((u,m)=>setTimeout(()=>cn(u,.2),m*130))}var nm=0,Sf=0,A_=0;function q_(n){if(Wt!=="race"||Ge>0)return;let t=Math.hypot(b.vx,b.vz),e=t*n/1e3;if(pn("km",e),pn("secs",n),et.roam&&pn("roamKm",e),Gl("top",t*3.6),b.drifting&&!b.air?(nm+=n,pn("drift",n),Gl("longDrift",nm)):b.drifting||(nm=0),b.air?(Sf+=n,Sf>.25&&pn("air",n),Gl("longAir",Sf)):Sf=0,(A_-=n)<0){A_=1;for(let i of Up())ga(`\u2B50 Goal done: ${i.text}`,!0)}}var fm=0,ga=(n,t=!1)=>{X("#toast").textContent=n,fm=4,t&&cn(1040,.18,.05)};function $w(){let n=[...Up().map(t=>`\u2B50 Goal done: ${t.text}`),...Fp().map(t=>`${t.icon} New badge: ${t.name}`)];X("#resNews").replaceChildren(...n.map(t=>{let e=document.createElement("li");return e.textContent=t,e})),X("#resNews").hidden=!n.length,Ws()}var mn="",Mm=[],Sm=[],yr=null,Y_=0,Be=kx(Ae);In&&(Be.shot="Chase");var Z_=0;function J_(n,t={path:eo,tape:Mm,hits:Sm,time:Ne}){if(n!=="photo"&&!yr){if(t.path.length<40)return;Z_=t.time,yr={car:{...b},clocks:we.map(e=>e.clock),aside:we.map(e=>e.dodge)},Be.load({track:et,...t}),Ze.clear(),yc(),Js=0}mn=n}function Of(){yr&&(Object.assign(b,yr.car),we.forEach((n,t)=>{n.clock=yr.clocks[t],n.dodge=yr.aside[t],et.roam||Zu(n,et)}),Ze.clear()),mn="",yr=null,Be.paused=!1}function qw(n){Be.play(n)&&(Ze.clear(),yc());let t=Be.pose(b,Bn);we.forEach((e,i)=>{e.clock=t?t[i]:Be.time,e.dodge=t?t[i+we.length]:0,Zu(e,et)});for(let{hz:e,fly:i}of Be.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});mn==="watch"&&document.activeElement!==X("#filmAt")&&(X("#filmAt").value=Be.time),X("#filmTime").textContent=ai(Be.time)}function bm(n,t){J_(n,t),mn===n&&(X("#film").dataset.how=n,X("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",X("#filmAt").max=Be.length,X("#filmNote").textContent="Drag the picture to look around",vc(),rn("film"))}function Em(){if(mn==="photo")return mn="",rn("pause");if(Wt==="menu")return Mc(),hy(),rn("records");In||ce?Of():mn="back",rn("results")}function vc(){X("#filmPlay").textContent=Be.paused?"Play":"Pause",X("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[Be.speed]}`,X("#filmShot").textContent=`Camera: ${Be.shot}`}var Yw=()=>{mn==="watch"&&Be.shot!=="Free"&&(Be.shot="Free",Be.free.yaw=Math.atan2(Ae.position.x-b.x,Ae.position.z-b.z),vc())},wf=(n,t,e=1)=>{Yw();let i=Be.free;i.yaw+=n,i.up=Rt(i.up+t,.02,1.45),i.far=Rt(i.far*e,3.6,40)};function Zw(){X("#resCup").hidden=!Le,X("#again").textContent=Le?ea(Le)?"To the podium":"Next race":"Race again",Le&&(X("#resCupName").textContent=`${oi[Le.k].name}, ${ea(Le)?"final points":`after race ${Le.race} of ${oi[Le.k].tracks.length}`}`,X("#resCupList").replaceChildren(...Rp(Le).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===$r&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function K_(n){let t=Ku();if(ce){X("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Le=t?.k===n?t:Ap(n,X("#cupLevel").value),Vn(Ju(Le))}function Jw(){let n=Rp(Le),t=1+n.findIndex(o=>o.name===$r),{name:e,prize:i}=oi[Le.k],s=qr()[e]===1;Of(),Lx(Le,t),Mt.set("cupLevel",Le.level),Wt="podium";let r=Nf.show(et,n.map(o=>o.name===$r?{me:!0}:{car:we.find(a=>a.name===o.name).car}));Object.assign(b,{x:r.x,y:r.y,z:r.z,h:r.h,i:et.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),oc=0;for(let o in Bn)Bn[o]=0;Ze.clear(),Js=t<4?6:0,X("#podTitle").textContent=`${Cp[t]||"\u{1F3C1}"} ${ma(t)} in the ${e}`,X("#podText").textContent=t===1?s?`You won it again, on ${Le.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,X("#podList").replaceChildren(...n.map(o=>{let a=document.createElement("li"),l=document.createElement("b");return o.name===$r&&(a.className="you"),l.textContent=o.points,a.append(o.name+" ",l),a})),X("#podAgain").onclick=(o=>()=>K_(o))(Le.k),Le=null,ry(),rn("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((o,a)=>setTimeout(()=>cn(o,.3),a*170))}function j_(){X("#cupList").replaceChildren(...Dx(K_)),X("#cupLevel").value=kl[Mt.get("cupLevel")]?Mt.get("cupLevel"):"Normal",X("#cupNote").textContent=Ku()?"You can carry on with the cup you started. Starting another one replaces it.":""}function Q_(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var wm=(n=b)=>n.h+(n.drifting?n.steer*.2:0);function Tm(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=hn.settings.detail?1:0}function Kw(n,t){let e=new Set;for(let a of mn&&mn!=="photo"?[]:ya()){let l=Qr.get(a.id);l&&l.userData.paint!==a.paint&&(l.userData.skin.color.set(zi[a.paint]),l.userData.paint=a.paint),l&&l.userData.kind!==a.car&&(zn.remove(l),l=null),l||(l=xr(zi[a.paint],!1,a.car),l.userData.kind=a.car,l.userData.paint=a.paint,zn.add(l),Qr.set(a.id,l),fc&&Tm(l,fc),l.position.set(a.p[0],a.p[1],a.p[2]));let[c,h,u,m,d,g]=a.p,_=Math.min(.4,(t-a.seen)/1e3),f=c+d*_,x=u+g*_,M=Math.hypot(f-l.position.x,x-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Ce(l.position.x,f,M),Ce(l.position.y,h,M),Ce(l.position.z,x,M)),l.rotation.y+=Ie(l.rotation.y,m)*M;for(let E of l.userData.wheels)E.spin.rotation.x+=Math.hypot(d,g)*n/.52;e.add(a.id)}let i=Wt==="race"||Wt==="paused"||Wt==="done",s=li?.car.visible?[{id:"ghost",name:"Their ghost",colour:am[li.colour],x:li.car.position.x,y:li.car.position.y,z:li.car.position.z,h:li.car.rotation.y}]:[],r=et.roam&&Wt==="race"&&(et.events.target||et.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];Hw.update(i&&(!mn||mn==="photo")?ya().map(a=>{let l=Qr.get(a.id);return{id:a.id,name:`${a.paint} ${a.car}`,colour:am[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],b,n);for(let[a,l]of Qr)l.visible=e.has(a)&&Wt!=="menu",(ce&&!ce.peers.has(a)||!ce)&&(zn.remove(l),Qr.delete(a))}function ty(){let n=document.createElement("li");n.textContent=`You: ${Zs} ${ts}`;let t=ce&&[...ce.peers.values()].find(e=>e.k);X("#mpFollow").hidden=!t,X("#mpWins").textContent=ey(),t&&(X("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),X("#mpList").replaceChildren(n,...ce?[...ce.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${e.paint} ${e.car}`,i}):[])}var xa={},dm=0,pm=0,ey=()=>ce&&Object.keys(xa).length?`Wins so far: you ${xa.me||0}${[...ce.peers.values()].map(n=>`, ${n.paint} ${n.car} ${xa[n.id]||0}`).join("")}`:"";function mm(){let n=ce&&!et.roam?[...ce.peers.values()].filter(e=>e.time&&e.timeOn===et.id):[];if(X("#resFriends").hidden=!n.length,!(ce&&!et.roam&&Wt==="done"?ya().some(e=>!(e.time&&e.timeOn===et.id)):!0)&&n.length&&dm!==pm&&!n.some(e=>e.counted)){dm=pm;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+Ne.toFixed(2)?e.id:"me";xa[i]=(xa[i]||0)+1}X("#resWins").textContent=ey();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!ce;X("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${e.paint} ${e.car}: ${ai(e.time)}`,i}))}var jw=(n=yr?.car||b)=>({k:Wt==="menu"||!n?"":et.id,p:n?[n.x,n.y,n.z,wm(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function vs(n){let t=!!(Oi.multiplayer.url&&Oi.multiplayer.key),e=Mt.get("mpAge");X("#mpWho").hidden=!t,X("#mpAge").hidden=!t||e!==null,X("#mpOut").hidden=!t||!!ce||e!==!0,X("#mpIn").hidden=!ce,X("#mpRoom").textContent=ce?ce.code:"",n!==void 0?X("#mpNote").textContent=n:t?e===!1&&(X("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):X("#mpNote").textContent="Playing with friends isn't switched on yet.",ty()}var R_=null,gm=0,da=null,Qw=()=>R_||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{R_=null,e.remove(),t()},document.head.append(e)});async function ny(n){if(Mt.get("mpAge")!==!0)return;iy(),vs("Joining\u2026");let t=++gm,e;try{e=await Qw()}catch{return vs("Can't load the friends part of the game. Check your connection and try again.")}t!==gm||ce||(ce=e.joinRoom(Oi.multiplayer,n,{paint:Zs,car:ts},{paint:Object.keys(zi),car:Object.keys(ys)},jw,{players(){ty()},go(i){Wt==="race"&&et.id===i&&!et.roam||Vn(i)},done(){Wt==="done"&&mm()},news(i,s){ga(`${i.paint} ${i.car} ${s==="in"?"joined":s==="out"?"left":`says: ${vp[s]}`}`),cn(s==="out"?330:740,.1,.05),Wt==="done"&&mm()},status(i){i==="full"?(ce=null,vs(`That room is full (${4} players).`)):vs(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&da?ga("Connection to your friends lost. Trying again\u2026"):i==="in"&&da===!1&&ga("Back with your friends"),i==="in"?da=!0:da&&(da=!1)}}),vs("Joining\u2026"))}function iy(){gm++,da=null,xa={},dm=0;let n=ce;ce=null,n?.leave(),vs("")}function C_(n,t){let e=Math.max(0,Ne-Df)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(Wt==="race"||Wt==="paused")&&Ge<=0&&!!r,n.visible&&(n.position.set(Ce(s[0],r[0],o),Ce(s[1],r[1],o),Ce(s[2],r[2],o)),n.rotation.y=s[3]+Ie(s[3],r[3])*o)}function tT(n,t,e,i){if(et.roam)return Math.atan((et.heightAt(n+e*1.4,t+i*1.4)-et.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=et.S[Math.max(0,b.i-1)],r=et.S[Math.min(et.n,b.i+1)];return s.lift>r.lift+1?lc:Math.atan((r.y-s.y)/(2*sn))*(s.t.x*e+s.t.z*i)}function eT(n,t){if(!et.roam)for(let e of cc()){let i=Math.abs(e.i-b.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&Wt==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,In?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!hn.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of k_)Math.random()<n*26&&Ze.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,et.S[e.i].patch?et.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function Pf(n,t){let e=Math.hypot(b.vx,b.vz),i=Wt==="race"||!!mn,s=b.boost>0&&i,r=Math.sin(b.h),o=Math.cos(b.h),a=Sn.userData;Sn.position.set(b.x,b.y,b.z),Sn.rotation.y=wm();let l=In?.5:1;a.body.rotation.z=Rt(Bn.roll,-.12,.12)*l,a.body.rotation.x=Rt(Bn.pitch+(b.air?-.06:0),-.11,.11)*l,a.body.position.y=Rt(Bn.y,-.22,.1)*l;for(let k of et.hazards)k.fly&&k.hit&&Wt!=="paused"&&(k.mesh.position.x+=k.fly.x*n,k.mesh.position.y+=k.fly.y*n,k.mesh.position.z+=k.fly.z*n,k.fly.y-=24*n,k.mesh.rotation.x+=9*n,k.mesh.position.y<-60&&(k.fly=null));let c=Je.brake&&Wt==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,oc=Ce(oc,b.air?0:Math.atan(et.S[b.i].bank),Math.min(1,n*10)),Sn.rotation.z=oc,lc=Ce(lc,b.air?Math.atan(b.vy/Math.max(20,e))*.6:tT(b.x,b.z,r,o),Math.min(1,n*14)),Sn.rotation.x=-lc;for(let k of a.flames)k.visible=s,s&&k.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,In?1:.75+Math.random()*.6);let{particles:h,shake:u}=hn.settings,m=!!et.biome.storm,d=!et.roam&&!!et.S[b.i].tunnel;for(let k of a.wheels)k.spin.rotation.x+=e*n/.52,k.front&&(k.hub.rotation.y=Rt(b.steer*.42-(b.drifting?b.lead*.9:0),-.5,.5));if(i&&!b.air&&Ge<=0){let k=!b.drifting&&Math.abs(b.steer)>.8&&e>32;if(k_.forEach((F,W)=>{let H=b.x-r*1.32+o*F,z=b.z-o*1.32-r*F,Z=b.y+Math.sin(oc)*F;b.drifting&&Ze.mark(W,H,Z,z),h&&(b.drifting?(Math.random()<n*40&&Ze.puff(H,Z+.35,z,b.charge>2.4?16743092:b.charge>1.7?16755797:b.charge>=Ve.longDrift?8837375:16053752,-b.vx*.1,1.4,-b.vz*.1,.7,2.5,.7,.42),b.charge>=Ve.longDrift&&Math.random()<n*14&&Ze.spark(H,Z+.1,z,b.vx*.55,b.vz*.55)):m&&e>16&&!et.S[b.i].tunnel?Math.random()<n*e*.5&&Ze.puff(H,Z+.25,z,et.biome.dust,b.vx*.35,1.6,b.vz*.35,.5,3,.4,.3):et.S[b.i].patch&&e>10?Math.random()<n*25&&Ze.puff(H,Z+.3,z,et.biome.dust,-b.vx*.08,1,-b.vz*.08):k&&Math.random()<n*40&&Ze.puff(H,Z+.25,z,14672874,b.vx*.6,.7,b.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(Je.gas||Ss)&&!Je.brake)for(let F of[-.55,.55])Math.random()<n*10&&Ze.puff(b.x-r*2.45+o*F,b.y+.47,b.z-o*2.45-r*F,11449792,b.vx*.86,.4,b.vz*.86,.24,1.2,.2,.3)}if((!b.drifting||b.air||!i)&&Ze.lift(),Ze.streak(n,e,In||Wt!=="race"?0:Math.max(Rt((e-38)/30,0,1)*.55,b.draft>.1?.8:0)),Js>0&&!In&&h){Js-=n;for(let k=0;k<3;k++)Ze.puff(b.x+r*12+(Math.random()-.5)*14,b.y+6+Math.random()*3,b.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}Ze.update(n),Ze.drift(n,Ae.position,!d&&!In&&(h||!!et.biome.storm),!h);let g=Wt==="race"||mn==="watch"&&!Be.paused;if(m_(g||Wt==="menu"?et.biome.storm:"",d),m&&h&&i&&Ge<=0){for(let k of cc())if(Math.abs(k.i-b.i)<45&&Math.random()<n*14){let F=et.S[k.i].t;Ze.puff(k.x-F.x*1.6,k.car.position.y+.4,k.z-F.z*1.6,et.biome.dust,F.x*14,1.8,F.z*14,.55,3.4,.5,.3)}}Wt!=="paused"&&eT(n,i&&Ge<=0),C_(O_,Ii?.path),li&&C_(li.car,li.path);let _=Ae.aspect<1?1.3:1,f=to==="Far"?1.6:1,x=(8.4+(s&&!In?1.2:0))*_*f,M=b.drifting?b.h+Ie(b.h,Math.atan2(b.vx,b.vz))*.5:b.h;if(In||Wt!=="race")$s=M,rc=0;else for(let k=n;k>0;k-=.01){let F=Math.min(.01,k);rc+=(Ie($s,M)*200-rc*24)*F,$s+=rc*F}let E=new $(b.x-Math.sin($s)*x,b.y+3.35*_*f,b.z-Math.cos($s)*x);Cf.lerp(E,1-Math.exp(-11*n)),Ae.position.copy(Cf);let v=b.vx*o-b.vz*r,w=!In&&Wt==="race";for(let k=n;k>0;k-=.01){let F=Math.min(.01,k);Ef+=(((w?Rt(-v*.09,-1.7,1.7):0)-sc)*55-Ef*11)*F,sc+=Ef*F,ic+=((b.y+(w?Bn.y*2.2:0)-fa)*110-ic*15)*F,fa+=ic*F}w||(fa=b.y,ic=0),Ae.position.x+=Math.cos($s)*sc,Ae.position.z-=Math.sin($s)*sc,Ae.position.y=fa+3.35*_*f,Ms=Math.max(0,Ms-n*1.6);let y=u?Ms+(s?.06:0)+Rt((e-42)/12,0,1)*.055:0;if(Ae.position.x+=(Math.random()-.5)*y,Ae.position.y+=(Math.random()-.5)*y,Ae.lookAt(b.x+r*6,Ce(b.y,fa,.5)+1.5,b.z+o*6),to==="Bonnet"&&Wt!=="menu"){let k=Math.sin(M),F=Math.cos(M);Ae.position.set(b.x+k*.8,b.y+1.62,b.z+F*.8),Ae.position.x+=(Math.random()-.5)*y*.4,Ae.position.y+=(Math.random()-.5)*y*.4,Ae.lookAt(b.x+k*14,b.y+1.1,b.z+F*14)}if(Wt==="podium")Nf.film(Ae,n);else if(Am){pa+=In?0:n*.35;let k=Ae.aspect<1?9.5:7.4;Ae.position.set(b.x+Math.sin(b.h+pa)*k,b.y+2.3,b.z+Math.cos(b.h+pa)*k),Ae.lookAt(b.x,b.y+.75,b.z)}else if(Wt==="menu"){pa+=In?0:n*.13;let k=b.h+Math.sin(pa)*.55-.35,F=Ae.aspect<1?17:13;Ae.position.set(b.x+r*3+Math.sin(k)*F,b.y+2.6,b.z+o*3+Math.cos(k)*F),Ae.lookAt(b.x+r*3,b.y+1.1,b.z+o*3)}ay(mn!=="watch"&&["podium","menu","done"].includes(Wt)),tm=Ce(tm,In||Wt!=="race"?0:Rt(Bn.roll,-.1,.1)*.45,Math.min(1,n*6)),Ae.rotateZ(-tm);let p=In?64:62+Rt(e/Ve.top,0,1.2)**1.5*17+(s?7+b.punch*9:0);Ae.fov=Ce(Ae.fov,p,Math.min(1,n*(s&&b.punch>.5?10:5))),Ae.updateProjectionMatrix(),mn&&Be.film(b,n),Kw(n,performance.now()),et.sky.position.set(Ae.position.x,0,Ae.position.z),et.roam&&et.frame(b,Wt==="paused"?0:n,!!ce,hn.settings.level==="low",()=>{cn(392,.35,.05),cn(494,.35,.05)});for(let k of et.slices)k.visible=k.userData.z-b.z>-350&&k.userData.z-b.z<750;Qi.position.set(b.x-38,b.y+44,b.z-28),Qi.target.position.set(b.x,b.y,b.z),X("#time").textContent=ai(Ne);let S=et.roam?et.events.line||et.traffic.line:"";X("#event").textContent!==S&&(X("#event").textContent=S),um>0&&(um-=n)<=0&&(X("#split").textContent="");let U=X("#lights"),A=Wt==="race"&&!et.roam&&Ne<.8?Ge>0?String(3-Math.ceil(Ge)+1):"go":"";U.dataset.n!==A&&(U.dataset.n=A),U.classList.toggle("now",Ge>0&&Ge<.7);let N=Math.round(e*3.6);X("#speed").textContent=N,X("#gear").textContent=zw.draw(N,s,n),X("#place").textContent=et.roam?et.count():ma(V_()),(E_-=n)<=0&&(E_=.2,X("#gap").textContent=Wt==="race"&&Ge<=0&&!et.roam?Vw():""),X("#progress").style.width=Rt((b.i-et.start)/(et.finish-et.start),0,1)*100+"%";let R=b.nitro>=cm-.001&&Wt==="race"&&Ge<=0;X("#charge").style.width=b.nitro*100+"%",X("#meter").classList.toggle("ready",R),X("#tNitro").classList.toggle("ready",R);let C=R?ci?"NITRO READY":z_?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${Ki("nitro")[0].toUpperCase()}`:"NITRO";X("#meterName").textContent!==C&&(X("#meterName").textContent=C),X("#rush").classList.toggle("on",s&&!In);let D=0,G=Rt(Math.round(e*1.8/sn),25,70);for(let k=b.i+8;k<Math.min(et.n,b.i+G);k++)if(Math.abs(et.S[k].curve)>.016){D=Math.sign(et.S[k].curve);break}(Wt!=="race"||Ge>0)&&(D=0),D!==w_&&(w_=D,X("#turn").textContent=D?D>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",D&&cn(D>0?700:760,.07,.045)),Wt==="race"?vr.update({counting:Ge>0,bend:D,speed:e,drifting:b.drifting,ready:b.charge>=Ve.longDrift,nitro:R}):vr.hide(),F_.draw(b,ce?ya().map(k=>({x:k.p[0],z:k.p[2],paint:parseInt(am[k.paint].slice(1),16)})):et.roam?et.traffic.dots:we,zi[Zs]);let K=b.drifting&&!b.air?Rt(.35+Math.abs(Ie(b.h,Math.atan2(b.vx,b.vz)))*1.2,0,1):0;uf(g,e,K,s,Wt==="race"&&b.scrape>0),nT(g&&Ge<=0,n,r,o),sy()}var ec=0;function nT(n,t,e,i){let s=99,r=null,o=ce?[...Qr.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(b.vx,b.vz)})):et.roam?et.traffic.heard:we.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-b.x,c.z-b.z);h<s&&(s=h,r=c)}if(!r||!n){hf(!1),ec=0;return}let a=r.x-b.x,l=r.z-b.z;hf(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,ec&&t>0&&Math.abs(ec-s)<6?(ec-s)/t:0),ec=s}var nc=0;function sy(){let n=et.roam?.3:Rt((b.i-et.start)/(et.finish-et.start),0,1),t=Wt==="podium"?.9:Wt==="paused"?nc:Wt!=="race"?0:Ge>0?.2:b.boost>0||b.charge>1?1:n>.8?.9:.4+n*.4;nc+=(t-nc)*(t>nc?.05:.01),__(et.roam?et.placeAt(b):et.biomeName,et.id,nc,Wt==="paused")}function rn(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&X(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==Am&&rT(n==="garage"),n==="title"&&et&&iT()}function iT(){let n=Mt.get(gc(et.id)),t=Pi?.id===et.id,e=n&&we.find(r=>n.time<=r.finishTime)?.medal,i=qe[et.biomeName];X("#trackName").textContent=`${i.emoji} ${et.id===jn()?"Today: ":""}${et.name}, ${i.label}${Ff(et)}`,X("#bestLine").textContent=n?`Your best on this track: ${ai(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Can you beat all three?",X("#titleMedals").replaceChildren(...we.map(r=>Q_(r,n&&n.time<=r.finishTime,`${r.name}
${r.medal} ${ai(r.finishTime)}`)));let s=Lp();X("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",X("#challenge").hidden=!t,t&&(X("#challenge").textContent=`You've been challenged: beat ${ai(Pi.time)} on this track.${Pi.ghost?" Their ghost will race you.":""}`),X("#daily").textContent=t?"Race the challenge":"Race today's track",X("#toToday").hidden=!t||et.id===jn()}function Mc(){Of(),Ws(),Wt="menu",Le=null,Nf.hide(),ym(Pi?.id||jn()),xc(et.start-3),Ne=0,Ze.clear(),Yu(we,et,0),yc(),Js=0,rn("title")}var Bf=()=>{if(Wt==="race"){Ws(),Wt="paused";for(let n in Je)Je[n]=!1;rn("pause")}},zf=()=>{Wt==="paused"&&(Wt="race",rn(null))};document.title=`${Oi.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Oi.gameName);var ry=()=>X("#paints").replaceChildren(...Object.entries(zi).map(([n,t])=>{let e=document.createElement("button"),i=B_(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===Zs),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(Sn.userData.skin.color.set(t),X("#paintNote").textContent=i?"":`Win the ${lm(n).name} to unlock ${n} paint.`,!!i){Zs=n,Mt.set("paint",n),ce?.change({paint:n});for(let s of X("#paints").children)s.ariaPressed=String(s===e)}},e}));ry();var dc=zl[Mt.get("rims")]&&Zr()>=zl[Mt.get("rims")][1]?Mt.get("rims"):"Chrome",kf=n=>{(n!=="Chrome"||Sn.userData.rimSkin)&&Ex(Sn,zl[n][0])},sT=()=>X("#rims").replaceChildren(...Object.entries(zl).map(([n,[t,e]])=>{let i=document.createElement("button"),s=Zr()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===dc),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(kf(n),X("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${Zr()}. Daily goals earn them.`,!!s){dc=n,Mt.set("rims",n);for(let r of X("#rims").children)r.ariaPressed=String(r===i)}},i}));kf(dc);function oy(){X("#cars").replaceChildren(...Object.entries(ys).map(([n,t])=>{let e=document.createElement("button"),i=wp(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===ts),e.onclick=()=>{if(!i){Rm(n),I_(n),X("#carNote").textContent=Tx(n);return}oT(n),oy(),X("#cars [aria-pressed=true]").focus()},e})),I_(ts)}function I_(n){let t=ys[n];X("#carNote").textContent=t.about,X("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var Am=!1,pa=0;function rT(n){Am=n,pa=.6;for(let t of we)t.car.visible=!n&&!et?.roam&&!ce;n?(oy(),sT(),X("#paintNote").textContent=X("#rimNote").textContent=""):(Rm(ts),Sn.userData.skin.color.set(zi[Zs]),kf(dc))}function ay(n){if(!n){Ae.view?.enabled&&Ae.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=X(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return ay(!1);t>e?Ae.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Ae.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function oT(n){Rm(n),n!==ts&&(ts=n,Mt.set("car",n),ce?.change({car:n}))}var P_=ts;function Rm(n){if(n===P_)return;P_=n;let t=Sn;Sn=xr(zi[Zs],!1,n),Sn.position.copy(t.position),Sn.rotation.copy(t.rotation),kf(dc),zn.remove(t),zn.add(Sn),fc&&Tm(Sn,fc),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var Tf=["Chase","Far","Bonnet"],to=Tf.includes(Mt.get("view"))?Mt.get("view"):"Chase",ly=()=>{X("#view").textContent=`Camera: ${to}`};function cy(){to=Tf[(Tf.indexOf(to)+1)%Tf.length],Mt.set("view",to),ly(),Wt==="race"&&xi(`${to} camera`,.8)}X("#view").onclick=cy;ly();X("#daily").onclick=()=>Vn(Pi?.id||jn());X("#roam").onclick=()=>Vn("roam");X("#isles").onclick=()=>Vn("roam-isles");X("#tourOpen").onclick=()=>{Cm(),rn("tour")};X("#podDone").onclick=()=>{Mc(),j_(),rn("cups")};X("#garageOpen").onclick=()=>rn("garage");X("#cupsOpen").onclick=()=>{j_(),rn("cups")};X("#cupLevel").append(...Object.keys(kl).map(n=>new Option(n,n)));X("#cupLevel").onchange=n=>Mt.set("cupLevel",n.target.value);X("#recordsOpen").onclick=()=>{hy(),rn("records")};function hy(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};X("#starCount").textContent=`You have ${Zr()} star${Zr()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,X("#goalList").replaceChildren(...of().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":`${Math.floor(a.have*10)/10} of ${a.n}`),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;X("#totals").replaceChildren(...[["Races",Ye("races")],["First places",Ye("wins")],["Distance",`${Ye("km").toFixed(Ye("km")<10?1:0)} km`],["Time driving",e(Ye("secs"))],["Top speed",`${Math.floor(Ye("top"))} km/h`],["Longest drift",`${Ye("longDrift").toFixed(1)} s`],["Longest jump",`${Ye("longAir").toFixed(1)} s`],["Near misses",Ye("near")],["Rivals passed",Ye("passed")]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=af();X("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,X("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won||a.n===1?"":` (${Math.floor(a.have)} of ${a.n})`)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=Mt.names().filter(a=>/^best4\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=Xr(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];X("#bestNone").hidden=!!o.length,X("#bestRuns").replaceChildren(...o.map(a=>{let l=Mt.get(gc(a)),c=Ll(a),h=n("li",""),u=`${c.name}${Ff({mirror:c.mirror,biome:c.storm?Hr(c.place):{}})}`;h.append(n("span",`${qe[c.place].emoji} ${u}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?sa[Ep(r[a])]+" ":""}${ai(l.time)}`));let m=n("button","Race");if(m.ariaLabel=`Race ${u}`,m.onclick=()=>Vn(a),h.append(m),l.path){let d=n("button","Watch");d.ariaLabel=`Watch ${u}`,d.onclick=()=>{ym(a),xc(et.start),bm("watch",{path:l.path,time:l.time})},h.append(d)}return h}))}var Lf=!1,pc=!1,L_=()=>(Lf?"m":"")+(pc?"s":"");X("#tourMirror").onclick=()=>{Lf=!Lf,Cm()};X("#tourStorm").onclick=()=>{pc=!pc,Cm()};function Cm(){let n=Xr(),t=Object.fromEntries(ri.map((e,i)=>`tour-${i+1}${L_()}`).filter(e=>n[e]).map(e=>[e,n[e]]));X("#tourMirror").ariaPressed=String(Lf),X("#tourStorm").ariaPressed=String(pc),X("#tourCount").textContent=`Medals on ${Object.keys(t).length} of ${ri.length} tracks, ${Object.values(t).filter(e=>e===3).length} of them gold.`,X("#tourList").replaceChildren(...ri.map(([e,i],s)=>{let r=`tour-${s+1}${L_()}`,o=document.createElement("button"),a=Mt.get(gc(r)),l=Ep(t[r]),c=document.createElement("canvas"),h=document.createElement("span"),u=document.createElement("small");return c.width=c.height=96,c.ariaHidden="true",aT(c,r),h.textContent=`${(pc?Hr(i):qe[i]).emoji} ${e}`,u.textContent=a?`${l?sa[l]+" ":""}${ai(a.time)}`:"Not raced yet",o.type="button",o.className="trackpick",o.append(c,h," ",u),o.ariaLabel=`${h.textContent} ${u.textContent}, ${qe[i].label}${l?`, ${l.toLowerCase()} medal`:""}`,o.onclick=()=>{ce?.go(r),Vn(r)},o}))}function aT(n,t){let e=ox(t),i=n.getContext("2d"),s=e.map(_=>_.x),r=e.map(_=>_.z),o=n.width,a=9,[l,c,h,u]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],m=(o-a*2)/Math.max(c-l,u-h),d=_=>o/2-(_.x-(l+c)/2)*m,g=_=>o/2-(_.z-(h+u)/2)*m;i.lineJoin=i.lineCap="round";for(let[_,f]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=_,i.strokeStyle=f,i.beginPath(),i.moveTo(d(e[0]),g(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(d(e[x]),g(e[x]),(d(e[x])+d(e[x+1]))/2,(g(e[x])+g(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(d(e.at(-1))-5,g(e.at(-1))-5,10,10)}X("#mpOpen").onclick=()=>{rn("mp"),vs(""),vs()};X("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));X("#ageGo").onclick=()=>{let n=+X("#ageMonth").value,t=+X("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){X("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);Mt.set("mpAge",i>=13),X("#ageYear").value="",X("#ageMonth").value="",X("#mpNote").textContent="",vs(),X("#mp h2").focus()};X("#mpCreate").onclick=()=>ny(mx());var uy=()=>{let n=yp(X("#mpCode").value);n?ny(n):X("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};X("#mpJoin").onclick=uy;X("#mpCode").onkeydown=n=>{n.key==="Enter"&&uy()};X("#mpLeave").onclick=iy;X("#mpFollow").onclick=()=>{let n=ce&&[...ce.peers.values()].find(t=>t.k);n&&Vn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...vp.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(ce){ce.say(e),ga(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));X("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${ce.code}`:ce.code;try{await navigator.clipboard.writeText(t),X("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{X("#mpNote").textContent=t}};X("#mpTrack").append(new Option("Today's track",""),...ri.map(([n,t],e)=>new Option(`${qe[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>X("#mpTrack").value?X("#mpTrack").value+(X("#mpMirror").checked?"m":"")+(X("#mpStorm").checked?"s":""):jn()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])X(n).onclick=()=>{let e=t();ce?.go(e),Vn(e)};addEventListener("pagehide",()=>{Ws(),ce?.leave()});X("#toToday").onclick=()=>{Pi=null,Mc()};X("#random").onclick=()=>Vn("practice-"+Math.random().toString(36).slice(2,8));var Im=()=>Le?ea(Le)?Jw():Vn(Ju(Le)):(ce?.go(et.id),Vn(et.id));X("#again").onclick=Im;X("#restart").onclick=()=>Vn(et.id);X("#resume").onclick=zf;async function fy(n,t){if(ci&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{X("#resNote").textContent=t}}X("#watch").onclick=()=>{Be.paused=!1,bm("watch")};X("#events").onclick=()=>{lT(),rn("eventList")};X("#eventsBack").onclick=()=>rn("pause");function lT(){X("#eventRows").replaceChildren(...et.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{G_(n.x,n.z,n.h),zf(),xi(n.name,1.6)},t.append(e,i,r),t}))}X("#photo").onclick=()=>{Be.shot="Free",Be.free.yaw=b.h+2.6,bm("photo")};X("#filmBack").onclick=Em;X("#filmPlay").onclick=()=>{Be.paused=!Be.paused,vc()};X("#filmSpeed").onclick=()=>{Be.speed={1:.5,.5:.25,.25:1}[Be.speed],vc()};X("#filmShot").onclick=()=>{Be.shot=ju[(ju.indexOf(Be.shot)+1)%ju.length],vc()};X("#filmAt").oninput=n=>{Be.seek(+n.target.value),Ze.clear(),yc()};X("#filmSnap").onclick=async()=>{hn.render();let n=[Oi.gameName,et.name+(et.mirror?" (mirrored)":""),mn==="watch"&&ai(Z_)].filter(Boolean).join(", ");X("#filmNote").textContent=await Hx(Ks.domElement,n,`boot-sprint-${et.id}.png`,ci)};{let n=new Map,t=X("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?wf(-r*.008,o*.006):n.size===2&&wf(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>wf(0,0,Math.exp(Rt(i.deltaY,-120,120)*.002)),{passive:!0})}X("#share").onclick=n=>fy(n.currentTarget,vm);X("#shareGhost").onclick=n=>fy(n.currentTarget,If);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?Mc():rn(n.dataset.go));X("#mute").textContent=gi.muted?"Sound off":"Sound on";X("#mute").onclick=n=>{cf({muted:!gi.muted}),n.currentTarget.textContent=gi.muted?"Sound off":"Sound on",n.currentTarget.blur()};var D_=document.querySelectorAll("input.vol");for(let n of D_)n.value=Math.round(gi.volume*100),n.oninput=()=>{cf({volume:n.value/100});for(let t of D_)t.value=n.value},n.onchange=()=>cn(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(Jr.volume*100),n.oninput=()=>{Kp(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,qp,{capture:!0});X("#auto").checked=Ss;X("#steerHelp").checked=Af;X("#brakeDrift").checked=Ys;X("#auto").onchange=n=>{Pm(n.target.checked),Mt.set("auto",Ss)};X("#steerHelp").onchange=n=>{Af=n.target.checked,Mt.set("help",Af)};X("#brakeDrift").onchange=n=>{Ys=n.target.checked,Mt.set("brakeDrift",Ys),vr.words(ci,Ss,Ys)};function Pm(n){Ss=n,X("#auto").checked=n,document.body.classList.toggle("auto",n),vr.words(ci,Ss,Ys)}Pm(Ss);X("#pauseBtn").onclick=n=>{n.currentTarget.blur(),Bf()};function Hf(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===hn.match);for(let n of Kr)X("#gfx-"+n).checked=hn.settings[n];X("#gfxAuto").hidden=!hn.chosen,X("#gfxNote").textContent=hn.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${hn.settings.level[0].toUpperCase()+hn.settings.level.slice(1)}. It steps down if the race runs slowly.`}var dy=()=>{Hf(),rn("gfx")},Lm=()=>rn(Wt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=dy;X("#gfxBack").onclick=Lm;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{hn.pick(n.dataset.preset),Hf()};for(let n of Kr)X("#gfx-"+n).onchange=t=>{hn.toggle(n,t.target.checked),Hf()};X("#gfxAuto").onclick=()=>{hn.automatic(),Hf(),X("#gfxBack").focus()};var no=null;function io(n=""){X("#keyRows").replaceChildren(...Object.entries(na).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=Ki(t).join(" or "),o.textContent=no===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{no=t,io(`Press the new key for "${e}". Esc cancels.`),X(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),X("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=Ki(t.dataset.key).join(" or ");vr.words(ci,Ss,Ys)}function cT(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=no,e=na[t][0];no=null,n.code==="Escape"?io("Nothing changed."):io(Wx(t,n.code)?`"${e}" is now ${Ki(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),X(`#keyRows [data-action=${t}]`).focus()}X("#keysOpen").onclick=()=>{io(),rn("keys")};X("#keysReset").onclick=()=>{no=null,Xx(),io("The keys are back to how they started.")};X("#keysBack").onclick=X("#savesBack").onclick=()=>{no=null,dy()};io();qx().then(()=>io());var xm=!1;X("#savesOpen").onclick=()=>{xm=!1,X("#wipe").textContent="Delete everything saved",X("#saveNote").textContent="",X("#saveText").value="",rn("saves")};X("#saveCopy").onclick=async()=>{Ws();let n=await Kx();X("#saveText").value=n;try{await navigator.clipboard.writeText(n),X("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{X("#saveText").select(),X("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};X("#saveLoad").onclick=async()=>{let n=await jx(X("#saveText").value);if(n<0)return void(X("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");X("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,Np(),setTimeout(()=>location.reload(),1400)};X("#wipe").onclick=()=>{if(!xm){xm=!0,X("#wipe").textContent="Press again to delete it all",X("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}Np(),Mt.drop(()=>!0),location.reload()};var py=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(X("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?Em():e&&n.target!==X("#filmAt")?(n.preventDefault(),wf(...e)):n.code==="Space"&&mn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),X("#filmPlay").click());return}if(no)return void cT(n);if(n.code==="Escape")return X("#gfx").classList.contains("on")?Lm():void(Wt==="paused"?zf():Bf());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(Wt==="done")return Im();if(Wt==="menu"&&X("#title").classList.contains("on"))return Vn(Pi?.id||jn())}if(Wt!=="race"&&Wt!=="done")return;let t=Qu(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!(Le&&Wt==="done"))return Vn(et.id);if(Wt==="race"){if(t==="camera")return cy();if(t==="reset"&&Ge<=0)return Uf();if(t==="nitro"){n.preventDefault(),n.repeat||_c();return}py.includes(t)&&(Je[t]=!0,n.preventDefault(),ci&&my(!1),!n.repeat&&(t==="drift"||t==="brake"&&Ys)&&(b.tap=.2))}}});addEventListener("keyup",n=>{let t=Qu(n.code);py.includes(t)&&(Je[t]=!1)});addEventListener("blur",Bf);addEventListener("contextmenu",n=>{Wt==="race"&&n.preventDefault()});function my(n){n===ci&&document.body.classList.contains("touch")===n||(ci=n,document.body.classList.toggle("touch",n),Pm(Mt.get("auto")??n))}ci&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&my(!0)},{capture:!0});var hT=v_(Je,n=>{if(X("#film").classList.contains("on")){(n==="ok"||n==="pause")&&Em();return}n==="pause"?X("#gfx").classList.contains("on")?Lm():Wt==="paused"?zf():Bf():n==="reset"&&Wt==="race"&&Ge<=0?Uf():n==="nitro"?_c():n==="ok"&&(Wt==="done"||Wt==="menu"&&X("#title").classList.contains("on"))&&(Wt==="done"?Im():Vn(Pi?.id||jn()))});document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),Je[n.dataset.k]=e,e&&b&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&Ys)&&(b.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var so=X("#steer"),_m=so.querySelectorAll("b"),mc=null,gy=n=>{let t=so.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);Je.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),_m[0].classList.toggle("on",Je.axis>0),_m[1].classList.toggle("on",Je.axis<0)},uT=n=>{if(n.pointerId===mc){mc=null,Je.axis=0;for(let t of _m)t.classList.remove("on")}};so.addEventListener("pointerdown",n=>{n.preventDefault(),mc=n.pointerId,so.setPointerCapture?.(mc),gy(n)});so.addEventListener("pointermove",n=>{n.pointerId===mc&&gy(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])so.addEventListener(n,uT);so.addEventListener("contextmenu",n=>n.preventDefault());X("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),_c()});X("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());X("#tNitro").onclick=n=>{n.detail===0&&_c()};X("#tReset").onclick=()=>{Wt==="race"&&Ge<=0&&Uf()};var bf=0,im=0;function fT(n){Wt==="race"&&(bf++,im+=n,!(bf<120)&&(im/bf>1/35&&hn.slow(),bf=im=0))}var _a=!!Mt.get("fps"),sm=0,rm=performance.now();X("#fps").hidden=!_a;X("#gfx-fps").checked=_a;X("#gfx-fps").onchange=n=>{_a=n.target.checked,Mt.set("fps",_a),X("#fps").hidden=!_a};function dT(n){sm++,!(n-rm<500)&&(_a&&(X("#fps").textContent=`${Math.round(sm*1e3/(n-rm))} fps`),sm=0,rm=n)}var va=1/120,N_=performance.now(),hc=0,Df=0,Xs=null,qs=we.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function pT(){Xs={P:b,x:b.x,y:b.y,z:b.z,h:b.h},we.forEach((n,t)=>qs[t].from.copy(qs[t].to)),$_(va),q_(va),we.forEach((n,t)=>{qs[t].to.copy(n.car.position),qs[t].from.distanceToSquared(qs[t].to)>16&&qs[t].from.copy(qs[t].to)})}function mT(n,t){if(Wt!=="race"||Xs?.P!==b||Math.hypot(b.x-Xs.x,b.z-Xs.z)>4)return Df=0,Pf(n,t);let e=hc/va,{x:i,y:s,z:r,h:o}=b;Df=va-hc,b.x=Ce(Xs.x,i,e),b.y=Ce(Xs.y,s,e),b.z=Ce(Xs.z,r,e),b.h=Xs.h+Ie(Xs.h,o)*e,et.roam||we.forEach((a,l)=>a.car.position.lerpVectors(qs[l].from,qs[l].to,e)),Pf(n,t),Object.assign(b,{x:i,y:s,z:r,h:o})}function xy(n){let t=Math.min(.1,(n-N_)/1e3);for(N_=n,hc+=t,z_=hT(),fT(t),dT(n);hc>=va;)Wt==="race"&&pT(),hc-=va;Wt==="done"&&!mn&&!ce&&!In&&(Y_-=t)<0&&J_("back"),mn==="photo"?(Pf(0,n),uf(!1,0)):mn?(qw(t),Pf(Be.paused?0:t*Be.speed,n)):Wt!=="paused"?mT(t,n):(uf(!1,0),sy()),hm>0&&(hm-=t)<=0&&(X("#msg").textContent=""),fm>0&&(fm-=t)<=0&&(X("#toast").textContent=""),hn.render(),requestAnimationFrame(xy)}c_();Fp();Mc();var U_=location.hash.startsWith("#room=")&&yp(location.hash);U_&&(X("#mpCode").value=U_,rn("mp"),vs(Oi.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(xy);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={keys:Je,step:n=>{$_(n),q_(n)},start:Vn,rivals:we,nitro:_c,get P(){return b},get track(){return et},get state(){return Wt},get clock(){return Ne},gfx:hn,skip:()=>{Ge=0},respawn:Uf,get share(){return vm},get ghostLink(){return If},get guest(){return li},get rec(){return eo},packGhost:Mp,unpackGhost:Sp,makeBand:Jp,get cup(){return Le},add:pn,most:Gl,goals:of,badges:af,total:Ye,stars:Zr,reel:Be,get film(){return mn},get late(){return Df},camera:Ae,renderer:Ks});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
