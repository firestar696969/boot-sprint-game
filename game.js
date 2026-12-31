(()=>{var D0=0,Pd=1,N0=2;var Gr=1,U0=2,Yo=3,gr=0,Tn=1,De=2,Us=0,xr=1,Kn=2,Ld=3,Dd=4,F0=5;var Vr=100,O0=101,B0=102,z0=103,k0=104,H0=200,G0=201,V0=202,W0=203,Nd=204,Ud=205,X0=206,$0=207,q0=208,Y0=209,Z0=210,J0=211,K0=212,j0=213,Q0=214,hh=0,uh=1,fh=2,Io=3,dh=4,ph=5,mh=6,gh=7,ml=0,tg=1,eg=2,ms=0,gl=1,xl=2,_l=3,Wr=4,yl=5,vl=6,Ml=7;var Fd=300,Fs=301,_r=302,Sl=303,bl=304,ar=1e3,ls=1001,xh=1002,ln=1003,Xh=1004;var Od=1005;var si=1006,ng=1007;var Xr=1008;var mi=1009,Bd=1010,zd=1011,Zo=1012,$h=1013,Ki=1014,oi=1015,An=1016,qh=1017,Yh=1018,$r=1020,kd=35902,Hd=35899,Gd=1021,Vd=1022,ji=1023,hs=1026,gs=1027,Zh=1028,Jh=1029,yr=1030,Kh=1031;var jh=1033,El=33776,wl=33777,Tl=33778,Al=33779,Qh=35840,tu=35841,eu=35842,nu=35843,iu=36196,su=37492,ru=37496,ou=37488,au=37489,Rl=37490,lu=37491,cu=37808,hu=37809,uu=37810,fu=37811,du=37812,pu=37813,mu=37814,gu=37815,xu=37816,_u=37817,yu=37818,vu=37819,Mu=37820,Su=37821,bu=36492,Eu=36494,wu=36495,Tu=36283,Au=36284,Cl=36285,Ru=36286;var za=2300,_h=2301,lh=2302,yd=2303,vd=2400,Md=2401,Sd=2402;var ig=3200;var Jo=0,sg=1,Os="",Sn="srgb",ka="srgb-linear",Ha="linear",Oe="srgb";var ch=7680;var rg=519,og=512,ag=513,lg=514,Wd=515,cg=516,hg=517,Xd=518,$d=519,qd=35044;var Yd="300 es",Fi=2e3,Po=2001;function Ny(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Uy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Uy.Float16Array=Float16Array);function Fy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ug(){let n=Ga("canvas");return n.style.display="block",n}var Vm={},Lo=null;function Va(...n){let t="THREE."+n.shift();Lo?Lo("log",t,...n):console.log(t,...n)}function fg(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ae(...n){n=fg(n);let t="THREE."+n.shift();if(Lo)Lo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ce(...n){n=fg(n);let t="THREE."+n.shift();if(Lo)Lo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Oi(...n){let t=n.join(" ");t in Vm||(Vm[t]=!0,ae(...n))}function dg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var pg={[hh]:hh,[fh]:mh,[dh]:dh,[Io]:ph,[uh]:uh,[mh]:fh,[gh]:gh,[ph]:Io},us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wm=1234567,Ua=Math.PI/180,Do=180/Math.PI;function Bs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]+"-"+Yn[t&255]+Yn[t>>8&255]+"-"+Yn[t>>16&15|64]+Yn[t>>24&255]+"-"+Yn[e&63|128]+Yn[e>>8&255]+"-"+Yn[e>>16&255]+Yn[e>>24&255]+Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]).toLowerCase()}function ye(n,t,e){return Math.max(t,Math.min(e,n))}function Zd(n,t){return(n%t+t)%t}function Oy(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function By(n,t,e){return n!==t?(e-n)/(t-n):0}function Fa(n,t,e){return(1-e)*n+e*t}function zy(n,t,e,i){return Fa(n,t,1-Math.exp(-e*i))}function ky(n,t=1){return t-Math.abs(Zd(n,t*2)-t)}function Hy(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Gy(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Vy(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Wy(n,t){return n+Math.random()*(t-n)}function Xy(n){return n*(.5-Math.random())}function $y(n){n!==void 0&&(Wm=n);let t=Wm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qy(n){return n*Ua}function Yy(n){return n*Do}function Zy(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Jy(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Il(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ky(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Kd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Iu={DEG2RAD:Ua,RAD2DEG:Do,generateUUID:Bs,clamp:ye,euclideanModulo:Zd,mapLinear:Oy,inverseLerp:By,lerp:Fa,damp:zy,pingpong:ky,smoothstep:Hy,smootherstep:Gy,randInt:Vy,randFloat:Wy,randFloatSpread:Xy,seededRandom:$y,degToRad:qy,radToDeg:Yy,isPowerOfTwo:Zy,ceilPowerOfTwo:Jy,floorPowerOfTwo:Il,setQuaternionFromProperEuler:Ky,normalize:Kd,denormalize:Jd},pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let x=1-a;if(m<.9995){let M=Math.acos(m),w=Math.sin(M);x=Math.sin(x*M)/w,a=Math.sin(a*M)/w,l=l*x+d*a,c=c*x+f*a,h=h*x+g*a,u=u*x+_*a}else{l=l*x+d*a,c=c*x+f*a,h=h*x+g*a,u=u*x+_*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $f.copy(this).projectOnVector(t),this.sub($f)}reflect(t){return this.sub($f.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$f=new $,Xm=new Bi,ge=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],x=s[6],M=s[1],w=s[4],y=s[7],T=s[2],v=s[5],p=s[8];return r[0]=o*_+a*M+l*T,r[3]=o*m+a*w+l*v,r[6]=o*x+a*y+l*p,r[1]=c*_+h*M+u*T,r[4]=c*m+h*w+u*v,r[7]=c*x+h*y+u*p,r[2]=d*_+f*M+g*T,r[5]=d*m+f*w+g*v,r[8]=d*x+f*y+g*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qf.makeScale(t,e)),this}rotate(t){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qf.makeRotation(-t)),this}translate(t,e){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qf=new ge,$m=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qm=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jy(){let n={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(s.r=Co(s.r),s.g=Co(s.g),s.b=Co(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Os?Ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ka]:{primaries:t,whitePoint:i,transfer:Ha,toXYZ:$m,fromXYZ:qm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:i,transfer:Oe,toXYZ:$m,fromXYZ:qm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var we=jy();function Ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Co(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ho,yh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ho===void 0&&(ho=Ga("canvas")),ho.width=t.width,ho.height=t.height;let s=ho.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ho}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ga("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ps(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ps(e[i]/255)*255):e[i]=Ps(e[i]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qy=0,No=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yf(s[o].image)):r.push(Yf(s[o]))}else r=Yf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Yf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var tv=0,Zf=new $,ri=class n extends us{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ls,s=ls,r=si,o=Xr,a=ji,l=mi,c=n.DEFAULT_ANISOTROPY,h=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=Bs(),this.name="",this.source=new No(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zf).x}get height(){return this.source.getSize(Zf).y}get depth(){return this.source.getSize(Zf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ar:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case xh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ar:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case xh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=Fd;ri.DEFAULT_ANISOTROPY=1;var qe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ye(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(f+1)/2,T=(x+1)/2,v=(h+d)/4,p=(u+_)/4,S=(g+m)/4;return w>y&&w>T?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=v/i,r=p/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=v/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=p/r,s=S/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vh=class extends us{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ri({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new No(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends vh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Wa=class extends ri{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mh=class extends ri{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=g,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/uo.setFromMatrixColumn(t,0).length(),r=1/uo.setFromMatrixColumn(t,1).length(),o=1/uo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ev,t,nv)}lookAt(t,e,i){let s=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),ir.crossVectors(i,Mi),ir.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),ir.crossVectors(i,Mi)),ir.normalize(),Ac.crossVectors(Mi,ir),s[0]=ir.x,s[4]=Ac.x,s[8]=Mi.x,s[1]=ir.y,s[5]=Ac.y,s[9]=Mi.y,s[2]=ir.z,s[6]=Ac.z,s[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],x=i[14],M=i[3],w=i[7],y=i[11],T=i[15],v=s[0],p=s[4],S=s[8],L=s[12],A=s[1],D=s[5],C=s[9],I=s[13],U=s[2],H=s[6],J=s[10],z=s[14],N=s[3],V=s[7],k=s[11],B=s[15];return r[0]=o*v+a*A+l*U+c*N,r[4]=o*p+a*D+l*H+c*V,r[8]=o*S+a*C+l*J+c*k,r[12]=o*L+a*I+l*z+c*B,r[1]=h*v+u*A+d*U+f*N,r[5]=h*p+u*D+d*H+f*V,r[9]=h*S+u*C+d*J+f*k,r[13]=h*L+u*I+d*z+f*B,r[2]=g*v+_*A+m*U+x*N,r[6]=g*p+_*D+m*H+x*V,r[10]=g*S+_*C+m*J+x*k,r[14]=g*L+_*I+m*z+x*B,r[3]=M*v+w*A+y*U+T*N,r[7]=M*p+w*D+y*H+T*V,r[11]=M*S+w*C+y*J+T*k,r[15]=M*L+w*I+y*z+T*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],x=t[15],M=l*f-c*d,w=a*f-c*u,y=a*d-l*u,T=o*f-c*h,v=o*d-l*h,p=o*u-a*h;return e*(_*M-m*w+x*y)-i*(g*M-m*T+x*v)+s*(g*w-_*T+x*p)-r*(g*y-_*v+m*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],x=t[15],M=e*a-i*o,w=e*l-s*o,y=e*c-r*o,T=i*l-s*a,v=i*c-r*a,p=s*c-r*l,S=h*_-u*g,L=h*m-d*g,A=h*x-f*g,D=u*m-d*_,C=u*x-f*_,I=d*x-f*m,U=M*I-w*C+y*D+T*A-v*L+p*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/U;return t[0]=(a*I-l*C+c*D)*H,t[1]=(s*C-i*I-r*D)*H,t[2]=(_*p-m*v+x*T)*H,t[3]=(d*v-u*p-f*T)*H,t[4]=(l*A-o*I-c*L)*H,t[5]=(e*I-s*A+r*L)*H,t[6]=(m*y-g*p-x*w)*H,t[7]=(h*p-d*y+f*w)*H,t[8]=(o*C-a*A+c*S)*H,t[9]=(i*A-e*C-r*S)*H,t[10]=(g*v-_*y+x*M)*H,t[11]=(u*y-h*v-f*M)*H,t[12]=(a*L-o*D-l*S)*H,t[13]=(e*D-i*L+s*S)*H,t[14]=(_*w-g*T-m*M)*H,t[15]=(h*T-u*w+d*M)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,x=a*u,M=l*c,w=l*h,y=l*u,T=i.x,v=i.y,p=i.z;return s[0]=(1-(_+x))*T,s[1]=(f+y)*T,s[2]=(g-w)*T,s[3]=0,s[4]=(f-y)*v,s[5]=(1-(d+x))*v,s[6]=(m+M)*v,s[7]=0,s[8]=(g+w)*p,s[9]=(m-M)*p,s[10]=(1-(d+_))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=uo.set(s[0],s[1],s[2]).length(),a=uo.set(s[4],s[5],s[6]).length(),l=uo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Wi.copy(this);let c=1/o,h=1/a,u=1/l;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=h,Wi.elements[5]*=h,Wi.elements[6]*=h,Wi.elements[8]*=u,Wi.elements[9]*=u,Wi.elements[10]*=u,e.setFromRotationMatrix(Wi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Fi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Fi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Po)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Fi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Fi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Po)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},uo=new $,Wi=new Fe,ev=new $(0,0,0),nv=new $(1,1,1),ir=new $,Ac=new $,Mi=new $,Ym=new Fe,Zm=new Bi,bi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ym.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ym,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zm.setFromEuler(this),this.setFromQuaternion(Zm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var Xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},iv=0,Jm=new $,fo=new Bi,Ts=new Fe,Rc=new $,Ea=new $,sv=new $,rv=new Bi,Km=new $(1,0,0),jm=new $(0,1,0),Qm=new $(0,0,1),t0={type:"added"},ov={type:"removed"},po={type:"childadded",child:null},Jf={type:"childremoved",child:null},Kf=!0,jf=!0,sn=class n extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new $,e=new bi,i=new Bi,s=new $(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new ge}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=Kf,this.matrixWorldAutoUpdate=jf,this.matrixWorldNeedsUpdate=!1,this.layers=new Xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fo.setFromAxisAngle(t,e),this.quaternion.multiply(fo),this}rotateOnWorldAxis(t,e){return fo.setFromAxisAngle(t,e),this.quaternion.premultiply(fo),this}rotateX(t){return this.rotateOnAxis(Km,t)}rotateY(t){return this.rotateOnAxis(jm,t)}rotateZ(t){return this.rotateOnAxis(Qm,t)}translateOnAxis(t,e){return Jm.copy(t).applyQuaternion(this.quaternion),this.position.add(Jm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Km,t)}translateY(t){return this.translateOnAxis(jm,t)}translateZ(t){return this.translateOnAxis(Qm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ts.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Rc.copy(t):Rc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ts.lookAt(Ea,Rc,this.up):Ts.lookAt(Rc,Ea,this.up),this.quaternion.setFromRotationMatrix(Ts),s&&(Ts.extractRotation(s.matrixWorld),fo.setFromRotationMatrix(Ts),this.quaternion.premultiply(fo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(t0),po.child=t,this.dispatchEvent(po),po.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ov),Jf.child=t,this.dispatchEvent(Jf),Jf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(t0),po.child=t,this.dispatchEvent(po),po.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,sv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,rv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jf=t}};sn.DEFAULT_UP=new $(0,1,0);var Re=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},av={type:"move"},Uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(av)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},mg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function Qf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Et=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=we.workingColorSpace){if(t=Zd(t,1),e=ye(e,0,1),i=ye(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Qf(o,r,t+1/3),this.g=Qf(o,r,t),this.b=Qf(o,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let i=mg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}copyLinearToSRGB(t){return this.r=Co(t.r),this.g=Co(t.g),this.b=Co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return we.workingToColorSpace(Zn.copy(this),t),Math.round(ye(Zn.r*255,0,255))*65536+Math.round(ye(Zn.g*255,0,255))*256+Math.round(ye(Zn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(Zn.copy(this),e);let i=Zn.r,s=Zn.g,r=Zn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(Zn.copy(this),e),t.r=Zn.r,t.g=Zn.g,t.b=Zn.b,t}getStyle(t=Sn){we.workingToColorSpace(Zn.copy(this),t);let e=Zn.r,i=Zn.g,s=Zn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Ir),Xi.s===0&&(Xi.h=Ir.h),Ir.s===0&&(Ir.h=Xi.h);let i=Fa(Xi.h,Ir.h,e),s=Fa(Xi.s,Ir.s,e),r=Fa(Xi.l,Ir.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new Et;Et.NAMES=mg;var Ur=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fr=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new $,As=new $,td=new $,Rs=new $,mo=new $,go=new $,e0=new $,ed=new $,nd=new $,id=new $,sd=new qe,rd=new qe,od=new qe,Fo=class n{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$i.subVectors(s,e),As.subVectors(i,e),td.subVectors(t,e);let o=$i.dot($i),a=$i.dot(As),l=$i.dot(td),c=As.dot(As),h=As.dot(td),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rs.x),l.addScaledVector(o,Rs.y),l.addScaledVector(a,Rs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return sd.setScalar(0),rd.setScalar(0),od.setScalar(0),sd.fromBufferAttribute(t,e),rd.fromBufferAttribute(t,i),od.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sd,r.x),o.addScaledVector(rd,r.y),o.addScaledVector(od,r.z),o}static isFrontFacing(t,e,i,s){return $i.subVectors(i,e),As.subVectors(t,e),$i.cross(As).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),As.subVectors(this.a,this.b),$i.cross(As).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;mo.subVectors(s,i),go.subVectors(r,i),ed.subVectors(t,i);let l=mo.dot(ed),c=go.dot(ed);if(l<=0&&c<=0)return e.copy(i);nd.subVectors(t,s);let h=mo.dot(nd),u=go.dot(nd);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(mo,o);id.subVectors(t,r);let f=mo.dot(id),g=go.dot(id);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(go,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return e0.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(e0,a);let x=1/(m+_+d);return o=_*x,a=d*x,e.copy(i).addScaledVector(mo,o).addScaledVector(go,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fs=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qi):qi.fromBufferAttribute(r,o),qi.applyMatrix4(t.matrixWorld),this.expandByPoint(qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cc.copy(i.boundingBox)),Cc.applyMatrix4(t.matrixWorld),this.union(Cc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qi),qi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(wa),Ic.subVectors(this.max,wa),xo.subVectors(t.a,wa),_o.subVectors(t.b,wa),yo.subVectors(t.c,wa),!ad(lv,xo,_o,yo,Ic)))return!1;sr.subVectors(_o,xo),rr.subVectors(yo,_o),Pr.subVectors(xo,yo);let e=[0,-sr.z,sr.y,0,-rr.z,rr.y,0,-Pr.z,Pr.y,sr.z,0,-sr.x,rr.z,0,-rr.x,Pr.z,0,-Pr.x,-sr.y,sr.x,0,-rr.y,rr.x,0,-Pr.y,Pr.x,0];return ad(e,xo,_o,yo,Ic)?(Pc.crossVectors(sr,rr),e=[Pc.x,Pc.y,Pc.z],ad(e,xo,_o,yo,Ic)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Cs=[new $,new $,new $,new $,new $,new $,new $,new $],qi=new $,Cc=new fs,xo=new $,_o=new $,yo=new $,sr=new $,rr=new $,Pr=new $,wa=new $,Ic=new $,Pc=new $,Lr=new $,lv=[1,0,0,0,1,0,0,0,1];function ad(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Lr.fromArray(n,r);let a=s.x*Math.abs(Lr.x)+s.y*Math.abs(Lr.y)+s.z*Math.abs(Lr.z),l=t.dot(Lr),c=e.dot(Lr),h=i.dot(Lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Mn=new $,Lc=new pt,cv=0,We=class extends us{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=qd,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?Cu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Lc.fromBufferAttribute(this,e),Lc.applyMatrix3(t),this.setXY(e,Lc.x,Lc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kd(t,this.array)}};var Oo=class extends We{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Bo=class extends We{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Yt=class extends We{constructor(t,e,i){super(new Float32Array(t),e,i)}},hv=new fs,Ta=new $,ld=new $,ds=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):hv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ta.subVectors(t,this.center);let e=Ta.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ta,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ld.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ta.copy(t.center).add(ld)),this.expandByPoint(Ta.copy(t.center).sub(ld))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},uv=0,Ui=new Fe,cd=new sn,vo=new $,Si=new fs,Aa=new fs,os=new $,Dc=new $,Nc=new $,_e=class n extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ny(t)?Bo:Oo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ge().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,i){return Ui.makeTranslation(t,e,i),this.applyMatrix4(Ui),this}scale(t,e,i){return Ui.makeScale(t,e,i),this.applyMatrix4(Ui),this}lookAt(t){return cd.lookAt(t),cd.updateMatrix(),this.applyMatrix4(cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Dc.addVectors(this.boundingBox.min,Si.min),Nc.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Dc),this.boundingBox.expandByPoint(Nc)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Aa.setFromBufferAttribute(a),this.morphTargetsRelative?(Dc.addVectors(Si.min,Aa.min),Nc.addVectors(Si.max,Aa.max),Si.expandByPoint(Dc),Si.expandByPoint(Nc)):(Si.expandByPoint(Aa.min),Si.expandByPoint(Aa.max))}Si.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)os.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(os));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)os.fromBufferAttribute(a,c),l&&(vo.fromBufferAttribute(t,c),os.add(vo)),s=Math.max(s,i.distanceToSquared(os))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new We(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new $,l[L]=new $;let h=new $,u=new $,d=new $,f=new pt,g=new pt,_=new pt,m=new $,x=new $;function M(L,A,D){c[L]=c[A]=c[D]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,D),u.sub(h),d.sub(h),g.sub(f),_.sub(f);let C=1/(g.x*_.y-_.x*g.y);isFinite(C)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(C),x.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(C),a[L].add(m),a[A].add(m),a[D].add(m),l[L].add(x),l[A].add(x),l[D].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,A=w.length;L<A;++L){let D=w[L],C=D.start,I=D.count;for(let U=C,H=Math.min(t.count,C+I);U<H;U+=3)M(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new $,T=new $,v=new $,p=new $;function S(L){v.fromBufferAttribute(s,L),p.copy(v);let A=a[L];y.copy(A),y.sub(v.multiplyScalar(v.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(p.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(p,y).normalize()),T.crossVectors(p,A);let C=T.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,C)}for(let L=0,A=i.count;L<A;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,h=new $,u=new $;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)os.fromBufferAttribute(t,e),os.normalize(),t.setXYZ(e,os.x,os.y,os.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let x=0;x<h;x++)d[g++]=c[f++]}return new We(d,h,u)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$a=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qd,this.updateRanges=[],this.version=0,this.uuid=Bs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=n0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=n0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function n0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Bs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ni=new $,zo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Cu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kd(t,this.data.array)}},hd=new $,fv=new $,dv=new ge,Yi=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=hd.subVectors(i,e).cross(fv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(hd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||dv.getNormalMatrix(t),s=this.coplanarPoint(hd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pv=0,Ei=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=xr,this.side=gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nd,this.blendDst=Ud,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ch,this.stencilZFail=ch,this.stencilZPass=ch,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Yi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wi=class extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mo,Ra=new $,So=new $,bo=new $,Eo=new pt,Ca=new pt,gg=new Fe,Uc=new $,Ia=new $,Fc=new $,i0=new pt,ud=new pt,s0=new pt,zi=class extends sn{constructor(t=new wi){if(super(),this.isSprite=!0,this.type="Sprite",Mo===void 0){Mo=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new $a(e,5);Mo.setIndex([0,1,2,0,2,3]),Mo.setAttribute("position",new zo(i,3,0,!1)),Mo.setAttribute("uv",new zo(i,2,3,!1))}this.geometry=Mo,this.material=t,this.center=new pt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ce('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),So.setFromMatrixScale(this.matrixWorld),gg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&So.multiplyScalar(-bo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Oc(Uc.set(-.5,-.5,0),bo,o,So,s,r),Oc(Ia.set(.5,-.5,0),bo,o,So,s,r),Oc(Fc.set(.5,.5,0),bo,o,So,s,r),i0.set(0,0),ud.set(1,0),s0.set(1,1);let a=t.ray.intersectTriangle(Uc,Ia,Fc,!1,Ra);if(a===null&&(Oc(Ia.set(-.5,.5,0),bo,o,So,s,r),ud.set(0,1),a=t.ray.intersectTriangle(Uc,Fc,Ia,!1,Ra),a===null))return;let l=t.ray.origin.distanceTo(Ra);l<t.near||l>t.far||e.push({distance:l,point:Ra.clone(),uv:Fo.getInterpolation(Ra,Uc,Ia,Fc,i0,ud,s0,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Oc(n,t,e,i,s,r){Eo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ca.x=r*Eo.x-s*Eo.y,Ca.y=s*Eo.x+r*Eo.y):Ca.copy(Eo),n.copy(t),n.x+=Ca.x,n.y+=Ca.y,n.applyMatrix4(gg)}var Is=new $,fd=new $,Bc=new $,zc=new $,ko=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Is.copy(this.origin).addScaledVector(this.direction,e),Is.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){fd.copy(t).add(e).multiplyScalar(.5),Bc.copy(e).sub(t).normalize(),zc.copy(this.origin).sub(fd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Bc),a=zc.dot(this.direction),l=-zc.dot(Bc),c=zc.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fd).addScaledVector(Bc,d),f}intersectSphere(t,e){if(t.radius<0)return null;Is.subVectors(t.center,this.origin);let i=Is.dot(this.direction),s=Is.dot(Is)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Is)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,g=e.x-o.x,_=e.y-o.y,m=e.z-o.z,x=i.x-o.x,M=i.y-o.y,w=i.z-o.z,y=Math.abs(l),T=Math.abs(c),v=Math.abs(h),p,S,L,A,D,C,I,U,H,J,z,N;if(y>=T&&y>=v?(L=l,C=u,H=g,N=x,l>=0?(p=c,S=h,A=d,D=f,I=_,U=m,J=M,z=w):(p=h,S=c,A=f,D=d,I=m,U=_,J=w,z=M)):T>=v?(L=c,C=d,H=_,N=M,c>=0?(p=h,S=l,A=f,D=u,I=m,U=g,J=w,z=x):(p=l,S=h,A=u,D=f,I=g,U=m,J=x,z=w)):(L=h,C=f,H=m,N=w,h>=0?(p=l,S=c,A=u,D=d,I=g,U=_,J=x,z=M):(p=c,S=l,A=d,D=u,I=_,U=g,J=M,z=x)),L===0)return null;let V=p/L,k=S/L,B=1/L,Y=A-V*C,it=D-k*C,Z=I-V*H,mt=U-k*H,at=J-V*N,Ct=z-k*N,ut=at*mt-Ct*Z,At=Y*Ct-it*at,te=Z*it-mt*Y;if(s){if(ut<0||At<0||te<0)return null}else if((ut<0||At<0||te<0)&&(ut>0||At>0||te>0))return null;let Wt=ut+At+te;if(Wt===0)return null;let ie=B*(ut*C+At*H+te*N);return(Wt>0?ie<0:ie>0)?null:this.at(ie/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},r0=new Fe,Dr=new ko,kc=new ds,o0=new $,Hc=new $,Gc=new $,Vc=new $,a0=new $,l0=new $,c0=new $,Wc=new pt,Xc=new pt,$c=new pt,dd=new qe,qc=new qe,h0=new $,Yc=new $,ne=class extends sn{constructor(t=new _e,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){qc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(dd.fromBufferAttribute(o[c],e),a?qc.addScaledVector(dd,u):qc.addScaledVector(dd.sub(i),u))}i.add(qc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kc.copy(i.boundingSphere),kc.applyMatrix4(r),Dr.copy(t.ray).recast(t.near),!(kc.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(kc,o0)===null||Dr.origin.distanceToSquared(o0)>(t.far-t.near)**2))&&(r0.copy(r).invert(),Dr.copy(t.ray).applyMatrix4(r0),!(i.boundingBox!==null&&Dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Dr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],x=o[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,T=w;y<T;y+=3){let v=a.getX(y),p=a.getX(y+1),S=a.getX(y+2);s=Zc(this,x,t,i,c,h,u,v,p,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,x=_;m<x;m+=3){let M=a.getX(m),w=a.getX(m+1),y=a.getX(m+2);s=Zc(this,o,t,i,c,h,u,M,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],x=o[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,T=w;y<T;y+=3){let v=y,p=y+1,S=y+2;s=Zc(this,x,t,i,c,h,u,v,p,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,x=_;m<x;m+=3){let M=m,w=m+1,y=m+2;s=Zc(this,o,t,i,c,h,u,M,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function mv(n,t,e,i,s,r,o,a){let l;if(t.side===Tn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===gr,a),l===null)return null;Yc.copy(a),Yc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Yc);return c<e.near||c>e.far?null:{distance:c,point:Yc.clone(),object:n}}function Zc(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Hc),n.getVertexAttribute("position",l,Gc),n.getVertexAttribute("position",c,Vc);let h=mv(n,t,e,i,Hc,Gc,Vc,h0);if(h){let u=new $;Fo.getBarycoord(h0,Hc,Gc,Vc,u),s&&(n.getVertexAttribute("uv",a,Wc),n.getVertexAttribute("uv",l,Xc),n.getVertexAttribute("uv",c,$c),h.uv=new pt().addScaledVector(Wc,u.x).addScaledVector(Xc,u.y).addScaledVector($c,u.z)),r&&(n.getVertexAttribute("uv1",a,Wc),n.getVertexAttribute("uv1",l,Xc),n.getVertexAttribute("uv1",c,$c),h.uv1=new pt().addScaledVector(Wc,u.x).addScaledVector(Xc,u.y).addScaledVector($c,u.z)),o&&(n.getVertexAttribute("normal",a,a0),n.getVertexAttribute("normal",l,l0),n.getVertexAttribute("normal",c,c0),h.normal=new $().addScaledVector(a0,u.x).addScaledVector(l0,u.y).addScaledVector(c0,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new $,materialIndex:0};Fo.getNormal(Hc,Gc,Vc,d.normal),h.face=d,h.barycoord=u}return h}var qa=class extends ri{constructor(t=null,e=1,i=1,s,r,o,a,l,c=ln,h=ln,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ho=class extends We{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wo=new Fe,u0=new Fe,Jc=[],f0=new fs,gv=new Fe,Pa=new ne,La=new ds,Zi=class extends ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ho(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,wo),f0.copy(t.boundingBox).applyMatrix4(wo),this.boundingBox.union(f0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,wo),La.copy(t.boundingSphere).applyMatrix4(wo),this.boundingSphere.union(La)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(i),t.ray.intersectsSphere(La)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wo),u0.multiplyMatrices(i,wo),Pa.matrixWorld=u0,Pa.raycast(t,Jc);for(let o=0,a=Jc.length;o<a;o++){let l=Jc[o];l.instanceId=r,l.object=this,e.push(l)}Jc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ho(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new qa(new Float32Array(s*this.count),s,this.count,Zh,oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Nr=new ds,xv=new pt(.5,.5),Kc=new $,lr=class{constructor(t=new Yi,e=new Yi,i=new Yi,s=new Yi,r=new Yi,o=new Yi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],x=r[11],M=r[12],w=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,x-g,T-M).normalize(),s[1].setComponents(c+o,f+h,x+g,T+M).normalize(),s[2].setComponents(c+a,f+u,x+_,T+w).normalize(),s[3].setComponents(c-a,f-u,x-_,T-w).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,x-m,T-y).normalize();else if(s[4].setComponents(c-l,f-d,x-m,T-y).normalize(),e===Fi)s[5].setComponents(c+l,f+d,x+m,T+y).normalize();else if(e===Po)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(t){Nr.center.set(0,0,0);let e=xv.distanceTo(t.center);return Nr.radius=.7071067811865476+e,Nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Kc.x=s.normal.x>0?t.max.x:t.min.x,Kc.y=s.normal.y>0?t.max.y:t.min.y,Kc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Kc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},d0=new Fe,Sh=class n{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];d0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new lr),i[s].setFromProjectionMatrix(d0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new lr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var cr=class extends Ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},bh=new $,Eh=new $,p0=new Fe,Da=new ko,jc=new ds,pd=new $,m0=new $,wh=class extends sn{constructor(t=new _e,e=new cr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)bh.fromBufferAttribute(e,s-1),Eh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=bh.distanceTo(Eh);t.setAttribute("lineDistance",new Yt(i,1))}else ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jc.copy(i.boundingSphere),jc.applyMatrix4(s),jc.radius+=r,t.ray.intersectsSphere(jc)===!1)return;p0.copy(s).invert(),Da.copy(t.ray).applyMatrix4(p0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let x=h.getX(_),M=h.getX(_+1),w=Qc(this,t,Da,l,x,M,_);w&&e.push(w)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),x=Qc(this,t,Da,l,_,m,g-1);x&&e.push(x)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let x=Qc(this,t,Da,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=Qc(this,t,Da,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(bh.fromBufferAttribute(a,s),Eh.fromBufferAttribute(a,r),e.distanceSqToSegment(bh,Eh,pd,m0)>i)return;pd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(pd);if(!(c<t.near||c>t.far))return{distance:c,point:m0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var g0=new $,x0=new $,Or=class extends wh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)g0.fromBufferAttribute(e,s),x0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+g0.distanceTo(x0);t.setAttribute("lineDistance",new Yt(i,1))}else ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ls=class extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_0=new Fe,bd=new ko,th=new ds,eh=new $,hr=class extends sn{constructor(t=new _e,e=new Ls){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),th.copy(i.boundingSphere),th.applyMatrix4(s),th.radius+=r,t.ray.intersectsSphere(th)===!1)return;_0.copy(s).invert(),bd.copy(t.ray).applyMatrix4(_0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);eh.fromBufferAttribute(u,m),y0(eh,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)eh.fromBufferAttribute(u,g),y0(eh,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function y0(n,t,e,i,s,r,o){let a=bd.distanceSqToPoint(n);if(a<e){let l=new $;bd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ya=class extends ri{constructor(t=[],e=Fs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ji=class extends ri{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ds=class extends ri{constructor(t,e,i=Ki,s,r,o,a=ln,l=ln,c,h=hs,u=1){if(h!==hs&&h!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new No(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Za=class extends Ds{constructor(t,e=Ki,i=Fs,s,r,o=ln,a=ln,l,c=hs){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ja=class extends ri{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yn=class n extends _e{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function g(_,m,x,M,w,y,T,v,p,S,L){let A=y/p,D=T/S,C=y/2,I=T/2,U=v/2,H=p+1,J=S+1,z=0,N=0,V=new $;for(let k=0;k<J;k++){let B=k*D-I;for(let Y=0;Y<H;Y++){let it=Y*A-C;V[_]=it*M,V[m]=B*w,V[x]=U,c.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[x]=v>0?1:-1,h.push(V.x,V.y,V.z),u.push(Y/p),u.push(1-k/S),z+=1}}for(let k=0;k<S;k++)for(let B=0;B<p;B++){let Y=d+B+H*k,it=d+B+H*(k+1),Z=d+(B+1)+H*(k+1),mt=d+(B+1)+H*k;l.push(Y,it,mt),l.push(it,Z,mt),N+=6}a.addGroup(f,N,L),f+=N,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ur=class n extends _e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new $,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hn=class n extends _e{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=i/2,x=0;M(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(f,2));function M(){let y=new $,T=new $,v=0,p=(e-t)/i;for(let S=0;S<=r;S++){let L=[],A=S/r,D=A*(e-t)+t;for(let C=0;C<=s;C++){let I=C/s,U=I*l+a,H=Math.sin(U),J=Math.cos(U);T.x=D*H,T.y=-A*i+m,T.z=D*J,u.push(T.x,T.y,T.z),y.set(H,p,J).normalize(),d.push(y.x,y.y,y.z),f.push(I,1-A),L.push(g++)}_.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let A=_[L][S],D=_[L+1][S],C=_[L+1][S+1],I=_[L][S+1];(t>0||L!==0)&&(h.push(A,D,I),v+=3),(e>0||L!==r-1)&&(h.push(D,C,I),v+=3)}c.addGroup(x,v,0),x+=v}function w(y){let T=g,v=new pt,p=new $,S=0,L=y===!0?t:e,A=y===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),g++;let D=g;for(let C=0;C<=s;C++){let U=C/s*l+a,H=Math.cos(U),J=Math.sin(U);p.x=L*J,p.y=m*A,p.z=L*H,u.push(p.x,p.y,p.z),d.push(0,A,0),v.x=H*.5+.5,v.y=J*.5*A+.5,f.push(v.x,v.y),g++}for(let C=0;C<s;C++){let I=T+C,U=D+C;y===!0?h.push(U,U+1,I):h.push(U+1,U,I),S+=3}c.addGroup(x,S,y===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fr=class n extends Hn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ka=class n extends _e{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let w=new $,y=new $,T=new $;for(let v=0;v<e.length;v+=3)f(e[v+0],w),f(e[v+1],y),f(e[v+2],T),l(w,y,T,M)}function l(M,w,y,T){let v=T+1,p=[];for(let S=0;S<=v;S++){p[S]=[];let L=M.clone().lerp(y,S/v),A=w.clone().lerp(y,S/v),D=v-S;for(let C=0;C<=D;C++)C===0&&S===v?p[S][C]=L:p[S][C]=L.clone().lerp(A,C/D)}for(let S=0;S<v;S++)for(let L=0;L<2*(v-S)-1;L++){let A=Math.floor(L/2);L%2===0?(d(p[S][A+1]),d(p[S+1][A]),d(p[S][A])):(d(p[S][A+1]),d(p[S+1][A+1]),d(p[S+1][A]))}}function c(M){let w=new $;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(M),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function h(){let M=new $;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];let y=m(M)/2/Math.PI+.5,T=x(M)/Math.PI+.5;o.push(y,1-T)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let w=o[M+0],y=o[M+2],T=o[M+4],v=Math.max(w,y,T),p=Math.min(w,y,T);v>.9&&p<.1&&(w<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,w){let y=M*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function g(){let M=new $,w=new $,y=new $,T=new $,v=new pt,p=new pt,S=new pt;for(let L=0,A=0;L<r.length;L+=9,A+=6){M.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),v.set(o[A+0],o[A+1]),p.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),T.copy(M).add(w).add(y).divideScalar(3);let D=m(T);_(v,A+0,M,D),_(p,A+2,w,D),_(S,A+4,y,D)}}function _(M,w,y,T){T<0&&M.x===1&&(o[w]=M.x-1),y.x===0&&y.z===0&&(o[w]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Nn=class n extends Ka{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new $,s=[],r=[],o=[],a=new $,l=new Fe;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ye(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Go=class extends Ti{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Th=class extends Go{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jd(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var v0=new $,M0=new $,md=new jd,gd=new jd,xd=new jd,Vo=class extends Ti{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new $){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(M0.subVectors(s[0],s[1]).add(s[0]),c=M0);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(v0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=v0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),md.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),gd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),xd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(md.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),gd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),xd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(md.calc(l),gd.calc(l),xd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function S0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function _v(n,t){let e=1-n;return e*e*t}function yv(n,t){return 2*(1-n)*n*t}function vv(n,t){return n*n*t}function Oa(n,t,e,i){return _v(n,t)+yv(n,e)+vv(n,i)}function Mv(n,t){let e=1-n;return e*e*e*t}function Sv(n,t){let e=1-n;return 3*e*e*n*t}function bv(n,t){return 3*(1-n)*n*n*t}function Ev(n,t){return n*n*n*t}function Ba(n,t,e,i,s){return Mv(n,t)+Sv(n,e)+bv(n,i)+Ev(n,s)}var ja=class extends Ti{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ba(t,s.x,r.x,o.x,a.x),Ba(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ah=class extends Ti{constructor(t=new $,e=new $,i=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ba(t,s.x,r.x,o.x,a.x),Ba(t,s.y,r.y,o.y,a.y),Ba(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qa=class extends Ti{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rh=class extends Ti{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends Ti{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Oa(t,s.x,r.x,o.x),Oa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ch=class extends Ti{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Oa(t,s.x,r.x,o.x),Oa(t,s.y,r.y,o.y),Oa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends Ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(S0(a,l.x,c.x,h.x,u.x),S0(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Ed=Object.freeze({__proto__:null,ArcCurve:Th,CatmullRomCurve3:Vo,CubicBezierCurve:ja,CubicBezierCurve3:Ah,EllipseCurve:Go,LineCurve:Qa,LineCurve3:Rh,QuadraticBezierCurve:tl,QuadraticBezierCurve3:Ch,SplineCurve:el}),Ih=class extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ed[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ed[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},nl=class extends Ih{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Qa(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new tl(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ja(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new el(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Go(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fi=class extends nl{constructor(t){super(t),this.uuid=Bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new nl().fromJSON(s))}return this}};function wv(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=xg(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Iv(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=n[d],g=n[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return il(r,o,e,a,l,c,0),o}function xg(n,t,e,i,s){let r;if(s===Hv(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=b0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=b0(o/i|0,n[o],n[o+1],r);return r&&Wo(r,r.next)&&(rl(r),r=r.next),r}function Br(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Wo(e,e.next)||an(e.prev,e,e.next)===0)){if(rl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function il(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Uv(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Av(n,i,s,r):Tv(n)){t.push(l.i,n.i,c.i),rl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Rv(Br(n),t),il(n,t,e,i,s,r,2)):o===2&&Cv(n,t,e,i,s,r):il(Br(n),t,e,i,s,r,1);break}}}function Tv(n){let t=n.prev,e=n,i=n.next;if(an(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Na(s,a,r,l,o,c,g.x,g.y)&&an(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Av(n,t,e,i){let s=n.prev,r=n,o=n.next;if(an(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),_=Math.max(a,l,c),m=Math.max(h,u,d),x=wd(f,g,t,e,i),M=wd(_,m,t,e,i),w=n.prevZ,y=n.nextZ;for(;w&&w.z>=x&&y&&y.z<=M;){if(w.x>=f&&w.x<=_&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Na(a,h,l,u,c,d,w.x,w.y)&&an(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Na(a,h,l,u,c,d,y.x,y.y)&&an(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=x;){if(w.x>=f&&w.x<=_&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Na(a,h,l,u,c,d,w.x,w.y)&&an(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Na(a,h,l,u,c,d,y.x,y.y)&&an(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Rv(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Wo(i,s)&&yg(i,e,e.next,s)&&sl(i,s)&&sl(s,i)&&(t.push(i.i,e.i,s.i),rl(e),rl(e.next),e=n=s),e=e.next}while(e!==n);return Br(e)}function Cv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bv(o,a)){let l=vg(o,a);o=Br(o,o.next),l=Br(l,l.next),il(o,t,e,i,s,r,0),il(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Iv(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=xg(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Ov(c))}s.sort(Pv);for(let r=0;r<s.length;r++)e=Lv(s[r],e);return e}function Pv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Lv(n,t){let e=Dv(n,t);if(!e)return t;let i=vg(e,n);return Br(i,i.next),Br(e,e.next)}function Dv(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Wo(n,e))return e;do{if(Wo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&_g(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);sl(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Nv(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Nv(n,t){return an(n.prev,n,t.prev)<0&&an(t.next,n,n.next)<0}function Uv(n,t,e,i){let s=n;do s.z===0&&(s.z=wd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Fv(s)}function Fv(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function wd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ov(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function _g(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Na(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&_g(n,t,e,i,s,r,o,a)}function Bv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!zv(n,t)&&(sl(n,t)&&sl(t,n)&&kv(n,t)&&(an(n.prev,n,t.prev)||an(n,t.prev,t))||Wo(n,t)&&an(n.prev,n,n.next)>0&&an(t.prev,t,t.next)>0)}function an(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Wo(n,t){return n.x===t.x&&n.y===t.y}function yg(n,t,e,i){let s=ih(an(n,t,e)),r=ih(an(n,t,i)),o=ih(an(e,i,n)),a=ih(an(e,i,t));return!!(s!==r&&o!==a||s===0&&nh(n,e,t)||r===0&&nh(n,i,t)||o===0&&nh(e,n,i)||a===0&&nh(e,t,i))}function nh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ih(n){return n>0?1:n<0?-1:0}function zv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&yg(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function sl(n,t){return an(n.prev,n,n.next)<0?an(n,t,n.next)>=0&&an(n,n.prev,t)>=0:an(n,t,n.prev)<0||an(n,n.next,t)<0}function kv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function vg(n,t){let e=Td(n.i,n.x,n.y),i=Td(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function b0(n,t,e,i){let s=Td(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function rl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Td(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ad=class{static triangulate(t,e,i=2){return wv(t,e,i)}},cs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];E0(t),w0(i,t);let o=t.length;e.forEach(E0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,w0(i,e[l]);let a=Ad.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function E0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function w0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ns=class n extends _e{constructor(t=new fi([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Gv,w,y=!1,T,v,p,S;if(x){w=x.getSpacedPoints(h),y=!0,d=!1;let ht=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,ht),v=new $,p=new $,S=new $}d||(m=0,f=0,g=0,_=0);let L=a.extractPoints(c),A=L.shape,D=L.holes;!cs.isClockWise(A)&&(A=A.reverse());for(let ht=0,wt=D.length;ht<wt;ht++){let It=D[ht];cs.isClockWise(It)&&(D[ht]=It.reverse())}function I(ht){let It=10000000000000001e-36,Ht=ht[0];for(let K=1;K<=ht.length;K++){let ct=K%ht.length,nt=ht[ct],xt=nt.x-Ht.x,Tt=nt.y-Ht.y,Mt=xt*xt+Tt*Tt,G=Math.max(Math.abs(nt.x),Math.abs(nt.y),Math.abs(Ht.x),Math.abs(Ht.y)),Kt=It*G*G;if(Mt<=Kt){ht.splice(ct,1),K--;continue}Ht=nt}}I(A),D.forEach(I);let U=D.length,H=A;for(let ht=0;ht<U;ht++){let wt=D[ht];A=A.concat(wt)}function J(ht,wt,It){return wt||ce("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(wt,It)}let z=A.length;function N(ht,wt,It){let Ht,K,ct,nt=ht.x-wt.x,xt=ht.y-wt.y,Tt=It.x-ht.x,Mt=It.y-ht.y,G=nt*nt+xt*xt,Kt=nt*Mt-xt*Tt;if(Math.abs(Kt)>Number.EPSILON){let Ut=Math.sqrt(G),Gt=Math.sqrt(Tt*Tt+Mt*Mt),yt=wt.x-xt/Ut,oe=wt.y+nt/Ut,qt=It.x-Mt/Gt,Jt=It.y+Tt/Gt,O=((qt-yt)*Mt-(Jt-oe)*Tt)/(nt*Mt-xt*Tt);Ht=yt+nt*O-ht.x,K=oe+xt*O-ht.y;let R=Ht*Ht+K*K;if(R<=2)return new pt(Ht,K);ct=Math.sqrt(R/2)}else{let Ut=!1;nt>Number.EPSILON?Tt>Number.EPSILON&&(Ut=!0):nt<-Number.EPSILON?Tt<-Number.EPSILON&&(Ut=!0):Math.sign(xt)===Math.sign(Mt)&&(Ut=!0),Ut?(Ht=-xt,K=nt,ct=Math.sqrt(G)):(Ht=nt,K=xt,ct=Math.sqrt(G/2))}return new pt(Ht/ct,K/ct)}let V=[];for(let ht=0,wt=H.length,It=wt-1,Ht=ht+1;ht<wt;ht++,It++,Ht++)It===wt&&(It=0),Ht===wt&&(Ht=0),V[ht]=N(H[ht],H[It],H[Ht]);let k=[],B,Y=V.concat();for(let ht=0,wt=U;ht<wt;ht++){let It=D[ht];B=[];for(let Ht=0,K=It.length,ct=K-1,nt=Ht+1;Ht<K;Ht++,ct++,nt++)ct===K&&(ct=0),nt===K&&(nt=0),B[Ht]=N(It[Ht],It[ct],It[nt]);k.push(B),Y=Y.concat(B)}let it;if(m===0)it=cs.triangulateShape(H,D);else{let ht=[],wt=[];for(let It=0;It<m;It++){let Ht=It/m,K=f*Math.cos(Ht*Math.PI/2),ct=g*Math.sin(Ht*Math.PI/2)+_;for(let nt=0,xt=H.length;nt<xt;nt++){let Tt=J(H[nt],V[nt],ct);At(Tt.x,Tt.y,-K),Ht===0&&ht.push(Tt)}for(let nt=0,xt=U;nt<xt;nt++){let Tt=D[nt];B=k[nt];let Mt=[];for(let G=0,Kt=Tt.length;G<Kt;G++){let Ut=J(Tt[G],B[G],ct);At(Ut.x,Ut.y,-K),Ht===0&&Mt.push(Ut)}Ht===0&&wt.push(Mt)}}it=cs.triangulateShape(ht,wt)}let Z=it.length,mt=g+_;for(let ht=0;ht<z;ht++){let wt=d?J(A[ht],Y[ht],mt):A[ht];y?(p.copy(T.normals[0]).multiplyScalar(wt.x),v.copy(T.binormals[0]).multiplyScalar(wt.y),S.copy(w[0]).add(p).add(v),At(S.x,S.y,S.z)):At(wt.x,wt.y,0)}for(let ht=1;ht<=h;ht++)for(let wt=0;wt<z;wt++){let It=d?J(A[wt],Y[wt],mt):A[wt];y?(p.copy(T.normals[ht]).multiplyScalar(It.x),v.copy(T.binormals[ht]).multiplyScalar(It.y),S.copy(w[ht]).add(p).add(v),At(S.x,S.y,S.z)):At(It.x,It.y,u/h*ht)}for(let ht=m-1;ht>=0;ht--){let wt=ht/m,It=f*Math.cos(wt*Math.PI/2),Ht=g*Math.sin(wt*Math.PI/2)+_;for(let K=0,ct=H.length;K<ct;K++){let nt=J(H[K],V[K],Ht);At(nt.x,nt.y,u+It)}for(let K=0,ct=D.length;K<ct;K++){let nt=D[K];B=k[K];for(let xt=0,Tt=nt.length;xt<Tt;xt++){let Mt=J(nt[xt],B[xt],Ht);y?At(Mt.x,Mt.y+w[h-1].y,w[h-1].x+It):At(Mt.x,Mt.y,u+It)}}}at(),Ct();function at(){let ht=s.length/3;if(d){let wt=0,It=z*wt;for(let Ht=0;Ht<Z;Ht++){let K=it[Ht];te(K[2]+It,K[1]+It,K[0]+It)}wt=h+m*2,It=z*wt;for(let Ht=0;Ht<Z;Ht++){let K=it[Ht];te(K[0]+It,K[1]+It,K[2]+It)}}else{for(let wt=0;wt<Z;wt++){let It=it[wt];te(It[2],It[1],It[0])}for(let wt=0;wt<Z;wt++){let It=it[wt];te(It[0]+z*h,It[1]+z*h,It[2]+z*h)}}i.addGroup(ht,s.length/3-ht,0)}function Ct(){let ht=s.length/3,wt=0;ut(H,wt),wt+=H.length;for(let It=0,Ht=D.length;It<Ht;It++){let K=D[It];ut(K,wt),wt+=K.length}i.addGroup(ht,s.length/3-ht,1)}function ut(ht,wt){let It=ht.length;for(;--It>=0;){let Ht=It,K=It-1;K<0&&(K=ht.length-1);for(let ct=0,nt=h+m*2;ct<nt;ct++){let xt=z*ct,Tt=z*(ct+1),Mt=wt+Ht+xt,G=wt+K+xt,Kt=wt+K+Tt,Ut=wt+Ht+Tt;Wt(Mt,G,Kt,Ut)}}}function At(ht,wt,It){l.push(ht),l.push(wt),l.push(It)}function te(ht,wt,It){ie(ht),ie(wt),ie(It);let Ht=s.length/3,K=M.generateTopUV(i,s,Ht-3,Ht-2,Ht-1);me(K[0]),me(K[1]),me(K[2])}function Wt(ht,wt,It,Ht){ie(ht),ie(wt),ie(Ht),ie(wt),ie(It),ie(Ht);let K=s.length/3,ct=M.generateSideWallUV(i,s,K-6,K-3,K-2,K-1);me(ct[0]),me(ct[1]),me(ct[3]),me(ct[1]),me(ct[2]),me(ct[3])}function ie(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function me(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Vv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ed[s.type]().fromJSON(s)),new n(i,t.options)}},Gv={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-u),new pt(d,1-g),new pt(_,1-x)]:[new pt(a,1-l),new pt(h,1-u),new pt(f,1-g),new pt(m,1-x)]}};function Vv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ps=class n extends Ka{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ol=class n extends _e{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new $,d=new pt,f=new $,g=new $,_=new $,m=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,f.x=x*1,f.y=-m,f.z=x*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,f.x=x*1,f.y=-m,f.z=x*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=e;M++){let w=i+M*h*s,y=Math.sin(w),T=Math.cos(w);for(let v=0;v<=t.length-1;v++){u.x=t[v].x*y,u.y=t[v].y,u.z=t[v].x*T,o.push(u.x,u.y,u.z),d.x=M/e,d.y=v/(t.length-1),a.push(d.x,d.y);let p=l[3*v+0]*y,S=l[3*v+1],L=l[3*v+0]*T;c.push(p,S,L)}}for(let M=0;M<e;M++)for(let w=0;w<t.length-1;w++){let y=w+M*t.length,T=y,v=y+t.length,p=y+t.length+1,S=y+1;r.push(T,v,S),r.push(p,S,v)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var di=class n extends _e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let x=0;x<h;x++){let M=x*d-o;for(let w=0;w<c;w++){let y=w*u-r;g.push(y,-M,0),_.push(0,0,1),m.push(w/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let w=M+c*x,y=M+c*(x+1),T=M+1+c*(x+1),v=M+1+c*x;f.push(w,y,v),f.push(y,T,v)}this.setIndex(f),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},al=class n extends _e{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new $,g=new pt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let x=r+m/i*o;f.x=u*Math.cos(x),f.y=u*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(i+1);for(let x=0;x<i;x++){let M=x+m,w=M,y=M+i+1,T=M+i+2,v=M+1;a.push(w,y,v),a.push(y,T,v)}}this.setIndex(a),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},zr=class n extends _e{constructor(t=new fi([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;cs.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,x=g.length;m<x;m++){let M=g[m];cs.isClockWise(M)===!0&&(g[m]=M.reverse())}let _=cs.triangulateShape(f,g);for(let m=0,x=g.length;m<x;m++){let M=g[m];f=f.concat(M)}for(let m=0,x=f.length;m<x;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,x=_.length;m<x;m++){let M=_[m],w=M[0]+u,y=M[1]+u,T=M[2]+u;i.push(w,y,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Wv(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Wv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Gn=class n extends _e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new $,d=new $,f=[],g=[],_=[],m=[];for(let x=0;x<=i;x++){let M=[],w=x/i,y=o+w*a,T=t*Math.cos(y),v=Math.sqrt(t*t-T*T),p=0;x===0&&o===0?p=.5/e:x===i&&l===Math.PI&&(p=-.5/e);for(let S=0;S<=e;S++){let L=S/e,A=s+L*r;u.x=-v*Math.cos(A),u.y=T,u.z=v*Math.sin(A),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(L+p,1-w),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<e;M++){let w=h[x][M+1],y=h[x][M],T=h[x+1][M],v=h[x+1][M+1];(x!==0||o>0)&&f.push(w,y,v),(x!==i-1||l<Math.PI)&&f.push(y,T,v)}this.setIndex(f),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vn=class n extends _e{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new $,f=new $,g=new $;for(let _=0;_<=i;_++){let m=o+_/i*a;for(let x=0;x<=s;x++){let M=x/s*r;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(x/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,w=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(x,M,y),l.push(M,w,y)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function qr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(T0(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(T0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function jn(n){let t={};for(let e=0;e<n.length;e++){let i=qr(n[e]);for(let s in i)t[s]=i[s]}return t}function T0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Xv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var zs={clone:qr,merge:jn},$v=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$v,this.fragmentShader=qv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qr(t.uniforms),this.uniformsGroups=Xv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Et().setHex(s.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xo=class extends Un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pi=class extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ll=class extends pi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},kr=class extends Ei{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Et(16777215),this.specular=new Et(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Jn=class extends Ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ph=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lh=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function To(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function sh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var dr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dh=class extends dr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vd,endingEnd:vd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Md:r=t,a=2*e-i;break;case Sd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Md:o=t,l=2*i-e;break;case Sd:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,x=-d*m+2*d*_-d*g,M=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let T=0;T!==a;++T)r[T]=x*o[h+T]+M*o[c+T]+w*o[l+T]+y*o[u+T];return r}},Nh=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Uh=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fh=class extends dr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),_=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*g;return r}let d=a*2,f=t-1;for(let g=0;g!==a;++g){let _=o[c+g],m=o[l+g],x=f*d+g*2,M=u[x],w=u[x+1],y=t*d+g*2,T=h[y],v=h[y+1],p=Zv(i,e,M,T,s);r[g]=Mg(p,_,w,v,m)}return r}};function Mg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Yv(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Zv(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Mg(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Yv(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=To(e,this.TimeBufferType),this.values=To(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:To(t.times,Array),values:To(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),sh(t.settings)&&(i.settings={inTangents:To(t.settings.inTangents,Array),outTangents:To(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case za:e=this.InterpolantFactoryMethodDiscrete;break;case _h:e=this.InterpolantFactoryMethodLinear;break;case lh:e=this.InterpolantFactoryMethodSmooth;break;case yd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ae("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return _h;case this.InterpolantFactoryMethodSmooth:return lh;case this.InterpolantFactoryMethodBezier:return yd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;sh(this.settings)&&(A0(this.settings.inTangents,t),A0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;sh(this.settings)&&(R0(this.settings.inTangents,t),R0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ce("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Fy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===lh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,sh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function A0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function R0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=_h;var pr=class extends Ai{constructor(t,e,i){super(t,e,i)}};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=za;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oh=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}};Oh.prototype.ValueTypeName="color";var Bh=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}};Bh.prototype.ValueTypeName="number";var zh=class extends dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Bi.slerpFlat(r,0,o,c-a,o,c,l);return r}},cl=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new zh(this.times,this.values,this.getValueSize(),t)}};cl.prototype.ValueTypeName="quaternion";cl.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends Ai{constructor(t,e,i){super(t,e,i)}};mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=za;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var kh=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}};kh.prototype.ValueTypeName="vector";var Hh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sg=new Hh,Gh=class{constructor(t){this.manager=t!==void 0?t:Sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gh.DEFAULT_MATERIAL_NAME="__DEFAULT";var $o=class extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},hl=class extends $o{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},_d=new Fe,C0=new $,I0=new $,Vh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;C0.setFromMatrixPosition(t.matrixWorld),e.position.copy(C0),I0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(I0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){_d.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(_d,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Po||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(_d)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},rh=new $,oh=new Bi,as=new $,ul=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rh,oh,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rh,oh,as.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(rh,oh,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rh,oh,as.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},or=new $,P0=new pt,L0=new pt,ii=class extends ul{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Do*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(or.x,or.y).multiplyScalar(-t/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(or.x,or.y).multiplyScalar(-t/or.z)}getViewSize(t,e){return this.getViewBounds(t,P0,L0),e.subVectors(L0,P0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ua*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hr=class extends ul{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rd=class extends Vh{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fl=class extends $o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Rd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},dl=class extends $o{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ao=-90,Ro=1,qo=class extends sn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ii(Ao,Ro,t,e);s.layers=this.layers,this.add(s);let r=new ii(Ao,Ro,t,e);r.layers=this.layers,this.add(r);let o=new ii(Ao,Ro,t,e);o.layers=this.layers,this.add(o);let a=new ii(Ao,Ro,t,e);a.layers=this.layers,this.add(a);let l=new ii(Ao,Ro,t,e);l.layers=this.layers,this.add(l);let c=new ii(Ao,Ro,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Wh=class extends ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},pl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Jv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Jv(){this._document.hidden===!1&&this.reset()}var tp="\\[\\]\\.:\\/",Kv=new RegExp("["+tp+"]","g"),ep="[^"+tp+"]",jv="[^"+tp.replace("\\.","")+"]",Qv=/((?:WC+[\/:])*)/.source.replace("WC",ep),tM=/(WCOD+)?/.source.replace("WCOD",jv),eM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ep),nM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ep),iM=new RegExp("^"+Qv+tM+eM+nM+"$"),sM=["material","materials","bones","map"],ah=["__proto__","constructor","prototype"],Cd=class{constructor(t,e,i){let s=i||nn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},nn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kv,"")}static parseTrackName(t){let e=iM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(ah.includes(i)||ah.includes(e.objectIndex)||ah.includes(s)||ah.includes(r)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=Cd;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IT=new Float32Array(1);var Id=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function np(n,t,e,i){let s=rM(i);switch(e){case Gd:return n*t;case Zh:return n*t/s.components*s.byteLength;case Jh:return n*t/s.components*s.byteLength;case yr:return n*t*2/s.components*s.byteLength;case Kh:return n*t*2/s.components*s.byteLength;case Vd:return n*t*3/s.components*s.byteLength;case ji:return n*t*4/s.components*s.byteLength;case jh:return n*t*4/s.components*s.byteLength;case El:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Tl:case Al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tu:case nu:return Math.max(n,16)*Math.max(t,8)/4;case Qh:case eu:return Math.max(n,8)*Math.max(t,8)/2;case iu:case su:case ou:case au:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ru:case Rl:case lu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case uu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case fu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case du:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case pu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case mu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case gu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _u:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case vu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Mu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Su:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case bu:case Eu:case wu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Tu:case Au:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Cl:case Ru:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rM(n){switch(n){case mi:case Bd:return{byteLength:1,components:1};case Zo:case zd:case An:return{byteLength:2,components:1};case qh:case Yh:return{byteLength:2,components:4};case Ki:case $h:case oi:return{byteLength:4,components:1};case kd:case Hd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wg(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function hM(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let _=d[f],m=d[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,_=d.length;g<_;g++){let m=d[g];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var uM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fM=`#ifdef USE_ALPHAHASH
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
#endif`,dM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xM=`#ifdef USE_AOMAP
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
#endif`,_M=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yM=`#ifdef USE_BATCHING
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
#endif`,vM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,MM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,SM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,EM=`#ifdef USE_IRIDESCENCE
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
#endif`,wM=`#ifdef USE_BUMPMAP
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
#endif`,TM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,AM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,RM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,CM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,IM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,PM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,LM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,DM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,NM=`#define PI 3.141592653589793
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
} // validated`,UM=`vec3 transformedNormal = objectNormal;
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
#endif`,FM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,OM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,BM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kM="gl_FragColor = linearToOutputTexel( gl_FragColor );",HM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,GM=`#ifdef USE_ENVMAP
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
#endif`,VM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,WM=`#ifdef USE_ENVMAP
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
#endif`,XM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$M=`#ifdef USE_ENVMAP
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
#endif`,qM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,YM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ZM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,JM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KM=`#ifdef USE_GRADIENTMAP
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
}`,jM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,QM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n1=`#ifdef USE_ANISOTROPY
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
#endif`,i1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a1=`PhysicalMaterial material;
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
#endif`,l1=`uniform sampler2D dfgLUT;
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
}`,c1=`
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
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
#endif`,u1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,d1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v1=`#if defined( USE_POINTS_UV )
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
#endif`,M1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E1=`#if defined( USE_MORPHCOLORS )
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
#endif`,w1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,A1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D1=`#ifdef USE_NORMALMAP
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
#endif`,N1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z1=`float getShadowMask() {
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
}`,J1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K1=`#ifdef USE_SKINNING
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
#endif`,j1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,tS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sS=`#ifdef USE_TRANSMISSION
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
#endif`,rS=`#ifdef USE_TRANSMISSION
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
#endif`,oS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uS=`uniform sampler2D t2D;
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
}`,fS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dS=`uniform float backgroundBlurriness;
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
}`,pS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gS=`#include <common>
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
}`,xS=`#if DEPTH_PACKING == 3200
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
}`,_S=`#define DISTANCE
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
}`,yS=`#define DISTANCE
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
}`,vS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,MS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SS=`uniform float scale;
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
}`,bS=`uniform vec3 diffuse;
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
}`,ES=`#include <common>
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
}`,wS=`uniform vec3 diffuse;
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
}`,TS=`#define LAMBERT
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
}`,AS=`#define LAMBERT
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
}`,RS=`#define MATCAP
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
}`,CS=`#define MATCAP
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
}`,IS=`#define NORMAL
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
}`,PS=`#define NORMAL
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
}`,LS=`#define PHONG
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
}`,DS=`#define PHONG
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
}`,NS=`#define STANDARD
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
}`,US=`#define STANDARD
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
}`,FS=`#define TOON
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
}`,OS=`#define TOON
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
}`,BS=`uniform float size;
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
}`,zS=`uniform vec3 diffuse;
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
}`,kS=`#include <common>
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
}`,HS=`uniform vec3 color;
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
}`,GS=`uniform float rotation;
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
}`,VS=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:uM,alphahash_pars_fragment:fM,alphamap_fragment:dM,alphamap_pars_fragment:pM,alphatest_fragment:mM,alphatest_pars_fragment:gM,aomap_fragment:xM,aomap_pars_fragment:_M,batching_pars_vertex:yM,batching_vertex:vM,begin_vertex:MM,beginnormal_vertex:SM,bsdfs:bM,iridescence_fragment:EM,bumpmap_pars_fragment:wM,clipping_planes_fragment:TM,clipping_planes_pars_fragment:AM,clipping_planes_pars_vertex:RM,clipping_planes_vertex:CM,color_fragment:IM,color_pars_fragment:PM,color_pars_vertex:LM,color_vertex:DM,common:NM,defaultnormal_vertex:UM,displacementmap_pars_vertex:FM,displacementmap_vertex:OM,emissivemap_fragment:BM,emissivemap_pars_fragment:zM,colorspace_fragment:kM,colorspace_pars_fragment:HM,envmap_fragment:GM,envmap_common_pars_fragment:VM,envmap_pars_fragment:WM,envmap_pars_vertex:XM,envmap_physical_pars_fragment:n1,envmap_vertex:$M,fog_vertex:qM,fog_pars_vertex:YM,fog_fragment:ZM,fog_pars_fragment:JM,gradientmap_pars_fragment:KM,lightmap_pars_fragment:jM,lights_lambert_fragment:QM,lights_lambert_pars_fragment:t1,lights_pars_begin:e1,lights_toon_fragment:i1,lights_toon_pars_fragment:s1,lights_phong_fragment:r1,lights_phong_pars_fragment:o1,lights_physical_fragment:a1,lights_physical_pars_fragment:l1,lights_fragment_begin:c1,lights_fragment_maps:h1,lights_fragment_end:u1,lightprobes_pars_fragment:f1,logdepthbuf_fragment:d1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:g1,map_fragment:x1,map_pars_fragment:_1,map_particle_fragment:y1,map_particle_pars_fragment:v1,metalnessmap_fragment:M1,metalnessmap_pars_fragment:S1,morphinstance_vertex:b1,morphcolor_vertex:E1,morphnormal_vertex:w1,morphtarget_pars_vertex:T1,morphtarget_vertex:A1,normal_fragment_begin:R1,normal_fragment_maps:C1,normal_pars_fragment:I1,normal_pars_vertex:P1,normal_vertex:L1,normalmap_pars_fragment:D1,clearcoat_normal_fragment_begin:N1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:O1,opaque_fragment:B1,packing:z1,premultiplied_alpha_fragment:k1,project_vertex:H1,dithering_fragment:G1,dithering_pars_fragment:V1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:X1,shadowmap_pars_fragment:$1,shadowmap_pars_vertex:q1,shadowmap_vertex:Y1,shadowmask_pars_fragment:Z1,skinbase_vertex:J1,skinning_pars_vertex:K1,skinning_vertex:j1,skinnormal_vertex:Q1,specularmap_fragment:tS,specularmap_pars_fragment:eS,tonemapping_fragment:nS,tonemapping_pars_fragment:iS,transmission_fragment:sS,transmission_pars_fragment:rS,uv_pars_fragment:oS,uv_pars_vertex:aS,uv_vertex:lS,worldpos_vertex:cS,background_vert:hS,background_frag:uS,backgroundCube_vert:fS,backgroundCube_frag:dS,cube_vert:pS,cube_frag:mS,depth_vert:gS,depth_frag:xS,distance_vert:_S,distance_frag:yS,equirect_vert:vS,equirect_frag:MS,linedashed_vert:SS,linedashed_frag:bS,meshbasic_vert:ES,meshbasic_frag:wS,meshlambert_vert:TS,meshlambert_frag:AS,meshmatcap_vert:RS,meshmatcap_frag:CS,meshnormal_vert:IS,meshnormal_frag:PS,meshphong_vert:LS,meshphong_frag:DS,meshphysical_vert:NS,meshphysical_frag:US,meshtoon_vert:FS,meshtoon_frag:OS,points_vert:BS,points_frag:zS,shadow_vert:kS,shadow_frag:HS,sprite_vert:GS,sprite_frag:VS},Dl=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ya(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:Us});r.uniforms.tEquirect.value=e;let o=new ne(s,r),a=e.minFilter;return e.minFilter===Xr&&(e.minFilter=si),new qo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Du=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qo(1,10,null),this._boxMesh=new ne(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Fs||t.mapping===_r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nu(n,t,e){return new Dl(n,{minFilter:Xr,generateMipmaps:t,type:An,colorSpace:ka,depthBuffer:e})}function Qo(n,t,e){return new Un({name:n,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:Tn,blending:Us,depthTest:!1,depthWrite:!1})}function bg(n){return Qo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eg(n){return Qo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var WS=256,wg=256,XS=512,rp=class{constructor(t){this._cubeMapGenerator=new Du(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Il(6/r),16),WS),a=Math.min(2*o,wg),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Nu(o,!1,!1),i.texture.minFilter=si);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$S());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fs||t.mapping===_r?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Il(s),wg),XS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $S(){return Qo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Vt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},_s={basic:{uniforms:jn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:jn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:jn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:jn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:jn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Et(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:jn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:jn([Vt.points,Vt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:jn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:jn([Vt.common,Vt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:jn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:jn([Vt.sprite,Vt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:jn([Vt.common,Vt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:jn([Vt.lights,Vt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};_s.physical={uniforms:jn([_s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var Pu={r:0,b:0,g:0},qS=new Fe,Xg=new ge;Xg.set(-1,0,0,0,1,0,0,0,1);function YS(n,t,e,i,s,r){let o=new Et(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function _(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let p=v.mapping;(p===Fs||p===_r||p===Sl||p===bl)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(T):v=t.get(v)}return v}function m(T){let v=T.background,p=f.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(T,p));let S=T.backgroundBlurriness;if(p.texture!==v||p.version!==v.pmremVersion||p.blurriness!==S){let L=v.image;if(!(L&&(v.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new rp(n)),p.renderTarget=g.fromTexture(v,S,p.renderTarget),p.texture!==v&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),v.addEventListener("dispose",p.onTextureDispose),p.texture=v),p.version=v.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function x(T){let v=!1,p=_(T);p===null?w(o,a):p&&p.isColor&&(w(p,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(T,v){let p=_(v);p&&p.isCubeTexture?(c===void 0&&(c=new ne(new yn(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:qr(_s.backgroundCube.uniforms),vertexShader:_s.backgroundCube.vertexShader,fragmentShader:_s.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qS.makeRotationFromEuler(v.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xg),c.material.toneMapped=we.getTransfer(p.colorSpace)!==Oe,(h!==p||u!==p.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ne(new di(2,2),new Un({name:"BackgroundMaterial",uniforms:qr(_s.background.uniforms),vertexShader:_s.background.vertexShader,fragmentShader:_s.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=we.getTransfer(p.colorSpace)!==Oe,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,v){T.getRGB(Pu,Qd(n)),e.buffers.color.setClear(Pu.r,Pu.g,Pu.b,v,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(T,v=1){o.set(T),a=v,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,w(o,a)},render:x,addToRenderList:M,dispose:y}}function ZS(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(D,C,I,U,H){let J=!1,z=u(D,U,I,C);r!==z&&(r=z,c(r.object)),J=f(D,U,I,H),J&&g(D,U,I,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,y(D,C,I,U),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,C,I,U){let H=U.wireframe===!0,J=i[C.id];J===void 0&&(J={},i[C.id]=J);let z=D.isInstancedMesh===!0?D.id:0,N=J[z];N===void 0&&(N={},J[z]=N);let V=N[I.id];V===void 0&&(V={},N[I.id]=V);let k=V[H];return k===void 0&&(k=d(l()),V[H]=k),k}function d(D){let C=[],I=[],U=[];for(let H=0;H<e;H++)C[H]=0,I[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:U,object:D,attributes:{},index:null}}function f(D,C,I,U){let H=r.attributes,J=C.attributes,z=0,N=I.getAttributes();for(let V in N)if(N[V].location>=0){let B=H[V],Y=J[V];if(Y===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),B===void 0||B.attribute!==Y||Y&&B.data!==Y.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function g(D,C,I,U){let H={},J=C.attributes,z=0,N=I.getAttributes();for(let V in N)if(N[V].location>=0){let B=J[V];B===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(B=D.instanceColor));let Y={};Y.attribute=B,B&&B.data&&(Y.data=B.data),H[V]=Y,z++}r.attributes=H,r.attributesNum=z,r.index=U}function _(){let D=r.newAttributes;for(let C=0,I=D.length;C<I;C++)D[C]=0}function m(D){x(D,0)}function x(D,C){let I=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;I[D]=1,U[D]===0&&(n.enableVertexAttribArray(D),U[D]=1),H[D]!==C&&(n.vertexAttribDivisor(D,C),H[D]=C)}function M(){let D=r.newAttributes,C=r.enabledAttributes;for(let I=0,U=C.length;I<U;I++)C[I]!==D[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function w(D,C,I,U,H,J,z){z===!0?n.vertexAttribIPointer(D,C,I,H,J):n.vertexAttribPointer(D,C,I,U,H,J)}function y(D,C,I,U){_();let H=U.attributes,J=I.getAttributes(),z=C.defaultAttributeValues;for(let N in J){let V=J[N];if(V.location>=0){let k=H[N];if(k===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(k=D.instanceColor)),k!==void 0){let B=k.normalized,Y=k.itemSize,it=t.get(k);if(it===void 0)continue;let Z=it.buffer,mt=it.type,at=it.bytesPerElement,Ct=mt===n.INT||mt===n.UNSIGNED_INT||k.gpuType===$h;if(k.isInterleavedBufferAttribute){let ut=k.data,At=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,te=k.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Wt=0;Wt<V.locationSize;Wt++)x(V.location+Wt,ut.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Wt=0;Wt<V.locationSize;Wt++)m(V.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Wt=0;Wt<V.locationSize;Wt++)w(V.location+Wt,Y/V.locationSize,mt,B,At*at,(te+Y/V.locationSize*Wt)*at,Ct)}else{if(k.isInstancedBufferAttribute){for(let ut=0;ut<V.locationSize;ut++)x(V.location+ut,k.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ut=0;ut<V.locationSize;ut++)m(V.location+ut);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ut=0;ut<V.locationSize;ut++)w(V.location+ut,Y/V.locationSize,mt,B,Y*at,Y/V.locationSize*ut*at,Ct)}}else if(z!==void 0){let B=z[N];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(V.location,B);break;case 3:n.vertexAttrib3fv(V.location,B);break;case 4:n.vertexAttrib4fv(V.location,B);break;default:n.vertexAttrib1fv(V.location,B)}}}}M()}function T(){L();for(let D in i){let C=i[D];for(let I in C){let U=C[I];for(let H in U){let J=U[H];for(let z in J)h(J[z].object),delete J[z];delete U[H]}}delete i[D]}}function v(D){if(i[D.id]===void 0)return;let C=i[D.id];for(let I in C){let U=C[I];for(let H in U){let J=U[H];for(let z in J)h(J[z].object),delete J[z];delete U[H]}}delete i[D.id]}function p(D){for(let C in i){let I=i[C];for(let U in I){let H=I[U];if(H[D.id]===void 0)continue;let J=H[D.id];for(let z in J)h(J[z].object),delete J[z];delete H[D.id]}}}function S(D){for(let C in i){let I=i[C],U=D.isInstancedMesh===!0?D.id:0,H=I[U];if(H!==void 0){for(let J in H){let z=H[J];for(let N in z)h(z[N].object),delete z[N];delete H[J]}delete I[U],Object.keys(I).length===0&&delete i[C]}}}function L(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function JS(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function KS(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==ji&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let S=p===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==mi&&p!==oi&&!S&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:y,maxSamples:T,samples:v}}function jS(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Yi,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,x=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,w=M*4,y=x.clippingState||null;l.value=y,y=h(g,d,w,f);for(let T=0;T!==w;++T)y[T]=e[T];x.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let x=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,y=f;w!==_;++w,y+=4)o.copy(u[w]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Tg=256,QS=3,tb=20,$g=256,qg=16,eb=3,nb=new $,ib=new Et,jo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Du(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=nb}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(ib));let m=new qo(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tg,Il(t))}_fromTexture(t,e){t.mapping===Fs||t.mapping===_r?this._setSize(t.image.length===0?Tg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Nu(t,!1,!1),i=Math.log2(t)-QS;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sb(),this._integrationMaterial=rb());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/qg);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-eb)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/($g*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ob());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function sb(){return Qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$g}u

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
	`)}function rb(){return Qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qg}},`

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
	`)}function ob(){return Qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tb}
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
	`)}function ab(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Sl||f===bl)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Dl(g.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Sl||f===bl,_=f===Fs||f===_r;if(g||_){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new jo(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return g&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new jo(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Sl?d.mapping=Fs:f===bl&&(d.mapping=_r),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function lb(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Oi("WebGLRenderer: "+i+" extension not supported."),s}}}function cb(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function u(g){let _=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,w=m.count>=65535?Bo:Oo,y=new w(Math.ceil(M/3)*6,1),T=y.array;if(_!==null){let p=_.array;x=_.version;for(let S=0,L=0;S<M;S+=3){let A=p[S+0],D=p[S+1],C=p[S+2];T[L++]=A,T[L++]=D,T[L++]=D,T[L++]=C,T[L++]=C,T[L++]=A}}else{x=m.version;for(let p=0,S=0;p<M;p+=3){let L=p+0,A=p+1,D=p+2;T[S++]=L,T[S++]=A,T[S++]=A,T[S++]=D,T[S++]=D,T[S++]=L}}y.version=x;let v=r.get(g);v&&t.remove(v),r.set(g,y)}function d(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function hb(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*o,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ub(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fb(n,t,e){let i=new WeakMap,s=new qe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let L=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let y=a.attributes.position.count*w,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let v=new Float32Array(y*T*4*u),p=new Wa(v,y,T,u);p.type=oi,p.needsUpdate=!0;let S=w*4;for(let A=0;A<u;A++){let D=m[A],C=x[A],I=M[A],U=y*T*4*A;for(let H=0;H<D.count;H++){let J=H*S;f===!0&&(s.fromBufferAttribute(D,H),v[U+J+0]=s.x,v[U+J+1]=s.y,v[U+J+2]=s.z,v[U+J+3]=0),g===!0&&(s.fromBufferAttribute(C,H),v[U+J+4]=s.x,v[U+J+5]=s.y,v[U+J+6]=s.z,v[U+J+7]=0),_===!0&&(s.fromBufferAttribute(I,H),v[U+J+8]=s.x,v[U+J+9]=s.y,v[U+J+10]=s.z,v[U+J+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new pt(y,T)},i.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function db(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var pb={[gl]:"LINEAR_TONE_MAPPING",[xl]:"REINHARD_TONE_MAPPING",[_l]:"CINEON_TONE_MAPPING",[Wr]:"ACES_FILMIC_TONE_MAPPING",[vl]:"AGX_TONE_MAPPING",[Ml]:"NEUTRAL_TONE_MAPPING",[yl]:"CUSTOM_TONE_MAPPING"};function mb(n,t,e,i,s,r){let o=new _n(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new _e;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let u=new Xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ne(h,u),f=new Hr(-1,1,1,-1,0,1),g=null,_=null,m=!1,x,M=null,w=[],y=!1,T=performance.now();this.setSize=function(v,p){o.setSize(v,p),a!==null&&a.setSize(v,p),l!==null&&l.setSize(v,p);for(let S=0;S<w.length;S++){let L=w[S];L.setSize&&L.setSize(v,p)}},this.setEffects=function(v){w=v,y=w.length>0&&w[0].isRenderPass===!0;let p=o.width,S=o.height;w.length>0&&a===null&&(a=new _n(p,S,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new _n(p,S,{type:An,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(A=>A.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new Ds(p,S),r===!0&&(c.format=gs,c.type=$r)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let A=0;A<w.length;A++){let D=w[A];D.setSize&&D.setSize(p,S),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(v,p){if(m||v.toneMapping===ms&&w.length===0)return!1;if(M=p,p!==null){let S=p.width,L=p.height;(o.width!==S||o.height!==L)&&this.setSize(S,L)}return y===!1&&v.setRenderTarget(o),x=v.toneMapping,v.toneMapping=ms,!0},this.hasRenderPass=function(){return y},this.end=function(v){v.toneMapping=x,m=!0;let p=performance.now(),S=(p-T)/1e3;T=p;let L=o,A=a;for(let D=0;D<w.length;D++){let C=w[D];C.enabled!==!1&&(C.render(v,A,L,S),C.needsSwap!==!1&&(L=A,A=A===a?l:a))}if(g!==v.outputColorSpace||_!==v.toneMapping){g=v.outputColorSpace,_=v.toneMapping,u.defines={},we.getTransfer(g)===Oe&&(u.defines.SRGB_TRANSFER="");let D=pb[_];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,v.setRenderTarget(M),v.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Yg=new ri,Zg=new Ds(1,1),Jg=new Za(1),Kg=new Wa,jg=new Mh,Qg=new Ya,Ag=[],Rg=[],Cg=new Float32Array(16),Ig=new Float32Array(9),Pg=new Float32Array(4);function ta(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ag[s];if(r===void 0&&(r=new Float32Array(s),Ag[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Fu(n,t){let e=Rg[t];e===void 0&&(e=new Int32Array(t),Rg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function gb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function xb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2fv(this.addr,t),Cn(e,t)}}function _b(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;n.uniform3fv(this.addr,t),Cn(e,t)}}function yb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4fv(this.addr,t),Cn(e,t)}}function vb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;Pg.set(i),n.uniformMatrix2fv(this.addr,!1,Pg),Cn(e,i)}}function Mb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;Ig.set(i),n.uniformMatrix3fv(this.addr,!1,Ig),Cn(e,i)}}function Sb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;Cg.set(i),n.uniformMatrix4fv(this.addr,!1,Cg),Cn(e,i)}}function bb(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Eb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2iv(this.addr,t),Cn(e,t)}}function wb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;n.uniform3iv(this.addr,t),Cn(e,t)}}function Tb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4iv(this.addr,t),Cn(e,t)}}function Ab(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Rb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2uiv(this.addr,t),Cn(e,t)}}function Cb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;n.uniform3uiv(this.addr,t),Cn(e,t)}}function Ib(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4uiv(this.addr,t),Cn(e,t)}}function Ou(n){return n.version===0&&(n.compareFunction=$d,n.needsUpdate=!0),n}function Pb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ou(Zg):r=Yg,e.setTexture2D(t||r,s)}function Lb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||jg,s)}function Db(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ou(Jg):r=Qg,e.setTextureCube(t||r,s)}function Nb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Kg,s)}function Ub(n){switch(n){case 5126:return gb;case 35664:return xb;case 35665:return _b;case 35666:return yb;case 35674:return vb;case 35675:return Mb;case 35676:return Sb;case 5124:case 35670:return bb;case 35667:case 35671:return Eb;case 35668:case 35672:return wb;case 35669:case 35673:return Tb;case 5125:return Ab;case 36294:return Rb;case 36295:return Cb;case 36296:return Ib;case 35678:case 36198:case 36298:case 36306:case 35682:return Pb;case 35679:case 36299:case 36307:return Lb;case 35680:case 36300:case 36308:case 36293:return Db;case 36289:case 36303:case 36311:case 36292:return Nb}}function Fb(n,t){n.uniform1fv(this.addr,t)}function Ob(n,t){let e=ta(t,this.size,2);n.uniform2fv(this.addr,e)}function Bb(n,t){let e=ta(t,this.size,3);n.uniform3fv(this.addr,e)}function zb(n,t){let e=ta(t,this.size,4);n.uniform4fv(this.addr,e)}function kb(n,t){let e=ta(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Hb(n,t){let e=ta(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Gb(n,t){let e=ta(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Vb(n,t){n.uniform1iv(this.addr,t)}function Wb(n,t){n.uniform2iv(this.addr,t)}function Xb(n,t){n.uniform3iv(this.addr,t)}function $b(n,t){n.uniform4iv(this.addr,t)}function qb(n,t){n.uniform1uiv(this.addr,t)}function Yb(n,t){n.uniform2uiv(this.addr,t)}function Zb(n,t){n.uniform3uiv(this.addr,t)}function Jb(n,t){n.uniform4uiv(this.addr,t)}function Kb(n,t,e){let i=this.cache,s=t.length,r=Fu(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ou(Zg):o=Yg;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function jb(n,t,e){let i=this.cache,s=t.length,r=Fu(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jg,r[o])}function Qb(n,t,e){let i=this.cache,s=t.length,r=Fu(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ou(Jg):o=Qg;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function tE(n,t,e){let i=this.cache,s=t.length,r=Fu(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Kg,r[o])}function eE(n){switch(n){case 5126:return Fb;case 35664:return Ob;case 35665:return Bb;case 35666:return zb;case 35674:return kb;case 35675:return Hb;case 35676:return Gb;case 5124:case 35670:return Vb;case 35667:case 35671:return Wb;case 35668:case 35672:return Xb;case 35669:case 35673:return $b;case 5125:return qb;case 36294:return Yb;case 36295:return Zb;case 36296:return Jb;case 35678:case 36198:case 36298:case 36306:case 35682:return Kb;case 35679:case 36299:case 36307:return jb;case 35680:case 36300:case 36308:case 36293:return Qb;case 36289:case 36303:case 36311:case 36292:return tE}}var op=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ub(e.type)}},ap=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eE(e.type)}},lp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ip=/(\w+)(\])?(\[|\.)?/g;function Lg(n,t){n.seq.push(t),n.map[t.id]=t}function nE(n,t,e){let i=n.name,s=i.length;for(ip.lastIndex=0;;){let r=ip.exec(i),o=ip.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lg(e,c===void 0?new op(a,n,t):new ap(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new lp(a),Lg(e,u)),e=u}}}var Ko=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);nE(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Dg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var iE=37297,sE=0;function rE(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ng=new ge;function oE(n){we._getMatrix(Ng,we.workingColorSpace,n);let t=`mat3( ${Ng.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case Ha:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ug(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+rE(n.getShaderSource(t),a)}else return r}function aE(n,t){let e=oE(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lE={[gl]:"Linear",[xl]:"Reinhard",[_l]:"Cineon",[Wr]:"ACESFilmic",[vl]:"AgX",[Ml]:"Neutral",[yl]:"Custom"};function cE(n,t){let e=lE[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lu=new $;function hE(){we.getLuminanceCoefficients(Lu);let n=Lu.x.toFixed(4),t=Lu.y.toFixed(4),e=Lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ll).join(`
`)}function fE(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dE(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ll(n){return n!==""}function Fg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Og(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pE=/^[ \t]*#include +<([\w\d./]+)>/gm;function cp(n){return n.replace(pE,mE)}function mE(n,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cp(e)}var gE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bg(n){return n.replace(gE,xE)}function xE(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zg(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var _E={[Gr]:"SHADOWMAP_TYPE_PCF",[Yo]:"SHADOWMAP_TYPE_VSM"};function yE(n){return _E[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vE={[_r]:"ENVMAP_MODE_REFRACTION"};function ME(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":vE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var SE={[ml]:"ENVMAP_BLENDING_MULTIPLY",[tg]:"ENVMAP_BLENDING_MIX",[eg]:"ENVMAP_BLENDING_ADD"};function bE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":SE[n.combine]||"ENVMAP_BLENDING_NONE"}function EE(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yE(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ME(e),u=bE(e),d=uE(e),f=fE(r),g=s.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ll).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ll).join(`
`),m.length>0&&(m+=`
`)):(_=[zg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ll).join(`
`),m=[zg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ms?"#define TONE_MAPPING":"",e.toneMapping!==ms?ve.tonemapping_pars_fragment:"",e.toneMapping!==ms?cE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,aE("linearToOutputTexel",e.outputColorSpace),hE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ll).join(`
`)),o=cp(o),o=Fg(o,e),o=Og(o,e),a=cp(a),a=Fg(a,e),a=Og(a,e),o=Bg(o),a=Bg(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+_+o,w=x+m+a,y=Dg(s,s.VERTEX_SHADER,M),T=Dg(s,s.FRAGMENT_SHADER,w);s.attachShader(g,y),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function v(A){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",C=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(T)||"",U=D.trim(),H=C.trim(),J=I.trim(),z=!0,N=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,T);else{let V=Ug(s,y,"vertex"),k=Ug(s,T,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+V+`
`+k)}else U!==""?ae("WebGLProgram: Program Info Log:",U):(H===""||J==="")&&(N=!1);N&&(A.diagnostics={runnable:z,programLog:U,vertexShader:{log:H,prefix:_},fragmentShader:{log:J,prefix:m}})}s.deleteShader(y),s.deleteShader(T),p=new Ko(s,g),S=dE(s,g)}let p;this.getUniforms=function(){return p===void 0&&v(this),p};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,iE)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sE++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}var wE=0,hp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new up(t),e.set(t,i)),i}},up=class{constructor(t){this.id=wE++,this.code=t,this.usedTimes=0}};function TE(n){return n===yr||n===Rl||n===Cl}function AE(n,t,e,i,s,r){let o=new Xa,a=new hp,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,S,L,A,D,C){let I=A.fog,U=D.geometry,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=t.get(p.envMap||H,J),N=d[p.type],V=i.precision;p.precision!==null&&(V=i.getMaxPrecision(p.precision),V!==p.precision&&ae("WebGLProgram.getParameters:",p.precision,"not supported, using",V,"instead."));let k=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,B=k!==void 0?k.length:0,Y=0;U.morphAttributes.position!==void 0&&(Y=1),U.morphAttributes.normal!==void 0&&(Y=2),U.morphAttributes.color!==void 0&&(Y=3);let it,Z,mt,at;if(N){let Nt=_s[N];it=Nt.vertexShader,Z=Nt.fragmentShader}else{it=p.vertexShader,Z=p.fragmentShader;let Nt=a.getVertexShaderStage(p),fe=a.getFragmentShaderStage(p);a.update(p,Nt,fe),mt=Nt.id,at=fe.id}let Ct=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),At=D.isInstancedMesh===!0,te=D.isBatchedMesh===!0,Wt=!!p.map,ie=!!p.matcap,me=!!z,ht=me&&z.isPMREMTexture===!0,wt=!!p.aoMap,It=!!p.lightMap,Ht=!!p.bumpMap&&p.wireframe===!1,K=!!p.normalMap,ct=!!p.displacementMap,nt=!!p.emissiveMap,xt=!!p.metalnessMap,Tt=!!p.roughnessMap,Mt=p.anisotropy>0,G=p.clearcoat>0,Kt=p.diffuseRoughness>0,Ut=p.dispersion>0,Gt=p.retroreflectivity>0,yt=p.iridescence>0,oe=p.sheen>0,qt=p.transmission>0,Jt=Mt&&!!p.anisotropyMap,O=G&&!!p.clearcoatMap,R=G&&!!p.clearcoatNormalMap,et=G&&!!p.clearcoatRoughnessMap,St=Kt&&!!p.diffuseRoughnessMap,_t=yt&&!!p.iridescenceMap,Pt=yt&&!!p.iridescenceThicknessMap,Lt=oe&&!!p.sheenColorMap,dt=oe&&!!p.sheenRoughnessMap,gt=!!p.specularMap,Dt=!!p.specularColorMap,Zt=!!p.specularIntensityMap,b=qt&&!!p.transmissionMap,F=qt&&!!p.thicknessMap,W=!!p.gradientMap,q=!!p.alphaMap,tt=p.alphaTest>0,rt=!!p.alphaHash,bt=!!p.extensions,ft=ms;p.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(ft=n.toneMapping);let zt=ht?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,kt={shaderID:N,shaderType:p.type,shaderName:p.name,vertexShader:it,fragmentShader:Z,defines:p.defines,customVertexShaderID:mt,customFragmentShaderID:at,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:V,batching:te,batchingColor:te&&D._colorsTexture!==null,instancing:At,instancingColor:At&&D.instanceColor!==null,instancingMorph:At&&D.morphTexture!==null,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Wt,matcap:ie,envMap:me,envMapMode:me&&z.mapping,envMapPMREM:ht,envMapMaxLod:ht?zt.length-1:null,envMapSize:ht?zt[0].width:null,aoMap:wt,lightMap:It,bumpMap:Ht,normalMap:K,displacementMap:ct,emissiveMap:nt,normalMapObjectSpace:K&&p.normalMapType===sg,normalMapTangentSpace:K&&p.normalMapType===Jo,packedNormalMap:K&&p.normalMapType===Jo&&TE(p.normalMap.format),metalnessMap:xt,roughnessMap:Tt,anisotropy:Mt,anisotropyMap:Jt,clearcoat:G,clearcoatMap:O,clearcoatNormalMap:R,clearcoatRoughnessMap:et,diffuseRoughness:Kt,diffuseRoughnessMap:St,dispersion:Ut,retroreflection:Gt,iridescence:yt,iridescenceMap:_t,iridescenceThicknessMap:Pt,sheen:oe,sheenColorMap:Lt,sheenRoughnessMap:dt,specularMap:gt,specularColorMap:Dt,specularIntensityMap:Zt,transmission:qt,transmissionMap:b,thicknessMap:F,gradientMap:W,opaque:p.transparent===!1&&p.blending===xr&&p.alphaToCoverage===!1,alphaMap:q,alphaTest:tt,alphaHash:rt,combine:p.combine,mapUv:Wt&&f(p.map.channel),aoMapUv:wt&&f(p.aoMap.channel),lightMapUv:It&&f(p.lightMap.channel),bumpMapUv:Ht&&f(p.bumpMap.channel),normalMapUv:K&&f(p.normalMap.channel),displacementMapUv:ct&&f(p.displacementMap.channel),emissiveMapUv:nt&&f(p.emissiveMap.channel),metalnessMapUv:xt&&f(p.metalnessMap.channel),roughnessMapUv:Tt&&f(p.roughnessMap.channel),anisotropyMapUv:Jt&&f(p.anisotropyMap.channel),clearcoatMapUv:O&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:_t&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:dt&&f(p.sheenRoughnessMap.channel),specularMapUv:gt&&f(p.specularMap.channel),specularColorMapUv:Dt&&f(p.specularColorMap.channel),specularIntensityMapUv:Zt&&f(p.specularIntensityMap.channel),transmissionMapUv:b&&f(p.transmissionMap.channel),thicknessMapUv:F&&f(p.thicknessMap.channel),alphaMapUv:q&&f(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(K||Mt),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Wt||q),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&K===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Y,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:Wt&&p.map.isVideoTexture===!0&&we.getTransfer(p.map.colorSpace)===Oe,decodeVideoTextureEmissive:nt&&p.emissiveMap.isVideoTexture===!0&&we.getTransfer(p.emissiveMap.colorSpace)===Oe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===De,flipSided:p.side===Tn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:bt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&p.extensions.multiDraw===!0||te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function _(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let L in p.defines)S.push(L),S.push(p.defines[L]);return p.isRawShaderMaterial===!1&&(m(S,p),x(S,p)),S.push(p.customProgramCacheKey),S.join()}function m(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function x(p,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function M(p){let S=d[p.type],L;if(S){let A=_s[S];L=zs.clone(A.uniforms)}else L=p.uniforms;return L}function w(p,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new EE(n,S,p,s),c.push(L),h.set(S,L)),L}function y(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function T(p){a.remove(p)}function v(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:w,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:v}}function RE(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function CE(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function kg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,_,m,x){let M=n[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:x},n[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=g,M.materialVariant=o(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=m,M.group=x),t++,M}function l(d,f,g,_,m,x,M){M.reversedDepth===!0&&(m=-m);let w=a(d,f,g,_,m,x);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(d,f,g,_,m,x){let M=a(d,f,g,_,m,x);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,f){e.length>1&&e.sort(d||CE),i.length>1&&i.sort(f||kg),s.length>1&&s.sort(f||kg)}function u(){for(let d=t,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function IE(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Hg,n.set(i,[o])):s>=r.length?(o=new Hg,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function PE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new Et};break;case"SpotLight":e={position:new $,direction:new $,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function LE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var DE=0;function NE(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function UE(n){let t=new PE,e=LE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new Fe,o=new Fe;function a(c){let h=0,u=0,d=0,f=0,g=0,_=0,m=0,x=0,M=0,w=0,y=0,T=0,v=0,p=0,S=0,L=0;c.sort(NE);for(let D=0,C=c.length;D<C;D++){let I=c[D],U=I.color,H=I.intensity,J=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===yr?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*H,u+=U.g*H,d+=U.b*H;else if(I.isSunLight){let N=t.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,k=e.get(I);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=k,i.sunShadowMap[g]=z;let B=V.getViewportCount();for(let Y=0;Y<B;Y++)i.sunShadowMatrix[_+Y]=V.getMatrix(Y),i.sunShadowCascade[_+Y]=V._cascadeData[Y];_+=B,g++}i.sun[f]=N,f++}else if(I.isDirectionalLight){let N=t.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,k=e.get(I);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,i.directionalShadow[m]=k,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=I.shadow.matrix,T++}i.directional[m]=N,m++}else if(I.isSpotLight){let N=t.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(U).multiplyScalar(H),N.distance=J,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,i.spot[M]=N;let V=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,V.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[M]=V.matrix,I.castShadow){let k=e.get(I);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,i.spotShadow[M]=k,i.spotShadowMap[M]=z,p++}M++}else if(I.isRectAreaLight){let N=t.get(I);N.color.copy(U).multiplyScalar(H),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),i.rectArea[w]=N,w++}else if(I.isPointLight){let N=t.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){let V=I.shadow,k=e.get(I);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,k.shadowCameraNear=V.camera.near,k.shadowCameraFar=V.camera.far,i.pointShadow[x]=k,i.pointShadowMap[x]=z,i.pointShadowMatrix[x]=I.shadow.matrix,v++}i.point[x]=N,x++}else if(I.isHemisphereLight){let N=t.get(I);N.skyColor.copy(I.color).multiplyScalar(H),N.groundColor.copy(I.groundColor).multiplyScalar(H),i.hemi[y]=N,y++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==x||A.spotLength!==M||A.rectAreaLength!==w||A.hemiLength!==y||A.numSunShadows!==g||A.numDirectionalShadows!==T||A.numPointShadows!==v||A.numSpotShadows!==p||A.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=w,i.point.length=x,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,A.sunLength=f,A.directionalLength=m,A.pointLength=x,A.spotLength=M,A.rectAreaLength=w,A.hemiLength=y,A.numSunShadows=g,A.numDirectionalShadows=T,A.numPointShadows=v,A.numSpotShadows=p,A.numSpotMaps=S,i.version=DE++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=0,x=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let y=c[M];if(y.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(x),u++}else if(y.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),d++}else if(y.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),g++}else if(y.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:i}}function Gg(n){let t=new UE(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function FE(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gg(n),t.set(s,[a])):r>=o.length?(a=new Gg(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var OE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BE=`uniform sampler2D shadow_pass;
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
}`,zE=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],kE=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Vg=new Fe,Pl=new $,sp=new $;function HE(n,t,e){let i=new lr,s=new pt,r=new pt,o=new qe,a=new Ph,l=new Lh,c={},h=e.maxTextureSize,u={[gr]:Tn,[Tn]:gr,[De]:De},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:OE,fragmentShader:BE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new _e;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ne(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let x=this.type;this.render=function(v,p,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===U0&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);let L=n.getRenderTarget(),A=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Us),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=x!==this.type;I&&p.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(H=>H.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,H=v.length;U<H;U++){let J=v[U],z=J.shadow;if(z===void 0){ae("WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let N=z.getFrameExtents();s.multiply(N),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,z.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=V,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Yo){if(J.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new _n(s.x,s.y,{format:yr,type:An,minFilter:si,magFilter:si,generateMipmaps:!1}),z.map.texture.name=J.name+".shadowMap",z.map.depthTexture=new Ds(s.x,s.y,oi),z.map.depthTexture.name=J.name+".shadowMapDepth",z.map.depthTexture.format=hs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln}else J.isPointLight?(z.map=new Dl(s.x),z.map.depthTexture=new Za(s.x,Ki)):(z.map=new _n(s.x,s.y),z.map.depthTexture=new Ds(s.x,s.y,Ki)),z.map.depthTexture.name=J.name+".shadowMap",z.map.depthTexture.format=hs,this.type===Gr?(z.map.depthTexture.compareFunction=V?Xd:Wd,z.map.depthTexture.minFilter=si,z.map.depthTexture.magFilter=si):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let k=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();J.isPointLight!==!0&&z.updateMatrices(J,S);let B=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let Y=0;Y<k;Y++){let it=z.getCamera(Y);if(J.isPointLight){let Z=z.camera,mt=z.matrix,at=J.distance||Z.far;at!==Z.far&&(Z.far=at,Z.updateProjectionMatrix()),Pl.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Pl),sp.copy(Z.position),sp.add(zE[Y]),Z.up.copy(kE[Y]),Z.lookAt(sp),Z.updateMatrixWorld(),mt.makeTranslation(-Pl.x,-Pl.y,-Pl.z),Vg.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Vg,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(z.map),n.clear());let Z=z.getViewport(Y);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),C.viewport(o)}i=z.getFrustum(Y),y(p,S,it,J,B,this.type)}z.isPointLightShadow!==!0&&this.type===Yo&&M(z,S),z.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(L,A,D)};function M(v,p){let S=t.update(_);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new _n(s.x,s.y,{format:yr,type:An}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(p,null,S,d,_,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(p,null,S,f,_,null)}function w(v,p,S,L){let A=null,D=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)A=D;else if(A=S.isPointLight===!0?l:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let C=A.uuid,I=p.uuid,U=c[C];U===void 0&&(U={},c[C]=U);let H=U[I];H===void 0&&(H=A.clone(),U[I]=H,p.addEventListener("dispose",T)),A=H}if(A.visible=p.visible,A.wireframe=p.wireframe,L===Yo?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:u[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=n.properties.get(A);C.light=S}return A}function y(v,p,S,L,A,D){if(v.visible===!1)return;if(v.layers.test(A)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&D===Yo)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let U=t.update(v),H=v.material;if(Array.isArray(H)){let J=U.groups;for(let z=0,N=J.length;z<N;z++){let V=J[z],k=H[V.materialIndex];if(k&&k.visible){let B=w(v,k,L,D);v.onBeforeShadow(n,v,p,S,U,B,V),n.renderBufferDirect(S,null,U,B,v,V),v.onAfterShadow(n,v,p,S,U,B,V)}}}else if(H.visible){let J=w(v,H,L,D);v.onBeforeShadow(n,v,p,S,U,J,null),n.renderBufferDirect(S,null,U,J,v,null),v.onAfterShadow(n,v,p,S,U,J,null)}}let I=v.children;for(let U=0,H=I.length;U<H;U++)y(I[U],p,S,L,A,D)}function T(v){v.target.removeEventListener("dispose",T);for(let S in c){let L=c[S],A=v.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function GE(n,t){function e(){let b=!1,F=new qe,W=null,q=new qe(0,0,0,0);return{setMask:function(tt){W!==tt&&!b&&(n.colorMask(tt,tt,tt,tt),W=tt)},setLocked:function(tt){b=tt},setClear:function(tt,rt,bt,ft,zt){zt===!0&&(tt*=ft,rt*=ft,bt*=ft),F.set(tt,rt,bt,ft),q.equals(F)===!1&&(n.clearColor(tt,rt,bt,ft),q.copy(F))},reset:function(){b=!1,W=null,q.set(-1,0,0,0)}}}function i(){let b=!1,F=!1,W=null,q=null,tt=null;return{setReversed:function(rt){if(F!==rt){let bt=t.get("EXT_clip_control");rt?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),F=rt;let ft=tt;tt=null,this.setClear(ft)}},getReversed:function(){return F},setTest:function(rt){rt?ut(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(rt){W!==rt&&!b&&(n.depthMask(rt),W=rt)},setFunc:function(rt){if(F&&(rt=pg[rt]),q!==rt){switch(rt){case hh:n.depthFunc(n.NEVER);break;case uh:n.depthFunc(n.ALWAYS);break;case fh:n.depthFunc(n.LESS);break;case Io:n.depthFunc(n.LEQUAL);break;case dh:n.depthFunc(n.EQUAL);break;case ph:n.depthFunc(n.GEQUAL);break;case mh:n.depthFunc(n.GREATER);break;case gh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}q=rt}},setLocked:function(rt){b=rt},setClear:function(rt){tt!==rt&&(tt=rt,F&&(rt=1-rt),n.clearDepth(rt))},reset:function(){b=!1,W=null,q=null,tt=null,F=!1}}}function s(){let b=!1,F=null,W=null,q=null,tt=null,rt=null,bt=null,ft=null,zt=null;return{setTest:function(kt){b||(kt?ut(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(kt){F!==kt&&!b&&(n.stencilMask(kt),F=kt)},setFunc:function(kt,Nt,fe){(W!==kt||q!==Nt||tt!==fe)&&(n.stencilFunc(kt,Nt,fe),W=kt,q=Nt,tt=fe)},setOp:function(kt,Nt,fe){(rt!==kt||bt!==Nt||ft!==fe)&&(n.stencilOp(kt,Nt,fe),rt=kt,bt=Nt,ft=fe)},setLocked:function(kt){b=kt},setClear:function(kt){zt!==kt&&(n.clearStencil(kt),zt=kt)},reset:function(){b=!1,F=null,W=null,q=null,tt=null,rt=null,bt=null,ft=null,zt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,m=!1,x=null,M=null,w=null,y=null,T=null,v=null,p=null,S=new Et(0,0,0),L=0,A=!1,D=null,C=null,I=null,U=null,H=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,N=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=N>=1):V.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=N>=2);let k=null,B={},Y=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),Z=new qe().fromArray(Y),mt=new qe().fromArray(it);function at(b,F,W,q){let tt=new Uint8Array(4),rt=n.createTexture();n.bindTexture(b,rt),n.texParameteri(b,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(b,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let bt=0;bt<W;bt++)b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?n.texImage3D(F,0,n.RGBA,1,1,q,0,n.RGBA,n.UNSIGNED_BYTE,tt):n.texImage2D(F+bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,tt);return rt}let Ct={};Ct[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),o.setFunc(Io),K(!1),ct(Pd),ut(n.CULL_FACE),It(Us);function ut(b){h[b]!==!0&&(n.enable(b),h[b]=!0)}function At(b){h[b]!==!1&&(n.disable(b),h[b]=!1)}function te(b,F){return b===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===F&&d[n.READ_FRAMEBUFFER]===F?!1:(n.bindFramebuffer(n.FRAMEBUFFER,F),d[n.DRAW_FRAMEBUFFER]=F,d[n.READ_FRAMEBUFFER]=F,!0):d[b]===F?!1:(n.bindFramebuffer(b,F),d[b]=F,!0)}function Wt(b){return b===n.FRAMEBUFFER&&(b=n.DRAW_FRAMEBUFFER),d[b]||null}function ie(b,F){let W=g,q=!1;if(b){W=f.get(F),W===void 0&&(W=[],f.set(F,W));let tt=b.textures;if(W.length!==tt.length||W[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,bt=tt.length;rt<bt;rt++)W[rt]=n.COLOR_ATTACHMENT0+rt;W.length=tt.length,q=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,q=!0);q&&n.drawBuffers(W)}function me(b){return _!==b?(n.useProgram(b),_=b,!0):!1}let ht={[Vr]:n.FUNC_ADD,[O0]:n.FUNC_SUBTRACT,[B0]:n.FUNC_REVERSE_SUBTRACT};ht[z0]=n.MIN,ht[k0]=n.MAX;let wt={[H0]:n.ZERO,[G0]:n.ONE,[V0]:n.SRC_COLOR,[Nd]:n.SRC_ALPHA,[Z0]:n.SRC_ALPHA_SATURATE,[q0]:n.DST_COLOR,[X0]:n.DST_ALPHA,[W0]:n.ONE_MINUS_SRC_COLOR,[Ud]:n.ONE_MINUS_SRC_ALPHA,[Y0]:n.ONE_MINUS_DST_COLOR,[$0]:n.ONE_MINUS_DST_ALPHA,[J0]:n.CONSTANT_COLOR,[K0]:n.ONE_MINUS_CONSTANT_COLOR,[j0]:n.CONSTANT_ALPHA,[Q0]:n.ONE_MINUS_CONSTANT_ALPHA};function It(b,F,W,q,tt,rt,bt,ft,zt,kt){if(b===Us){m===!0&&(At(n.BLEND),m=!1);return}if(m===!1&&(ut(n.BLEND),m=!0),b!==F0){if(b!==x||kt!==A){if((M!==Vr||T!==Vr)&&(n.blendEquation(n.FUNC_ADD),M=Vr,T=Vr),kt)switch(b){case xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kn:n.blendFunc(n.ONE,n.ONE);break;case Ld:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ce("WebGLState: Invalid blending: ",b);break}else switch(b){case xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ld:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dd:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",b);break}w=null,y=null,v=null,p=null,S.set(0,0,0),L=0,x=b,A=kt}return}tt=tt||F,rt=rt||W,bt=bt||q,(F!==M||tt!==T)&&(n.blendEquationSeparate(ht[F],ht[tt]),M=F,T=tt),(W!==w||q!==y||rt!==v||bt!==p)&&(n.blendFuncSeparate(wt[W],wt[q],wt[rt],wt[bt]),w=W,y=q,v=rt,p=bt),(ft.equals(S)===!1||zt!==L)&&(n.blendColor(ft.r,ft.g,ft.b,zt),S.copy(ft),L=zt),x=b,A=!1}function Ht(b,F){b.side===De?At(n.CULL_FACE):ut(n.CULL_FACE);let W=b.side===Tn;F&&(W=!W),K(W),b.blending===xr&&b.transparent===!1?It(Us):It(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),o.setFunc(b.depthFunc),o.setTest(b.depthTest),o.setMask(b.depthWrite),r.setMask(b.colorWrite);let q=b.stencilWrite;a.setTest(q),q&&(a.setMask(b.stencilWriteMask),a.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),a.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),xt(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(b){D!==b&&(b?n.frontFace(n.CW):n.frontFace(n.CCW),D=b)}function ct(b){b!==D0?(ut(n.CULL_FACE),b!==C&&(b===Pd?n.cullFace(n.BACK):b===N0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),C=b}function nt(b){b!==I&&(z&&n.lineWidth(b),I=b)}function xt(b,F,W){b?(ut(n.POLYGON_OFFSET_FILL),(U!==F||H!==W)&&(U=F,H=W,o.getReversed()&&(F=-F,W=-W),n.polygonOffset(F,W))):At(n.POLYGON_OFFSET_FILL)}function Tt(b){b?ut(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function Mt(b){b===void 0&&(b=n.TEXTURE0+J-1),k!==b&&(n.activeTexture(b),k=b)}function G(b,F,W){W===void 0&&(k===null?W=n.TEXTURE0+J-1:W=k);let q=B[W];q===void 0&&(q={type:void 0,texture:void 0},B[W]=q),(q.type!==b||q.texture!==F)&&(k!==W&&(n.activeTexture(W),k=W),n.bindTexture(b,F||Ct[b]),q.type=b,q.texture=F)}function Kt(){let b=B[k];b!==void 0&&b.type!==void 0&&(n.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function Ut(){try{n.compressedTexImage2D(...arguments)}catch(b){ce("WebGLState:",b)}}function Gt(){try{n.compressedTexImage3D(...arguments)}catch(b){ce("WebGLState:",b)}}function yt(){try{n.texSubImage2D(...arguments)}catch(b){ce("WebGLState:",b)}}function oe(){try{n.texSubImage3D(...arguments)}catch(b){ce("WebGLState:",b)}}function qt(){try{n.compressedTexSubImage2D(...arguments)}catch(b){ce("WebGLState:",b)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(b){ce("WebGLState:",b)}}function O(){try{n.texStorage2D(...arguments)}catch(b){ce("WebGLState:",b)}}function R(){try{n.texStorage3D(...arguments)}catch(b){ce("WebGLState:",b)}}function et(){try{n.texImage2D(...arguments)}catch(b){ce("WebGLState:",b)}}function St(){try{n.texImage3D(...arguments)}catch(b){ce("WebGLState:",b)}}function _t(b){return u[b]!==void 0?u[b]:n.getParameter(b)}function Pt(b,F){u[b]!==F&&(n.pixelStorei(b,F),u[b]=F)}function Lt(b){Z.equals(b)===!1&&(n.scissor(b.x,b.y,b.z,b.w),Z.copy(b))}function dt(b){mt.equals(b)===!1&&(n.viewport(b.x,b.y,b.z,b.w),mt.copy(b))}function gt(b,F){let W=c.get(F);W===void 0&&(W=new WeakMap,c.set(F,W));let q=W.get(b);q===void 0&&(q=n.getUniformBlockIndex(F,b.name),n.uniformBlockBinding(F,q,q),W.set(b,q))}function Dt(b,F,W){let tt=c.get(F).get(b);l[tt]!==W&&(n.bindBufferBase(n.UNIFORM_BUFFER,tt,W),l[tt]=W)}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},k=null,B={},d={},l={},f=new WeakMap,g=[],_=null,m=!1,x=null,M=null,w=null,y=null,T=null,v=null,p=null,S=new Et(0,0,0),L=0,A=!1,D=null,C=null,I=null,U=null,H=null,Z.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:At,bindFramebuffer:te,getBoundFramebuffer:Wt,drawBuffers:ie,useProgram:me,setBlending:It,setMaterial:Ht,setFlipSided:K,setCullFace:ct,setLineWidth:nt,setPolygonOffset:xt,setScissorTest:Tt,activeTexture:Mt,bindTexture:G,unbindTexture:Kt,compressedTexImage2D:Ut,compressedTexImage3D:Gt,texImage2D:et,texImage3D:St,pixelStorei:Pt,getParameter:_t,updateUBOMapping:gt,uniformBlockBinding:Dt,texStorage2D:O,texStorage3D:R,texSubImage2D:yt,texSubImage3D:oe,compressedTexSubImage2D:qt,compressedTexSubImage3D:Jt,scissor:Lt,viewport:dt,reset:Zt}}function VE(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(O=>g.delete(O)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,R){return m?new OffscreenCanvas(O,R):Ga("canvas")}function M(O,R,et){let St=1,_t=Jt(O);if((_t.width>et||_t.height>et)&&(St=et/Math.max(_t.width,_t.height)),St<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Pt=Math.floor(St*_t.width),Lt=Math.floor(St*_t.height);d===void 0&&(d=x(Pt,Lt));let dt=R?x(Pt,Lt):d;return dt.width=Pt,dt.height=Lt,dt.getContext("2d").drawImage(O,0,0,Pt,Lt),ae("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+Pt+"x"+Lt+")."),dt}else return"data"in O&&ae("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),O;return O}function w(O){return O.type===oi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function y(O){n.generateMipmap(O)}function T(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(O,R,et,St,_t,Pt=!1){if(O!==null){if(n[O]!==void 0)return n[O];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Lt;St&&(Lt=t.get("EXT_texture_norm16"),Lt||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=R;if(R===n.RED&&(et===n.FLOAT&&(dt=n.R32F),et===n.HALF_FLOAT&&(dt=n.R16F),et===n.UNSIGNED_BYTE&&(dt=n.R8),et===n.UNSIGNED_SHORT&&Lt&&(dt=Lt.R16_EXT),et===n.SHORT&&Lt&&(dt=Lt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.R8UI),et===n.UNSIGNED_SHORT&&(dt=n.R16UI),et===n.UNSIGNED_INT&&(dt=n.R32UI),et===n.BYTE&&(dt=n.R8I),et===n.SHORT&&(dt=n.R16I),et===n.INT&&(dt=n.R32I)),R===n.RG&&(et===n.FLOAT&&(dt=n.RG32F),et===n.HALF_FLOAT&&(dt=n.RG16F),et===n.UNSIGNED_BYTE&&(dt=n.RG8),et===n.UNSIGNED_SHORT&&Lt&&(dt=Lt.RG16_EXT),et===n.SHORT&&Lt&&(dt=Lt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.RG8UI),et===n.UNSIGNED_SHORT&&(dt=n.RG16UI),et===n.UNSIGNED_INT&&(dt=n.RG32UI),et===n.BYTE&&(dt=n.RG8I),et===n.SHORT&&(dt=n.RG16I),et===n.INT&&(dt=n.RG32I)),R===n.RGB_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),et===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),et===n.UNSIGNED_INT&&(dt=n.RGB32UI),et===n.BYTE&&(dt=n.RGB8I),et===n.SHORT&&(dt=n.RGB16I),et===n.INT&&(dt=n.RGB32I)),R===n.RGBA_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),et===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),et===n.UNSIGNED_INT&&(dt=n.RGBA32UI),et===n.BYTE&&(dt=n.RGBA8I),et===n.SHORT&&(dt=n.RGBA16I),et===n.INT&&(dt=n.RGBA32I)),R===n.RGB&&(et===n.UNSIGNED_SHORT&&Lt&&(dt=Lt.RGB16_EXT),et===n.SHORT&&Lt&&(dt=Lt.RGB16_SNORM_EXT),et===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),et===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),R===n.RGBA){let gt=Pt?Ha:we.getTransfer(_t);et===n.FLOAT&&(dt=n.RGBA32F),et===n.HALF_FLOAT&&(dt=n.RGBA16F),et===n.UNSIGNED_BYTE&&(dt=gt===Oe?n.SRGB8_ALPHA8:n.RGBA8),et===n.UNSIGNED_SHORT&&Lt&&(dt=Lt.RGBA16_EXT),et===n.SHORT&&Lt&&(dt=Lt.RGBA16_SNORM_EXT),et===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),et===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function p(O,R){let et;return O?R===null||R===Ki||R===$r?et=n.DEPTH24_STENCIL8:R===oi?et=n.DEPTH32F_STENCIL8:R===Zo&&(et=n.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ki||R===$r?et=n.DEPTH_COMPONENT24:R===oi?et=n.DEPTH_COMPONENT32F:R===Zo&&(et=n.DEPTH_COMPONENT16),et}function S(O,R){return w(O)===!0||O.isFramebufferTexture&&O.minFilter!==ln&&O.minFilter!==si?Math.log2(Math.max(R.width,R.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?R.mipmaps.length:1}function L(O){let R=new WeakRef(O);i.get(O).__ref=R,g.add(R),_.register(O,R,R)}function A(O){let R=i.get(O).__ref;R!==void 0&&(g.delete(R),_.unregister(R))}function D(O){I(O.target)}function C(O){U(O.target)}function I(O){O.removeEventListener("dispose",D),A(O),J(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&u.delete(O)}function U(O){O.removeEventListener("dispose",C),A(O),N(O)}function H(){for(let O of g){let R=O.deref();R!==void 0&&(R.isRenderTarget===!0?U(R):I(R))}g.clear(),u.clear()}function J(O){let R=i.get(O);if(R.__webglInit===void 0)return;let et=O.source,St=f.get(et);if(St){let _t=St[R.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&z(O),Object.keys(St).length===0&&f.delete(et)}i.remove(O)}function z(O){let R=i.get(O);n.deleteTexture(R.__webglTexture);let et=O.source,St=f.get(et);delete St[R.__cacheKey],o.memory.textures--}function N(O){let R=i.get(O);R.__depthDisposeCallback&&R.__depthDisposeCallback();let et=O.depthTexture;if(et&&et.renderTarget===O&&I(et),O.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(R.__webglFramebuffer[_t]))for(let Pt=0;Pt<R.__webglFramebuffer[_t].length;Pt++)n.deleteFramebuffer(R.__webglFramebuffer[_t][Pt]);else n.deleteFramebuffer(R.__webglFramebuffer[_t]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[_t])}else{if(Array.isArray(R.__webglFramebuffer))for(let _t=0;_t<R.__webglFramebuffer.length;_t++)n.deleteFramebuffer(R.__webglFramebuffer[_t]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let _t=0;_t<R.__webglColorRenderbuffer.length;_t++)R.__webglColorRenderbuffer[_t]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[_t]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let St=O.textures;for(let _t=0,Pt=St.length;_t<Pt;_t++){let Lt=i.get(St[_t]);Lt.__webglTexture&&(n.deleteTexture(Lt.__webglTexture),o.memory.textures--),i.remove(St[_t])}i.remove(O)}let V=0;function k(){V=0}function B(){return V}function Y(O){V=O}function it(){let O=V;return O>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,O}function Z(O){let R=[];return R.push(O.wrapS),R.push(O.wrapT),R.push(O.wrapR||0),R.push(O.magFilter),R.push(O.minFilter),R.push(O.anisotropy),R.push(O.internalFormat),R.push(O.format),R.push(O.type),R.push(O.generateMipmaps),R.push(O.mipmapsAutoUpdate),R.push(O.premultiplyAlpha),R.push(O.flipY),R.push(O.unpackAlignment),R.push(O.colorSpace),R.join()}function mt(O,R){let et=i.get(O);if(O.isVideoTexture&&oe(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&et.__version!==O.version){let St=O.image;if(St===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{It(et,O,R);return}}else O.isExternalTexture&&(et.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,et.__webglTexture,n.TEXTURE0+R)}function at(O,R){let et=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){It(et,O,R);return}else O.isExternalTexture&&(et.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,et.__webglTexture,n.TEXTURE0+R)}function Ct(O,R){let et=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){It(et,O,R);return}e.bindTexture(n.TEXTURE_3D,et.__webglTexture,n.TEXTURE0+R)}function ut(O,R){let et=i.get(O);if(O.version>0&&et.__version!==O.version){Ht(et,O,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture,n.TEXTURE0+R)}let At={[ar]:n.REPEAT,[ls]:n.CLAMP_TO_EDGE,[xh]:n.MIRRORED_REPEAT},te={[ln]:n.NEAREST,[Xh]:n.NEAREST_MIPMAP_NEAREST,[Od]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[ng]:n.LINEAR_MIPMAP_NEAREST,[Xr]:n.LINEAR_MIPMAP_LINEAR},Wt={[og]:n.NEVER,[$d]:n.ALWAYS,[ag]:n.LESS,[Wd]:n.LEQUAL,[lg]:n.EQUAL,[Xd]:n.GEQUAL,[cg]:n.GREATER,[hg]:n.NOTEQUAL};function ie(O,R){let et=R.magFilter,St=R.minFilter;if(R.type===oi&&R.format!==hs&&R.format!==gs&&t.has("OES_texture_float_linear")===!1&&((et!==ln||St!==ln&&St!==Xh)&&Oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=ln,St=St!==ln&&St!==si&&R.mipmaps.length>0?Xh:ln),n.texParameteri(O,n.TEXTURE_WRAP_S,At[R.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,At[R.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,At[R.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,te[et]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,te[St]),R.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,Wt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ln||R.minFilter!==Od&&R.minFilter!==Xr||R.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let _t=t.get("EXT_texture_filter_anisotropic");n.texParameterf(O,_t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function me(O,R){let et=!1;O.__webglInit===void 0&&(O.__webglInit=!0,R.addEventListener("dispose",D),L(R));let St=R.source,_t=f.get(St);_t===void 0&&(_t={},f.set(St,_t));let Pt=Z(R);if(Pt!==O.__cacheKey){_t[Pt]===void 0&&(_t[Pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,et=!0),_t[Pt].usedTimes++;let Lt=_t[O.__cacheKey];Lt!==void 0&&(_t[O.__cacheKey].usedTimes--,Lt.usedTimes===0&&z(R)),O.__cacheKey=Pt,O.__webglTexture=_t[Pt].texture}return et}function ht(O,R,et){return Math.floor(Math.floor(O/et)/R)}function wt(O,R,et,St){let Pt=O.updateRanges;if(Pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,et,St,R.data);else{Pt.sort((Zt,b)=>Zt.start-b.start);let Lt=0;for(let Zt=1;Zt<Pt.length;Zt++){let b=Pt[Lt],F=Pt[Zt],W=b.start+b.count,q=ht(F.start,R.width,4),tt=ht(b.start,R.width,4);F.start<=W+1&&q===tt&&ht(F.start+F.count-1,R.width,4)===q?b.count=Math.max(b.count,F.start+F.count-b.start):(++Lt,Pt[Lt]=F)}Pt.length=Lt+1;let dt=e.getParameter(n.UNPACK_ROW_LENGTH),gt=e.getParameter(n.UNPACK_SKIP_PIXELS),Dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Zt=0,b=Pt.length;Zt<b;Zt++){let F=Pt[Zt],W=Math.floor(F.start/4),q=Math.ceil(F.count/4),tt=W%R.width,rt=Math.floor(W/R.width),bt=q,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,rt),e.texSubImage2D(n.TEXTURE_2D,0,tt,rt,bt,ft,et,St,R.data)}O.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function It(O,R,et){let St=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(St=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(St=n.TEXTURE_3D);let _t=me(O,R),Pt=R.source;e.bindTexture(St,O.__webglTexture,n.TEXTURE0+et);let Lt=i.get(Pt);if(Pt.version!==Lt.__version||_t===!0){if(e.activeTexture(n.TEXTURE0+et),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ft=we.getPrimaries(we.workingColorSpace),zt=R.colorSpace===Os?null:we.getPrimaries(R.colorSpace),kt=R.colorSpace===Os||ft===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let gt=M(R.image,!1,s.maxTextureSize);gt=qt(R,gt);let Dt=r.convert(R.format,R.colorSpace),Zt=r.convert(R.type),b=v(R.internalFormat,Dt,Zt,R.normalized,R.colorSpace,R.isVideoTexture);ie(St,R);let F,W=R.mipmaps,q=R.isVideoTexture!==!0,tt=Lt.__version===void 0||_t===!0,rt=Pt.dataReady,bt=S(R,gt);if(R.isDepthTexture)b=p(R.format===gs,R.type),tt&&(q?e.texStorage2D(n.TEXTURE_2D,1,b,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,b,gt.width,gt.height,0,Dt,Zt,null));else if(R.isDataTexture)if(W.length>0){q&&tt&&e.texStorage2D(n.TEXTURE_2D,bt,b,W[0].width,W[0].height);for(let ft=0,zt=W.length;ft<zt;ft++)F=W[ft],q?rt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,F.width,F.height,Dt,Zt,F.data):e.texImage2D(n.TEXTURE_2D,ft,b,F.width,F.height,0,Dt,Zt,F.data);R.generateMipmaps=!1}else q?(tt&&e.texStorage2D(n.TEXTURE_2D,bt,b,gt.width,gt.height),rt&&wt(R,gt,Dt,Zt)):e.texImage2D(n.TEXTURE_2D,0,b,gt.width,gt.height,0,Dt,Zt,gt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){q&&tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,b,W[0].width,W[0].height,gt.depth);for(let ft=0,zt=W.length;ft<zt;ft++)if(F=W[ft],R.format!==ji)if(Dt!==null)if(q){if(rt)if(R.layerUpdates.size>0){let kt=np(F.width,F.height,R.format,R.type);for(let Nt of R.layerUpdates){let fe=F.data.subarray(Nt*kt/F.data.BYTES_PER_ELEMENT,(Nt+1)*kt/F.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Nt,F.width,F.height,1,Dt,fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,F.width,F.height,gt.depth,Dt,F.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,b,F.width,F.height,gt.depth,0,F.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,F.width,F.height,gt.depth,Dt,Zt,F.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,b,F.width,F.height,gt.depth,0,Dt,Zt,F.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{q&&tt&&e.texStorage2D(n.TEXTURE_2D,bt,b,W[0].width,W[0].height);for(let ft=0,zt=W.length;ft<zt;ft++)F=W[ft],R.format!==ji?Dt!==null?q?rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,F.width,F.height,Dt,F.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,b,F.width,F.height,0,F.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?rt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,F.width,F.height,Dt,Zt,F.data):e.texImage2D(n.TEXTURE_2D,ft,b,F.width,F.height,0,Dt,Zt,F.data)}else if(R.isDataArrayTexture)if(q){if(tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,b,gt.width,gt.height,gt.depth),rt)if(R.layerUpdates.size>0){let ft=np(gt.width,gt.height,R.format,R.type);for(let zt of R.layerUpdates){let kt=gt.data.subarray(zt*ft/gt.data.BYTES_PER_ELEMENT,(zt+1)*ft/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,zt,gt.width,gt.height,1,Dt,Zt,kt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Dt,Zt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,b,gt.width,gt.height,gt.depth,0,Dt,Zt,gt.data);else if(R.isData3DTexture)q?(tt&&e.texStorage3D(n.TEXTURE_3D,bt,b,gt.width,gt.height,gt.depth),rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Dt,Zt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,b,gt.width,gt.height,gt.depth,0,Dt,Zt,gt.data);else if(R.isFramebufferTexture){if(tt)if(q)e.texStorage2D(n.TEXTURE_2D,bt,b,gt.width,gt.height);else{let ft=gt.width,zt=gt.height;for(let kt=0;kt<bt;kt++)e.texImage2D(n.TEXTURE_2D,kt,b,ft,zt,0,Dt,Zt,null),ft>>=1,zt>>=1}}else if(R.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ft=n.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==ft){ft.appendChild(gt),u.add(R),ft.onpaint=fe=>{let je=fe.changedElements;for(let vn of u)je.includes(vn.image)&&(vn.needsUpdate=!0)},ft.requestPaint();return}let zt;try{zt=ft.getElementImageDefaultSize(gt)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;ft.requestPaint();return}let kt=Math.ceil(zt.width),Nt=Math.ceil(zt.height);if(kt===0||Nt===0)return;(tt||O.__width!==kt||O.__height!==Nt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,kt,Nt,0,n.RGBA,n.UNSIGNED_BYTE,null),O.__width=kt,O.__height=Nt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,gt,{width:kt,height:Nt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(W.length>0){if(q&&tt){let ft=Jt(W[0]);e.texStorage2D(n.TEXTURE_2D,bt,b,ft.width,ft.height)}for(let ft=0,zt=W.length;ft<zt;ft++)F=W[ft],q?rt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Dt,Zt,F):e.texImage2D(n.TEXTURE_2D,ft,b,Dt,Zt,F);R.generateMipmaps=!1}else if(q){if(tt){let ft=Jt(gt);e.texStorage2D(n.TEXTURE_2D,bt,b,ft.width,ft.height)}rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,Zt,gt)}else e.texImage2D(n.TEXTURE_2D,0,b,Dt,Zt,gt);w(R)&&R.mipmapsAutoUpdate===!0&&y(St),Lt.__version=Pt.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function Ht(O,R,et){if(R.image.length!==6)return;let St=me(O,R),_t=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+et);let Pt=i.get(_t);if(_t.version!==Pt.__version||St===!0){e.activeTexture(n.TEXTURE0+et);let Lt=we.getPrimaries(we.workingColorSpace),dt=R.colorSpace===Os?null:we.getPrimaries(R.colorSpace),gt=R.colorSpace===Os||Lt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Dt=R.isCompressedTexture||R.image[0].isCompressedTexture,Zt=R.image[0]&&R.image[0].isDataTexture,b=[];for(let Nt=0;Nt<6;Nt++)!Dt&&!Zt?b[Nt]=M(R.image[Nt],!0,s.maxCubemapSize):b[Nt]=Zt?R.image[Nt].image:R.image[Nt],b[Nt]=qt(R,b[Nt]);let F=b[0],W=r.convert(R.format,R.colorSpace),q=r.convert(R.type),tt=v(R.internalFormat,W,q,R.normalized,R.colorSpace),rt=R.isVideoTexture!==!0,bt=Pt.__version===void 0||St===!0,ft=_t.dataReady,zt=S(R,F);ie(n.TEXTURE_CUBE_MAP,R);let kt;if(R.isDepthTexture){if(tt=p(R.format===gs,R.type),bt)if(rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,tt,F.width,F.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,tt,F.width,F.height,0,W,q,null)}else if(Dt){rt&&bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,tt,F.width,F.height);for(let Nt=0;Nt<6;Nt++){kt=b[Nt].mipmaps;for(let fe=0;fe<kt.length;fe++){let je=kt[fe];R.format!==ji?W!==null?rt?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,fe,0,0,je.width,je.height,W,je.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,fe,tt,je.width,je.height,0,je.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,fe,0,0,je.width,je.height,W,q,je.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,fe,tt,je.width,je.height,0,W,q,je.data)}}}else{if(kt=R.mipmaps,rt&&bt){kt.length>0&&zt++;let Nt=Jt(b[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,tt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Zt){rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,b[Nt].width,b[Nt].height,W,q,b[Nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,tt,b[Nt].width,b[Nt].height,0,W,q,b[Nt].data);for(let fe=0;fe<kt.length;fe++){let vn=kt[fe].image[Nt].image;rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,fe+1,0,0,vn.width,vn.height,W,q,vn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,fe+1,tt,vn.width,vn.height,0,W,q,vn.data)}}else{rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,W,q,b[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,tt,W,q,b[Nt]);for(let fe=0;fe<kt.length;fe++){let je=kt[fe];rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,fe+1,0,0,W,q,je.image[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,fe+1,tt,W,q,je.image[Nt])}}}w(R)&&R.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Pt.__version=_t.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function K(O,R,et,St,_t,Pt){let Lt=r.convert(et.format,et.colorSpace),dt=r.convert(et.type),gt=v(et.internalFormat,Lt,dt,et.normalized,et.colorSpace),Dt=i.get(R),Zt=i.get(et);if(Zt.__renderTarget=R,!Dt.__hasExternalTextures){let b=Math.max(1,R.width>>Pt),F=Math.max(1,R.height>>Pt);_t===n.TEXTURE_3D||_t===n.TEXTURE_2D_ARRAY?e.texImage3D(_t,Pt,gt,b,F,R.depth,0,Lt,dt,null):e.texImage2D(_t,Pt,gt,b,F,0,Lt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,O),yt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,_t,Zt.__webglTexture,0,Gt(R)):(_t===n.TEXTURE_2D||_t>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,St,_t,Zt.__webglTexture,Pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(O,R,et){if(n.bindRenderbuffer(n.RENDERBUFFER,O),R.depthBuffer){let St=R.depthTexture,_t=St&&St.isDepthTexture?St.type:null,Pt=p(R.stencilBuffer,_t),Lt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt(R),Pt,R.width,R.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt(R),Pt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,O)}else{let St=R.textures;for(let _t=0;_t<St.length;_t++){let Pt=St[_t],Lt=r.convert(Pt.format,Pt.colorSpace),dt=r.convert(Pt.type),gt=v(Pt.internalFormat,Lt,dt,Pt.normalized,Pt.colorSpace);yt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt(R),gt,R.width,R.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt(R),gt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,gt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nt(O,R,et){let St=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,O),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _t=i.get(R.depthTexture);_t.__renderTarget=R;let Pt=St?R.depthTexture.image[0]:R.depthTexture.image;(!_t.__webglTexture||Pt.width!==R.width||Pt.height!==R.height)&&(Pt.width=R.width,Pt.height=R.height,R.depthTexture.needsUpdate=!0),St?ut(R.depthTexture,0):mt(R.depthTexture,0);let Lt=_t.__webglTexture,dt=Gt(R),gt=St?n.TEXTURE_CUBE_MAP_POSITIVE_X+et:n.TEXTURE_2D,Dt=R.depthTexture.format===gs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===hs)yt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,gt,Lt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,gt,Lt,0);else if(R.depthTexture.format===gs)yt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,gt,Lt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,gt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(O){let R=i.get(O),et=O.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==O.depthTexture){let St=O.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),St){let _t=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,St.removeEventListener("dispose",_t)};St.addEventListener("dispose",_t),R.__depthDisposeCallback=_t}R.__boundDepthTexture=St}if(O.depthTexture&&!R.__autoAllocateDepthBuffer)if(et)for(let St=0;St<6;St++)nt(R.__webglFramebuffer[St],O,St);else O.texture.mipmaps.length>0?nt(R.__webglFramebuffer[0],O,0):nt(R.__webglFramebuffer,O,0);else if(et){R.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[St]),R.__webglDepthbuffer[St]===void 0)R.__webglDepthbuffer[St]=n.createRenderbuffer(),ct(R.__webglDepthbuffer[St],O,!1);else{let _t=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=R.__webglDepthbuffer[St];n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,Pt)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ct(R.__webglDepthbuffer,O,!1);else{let _t=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,Pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(O,R,et){let St=i.get(O);R!==void 0&&K(St.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),et!==void 0&&xt(O)}function Mt(O){let R=O.texture,et=i.get(O),St=i.get(R);O.addEventListener("dispose",C),L(O);let _t=O.textures,Pt=O.isWebGLCubeRenderTarget===!0,Lt=_t.length>1;if(Lt||(St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture()),St.__version=R.version,o.memory.textures++),Pt){et.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(R.mipmaps.length>0){et.__webglFramebuffer[dt]=[];for(let gt=0;gt<R.mipmaps.length;gt++)et.__webglFramebuffer[dt][gt]=n.createFramebuffer()}else et.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(R.mipmaps.length>0){et.__webglFramebuffer=[];for(let dt=0;dt<R.mipmaps.length;dt++)et.__webglFramebuffer[dt]=n.createFramebuffer()}else et.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let dt=0,gt=_t.length;dt<gt;dt++){let Dt=i.get(_t[dt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&yt(O)===!1){et.__webglMultisampledFramebuffer=n.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let dt=0;dt<_t.length;dt++){let gt=_t[dt];et.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,et.__webglColorRenderbuffer[dt]);let Dt=r.convert(gt.format,gt.colorSpace),Zt=r.convert(gt.type),b=v(gt.internalFormat,Dt,Zt,gt.normalized,gt.colorSpace,O.isXRRenderTarget===!0),F=Gt(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,F,b,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,et.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(et.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(et.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(n.TEXTURE_CUBE_MAP,St.__webglTexture),ie(n.TEXTURE_CUBE_MAP,R);for(let dt=0;dt<6;dt++)if(R.mipmaps.length>0)for(let gt=0;gt<R.mipmaps.length;gt++)K(et.__webglFramebuffer[dt][gt],O,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,gt);else K(et.__webglFramebuffer[dt],O,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);w(R)?y(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let dt=0,gt=_t.length;dt<gt;dt++){let Dt=_t[dt],Zt=i.get(Dt),b=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(b=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(b,Zt.__webglTexture),ie(b,Dt),K(et.__webglFramebuffer,O,Dt,n.COLOR_ATTACHMENT0+dt,b,0),w(Dt)&&y(b)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(dt=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,St.__webglTexture),ie(dt,R),R.mipmaps.length>0)for(let gt=0;gt<R.mipmaps.length;gt++)K(et.__webglFramebuffer[gt],O,R,n.COLOR_ATTACHMENT0,dt,gt);else K(et.__webglFramebuffer,O,R,n.COLOR_ATTACHMENT0,dt,0);w(R)?y(dt):R.mipmaps.length>0&&n.texParameteri(dt,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&xt(O)}function G(O){let R=O.textures;for(let et=0,St=R.length;et<St;et++){let _t=R[et];if(w(_t)&&_t.mipmapsAutoUpdate===!0){let Pt=T(O),Lt=i.get(_t).__webglTexture;e.bindTexture(Pt,Lt),y(Pt),e.unbindTexture()}}}let Kt=[];function Ut(O){if(O.samples>0){if(yt(O)===!1){let R=O.textures,et=O.width,St=O.height,_t=n.COLOR_BUFFER_BIT,Pt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(O),dt=R.length>1;if(dt)for(let Dt=0;Dt<R.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Dt=0;Dt<R.length;Dt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(_t|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(_t|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);let Zt=i.get(R[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,et,St,0,0,et,St,_t,n.NEAREST),l===!0&&(Kt.length=0,Kt.push(n.COLOR_ATTACHMENT0+Dt),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Kt.push(Pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Dt=0;Dt<R.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);let Zt=i.get(R[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let R=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Gt(O){return Math.min(s.maxSamples,O.samples)}function yt(O){let R=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function oe(O){let R=o.render.frame;h.get(O)!==R&&(h.set(O,R),O.update())}function qt(O,R){let et=O.colorSpace,St=O.format,_t=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||et!==ka&&et!==Os&&(we.getTransfer(et)===Oe?(St!==ji||_t!==mi)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",et)),R}function Jt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=k,this.getTextureUnits=B,this.setTextureUnits=Y,this.setTexture2D=mt,this.setTexture2DArray=at,this.setTexture3D=Ct,this.setTextureCube=ut,this.rebindTextures=Tt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=K,this.useMultisampledRTT=yt,this.dispose=H}function WE(n,t){function e(i,s=Os){let r,o=we.getTransfer(s);if(i===mi)return n.UNSIGNED_BYTE;if(i===qh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bd)return n.BYTE;if(i===zd)return n.SHORT;if(i===Zo)return n.UNSIGNED_SHORT;if(i===$h)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===An)return n.HALF_FLOAT;if(i===Gd)return n.ALPHA;if(i===Vd)return n.RGB;if(i===ji)return n.RGBA;if(i===hs)return n.DEPTH_COMPONENT;if(i===gs)return n.DEPTH_STENCIL;if(i===Zh)return n.RED;if(i===Jh)return n.RED_INTEGER;if(i===yr)return n.RG;if(i===Kh)return n.RG_INTEGER;if(i===jh)return n.RGBA_INTEGER;if(i===El||i===wl||i===Tl||i===Al)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===El)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===El)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Al)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qh||i===tu||i===eu||i===nu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===iu||i===su||i===ru||i===ou||i===au||i===Rl||i===lu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===iu||i===su)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ru)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ou)return r.COMPRESSED_R11_EAC;if(i===au)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Rl)return r.COMPRESSED_RG11_EAC;if(i===lu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cu||i===hu||i===uu||i===fu||i===du||i===pu||i===mu||i===gu||i===xu||i===_u||i===yu||i===vu||i===Mu||i===Su)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===cu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===du)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_u)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mu)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Su)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bu||i===Eu||i===wu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===bu)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Eu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tu||i===Au||i===Cl||i===Ru)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Au)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ru)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var XE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$E=`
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

}`,fp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ja(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Un({vertexShader:XE,fragmentShader:$E,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dp=class extends us{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new fp,x={},M=e.getContextAttributes(),w=null,y=null,T=[],v=[],p=new pt,S=null,L=null,A=new ii;A.viewport=new qe;let D=new ii;D.viewport=new qe;let C=[A,D],I=new Wh,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let mt=T[Z];return mt===void 0&&(mt=new Uo,T[Z]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(Z){let mt=T[Z];return mt===void 0&&(mt=new Uo,T[Z]=mt),mt.getGripSpace()},this.getHand=function(Z){let mt=T[Z];return mt===void 0&&(mt=new Uo,T[Z]=mt),mt.getHandSpace()};function J(Z){let mt=v.indexOf(Z.inputSource);if(mt===-1)return;let at=T[mt];at!==void 0&&(at.update(Z.inputSource,Z.frame,c||o),at.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",N);for(let Z=0;Z<T.length;Z++){let mt=v[Z];mt!==null&&(v[Z]=null,T[Z].disconnect(mt))}U=null,H=null,m.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(w),f=null,d=null,u=null,s=null,y=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(p.width,p.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",z),s.addEventListener("inputsourceschange",N),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,Ct=null,ut=null;M.depth&&(ut=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=M.stencil?gs:hs,Ct=M.stencil?$r:Ki);let At={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(At),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new _n(d.textureWidth,d.textureHeight,{format:ji,type:mi,depthTexture:new Ds(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let at={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new _n(f.framebufferWidth,f.framebufferHeight,{format:ji,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(Z){for(let mt=0;mt<Z.removed.length;mt++){let at=Z.removed[mt],Ct=v.indexOf(at);Ct>=0&&(v[Ct]=null,T[Ct].disconnect(at))}for(let mt=0;mt<Z.added.length;mt++){let at=Z.added[mt],Ct=v.indexOf(at);if(Ct===-1){for(let At=0;At<T.length;At++)if(At>=v.length){v.push(at),Ct=At;break}else if(v[At]===null){v[At]=at,Ct=At;break}if(Ct===-1)break}let ut=T[Ct];ut&&ut.connect(at)}}function V(Z,mt){mt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(mt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let mt=Z.near,at=Z.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(at=m.depthFar)),I.near=D.near=A.near=mt,I.far=D.far=A.far=at,(U!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,H=I.far),I.layers.mask=Z.layers.mask|6,A.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let Ct=Z.parent,ut=I.cameras;V(I,Ct);for(let At=0;At<ut.length;At++)V(ut[At],Ct);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),k(Z,I,Ct)};function k(Z,mt,at){at===null?Z.matrix.copy(mt.matrixWorld):(Z.matrix.copy(at.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(mt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(mt.projectionMatrix),Z.projectionMatrixInverse.copy(mt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Do*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Z){return x[Z]};let B=null;function Y(Z,mt){if(h=mt.getViewerPose(c||o),g=mt,h!==null){let at=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ct=!1;at.length!==I.cameras.length&&(I.cameras.length=0,Ct=!0);for(let Wt=0;Wt<at.length;Wt++){let ie=at[Wt],me=null;if(f!==null)me=f.getViewport(ie);else{let wt=u.getViewSubImage(d,ie);me=wt.viewport,Wt===0&&(t.setRenderTargetTextures(y,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(y))}let ht=C[Wt];ht===void 0&&(ht=new ii,ht.layers.enable(Wt),ht.viewport=new qe,C[Wt]=ht),ht.matrix.fromArray(ie.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(ie.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(me.x,me.y,me.width,me.height),Wt===0&&(I.matrix.copy(ht.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ct===!0&&I.cameras.push(ht)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Wt=u.getDepthInformation(at[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,s.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Wt=0;Wt<at.length;Wt++){let ie=at[Wt].camera;if(ie){let me=x[ie];me||(me=new Ja,x[ie]=me);let ht=u.getCameraImage(ie);me.sourceTexture=ht}}}}for(let at=0;at<T.length;at++){let Ct=v[at],ut=T[at];Ct!==null&&ut!==void 0&&ut.update(Ct,mt,c||o)}B&&B(Z,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),g=null}let it=new Wg;it.setAnimationLoop(Y),this.setAnimationLoop=function(Z){B=Z},this.dispose=function(){}}},qE=new Fe,tx=new ge;tx.set(-1,0,0,0,1,0,0,0,1);function YE(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,Qd(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,M,w,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&f(m,x,y)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,M,w):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Tn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Tn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let M=t.get(x),w=M.envMap,y=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(qE.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(tx),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,M,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=w*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Tn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let M=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ZE(n,t,e,i){let s={},r={};function o(M,w){let y=w.program;i.uniformBlockBinding(M,y,s[M.id])}function a(M,w){let y=s[M.id];y===void 0&&(g(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",m));let T=w.program;i.updateUBOMapping(M,T);let v=t.render.frame;r[M.id]!==v&&(c(M),r[M.id]=v)}function l(M){let w=n.createBuffer(),y=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],y=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let v=0,p=y.length;v<p;v++){let S=y[v];if(Array.isArray(S))for(let L=0,A=S.length;L<A;L++)h(S[L],v,L,T);else h(S,v,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,w,y,T){if(d(M,w,y,T)===!0){let v=M.__offset,p=M.value;if(Array.isArray(p)){let S=0;for(let L=0;L<p.length;L++){let A=p[L],D=_(A,!0);u(A,M.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,M.__data)}}function u(M,w,y){typeof M=="number"||typeof M=="boolean"?w[y]=M:M.isMatrix3?(w[y]=M.elements[0],w[y+1]=M.elements[1],w[y+2]=M.elements[2],w[y+3]=0,w[y+4]=M.elements[3],w[y+5]=M.elements[4],w[y+6]=M.elements[5],w[y+7]=0,w[y+8]=M.elements[6],w[y+9]=M.elements[7],w[y+10]=M.elements[8],w[y+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-y),y):M.toArray(w,y)}function d(M,w,y,T){let v=M.value,p=w+"_"+y;if(Array.isArray(v)){T[p]===void 0&&(T[p]=[]);let S=T[p],L=!1;for(let A=0;A<v.length;A++)f(v[A],S,A)===!0&&(L=!0);return L}return f(v,T,p)}function f(M,w,y){if(w[y]===void 0)return typeof M=="number"||typeof M=="boolean"?w[y]=M:ArrayBuffer.isView(M)?w[y]=M.slice():w[y]=M.clone(),!0;{let T=w[y];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return w[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function g(M){let w=M.uniforms,y=0,T=16;for(let p=0,S=w.length;p<S;p++){let L=Array.isArray(w[p])?w[p]:[w[p]];for(let A=0,D=L.length;A<D;A++){let C=L[A],I=Array.isArray(C.value)?C.value:[C.value],U=Array.isArray(w[p])||Array.isArray(C.value),H=y;for(let z=0,N=I.length;z<N;z++){let V=I[z],k=_(V,U),B=y%T,Y=B%k.boundary,it=B+Y;y+=Y,it!==0&&T-it<k.storage&&(y+=T-it),z===0&&(H=y),y+=k.storage}let J=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new J((y-H)/Float32Array.BYTES_PER_ELEMENT),C.__offset=H}}let v=y%T;return v>0&&(y+=T-v),M.__size=y,M.__cache={},this}function _(M,w){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(M){let w=M.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var JE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xs=null;function KE(){return xs===null&&(xs=new qa(JE,16,16,yr,An),xs.name="DFG_LUT",xs.minFilter=si,xs.magFilter=si,xs.wrapS=ls,xs.wrapT=ls,xs.generateMipmaps=!1,xs.needsUpdate=!0),xs}var Uu=class{constructor(t={}){let{canvas:e=ug(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=mi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=f,m=new Set([jh,Kh,Jh]),x=new Set([mi,Ki,Zo,$r,qh,Yh]),M=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,p=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,C=null,I=null,U=null,H=null;this._outputColorSpace=Sn;let J=0,z=0,N=null,V=-1,k=null,B=new qe,Y=new qe,it=null,Z=new Et(0),mt=0,at=e.width,Ct=e.height,ut=1,At=null,te=null,Wt=new qe(0,0,at,Ct),ie=new qe(0,0,at,Ct),me=!1,ht=new lr,wt=new Sh,It=!1,Ht=!1,K=new Fe,ct=new $,nt=new qe,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function Mt(){return N===null?ut:1}let G=i;function Kt(P,j){return e.getContext(P,j)}let Ut,Gt,yt,oe,qt,Jt,O,R,et,St,_t,Pt,Lt,dt,gt,Dt,Zt,b,F,W,q,tt,rt;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),G===null){let j="webgl2";if(G=Kt(j,P),G===null)throw Kt(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}bt()}catch(P){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ce("WebGLRenderer: "+P.message),P}function bt(){Ut=new lb(G),Ut.init(),q=new WE(G,Ut),Gt=new KS(G,Ut,t,q),yt=new GE(G,Ut),Gt.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),I=G.createFramebuffer(),U=G.createFramebuffer(),H=G.createFramebuffer(),oe=new ub(G),qt=new RE,Jt=new VE(G,Ut,yt,qt,Gt,q,oe),O=new ab(A),R=new hM(G),tt=new ZS(G,R),et=new cb(G,R,oe,tt),St=new db(G,et,R,tt,oe),b=new fb(G,Gt,Jt),gt=new jS(qt),_t=new AE(A,O,Ut,Gt,tt,gt),Pt=new YE(A,qt),Lt=new IE,dt=new FE(Ut),Zt=new YS(A,O,yt,St,g,l),Dt=new HE(A,St,Gt),rt=new ZE(G,oe,Gt,yt),F=new JS(G,Ut,oe),W=new hb(G,Ut,oe),oe.programs=_t.programs,A.capabilities=Gt,A.extensions=Ut,A.properties=qt,A.renderLists=Lt,A.shadowMap=Dt,A.state=yt,A.info=oe}_!==mi&&(L=new mb(_,e.width,e.height,a,s,r));let ft=new dp(A,G);this.xr=ft,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let P=Ut.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ut.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(P){P===void 0||P===ut||(ut=P,this.setSize(at,Ct,!1))},this.getSize=function(P){return P.set(at,Ct)},this.setSize=function(P,j,lt=!0){if(ft.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}at=P,Ct=j,e.width=Math.floor(P*ut),e.height=Math.floor(j*ut),lt===!0&&(e.style.width=P+"px",e.style.height=j+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(at*ut,Ct*ut).floor()},this.setDrawingBufferSize=function(P,j,lt){at=P,Ct=j,ut=lt,e.width=Math.floor(P*lt),e.height=Math.floor(j*lt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,j)},this.setEffects=function(P){if(_===mi){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let j=0;j<P.length;j++)if(P[j].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(B)},this.getViewport=function(P){return P.copy(Wt)},this.setViewport=function(P,j,lt,st){P.isVector4?Wt.set(P.x,P.y,P.z,P.w):Wt.set(P,j,lt,st),yt.viewport(B.copy(Wt).multiplyScalar(Mt()).round())},this.getScissor=function(P){return P.copy(ie)},this.setScissor=function(P,j,lt,st){P.isVector4?ie.set(P.x,P.y,P.z,P.w):ie.set(P,j,lt,st),yt.scissor(Y.copy(ie).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(P){yt.setScissorTest(me=P)},this.setOpaqueSort=function(P){At=P},this.setTransparentSort=function(P){te=P},this.getClearColor=function(P){return P.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,lt=!0){let st=0;if(P){let ot=!1;if(N!==null){let Ot=N.texture.format;ot=m.has(Ot)}if(ot){let Ot=N.texture.type,jt=x.has(Ot),Bt=Zt.getClearColor(),Xt=Zt.getClearAlpha(),re=Bt.r,de=Bt.g,Ae=Bt.b;jt?(M[0]=re,M[1]=de,M[2]=Ae,M[3]=Xt,G.clearBufferuiv(G.COLOR,0,M)):(w[0]=re,w[1]=de,w[2]=Ae,w[3]=Xt,G.clearBufferiv(G.COLOR,0,w))}else st|=G.COLOR_BUFFER_BIT}j&&(st|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(st|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&G.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),C=P},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),L!==null&&L.dispose(),Zt.dispose(),Lt.dispose(),dt.dispose(),Jt.dispose(),qt.dispose(),O.dispose(),St.dispose(),et.dispose(),tt.dispose(),rt.dispose(),_t.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",pe),ft.removeEventListener("sessionend",Qe),ze.stop()};function zt(P){P.preventDefault(),Va("WebGLRenderer: Context Lost."),D=!0}function kt(){Va("WebGLRenderer: Context Restored."),D=!1;let P=oe.autoReset,j=Dt.enabled,lt=Dt.autoUpdate,st=Dt.needsUpdate,ot=Dt.type;bt(),oe.autoReset=P,Dt.enabled=j,Dt.autoUpdate=lt,Dt.needsUpdate=st,Dt.type=ot}function Nt(P){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function fe(P){let j=P.target;j.removeEventListener("dispose",fe),je(j)}function je(P){vn(P),qt.remove(P)}function vn(P){let j=qt.get(P).programs;j!==void 0&&(j.forEach(function(lt){_t.releaseProgram(lt)}),(P.isShaderMaterial||P.isNodeMaterial)&&_t.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,lt,st,ot,Ot){j===null&&(j=xt);let jt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Bt=Py(P,j,lt,st,ot);yt.setMaterial(st,jt);let Xt=lt.index,re=1;if(st.wireframe===!0){if(Xt=et.getWireframeAttribute(lt),Xt===void 0)return;re=2}let de=lt.drawRange,Ae=lt.attributes.position,ee=de.start*re,Ee=(de.start+de.count)*re;Ot!==null&&(ee=Math.max(ee,Ot.start*re),Ee=Math.min(Ee,(Ot.start+Ot.count)*re)),Xt!==null?(ee=Math.max(ee,0),Ee=Math.min(Ee,Xt.count)):Ae!=null&&(ee=Math.max(ee,0),Ee=Math.min(Ee,Ae.count));let mn=Ee-ee;if(mn<0||mn===1/0)return;tt.setup(ot,st,Bt,lt,Xt);let tn,$e=F;if(Xt!==null&&(tn=R.get(Xt),$e=W,$e.setIndex(tn)),ot.isMesh)st.wireframe===!0?(yt.setLineWidth(st.wireframeLinewidth*Mt()),$e.setMode(G.LINES)):$e.setMode(G.TRIANGLES);else if(ot.isLine){let $n=st.linewidth;$n===void 0&&($n=1),yt.setLineWidth($n*Mt()),ot.isLineSegments?$e.setMode(G.LINES):ot.isLineLoop?$e.setMode(G.LINE_LOOP):$e.setMode(G.LINE_STRIP)}else ot.isPoints?$e.setMode(G.POINTS):ot.isSprite&&$e.setMode(G.TRIANGLES);if(ot.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))$e.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let $n=ot._multiDrawStarts,Qt=ot._multiDrawCounts,ei=ot._multiDrawCount,ke=Xt?R.get(Xt).bytesPerElement:1,Rr=qt.get(st).currentProgram.getUniforms();for(let qn=0;qn<ei;qn++)Rr.setValue(G,"_gl_DrawID",qn),$e.render($n[qn]/ke,Qt[qn])}else if(ot.isInstancedMesh)$e.renderInstances(ee,mn,ot.count);else if(lt.isInstancedBufferGeometry){let $n=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Qt=Math.min(lt.instanceCount,$n);$e.renderInstances(ee,mn,Qt)}else $e.render(ee,mn)};function er(P,j,lt,st){C!==null&&P.isNodeMaterial&&C.setObject(st,P),It===!0&&gt.setState(P,lt,!1),P.transparent===!0&&P.side===De&&P.forceSinglePass===!1?(P.side=Tn,P.needsUpdate=!0,ws(P,j,st),P.side=gr,P.needsUpdate=!0,ws(P,j,st),P.side=De):ws(P,j,st)}this.compile=function(P,j,lt=null){lt===null&&(lt=P),C!==null&&C.renderStart(P,j,lt),v=dt.get(lt),v.init(j),S.push(v),lt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(j.layers)&&(v.pushLight(ot),ot.castShadow&&v.pushShadow(ot))}),P!==lt&&P.traverseVisible(function(ot){ot.isLight&&ot.layers.test(j.layers)&&(v.pushLight(ot),ot.castShadow&&v.pushShadow(ot))}),v.setupLights(),C!==null&&C.updateLights(v.state.lightsArray),Ht=this.localClippingEnabled,It=gt.init(this.clippingPlanes,Ht),It===!0&&gt.setGlobalState(this.clippingPlanes,j),C!==null&&Dt.render(v.state.shadowsArray,lt,j);let st=new Set;return P.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Ot=ot.material;if(Ot)if(Array.isArray(Ot))for(let jt=0;jt<Ot.length;jt++){let Bt=Ot[jt];er(Bt,lt,j,ot),st.add(Bt)}else er(Ot,lt,j,ot),st.add(Ot)}),v=S.pop(),C!==null&&C.renderEnd(),st},this.compileAsync=function(P,j,lt=null){let st=this.compile(P,j,lt);return new Promise(ot=>{function Ot(){if(st.forEach(function(jt){let Xt=qt.get(jt).currentProgram;(Xt===void 0||Xt.isReady())&&st.delete(jt)}),st.size===0){ot(P);return}setTimeout(Ot,10)}Ut.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Ni=null;function xe(P){Ni&&Ni(P)}function pe(){ze.stop()}function Qe(){ze.start()}let ze=new Wg;ze.setAnimationLoop(xe),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(P){Ni=P,ft.setAnimationLoop(P),P===null?ze.stop():ze.start()},ft.addEventListener("sessionstart",pe),ft.addEventListener("sessionend",Qe),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;C!==null&&C.renderStart(P,j);let lt=ft.enabled===!0&&ft.isPresenting===!0,st=L!==null&&(N===null||lt)&&L.begin(A,N);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(j),j=ft.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,j,N),v=dt.get(P,S.length),v.init(j),v.state.textureUnits=Jt.getTextureUnits(),S.push(v),K.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?wt.setFromArrayCamera(j):ht.setFromProjectionMatrix(K,Fi,j.reversedDepth),Ht=this.localClippingEnabled,It=gt.init(this.clippingPlanes,Ht),T=Lt.get(P,p.length),T.init(),p.push(T),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let jt=A.xr.getDepthSensingMesh();jt!==null&&dn(jt,j,-1/0,A.sortObjects)}dn(P,j,0,A.sortObjects),T.finish(),C!==null&&C.updateLights(v.state.lightsArray),A.sortObjects===!0&&T.sort(At,te),Tt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Tt&&Zt.addToRenderList(T,P),this.info.autoReset===!0&&this.info.reset(),It===!0&&gt.beginShadows();let ot=v.state.shadowsArray;if(Dt.render(ot,P,j),It===!0&&gt.endShadows(),(st&&L.hasRenderPass())===!1){let jt=T.opaque,Bt=T.transmissive;if(v.setupLights(),j.isArrayCamera){let Xt=j.cameras;if(Bt.length>0)for(let re=0,de=Xt.length;re<de;re++){let Ae=Xt[re];En(jt,Bt,P,Ae)}Tt&&Zt.render(P);for(let re=0,de=Xt.length;re<de;re++){let Ae=Xt[re];pn(T,P,Ae,Ae.viewport)}}else Bt.length>0&&En(jt,Bt,P,j),Tt&&Zt.render(P),pn(T,P,j)}N!==null&&z===0&&(Jt.updateMultisampleRenderTarget(N),Jt.updateRenderTargetMipmap(N)),st&&L.end(A),P.isScene===!0&&P.onAfterRender(A,P,j),tt.resetDefaultState(),V=-1,k=null,S.pop(),S.length>0?(v=S[S.length-1],Jt.setTextureUnits(v.state.textureUnits),It===!0&&gt.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,C!==null&&C.renderEnd()};function dn(P,j,lt,st){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)lt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){let jt=j.isArrayCamera?wt:ht;if(!P.frustumCulled||P.intersectsFrustum(jt)){st&&nt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(K);let Bt=St.update(P),Xt=P.material;Xt.visible&&T.push(P,Bt,Xt,lt,nt.z,null,j)}}else if(P.isMesh||P.isLine||P.isPoints){let jt=j.isArrayCamera?wt:ht;if(!P.frustumCulled||P.intersectsFrustum(jt)){let Bt=St.update(P),Xt=P.material;if(st&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),nt.copy(P.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),nt.copy(Bt.boundingSphere.center)),nt.applyMatrix4(P.matrixWorld).applyMatrix4(K)),Array.isArray(Xt)){let re=Bt.groups;for(let de=0,Ae=re.length;de<Ae;de++){let ee=re[de],Ee=Xt[ee.materialIndex];Ee&&Ee.visible&&T.push(P,Bt,Ee,lt,nt.z,ee,j)}}else Xt.visible&&T.push(P,Bt,Xt,lt,nt.z,null,j)}}}let Ot=P.children;for(let jt=0,Bt=Ot.length;jt<Bt;jt++)dn(Ot[jt],j,lt,st)}function pn(P,j,lt,st){let{opaque:ot,transmissive:Ot,transparent:jt}=P;v.setupLightsView(lt),It===!0&&gt.setGlobalState(A.clippingPlanes,lt),st&&yt.viewport(B.copy(st)),ot.length>0&&vi(ot,j,lt),Ot.length>0&&vi(Ot,j,lt),jt.length>0&&vi(jt,j,lt),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function En(P,j,lt,st){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[st.id]===void 0){let ee=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[st.id]=new _n(1,1,{generateMipmaps:!0,type:ee?An:mi,minFilter:Xr,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Ot=v.state.transmissionRenderTarget[st.id],jt=st.viewport||B;Ot.setSize(jt.z*A.transmissionResolutionScale,jt.w*A.transmissionResolutionScale);let Bt=A.getRenderTarget(),Xt=A.getActiveCubeFace(),re=A.getActiveMipmapLevel();A.setRenderTarget(Ot),A.getClearColor(Z),mt=A.getClearAlpha(),mt<1&&A.setClearColor(16777215,.5),A.clear(),Tt&&Zt.render(lt);let de=A.toneMapping;A.toneMapping=ms;let Ae=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),v.setupLightsView(st),It===!0&&gt.setGlobalState(A.clippingPlanes,st),vi(P,lt,st),Jt.updateMultisampleRenderTarget(Ot),Jt.updateRenderTargetMipmap(Ot),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Ee=0,mn=j.length;Ee<mn;Ee++){let tn=j[Ee],{object:$e,geometry:$n,material:Qt,group:ei}=tn;if(Qt.side===De&&$e.layers.test(st.layers)){let ke=Qt.side;Qt.side=Tn,Qt.needsUpdate=!0,Ln($e,lt,st,$n,Qt,ei),Qt.side=ke,Qt.needsUpdate=!0,ee=!0}}ee===!0&&(Jt.updateMultisampleRenderTarget(Ot),Jt.updateRenderTargetMipmap(Ot))}A.setRenderTarget(Bt,Xt,re),A.setClearColor(Z,mt),Ae!==void 0&&(st.viewport=Ae),A.toneMapping=de}function vi(P,j,lt){let st=j.isScene===!0?j.overrideMaterial:null;for(let ot=0,Ot=P.length;ot<Ot;ot++){let jt=P[ot],{object:Bt,geometry:Xt,group:re}=jt,de=jt.material;de.allowOverride===!0&&st!==null&&(de=st),Bt.layers.test(lt.layers)&&Ln(Bt,j,lt,Xt,de,re)}}function Ln(P,j,lt,st,ot,Ot){C!==null&&ot.isNodeMaterial&&C.setObject(P,ot),P.onBeforeRender(A,j,lt,st,ot,Ot),P.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ot.onBeforeRender(A,j,lt,st,P,Ot),ot.transparent===!0&&ot.side===De&&ot.forceSinglePass===!1?(ot.side=Tn,ot.needsUpdate=!0,A.renderBufferDirect(lt,j,st,ot,P,Ot),ot.side=gr,ot.needsUpdate=!0,A.renderBufferDirect(lt,j,st,ot,P,Ot),ot.side=De):A.renderBufferDirect(lt,j,st,ot,P,Ot),P.onAfterRender(A,j,lt,st,ot,Ot)}function ss(P){let j=0;for(let lt of P)lt.texture!==null&&j++;return j}function ws(P,j,lt){j.isScene!==!0&&(j=xt);let st=qt.get(P),ot=v.state.lights,Ot=v.state.shadowsArray,jt=ot.state.version,Bt=_t.getParameters(P,ot.state,Ot,j,lt,v.state.lightProbeGridArray),Xt=_t.getProgramCacheKey(Bt),re=st.programs;st.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?j.environment:null,st.fog=j.fog;let de=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;st.envMap=O.get(P.envMap||st.environment,de),st.envMapRotation=st.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,re===void 0&&(P.addEventListener("dispose",fe),re=new Map,st.programs=re,st.programVariants=new Map);let Ae=re.get(Xt);if(Ae!==void 0){if(st.currentProgram===Ae&&st.lightsStateVersion===jt)return km(P,Bt),Ae}else Bt.uniforms=_t.getUniforms(P),C!==null&&P.isNodeMaterial&&C.build(P,lt,Bt),P.onBeforeCompile(Bt,A),Ae=_t.acquireProgram(Bt,Xt),re.set(Xt,Ae),st.uniforms=Bt.uniforms;let ee=st.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ee.clippingPlanes=gt.uniform),km(P,Bt),st.needsLights=Dy(P),st.lightsStateVersion=jt,st.needsLights&&(ee.ambientLightColor.value=ot.state.ambient,ee.sunLights.value=ot.state.sun,ee.sunLightShadows.value=ot.state.sunShadow,ee.directionalLights.value=ot.state.directional,ee.directionalLightShadows.value=ot.state.directionalShadow,ee.spotLights.value=ot.state.spot,ee.spotLightShadows.value=ot.state.spotShadow,ee.rectAreaLights.value=ot.state.rectArea,ee.ltc_1.value=ot.state.rectAreaLTC1,ee.ltc_2.value=ot.state.rectAreaLTC2,ee.pointLights.value=ot.state.point,ee.pointLightShadows.value=ot.state.pointShadow,ee.hemisphereLights.value=ot.state.hemi,ee.sunShadowMatrix.value=ot.state.sunShadowMatrix,ee.sunShadowCascade.value=ot.state.sunShadowCascade,ee.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,ee.spotLightMatrix.value=ot.state.spotLightMatrix,ee.spotLightMap.value=ot.state.spotLightMap,ee.pointShadowMatrix.value=ot.state.pointShadowMatrix),st.numLightProbeGrids=ss(v.state.lightProbeGridArray),st.currentProgram=Ae,st.uniformsList=null,Ae}function Xf(P,j,lt,st,ot){let Ot=qt.get(P),jt=Ot.currentProgram.id+","+st+","+ot,Bt=Ot.programVariants.get(jt);return Bt===void 0?(Bt=ws(P,j,lt),Ot.programVariants.set(jt,Bt)):(Ot.currentProgram=Bt,Ot.uniformsList=null,Ot.outputColorSpace=st,Ot.toneMapping=ot),Bt}function zm(P){if(P.uniformsList===null){let j=P.currentProgram.getUniforms();P.uniformsList=Ko.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function km(P,j){let lt=qt.get(P);lt.outputColorSpace=j.outputColorSpace,lt.batching=j.batching,lt.batchingColor=j.batchingColor,lt.instancing=j.instancing,lt.instancingColor=j.instancingColor,lt.instancingMorph=j.instancingMorph,lt.skinning=j.skinning,lt.morphTargets=j.morphTargets,lt.morphNormals=j.morphNormals,lt.morphColors=j.morphColors,lt.morphTargetsCount=j.morphTargetsCount,lt.numClippingPlanes=j.numClippingPlanes,lt.numIntersection=j.numClipIntersection,lt.vertexAlphas=j.vertexAlphas,lt.vertexTangents=j.vertexTangents,lt.toneMapping=j.toneMapping}function Py(P,j,lt,st,ot){j.isScene!==!0&&(j=xt),Jt.resetTextureUnits();let Ot=j.fog,jt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?j.environment:null,Bt=N===null?A.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:we.workingColorSpace,Xt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,re=O.get(st.envMap||jt,Xt),de=st.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Ae=!!lt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),ee=!!lt.morphAttributes.position,Ee=!!lt.morphAttributes.normal,mn=!!lt.morphAttributes.color,tn=ms;st.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(tn=A.toneMapping);let $e=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,$n=$e!==void 0?$e.length:0,Qt=qt.get(st),ei=v.state.lights;if(It===!0&&(Ht===!0||P!==k)){let en=P===k&&st.id===V;gt.setState(st,P,en)}let ke=!1,Rr=!1;st.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==ei.state.version||ot.isBatchedMesh&&Qt.batching===!1||!ot.isBatchedMesh&&Qt.batching===!0||ot.isBatchedMesh&&Qt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Qt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Qt.instancing===!1||!ot.isInstancedMesh&&Qt.instancing===!0||ot.isSkinnedMesh&&Qt.skinning===!1||!ot.isSkinnedMesh&&Qt.skinning===!0||ot.isInstancedMesh&&Qt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Qt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Qt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Qt.instancingMorph===!1&&ot.morphTexture!==null||Qt.envMap!==re||st.fog===!0&&Qt.fog!==Ot||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==gt.numPlanes||Qt.numIntersection!==gt.numIntersection)||Qt.vertexAlphas!==de||Qt.vertexTangents!==Ae||Qt.morphTargets!==ee||Qt.morphNormals!==Ee||Qt.morphColors!==mn||Qt.morphTargetsCount!==$n||Qt.numLightProbeGrids!==ss(v.state.lightProbeGridArray)?ke=!0:(Qt.outputColorSpace!==Bt||Qt.toneMapping!==tn)&&(Rr=!0):(ke=!0,Qt.__version=st.version);let qn=Qt.currentProgram;(ke===!0||Rr===!0)&&(qn=Rr===!0?Xf(st,j,ot,Bt,tn):ws(st,j,ot),C&&st.isNodeMaterial&&C.onUpdateProgram(st,qn,Qt));let Tc=!1,nr=!1,Cr=!1,Ue=qn.getUniforms(),Dn=Qt.uniforms;if(yt.useProgram(qn.program)&&(Tc=!0,nr=!0,Cr=!0),st.id!==V&&(V=st.id,nr=!0),Tc||k!==P){yt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ue.setValue(G,"projectionMatrix",P.projectionMatrix),Ue.setValue(G,"viewMatrix",P.matrixWorldInverse);let wn=Ue.map.cameraPosition;wn!==void 0&&wn.setValue(G,ct.setFromMatrixPosition(P.matrixWorld)),Gt.logarithmicDepthBuffer&&Ue.setValue(G,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Ue.setValue(G,"isOrthographic",P.isOrthographicCamera===!0),k!==P&&(k=P,nr=!0,Cr=!0)}if(Qt.needsLights&&(ei.state.sunShadowMap.length>0&&Ue.setValue(G,"sunShadowMap",ei.state.sunShadowMap,Jt),ei.state.directionalShadowMap.length>0&&Ue.setValue(G,"directionalShadowMap",ei.state.directionalShadowMap,Jt),ei.state.spotShadowMap.length>0&&Ue.setValue(G,"spotShadowMap",ei.state.spotShadowMap,Jt),ei.state.pointShadowMap.length>0&&Ue.setValue(G,"pointShadowMap",ei.state.pointShadowMap,Jt)),ot.isSkinnedMesh){Ue.setOptional(G,ot,"bindMatrix"),Ue.setOptional(G,ot,"bindMatrixInverse");let en=ot.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Ue.setValue(G,"boneTexture",en.boneTexture,Jt))}ot.isBatchedMesh&&(Ue.setOptional(G,ot,"batchingTexture"),Ue.setValue(G,"batchingTexture",ot._matricesTexture,Jt),Ue.setOptional(G,ot,"batchingIdTexture"),Ue.setValue(G,"batchingIdTexture",ot._indirectTexture,Jt),Ue.setOptional(G,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Ue.setValue(G,"batchingColorTexture",ot._colorsTexture,Jt));let Vi=lt.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&b.update(ot,lt,qn),(nr||Qt.receiveShadow!==ot.receiveShadow)&&(Qt.receiveShadow=ot.receiveShadow,Ue.setValue(G,"receiveShadow",ot.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&j.environment!==null&&(Dn.envMapIntensity.value=j.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=KE()),nr){if(Ue.setValue(G,"toneMappingExposure",A.toneMappingExposure),Qt.needsLights&&Ly(Dn,Cr),Ot&&st.fog===!0&&Pt.refreshFogUniforms(Dn,Ot),Pt.refreshMaterialUniforms(Dn,st,ut,Ct,v.state.transmissionRenderTarget[P.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let en=y,wn=0;for(let rs of v.state.lightProbeGridArray)rs.texture!==null&&(en.textures[wn]=rs.texture,en.min[wn]=rs.boundingBox.min,en.max[wn]=rs.boundingBox.max,en.resolution[wn]=rs.resolution,en.intensity[wn]=rs.intensity,wn++);for(let rs in en)en[rs].length=wn;Dn.probesSH.value=en.textures,Dn.probesMin.value=en.min,Dn.probesMax.value=en.max,Dn.probesResolution.value=en.resolution,Dn.probesIntensity.value=en.intensity}Ko.upload(G,zm(Qt),Dn,Jt)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Ko.upload(G,zm(Qt),Dn,Jt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Ue.setValue(G,"center",ot.center),Ue.setValue(G,"modelViewMatrix",ot.modelViewMatrix),Ue.setValue(G,"normalMatrix",ot.normalMatrix),Ue.setValue(G,"modelMatrix",ot.matrixWorld),st.uniformsGroups!==void 0){let en=st.uniformsGroups;for(let wn=0,rs=en.length;wn<rs;wn++){let Gm=en[wn];rt.update(Gm,qn),rt.bind(Gm,qn)}}return qn}function Ly(P,j){P.ambientLightColor.needsUpdate=j,P.sunLights.needsUpdate=j,P.sunLightShadows.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function Dy(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(P,j,lt){let st=qt.get(P);st.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),qt.get(P.texture).__webglTexture=j,qt.get(P.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:lt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,j){let lt=qt.get(P);lt.__webglFramebuffer=j,lt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(P,j=0,lt=0){N=P,J=j,z=lt;let st=null,ot=!1,Ot=!1;if(P){let Bt=qt.get(P);if(Bt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(G.FRAMEBUFFER,Bt.__webglFramebuffer),B.copy(P.viewport),Y.copy(P.scissor),it=P.scissorTest,yt.viewport(B),yt.scissor(Y),yt.setScissorTest(it),V=-1;return}else if(Bt.__webglFramebuffer===void 0)Jt.setupRenderTarget(P);else if(Bt.__hasExternalTextures)Jt.rebindTextures(P,qt.get(P.texture).__webglTexture,qt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let de=P.depthTexture;if(Bt.__boundDepthTexture!==de){if(de!==null&&qt.has(de)&&(P.width!==de.image.width||P.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(P)}}let Xt=P.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Ot=!0);let re=qt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(re[j])?st=re[j][lt]:st=re[j],ot=!0):P.samples>0&&Jt.useMultisampledRTT(P)===!1?st=qt.get(P).__webglMultisampledFramebuffer:Array.isArray(re)?st=re[lt]:st=re,B.copy(P.viewport),Y.copy(P.scissor),it=P.scissorTest}else B.copy(Wt).multiplyScalar(ut).round(),Y.copy(ie).multiplyScalar(ut).round(),it=me;if(lt!==0&&(st=I),yt.bindFramebuffer(G.FRAMEBUFFER,st)&&yt.drawBuffers(P,st),yt.viewport(B),yt.scissor(Y),yt.setScissorTest(it),ot){let Bt=qt.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+j,Bt.__webglTexture,lt)}else if(Ot){let Bt=j;for(let Xt=0;Xt<P.textures.length;Xt++){let re=qt.get(P.textures[Xt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Xt,re.__webglTexture,lt,Bt)}}else if(P!==null&&lt!==0){let Bt=qt.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Bt.__webglTexture,lt)}V=-1};function Hm(P){let j=qt.get(P);return(j.__readFormat!==P.format||j.__readType!==P.type)&&(j.__readFormat=P.format,j.__readType=P.type,j.__formatReadable=Gt.textureFormatReadable(P.format),j.__typeReadable=Gt.textureTypeReadable(P.type)),j}this.readRenderTargetPixels=function(P,j,lt,st,ot,Ot,jt,Bt=0){if(!(P&&P.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=qt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&jt!==void 0&&(Xt=Xt[jt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt){let re=yt.getBoundFramebuffer(G.READ_FRAMEBUFFER);yt.bindFramebuffer(G.READ_FRAMEBUFFER,Xt);try{let de=P.textures[Bt],Ae=de.format,ee=de.type;P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Bt);let Ee=Hm(de);if(Ee.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-st&&lt>=0&&lt<=P.height-ot&&G.readPixels(j,lt,st,ot,q.convert(Ae),q.convert(ee),Ot)}finally{yt.bindFramebuffer(G.READ_FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(P,j,lt,st,ot,Ot,jt,Bt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=qt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&jt!==void 0&&(Xt=Xt[jt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt)if(j>=0&&j<=P.width-st&&lt>=0&&lt<=P.height-ot){let re=yt.getBoundFramebuffer(G.READ_FRAMEBUFFER);yt.bindFramebuffer(G.READ_FRAMEBUFFER,Xt);let de=P.textures[Bt],Ae=de.format,ee=de.type;P.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Bt);let Ee=Hm(de);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,mn),G.bufferData(G.PIXEL_PACK_BUFFER,Ot.byteLength,G.STREAM_READ),G.readPixels(j,lt,st,ot,q.convert(Ae),q.convert(ee),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(G.READ_FRAMEBUFFER,re);let tn=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await dg(G,tn,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,mn),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ot),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(mn),G.deleteSync(tn),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,j=null,lt=0){let st=Math.pow(2,-lt),ot=Math.floor(P.image.width*st),Ot=Math.floor(P.image.height*st),jt=j!==null?j.x:0,Bt=j!==null?j.y:0;Jt.setTexture2D(P,0),yt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,lt,0,0,jt,Bt,ot,Ot),yt.unbindTexture()},this.copyTextureToTexture=function(P,j,lt=null,st=null,ot=0,Ot=0){let jt,Bt,Xt,re,de,Ae,ee,Ee,mn,tn=P.isCompressedTexture?P.mipmaps[Ot]:P.image;if(lt!==null)jt=lt.max.x-lt.min.x,Bt=lt.max.y-lt.min.y,Xt=lt.isBox3?lt.max.z-lt.min.z:1,re=lt.min.x,de=lt.min.y,Ae=lt.isBox3?lt.min.z:0;else{let Ue=Math.pow(2,-ot);jt=Math.floor(P.width*Ue),Bt=Math.floor(P.height*Ue),P.isDataArrayTexture?Xt=tn.depth:P.isData3DTexture?Xt=Math.floor(tn.depth*Ue):Xt=1,re=0,de=0,Ae=0}st!==null?(ee=st.x,Ee=st.y,mn=st.z):(ee=0,Ee=0,mn=0);let $e=q.convert(j.format),$n=q.convert(j.type),Qt;j.isData3DTexture?(Jt.setTexture3D(j,0),Qt=G.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Jt.setTexture2DArray(j,0),Qt=G.TEXTURE_2D_ARRAY):(Jt.setTexture2D(j,0),Qt=G.TEXTURE_2D),yt.activeTexture(G.TEXTURE0),yt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,j.flipY),yt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),yt.pixelStorei(G.UNPACK_ALIGNMENT,j.unpackAlignment);let ei=yt.getParameter(G.UNPACK_ROW_LENGTH),ke=yt.getParameter(G.UNPACK_IMAGE_HEIGHT),Rr=yt.getParameter(G.UNPACK_SKIP_PIXELS),qn=yt.getParameter(G.UNPACK_SKIP_ROWS),Tc=yt.getParameter(G.UNPACK_SKIP_IMAGES);yt.pixelStorei(G.UNPACK_ROW_LENGTH,tn.width),yt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,tn.height),yt.pixelStorei(G.UNPACK_SKIP_PIXELS,re),yt.pixelStorei(G.UNPACK_SKIP_ROWS,de),yt.pixelStorei(G.UNPACK_SKIP_IMAGES,Ae);let nr=P.isDataArrayTexture||P.isData3DTexture,Cr=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){let Ue=qt.get(P),Dn=qt.get(j),Vi=qt.get(Ue.__renderTarget),en=qt.get(Dn.__renderTarget);yt.bindFramebuffer(G.READ_FRAMEBUFFER,Vi.__webglFramebuffer),yt.bindFramebuffer(G.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let wn=0;wn<Xt;wn++)nr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qt.get(P).__webglTexture,ot,Ae+wn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qt.get(j).__webglTexture,Ot,mn+wn)),G.blitFramebuffer(re,de,re+jt,de+Bt,ee,Ee,ee+jt,Ee+Bt,G.DEPTH_BUFFER_BIT,G.NEAREST);yt.bindFramebuffer(G.READ_FRAMEBUFFER,null),yt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ot!==0||P.isRenderTargetTexture||qt.has(P)){let Ue=qt.get(P),Dn=qt.get(j);yt.bindFramebuffer(G.READ_FRAMEBUFFER,U),yt.bindFramebuffer(G.DRAW_FRAMEBUFFER,H);for(let Vi=0;Vi<Xt;Vi++)nr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ue.__webglTexture,ot,Ae+Vi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ue.__webglTexture,ot),Cr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dn.__webglTexture,Ot,mn+Vi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Dn.__webglTexture,Ot),ot!==0?G.blitFramebuffer(re,de,re+jt,de+Bt,ee,Ee,ee+jt,Ee+Bt,G.COLOR_BUFFER_BIT,G.NEAREST):Cr?G.copyTexSubImage3D(Qt,Ot,ee,Ee,mn+Vi,re,de,jt,Bt):G.copyTexSubImage2D(Qt,Ot,ee,Ee,re,de,jt,Bt);yt.bindFramebuffer(G.READ_FRAMEBUFFER,null),yt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Cr?P.isDataTexture||P.isData3DTexture?G.texSubImage3D(Qt,Ot,ee,Ee,mn,jt,Bt,Xt,$e,$n,tn.data):j.isCompressedArrayTexture?G.compressedTexSubImage3D(Qt,Ot,ee,Ee,mn,tn.width,tn.height,Xt,$e,tn.data):G.texSubImage3D(Qt,Ot,ee,Ee,mn,jt,Bt,Xt,$e,$n,tn):P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ot,ee,Ee,jt,Bt,$e,$n,tn.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ot,ee,Ee,tn.width,tn.height,$e,tn.data):G.texSubImage2D(G.TEXTURE_2D,Ot,ee,Ee,jt,Bt,$e,$n,tn);yt.pixelStorei(G.UNPACK_ROW_LENGTH,ei),yt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ke),yt.pixelStorei(G.UNPACK_SKIP_PIXELS,Rr),yt.pixelStorei(G.UNPACK_SKIP_ROWS,qn),yt.pixelStorei(G.UNPACK_SKIP_IMAGES,Tc),Ot===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&G.generateMipmap(Qt),yt.unbindTexture()},this.initRenderTarget=function(P){qt.get(P).__webglFramebuffer===void 0&&Jt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Jt.setTextureCube(P,0):P.isData3DTexture?Jt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Jt.setTexture2DArray(P,0):Jt.setTexture2D(P,0),yt.unbindTexture()},this.resetState=function(){J=0,z=0,N=null,yt.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var ki={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var X=n=>document.querySelector(n),Rt=(n,t,e)=>Math.max(t,Math.min(e,n)),Ce=(n,t,e)=>n+(t-n)*e,Ie=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),vt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},pp=new Map;function Bu(n,t){let e=n+JSON.stringify(t||{});return pp.has(e)||pp.set(e,new Jn({color:n,flatShading:!0,...t})),pp.get(e)}function Qn(n,t,e,i,s=0,r=0,o=0,a){let l=new ne(new yn(n,t,e),Bu(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function ex(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var nx=n=>{let t=new Ji(n);return t.colorSpace=Sn,new Te({map:t})},ix="#10141c",sx="#ffffff";function ea(n,t,e,i=ix,s=sx){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),ex(r.getContext("2d"),0,0,r.height,n,i,s),new ne(new di(t,e),nx(r))}function rx(){let n=new Map,t=[];return{sign(e,i,s,r=ix,o=sx){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new ne(new di(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())ex(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=nx(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function gn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Fn(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var mp=null;function ks(){if(mp)return mp;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),mp=new Ji(n)}function vr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new _e;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ox(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=ox(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function ox(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?oi:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new We(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var jE=new Float64Array(1),bR=new Int32Array(jE.buffer);var Ye={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},zu={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},ai=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],QE={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},tw={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"};function Yr(n){let t=tw[n]||"rain",e=Ye[n],i=QE[t],s=e.dim?.6:1,r=(o,a)=>new Et(o).lerp(new Et(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new Et(o).lerp(new Et(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new Et(e.ground).lerp(new Et(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}function Nl(n){let t=/^tour-(\d{1,2})(m?)(s?)$/.exec(n),e=ai[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:!!t[3],base:`tour-${t[1]}`};let i=/^\d{4}-/.test(n)&&n<"2027-01-01",s=/^\d/.test(n)?n>="2027-01-08":/^practice-.{6}/.test(n),r=gn(Fn(n))(),o=Object.keys(Ye).slice(0,i?3:s?void 0:7),a=o[Math.floor(r*o.length)],l=gn(Fn(n+"name")),[c,h]=Ye[a].names,u=_=>_[Math.floor(l()*_.length)],d=`${u(c)} ${u(h)}`,f=Object.keys(zu),g=i?"classic":f[Math.floor(l()*f.length)];return{name:d,place:a,layout:g,old:i,mirror:!1,storm:!i&&l()<.2,base:n}}function he(n){return vr(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new Et(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h.set([l.r,l.g,l.b],u*3);return a.setAttribute("color",new We(h,3)),a}))}var se=(n,t,e,i=7)=>new Hn(n,t,e,i),He=(n,t,e=8)=>new fr(n,t,e),Ft=(n,t,e)=>new yn(n,t,e),gi=(n,t=0)=>new ps(n,t),Hs=(n,t)=>{let e=new Gn(n,10,5);return e.scale(1,t/n*2,1),e},ax=(n,t,e,i)=>{let s=new fr(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},ew=(n,t,e)=>{let i=new fi([new pt(-n/2,0),new pt(n/2,0),new pt(0,t)]),s=new Ns(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},nw=()=>{let n=new fi([new pt(-2.1,0),new pt(.2,0),new pt(.2,5.6)]),t=new Ns(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},ys=new Te({vertexColors:!0}),Hi=n=>{let t=he(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},ku={woods:()=>[he([[se(.3,.45,2),7030572,0,1],[He(2.7,3.6),2256956,0,3.3],[He(2.1,3.2),2918471,0,4.9],[He(1.4,2.6),4629589,0,6.4]]),he([[se(.28,.4,2.6),7030572,0,1.3],[new ps(2.1,0),6989882,0,3.9],[new ps(1.5,0),9223234,1.1,4.8],[new ps(1.3,0),5216828,-1.2,3.4]]),he([[new Nn(1.5),9147012,0,.6]])],desert:()=>[he([[se(.55,.65,5,8),4160850,0,2.5],[new Gn(.55,8,4),4160850,0,5],[se(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[se(.36,.36,1.8),4951388,1.6,3.2],[new Gn(.36,7,4),4951388,1.6,4.1],[se(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[se(.33,.33,1.3),4951388,-1.35,3.8]]),he([[se(1.9,2.4,3.2,7),11558975,0,1.6],[se(1.4,1.75,2.2,7),12875082,.2,4.2],[se(1.1,1.3,.7,7),9324084,.2,5.6]]),he([[new Nn(1.6),11888703,0,.5],[new Nn(.8),13206614,1.7,.2]])],highlands:()=>[he([[se(.25,.35,1.4),5917252,0,.7],[He(2.2,4.2,7),3036240,0,3],[He(1.6,3.2,7),3893344,0,4.9],[He(.95,2,7),15922943,0,6.2]]),he([[He(2.6,4.6,5),7831708,0,2.3],[He(1.15,2,5),16054271,0,3.75]]),he([[new Nn(1.7),9410476,0,.6],[new Nn(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([se(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([ax(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[he([...n,...t,[gi(.26),7031340,e(6)-.3,7.45,.2],[gi(.26),7031340,e(6)+.15,7.4,-.25]]),he([[gi(1.3,1),5085768,0,.7],[gi(1,1),7189070,1.1,.5],[gi(.3),16740241,.3,1.9,.5],[gi(.26),16765788,1.3,1.4,.3],[gi(.26),16740241,-.6,1.5,-.6]]),he([[new Nn(1.4),13218956,0,.4],[new Nn(.8),14469538,1.4,.1]])]},city:()=>[he([[Ft(1.8,.8,1.8),5857656,0,.4],[se(.16,.2,2.4,6),5522236,0,1.9],[gi(1.35,1),4164188,0,3.8],[gi(.9,1),5217644,.8,4.5]]),he([[se(.12,.16,6,6),3817560,0,3],[Ft(.5,3.2,1.5),1448492,0,5.2]]),he([[Ft(3.2,1.1,1.3),5660280,0,.5],[Ft(3.4,.2,1.5),8094882,0,1.1]]),Hi([[Ft(.6,2.7,.12),16727972,0,5.2,.55],[Ft(.6,2.7,.12),3135743,0,5.2,-.55],[Ft(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[he([[se(.26,.42,2.8,6),5980216,0,1.4],[gi(1.9,1),15967936,0,3.9],[gi(1.4,1),16368597,1.4,4.3,.4],[gi(1.35,1),15239854,-1.4,3.6,-.3],[gi(1.1,1),16504803,.1,5.2,-.5]]),he([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[se(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[He(.55,1.5,4),9420894,t*1.2,i,e],[He(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),he([[Ft(1,.3,1),10133664,0,.15],[se(.2,.26,1.1,6),9080976,0,.8],[Ft(.8,.16,.8),10133664,0,1.4],[Ft(.14,.5,.14),9080976,.27,1.7,.27],[Ft(.14,.5,.14),9080976,-.27,1.7,.27],[Ft(.14,.5,.14),9080976,.27,1.7,-.27],[Ft(.14,.5,.14),9080976,-.27,1.7,-.27],[He(.85,.5,4),8225924,0,2.2]]),null,Hi([[Ft(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[he([[se(.16,.4,4.6,6),2826790,0,2.3],[se(.07,.14,2,5),3484206,.75,3.5,0,-.9],[se(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[se(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),he([[se(.85,.95,4.6,6),4866896,0,2.3],[se(.75,.85,3.3,6),3946050,1.35,1.6,.4],[se(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[se(.65,.75,1.6,6),4537930,.4,.8,1.4]]),he([[new Nn(1.5),3813432,0,.5],[new Nn(.75),4865092,1.6,.2]]),null,Hi([[Hs(2.5,.14),16734740,.3,.02],[Hs(1.5,.2),16752688,.5,.03]])],moon:()=>[he([[new Nn(1.7),9277854,0,.7],[new Nn(1.05),10725299,1.9,.35,.5],[new Nn(.7),7633030,-1.5,.25,.9]]),he([[He(.7,3.4,5),5925532,0,1.6],[He(.5,2.3,5),7044272,.8,1,.3,-.35],[He(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new Nn(.9),7633030,0,.1,.6]]),he([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[He(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[Hs(2.6,.1),5001310,0,.12]]),Hi([[He(.3,1.45,5),8381439,0,2.62],[He(.2,.9,5),12033023,1.16,1.95,.3,-.35],[He(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[he([[se(.34,.75,6.4,7),6967094,0,3.2],[He(1,1.3,5),5915184,.4,.5,.3],[Hs(3.4,1),2323514,0,6.6],[Hs(2.6,.9),3117128,.7,7.6,.4],[Hs(1.7,.8),5615694,-.4,8.5,-.3],[se(.05,.05,3,4),5216828,2.2,5,.6],[se(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[se(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),he([[se(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[ax(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[He(.24,.9,5),16734794,0,2.7]]),he([[Ft(1.5,1.1,1.5),10132614,0,.5],[se(.55,.62,2.6,8),11184527,.1,2.2],[Ft(1.4,.4,1.4),9145976,.1,3.6],[Ft(1.1,.8,.9),9145976,1.8,.3,.5,.3],[Hs(.95,.2),6266954,.1,3.82],[Hs(.8,.16),6266954,1.8,.72,.5]])]},Hu={woods:()=>({solid:he([[se(2.1,3.3,13,8),15327954,0,6.5],[se(2.5,2.5,.5,8),8016440,0,12.8],[He(2.6,3,8),10829871,0,14.6],[Ft(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Ft(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Ft(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:he([[se(3.4,5,10,8),11031866,0,5],[se(2.2,3,6,8),12875082,0,13],[new Nn(4.2),11558975,.4,19],[se(4.6,6,8,9),12083778,11,4,-3],[se(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:he([[Ft(9,4,7),8015412,0,2],[Ft(9.2,.5,7.2),6109734,0,4.1],[ew(10.4,3.6,8.6),15922943,0,4.3],[Ft(1.1,3.4,1.1),7171964,2.8,7,-1],[Ft(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:Hi([[Ft(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Ft(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:he([[se(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[se(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[se(2.3,2.3,.4,12),3095116,0,18.4],[He(1.7,1.7,12),13184820,0,21.4]]),glow:Hi([[se(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:he([[new Vn(13,.35,6,40),8423592,0,17],[Ft(1,19,1),5857656,-4,8.6,1.6,-.42],[Ft(1,19,1),5857656,4,8.6,1.6,.42],[Ft(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Ft(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:Hi([[new Vn(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Ft(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:he([[Ft(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Ft(t,2.4,t),n%2?15852752:15325376,0,e],[He(t*1.06,1.3,4),4020840,0,e+1.75],[Ft(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[se(.1,.16,3,5),14066748,0,18]]),glow:Hi([0,1,2,3].map(n=>[Ft(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:he([[He(4.6,22,6),3090224,0,10.5],[He(3.4,14,6),3879484,5.6,6.6,1.5],[He(2.8,10,6),2761258,-4.6,4.6,2]]),glow:Hi([[Hs(7.4,.3),16734740,.6,.1,.6],[Ft(.34,7,.3),16742946,.7,5,3.05,.12],[Ft(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:he([[new Gn(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[se(6.3,6.6,1.2,14),9146790,0,.4],[new Gn(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[se(3.8,4,1,12),9146790,9.4,.3,1.5],[se(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new Gn(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[se(3,3.2,.9,12),9146790,-8.6,.3,2],[se(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[se(.18,.34,15,6),10133942,-3,7.5,-6.5],[Ft(2.6,.16,.16),10133942,-3,11.5,-6.5],[se(.25,.35,5,6),10133942,12.6,2.5,-5],[se(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:Hi([...[-2,-1,0,1,2].map(n=>[Ft(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Ft(1.5,.7,.3),8381439,9.4,1.8,4.9],[Ft(1.2,.6,.3),8381439,-8.6,1.6,4.6],[gi(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:he([...[0,1,2,3,4].map(n=>[Ft(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Ft(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Ft(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Ft(4.6,3.4,4.2),10132614,0,16.6],[Ft(5.4,.7,5),11907993,0,18.6],[Ft(1.6,2.4,.3),3095092,0,16.2,2.1],[se(.5,.7,1.6,7),9145976,-4.6,.9,12],[se(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:Hi([[He(.5,1.3,6),16752688,-4.6,2.3,12],[He(.5,1.3,6),16752688,4.6,2.3,12],[Ft(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},lx=()=>he([[Ft(1.6,.7,4.6),16250094,0,.3],[Ft(1.7,.2,4.7),3108804,0,.62],[se(.07,.09,6.4,5),9071176,0,3.8,.3],[nw(),16777215,0,1]]);function cx(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=gn(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new Ji(n);r.wrapS=r.wrapT=ar,r.colorSpace=Sn;let o=Object.assign(new Jn({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let u=new yn(l,c+24,h),d=u.attributes.uv,f=u.attributes.normal;for(let _=0;_<d.count;_++)d.setXY(_,f.getY(_)?.01:d.getX(_)*l/16,f.getY(_)?.01:d.getY(_)*(c+24)/32);u.translate(0,c/2-12,0);let g=_=>Hi([[Ft(l+.5,.35,.3),_,0,c-.6,h/2+.1],[Ft(l+.5,.35,.3),_,0,c-.6,-h/2-.1],[Ft(.3,.35,h+.5),_,l/2+.1,c-.6],[Ft(.3,.35,h+.5),_,-l/2-.1,c-.6],[Ft(.4,c*.55,.4),_,l/2+.05,c*.7,h/2+.05]]);return{geo:u,material:o,frames:[16727972,3135743,16763210].map(g)}})}var ue=8,rn=2,na=$,gp=200,On=(n,t)=>n.bank*Rt(t,-ue-1,ue+1),hx=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function iw(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=gn(7),s=o=>(o+ue)/(ue*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let u=0;u<5;u++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new Ji(t);return r.wrapS=r.wrapT=ar,r.colorSpace=Sn,r}var Gs=iw(),Zr=new pi({color:14673132,metalness:.8,roughness:.38,side:De}),Wn=new Jn({vertexColors:!0,flatShading:!0}),xp=new Te({color:new Et(16767392).multiplyScalar(2.4)});function _p(n,t){let e=new Re,i=_=>Object.assign(_,{userData:{own:!0}}),s=new Gn(760,32,40),r=[],o=new Et,[a,l,c]=n.sky.map(_=>new Et(_)),h=s.attributes.position;for(let _=0;_<h.count;_++){let m=h.getY(_);m<110?o.lerpColors(c,l,Rt(m/110,0,1)):o.lerpColors(l,a,Rt((m-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Yt(r,3)),e.add(new ne(s,i(new Te({vertexColors:!0,side:Tn,fog:!1,depthWrite:!1,toneMapped:!0}))));let u=new na(190,115,600),d=new zi(i(new wi({map:ks(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.stars?.3:.75,blending:Kn,depthWrite:!1})));d.position.copy(u),d.scale.set(n.clear?170:420,n.clear?170:300,1),e.add(d);let f=new ne(new ur(30,32),i(new Te({color:new Et(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));f.position.copy(u),f.lookAt(0,0,0),n.storm||e.add(f);for(let _=0;_<(n.clear?0:12);_++){let m=_/12*Math.PI*2+t()*.3,x=560,M=90+t()*150,w=new zi(i(new wi({map:ks(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));w.position.set(Math.sin(m)*x,M,Math.cos(m)*x),w.scale.set(160+t()*180,18+t()*30,1),e.add(w)}if(n.stars){let _=[];for(let M=0;M<260;M++){let w=t()*Math.PI*2,y=.25+t()*1.2,T=740;_.push(Math.sin(w)*Math.cos(y)*T,Math.sin(y)*T,Math.cos(w)*Math.cos(y)*T)}let m=new _e;m.setAttribute("position",new Yt(_,3));let x=new hr(m,i(new Ls({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let _=document.createElement("canvas");_.width=_.height=256;let m=_.getContext("2d"),x=gn(5);m.beginPath(),m.arc(128,128,120,0,7),m.clip(),m.fillStyle="#2a6fd0",m.fillRect(0,0,256,256);for(let T=0;T<9;T++){m.fillStyle=T%3?"#4fa564":"#c2a765",m.beginPath();let v=x()*256,p=x()*256;for(let S=0;S<9;S++){let L=S/9*6.283,A=14+x()*32;m.lineTo(v+Math.cos(L)*A*1.3,p+Math.sin(L)*A)}m.fill()}m.strokeStyle="rgba(255,255,255,.75)",m.lineCap="round";for(let T=0;T<16;T++){m.lineWidth=3+x()*8;let v=x()*256,p=x()*256;m.beginPath(),m.moveTo(v,p),m.quadraticCurveTo(v+24,p-10,v+30+x()*44,p+4),m.stroke()}let M=m.createRadialGradient(168,96,30,128,128,128);M.addColorStop(0,"rgba(4,6,16,0)"),M.addColorStop(.62,"rgba(4,6,16,.18)"),M.addColorStop(1,"rgba(4,6,16,.94)"),m.fillStyle=M,m.fillRect(0,0,256,256);let w=new Ji(_);w.colorSpace=Sn;let y=new zi(Object.assign(new wi({map:w,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[w]}}));y.position.set(-190,205,610),y.scale.setScalar(150),e.add(y)}if(n.peak){let{x:_,r:m,h:x,color:M,top:w,glow:y}=n.peak,T=.72,v=A=>new Et(A).lerp(c,y?.14:.32),p=(A,D,C,I,U,H=1)=>{let J=new ne(new Hn(D,A,I-C,18,1,!0),i(new Te({color:y&&H>1?new Et(U).multiplyScalar(H):v(U),fog:!1})));J.position.set(_,(C+I)/2-45,590),e.add(J)},S=y?26:8,L=A=>m+(S-m)*(1-(1-A)**1.7);for(let A=0;A<6;A++)p(L(A/6),L((A+1)/6),x*A/6,x*(A+1)/6,!y&&(A+1)/6>T?w:M);if(y){p(S-1,S-5,x-1,x+3,w,2.4);let A=new zi(i(new wi({map:ks(),color:w,fog:!1,transparent:!0,opacity:.55,blending:Kn,depthWrite:!1})));A.position.set(_,x-30,560),A.scale.set(230,170,1),e.add(A)}}function g(_,m,x,M){let w=[],y=[],T=[],v=[],S=(I,U,H,J)=>{w.push(Math.sin(I)*H,U,Math.cos(I)*H),y.push(J.r,J.g,J.b)};for(let I=0;I<84;I++){let U=I/84*Math.PI*2,H=U+Math.PI*2/84*(.7+t()*.3),J=m*(.3+t()**2*.7)-25;S(U,-70,_,M),S(H,-70,_,M),S(H,J,_,x),S(U,-70,_,M),S(H,J,_,x),S(U,J,_,x);for(let z=0;z<9;z++){let N=U+(H-U)*(.12+t()*.76),V=-20+t()*(J+14);if(V>J-5)continue;T.push(Math.sin(N)*(_-3),V,Math.cos(N)*(_-3));let k=new Et(t()<.7?16765066:t()<.5?8378623:16748496);v.push(k.r,k.g,k.b)}}let L=new _e;L.setAttribute("position",new Yt(w,3)),L.setAttribute("color",new Yt(y,3));let A=new ne(L,i(new Te({vertexColors:!0,fog:!1,side:De})));A.frustumCulled=!1,e.add(A);let D=new _e;D.setAttribute("position",new Yt(T,3)),D.setAttribute("color",new Yt(v,3));let C=new hr(D,i(new Ls({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));C.frustumCulled=!1,e.add(C)}return n.hills.forEach((_,m)=>{let x=660-m*55,M=96,w=[],y=[],T=new Et(_).lerp(c,[.5,.28,.08][m]),v=n.patchName==="ice"?new Et(16180978).lerp(c,[.35,.2,.05][m]):null,p=(n.tall||[150,100,55])[m],S=[];if(n.skyline)return g(x,p,T,T.clone().lerp(c,.3));for(let D=0;D<M;D++)S.push((D%2?.35+t()*.3:.65+t()*.35)*p*(.75+.25*Math.sin(D*.37+m*2)));for(let D=0;D<M;D++){let C=D/M*Math.PI*2,I=(D+1)/M*Math.PI*2,U=S[D],H=S[(D+1)%M],J=(B,Y)=>[Math.sin(B)*x,Y,Math.cos(B)*x],z=(B,Y)=>B.forEach((it,Z)=>{w.push(...it),y.push(Y[Z].r,Y[Z].g,Y[Z].b)}),N=T.clone().lerp(c,.35);z([J(C,-70),J(I,-70),J(I,H-25)],[N,N,T]),z([J(C,-70),J(I,H-25),J(C,U-25)],[N,T,T]);let V=S[(D+M-1)%M],k=I-C;if(v&&U>p*.62&&U>=V&&U>=H){let B=(Y,it)=>[Math.sin(Y)*(x-2),it,Math.cos(Y)*(x-2)];z([B(C,U-25),B(C-k*.55,U+(V-U)*.55-25),B(C+k*.55,U+(H-U)*.55-25)],[v,v,v])}}let L=new _e;L.setAttribute("position",new Yt(w,3)),L.setAttribute("color",new Yt(y,3));let A=new ne(L,i(new Te({vertexColors:!0,fog:!1,side:De})));A.frustumCulled=!1,e.add(A)}),e}function sw(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([xp,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new $;for(let h of i){let u=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();u.deleteAttribute("uv"),u.applyMatrix4(h.matrixWorld);let d=h.material.color,f=u.attributes.position.count,g=new Float32Array(f*3);for(let m=0;m<f;m++)g.set([d.r,d.g,d.b],m*3);u.setAttribute("color",new We(g,3));let _=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(_)||a.set(_,[]),a.get(_).push(u),h.geometry.dispose(),h.removeFromParent()}for(let[h,u]of a){let d=new ne(vr(u),Wn);d.castShadow=!0,h.add(d),u.forEach(f=>f.dispose())}let c=new Map;for(let h of r){let u=t(l.setFromMatrixPosition(h.matrixWorld).z),d=u.id+"|"+h.material.id;c.has(d)||c.set(d,{into:u,material:h.material,list:[]}),c.get(d).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:u,list:d}of c.values())h.add(new ne(vr(d),u)),d.forEach(f=>f.dispose())}function yp(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==Gs&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function ux(n,t){let e=[new na(0,0,-60),new na(0,0,0),new na(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Rt(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Rt(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}var fx=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},dx=391;function px(n){let{base:t,layout:e,mirror:i}=Nl(n),s=gn(Fn(t));for(let r=0;r<dx;r++)s();return fx(ux(s,zu[e]),i)}function mx(n,t,e){yp(n,e);let i=new Re,s=new Re;i.add(s),n.add(i);let r=new Map,o=(b,F=i)=>{let W=(F===s?"x":"w")+Math.floor(b/gp);if(!r.has(W)){let q=new Re;q.userData.z=(Math.floor(b/gp)+.5)*gp,F.add(q),r.set(W,q)}return r.get(W)},{name:a,place:l,layout:c,old:h,mirror:u,storm:d,base:f}=Nl(t),g=d?Yr(l):Ye[l],_=zu[c],m=gn(Fn(f)),x=gn(Fn(f+"scenery")),M=gn(Fn(f+"features"));for(let b=0;b<dx;b++)m();let w=_p(g,x);n.add(w),n.fog=new Ur(g.fog,g.haze||.0023);let y=fx(ux(m,_),u),T=new Vo(y,!1,"centripetal"),v=Math.floor(T.getLength()/rn),p=[];for(let b=0;b<=v;b++){let F=b/v,W=T.getPointAt(F),q=T.getTangentAt(F).setY(0).normalize();p.push({pos:W,t:q,r:new na(q.z,0,-q.x),patch:!1,lift:0,curve:0,bank:0})}for(let b=3;b<v-3;b++)p[b].curve=Ie(Math.atan2(p[b-3].t.x,p[b-3].t.z),Math.atan2(p[b+3].t.x,p[b+3].t.z))/(6*rn);let S=24,L=v-40,A=L-S,D=b=>Math.floor(S+A*b);for(let b=0;b<6;b++){let F=D(.08+b*.15+m()*.05);for(let W=F;W<F+30;W++)p[W]&&(p[W].patch=!0)}for(let b=0;b<_.ramps;b++){let F=D(.14+b*.9/_.ramps+m()*.03);for(let W=0;W<8;W++)p[F+W].lift=2.6*(W+1)/8}p.forEach(b=>b.y=b.pos.y+b.lift);let C=[1,2,3,4].map(b=>D(b/5)+10),I=[];for(let b=0;b<60&&!h&&I.length<_.tunnels;b++){let F=D(.07+M()*.8),W=F+34+Math.floor(M()*26);if(!(W>L-40||C.some(q=>q>F-10&&q<W+10)||I.some(q=>F<q.b+70&&W>q.a-70))&&!p.slice(F-14,W+20).some(q=>q.lift||Math.abs(q.curve)>.02)){I.push({a:F,b:W});for(let q=F;q<=W;q++)p[q].tunnel=!0}}let U=(b,F=0)=>I.some(W=>b>W.a-F&&b<W.b+F),H=[];if(g.river)for(let b=0;b<4;b++){let F=D(.03+b*.24+M()*.05);H.push({from:F,to:Math.min(v-4,F+70+Math.floor(M()*70)),side:M()<.5?1:-1})}let J=(b,F,W)=>W>12&&W<24&&H.some(q=>q.side===F&&b>q.from-3&&b<q.to+3),z=(b,F)=>b.map((W,q)=>{let tt=0,rt=0;for(let bt=Math.max(0,q-F);bt<=Math.min(v,q+F);bt++)tt+=b[bt],rt++;return tt/rt}),N=z(p.map(b=>b.curve),8).map((b,F)=>p.slice(Math.max(0,F-6),F+12).some(W=>W.lift)||F<S+10?0:Rt(-b*6.5,-.12,.12));z(N,5).forEach((b,F)=>p[F].bank=b);let V=(b,F,W,q,tt,rt,bt,ft=!0,zt=0,kt=v)=>{let Nt=[],fe=[],je=[],vn=new Et,er=bt===Gs;for(let pe=zt;pe<kt;pe++){let Qe=p[pe],ze=p[pe+1],dn=(Ln,ss,ws)=>[Ln.pos.x+Ln.r.x*ss,(rt&&!(ze.lift<Qe.lift)?Ln.y:Ln.pos.y)+On(Ln,ss)+ws,Ln.pos.z+Ln.r.z*ss],pn=[dn(Qe,b,W),dn(Qe,F,q),dn(ze,F,q),dn(Qe,b,W),dn(ze,F,q),dn(ze,b,W)];vn.set(tt(pe));for(let Ln of pn)Nt.push(...Ln),fe.push(vn.r,vn.g,vn.b);let En=pe*rn/(ue*2),vi=(pe+1)*rn/(ue*2);je.push(0,En,1,En,1,vi,0,En,1,vi,0,vi)}let Ni=new _e;Ni.setAttribute("position",new Yt(Nt,3)),Ni.setAttribute("color",new Yt(fe,3)),Ni.setAttribute("uv",new Yt(je,2)),Ni.computeVertexNormals();let xe=new ne(Ni,bt?.isMaterial?bt:Object.assign(new Jn({vertexColors:!0,side:De,map:er?Gs:null}),{userData:{own:!er}}));er&&(xe.material.userData.own=!0),xe.receiveShadow=ft,xe.frustumCulled=!1,i.add(xe)},k=g.storm==="rain"?Object.assign(new pi({vertexColors:!0,side:De,map:Gs,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,B=b=>k?new Et(b).multiplyScalar(.62):b;V(ue,-ue,0,0,b=>B(p[b].lift?4033535:p[b].patch?g.patch:g.road),!0,k||Gs),V(.16,-.16,.03,.03,b=>b%6<3&&!p[b].patch&&!p[b].lift?16774872:p[b].patch?g.patch:g.road,!0);for(let b of[-1,1]){let F=(q,tt,rt,bt,ft,zt=!0)=>b>0?V(tt,q,bt,rt,ft,zt):V(-q,-tt,rt,bt,ft,zt);F(ue-.5,ue-.2,.035,.035,q=>p[q].patch?g.patch:15922423);let W=q=>q%2?16250094:14689836;F(ue-.05,ue+.2,.02,.18,W),F(ue+.2,ue+.62,.18,.18,W),F(ue+.62,ue+.82,.18,0,W),F(ue+.82,ue+1.3,-.02,-.02,()=>3948359),F(ue+1.3,26,-.05,-3,()=>g.ground,!1),F(26,80,-3,-28,()=>g.ground,!1),F(80,130,-28,-52,()=>g.ground,!1);for(let[q,tt]of[[.42,.62],[.74,.94]])V(b*(ue+.98),b*(ue+.98),q,tt,()=>16777215,!0,Zr,!1)}let Y=g.sea&&Object.assign(new kr({color:g.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),it=new ne(new di(6e3,6e3),Y||Bu(g.ground));it.rotation.x=-Math.PI/2,it.position.set(0,g.sea?g.sea.y:-58,1200),it.userData.keep=!0,i.add(it);let Z=b=>Object.assign(new Te({color:new Et(g.river.color).multiplyScalar(g.river.glow*b),side:De}),{userData:{own:!0}});for(let{from:b,to:F,side:W}of H){let q=tt=>-.05-(tt-ue-1.3)/16.7*2.95;V(W*14.5,W*21.5,q(14.5)+.06,q(21.5)+.06,()=>16777215,!1,Z(.55),!1,b,F),V(W*16,W*20,q(16)+.1,q(20)+.1,()=>16777215,!1,Z(1),!1,b,F)}for(let{a:b,b:F}of I){for(let xe of[-1,1])V(xe*(ue+.8),xe*10.6,.01,.01,()=>4870504,!1,null,!0,b,F);let W=12,q=[],tt=[],rt=new Et,bt=(xe,pe,Qe,ze,dn,pn=0)=>{let En=p[xe],vi=pe/W*Math.PI,Ln=Math.cos(vi)*(Qe+pn),ss=En.pos.y+dn+Math.sin(vi)*(ze+pn);return[En.pos.x+En.r.x*Ln,ss,En.pos.z+En.r.z*Ln]},ft=(xe,pe,Qe,ze,dn)=>{q.push(...xe,...pe,...Qe,...xe,...Qe,...ze),rt.set(dn);for(let pn=0;pn<6;pn++)tt.push(rt.r,rt.g,rt.b)},zt=Array.from({length:F-b+3},()=>Array.from({length:W+1},()=>M()*2.6)),kt=new Et(g.ground).multiplyScalar(g.dim?1.25:.82),Nt=kt.clone().multiplyScalar(.86);for(let xe=b;xe<F;xe+=2)for(let pe=0;pe<W;pe++){let Qe=Math.min(F,xe+2),ze=xe-b,dn=Qe-b;ft(bt(xe,pe,10.4,9.5,-1.2),bt(xe,pe+1,10.4,9.5,-1.2),bt(Qe,pe+1,10.4,9.5,-1.2),bt(Qe,pe,10.4,9.5,-1.2),ze/2%6<1?9147832:5857919),ft(bt(xe,pe,16,14.5,-4,zt[ze][pe]),bt(xe,pe+1,16,14.5,-4,zt[ze][pe+1]),bt(Qe,pe+1,16,14.5,-4,zt[dn][pe+1]),bt(Qe,pe,16,14.5,-4,zt[dn][pe]),(ze/2+pe)%2?kt:Nt)}for(let xe of[b,F])for(let pe=0;pe<W;pe++)ft(bt(xe,pe,10.4,9.5,-1.2),bt(xe,pe+1,10.4,9.5,-1.2),bt(xe,pe+1,16,14.5,-4,zt[xe-b][pe+1]),bt(xe,pe,16,14.5,-4,zt[xe-b][pe]),4870248);let fe=new _e;fe.setAttribute("position",new Yt(q,3)),fe.setAttribute("color",new Yt(tt,3)),fe.computeVertexNormals();let je=new ne(fe,Object.assign(new Jn({vertexColors:!0,side:De}),{userData:{own:!0}}));je.castShadow=!0,i.add(je);let vn=[],er=(xe,pe,Qe,ze,dn)=>{let pn=(ws,Xf)=>bt(ws,Xf,dn,dn-.9,-1.2),En=pn(xe,pe),vi=pn(xe,ze),Ln=pn(Qe,ze),ss=pn(Qe,pe);vn.push(...En,...vi,...Ln,...En,...Ln,...ss)};for(let xe=b;xe<F;xe+=2)for(let[pe,Qe]of[[2.6,2.7],[W-2.7,W-2.6]])er(xe,pe,Math.min(F,xe+2),Qe,10.25);for(let xe of[b,F]){let pe=p[xe],Qe=xe===b?-.08:.08;for(let ze=0;ze<W;ze++){let dn=En=>(En[0]+=pe.t.x*Qe,En[2]+=pe.t.z*Qe,En),pn=[bt(xe,ze,10.4,9.5,-1.2),bt(xe,ze+1,10.4,9.5,-1.2),bt(xe,ze+1,10.8,9.9,-1.2),bt(xe,ze,10.8,9.9,-1.2)].map(dn);vn.push(...pn[0],...pn[1],...pn[2],...pn[0],...pn[2],...pn[3])}}let Ni=new _e;Ni.setAttribute("position",new Yt(vn,3)),i.add(new ne(Ni,Object.assign(new Te({color:new Et(l==="city"?3135743:16763274).multiplyScalar(1.7),side:De}),{userData:{own:!0}})))}let mt=new sn,at=(b,F,W,{parent:q=i,shadow:tt=!1}={})=>{let rt=new Map;for(let bt of W){let ft=o(bt.v.z,q);rt.has(ft)||rt.set(ft,[]),rt.get(ft).push(bt)}for(let[bt,ft]of rt){let zt=new Zi(b,F,ft.length);ft.forEach((kt,Nt)=>{mt.position.copy(kt.v),mt.rotation.set(0,kt.rot||0,0),mt.scale.setScalar(kt.sc||1),mt.updateMatrix(),zt.setMatrixAt(Nt,mt.matrix)}),zt.castShadow=tt,zt.computeBoundingSphere(),bt.add(zt)}},Ct=(b,F,W)=>b.pos.y+On(b,W*Math.min(F,ue+1))-(F<26?.05+(F-ue-1.3)/16.7*2.95:F<80?3+(F-26)/54*25:28+(F-80)/50*24),ut=(b,F=ue+5)=>p.every((W,q)=>q%4||(W.pos.x-b.x)**2+(W.pos.z-b.z)**2>(W.tunnel?Math.max(F,21):F)**2),At=b=>!g.sea||b.y>g.sea.y+1.5,te=[];for(let b=0;b<v;b+=3)for(let F of[-1,1]){if(m()<.25)continue;let W=13+m()*40,q=p[b],tt=q.pos.clone().addScaledVector(q.r,F*W);if(!ut(tt))continue;tt.y=Ct(q,W,F);let rt={v:tt,sc:.7+m()*.8,rot:m()*7};At(tt)&&!J(b,F,W)&&te.push(rt)}let[Wt,ie,me,ht,wt]=ku[l](),It=te.filter((b,F)=>F%5);at(Wt,Wn,It.filter((b,F)=>F%3),{shadow:!0}),at(ie,Wn,It.filter((b,F)=>!(F%3)),{shadow:!0}),at(me,Wn,te.filter((b,F)=>!(F%5))),ht&&at(ht,ys,It.filter((b,F)=>!(F%3))),wt&&at(wt,ys,te.filter((b,F)=>!(F%5)));let Ht=[];for(let b=0;b<v;b+=2)for(let F of[-1,1]){let W=34+x()*60,q=p[b],tt=q.pos.clone().addScaledVector(q.r,F*W).addScaledVector(q.t,x()*4);if(!ut(tt))continue;tt.y=Ct(q,W,F);let rt={v:tt,sc:.9+x()*1.1,rot:x()*7};At(tt)&&!g.towers&&Ht.push(rt)}if(at(Wt,Wn,Ht.filter((b,F)=>F%3),{parent:s}),at(ie,Wn,Ht.filter((b,F)=>!(F%3)),{parent:s}),ht&&at(ht,ys,Ht.filter((b,F)=>!(F%3)),{parent:s}),g.towers){let b=[[],[],[]],F=q=>Math.min(...p.map((tt,rt)=>rt%3?1/0:Math.hypot(tt.pos.x-q.x,tt.pos.z-q.z))),W=[];for(let q=4;q<v;q+=9)for(let tt of[-1,1])for(let rt of[25,48,72]){let bt=p[q],ft=rt+M()*9,zt=bt.pos.clone().addScaledVector(bt.r,tt*ft);if(M()<.12||F(zt)<21||W.some(Nt=>(Nt.x-zt.x)**2+(Nt.z-zt.z)**2<400))continue;zt.y=Ct(bt,ft,tt),W.push(zt);let kt=rt===25?M()<.75?0:1:Math.floor(M()*3);b[kt].push({v:zt,rot:Math.atan2(bt.t.x,bt.t.z),tone:Math.floor(M()*3),far:rt>60})}cx().forEach(({geo:q,material:tt,frames:rt},bt)=>{at(q,tt,b[bt].filter(ft=>!ft.far)),at(q,tt,b[bt].filter(ft=>ft.far),{parent:s}),rt.forEach((ft,zt)=>at(ft,ys,b[bt].filter(kt=>kt.tone===zt)))})}let K=Hu[l](),ct=[];for(let b=0;b<24&&ct.length<3;b++){let F=D(.06+b%3*.3+M()*.24),W=M()<.5?1:-1,q=p[F],tt=K.off+M()*6,rt=q.pos.clone().addScaledVector(q.r,W*tt);rt.y=Ct(q,tt,W)-.6,!(!ut(rt,K.off-12)||!At(rt)||ct.some(bt=>bt.v.distanceTo(rt)<250))&&ct.push({v:rt,rot:Math.atan2(-q.r.x*W,-q.r.z*W),sc:K.grow||1})}if(at(K.solid,Wn,ct,{shadow:!0}),K.glow&&at(K.glow,ys,ct),g.sea){let b=[];for(let F=10;F<v;F+=26)for(let W of[-1,1]){let q=p[F],tt=q.pos.clone().addScaledVector(q.r,W*(105+M()*90));tt.y=g.sea.y;let rt={v:tt,rot:M()*7,sc:1.2+M()*1.4};ut(tt,95)&&b.push(rt)}at(lx(),Wn,b)}let nt=[];for(let b=0;b<v;b+=2)for(let F of[-1,1]){let W=ue+2.4+x()*5,q=p[b],tt=q.pos.clone().addScaledVector(q.r,F*W).addScaledVector(q.t,x()*4);tt.y=Ct(q,W,F);let rt={v:tt,sc:.22+x()*.3,rot:x()*7};!U(b,3)&&!J(b,F,W)&&nt.push(rt)}at(he([[He(.9,1.6,5),g.tuft[0],0,.7],[He(.7,1.1,5),g.tuft[1],.7,.5]]),Wn,nt,{parent:s});let xt=[],Tt=[],Mt=[];for(let b=8;b<v-4;b+=15){if(U(b,2))continue;let F=p[b],W=b/15%2<1?1:-1,q=Math.atan2(F.t.x,F.t.z)+(W>0?0:Math.PI),tt=F.pos.clone().addScaledVector(F.r,W*(ue+2.1));tt.y=F.y-F.lift+On(F,W*(ue+1))-.1,xt.push([b,W,3]),Tt.push({v:tt,rot:q}),Mt.push({v:tt.clone().addScaledVector(F.r,-W*1.7).add(new na(0,6.35,0)),rot:q})}at(he([[se(.1,.16,6.5,6),4870236,0,3.25],[Ft(1.9,.1,.1),4870236,-.9,6.5],[Ft(.66,.12,.36),2895928,-1.7,6.46]]),Wn,Tt),at(Ft(.5,.07,.26),xp,Mt);let G=[];for(let b=0;b<=v;b+=2)for(let F of[-1,1]){let W=p[b],q=W.pos.clone().addScaledVector(W.r,F*(ue+1.04));q.y=(b&&p[b-1].lift>W.lift?W.pos.y:W.y)+On(W,F*(ue+1))+.42,G.push({v:q,rot:Math.atan2(W.t.x,W.t.z)})}at(Ft(.12,1.06,.16),Bu(5660009),G);let Kt=rx(),Ut=(b,F,W,q=7.6)=>{let tt=p[b],rt=new Re,bt=ue+1.7;xt.push([b,1,3],[b,-1,3]);for(let zt of[-bt,bt])Qn(.55,q+3,.55,5857648,zt,(q-3)/2,0,rt),Qn(1.2,.5,1.2,2764600,zt,.1,0,rt);for(let zt of[q-.2,q+2.1])Qn(bt*2+.55,.22,.3,5857648,0,zt,.12,rt);for(let zt=-bt+1.2;zt<bt-1;zt+=2.4){let kt=Qn(.12,2.6,.12,7634317,zt,q+.95,.2,rt);kt.rotation.z=Math.round(zt/2.4)%2?.75:-.75}let ft=Kt.sign(F,ue*2-1,2.1,"#11141d","#ffffff");ft.position.set(0,q+.95,-.14),ft.rotation.y=Math.PI,rt.add(ft),Qn(ue*2-.7,.22,.12,W,0,q+2,-.14,rt),Qn(ue*2-.7,.22,.12,W,0,q-.1,-.14,rt);for(let zt of[-6,-2,2,6]){let kt=new ne(new yn(.5,.14,.2),xp);kt.position.set(zt,q-.38,-.1),rt.add(kt)}rt.position.set(tt.pos.x,tt.y,tt.pos.z),rt.lookAt(rt.position.clone().add(tt.t)),i.add(rt)};for(let b=150,F=0;b<v-60;b+=190,F++){if(p[b].lift||U(b,8)||C.some(tt=>Math.abs(tt-b)<30))continue;let[W,q]=hx[F%hx.length];Ut(b,W,q)}let Gt=[],yt=[S+6,S+20,L-20,L-6];for(let b of yt)for(let F of[-1,1]){let W=p[b],q=new Re;xt.push([b,F,8]);for(let rt=0;rt<5;rt++)Qn(1.7,1+rt*.8,14,rt%2?10134453:8555680,F*rt*1.7,(1+rt*.8)/2,0,q);for(let rt of[-7,0,7])Qn(.22,9,.22,5857648,F*8.2,4.5,rt,q);let tt=Qn(7.6,.24,15,b<S+14?4033535:15025467,F*5,9,0,q);tt.rotation.z=F*.12,q.position.copy(W.pos).addScaledVector(W.r,F*(ue+3.6)),q.position.y-=1,q.rotation.y=Math.atan2(W.t.x,W.t.z),i.add(q);for(let rt=0;rt<3;rt++)for(let bt=-6;bt<=6;bt+=1.5){let ft=W.pos.clone().addScaledVector(W.r,F*(ue+3.6+rt*2)).addScaledVector(W.t,bt+m()*.5);ft.y=W.pos.y+1+rt,Gt.push({v:ft,sc:1,rot:m()*7,row:rt})}}let oe=[15025467,4033535,15906852,15922423].map(b=>he([[Ft(.36,.48,.24),b,0,.24],[new ps(.15,0),13209446,0,.64]])),qt=[];for(let b of yt)for(let F of[-1,1])for(let W=0;W<5;W++)for(let q=-6.6;q<=6.6;q+=.8){if(x()<.25)continue;let tt=p[b],rt=tt.pos.clone().addScaledVector(tt.r,F*(ue+3.6+W*1.7)).addScaledVector(tt.t,q);rt.y=tt.pos.y+W*.8,qt.push({v:rt,rot:Math.atan2(tt.t.x,tt.t.z),shirt:Math.floor(x()*4)})}oe.forEach((b,F)=>at(b,Wn,qt.filter(W=>W.shirt===F),{parent:F<2?i:s}));let Jt=[],O=[];for(let b=30;b<v-30;b+=4){let F=p[b];if(Math.abs(F.curve)<.014||U(b,4))continue;let W=F.curve>0?-1:1,q=F.pos.clone().addScaledVector(F.r,W*(ue+2.4));q.y=F.y+On(F,W*(ue+1))-.2,Jt.push({v:q}),xt.push([b,W,3]),b%12<4&&O.push({i:b,outside:W})}let R=()=>{let b=new Vn(.55,.24,5,9);return b.rotateX(Math.PI/2),b};at(he([[R(),1513759,0,.25],[R(),15264752,0,.72],[R(),1513759,0,1.19]]),Wn,Jt,{shadow:!0});for(let{i:b,outside:F}of O){let W=p[b],q=Kt.sign(W.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");q.position.copy(W.pos).addScaledVector(W.r,F*(ue+3.3)),q.position.y+=2.2+On(W,F*(ue+1)),q.rotation.y=Math.atan2(W.t.x,W.t.z)+Math.PI,i.add(q)}let et=[ki.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let b=55,F=0;b<L-10;b+=85,F++){if(U(b,6))continue;let W=p[b],q=F%2?1:-1,tt=new Re;Qn(.3,4,.3,2764600,-4,2,0,tt),Qn(.3,4,.3,2764600,4,2,0,tt);let rt=Kt.sign(et[F%et.length],10,2.8);rt.position.set(0,5.2,-.02),rt.rotation.y=Math.PI,tt.add(rt),Qn(10.2,3,.1,2764600,0,5.2,.07,tt),tt.position.copy(W.pos).addScaledVector(W.r,q*(ue+7)),tt.position.y-=1.2,tt.lookAt(tt.position.clone().add(W.t)),i.add(tt),xt.push([b,q,5])}Ut(S,ki.gameName.toUpperCase(),"#3d8bff"),C.forEach((b,F)=>Ut(b,"CHECKPOINT "+(F+1),"#ff7a1a")),Ut(L,"FINISH","#3d8bff");let St=(b,F,W,q)=>{let tt=p[F];b.position.copy(tt.pos).addScaledVector(tt.r,W),b.position.y=Math.max(tt.y,p[F+2].y)+On(tt,W)+q,b.rotation.order="YXZ",b.rotation.set(0,Math.atan2(tt.t.x,tt.t.z),Math.atan(tt.bank)),i.add(b)},_t=new fi([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(b=>new pt(...b))),Pt=[],Lt=Object.assign(new Te({color:new Et(3528447).multiplyScalar(2.4),side:De}),{userData:{own:!0}});for(let b=0;b<9;b++){let F=D(.05+b*.105+m()*.03),W=p[F];if(W.lift||p[F+6].lift)continue;let q=Rt(W.curve*260,-4,4),tt=new Re;for(let rt=0;rt<3;rt++){let bt=new ne(new zr(_t),Lt);bt.rotation.x=Math.PI/2,bt.position.z=rt*2-2,tt.add(bt)}St(tt,F,q,.12),Pt.push({i:F,x:tt.position.x,z:tt.position.z})}let dt=[.65,1.3].flatMap(b=>[0,1,2,3,4,5].map(F=>[Ft(.4,.42,.2),F%2?16250094:14689836,-1+F*.4,b,0])),gt=[-1,1].flatMap(b=>[[Ft(.14,1.55,.14),2764600,b,.78,.14],[Ft(.3,.1,.8),2764600,b,.05,.14],[Ft(.22,.22,.22),16757279,b,1.66,.14]]),Dt=[],Zt=he([...dt,...gt]);for(let b=0;b<10;b++){let F=D(.1+b*.088+m()*.02),W=p[F];if(p.slice(F-25,F+8).some(rt=>rt.lift||rt.tunnel)||C.some(rt=>Math.abs(rt-F)<8))continue;let q=(W.curve>0?-1:W.curve<0||m()<.5?1:-1)*(2.5+m()*3),tt=new ne(Zt,Wn);tt.castShadow=!0,tt.position.copy(W.pos).addScaledVector(W.r,q),tt.position.y=W.y+On(W,q),tt.rotation.y=Math.atan2(W.t.x,W.t.z),tt.userData.moving=!0,i.add(tt),Dt.push({i:F,x:tt.position.x,z:tt.position.z,y:tt.position.y,off:q,mesh:tt})}return Kt.paint(),sw(i,o,[Lt,Kt.surface]),{id:t,name:a,layout:c,S:p,n:v,start:S,finish:L,cps:C,pads:Pt,hazards:Dt,tunnels:I,biome:g,biomeName:l,mirror:u,wet:k,beside:xt,world:i,sky:w,extra:s,slices:[...r.values()]}}var Gu=[0,45,85,125,165,205],gx=Math.PI*.75,rw=Math.PI*2.25;function Vu(n){let t=1;for(;t<Gu.length&&n>=Gu[t];)t++;let e=Gu[t-1],i=Gu[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function xx(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=Vu(o);r+=(h-r)*Math.min(1,l*12);let u=i/2,d=s/2,f=Math.min(i,s)/2-9,g=m=>gx+(rw-gx)*m;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(u,d,f+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let m=0;m<30;m++){let x=m/30,M=x<r;t.beginPath(),t.arc(u,d,f,g(x),g(x+.025)),t.lineWidth=9,t.strokeStyle=M?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=M?a?14:6:0,t.stroke()}t.shadowBlur=0;let _=g(r);return t.beginPath(),t.moveTo(u+Math.cos(_)*f*.68,d+Math.sin(_)*f*.68),t.lineTo(u+Math.cos(_)*(f+5),d+Math.sin(_)*(f+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var vp=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,Ul=["","Bronze","Silver","Gold"],ow=["","\u{1F949}","\u{1F948}","\u{1F947}"],Wu=3528447,aw=11889663,lw=16761375,Mp={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:vp},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:n=>`${Math.round(n)} km/h`},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>`${Math.round(n)} m`}},Fl=(n,t)=>t==null||!t?0:n.medals.filter(e=>Mp[n.kind].low?t<=e:t>=e).length;function _x(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(B,Y)=>[Math.sin(B)*Y,Math.cos(B)*Y],h=(B,Y,it,Z)=>Array.from({length:Z},(mt,at)=>c(Y+(it-Y)*(at+1)/Z,B)),u=(B,Y,it,Z)=>Array.from({length:Z},(mt,at)=>c(s[B],Y+(it-Y)*(at+1)/Z));function d(B,Y,it){let Z=[],mt=B;for(let at=0;at<it;at++){mt+=.2;let Ct=c(mt,Y);for(let ut=0;ut<40;ut++){let[At,te]=c(mt+t.random()*.06,Y+(at%2?1:-1)*(12+t.random()*34));if(r(At,te,9)){Ct=[At,te];break}}Z.push(Ct)}return Z}let f=t.trials({arc:h,spoke:u,wild:d,ring:e,S:s,TURN:l}).map((B,Y)=>({id:`trial${Y}`,kind:"trial",...B}));for(let B of f){let[Y,it]=B.route[0],[Z,mt]=B.from,at=Math.atan2(Y-Z,it-mt),Ct=[Z,mt];t:for(let ut=0;ut<60;ut+=4)for(let At of B.open?[0,6,-6]:[i+4.5,-i-4.5]){let te=Z-Math.sin(at)*ut+Math.cos(at)*At,Wt=mt-Math.cos(at)*ut-Math.sin(at)*At;if(r(te,Wt,5)){Ct=[te,Wt];break t}}[B.px,B.pz]=Ct,B.h=Math.atan2(Y-B.px,it-B.pz),B.x=B.px-Math.sin(B.h)*14,B.z=B.pz-Math.cos(B.h)*14}t.zones.forEach(([B,Y,it=e],Z)=>{let[mt,at]=c(B-34/it,it);f.push({id:`drift${Z}`,kind:"drift",name:t.zoneNames[Z],medals:t.driftMedals,from:B,to:Y,r:it,x:mt,z:at,h:B-34/it+Math.PI/2});for(let Ct of[-i+.5,i-.5])o(Array.from({length:21},(ut,At)=>c(B+(Y-B)*At/20,it+Ct)),.4,.07,aw);for(let Ct of[B,Y])m("DRIFT ZONE",...c(Ct,it),Ct+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((B,Y)=>{let[it,Z]=c(B.a,40);f.push({id:`trap${Y}`,kind:"trap",name:t.trapNames[Y],medals:[190,225,245],x:it,z:Z,h:B.a})});{let B=t.ramp;f.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:B.x-Math.sin(B.dir)*70,z:B.z-Math.cos(B.dir)*70,h:B.dir})}let g=B=>Object.assign(B,{userData:{own:!0}}),_=(B,Y=1)=>g(new Te({color:new Et(B).multiplyScalar(1.6),transparent:Y<1,opacity:Y,depthWrite:Y>=1,side:De}));function m(B,Y,it,Z,mt,at,Ct,ut){let At=new Re,te=t.steel,Wt=mt/2-.3;for(let me of[-Wt,Wt]){let ht=new ne(new yn(ut?.5:.16,at,ut?.5:.16),te);ht.position.set(me,at/2,0),At.add(ht)}let ie=ea(B,mt,ut?2:1.1,"#11141d",Ct);ie.position.y=at,ie.material.side=De,At.add(ie),At.position.set(Y,0,it),At.rotation.y=Z+Math.PI,n.add(At)}let x=new al(3.1,4,36),M=new Hn(.5,.5,26,8,1,!0),w=_(Wu),y=_(Wu,.2);for(let B of f)if(B.kind==="trial"){let Y=new ne(x,w),it=new ne(M,y);Y.rotation.x=-Math.PI/2,Y.position.set(B.px,.08,B.pz),it.position.set(B.px,13,B.pz),n.add(Y,it),m("TIME TRIAL",B.px+Math.sin(B.h)*5,B.pz+Math.cos(B.h)*5,B.h,4.4,3.4,"#35d6ff")}let T=new Vn(i-.6,.26,8,40),v=new Hn(.6,.6,60,8,1,!0),p=[1,.3].map((B,Y)=>{let it=new Re,Z=_(Wu,B);return it.add(new ne(T,Z)),Y||it.add(new ne(v,y)),it.children[0].position.y=1.6,it.visible=!1,it.userData.skin=Z,n.add(it),it});function S(){p.forEach((B,Y)=>{let it=D&&D.route[C+Y];if(B.visible=!!it,!it)return;let Z=D.route[C+Y-1]||[D.px,D.pz];B.position.set(it[0],0,it[1]),B.rotation.y=Math.atan2(it[0]-Z[0],it[1]-Z[1]),B.userData.skin.color.set(C+Y===D.route.length-1?lw:Wu).multiplyScalar(1.6)})}let L=()=>{let B=vt.get("events"+a);return B&&typeof B=="object"?B:{}},A=B=>B.kind==="trap"?vt.get(`trap${a}${B.id.slice(4)}`):B.kind==="jump"?vt.get("jump"+a):L()[B.id],D=null,C=0,I=0,U=null,H=0,J=null,z={};function N(){let B=vt.get("eventWins")||{},Y=Object.fromEntries(f.map(it=>[t.id+"/"+it.id,Fl(it,z[it.id])]).filter(([it,Z])=>Z>(B[it]||0)));Object.keys(Y).length&&vt.set("eventWins",{...B,...Y})}z=Object.fromEntries(f.map(B=>[B.id,A(B)])),N();function V(B,Y){let it=z[B.id],Z=Mp[B.kind],mt=!it||(Z.low?Y<it:Y>it),at=Fl(B,Y),Ct=Fl(B,it);mt&&((B.kind==="trial"||B.kind==="drift")&&vt.set("events"+a,{...L(),[B.id]:+Y.toFixed(2)}),z[B.id]=Y,N());let ut=at<3?`${Ul[at+1]} is ${Z.show(B.medals[at])}`:"";return{text:`${ow[at]} ${Z.show(Y)}${mt&&it?"  NEW BEST":""}`.trim(),more:`${B.name}. ${at?`${Ul[at]} medal. `:""}${ut}`,secs:2.4,tone:at?1040:520,medal:at,fresh:at>Ct}}let k=()=>{D=null,U=null,S()};return{events:f,stop:k,get target(){return D?{x:D.route[C][0],z:D.route[C][1],name:C===D.route.length-1?"Finish":`Gate ${C+1}`}:null},get line(){if(D){let B=[...D.medals].reverse().find(Y=>I<=Y);return`\u23F1\uFE0F ${vp(I)}   Gate ${C+1} of ${D.route.length}${B?`   ${Ul[D.medals.indexOf(B)+1]} ${vp(B)}`:""}`}if(U){let B=U.medals.find(Y=>H<Y);return`\u{1F300} ${Math.round(H)} points${B?`   ${Ul[U.medals.indexOf(B)+1]} ${B}`:"   Gold!"}`}return""},table:()=>f.map(B=>{let Y=z[B.id],it=Fl(B,Y),Z=Mp[B.kind];return{...B,icon:Z.icon,word:Z.word,medal:it,best:Y?Z.show(Y):"",want:it<3?`${Ul[it+1]}: ${Z.show(B.medals[it])}`:"Gold won"}}),won:()=>f.filter(B=>Fl(B,z[B.id])).length,record(B,Y){let it=f.find(mt=>mt.id===B);return V(it,Y)},update(B,Y,it){if(it)return null;let Z=f.find(At=>At.kind==="trial"&&Math.hypot(B.x-At.px,B.z-At.pz)<4.2)||null,mt=Z&&Z!==J;if(J=Z,mt)return D=Z,C=0,I=0,U=null,S(),{text:Z.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(D){I+=Y;let[At,te]=D.route[C];if(Math.hypot(B.x-At,B.z-te)<i+1){if(C++,C<D.route.length)return S(),{tone:700+C*20};let Wt=D,ie=I;return k(),V(Wt,ie)}return I>D.medals[0]*1.6+8?(k(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let at=Math.hypot(B.x,B.z),Ct=(Math.atan2(B.x,B.z)+l*2)%l,ut=f.find(At=>At.kind==="drift"&&Math.abs(at-At.r)<i+6&&((Ct-At.from)%l+l)%l<At.to-At.from)||null;if(ut&&!U)return U=ut,H=0,{text:"DRIFT ZONE",more:"Stay sideways to the end",secs:1,tone:880};if(U&&ut===U)B.drifting&&!B.air&&(H+=Math.abs(Math.sin(Rt(B.lead,-1.2,1.2)))*Math.hypot(B.vx,B.vz)*Y*10);else if(U){let At=U,te=H;if(U=null,te>20)return V(At,te)}return null}}}var yx=3.4,cw=26,vx=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],Qi={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},hw={"Apex Annie":58,"Dusty Miles":53.5,"Backfire Bob":49},Sp=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=se(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),bp=(n,t,e)=>[[Ft(1.5,.18,.06),16774088,0,e,n],[Ft(1.5,.18,.06),16726576,0,e,-t]],uw=[()=>he([[Ft(1.8,.62,4),16777215,0,.72],[Ft(1.6,.58,2.2),1778224,0,1.3,-.35],[Ft(1.5,.12,1.8),16777215,0,1.62,-.4],...bp(2.02,2.02,.78),...Sp(.82,1.25)]),()=>he([[Ft(1.95,1.75,4.6),16777215,0,1.4],[Ft(1.75,.62,.1),1778224,0,1.75,2.3],[Ft(1.99,.5,1),1778224,0,1.75,1.35],...bp(2.33,2.33,.8),...Sp(.86,1.5)]),()=>he([[Ft(1.9,.6,4.9),16777215,0,.85],[Ft(1.7,.75,1.6),1778224,0,1.45,.45],[Ft(1.6,.12,1.4),16777215,0,1.86,.4],[Ft(1.5,.1,1.9),2764602,0,1.17,-1.4],...bp(2.47,2.47,.9),...Sp(.86,1.55)])];function Mx(n,t,e){let i=Math.PI*2,s=(C,I)=>[Math.sin(C)*I,Math.cos(C)*I],r=(C,I,U)=>{let H=Math.ceil(Math.abs(U-I)*C/3);return Array.from({length:H},(J,z)=>s(I+(U-I)*z/H,C))},o=(C,I,U)=>{let H=Math.ceil(Math.abs(U-I)/3);return Array.from({length:H},(J,z)=>s(C,I+(U-I)*z/H))};function a(C){let I=C.length,U=V=>C[(V+I)%I],H=C.map((V,k)=>{let[B,Y]=U(k-1),[it,Z]=U(k+1),mt=Math.hypot(it-B,Z-Y)||1;return[V[0]-(Z-Y)/mt*yx,V[1]+(it-B)/mt*yx]});for(let V=0;V<3;V++)H=H.map((k,B)=>{let Y=[0,0];for(let it=-3;it<=3;it++){let Z=H[(B+it+I)%I];Y[0]+=Z[0]/7,Y[1]+=Z[1]/7}return Y});let J=H.map((V,k)=>Math.hypot(H[(k+1)%I][0]-V[0],H[(k+1)%I][1]-V[1])||.01),z=H.map((V,k)=>Math.atan2(H[(k+1)%I][0]-V[0],H[(k+1)%I][1]-V[1])),N=z.map((V,k)=>Math.abs(Ie(z[(k+I-2)%I],z[(k+2)%I]))/(J[k]*4));return{pts:H,len:J,h:z,bend:N,N:I}}let l=t.spokes,c=[];for(let C of t.rings)c.push(a(r(C,0,i)),a(r(C,i,0)));l.forEach((C,I)=>{let U=l[I+1]??l[0]+i,H=[...o(C,0,t.ring),...r(t.ring,C,U),...o(U,t.ring,0)];c.push(a(H),a([...H].reverse()))});let h=t.random,u=new sn,d=21,f=uw.map(C=>{let I=new Zi(C(),Wn,d/3);return I.castShadow=!0,I.frustumCulled=!1,n.add(I),I}),g=Array.from({length:d},(C,I)=>{let U=I%3,H=Math.floor(I/3),J=c[I%c.length];return f[U].setColorAt(H,new Et(vx[Math.floor(h()*vx.length)])),{kind:U,slot:H,road:J,at:h()*J.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],stuck:0,side:9}}),_=e.map((C,I)=>({rival:C,road:c[I*2%c.length],at:(I+.5)/3*c[I*2%c.length].N,v:0,top:24+I*2,x:0,z:0,h:0,size:1,knock:[0,0],stuck:0,side:9,calm:0,near:0})),m=[...g,..._],x=(C,I)=>{for(;I>0;){let U=Math.floor(C.at)%C.road.N,H=(1-C.at%1)*C.road.len[U];if(I<H){C.at+=I/C.road.len[U];break}I-=H,C.at=Math.floor(C.at)+1,C.at>=C.road.N&&(C.at-=C.road.N)}};function M(C){let{pts:I,h:U,N:H}=C.road,J=Math.floor(C.at)%H,z=C.at%1,N=I[J],V=I[(J+1)%H];C.x=Ce(N[0],V[0],z)+C.knock[0],C.z=Ce(N[1],V[1],z)+C.knock[1],C.h=U[J]+Ie(U[J],U[(J+1)%H])*z}for(let C of m)M(C);let w=(C,I)=>{let U=Math.floor(C.at),H=99;for(let J=0;J<14;J++)H=Math.min(H,Math.sqrt(I/Math.max(1e-4,C.road.bend[(U+J)%C.road.N])+J*3*14));return H},y=null,T=null,v=4,p=new Re;{let C=(H,J)=>Object.assign(new Te({color:new Et(16761375).multiplyScalar(J),transparent:H<1,opacity:H,depthWrite:H>=1,side:De}),{userData:{own:!0}}),I=new ne(new Vn(6.4,.26,8,40),C(1,1.6)),U=new ne(new Hn(.7,.7,70,8,1,!0),C(.22,1.4));I.position.y=1.6,U.position.y=35,p.add(I,U),p.visible=!1,n.add(p)}function S(C){let{road:I}=C,U=[],H=Math.floor(C.at),J=0;for(;U.length<Qi.rings;)J+=I.len[H%I.N],H++,J>=Qi.length*(U.length+1)/Qi.rings&&U.push({x:I.pts[H%I.N][0],z:I.pts[H%I.N][1],h:I.h[H%I.N],after:J});for(let z of U)z.after=J-z.after;y={c:C,count:3,clock:0,route:U,next:0,left:J,mine:J},L(),T={text:`DUEL: ${C.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let L=()=>{let C=y.route[y.next];p.position.set(C.x,0,C.z),p.rotation.y=C.h,p.visible=!0};function A(C){y=null,p.visible=!1,v=Qi.rest,T=C||T}function D(C,I,U){let H=y?.c===C&&y.count<=0,J=Math.sin(C.h),z=Math.cos(C.h);if(H)return Math.min(w(C,52),hw[C.rival.name]*(1-Rt((y.mine-y.left)/1400,-.05,.07)));let N=Math.min(C.top,w(C,9));if(y?.c===C)return Math.min(w(C,30),Math.max(N,Math.min(38,U)));let V=!1;for(let k of[...m,{x:I.x,z:I.z,v:U,h:I.h,me:!0}]){if(k===C||k.size<.5)continue;let B=k.x-C.x,Y=k.z-C.z,it=B*J+Y*z;if(it<0||it>cw||Math.abs(B*z-Y*J)>2.3)continue;let Z=Math.cos(Ie(C.h,k.h));!k.me&&Z<.4||(N=Math.min(N,Math.max(0,k.v*Z)+Math.max(0,it-8)*.9),k.me&&it<12&&U<3&&(V=!0))}return C.blocked=V,N}return{solids:(C,I)=>m.filter(U=>U.size>.9&&Math.abs(U.x-C)<14&&Math.abs(U.z-I)<14).map(U=>({x:U.x,z:U.z,r:1.15,car:U})),bump(C,I,U){C.knock[0]=Rt(C.knock[0]-I*.9,-2,2),C.knock[1]=Rt(C.knock[1]-U*.9,-2,2),C.calm||(C.v*=.7),C.calm=2},get target(){if(!y)return null;let{x:C,z:I}=y.route[y.next];return{x:C,z:I,name:y.next===Qi.rings-1?"Finish":`Ring ${y.next+1}`}},get line(){if(!y)return"";if(y.count>0)return`\u{1F3C1} Duel with ${y.c.rival.name}`;let C=Math.round(y.left-y.mine);return`\u{1F3C1} ${Math.round(y.mine)} m to go, ${C<0?"behind":"ahead"} by ${Math.abs(C)} m`},get busy(){return!!y||v>Qi.rest-3},get duel(){return y},cars:g,cruisers:_,get dots(){return e[0].car.visible?_.map(C=>({x:C.x,z:C.z,paint:C.rival.paint})):[]},get heard(){return m.filter(C=>C.size>.5)},stop:()=>{y&&A({text:"",more:"Duel called off",tone:300})},summon(C,I){let U=_[C],H=0,J=1e9;return U.road.pts.forEach((z,N)=>{let V=(z[0]-I.x)**2+(z[1]-I.z)**2;V<J&&(J=V,H=N)}),U.at=H,M(U),v=0,U},update(C,I,U){let H=Math.hypot(C.vx,C.vz),J=Math.sin(C.h),z=Math.cos(C.h),N=!1;for(let k of m){let B=k.x-C.x,Y=k.z-C.z;if(Math.abs(B)>20||Math.abs(Y)>20||k.size<.9){k.side=9;continue}let it=B*J+Y*z,Z=Math.abs(B*z-Y*J);k.side>0&&k.side<9&&it<=0&&Z<3.5&&Z>1.9&&!k.calm&&H>27&&H-k.v*Math.cos(Ie(C.h,k.h))>14&&(N=!0),k.side=it>0?Math.min(8,it):0,it<0&&(k.side=-1)}if(y){let k=y,B=Math.ceil(k.count);if(gate=k.route[k.next],off=Math.hypot(C.x-gate.x,C.z-gate.z),k.mine=off+gate.after,k.count>0)k.count-=I,k.count<=0?T={text:"GO",secs:.8,tone:990}:Math.ceil(k.count)<B&&(T={text:String(Math.ceil(k.count)),secs:.8,tone:440});else{k.clock+=I;let Y=k.c.rival.name;off<Qi.reach&&k.next<Qi.rings-1?(k.next++,L(),T={tone:700+k.next*60}):off<Qi.reach?A({text:"YOU WIN!",more:`You beat ${Y} by ${Math.max(1,Math.round(k.left))} m`,secs:2.2,tone:1040,won:!0}):k.left<=0?A({text:`${Y.toUpperCase()} WINS`,more:`You were ${Math.round(k.mine)} m away. Catch them again for another go.`,secs:2.2,tone:330}):(off>700||k.clock>90)&&A({text:"",more:`${Y} drove off`,tone:300})}}else if(U){v=Math.max(0,v-I);for(let k of _){let B=Math.hypot(k.x-C.x,k.z-C.z);if(k.near=!v&&k.size>.9&&B<Qi.near&&H>9&&Math.abs(Ie(k.h,C.h))<1?k.near+I:0,k.near>Qi.wait){k.near=0,S(k);break}}}let V=T;return T=null,V||(N?{near:!0}:null)},frame(C,I,U,H,J){let z=Math.hypot(C.vx,C.vz);for(let N of m){let V=U(N)&&!(H&&N.slot>3),k=Math.hypot(N.x-C.x,N.z-C.z);V&&N.size<.05&&k<60&&I||(N.size=Rt(N.size+(V?1:-1)*I*3,0,1));let B=D(N,C,z),Y=y?.c===N&&y.count<=0;N.calm=Math.max(0,(N.calm||0)-I);let it=N.calm&&!Y?Math.min(B,3):B;N.push=Rt((it-N.v)*3,-24,Y?19:6),N.v=Math.max(0,N.v+N.push*I),x(N,N.v*I),Y&&(y.left-=N.v*I);for(let ut of[0,1])N.knock[ut]*=Math.exp(-I*.9);let Z=N.h;if(M(N),N.turn=I?Ie(Z,N.h)/I:0,N.blocked&&k<14?(N.stuck+=I,N.stuck>1.6&&(N.stuck=-5,J())):N.stuck>0?N.stuck=0:N.stuck=Math.min(0,N.stuck+I),!N.rival){u.position.set(N.x,0,N.z),u.rotation.set(0,N.h,0),u.scale.setScalar(Math.max(.001,N.size)),u.updateMatrix(),f[N.kind].setMatrixAt(N.slot,u.matrix);continue}let{car:mt}=N.rival,at=mt.userData;mt.visible=N.size>.02,mt.position.set(N.x,0,N.z),mt.scale.setScalar(Math.max(.02,N.size)),mt.rotation.set(0,N.h,0),N.rival.v=N.v,at.body.rotation.z=Rt(N.v*N.turn/42,-1,1)*.085,at.body.rotation.x=-Rt(N.push/36,-1,1)*.065;let Ct=N.push<-7;at.halo.visible=Ct,at.brake.emissiveIntensity=Ct?3.4:2;for(let ut of at.wheels)ut.spin.rotation.x+=N.v*I/.52,ut.front&&(ut.hub.rotation.y=Rt(N.turn*.5,-.4,.4));for(let ut of at.flames)ut.visible=Y&&N.push>5,ut.visible&&ut.scale.set(1,1,.7+Math.random()*.5)}for(let N of f)N.instanceMatrix.needsUpdate=!0;p.children[0].rotation.y+=I*.8}}}var vs=520,xi=300,Mr=7,Ol=160,Vs=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),Bl={roam:{names:["woods","desert","highlands"],sky:()=>Ye.desert,seed:"free-roam",save:"",rings:[xi],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...Ye.coast,peak:Ye.volcano.peak}),seed:"isles",save:"-isles",rings:[xi,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:Ye.coast.sea.color}},Xu=16761375,$u=Math.PI*2/3,fw={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[37,30,26]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[41,33,28]}],zones:[0,1,2].map(n=>[n*$u+.38,n*$u+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[47,38,33]}],zones:[0,1,2].map(n=>[n*$u+.38,n*$u+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]}},dw=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),zl=(n,t)=>Math.floor(dw(n,t)/(Math.PI*2/3))%3;function pw(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of Vs){let a=Rt(t*Math.sin(o)+e*Math.cos(o),0,xi),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var mw=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=Vs[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),Bn={len:16,width:10,high:3,soft:2.5};function gw(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>Bn.len+Bn.soft||a>Bn.width/2+Bn.soft)continue;let l=o<=Bn.len?o/Bn.len:1-(o-Bn.len)/Bn.soft;return Bn.high*l*Rt((Bn.width/2+Bn.soft-a)/Bn.soft,0,1)}return 0}function Sx(n,t,e="roam",i=()=>{},s=[]){yp(n,t);let r=Bl[e]||Bl.roam,o=r.names,a=mw(r),l=r.save,c=(K,ct)=>pw(r.rings,K,ct),h=(K,ct)=>gw(a,K,ct),u=Vs[r.lake.region]+r.lake.turn,d={x:Math.sin(u)*r.lake.far,z:Math.cos(u)*r.lake.far,r:r.lake.r},f=new Re,g=new Re;f.add(g),n.add(f);let _=gn(Fn(r.seed)),m=r.sky(),x=_p(m,gn(5));n.add(x),n.fog=new Ur(m.fog,.0023);let M=K=>Object.assign(K,{userData:{own:!0}}),w=(K,ct,nt=!1)=>{let xt=new ne(K,ct);return xt.receiveShadow=nt,f.add(xt),xt},y=(K,ct,nt,xt)=>{let Tt=new _e;return Tt.setAttribute("position",new Yt(K,3)),Tt.setAttribute("color",new Yt(ct,3)),nt&&Tt.setAttribute("uv",new Yt(nt,2)),Tt.computeVertexNormals(),w(Tt,M(new Jn({vertexColors:!0,side:De,map:xt||null})),!0)};{let K=[],ct=[],nt=o.map(Ut=>new Et(Ye[Ut].ground)),xt=new Et,Tt=180,Mt=[0,40,90,150,220,290,360,440,530,r.sea?560:720],G=Ut=>{let Gt=(Ut/(Math.PI*2/3)%3+3)%3,yt=Math.floor(Gt),oe=Gt-yt;return xt.copy(nt[yt]),oe<.06?xt.lerp(nt[(yt+2)%3],.5-oe/.12):oe>.94&&xt.lerp(nt[(yt+1)%3],.5-(1-oe)/.12),[xt.r,xt.g,xt.b]},Kt=(Ut,Gt)=>[Math.sin(Ut)*Gt,-.02,Math.cos(Ut)*Gt];for(let Ut=0;Ut<Tt;Ut++){let Gt=Ut/Tt*Math.PI*2,yt=(Ut+1)/Tt*Math.PI*2;for(let oe=0;oe<Mt.length-1;oe++)for(let[qt,Jt]of[[Gt,Mt[oe]],[yt,Mt[oe+1]],[yt,Mt[oe]],[Gt,Mt[oe]],[Gt,Mt[oe+1]],[yt,Mt[oe+1]]])K.push(...Kt(qt,Jt)),ct.push(...G(qt))}if(y(K,ct),r.sea){let Ut=w(new ur(3e3,40),M(new kr({color:r.sea,specular:16771520,shininess:38})));Ut.rotation.x=-Math.PI/2,Ut.position.y=-1.2}}let T=(K,ct,nt,xt,Tt)=>{let Mt=[],G=[],Kt=[],Ut=new Et(xt),Gt=0;for(let yt=0;yt<K.length-1;yt++){let[oe,qt]=K[yt],[Jt,O]=K[yt+1],R=Math.hypot(Jt-oe,O-qt),et=(O-qt)/R*ct,St=-(Jt-oe)/R*ct;for(let[_t,Pt,Lt,dt]of[[oe+et,qt+St,0,Gt],[oe-et,qt-St,1,Gt],[Jt-et,O-St,1,Gt+R],[oe+et,qt+St,0,Gt],[Jt-et,O-St,1,Gt+R],[Jt+et,O+St,0,Gt+R]])Mt.push(_t,nt,Pt),G.push(Ut.r,Ut.g,Ut.b),Kt.push(Lt,dt/16);Gt+=R}y(Mt,G,Kt,Tt)},v=r.rings.map(K=>Array.from({length:145},(ct,nt)=>[Math.sin(nt/144*Math.PI*2)*K,Math.cos(nt/144*Math.PI*2)*K])),p=[...v,...Vs.map(K=>[[0,0],[Math.sin(K)*xi,Math.cos(K)*xi]])];p.forEach((K,ct)=>{if(T(K,Mr,.02+ct*.002,5858432,Gs),ct>=v.length)for(let nt=14;nt<xi-14;nt+=9){let[xt,Tt]=K[1],Mt=nt/xi,G=(nt+4)/xi;T([[xt*Mt,Tt*Mt],[xt*G,Tt*G]],.16,.05,16774872)}});for(let K of v)T(K,.16,.05,16774872);let S=w(new ur(d.r,48),M(new pi({color:r.lake.color||Ye[r.lake.place].patch,roughness:.15,metalness:.4})),!0);S.rotation.x=-Math.PI/2,S.position.set(d.x,.04,d.z);let L=new Map,A=new Map,D=new sn,C=(K,ct,nt)=>Math.floor(K/nt)+","+Math.floor(ct/nt),I=(K,ct,nt)=>{let xt=(nt===g?"x":"w")+C(K,ct,Ol);if(!L.has(xt)){let Tt=new Re;Tt.userData={x:(Math.floor(K/Ol)+.5)*Ol,z:(Math.floor(ct/Ol)+.5)*Ol},nt.add(Tt),L.set(xt,Tt)}return L.get(xt)},U=(K,ct,{parent:nt=f,shadow:xt=!1,material:Tt=Wn}={})=>{let Mt=new Map;for(let G of ct){let Kt=I(G.x,G.z,nt);Mt.has(Kt)||Mt.set(Kt,[]),Mt.get(Kt).push(G)}for(let[G,Kt]of Mt){let Ut=new Zi(K,Tt,Kt.length);Kt.forEach((Gt,yt)=>{D.position.set(Gt.x,0,Gt.z),D.rotation.set(0,Gt.rot||0,0),D.scale.setScalar(Gt.sc||1),D.updateMatrix(),Ut.setMatrixAt(yt,D.matrix)}),Ut.castShadow=xt,Ut.computeBoundingSphere(),G.add(Ut)}},H=o.map(()=>[[],[],[],[]]),J=o.map(K=>Ye[K].thick),z=(K,ct)=>a.some(nt=>Math.hypot(K-nt.x-Math.sin(nt.dir)*24,ct-nt.z-Math.cos(nt.dir)*24)<52);for(let K=-vs;K<vs;K+=21)for(let ct=-vs;ct<vs;ct+=21){let nt=K+_()*17,xt=ct+_()*17,Tt=Math.hypot(nt,xt),Mt=_(),G=.7+_()*.7,Kt=_()*7;if(Tt>vs-8||Tt<36||c(nt,xt).d<Mr+7||Math.hypot(nt-d.x,xt-d.z)<d.r+5||z(nt,xt)||Mt<.3)continue;let Ut=zl(nt,xt),Gt=Mt<.55?3:Mt<.72?0:Mt<.88?1:2;if(H[Ut][Gt].push({x:nt,z:xt,sc:G,rot:Kt}),Gt===3)continue;let yt=C(nt,xt,20);A.has(yt)||A.set(yt,[]),A.get(yt).push({x:nt,z:xt,r:J[Ut][Gt]*G})}o.forEach((K,ct)=>{let[nt,xt,Tt,Mt,G]=ku[K](),Kt=H[ct][3].filter(Gt=>Math.hypot(Gt.x,Gt.z)<xi),Ut=H[ct][3].filter(Gt=>Math.hypot(Gt.x,Gt.z)>=xi);for(let Gt of Kt){let yt=C(Gt.x,Gt.z,20);A.has(yt)||A.set(yt,[]),A.get(yt).push({x:Gt.x,z:Gt.z,r:J[ct][0]*Gt.sc})}U(nt,[...H[ct][0],...Kt],{shadow:!0}),U(nt,Ut,{parent:g}),U(xt,H[ct][1],{shadow:!0}),U(Tt,H[ct][2]),Mt&&U(Mt,H[ct][1],{material:ys}),G&&U(G,H[ct][2],{material:ys})});let N=Array.from({length:360},(K,ct)=>({x:Math.sin(ct/360*Math.PI*2)*(vs+2),z:Math.cos(ct/360*Math.PI*2)*(vs+2),rot:ct/360*Math.PI*2}));U(he([[Ft(.4,1.4,.4),14689836,0,.7],[Ft(9,.2,.1),16250094,0,1]]),N);for(let K of a){let ct=Bn.width+Bn.soft*2,nt=Bn.len+Bn.soft,xt=new di(ct,nt,Math.round(ct/1.25),Math.round(nt/1.25)).toNonIndexed(),Tt=xt.attributes.position,Mt=[];for(let G=0;G<Tt.count;G++){let Kt=Tt.getX(G),Ut=Tt.getY(G)+nt/2,Gt=K.x+Math.sin(K.dir)*Ut+Math.cos(K.dir)*Kt,yt=K.z+Math.cos(K.dir)*Ut-Math.sin(K.dir)*Kt;Tt.setXYZ(G,Gt,h(Gt,yt)+.06,yt);let oe=new Et(Math.abs(Kt)>Bn.width/2||Ut>Bn.len?16742938:4033535);Mt.push(oe.r,oe.g,oe.b)}xt.setAttribute("color",new Yt(Mt,3)),xt.computeVertexNormals(),w(xt,M(new Jn({vertexColors:!0,side:De})),!0)}let V=Vs.map((K,ct)=>{let nt=new Re,xt=185;for(let Mt of[-Mr-1.2,Mr+1.2]){let G=new ne(new yn(.6,8,.6),Zr);G.position.set(Mt,4,0),nt.add(G)}let Tt=ea("SPEED TRAP",Mr*2+3,2.2,"#11141d","#ffd21f");return Tt.position.y=8,Tt.material.side=De,nt.add(Tt),nt.position.set(Math.sin(K)*xt,0,Math.cos(K)*xt),nt.rotation.y=K+Math.PI,f.add(nt),{k:ct,a:K,far:xt}}),k=new Set((vt.get("wheels"+l)||[]).filter(K=>Number.isInteger(K))),B=[];for(let[K,ct]of Vs.entries()){B.push([Math.sin(ct)*80,Math.cos(ct)*80,1.3],[Math.sin(ct)*265,Math.cos(ct)*265,1.3]);let nt=ct+Math.PI/3;B.push([Math.sin(nt)*xi,Math.cos(nt)*xi,1.3]);let xt=a[K*r.ramps.length];B.push([xt.x+Math.sin(xt.dir)*30,xt.z+Math.cos(xt.dir)*30,3.6])}for(B.push([d.x,d.z,1.3]);B.length<24;){let K=_()*Math.PI*2,ct=90+_()*(vs-140),nt=Math.sin(K)*ct,xt=Math.cos(K)*ct;c(nt,xt).d>25&&!z(nt,xt)&&!(A.get(C(nt,xt,20))||[]).some(Tt=>Math.hypot(Tt.x-nt,Tt.z-xt)<Tt.r+4)&&B.push([nt,xt,1.3])}o.forEach((K,ct)=>{let nt=Hu[K]();for(let xt=0;xt<200;xt++){let Tt=Vs[ct]+(_()-.5)*1.7,Mt=70+_()*190,G=Math.sin(Tt)*Mt,Kt=Math.cos(Tt)*Mt,Ut=c(G,Kt),Gt=Ut.d>24&&!z(G,Kt)&&Math.hypot(G-d.x,Kt-d.z)>d.r+14&&!B.some(([qt,Jt])=>Math.hypot(qt-G,Jt-Kt)<18);for(let qt=-1;qt<=1&&Gt;qt++)for(let Jt=-1;Jt<=1;Jt++)(A.get(C(G+qt*20,Kt+Jt*20,20))||[]).some(O=>Math.hypot(O.x-G,O.z-Kt)<9+O.r)&&(Gt=!1);if(!Gt&&xt<199)continue;let yt=[{x:G,z:Kt,rot:Math.atan2(Ut.x-G,Ut.z-Kt)}];U(nt.solid,yt,{shadow:!0}),nt.glow&&U(nt.glow,yt,{material:ys});let oe=C(G,Kt,20);A.has(oe)||A.set(oe,[]),A.get(oe).push({x:G,z:Kt,r:5});break}});let Y=new Hn(.35,.35,30,8,1,!0),it=he([[new Vn(.8,.22,8,20),Xu],[new Gn(.22,8,6),Xu],...[0,1,2,3,4].map(K=>{let ct=K/5*Math.PI*2,nt=Ft(.14,.75,.14);return nt.rotateZ(ct),[nt,Xu,-Math.sin(ct)*.38,Math.cos(ct)*.38]})]),Z=M(new Te({color:new Et(1.8,1.8,1.8),vertexColors:!0})),mt=M(new Te({color:Xu,transparent:!0,opacity:.22,depthWrite:!1,blending:Kn,side:De})),at=B.map(([K,ct,nt],xt)=>{let Tt=new Re,Mt=new ne(it.clone(),Z),G=new ne(Y,mt);return Mt.position.y=nt,G.position.y=nt+17,Tt.add(Mt,G),Tt.position.set(K,0,ct),Tt.visible=!k.has(xt),f.add(Tt),{n:xt,x:K,y:nt,z:ct,group:Tt,spinner:Mt}});it.dispose();let Ct=(K,ct,nt)=>{if(Math.hypot(K,ct)>vs-12||z(K,ct))return!1;for(let xt=-1;xt<=1;xt++)for(let Tt=-1;Tt<=1;Tt++)if((A.get(C(K+xt*20,ct+Tt*20,20))||[]).some(Mt=>Math.hypot(Mt.x-K,Mt.z-ct)<Mt.r+nt))return!1;return!0},ut=_x(f,{...fw[Bl[e]?e:"roam"],id:Bl[e]?e:"roam",ring:xi,half:Mr,spokes:Vs,free:Ct,pave:T,steel:Zr,save:l,random:gn(Fn(r.seed+" events")),traps:V,ramp:a[0],driftMedals:[120,260,400],jumpMedals:[35,50,65]}),At=Mx(f,{rings:r.rings,ring:xi,spokes:Vs,random:gn(Fn(r.seed+" traffic"))},s),te={pos:new $,t:new $(0,0,1),r:new $(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},Wt={...m},ie=new Et,me=0,ht=null,wt=null,It=0,Ht=null;return{id:Bl[e]?e:"roam",roam:!0,S:[te],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:Wt,biomeName:o[0],placeAt:K=>o[zl(K.x,K.z)],world:f,sky:x,extra:g,wheels:at,found:k,roads:p,lake:d,edge:vs,heightAt:h,events:ut,traffic:At,count:()=>`${k.size}/${at.length} wheels, ${ut.won()}/${ut.events.length} events`,surface(K){me=zl(K.x,K.z);let ct=Math.hypot(K.x-d.x,K.z-d.z)<d.r,nt=Ye[o[me]];te.patch=ct||c(K.x,K.z).d>Mr+.5&&Math.hypot(K.x,K.z)>18,Wt.grip=ct?r.lake.grip:nt.patchName==="ice"?4.2:nt.grip,Wt.patchName=ct?r.lake.word:nt.patchName==="ice"?"snow":nt.patchName,Wt.dust=nt.dust},near(K,ct){let nt=[],xt=Math.floor(K/20),Tt=Math.floor(ct/20);for(let Mt=-1;Mt<=1;Mt++)for(let G=-1;G<=1;G++){let Kt=A.get(`${xt+Mt},${Tt+G}`);Kt&&nt.push(...Kt)}return nt.push(...At.solids(K,ct)),nt},nearestRoad:(K,ct)=>c(K,ct),update(K,ct){let nt=ut.update(K,ct,At.busy),xt=At.update(K,ct,!ut.line);nt=nt||xt;for(let Mt of at)!k.has(Mt.n)&&Math.hypot(Mt.x-K.x,Mt.z-K.z)<3.2&&Math.abs(K.y+1-Mt.y)<3&&(k.add(Mt.n),vt.set("wheels"+l,[...k]),Mt.group.visible=!1,nt={text:k.size===at.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${k.size}/${at.length}`,secs:2,tone:880});let Tt=Math.round(Math.hypot(K.vx,K.vz)*3.6);for(let Mt of V){let G=K.x*Math.sin(Mt.a)+K.z*Math.cos(Mt.a),Kt=Math.abs(K.x*Math.cos(Mt.a)-K.z*Math.sin(Mt.a));if(ht&&Kt<Mr+1&&(ht[Mt.k]-Mt.far)*(G-Mt.far)<0&&Tt>40){let Ut=vt.get("trap"+l+Mt.k)||0;Tt>Ut&&vt.set("trap"+l+Mt.k,Tt),nt=ut.record("trap"+Mt.k,Tt)}}if(ht=V.map(Mt=>K.x*Math.sin(Mt.a)+K.z*Math.cos(Mt.a)),K.air&&!wt&&(wt={x:K.x,z:K.z,t:0}),wt&&K.air&&(wt.t+=ct),wt&&!K.air){let Mt=Math.round(Math.hypot(K.x-wt.x,K.z-wt.z));if(wt.t>.45&&Mt>=5){let G=vt.get("jump"+l)||0;Mt>G&&vt.set("jump"+l,Mt),nt=ut.record("jump",Mt)}wt=null}return nt},moved(){ht=null,wt=null,ut.stop(),At.stop()},frame(K,ct,nt,xt,Tt){At.frame(K,ct,()=>!nt&&!ut.target,xt,Tt),It+=ct;let Mt=Ye[o[zl(K.x,K.z)]].air;Mt!==Ht&&(Ht=Mt,i(Mt));for(let G of at)G.spinner.rotation.y=It*2+G.n;for(let G of L.values())G.visible=Math.hypot(G.userData.x-K.x,G.userData.z-K.z)<430;n.fog.color.lerp(ie.set(Ye[o[zl(K.x,K.z)]].fog),Math.min(1,ct*1.5))}}}var xw="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",bx=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>xw[n%32]).join(""),Ep=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,wp=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],kl="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?s?|practice-[a-z0-9]{1,8}",YR=new RegExp(`^(?:roam|roam-isles|${kl})$`);var Jr=40,_w=.045;function Ex(n,t,e){let i=new Map,s=new $;function r(l){let c=document.createElement("div"),h=document.createElement("i"),u=document.createElement("span");c.className="tag",c.append(h,u),e.append(c);let d=new Float32Array(Jr*12),f=new Float32Array(Jr*16),g=[];for(let M=0;M<Jr-1;M++)for(let w of[0,2]){let y=M*4+w;g.push(y,y+1,y+5,y,y+5,y+4)}let _=new _e;_.setIndex(g),_.setAttribute("position",new We(d,3)),_.setAttribute("color",new We(f,4));let m=new ne(_,new Te({vertexColors:!0,transparent:!0,depthWrite:!1,side:De,fog:!1}));m.frustumCulled=!1,n.add(m);let x={tag:c,dot:h,text:u,ribbon:m,geo:_,pos:d,col:f,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let u=l.trail.at(-1);u&&Math.hypot(u.x-c.x,u.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=_w,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>Jr-1&&l.trail.shift());let d=[...l.trail,c],f=new Et(c.colour);for(let g=0;g<Jr;g++){let _=d[Math.max(0,g-(Jr-d.length))],m=Rt((g-(Jr-d.length))/d.length,0,1),x=2.2,M=_.x-Math.sin(_.h)*x,w=_.z-Math.cos(_.h)*x,y=.3+m*.55,T=Math.cos(_.h)*y,v=-Math.sin(_.h)*y;l.pos.set([M-T,_.y+.75,w-v,M+T,_.y+.75,w+v,M,_.y+.45,w,M,_.y+1.15,w],g*12);for(let p=0;p<4;p++)l.col.set([f.r,f.g,f.b,m*.8],(g*4+p)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let d of i.keys())l.some(f=>f.id===d)||o(d);if(!l.length)return;t.updateMatrixWorld();let u=Math.tan(t.fov*Math.PI/360);for(let d of l){let f=i.get(d.id)||r(d.id);a(f,d,h),s.set(d.x,d.y+2.7,d.z).applyMatrix4(t.matrixWorldInverse);let g=s.z>-1,_=Math.max(1,Math.abs(s.z)),m=s.x/(_*u*t.aspect),x=g?-1:s.y/(_*u),M=g?"\u25BC ":m<-.92?"\u25C0 ":m>.92?"\u25B6 ":"";m=Rt(m,-.86,.86),x=Rt(x,-.62,.7),f.tag.style.transform=`translate(-50%,-100%) translate(${((m+1)/2*innerWidth).toFixed(1)}px,${((1-x)/2*innerHeight).toFixed(1)}px)`;let w=Math.hypot(d.x-c.x,d.z-c.z),y=`${M}${d.name} ${w<100?Math.round(w):Math.round(w/10)*10} m`;y!==f.said&&(f.said=y,f.text.textContent=y),f.dot.style.background=d.colour,f.tag.style.opacity=w<9&&!M?.35:1}}}}var wx="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Tx=280,Ws={go:.15,side:.25,turn:.06,high:.3};function Tp(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(Tx,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),u=n[Math.floor(h)],d=n[Math.min(n.length-1,Math.floor(h)+1)],f=h%1,g=Ce(u[0],d[0],f),_=Ce(u[1],d[1],f),m=Ce(u[2],d[2],f),x=u[3]+Ie(u[3],d[3])*f,M=1/0,w=o;for(let D=Math.max(0,o-10);D<=Math.min(i.length-1,o+45);D++){let C=(i[D].pos.x-g)**2+(i[D].pos.z-m)**2;C<M&&(M=C,w=D)}o=w;let y=i[o],T=g-y.pos.x,v=m-y.pos.z,p=T*y.r.x+v*y.r.z,S=Rt(Math.round(((o-s)*rn+T*y.t.x+v*y.t.z-a)/Ws.go),0,255);a+=S*Ws.go;let L=_-y.pos.y-On(y,p)-(T*y.t.x+v*y.t.z)*yw(i,o),A=S*65536+Rt(Math.round(p/Ws.side)+32,0,63)*1024+Rt(Math.round(Ie(Math.atan2(y.t.x,y.t.z),x)/Ws.turn)+16,0,31)*32+Rt(Math.round(L/Ws.high),0,31);for(let D of[262144,4096,64,1])l+=wx[Math.floor(A/D)%64]}return l}var yw=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/rn:0;function Ap(n,t,e){if(n.length%4||n.length<40||n.length>Tx*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,u)=>h*64+wx.indexOf(u),0);o+=Math.floor(c/65536)*Ws.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*Ws.side,turn:(Math.floor(c/32)%32-16)*Ws.turn,high:c%32*Ws.high})}let a=(l,c,h)=>{let[u,d,f,g]=[c-1,c,c+1,c+2].map(_=>r[Rt(_,0,r.length-1)][l]);return d+.5*h*(f-u+h*(2*u-5*d+4*f-g+h*(3*(d-f)+g-u)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),u=Math.floor(h),d=h-u,f=Rt(s+a("gone",u,d)/rn,0,i.length-1.001),g=Math.floor(f),_=f-g,m=i[g],x=i[g+1],M=Rt(a("side",u,d),-8,8),w=Math.atan2(m.t.x,m.t.z),y=T=>Ce(m.pos[T]+m.r[T]*M,x.pos[T]+x.r[T]*M,_);return[y("x"),Ce(m.pos.y,x.pos.y,_)+On(m,M)+Math.max(0,Ce(r[u].high,r[u+1].high,d)),y("z"),w+Ie(w,Math.atan2(x.t.x,x.t.z))*_+Ce(r[u].turn,r[u+1].turn,d)]})}var vw=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = min( outgoingLight, vec3( 1.5 ) );
#include <opaque_fragment>`)},Zu=n=>Object.assign(new ll(n),{onBeforeCompile:vw}),Mw=(n,t)=>new Te({color:new Et(n).multiplyScalar(t)}),Ax=Zu({color:857638,metalness:.7,roughness:.06,clearcoat:1}),qu=Zu({color:14278374,metalness:1,roughness:.18}),Sw=new pi({color:1316379,metalness:.2,roughness:.6}),bw=new pi({color:1052948,roughness:.85}),Ew=Mw(16773583,2.3),ww=new pi({color:14100014,roughness:.4});function Yu(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],u=Iu.clamp((t-r)/(a-r),0,1),d=a-r,f=(l-s)/Math.max(.001,a-i)*d,g=(h-o)/Math.max(.001,c-r)*d,_=u*u,m=_*u;return(2*m-3*_+1)*o+(m-2*_+u)*f+(-2*m+3*_)*l+(m-_)*g}}var Pe=-2.16,cn=2.3,Px={Comet:{width:[[Pe,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[cn,.8]],shoulder:[[Pe,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[cn,.47]],deck:[[Pe,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[cn,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Pe,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[cn,.96]],shoulder:[[Pe,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[cn,.72]],deck:[[Pe,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[cn,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Pe,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[cn,.6]],shoulder:[[Pe,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[cn,.4]],deck:[[Pe,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[cn,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Pe,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[cn,1]],shoulder:[[Pe,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[cn,.8]],deck:[[Pe,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[cn,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Pe,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[cn,.72]],shoulder:[[Pe,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[cn,.52]],deck:[[Pe,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[cn,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9}},Tw=n=>({width:Yu(n.width),shoulder:Yu(n.shoulder),deck:Yu(n.deck)}),Sr=.46,Hl=[[1.36,.99],[-1.32,1.05]];function Aw(n){let t=.32;for(let[e]of Hl){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,Sr+Math.sqrt(s*s-i*i)))}return t}function Rw({width:n,shoulder:t,deck:e},i){let s=n(i),r=Aw(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function ia(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((u,d)=>{for(let f=e;f<=i;f++)r.push(n[d][f][0]*c,n[d][f][1],u)});for(let u=0;u<t.length-1;u++)if(s((t[u]+t[u+1])/2))for(let d=0;d<a-1;d++){let f=h+u*a+d,g=f+1,_=f+a,m=_+1;c>0?o.push(f,g,_,g,m,_):o.push(f,_,g,g,_,m)}}let l=new _e;return l.setAttribute("position",new Yt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function Rx(n,t,e){let i=new fi([...n.map(([r,o])=>new pt(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new pt(-r,o))]),s=new zr(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function Cx(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new Fe().compose(new $(i,s,r),new Bi().setFromEuler(new bi(o,a,l)),new $(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,vr(e)]))}}}var Me=(n,t,e)=>new yn(n,t,e),Xs=(n,t,e=16,i=n)=>new Hn(n,i,t,e),Cw={};function Iw(n){let t=Px[n],e=Tw(t),{width:i,deck:s}=e,r=Cx(),o=[];for(let v=0;v<=72;v++)o.push(Pe+(cn-Pe)*v/72);let a=o.map(v=>Rw(e,v));r.add("trim",ia(a,o,0,3)),r.add("paint",ia(a,o,3,9)),r.add("paint",Rx(a[0],Pe,!1)),r.add("paint",Rx(a.at(-1),cn,!0));let l=Yu(t.roof),c=[];for(let v=0;v<=40;v++)c.push(t.from+(t.front-t.from)*v/40);let h=c.map(v=>{let p=l(v),S=s(v)-.02,L=Math.max(0,p-S),A=Math.min(1,L/.5);return[[.86-.06*A,S],[.84-.26*A,S+L*.9],[(.84-.26*A)*.86,S+L*.975],[0,S+L]]});r.add("glass",ia(h,c,0,1)),r.add("paint",ia(h,c,1,2));let u=t.front-.72;r.add("paint",ia(h,c,2,3,v=>v>t.glassTail&&v<u)),r.add("glass",ia(h,c,2,3,v=>v<=t.glassTail||v>=u));for(let v of[-1,1]){let p=Math.max(t.glassTail+.1,-.62),S=s(p);r.add("paint",Me(.05,l(p)-S,.11),v*.71,(l(p)+S)/2-.02,p,0,0,v*.42);for(let L of[-.62,.62])r.add("trim",Me(.012,.42,.018),v*(i(L)+.003),.66,L,0,0,v*-.04);r.add("chrome",Me(.03,.03,.16),v*(i(-.42)+.005),.78,-.42)}let d=i(2.2),f=s(cn)-.43;if(r.add("trim",Me(d*1.85,.05,.24),0,.29,2.2),r.add("trim",Me(d*1.1,.1+f*.7,.05),0,.38+f*.3,2.31),n==="Badger"||n==="Thumper"){r.add("trim",Me(d*1.8,.2,.04),0,s(cn)-.13,2.3);for(let v of n==="Badger"?[-.62,.62]:[-.76,-.5,.5,.76])r.add("chrome",Xs(.115,.05,18),v,s(cn)-.13,2.32,Math.PI/2),r.add("head",Xs(.09,.05,18),v,s(cn)-.13,2.335,Math.PI/2);for(let v of[-.2,-.13,-.06])r.add("chrome",Me(.74,.014,.03),0,s(cn)+v,2.325)}else if(n==="Wisp")r.add("head",Me(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let v of[-.54,.54])r.add("trim",Me(.56,.04,.24),v*d/.85,s(2.04)+.012,2.04,.36,v>0?.14:-.14),r.add("head",Me(.46,.045,.085),v*d/.85,s(2.07)+.032,2.07,.36,v>0?.14:-.14);for(let v of[-1,1]){if(r.add("trim",Me(.12,.1,1.5),v*1,.33,0),n==="Comet"||n==="Arrow")for(let L=0;L<3;L++)r.add("trim",Me(.05,.035,.5),v*(i(-.9)-.06+L*.012),.56+L*.085,-.9,.12);let p=s(t.front-.28)+.1,S=i(t.front-.28);r.add("trim",Me(.2,.035,.05),v*(S-.14),p-.03,t.front-.28),r.add("paint",Me(.14,.085,.1),v*S,p,t.front-.28,0,v*.2)}let g=i(Pe),_=s(Pe)-.16;if(r.add("trim",Me(g*1.8,.26,.05),0,_-.02,Pe-.015),n==="Badger")for(let v of[-1,1])for(let p of[0,.15])r.add("brake",Xs(.075,.05,16),v*(g-.2),_-.08+p,Pe-.04,Math.PI/2);else if(n==="Thumper")for(let v of[-1,1])for(let p=0;p<3;p++)r.add("brake",Me(.15,.16,.04),v*(g-.2-p*.2),_,Pe-.045);else{if(r.add("brake",Me(g*1.67,.085,.04),0,_+.02,Pe-.045),n==="Comet")for(let v of[-.72,.72])r.add("brake",Me(.3,.05,.04),v,_-.08,Pe-.045);if(n==="Arrow")for(let v of[-1,1])r.add("brake",Xs(.07,.05,16),v*.62,_-.1,Pe-.04,Math.PI/2)}r.add("chrome",Me(.44,.12,.02),0,_-.085,Pe-.05),r.add("trim",Me(.34,.05,.02),0,_-.085,Pe-.055),r.add("trim",Me(1.7,.14,.3),0,.36,Pe+.08,-.25);for(let v of[-.24,0,.24])r.add("trim",Me(.035,.13,.36),v,.31,Pe);for(let v of[-.55,.55])r.add("chrome",Xs(.095,.2),v,.47,Pe-.04,Math.PI/2),r.add("trim",Xs(.068,.02),v,.47,Pe-.145,Math.PI/2);for(let[v,p]of Hl)for(let S of[-1,1])r.add("trim",Xs(.25,.04,20),S*(p+.08),Sr,v,0,0,Math.PI/2),r.add("caliper",Me(.07,.14,.2),S*(p+.125),Sr+.15,v);if(n==="Comet"){let v=new fi;v.moveTo(-.22,0),v.quadraticCurveTo(.02,.09,.22,.02),v.quadraticCurveTo(0,-.02,-.22,0);let p=new Ns(v,{depth:2.08,bevelEnabled:!1,curveSegments:6});p.translate(0,0,-1.04),p.rotateY(-Math.PI/2),r.add("paint",p,0,1.27,-1.93,-.08);for(let S of[-1,1])r.add("trim",Me(.05,.2,.46),S*1.05,1.3,-1.93),r.add("trim",Me(.07,.3,.16),S*.66,1.11,-1.89,-.2);for(let S=0;S<5;S++)r.add("trim",Me(.9,.03,.06),0,s(-1.34-S*.12)+.03,-1.34-S*.12)}else if(n==="Badger"){r.add("paint",Me(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",Me(1,.05,.09),0,1.57,.02);for(let p of[-.36,-.12,.12,.36])r.add("trim",Me(.19,.14,.09),p,1.65,.02),r.add("head",Me(.14,.09,.02),p,1.65,.07);for(let p of[-1,1])r.add("trim",Me(.36,.32,.04),p*1.02,.3,-1.92);let v=new Vn(.62,.055,6,16,Math.PI);v.rotateY(Math.PI/2);for(let[p]of Hl)for(let S of[-1,1])r.add("trim",v,S*(i(p)-.01),Sr-.02,p)}else if(n==="Thumper"){let v=(p,S,L)=>{for(let A of[-1,1])for(let D=0;D<16;D++){let C=p+(S-p)*D/16,I=p+(S-p)*(D+1)/16,U=L(C),H=L(I);r.add("trim",Me(.2,.012,Math.hypot(I-C,H-U)+.012),A*.2,(U+H)/2+.034,(C+I)/2,-Math.atan2(H-U,I-C))}};v(t.front,cn-.06,s),v(t.glassTail,u,p=>l(p)-.03),r.add("paint",Me(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",Me(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",Me(2,.07,.26),0,s(Pe)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",Me(1.7,.045,.3),0,1.16,-2,-.1);for(let v of[-1,1])r.add("paint",Me(.045,.32,.3),v*.84,1.02,-1.98,-.15),r.add("trim",Me(.03,.1,1.1),v*(i(1.36)-.02),.4,.55)}else{let v=new fi;v.moveTo(-.5,0),v.lineTo(.45,0),v.lineTo(-.4,.42),v.lineTo(-.55,.4);let p=new Ns(v,{depth:.05,bevelEnabled:!1});p.translate(0,0,-.025),p.rotateY(-Math.PI/2);for(let S of[-1,1])r.add("paint",p,S*.9,.96,-1.65),r.add("paint",Xs(.04,.75,12,.2),S*.42,1.02,-1.45,-Math.PI/2+.2)}let m=[[.27,-.2],[.4,-.22],[.455,-.17],[Sr,-.08],[Sr,.08],[.455,.17],[.4,.22],[.27,.2]].map(([v,p])=>new pt(v,p)),x=new ol(m,24);x.rotateZ(Math.PI/2);let M=Cx(),w=t.spokes,y=new Vn(.29,.035,8,24);y.rotateY(Math.PI/2);for(let v of[-1,1]){M.add("rim",y,v*.19);for(let p=0;p<w*2;p++){let S=(Math.floor(p/2)/w+(p%2?.2:-.2)/w)*Math.PI*2;M.add("rim",Me(.035,.27,.15/w+.006),v*.19,Math.cos(S)*.15,Math.sin(S)*.15,S)}M.add("rim",Xs(.085,.05,12),v*.2,0,0,0,0,Math.PI/2)}let T=(v,p)=>{let S=new fr(v,p,12,1,!0);return S.translate(0,p/2,0),S.rotateX(-Math.PI/2),S};return{lamp:_,body:r.merged(),tyre:x,rim:M.merged().rim,flameOuter:T(.2,2),flameInner:T(.11,1.1)}}var Lx=(n,t)=>new Te({color:new Et(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:Kn,depthWrite:!1,side:De}),Pw=Lx(16742942,1.8),Lw=Lx(4175103,2.6),Dw=new wi({map:ks(),color:16722462,transparent:!0,opacity:0,blending:Kn,depthWrite:!1});function Dx(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=Zu({color:t,metalness:.75,roughness:.24,envMap:qu.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var Ix=85,Nw=new Jn({vertexColors:!0});function Uw(n,t,e){let i={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462},s=[],r=new Et,o=(l,c,h=0,u=0,d=0,f=1)=>{let g=l.index?l.toNonIndexed():l.clone(),_=g.attributes.position.count,m=new Float32Array(_*3);r.set(c);for(let x=0;x<_;x++)r.toArray(m,x*3);g.deleteAttribute("uv"),g.scale(f,f,f),g.translate(h,u,d),g.setAttribute("color",new We(m,3)),s.push(g)};for(let[l,c]of Object.entries(n.body))i[l]!==void 0&&o(c,i[l],0,t.lift,0);for(let[l,c]of Hl)for(let h of[-1,1]){let u=[h*c,Sr*t.wheel,l,t.wheel];o(n.tyre,1052948,...u),o(n.rim,13225430,...u)}let a=new ne(vr(s),Nw);return a.castShadow=!0,a.visible=!1,s.forEach(l=>l.dispose()),a}function Rp(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?Ix-10:Ix);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function Nx(n,t){let e=n.userData;if(e.skin.color.set(t),e.far){e.far.geometry.dispose(),e.far.removeFromParent(),e.far=null,e.body.visible=!0;for(let i of e.wheels)i.hub.visible=!0}}function br(n=15659509,t=!1,e="Comet"){let i=Px[e],s=Cw[e]||=Iw(e),r=new Re,o=new Re;r.add(o);let a=new Re;a.position.y=i.lift,o.add(a),r.rotation.order="YXZ";let l=Zu({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),c=new pi({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),h={paint:l,trim:Sw,glass:Ax,chrome:qu,head:Ew,brake:c,caliper:ww};for(let[_,m]of Object.entries(s.body)){let x=new ne(m,h[_]);x.castShadow=_==="paint"||_==="trim",x.receiveShadow=_==="paint",a.add(x)}let u=[],d=[];for(let[_,m]of Hl)for(let x of[-1,1]){let M=new Re,w=new Re;M.position.set(x*m,Sr*i.wheel,_),M.scale.setScalar(i.wheel),M.add(w);let y=new ne(s.tyre,bw);y.castShadow=!0;let T=new ne(s.rim,qu);d.push(T),w.add(y,T),r.add(M),u.push({hub:M,spin:w,front:_>0})}let f=[];for(let _ of[-.55,.55]){let m=new Re;m.position.set(_,.47,Pe-.14),m.visible=!1,m.add(new ne(s.flameOuter,Pw),new ne(s.flameInner,Lw)),a.add(m),f.push(m)}let g=new zi(Dw.clone());if(g.position.set(0,s.lamp,Pe-.12),g.scale.set(2.6,.7,1),g.visible=!1,a.add(g),t){let _=new Te({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(m=>{m.isMesh&&(m.material=_,m.castShadow=m.receiveShadow=!1)})}return r.userData={makeFar:()=>Uw(s,i,l.color),body:o,wheels:u,rims:d,flames:f,halo:g,skin:l,brake:c,shiny:[l,Ax,qu]},r}var Ms={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}}},Gl={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},Cp={Bronze:1,Silver:2,Gold:3},Kr=()=>{let n=vt.get("tour");return n&&typeof n=="object"?n:{}},Ux=(n,t)=>{let e=Cp[n]||0;e>(vt.get("rank")||0)&&vt.set("rank",e);let i=Kr();t.startsWith("tour-")&&e>(i[t]||0)&&vt.set("tour",{...i,[t]:e})},Ip=n=>Object.keys(Cp).find(t=>Cp[t]===n)||"",Fw=()=>(vt.get("wheels")?.length||0)+(vt.get("wheels-isles")?.length||0),Pp=n=>{let t=Ms[n].need;if(!t)return!0;let e=Object.values(Kr());return Fw()>=t.wheels||t.medal&&(vt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},Fx=n=>{let t=Ms[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var Lp=[{name:"Apex Annie",medal:"Gold",body:"Arrow",paint:15906852,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",body:"Thumper",paint:10135480,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",body:"Badger",paint:13201727,top:50,corner:40,accel:13,lane:0}];function Ox(n){return Lp.map(t=>{let e=br(t.paint,!1,t.body);return n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function Bx(n,t){let{S:e,start:i,finish:s}=t;for(let r of n){let o=t.biome.slick?.5+t.biome.slick/2:1,a=e.map(l=>Math.min(r.top,Math.sqrt(r.corner*o/Math.max(Math.abs(l.curve),1e-4))));for(let l=a.length-2;l>=0;l--)a[l]=Math.min(a[l],Math.sqrt(a[l+1]**2+44*rn));a[i]=0;for(let l=i+1;l<a.length;l++)a[l]=Math.min(a[l],Math.sqrt(a[l-1]**2+2*r.accel*rn));r.times=new Array(e.length).fill(0);for(let l=i+1;l<e.length;l++)r.times[l]=r.times[l-1]+rn/Math.max(3,(a[l]+a[l-1])/2);r.finishTime=r.times[s],Ow(r,t,a,o)}}var Ju=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function Ow(n,t,e,i){let{S:s}=t,r=s.length,o=Ju(s.map((f,g)=>Rt(n.lane*(1-Math.min(1,n.times[g]/6)*.6)+f.curve*180,-5.5,5.5)),3);for(let f of t.hazards){let g=o[f.i]>=f.off?1:-1,_=3.2;if(Math.abs(o[f.i]-f.off)>_)continue;let m=Math.abs(f.off+g*_)<6?f.off+g*_:f.off-g*_;for(let x=-30;x<=22;x++){let M=f.i+x;if(M<0||M>=r)continue;let w=Rt(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[M]=Ce(o[M],m,w*w*(3-2*w))}}let a=s.map((f,g)=>[f.pos.x+f.r.x*o[g],f.pos.z+f.r.z*o[g]]),l=a.map((f,g)=>{let _=a[Math.min(g,r-2)],m=a[Math.min(g,r-2)+1];return Math.atan2(m[0]-_[0],m[1]-_[1])}),c=Ju(l.map((f,g)=>g?Ie(l[g-1],f)/rn:0),3),h=Ju(c.map((f,g)=>Math.sign(f)*.34*Rt((e[g]*e[g]*Math.abs(f)/(n.corner*i)-.62)/.3,0,1)),5),u=Ju(e.map((f,g)=>g<r-1?(e[g+1]**2-f*f)/(2*rn):0),2),d=[];for(let f=1;f<r-1;f++)s[f].lift-s[f+1].lift>1&&d.push({at:n.times[f],y:s[f].y,up:(s[f].y-s[f-1].y)/rn*e[f]});n.plan={line:o,h:l,bend:c,slip:h,push:u,v:e,jumps:d,pull:t.biome.gravity||30}}function Ku(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=Rt((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1;else{let u=(h.i-i)*rn,d=Math.sign(u)*Rt((Math.abs(u)-30)/1500,0,.06);h.clock+=e*(1-d*a)*(h.form||1),h.chasing=d*a<-.02;let f=0,g=h.plan.line[h.i];for(let _ of s?[c,...n]:[]){let m=_===c?_.side:_.plan.line[_.i]+_.dodge,x=g+h.dodge-m;_!==h&&Math.abs(h.i-_.i)*rn<5.5&&Math.abs(x)<2.7&&(f+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=Rt(h.dodge+(f?f*5:-h.dodge*.8)*e,-6-g,6-g)}ju(h,t)}}function ju(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=m=>Ce(m[s],m[s+1],c),c=Rt((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,u=n.car.userData;n.x=Ce(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Ce(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let d=Ce(r.y,o.lift<r.lift-1?r.y:o.y,c)+On(r,h),f=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/rn;n.air=!1;for(let m of a.jumps){let x=i-m.at,M=m.y+m.up*x-a.pull/2*x*x;x>0&&x<4&&M>d&&(d=M,f=(m.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,d,n.z);let g=a.h[s]+Ie(a.h[s],a.h[s+1])*c,_=l(a.bend);n.car.rotation.set(-Math.atan(f),g+n.slip,n.air?0:Math.atan(r.bank)),u.body.rotation.z=Rt(n.v*n.v*_/42,-1,1)*.085,u.body.rotation.x=-Rt(n.push/36,-1,1)*.065,n.braking=n.push<-7,u.brake.emissiveIntensity=n.braking?3.4:2,u.halo.visible=n.braking;for(let m of u.wheels)m.spin.rotation.x=i*40,m.front&&(m.hub.rotation.y=Rt(_*9-n.slip*1.1,-.5,.5))}var li=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"}],Vl={Relaxed:.93,Normal:1,Expert:1.05},zx=[10,7,5,3],jr="You",Dp=(n,t)=>({k:n,level:t,race:0,points:Object.fromEntries([jr,...Lp.map(e=>e.name)].map(e=>[e,0])),last:[]}),Qu=n=>`tour-${li[n.k].tracks[n.race]}${li[n.k].how||""}`,sa=n=>n.race>=li[n.k].tracks.length,Bw={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function kx(n,t){let[e,i]=Bw[t.medal],s=gn(Fn(`cup ${n.k} ${n.race} ${t.name}`))();return(e+(i-e)*s)*Vl[n.level]}function Hx(n,t){t.forEach((e,i)=>{n.points[e]+=zx[i]}),n.last=t,n.race++,vt.set("cupNow",sa(n)?null:n)}var Np=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:zx[n.last.indexOf(t)]||0})),Qr=()=>{let n=vt.get("cups");return n&&typeof n=="object"?n:{}};function Gx(n,t){let e=Qr(),i=li[n.k].name;t<(e[i]||9)&&vt.set("cups",{...e,[i]:t})}function tf(){let n=vt.get("cupNow"),t=n&&li[n.k]&&Vl[n.level]&&Dp(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||sa(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var Up={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function Vx(n){let t=Qr(),e=tf();return li.map((i,s)=>{let r=document.createElement("button"),o=document.createElement("strong"),a=document.createElement("span"),l=document.createElement("small");o.textContent=`${i.emoji} ${i.name}`,a.textContent=i.tracks.map(u=>`${(i.how==="s"?Yr(ai[u-1][1]):Ye[ai[u-1][1]]).emoji} ${ai[u-1][0]}`).join(", ");let c=t[i.name],h=c?`${Up[c]||""} Best: ${["1st","2nd","3rd","4th"][c-1]}`:`Win it for ${i.prize} paint`;return l.textContent=e?.k===s?`Continue: race ${e.race+1} of ${i.tracks.length}`:h,r.type="button",r.className="cuppick",r.append(o," ",a," ",l),r.onclick=()=>n(s),r})}var Wx=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],zw=[14723374,12174550,12154431];function Xx(n){let t=null,e=0,i=new $;function s(){t=new Re,Wx.slice(0,3).forEach(({x:o,h:a},l)=>{Qn(3.7,a,5.6,1778227,o,a/2,0,t),Qn(3.8,.12,5.7,zw[l],o,a-.04,0,t);let c=ea(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:u,car:d},f)=>{let{x:g,h:_,z:m=0}=Wx[f],x=new $(g,_+.02,m).applyAxisAngle(new $(0,1,0),c).add(t.position);u?h={x:x.x,y:x.y,z:x.z,h:c}:(d.position.copy(x),d.rotation.set(0,c,0),d.visible=!0,r(d.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var Wl=20,ef=["TV","Chase","Low","Above","Free"],$x=["roadside","low","roadside","above","front","roadside","chase","circle"],Zx=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],qx=10,Yx=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function Jx(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,u=0,d=0,f=0,g=new $,_=new $;function m(y,T,v){let p=Math.max(0,T),S=1/0;for(let L=p;L<=Math.min(t.n,v);L++){let A=t.S[L].pos,D=(A.x-y[0])**2+(A.z-y[2])**2;D<S&&(S=D,p=L)}return p}let x=(y,T=y.i)=>{let v=t.S[T];return(y.x-v.pos.x)*v.r.x+(y.z-v.pos.z)*v.r.z};function M(y){let T=n.position,v=m([T.x,0,T.z],y.i-10,y.i+10),p=t.S[v],S=x(T,v),L=S-Rt(S,-ue-.3,ue+.3);T.x-=p.r.x*L,T.z-=p.r.z*L,T.y=Math.max(T.y,p.y+On(p,S)+.5)}function w(y,T,v){h-=v;let p=c==="roadside"&&y.i>f&&Math.hypot(g.x-y.x,g.z-y.z)>46;if(h>0&&!p)return c;let S=L=>t.S.slice(y.i,y.i+L).some(A=>A.tunnel);if(c=$x[l++%$x.length],h=4.2+l*7%5*.4,u=y.h,c==="roadside"){let L=y.i+Math.round(Rt(T*1.5,24,88)/rn),A=l%4<2?1:-1,D=0,C=0;for(let I=0;I<24&&!C;I++){let U=L+(I>>1)*2,H=I%2?-A:A;!t.beside.some(([J,z,N])=>z===H&&Math.abs(J-U)<=N)&&!t.S.slice(Math.max(0,U-30),U+4).some(J=>J.lift)&&(D=U,C=H)}if(!C||D>t.n-3||S(D-y.i+14))c="low";else{let I=t.S[D],U=C*(ue+2.6);g.set(I.pos.x+I.r.x*U,I.pos.y+On(I,U)+1.8+l%3*.9,I.pos.z+I.r.z*U),f=D,h=7}}else(c==="above"||c==="circle")&&S(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/Wl)},load(y){({track:t,path:e,tape:i=null,hits:s=[]}=y),l=0,this.seek(0)},seek(y){r=Rt(y,0,this.length),a=0,h=0;let T=Math.floor(r*Wl);o=i?i[T][0]:m(e[T],0,t.n)},play(y){return this.paused?!1:r>=this.length?(a+=y)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+y*this.speed),!1)},pose(y,T){let v=Math.min(e.length-2,Math.floor(r*Wl)),p=Rt(r*Wl-v,0,1),S=N=>e[Rt(N,0,e.length-1)],[L,A,D,C]=[v-1,v,v+1,v+2].map(S),I=Math.hypot(D[0]-A[0],D[2]-A[2])>12;y.x=I?A[0]:Yx(L[0],A[0],D[0],C[0],p),y.z=I?A[2]:Yx(L[2],A[2],D[2],C[2],p),y.y=I?A[1]:Ce(A[1],D[1],p),y.h=A[3]+Ie(A[3],D[3])*p;let U=r>=this.length||I?0:Wl;if(y.vx=(D[0]-A[0])*U,y.vz=(D[2]-A[2])*U,y.vy=(D[1]-A[1])*U,!i)return y.i=o=m(A,o-2,o+12),y.drifting=y.air=!1,y.boost=y.steer=y.charge=0,null;let H=i[v],J=i[v+1]||H,z=N=>Ce(H[N],J[N],p);return y.i=H[0],y.drifting=!!H[1],y.boost=H[2],y.air=!!H[3],y.steer=z(4),y.charge=H[5],y.lead=z(6),T.roll=z(7),T.pitch=z(8),T.y=z(9),y.drifting&&(y.h-=y.steer*.2),H.slice(qx).map((N,V)=>z(qx+V))},hitsSoFar:()=>s.filter(y=>y.at<=r),film(y,T){let v=Math.hypot(y.vx,y.vz),p=n.aspect<1?1.35:1;u+=Ie(u,y.h)*(1-Math.exp(-7*T)),d+=T*.3;let S=(D,C,I)=>n.position.set(y.x+Math.sin(D)*C*p,y.y+I,y.z+Math.cos(D)*C*p),L=50;_.set(y.x,y.y+.8,y.z);let A=this.shot==="TV"?w(y,v,T):this.shot.toLowerCase();if(A==="roadside")n.position.copy(g),L=Rt(Math.atan(5.5*p/Math.max(4,g.distanceTo(_)))*115,12,62);else if(A==="chase")S(u+Math.PI,7.4,2.7),_.y+=.5,L=62;else if(A==="low")S(u+Math.PI*(x(y)>0?1.2:.8),5,.75),_.x+=Math.sin(y.h)*3,_.z+=Math.cos(y.h)*3,L=66;else if(A==="front")S(u+.35,6.4,1.3),L=56;else if(A==="above")S(u+Math.PI*.85,19,15),L=44;else if(A==="circle")S(d,9.5,2.6),L=52;else{let{yaw:D,up:C,far:I}=this.free,U=Math.cos(C)*I;n.position.set(y.x+Math.sin(D)*U,y.y+.7+Math.sin(C)*I,y.z+Math.cos(D)*U)}["chase","low","front","circle"].includes(A)&&M(y),n.lookAt(_),n.fov=L,n.updateProjectionMatrix()}}}async function Kx(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(f=>s.toBlob(f,"image/png"));if(!h)return"The photo could not be made.";let u=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[u]}))try{return await navigator.share({files:[u]}),""}catch(f){if(f.name==="AbortError")return""}let d=document.createElement("a");return d.href=URL.createObjectURL(h),d.download=e,d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),1e4),"Photo saved to your downloads."}var ra={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},jx=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,Qx=()=>Object.fromEntries(Object.entries(ra).map(([n,[,t]])=>[n,[...t]])),Ci=Qx();{let n=vt.get("keys");n&&Object.keys(ra).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>jx.test(e)))&&(Ci=Object.fromEntries(Object.keys(ra).map(t=>[t,n[t].slice(0,2)])))}var nf=n=>Object.keys(Ci).find(t=>Ci[t].includes(n));function t_(n,t){if(!jx.test(t))return!1;let e=Ci[n][0],i=nf(t);return i===n?Ci[n].sort((s,r)=>(r===t)-(s===t)):(i&&(Ci[i]=Ci[i].filter(s=>s!==t),Ci[i].length||(Ci[i]=[e])),Ci[n][0]=t),vt.set("keys",Ci),!0}function e_(){Ci=Qx(),vt.drop(n=>n==="keys")}var n_=null,i_=async()=>{try{n_=await navigator.keyboard?.getLayoutMap?.()}catch{}},Fp={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},kw=n=>(!Fp[n]||Fp[n].length===1&&!n.startsWith("Arrow"))&&n_?.get(n)?.toUpperCase()||Fp[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),ts=n=>[...new Set(Ci[n].map(kw))];var r_="BOOTSPRINT1.",to=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,sf=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},oa=(n,t,e=()=>!1)=>{let i={...sf(n)};for(let[s,r]of Object.entries(sf(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&to(r)&&(i[s]=to(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},Op=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),rf={tour:oa,stats:oa,eventWins:oa,cups:(n,t)=>oa(n,t,()=>!0),events:(n,t)=>oa(n,t,e=>e.startsWith("trial")),"events-isles":(n,t)=>oa(n,t,e=>e.startsWith("trial")),wheels:(n,t)=>Op(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),"wheels-isles":(n,t)=>Op(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),badges:(n,t)=>Op(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!to(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of["rank","jump","jump-isles",...[0,1,2].flatMap(t=>["trap"+t,"trap-isles"+t])])rf[n]=(t,e)=>to(e)?to(t)?Math.max(t,e):e:t;var Hw=new RegExp(`^(?:${kl})$`);async function o_(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var s_=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},Gw=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function a_(){let n={best:{}};for(let e in rf){let i=vt.get(e);i!==null&&(n[e]=i)}for(let e of vt.names())if(e.startsWith("best4.")&&!e.includes("practice")){let i=vt.get(e);to(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return r_+(typeof CompressionStream=="function"?"z"+s_(await o_(t,new CompressionStream("deflate-raw"))):"p"+s_(t))}async function l_(n){let t=new RegExp(`${r_.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=Gw(t[2]);if(t[1]==="z"&&(s=await o_(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=sf(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}for(let s in rf)if(e[s]!==void 0&&e[s]!==null){let r=rf[s](vt.get(s),e[s]);r!=null&&vt.set(s,r)}let i=0;for(let[s,r]of Object.entries(sf(e.best)).slice(0,1e3)){if(!Hw.test(s)||!Array.isArray(r)||!r.every(to)||r[0]<20||r.length>8)continue;let o=vt.get("best4."+s);o&&o.time<=r[0]||(vt.set("best4."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var ci=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),h_=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,ti=()=>h_(new Date),Vw=()=>{let n=new Date;return n.setDate(n.getDate()-1),h_(n)};function Bp(){let n=vt.get("streak");return n&&(n.day===ti()||n.day===Vw())?n.n|0:0}function u_(){let n=vt.get("streak");if(n?.day===ti())return n.n|0;let t=Bp()+1;return vt.set("streak",{day:ti(),n:t}),t}function f_(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function d_(n){let t=new RegExp(`^#race=(${kl}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function zp(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function p_(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var aa={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},c_=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function m_({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:u}){let d=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":""}`:" practice",f=[`\u{1F525} ${c_(l,"drift boost")}`,c?`\u{1F4A5} ${c_(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+d,`${i} ${e}`,`${aa[r||""]} ${ci(s)}, ${o} place`,a.map(g=>aa[g]).join(""),f.join("  "),u&&`Beat my time: ${u}`].filter(Boolean).join(`
`)}var __=n=>{let t=vt.get(n);return t&&typeof t=="object"?t:{}},la=__("stats"),af=__("goals"),ca=!1;function lf(){let n=ti();return af.day!==n&&(af={day:n,n:{},done:[]}),af}function xn(n,t=1){let e=lf();la[n]=(la[n]||0)+t,e.n[n]=(e.n[n]||0)+t,ca=!0}function Xl(n,t){let e=lf();t>(la[n]||0)&&(la[n]=t,ca=!0),t>(e.n[n]||0)&&(e.n[n]=t,ca=!0)}function qs(){!ca||qs.off||(ca=!1,vt.set("stats",la),vt.set("goals",af))}function kp(){ca=!1,qs.off=!0}var Ze=n=>la[n]||0,$s=n=>n===1?"":"s",g_=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${$s(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${$s(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${$s(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${$s(n)}`,[1,2]],["km",n=>`Drive ${n} km`,[6,9,15]],["roamKm",n=>`Drive ${n} km in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${$s(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${$s(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${$s(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${$s(n)} in free roam`,[1,2]],...Object.entries(Ye).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${$s(e)} in ${t.label}`,[1,2]])];function cf(){let n=lf(),t=gn(Fn("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[i,s,r]=g_[Math.floor(t()*g_.length)];e.some(o=>o[0]===i)||e.push([i,s,r[Math.floor(t()*r.length)]])}return e.map(([i,s,r],o)=>({text:s(r),n:r,have:Math.min(r,n.n[i]||0),done:n.done.includes(o)}))}function Hp(){let n=cf().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)lf().done.push(t.i),xn("stars");return n.length&&qs(),n}var eo=()=>Math.floor(Ze("stars")),Ww=()=>(vt.get("wheels")?.length||0)+(vt.get("wheels-isles")?.length||0),of=(n,t=1)=>Object.entries(Kr()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,x_=()=>Object.values(Qr()).filter(n=>n===1).length,Xw=[["\u{1F3C1}","First Finish","Finish a race",()=>Ze("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>Ze("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>Ze("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>Ze("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>Ze("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>Ze("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>Ze("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>Ze("passed"),100],["\u{1F680}","Flat Out","Reach 285 km/h",()=>Ze("top"),285],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>Ze("clean"),10],["\u{1F6E3}\uFE0F","Road Trip","Drive 500 km",()=>Ze("km"),500],["\u{1F949}","Medal Wall",`Win a medal on all ${ai.length} tracks`,()=>of(""),ai.length],["\u{1F947}","Golden",`Win gold on all ${ai.length} tracks`,()=>of("",3),ai.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>of("s$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>of("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",x_,1],["\u{1F451}","Clean Sweep",`Win all ${li.length} cups`,x_,li.length],["\u{1F6DE}","Explorer","Find all 48 gold wheels in the open maps",Ww,48],["\u{1F5FA}\uFE0F","Open Road","Win a medal in all 20 events in the open maps",()=>Object.keys(vt.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>Ze("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>Ze("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>Ze("duels"),10]],hf=()=>Xw.map(([n,t,e,i,s])=>({icon:n,name:t,how:e,n:s,have:Math.min(s,i()),won:i()>=s}));function Gp(){let n=vt.get("badges")||[],t=hf().filter(e=>e.won&&!n.includes(e.name));return t.length&&vt.set("badges",[...n,...t.map(e=>e.name)]),t}function y_(){vt.drop(e=>/^best4\.practice-/.test(e));let n=new Date;n.setDate(n.getDate()-14);let t=n.toISOString().slice(0,10);for(let e of vt.names())if(/^best4\.\d{4}-/.test(e)&&e.slice(6)<t){let i=vt.get(e);i?.path&&vt.set(e,{time:i.time,splits:i.splits})}}var $w={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},$l=[56,20,56],v_={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},qw=v_.rain.drops,Yw=120,Vp=30,Wp=1400;function M_(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(V,k)=>{let B=Math.random()*Math.PI*2,Y=4+Math.random()*7;i.set([Math.cos(B)*Y,Math.sin(B)*Y*.65,k],V*3)};for(let V=0;V<70;V++)r(V,-5-Math.random()*40);let o=new _e;o.setAttribute("position",new We(s,3));let a=new cr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new Or(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:Yw},()=>{let V=new zi(new wi({map:ks(),transparent:!0,depthWrite:!1}));return V.visible=!1,n.add(V),{m:V,life:0,max:1,v:new $,grow:0,alpha:1}}),h=new di(.38,1);h.rotateX(-Math.PI/2);let u=new Zi(h,new Te({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Wp);u.frustumCulled=!1,u.count=0,n.add(u);let d=[null,null],f=new sn,g=new $,_=new Float32Array(Vp*6),m=new _e;m.setAttribute("position",new We(_,3));let x=new Or(m,new cr({color:new Et(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:Kn}));x.frustumCulled=!1,n.add(x);let M=Array.from({length:Vp},()=>({p:new $,v:new $,life:0})),w=0,y=0,T=0,v=420,p=Float32Array.from({length:v*4},()=>Math.random()),S=new Float32Array(v*3),L=new _e;L.setAttribute("position",new We(S,3));let A=new Ls({map:ks(),transparent:!0,depthWrite:!1,opacity:.85}),D=new hr(L,A);D.frustumCulled=!1,D.visible=!1,n.add(D);let C=null,I=0,U=new Float32Array(qw*6),H=new _e;H.setAttribute("position",new We(U,3));let J=new Or(H,new cr({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));J.frustumCulled=!1,J.visible=!1,n.add(J);let z=null,N=(V,k)=>(V%k+k)%k;return{air(V){if(z=v_[V]||null,z&&J.material.color.set(z.color).multiplyScalar(z.bright),C=$w[V]||null,!C)return;let[k,B,,,Y,it]=C;A.color.set(k).multiplyScalar(it?2:1),A.size=B*2,A.blending=it?Kn:xr,A.needsUpdate=!0,L.setDrawRange(0,Y)},drift(V,k,B,Y){if(J.visible=!!z&&B,I+=V,J.visible){let{box:ut,up:At,speed:te,drift:Wt,tail:ie}=z,me=Math.floor(z.drops*(Y?.4:1)),ht=[k.x,k.y+At,k.z];H.setDrawRange(0,me*2);for(let wt=0;wt<me;wt++){let It=p[wt*2%p.length],Ht=p[(wt*2+1)%p.length],K=p[wt*3%p.length],ct=te*(1+It*.32),nt=[It*97*ut[0]/44+I*Wt[0],Ht*61*ut[1]/22-I*ct,K*83*ut[2]/44+I*Wt[1]];for(let xt=0;xt<3;xt++)nt[xt]=ht[xt]+N(nt[xt]-ht[xt],ut[xt])-ut[xt]/2;U.set([nt[0],nt[1],nt[2],nt[0]+ie[0],nt[1]+ie[1],nt[2]+ie[2]],wt*6)}H.attributes.position.needsUpdate=!0}if(D.visible=!!C&&B,!D.visible)return;let[,,it,Z,mt,,at=0]=C,Ct=[k.x,k.y+2,k.z];for(let ut=0;ut<mt;ut++){let At=p[ut*4],te=p[ut*4+1],Wt=p[ut*4+2],ie=.7+p[ut*4+3]*.6,me=[At*$l[0]+I*at*ie+Math.sin(I*ie+At*40)*Z,te*$l[1]-I*it*ie,Wt*$l[2]+Math.cos(I*ie*.8+Wt*40)*Z];for(let ht=0;ht<3;ht++)S[ut*3+ht]=Ct[ht]+N(me[ht]-Ct[ht],$l[ht])-$l[ht]/2}L.attributes.position.needsUpdate=!0},puff(V,k,B,Y,it=0,Z=1,mt=0,at=.7,Ct=2,ut=.6,At=.65){let te=c[w++%c.length];te.m.position.set(V,k,B),te.m.scale.setScalar(ut),te.m.material.color.set(Y),te.m.visible=!0,te.v.set(it,Z,mt),te.life=te.max=at,te.grow=Ct,te.alpha=At},mark(V,k,B,Y){g.set(k,B+.06,Y);let it=d[V];if(!it||it.distanceTo(g)>6){d[V]=g.clone();return}let Z=it.distanceTo(g);Z<.7||(f.position.copy(it).lerp(g,.5),f.lookAt(g),f.scale.set(1,1,Z*1.05),f.updateMatrix(),u.setMatrixAt(y++%Wp,f.matrix),u.count=Math.min(y,Wp),u.instanceMatrix.needsUpdate=!0,it.copy(g))},lift(){d[0]=d[1]=null},spark(V,k,B,Y,it){let Z=M[T++%Vp];Z.p.set(V,k,B),Z.v.set(Y+(Math.random()-.5)*9,2+Math.random()*5,it+(Math.random()-.5)*9),Z.life=.25+Math.random()*.3},clear(){c.forEach(V=>{V.life=0,V.m.visible=!1}),M.forEach(V=>V.life=0),y=u.count=0,this.lift()},streak(V,k,B){if(a.opacity=B,l.visible=B>.01,!!l.visible){for(let Y=0;Y<70;Y++){i[Y*3+2]+=k*V*1.4,i[Y*3+2]>-3&&r(Y,-35-Math.random()*10);let it=i[Y*3],Z=i[Y*3+1],mt=i[Y*3+2];s.set([it,Z,mt,it,Z,mt-k*.06],Y*6)}o.attributes.position.needsUpdate=!0}},update(V){for(let k of c)k.life<=0||(k.life-=V,k.m.position.addScaledVector(k.v,V),k.m.scale.addScalar(k.grow*V),k.m.material.opacity=Math.max(0,k.life/k.max)*k.alpha,k.m.visible=k.life>0);M.forEach((k,B)=>{k.life>0&&(k.life-=V,k.v.y-=22*V,k.p.addScaledVector(k.v,V));let Y=k.life>0?.025:0;_.set([k.p.x,k.p.y,k.p.z,k.p.x-k.v.x*Y,k.p.y-k.v.y*Y,k.p.z-k.v.z*Y],B*6)}),m.attributes.position.needsUpdate=!0}}}function S_(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,u=(f,g,_,m)=>{t.save(),t.translate(f,g),t.rotate(-_),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+m.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function d(f,g,_){let m=w=>i/2-(w-f.x)*h,x=w=>s/2-(w-f.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(m(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[w,y]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=w,t.strokeStyle=y;for(let T of c.roads)t.beginPath(),T.forEach(([v,p],S)=>S?t.lineTo(m(v),x(p)):t.moveTo(m(v),x(p))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(m(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let w of c.events.events){let y=m(w.px??w.x),T=x(w.pz??w.z);if(t.lineWidth=2.4,w.kind==="trial"&&y>-5&&y<i+5&&T>-5&&T<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(y,T,5,0,Math.PI*2),t.stroke()),w.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let v=0;v<=8;v++){let p=w.from+(w.to-w.from)*v/8;t.lineTo(m(Math.sin(p)*w.r),x(Math.cos(p)*w.r))}t.stroke()}}let M=c.events.target;M&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Rt(m(M.x),7,i-7),Rt(x(M.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let w of c.wheels)if(!c.found.has(w.n)){let y=Rt(m(w.x),5,i-5),T=Rt(x(w.z),5,s-5),v=y===m(w.x)&&T===x(w.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(y,T,v?3.6:2,0,Math.PI*2),t.fill()}for(let w of _)t.fillStyle="#"+w.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Rt(m(w.x),7,i-7),Rt(x(w.z),7,s-7),5,0,Math.PI*2),t.fill(),t.stroke();u(i/2,s/2,f.h,g)}return{load(f){if(c=f.roam?f:null,c)return;let g=f.S.slice(f.start,f.finish).map(S=>S.pos),_=g.map(S=>S.x),m=g.map(S=>S.z),x=Math.min(..._),M=Math.max(..._),w=Math.min(...m),y=Math.max(...m),T=Math.min((i-r*2)/Math.max(1,M-x),(s-r*2)/Math.max(1,y-w));a=S=>i/2-(S.x-(x+M)/2)*T,l=S=>s/2-(S.z-(w+y)/2)*T;let v=e.getContext("2d");v.setTransform(o,0,0,o,0,0),v.clearRect(0,0,i,s),v.lineJoin=v.lineCap="round";for(let[S,L]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])v.lineWidth=S,v.strokeStyle=L,v.beginPath(),g.forEach((A,D)=>D?v.lineTo(a(A),l(A)):v.moveTo(a(A),l(A))),v.stroke();let p=g.at(-1);v.fillStyle="#ffd21f",v.fillRect(a(p)-5,l(p)-3,10,6)},draw(f,g,_){if(c)return d(f,_,g);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let m of g)t.beginPath(),t.arc(a(m),l(m),4.5,0,Math.PI*2),t.fillStyle="#"+m.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();u(a(f),l(f),f.h,_)}}}var Ge,Ii,tc,Yl,Zl,Jl,Xp,$p,qp,Kl,Yp,Zp,Jp,Kp,jp,jl,Ql,uf,_i={muted:!!vt.get("muted"),volume:Rt(vt.get("volume")??.7,0,1)};function ff(n){Object.assign(_i,n),vt.set("muted",_i.muted),vt.set("volume",_i.volume),Ii&&(Ii.gain.value=_i.muted?0:_i.volume*1.4)}var zn=(n,t,...e)=>{let i=n==="gain"?Ge.createGain():Ge.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},ql=()=>{let n=Ge.createBufferSource();return n.buffer=tc,n.loop=!0,n.start(),n};function Qp(){if(Ge)return void(Ge.state==="suspended"&&Ge.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ge=new n,Ii=zn("gain",{}),Ii.connect(Ge.destination),ff({}),Jl=zn("lowpass",{frequency:600}),Xp=zn("gain",{gain:0}),Jl.connect(Xp).connect(Ii),Yl=Ge.createOscillator(),Yl.type="sawtooth",Yl.connect(Jl),Yl.start(),Zl=Ge.createOscillator(),Zl.type="square";let t=zn("gain",{gain:.35});Zl.connect(t).connect(Jl),Zl.start(),jl=Ge.createOscillator(),jl.type="sawtooth",Ql=zn("gain",{gain:0}),uf=Ge.createStereoPanner?.(),jl.connect(zn("lowpass",{frequency:900})).connect(Ql),(uf?Ql.connect(uf):Ql).connect(Ii),jl.start(),tc=Ge.createBuffer(1,Ge.sampleRate,Ge.sampleRate);let e=tc.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;$p=zn("bandpass",{frequency:1250,Q:14}),qp=zn("bandpass",{frequency:2100,Q:18}),Kl=zn("gain",{gain:0}),ql().connect($p).connect(Kl),ql().connect(qp).connect(Kl),Kl.connect(Ii),Yp=zn("gain",{gain:0}),ql().connect(zn("highpass",{frequency:2600})).connect(Yp).connect(Ii),Jp=zn("bandpass",{frequency:500,Q:.7}),Zp=zn("gain",{gain:0}),ql().connect(Jp).connect(Zp).connect(Ii),jp=zn("bandpass",{frequency:2400,Q:.4}),Kp=zn("gain",{gain:0}),ql().connect(jp).connect(Kp).connect(Ii)}var b_=()=>({ac:Ge,master:Ii,noise:tc,silent:_i.muted||!_i.volume});function hn(n,t=.15,e=.08){if(!Ge||_i.muted)return;let i=Ge.createOscillator(),s=zn("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,Ge.currentTime),s.gain.exponentialRampToValueAtTime(.001,Ge.currentTime+t),i.connect(s).connect(Ii),i.start(),i.stop(Ge.currentTime+t)}function E_(){if(!Ge||_i.muted)return;let n=Ge.currentTime,t=Ge.createBufferSource(),e=zn("bandpass",{Q:1.3}),i=zn("gain",{gain:0});t.buffer=tc,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Ii),t.start(n),t.stop(n+.95)}function df(n,t=99,e=0,i=0,s=0){if(!Ge)return;let r=Ge.currentTime,{gear:o,rpm:a}=Vu(i*3.6);jl.frequency.setTargetAtTime((50+a*128+o*6)*Rt(1+s/160,.75,1.3),r,.05),Ql.gain.setTargetAtTime(n?.085*Rt(1-t/38,0,1)**2:0,r,.06),uf?.pan.setTargetAtTime(Rt(e,-1,1)*.8,r,.06)}function w_(n,t){Ge&&(jp.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,Ge.currentTime,.1),Kp.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,Ge.currentTime,.15))}function pf(n,t=0,e=0,i=!1,s=!1){if(!Ge)return;n||df(!1);let r=Ge.currentTime,o=(h,u,d=.04)=>h.setTargetAtTime(u,r,d),{gear:a,rpm:l}=Vu(t*3.6),c=42+l*118+a*6+(i?22:0);o(Yl.frequency,c),o(Zl.frequency,c*.5),o(Jl.frequency,380+l*900),o(Xp.gain,n?.04+l*.02:0),o($p.frequency,1150+e*250+Math.random()*120),o(qp.frequency,2e3+Math.random()*220),o(Kl.gain,n?e*.5:0,.05),o(Yp.gain,n&&s?.07:0,.02),o(Jp.frequency,400+t*10),o(Zp.gain,n?i?.09:t*6e-4:0,.08)}var ec=[0,2,3,5,7,8,10],T_=[0,2,4,5,7,9,11],A_=[0,2,3,5,7,9,10],mf={woods:{bpm:124,key:45,scale:ec,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:A_,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:ec,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:T_,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:ec,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:T_,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:ec,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:A_,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:ec,chords:[0,6,3,4],warm:1,swing:.12}},Zw=n=>440*2**((n-69)/12);function nm(n,t,e){let i=(m,x)=>{let M=n.createGain();return M.gain.value=m,x&&M.connect(x),M},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(m,x,M,w,y,T,v,p=0,S=0,L=.006)=>{let A=n.createOscillator(),D=n.createBiquadFilter(),C=i(0);if(A.type=m,A.frequency.value=x,A.detune.value=S,D.type="lowpass",D.Q.value=1.2,D.frequency.automationRate="k-rate",D.frequency.setValueAtTime(T,M),D.frequency.exponentialRampToValueAtTime(Math.max(90,T*.35),M+w),C.gain.setValueAtTime(1e-4,M),C.gain.linearRampToValueAtTime(y,M+L),C.gain.setValueAtTime(y,M+Math.max(L,w*.55)),C.gain.exponentialRampToValueAtTime(1e-4,M+w),A.connect(D).connect(C).connect(v),p){let I=i(p,a);C.connect(I)}A.start(M),A.stop(M+w+.02)},u=(m,x,M,w,y)=>{let T=n.createBufferSource(),v=n.createBiquadFilter(),p=i(0);T.buffer=e,v.type=w,v.frequency.value=y,p.gain.setValueAtTime(M,m),p.gain.exponentialRampToValueAtTime(1e-4,m+x),T.connect(v).connect(p).connect(o),T.start(m,m*7.3%.5),T.stop(m+x+.02)},d=(m,x)=>{let M=n.createOscillator(),w=i(0);M.frequency.setValueAtTime(150,m),M.frequency.exponentialRampToValueAtTime(46,m+.11),w.gain.setValueAtTime(x,m),w.gain.exponentialRampToValueAtTime(1e-4,m+.24),M.connect(w).connect(o),M.start(m),M.stop(m+.26),r.gain.setValueAtTime(.5,m),r.gain.linearRampToValueAtTime(1,m+.2)},f=null,g="";function _(m){let x=gn(Fn("tune "+m)),M=()=>{let T=2+Math.floor(x()*4);return Array.from({length:16},(v,p)=>x()>(p%4===0?.85:p%2===0?.5:.14)?null:(T=Rt(T+Math.floor(x()*5)-2,0,9),T))},[w,y]=[M(),M()];f=[w,w,y,w],g=m,f.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(m,x,M,w,y){w!==g&&_(w);let T=mf[M]||mf.woods,v=60/T.bpm,p=m%16,S=Math.floor(m/16),L=T.chords[S%4];a.delayTime.setValueAtTime(v*.75,x),p%2&&(x+=T.swing*v/4);let A=(I,U=0)=>Zw(T.key+12*U+T.scale[(I%7+7)%7]+12*Math.floor(I/7)),D=[0,2,4,5,7,9,11];if(p===0)for(let I of[0,2,4])for(let U of[-7,7])h("sawtooth",A(L+I,1),x,v*3.95,.022,620*T.warm+y*700,r,0,U,.12);(y>.1||p%2===0)&&h("square",A(L+[0,2,4,7][f.picks[p]],2),x,v*.3,y>.1?.024:.016,(900+y*1500)*T.warm,r,.5),y>.1&&(p%2===0&&h("sawtooth",A(L,p%8===6?1:0),x,v*.42,.1,340+y*260,r),u(x,p%4===2?.09:.03,p%4===2?.05:.022,"highpass",8200)),y>.3&&(p%4===0&&d(x,.42),p%8===4&&(u(x,.15,.12,"bandpass",1900),u(x,.06,.06,"highpass",4200)),S%4===3&&p>12&&u(x,.08,.04+(p-12)*.02,"bandpass",1500));let C=f[S%4][p];if(y>.6&&C!==null&&S%8<4+(y>.85?4:0)){let I=A(L+D[C%7]%7+(C>6?7:0),2);h("triangle",I,x,v*.85,.06,2600,s,.45),h("sawtooth",I,x,v*.7,.014,1900*T.warm,s,.3,6)}},beat:m=>60/(mf[m]||mf.woods).bpm/4}}var no={volume:Rt(vt.get("music")??.5,0,1)},gf=null,xf=null,ha=null,tm=0,ua=0,em={place:"woods",seed:"",heat:0,muffled:!1};function im(n){no.volume=Rt(n,0,1),vt.set("music",no.volume),xf&&(xf.gain.value=no.volume*1.1)}function R_(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=b_();if(s){if(gf||(ha=s.createBiquadFilter(),ha.type="lowpass",ha.frequency.value=12e3,xf=s.createGain(),ha.connect(xf).connect(r),gf=nm(s,ha,o),im(no.volume)),em.muffled!==i&&ha.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),em.place!==n&&(tm=Math.ceil(tm/16)*16),em={place:n,seed:t,heat:e,muffled:i},a||!no.volume||document.hidden||s.state!=="running"){ua=0;return}for(ua<s.currentTime&&(ua=s.currentTime+.05);ua<s.currentTime+.2;)gf.step(tm++,ua,n,t,e),ua+=gf.beat(n)}}function C_(n){let t=vt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${ts("gas").join(" or ")} just before GO`,drift:`Tap ${ts("drift")[0]}${l?` or ${ts("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${ts("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,X("#tip").textContent=o?i[o]:"",X("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:u}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&u&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,vt.set("learned2",t))},hide:()=>r("")}}function I_(n,t){let e={};return function(){let s=[...navigator.getGamepads?.()||[]].find(Boolean);if(!s)return!1;let r=l=>(s.buttons[l]?.value||0)>.3,o=s.axes[0]||0,a={gas:r(7)||r(0),brake:r(6)||r(1),drift:r(2),left:r(14),right:r(15),axis:Math.abs(o)<.14?0:-Math.sign(o)*Math.min(1,(Math.abs(o)-.14)/.72)**1.25};a.axis!==(e.axis||0)&&(n.axis=a.axis,e.axis=a.axis),delete a.axis;for(let l in a)a[l]!==!!e[l]&&(n[l]=a[l],e[l]=a[l]);for(let[l,c]of[["ok",0],["reset",3],["nitro",4],["nitro",5],["pause",9]])r(c)&&!e[c]&&t(l),e[c]=r(c);return!0}}var fa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Pi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Jw=new Hr(-1,1,1,-1,0,1),sm=class extends _e{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}},Kw=new sm,Er=class{constructor(t){this._mesh=new ne(Kw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Jw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var _f=class extends Pi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Un?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=zs.clone(t.uniforms),this.material=new Un({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Er(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var nc=class extends Pi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},yf=class extends Pi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var vf=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new pt);this._width=i.width,this._height=i.height,e=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _f(fa),this.copyPass.material.blending=Us,this.timer=new pl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}nc!==void 0&&(o instanceof nc?i=!0:o instanceof yf&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Mf=class extends Pi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Et}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var P_={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var da=class n extends Pi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new pt(t.x,t.y):new pt(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(r,o,{type:An,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new _n(r,o,{type:An,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new _n(r,o,{type:An,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=P_;this.highPassUniforms=zs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Un({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new pt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=zs.clone(fa.uniforms),this.blendMaterial=new Un({uniforms:this.copyUniforms,vertexShader:fa.vertexShader,fragmentShader:fa.fragmentShader,premultipliedAlpha:!0,blending:Kn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new Te,this._fsQuad=new Er(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Un({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new pt(.5,.5)},direction:{value:new pt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Un({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};da.BlurDirectionX=new pt(1,0);da.BlurDirectionY=new pt(0,1);var ic={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Sf=class extends Pi{constructor(){super(),this.isOutputPass=!0,this.uniforms=zs.clone(ic.uniforms),this.material=new Xo({name:ic.name,uniforms:this.uniforms,vertexShader:ic.vertexShader,fragmentShader:ic.fragmentShader}),this._fsQuad=new Er(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},we.getTransfer(this._outputColorSpace)===Oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ml?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===yl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var rm=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],L_=n=>rm.filter(([t,e],i)=>!i||rm[i-1][0]!==t||Math.min(n,rm[i-1][1])!==Math.min(n,e));function D_(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var bf={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},io=["shadows","glow","shake","particles"];function N_(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function U_({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=y=>({level:y,...bf[y],shake:s}),o=vt.get("gfx"),a=o&&bf[o.level]&&io.every(y=>typeof o[y]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(io.map(y=>[y,o[y]]))}:r(N_()),h=null,u=()=>Math.floor(Date.now()/864e5),d=7,f=null;function g(){let y=L_(devicePixelRatio||1),T=vt.get("autogfx"),v=T&&u()-T.day<d?y.findIndex(([L,A])=>L===T.level&&A===T.sharp):-1,p=v>=0?v:y.findIndex(L=>L[0]===N_()),S=([L,A])=>Object.assign(c,r(L),{sharp:A});S(y[p]),f=v>=0&&T.settled?null:D_(y,p,(L,A)=>{S(L),vt.set("autogfx",{level:L[0],sharp:L[1],settled:A,day:u()}),M()})}a||g();let _=null,m=null;function x(){_=new vf(n,new _n(1,1,{type:An,samples:4}));let y=new da(new pt(256,256),.55,.4,1.75),T=y.materialHighPassFilter;T.fragmentShader=T.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),T.fragmentShader=T.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),_.addPass(new Mf(t,e)),_.addPass(y),_.addPass(new Sf)}function M(){let y=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(y),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!_&&x(),_&&(_.setPixelRatio(y),_.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",M),M();let w=()=>{l=!0,vt.set("gfx",Object.fromEntries(["level",...io].map(y=>[y,c[y]])))};return{settings:c,watch(y){h=y,y(c)},get chosen(){return l},get match(){return io.every(y=>y==="shake"||c[y]===bf[c.level][y])?c.level:""},pick(y){Object.assign(c,bf[y],{level:y}),w(),M()},toggle(y,T){c[y]=T,w(),M()},automatic(){l=!1,vt.set("gfx",null),vt.set("autogfx",null),g(),M()},report(y){return!l&&!!f?.report(y)},reflections(y){let T=new Fr,[v,p,S]=y.sky.map(N=>new Et(N)),L=new Et(y.ground),A=new Et,D=new Gn(20,32,24),C=D.attributes.position,I=[];for(let N=0;N<C.count;N++){let V=C.getY(N)/20;V<0?A.copy(L).multiplyScalar(.45):V<.25?A.lerpColors(S,p,V*4):A.lerpColors(p,v,Math.min(1,(V-.25)*2)),I.push(A.r,A.g,A.b)}D.setAttribute("color",new Yt(I,3)),T.add(new ne(D,new Te({vertexColors:!0,side:Tn})));let U=(N,V)=>new Te({color:new Et(N).multiplyScalar(V)}),H=new ne(new Gn(2.6,12,8),U(y.sun,6));H.position.set(8,6,16),T.add(H);for(let N of[-12,12]){let V=new ne(new yn(.5,1.6,22),U(16777215,2));V.position.set(N,9,0),T.add(V)}let J=new jo(n),z=J.fromScene(T,.02);return J.dispose(),T.traverse(N=>{N.geometry?.dispose(),N.material?.dispose()}),m?.dispose(),m=z,m.texture},render(){c.glow?_.render():n.render(t,e)}}}var Xe={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},om={roll:[95,11],pitch:[120,13],heave:[190,13]},tr;try{tr=new Uu({canvas:X("#game"),antialias:!0})}catch(n){throw X("#nogl").hidden=!1,n}tr.shadowMap.enabled=!0;tr.shadowMap.type=Gr;tr.toneMapping=Wr;tr.toneMappingExposure=1;Gs.anisotropy=tr.capabilities.getMaxAnisotropy();var Pn=new Fr,Se=new ii(62,1,.5,1600),fm=new hl(14478591,5591103,2.3);Pn.add(fm);Pn.add(new dl(16765600,.35));var ns=new fl(16763024,3.3);Object.assign(ns.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});ns.shadow.bias=-4e-4;ns.shadow.normalBias=.03;ns.shadow.radius=1.5;Pn.add(ns,ns.target);var un=U_({renderer:tr,scene:Pn,camera:Se,sun:ns}),In=matchMedia("(prefers-reduced-motion: reduce)").matches,Z_=S_(X("#map")),Qw=xx(X("#tach")),is=Ms[vt.get("car")]&&Pp(vt.get("car"))?vt.get("car"):"Comet",bn=br(16777215,!1,is);bn.rotation.order="YXZ";var J_=br(16777215,!0);Pn.add(bn,J_);var be=Ox(Pn),Je=M_(Pn,Se),Gi={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779},dm={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},pm=n=>li.find(t=>t.prize===n),K_=n=>!pm(n)||Qr()[pm(n).name]===1,js=Gi[vt.get("paint")]&&K_(vt.get("paint"))?vt.get("paint"):"White";bn.userData.skin.color.set(Gi[js]);var Ke={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},mm=1/3,ui=matchMedia("(pointer: coarse)").matches,Ar=C_(ui),tT=n=>{ui&&!In&&navigator.vibrate?.(n)},Es=vt.get("auto")??ui,Pf=vt.get("help")??!0,Ks=vt.get("brakeDrift")??!0,Di=d_(location.hash),Q=null,$t="menu",pc={boosts:0,crashes:0},E,oo,hc,Li,Ne=0,Ve=0,so=0,Lf=0,gm=0,bs=0,pa=null,Df=new $,kn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},ma=0,oc=0,ac=0,Rf=0,am=0,F_=0,Zs=0,lc=0,cc=0,uc=0,O_=0,j_=!1,le=null,mc=null,wr=new Map,eT=Ex(Pn,Se,X("#tags")),fc=()=>le?[]:be,Sa=()=>le?[...le.peers.values()].filter(n=>n.p&&n.k===Q.id):[],xm=0,yi=(n,t=1.4)=>{X("#msg").textContent=n,gm=t},vc=n=>"best4."+n;vt.drop(n=>/^best[23]?\./.test(n));var Q_=[-1.05,1.05];function wm(n){if(Q?.id===n)return;Q=n.startsWith("roam")?Sx(Pn,Q,n,e=>Je.air(e),be):mx(Pn,n,Q),Je.air({rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"}[Q.biome.storm]||Q.biome.air),Q.roam||Bx(be,Q);for(let e of be)e.car.visible=!Q.roam&&!le,e.car.scale.setScalar(1);document.body.classList.toggle("roam",!!Q.roam),Z_.load(Q),ns.color.set(Q.biome.light),fm.color.set(Q.biome.fill[0]),fm.groundColor.set(Q.biome.fill[1]),ns.intensity=3.3*(Q.biome.dim||1);let t=mc=un.reflections(Q.biome);for(let e of wr.values())Lm(e,t);for(let e of[bn,...be.map(i=>i.car)])for(let i of e.userData.shiny)i.envMap=t,i.envMapIntensity=.95,i.needsUpdate=!0;Zr.envMap=t,Zr.needsUpdate=!0,Q.wet&&(Q.wet.envMap=t,Q.wet.envMapIntensity=.8),ty(un.settings)}function ty({detail:n}){Q&&(Q.extra.visible=n);for(let t of[bn,...be.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}un.watch(ty);function Mc(n){let t=Q.S[n];E={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in kn)kn[e]=0;uc=0,Df.set(E.x-t.t.x*9,E.y+4.2,E.z-t.t.z*9),Zs=E.h,lc=0,ma=E.y,oc=ac=Rf=0}var Le=null,Of=Xx(Pn),hi=null;function nT(){let n=Di?.id===Q.id?Di.ghost:null,t=Object.keys(Ms)[n?.car],e=Object.keys(Gi)[n?.paint];hi&&(Pn.remove(hi.car),hi=null);let i=t&&e&&Ap(n.run,Di.time,Q);i&&(hi={path:i,colour:e,car:br(Gi[e],!0,t)},Pn.add(hi.car))}function Xn(n){Qp(),wm(n),Le&&n!==Qu(Le)&&(Le=null);for(let t of be)t.form=Le?kx(Le,t):1;Of.hide(),nT(),kf(),vm++,Li=Q.roam?null:vt.get(vc(n)),pc={boosts:0,crashes:0},X("#split").textContent="",oo=[],Am=[],Rm=[],hc=[],Ne=0,Ve=Q.roam?0:3,so=0,Lf=Q.start,pa=null,bs=0,Mc(Q.roam?0:Q.start-3),Je.clear(),Q.roam||Ku(be,Q,0),bc(),Qs=0;for(let t of be)Q.roam||(t.car.visible=!le),t.ahead=!1;$t="race",on(null),X("#where").textContent=Q.roam?"":(Le?`Race ${Le.race+1} of ${li[Le.k].tracks.length}: `:"")+Q.name+zf(Q),Q.roam?(Q.moved(),yi("Find the gold wheels",2.2)):yi("3",1),hn(440)}function ey(n,t,e){let{nitro:i}=E;Mc(0),Object.assign(E,{x:n,z:t,h:e,nitro:i}),Zs=e,Df.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),Q.moved(),Je.clear()}function Bf(){let{nitro:n,x:t,z:e}=E;if(Q.roam){let i=Q.nearestRoad(t,e);ey(i.x,i.z,i.h)}else Mc(Lf);E.nitro=n,hn(220),yi(Q.roam?"Back on the road":"Back to checkpoint")}var es=(n,t="")=>{E.boost=Math.max(E.boost,n),E.punch=1,t&&yi(t,.9),B_[t]&&xn(B_[t]),E_()},B_={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function Sc(){if(!($t!=="race"||Ve>0)){if(E.nitro<mm-.001){yi("DRIFT TO FILL NITRO",.7),hn(150,.08);return}E.nitro=Math.max(0,E.nitro-mm),Ar.learn("nitro"),es(Math.min(2.6,Math.max(0,E.boost)+1.3),"NITRO")}}function Ef(n){let t=E.charge;E.drifting=!1,E.charge=0,E.latch=0,!(!n||t<Xe.longDrift)&&(Ar.learn("drift"),pc.boosts++,t>2.4?es(1.7,"MEGA BOOST"):t>1.7?es(1.2,"SUPER BOOST"):es(.8,"BOOST"))}function bc(){for(let n of Q.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(Q.S[n.i].t.x,Q.S[n.i].t.z),0)}var Qs=0,ny=()=>1+(le?Sa().filter(n=>n.p[6]>E.i).length:be.filter(n=>n.i>E.i).length),_a=n=>n+(["th","st","nd","rd"][n]||"th");function iT(){if(le)return"";let n=be.filter(i=>i.i>E.i).sort((i,s)=>i.i-s.i)[0],t=n||[...be].sort((i,s)=>s.i-i.i)[0],e=Math.abs(t.clock-t.times[E.i]).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function lm(n,t,e,[i,s],r){kn[t]+=((e-kn[n])*i-kn[t]*(In?2*Math.sqrt(i):s))*r,kn[n]+=kn[t]*r}function iy(n,t,e){if(E.y>t+.25||E.air&&E.y+E.vy*n>t){E.air=!0,E.airTime+=n,E.vy-=(Q.biome.gravity||30)*n,E.y=Math.max(t,E.y+E.vy*n);return}if(E.air&&E.airTime>.25){if(un.settings.particles)for(let i=0;i<10;i++)Je.spark(E.x,E.y+.2,E.z,E.vx*.6,E.vz*.6);hn(90,.2),bs=.35,kn.yV-=Math.min(3.4,-E.vy*.22),kn.pitchV+=Math.min(.7,-E.vy*.05),Math.abs(Ie(E.h,e))<.25&&E.airTime>.45&&es(.6,"CLEAN LANDING")}E.air=!1,E.airTime=0,E.vy=Rt((t-E.y)/n,-20,15),E.y=t}function sy(n){lm("roll","rollV",Rt(E.latG/42,-1,1)*.085,om.roll,n),lm("pitch","pitchV",-Rt(E.longG/36,-1,1)*.065,om.pitch,n),lm("y","yV",E.air?.06:-Math.min(.05,Math.abs(E.longG)*.0012),om.heave,n)}function sT(n,t){let e=(r,o,a)=>{E.x+=r*a,E.z+=o*a;let l=E.vx*r+E.vz*o;if(l>=0)return;let c=Math.hypot(E.vx,E.vz);E.vx-=r*l,E.vz-=o*l;let h=Math.hypot(E.vx,E.vz),u=c*(1-Rt((-l-4)/80,0,.35));h>1&&h<u&&(E.vx*=u/h,E.vz*=u/h),(t||c>8)&&(E.h+=Math.sign(Ie(E.h,Math.atan2(h>1?E.vx:o,h>1?E.vz:-r)))*3*n),-l>9&&E.scrape<=0&&(hn(110,.12),bs=Math.min(.5,-l/40),E.scrape=.25)};for(let r of Q.near(E.x,E.z)){let o=E.x-r.x,a=E.z-r.z,l=Math.hypot(o,a),c=r.r+1.1;if(l<c&&l>.01&&E.y<2.5){let h=r.car?Math.sin(r.car.h)*r.car.v:0,u=r.car?Math.cos(r.car.h)*r.car.v:0;E.vx-=h,E.vz-=u,e(o/l,a/l,c-l),E.vx+=h,E.vz+=u,r.car&&Q.traffic.bump(r.car,o/l,a/l)}}let i=Math.hypot(E.x,E.z);i>Q.edge&&e(-E.x/i,-E.z/i,i-Q.edge),iy(n,Q.heightAt(E.x,E.z),Math.atan2(E.vx,E.vz)),sy(n);let s=Q.update(E,n);s?.near?es(.45,"NEAR MISS"):s&&(s.text&&yi(s.text,s.secs),s.more&&ya(s.more),hn(s.tone,.2),s.medal&&xn("events"),s.won&&(xn("duels"),Qs=1.2,es(1.2),[784,988,1175].forEach((r,o)=>setTimeout(()=>hn(r,.18),120+o*110))),s.fresh&&(s.medal===3&&(Qs=1.2),[784,988,1175].forEach((r,o)=>setTimeout(()=>hn(r,.18),120+o*110)))),E.wrong=0}function ry(n){if(Ve>0){let N=Ke.gas||Es&&ui&&Ke.drift;N&&pa===null&&(pa=Ve),N||(pa=null);let V=Math.ceil(Ve);Ve-=n,Math.ceil(Ve)<V&&(yi(Ve>0?String(Math.ceil(Ve)):"GO",.8),hn(Ve>0?440:880,.25),Ve<=0&&pa!==null&&pa<.7&&(es(1.1,"PERFECT START"),Ar.learn("start")));return}Ne+=n,E.hurt-=n,E.boost-=n,E.scrape-=n,E.tap-=n,E.punch=Math.max(0,E.punch-n*2.5);let t=Ke.gas||Es&&!Ke.brake;Q.roam&&Q.surface(E);let{S:e,biome:i,roam:s}=Q,r=e[E.i],o=Math.sin(E.h),a=Math.cos(E.h),l=E.vx*o+E.vz*a,c=E.vx*a-E.vz*o,h=Math.hypot(E.vx,E.vz),u=Math.atan2(E.vx,E.vz),d=E.boost>0,f=E.draft>.3,g=Ms[is],_=Xe.top+g.top+(d?Xe.boostExtra:0)+(f?6:0),m=Rt((Ke.left?1:0)-(Ke.right?1:0)+(Ke.axis||0),-1,1),x=Math.abs(m)>.2?Math.sign(m):0;if(E.steer+=(m-E.steer)*Math.min(1,n*10),E.air)E.yaw=E.steer*.7,E.lead=0,E.h+=E.yaw*n;else{if(!E.drifting&&(Ke.drift||Ke.brake&&Ks||E.tap>0)&&x!==0&&l>Xe.driftFrom&&(E.drifting=!0,E.latch=x,E.kick=.16,E.loose=0,E.charge=0),E.drifting&&(Ke.drift&&x!==0&&(E.latch=x),E.loose=x===E.latch||Ke.drift?0:E.loose+n,l<14?Ef(!1):E.loose>(x===-E.latch?.12:.25)&&Ef(!0)),E.drifting&&Math.abs(E.steer)>.3){let at=n*(.6+.4*Math.abs(E.steer)),Ct=E.charge;E.charge+=at,E.nitro=Math.min(1,E.nitro+at*Xe.fill),Ct<Xe.longDrift&&E.charge>=Xe.longDrift&&hn(990,.09,.05)}let N=E.drifting;t&&(l<-.5?l+=Xe.brake*n:l+=(Xe.accel*g.accel*(1-Rt(l/_,0,1)**2.2)+1)*n),d&&l<_&&(l=Math.min(_,l+30*n)),f&&t&&(l+=7*n),Ke.brake&&(l-=(l>1?N?9:Xe.brake:l>-12?14:0)*n),!t&&!Ke.brake&&(l-=l*.45*n),l>_&&(l-=(l-_)*1.6*n),r.patch&&i.patchName!=="ice"&&!d&&(l-=l*.22*n),s||(l-=(e[Math.min(Q.n,E.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[E.i].t.x*o+e[E.i].t.z*a));let V=r.patch?i.grip*g.loose:Xe.grip*g.grip*(i.slick||1);N&&(V=Math.min(V,Xe.driftGrip));let k=c*(1-Math.exp(-V*n));if(c-=k,N){let at=Math.max(0,l)*Math.tan(Xe.slip),Ct=Math.abs(c)-at;Ct>0&&(c=Math.sign(c)*at,k+=Math.sign(k)*Ct),l+=Math.abs(k)*.55}let B=Rt(l/12,-1,1);t&&l>=-.5&&B<.4&&(B=.4);let Y=E.steer*(N?Xe.driftTurn:Xe.turn)*B/(1+Math.max(0,l-24)*.013);if(E.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,N&&(s||(Y+=(e[Math.min(Q.n,E.i+6)].curve*Math.max(0,l)-Y)*Xe.assist),Y-=Math.sign(E.lead)*Math.max(0,Math.abs(E.lead)-.3)*Xe.steady),Pf&&!s&&!N){let at=e[Math.min(Q.n,E.i+5)].t,Ct=Ie(Math.atan2(at.x,at.z),E.h);Math.sign(Ct)===Math.sign(Y)&&Math.abs(Ct)<1.5&&(Y*=Rt(1-(Math.abs(Ct)-.22)/.3,0,1))}let it=Ce(Xe.turnInSlow,Xe.turnInFast,Rt(Math.abs(l)/Xe.top,0,1));E.yaw+=(Y-E.yaw)*(1-Math.exp(-it*n));let Z=E.yaw;N&&E.kick>0&&(Z+=E.latch*Xe.kick,E.kick-=n);let mt=Ie(Math.atan2(r.t.x,r.t.z),E.h);!s&&N&&Math.abs(mt)>1.05&&Math.sign(Z)===Math.sign(mt)&&(Z=E.yaw=0),E.h+=Z*n}E.vx=o*l+a*c,E.vz=a*l-o*c,E.x+=E.vx*n,E.z+=E.vz*n;let M=Math.hypot(E.vx,E.vz),w=E.air||Ve>0?0:Rt((M-h)/n,-45,45),y=E.air||h<3?0:Rt(M*Ie(u,Math.atan2(E.vx,E.vz))/n,-45,45);if(E.longG+=(w-E.longG)*Math.min(1,n*14),E.latG+=(y-E.latG)*Math.min(1,n*14),s)return sT(n,t);let T=E.i,v=1/0;for(let N=Math.max(0,E.i-8);N<=Math.min(Q.n,E.i+12);N++){let V=(e[N].pos.x-E.x)**2+(e[N].pos.z-E.z)**2;V<v&&(v=V,T=N)}E.i=T;let p=e[T],S=Math.atan2(p.t.x,p.t.z),L=(E.x-p.pos.x)*p.r.x+(E.z-p.pos.z)*p.r.z,A=(E.x-p.pos.x)*p.t.x+(E.z-p.pos.z)*p.t.z,D=ue-.55;if(E.rub=Math.max(0,E.rub-n*.8),Math.abs(L)>D){let N=Math.sign(L),V=L-N*D;E.x-=p.r.x*V,E.z-=p.r.z*V;let k=E.vx*p.r.x+E.vz*p.r.z;if(k*N>0){let B=Math.hypot(E.vx,E.vz),Y=Math.abs(k),it=E.vx*p.t.x+E.vz*p.t.z,Z=Math.sign(it)||(Math.cos(Ie(E.h,S))<0?-1:1);it=Z*Math.max(Math.abs(it),B*(1-Rt((Y-4)/80,0,Xe.railHit))),E.rub=Math.min(1,E.rub+n*2.6),it-=Z*Math.max(0,Math.abs(it)-Xe.railSpeed)*E.rub**1.5*Xe.railDrag*n,E.vx=p.t.x*it,E.vz=p.t.z*it;let mt=S+(Z<0&&B>12?Math.PI:0),at=Ie(E.h,mt),Ct=N*(Math.sin(E.h)*p.r.x+Math.cos(E.h)*p.r.z)>.05;Y>7&&Ct?E.h+=at*.7:(Ct||B<8)&&(t||B>8)&&(E.h+=Math.sign(at)*Math.min(Math.abs(at),2.8*n)),Y>9&&E.scrape<=0&&(hn(110,.12),bs=Math.min(.5,Y/40)),Y>22&&E.drifting&&Ef(!1)}Math.hypot(E.vx,E.vz)>8&&(E.scrape=.12,un.settings.particles&&Math.random()<n*90&&Je.spark(E.x+p.r.x*N*.9,E.y+.5,E.z+p.r.z*N*.9,E.vx*.5,E.vz*.5)),L=N*D}if(T===0&&A<0){E.x-=p.t.x*A,E.z-=p.t.z*A,E.vx=E.vz=0;let N=Ie(E.h,S);t&&(E.h+=Math.sign(N)*Math.min(Math.abs(N),2.8*n))}let C=e[Rt(T+(A>=0?1:-1),0,Q.n)],I=Rt(Math.abs(A)/rn,0,1),U=(Math.abs(C.lift-p.lift)>1?p.y:p.y+(C.y-p.y)*I)+On({bank:p.bank+(C.bank-p.bank)*I},L);iy(n,U,S),sy(n);for(let N of Q.pads)!E.air&&Math.hypot(N.x-E.x,N.z-E.z)<3&&E.boost<.9&&es(1.1,"BOOST PAD");for(let N of Q.hazards){let V=Math.hypot(N.x-E.x,N.z-E.z),k=E.y-N.y<1.6;if(!N.hit&&k&&V<2.3)N.hit=!0,N.fly={x:E.vx*.7,y:9,z:E.vz*.7},Rm.push({at:Ne,hz:N,fly:{...N.fly}}),E.vx*=.55,E.vz*=.55,E.hurt=1,E.boost=0,Ef(!1),bs=.6,pc.crashes++,yi("CRASH!"),hn(70,.35,.14),tT(60);else if(!N.hit&&!N.passed&&E.i>N.i&&(N.passed=!0,k&&V<4.2&&Math.hypot(E.vx,E.vz)>30&&(es(.45,"NEAR MISS"),un.settings.particles)))for(let B=0;B<9;B++)Je.spark((E.x+N.x)/2,E.y+.5+Math.random(),(E.z+N.z)/2,E.vx*.7,E.vz*.7)}Ku(be,Q,n,E.i,le?null:E);for(let N of fc())N.i>E.i+2?N.ahead=!0:N.ahead&&E.i>N.i+2&&(N.ahead=!1,xn("passed"),yi(`Passed ${N.name}!`,.9),hn(600,.12));let H=!1;for(let N of fc()){let V=(N.x-E.x)*o+(N.z-E.z)*a,k=Math.abs((N.x-E.x)*a-(N.z-E.z)*o);V>3&&V<18&&k<2.2&&l>30&&(H=!0)}let J=E.draft;E.draft=H?E.draft+n:Math.max(0,E.draft-n*2),J<=.3&&E.draft>.3&&yi("SLIPSTREAM",.8),E.draft>1.6&&(es(.9,"SLINGSHOT"),E.draft=0);for(let N of fc()){let V=E.x-N.x,k=E.z-N.z,B=Math.hypot(V,k);if(B<2.5&&B>.01&&Math.abs(E.y-N.car.position.y)<2){let Y=(2.5-B)*.5;E.x+=V/B*Y,E.z+=k/B*Y,bs=Math.max(bs,.12)}}if(so<Q.cps.length&&T>=Q.cps[so]){Lf=Q.cps[so];let N=Li?.splits?.[so];hc.push(Ne),so++,yi(`Checkpoint ${so} \xB7 ${_a(ny())}`);let V=Ne-(N||be[0].times[Lf]),k=V<0;if(X("#split").textContent=`${k?"\u2212":"+"}${Math.abs(V).toFixed(2)}`,!N){let B=document.createElement("span");B.textContent=" to gold",X("#split").append(B)}X("#split").className=k?"gain":"loss",xm=3,hn(k?780:560)}E.wrong=Math.abs(Ie(E.h,S))>2&&Math.hypot(E.vx,E.vz)>3?E.wrong+n:0,E.wrong>1&&yi(ui?"WRONG WAY":`WRONG WAY  (${ts("reset")[0]} to reset)`,.3);let z=Math.floor(Ne*20);for(;oo.length<=z;)oo.push([+E.x.toFixed(2),+E.y.toFixed(2),+E.z.toFixed(2),+Pm().toFixed(3)]),Am.push(Zx(E,kn,be));T>=Q.finish&&rT()}var zf=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:""),Tm="",Nf="";function rT(){$t="done",ay=1.5;let n=!Li||Ne<Li.time,t=1+(le?Sa().filter(u=>u.time&&u.timeOn===Q.id&&u.time<Ne).length:be.filter(u=>u.i>=Q.finish).length);n&&vt.set(vc(Q.id),{time:Ne,splits:hc,path:oo});let e=be.find(u=>Ne<=u.finishTime)?.medal;Ux(e,Q.id),xn("races"),xn("in-"+Q.biomeName),t===1&&xn("wins"),e&&xn("medals"),e==="Gold"&&xn("golds"),pc.crashes||xn("clean"),Q.biome.storm&&xn("storm"),Q.mirror&&xn("mirror"),Q.id===ti()&&(xn("daily"),vt.get("streak")?.day!==ti()&&xn("days"));let i=[...be].reverse().find(u=>u.finishTime<Ne);Qs=1.6,X("#resTitle").textContent=e&&!Le?`${e} medal, ${_a(t)} place`:`${_a(t)} place`,X("#resTime").textContent=ci(Ne);let s=Li&&Math.abs(Ne-Li.time)<.005;X("#resNote").textContent=s?`Exactly your best (${ci(Li.time)})`:n?Li?`New best, ${(Li.time-Ne).toFixed(2)} s faster`:"First finish on this track":`+${(Ne-Li.time).toFixed(2)} s off your best (${ci(Li.time)})`,X("#resGoal").textContent=i?`Only ${(Ne-i.finishTime).toFixed(2)} s off the ${i.medal.toLowerCase()} time`:"You beat the gold time",X("#resMedals").replaceChildren(...be.map(u=>fy(u,Ne<=u.finishTime,`${u.medal}
${ci(u.finishTime)}`)));let r=p_(hc,Ne,be,[...Q.cps,Q.finish]);X("#resPace").textContent=r.map(u=>aa[u]).join(" "),X("#resPace").ariaLabel="Pace, part by part: "+r.map(u=>u.toLowerCase()||"slower than bronze").join(", "),X("#resWhere").textContent=`${Ye[Q.biomeName].emoji} ${Q.name}${zf(Q)}`,Le&&Hx(Le,[{name:jr,at:Ne},...be.map(u=>({name:u.name,at:Ne+(u.finishTime-u.clock)/u.form}))].sort((u,d)=>u.at-d.at).map(u=>u.name)),cT(),oT();let o=f_(hc,Ne,Li);X("#resSplits").replaceChildren(...o.map((u,d)=>{let f=document.createElement("li"),g=Math.abs(u)<.005;return f.className=g?"":u<0?"gain":"loss",f.textContent=`Part ${d+1}
${g?"even":(u<0?"\u2212":"+")+Math.abs(u).toFixed(2)}`,f})),X("#resSplits").hidden=!o.length;let a=Q.id===ti()?u_():0;X("#resStreak").textContent=a>1?`${a} days in a row on the daily track`:"";let l=Di?.id===Q.id?Ne-Di.time:null;X("#resChallenge").textContent=l===null?"":l<0?`You beat their time by ${(-l).toFixed(2)} s. Send it back!`:`${l.toFixed(2)} s behind the time you were sent`;let c=zp(Q.id,Ne);Tm=m_({game:ki.gameName,id:Q.id,name:Q.name,emoji:Q.biome.emoji,time:Ne,medal:e,place:_a(t),pace:r,...pc,days:a,link:c});let h=(u,d)=>Object.keys(u).indexOf(d).toString(36);Nf=Q.id&&zp(Q.id,Ne,`${h(Ms,is)}${h(Gi,js)}${Tp(oo,Ne,Q)}`),X("#shareGhost").textContent="Send my ghost",X("#shareGhost").hidden=!Nf,X("#share").textContent="Share result",le&&le.done(Q.id,+Ne.toFixed(2)),Mm(),on("results"),[523,659,784].forEach((u,d)=>setTimeout(()=>hn(u,.2),d*130))}var cm=0,wf=0,z_=0;function oy(n){if($t!=="race"||Ve>0)return;let t=Math.hypot(E.vx,E.vz),e=t*n/1e3;if(xn("km",e),xn("secs",n),Q.roam&&xn("roamKm",e),Xl("top",t*3.6),E.drifting&&!E.air?(cm+=n,xn("drift",n),Xl("longDrift",cm)):E.drifting||(cm=0),E.air?(wf+=n,wf>.25&&xn("air",n),Xl("longAir",wf)):wf=0,(z_-=n)<0){z_=1;for(let i of Hp())ya(`\u2B50 Goal done: ${i.text}`,!0)}}var _m=0,ya=(n,t=!1)=>{X("#toast").textContent=n,_m=4,t&&hn(1040,.18,.05)};function oT(){let n=[...Hp().map(t=>`\u2B50 Goal done: ${t.text}`),...Gp().map(t=>`${t.icon} New badge: ${t.name}`)];X("#resNews").replaceChildren(...n.map(t=>{let e=document.createElement("li");return e.textContent=t,e})),X("#resNews").hidden=!n.length,qs()}var fn="",Am=[],Rm=[],Tr=null,ay=0,Be=Jx(Se);In&&(Be.shot="Chase");var ly=0;function cy(n,t={path:oo,tape:Am,hits:Rm,time:Ne}){if(n!=="photo"&&!Tr){if(t.path.length<40)return;ly=t.time,Tr={car:{...E},clocks:be.map(e=>e.clock),aside:be.map(e=>e.dodge)},Be.load({track:Q,...t}),Je.clear(),bc(),Qs=0}fn=n}function kf(){Tr&&(Object.assign(E,Tr.car),be.forEach((n,t)=>{n.clock=Tr.clocks[t],n.dodge=Tr.aside[t],Q.roam||ju(n,Q)}),Je.clear()),fn="",Tr=null,Be.paused=!1}function aT(n){Be.play(n)&&(Je.clear(),bc());let t=Be.pose(E,kn);be.forEach((e,i)=>{e.clock=t?t[i]:Be.time,e.dodge=t?t[i+be.length]:0,ju(e,Q)});for(let{hz:e,fly:i}of Be.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});fn==="watch"&&document.activeElement!==X("#filmAt")&&(X("#filmAt").value=Be.time),X("#filmTime").textContent=ci(Be.time)}function Cm(n,t){cy(n,t),fn===n&&(X("#film").dataset.how=n,X("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",X("#filmAt").max=Be.length,X("#filmNote").textContent="Drag the picture to look around",Ec(),on("film"))}function Im(){if(fn==="photo")return fn="",on("pause");if($t==="menu")return wc(),by(),on("records");In||le?kf():fn="back",on("results")}function Ec(){X("#filmPlay").textContent=Be.paused?"Play":"Pause",X("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[Be.speed]}`,X("#filmShot").textContent=`Camera: ${Be.shot}`}var lT=()=>{fn==="watch"&&Be.shot!=="Free"&&(Be.shot="Free",Be.free.yaw=Math.atan2(Se.position.x-E.x,Se.position.z-E.z),Ec())},Cf=(n,t,e=1)=>{lT();let i=Be.free;i.yaw+=n,i.up=Rt(i.up+t,.02,1.45),i.far=Rt(i.far*e,3.6,40)};function cT(){X("#resCup").hidden=!Le,X("#again").textContent=Le?sa(Le)?"To the podium":"Next race":"Race again",Le&&(X("#resCupName").textContent=`${li[Le.k].name}, ${sa(Le)?"final points":`after race ${Le.race} of ${li[Le.k].tracks.length}`}`,X("#resCupList").replaceChildren(...Np(Le).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===jr&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function hy(n){let t=tf();if(le){X("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Le=t?.k===n?t:Dp(n,X("#cupLevel").value),Xn(Qu(Le))}function hT(){let n=Np(Le),t=1+n.findIndex(o=>o.name===jr),{name:e,prize:i}=li[Le.k],s=Qr()[e]===1;kf(),Gx(Le,t),vt.set("cupLevel",Le.level),$t="podium";let r=Of.show(Q,n.map(o=>o.name===jr?{me:!0}:{car:be.find(a=>a.name===o.name).car}));Object.assign(E,{x:r.x,y:r.y,z:r.z,h:r.h,i:Q.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),cc=0;for(let o in kn)kn[o]=0;Je.clear(),Qs=t<4?6:0,X("#podTitle").textContent=`${Up[t]||"\u{1F3C1}"} ${_a(t)} in the ${e}`,X("#podText").textContent=t===1?s?`You won it again, on ${Le.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,X("#podList").replaceChildren(...n.map(o=>{let a=document.createElement("li"),l=document.createElement("b");return o.name===jr&&(a.className="you"),l.textContent=o.points,a.append(o.name+" ",l),a})),X("#podAgain").onclick=(o=>()=>hy(o))(Le.k),Le=null,_y(),on("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((o,a)=>setTimeout(()=>hn(o,.3),a*170))}function uy(){X("#cupList").replaceChildren(...Vx(hy)),X("#cupLevel").value=Vl[vt.get("cupLevel")]?vt.get("cupLevel"):"Normal",X("#cupNote").textContent=tf()?"You can carry on with the cup you started. Starting another one replaces it.":""}function fy(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var Pm=(n=E)=>n.h+(n.drifting?n.steer*.2:0);function Lm(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=un.settings.detail?1:0}function uT(n,t){let e=new Set;for(let a of fn&&fn!=="photo"?[]:Sa()){let l=wr.get(a.id);l&&l.userData.paint!==a.paint&&(Nx(l,Gi[a.paint]),l.userData.paint=a.paint),l&&l.userData.kind!==a.car&&(Pn.remove(l),l=null),l||(l=br(Gi[a.paint],!1,a.car),l.userData.kind=a.car,l.userData.paint=a.paint,Pn.add(l),wr.set(a.id,l),mc&&Lm(l,mc),l.position.set(a.p[0],a.p[1],a.p[2]));let[c,h,u,d,f,g]=a.p,_=Math.min(.4,(t-a.seen)/1e3),m=c+f*_,x=u+g*_,M=Math.hypot(m-l.position.x,x-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Ce(l.position.x,m,M),Ce(l.position.y,h,M),Ce(l.position.z,x,M)),l.rotation.y+=Ie(l.rotation.y,d)*M;for(let w of l.userData.wheels)w.spin.rotation.x+=Math.hypot(f,g)*n/.52;e.add(a.id)}let i=$t==="race"||$t==="paused"||$t==="done",s=hi?.car.visible?[{id:"ghost",name:"Their ghost",colour:dm[hi.colour],x:hi.car.position.x,y:hi.car.position.y,z:hi.car.position.z,h:hi.car.rotation.y}]:[],r=Q.roam&&$t==="race"&&(Q.events.target||Q.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];eT.update(i&&(!fn||fn==="photo")?Sa().map(a=>{let l=wr.get(a.id);return{id:a.id,name:`${a.paint} ${a.car}`,colour:dm[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],E,n);for(let[a,l]of wr)l.visible=e.has(a)&&$t!=="menu",(le&&!le.peers.has(a)||!le)&&(Pn.remove(l),wr.delete(a))}function dy(){let n=document.createElement("li");n.textContent=`You: ${js} ${is}`;let t=le&&[...le.peers.values()].find(e=>e.k);X("#mpFollow").hidden=!t,X("#mpWins").textContent=py(),t&&(X("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),X("#mpList").replaceChildren(n,...le?[...le.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${e.paint} ${e.car}`,i}):[])}var va={},ym=0,vm=0,py=()=>le&&Object.keys(va).length?`Wins so far: you ${va.me||0}${[...le.peers.values()].map(n=>`, ${n.paint} ${n.car} ${va[n.id]||0}`).join("")}`:"";function Mm(){let n=le&&!Q.roam?[...le.peers.values()].filter(e=>e.time&&e.timeOn===Q.id):[];if(X("#resFriends").hidden=!n.length,!(le&&!Q.roam&&$t==="done"?Sa().some(e=>!(e.time&&e.timeOn===Q.id)):!0)&&n.length&&ym!==vm&&!n.some(e=>e.counted)){ym=vm;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+Ne.toFixed(2)?e.id:"me";va[i]=(va[i]||0)+1}X("#resWins").textContent=py();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!le;X("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${e.paint} ${e.car}: ${ci(e.time)}`,i}))}var fT=(n=Tr?.car||E)=>({k:$t==="menu"||!n?"":Q.id,p:n?[n.x,n.y,n.z,Pm(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function Ss(n){let t=!!(ki.multiplayer.url&&ki.multiplayer.key),e=vt.get("mpAge");X("#mpWho").hidden=!t,X("#mpAge").hidden=!t||e!==null,X("#mpOut").hidden=!t||!!le||e!==!0,X("#mpIn").hidden=!le,X("#mpRoom").textContent=le?le.code:"",n!==void 0?X("#mpNote").textContent=n:t?e===!1&&(X("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):X("#mpNote").textContent="Playing with friends isn't switched on yet.",dy()}var k_=null,Sm=0,ga=null,dT=()=>k_||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{k_=null,e.remove(),t()},document.head.append(e)});async function my(n){if(vt.get("mpAge")!==!0)return;gy(),Ss("Joining\u2026");let t=++Sm,e;try{e=await dT()}catch{return Ss("Can't load the friends part of the game. Check your connection and try again.")}t!==Sm||le||(le=e.joinRoom(ki.multiplayer,n,{paint:js,car:is},{paint:Object.keys(Gi),car:Object.keys(Ms)},fT,{players(){dy()},go(i){$t==="race"&&Q.id===i&&!Q.roam||Xn(i)},done(){$t==="done"&&Mm()},news(i,s){ya(`${i.paint} ${i.car} ${s==="in"?"joined":s==="out"?"left":`says: ${wp[s]}`}`),hn(s==="out"?330:740,.1,.05),$t==="done"&&Mm()},status(i){i==="full"?(le=null,Ss(`That room is full (${4} players).`)):Ss(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&ga?ya("Connection to your friends lost. Trying again\u2026"):i==="in"&&ga===!1&&ya("Back with your friends"),i==="in"?ga=!0:ga&&(ga=!1)}}),Ss("Joining\u2026"))}function gy(){Sm++,ga=null,va={},ym=0;let n=le;le=null,n?.leave(),Ss("")}function H_(n,t){let e=Math.max(0,Ne-Ff)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=($t==="race"||$t==="paused")&&Ve<=0&&!!r,n.visible&&(n.position.set(Ce(s[0],r[0],o),Ce(s[1],r[1],o),Ce(s[2],r[2],o)),n.rotation.y=s[3]+Ie(s[3],r[3])*o)}function pT(n,t,e,i){if(Q.roam)return Math.atan((Q.heightAt(n+e*1.4,t+i*1.4)-Q.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=Q.S[Math.max(0,E.i-1)],r=Q.S[Math.min(Q.n,E.i+1)];return s.lift>r.lift+1?uc:Math.atan((r.y-s.y)/(2*rn))*(s.t.x*e+s.t.z*i)}function mT(n,t){if(!Q.roam)for(let e of fc()){let i=Math.abs(e.i-E.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&$t==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,In?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!un.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of Q_)Math.random()<n*26&&Je.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,Q.S[e.i].patch?Q.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function gc(n,t){let e=Math.hypot(E.vx,E.vz),i=$t==="race"||!!fn,s=E.boost>0&&i,r=Math.sin(E.h),o=Math.cos(E.h),a=bn.userData;bn.position.set(E.x,E.y,E.z),bn.rotation.y=Pm();let l=In?.5:1;a.body.rotation.z=Rt(kn.roll,-.12,.12)*l,a.body.rotation.x=Rt(kn.pitch+(E.air?-.06:0),-.11,.11)*l,a.body.position.y=Rt(kn.y,-.22,.1)*l;for(let z of Q.hazards)z.fly&&z.hit&&$t!=="paused"&&(z.mesh.position.x+=z.fly.x*n,z.mesh.position.y+=z.fly.y*n,z.mesh.position.z+=z.fly.z*n,z.fly.y-=24*n,z.mesh.rotation.x+=9*n,z.mesh.position.y<-60&&(z.fly=null));let c=Ke.brake&&$t==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,cc=Ce(cc,E.air?0:Math.atan(Q.S[E.i].bank),Math.min(1,n*10)),bn.rotation.z=cc,uc=Ce(uc,E.air?Math.atan(E.vy/Math.max(20,e))*.6:pT(E.x,E.z,r,o),Math.min(1,n*14)),bn.rotation.x=-uc;for(let z of a.flames)z.visible=s,s&&z.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,In?1:.75+Math.random()*.6);let{particles:h,shake:u}=un.settings,d=!!Q.biome.storm,f=!Q.roam&&!!Q.S[E.i].tunnel;for(let z of a.wheels)z.spin.rotation.x+=e*n/.52,z.front&&(z.hub.rotation.y=Rt(E.steer*.42-(E.drifting?E.lead*.9:0),-.5,.5));if(i&&!E.air&&Ve<=0){let z=!E.drifting&&Math.abs(E.steer)>.8&&e>32;if(Q_.forEach((N,V)=>{let k=E.x-r*1.32+o*N,B=E.z-o*1.32-r*N,Y=E.y+Math.sin(cc)*N;E.drifting&&Je.mark(V,k,Y,B),h&&(E.drifting?(Math.random()<n*40&&Je.puff(k,Y+.35,B,E.charge>2.4?16743092:E.charge>1.7?16755797:E.charge>=Xe.longDrift?8837375:16053752,-E.vx*.1,1.4,-E.vz*.1,.7,2.5,.7,.42),E.charge>=Xe.longDrift&&Math.random()<n*14&&Je.spark(k,Y+.1,B,E.vx*.55,E.vz*.55)):d&&e>16&&!Q.S[E.i].tunnel?Math.random()<n*e*.5&&Je.puff(k,Y+.25,B,Q.biome.dust,E.vx*.35,1.6,E.vz*.35,.5,3,.4,.3):Q.S[E.i].patch&&e>10?Math.random()<n*25&&Je.puff(k,Y+.3,B,Q.biome.dust,-E.vx*.08,1,-E.vz*.08):z&&Math.random()<n*40&&Je.puff(k,Y+.25,B,14672874,E.vx*.6,.7,E.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(Ke.gas||Es)&&!Ke.brake)for(let N of[-.55,.55])Math.random()<n*10&&Je.puff(E.x-r*2.45+o*N,E.y+.47,E.z-o*2.45-r*N,11449792,E.vx*.86,.4,E.vz*.86,.24,1.2,.2,.3)}if((!E.drifting||E.air||!i)&&Je.lift(),Je.streak(n,e,In||$t!=="race"?0:Math.max(Rt((e-38)/30,0,1)*.55,E.draft>.1?.8:0)),Qs>0&&!In&&h){Qs-=n;for(let z=0;z<3;z++)Je.puff(E.x+r*12+(Math.random()-.5)*14,E.y+6+Math.random()*3,E.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}Je.update(n),Je.drift(n,Se.position,!f&&!In&&(h||!!Q.biome.storm),!h);let g=$t==="race"||fn==="watch"&&!Be.paused;if(w_(g||$t==="menu"?Q.biome.storm:"",f),d&&h&&i&&Ve<=0){for(let z of fc())if(Math.abs(z.i-E.i)<45&&Math.random()<n*14){let N=Q.S[z.i].t;Je.puff(z.x-N.x*1.6,z.car.position.y+.4,z.z-N.z*1.6,Q.biome.dust,N.x*14,1.8,N.z*14,.55,3.4,.5,.3)}}$t!=="paused"&&mT(n,i&&Ve<=0),H_(J_,Li?.path),hi&&H_(hi.car,hi.path);let _=Se.aspect<1?1.3:1,m=ro==="Far"?1.6:1,x=(8.4+(s&&!In?1.2:0))*_*m,M=E.drifting?E.h+Ie(E.h,Math.atan2(E.vx,E.vz))*.5:E.h;if(In||$t!=="race")Zs=M,lc=0;else for(let z=n;z>0;z-=.01){let N=Math.min(.01,z);lc+=(Ie(Zs,M)*200-lc*24)*N,Zs+=lc*N}let w=new $(E.x-Math.sin(Zs)*x,E.y+3.35*_*m,E.z-Math.cos(Zs)*x);Df.lerp(w,1-Math.exp(-11*n)),Se.position.copy(Df);let y=E.vx*o-E.vz*r,T=!In&&$t==="race";for(let z=n;z>0;z-=.01){let N=Math.min(.01,z);Rf+=(((T?Rt(-y*.09,-1.7,1.7):0)-ac)*55-Rf*11)*N,ac+=Rf*N,oc+=((E.y+(T?kn.y*2.2:0)-ma)*110-oc*15)*N,ma+=oc*N}T||(ma=E.y,oc=0),Se.position.x+=Math.cos(Zs)*ac,Se.position.z-=Math.sin(Zs)*ac,Se.position.y=ma+3.35*_*m,bs=Math.max(0,bs-n*1.6);let v=u?bs+(s?.06:0)+Rt((e-42)/12,0,1)*.055:0;if(Se.position.x+=(Math.random()-.5)*v,Se.position.y+=(Math.random()-.5)*v,Se.lookAt(E.x+r*6,Ce(E.y,ma,.5)+1.5,E.z+o*6),ro==="Bonnet"&&$t!=="menu"){let z=Math.sin(M),N=Math.cos(M);Se.position.set(E.x+z*.8,E.y+1.62,E.z+N*.8),Se.position.x+=(Math.random()-.5)*v*.4,Se.position.y+=(Math.random()-.5)*v*.4,Se.lookAt(E.x+z*14,E.y+1.1,E.z+N*14)}if($t==="podium")Of.film(Se,n);else if(Dm){xa+=In?0:n*.35;let z=Se.aspect<1?9.5:7.4;Se.position.set(E.x+Math.sin(E.h+xa)*z,E.y+2.3,E.z+Math.cos(E.h+xa)*z),Se.lookAt(E.x,E.y+.75,E.z)}else if($t==="menu"){xa+=In?0:n*.13;let z=E.h+Math.sin(xa)*.55-.35,N=Se.aspect<1?17:13;Se.position.set(E.x+r*3+Math.sin(z)*N,E.y+2.6,E.z+o*3+Math.cos(z)*N),Se.lookAt(E.x+r*3,E.y+1.1,E.z+o*3)}vy(fn!=="watch"&&["podium","menu","done"].includes($t)),am=Ce(am,In||$t!=="race"?0:Rt(kn.roll,-.1,.1)*.45,Math.min(1,n*6)),Se.rotateZ(-am);let p=In?64:62+Rt(e/Xe.top,0,1.2)**1.5*17+(s?7+E.punch*9:0);Se.fov=Ce(Se.fov,p,Math.min(1,n*(s&&E.punch>.5?10:5))),Se.updateProjectionMatrix(),fn&&Be.film(E,n),uT(n,performance.now()),Q.sky.position.set(Se.position.x,0,Se.position.z),Q.roam&&Q.frame(E,$t==="paused"?0:n,!!le,un.settings.level==="low",()=>{hn(392,.35,.05),hn(494,.35,.05)});for(let z of be)z.car.visible&&Rp(z.car,Se);for(let z of wr.values())z.visible&&Rp(z,Se);for(let z of Q.slices)z.visible=z.userData.z-E.z>-350&&z.userData.z-E.z<750;ns.position.set(E.x-38,E.y+44,E.z-28),ns.target.position.set(E.x,E.y,E.z),X("#time").textContent=ci(Ne);let S=Q.roam?Q.events.line||Q.traffic.line:"";X("#event").textContent!==S&&(X("#event").textContent=S),xm>0&&(xm-=n)<=0&&(X("#split").textContent="");let L=X("#lights"),A=$t==="race"&&!Q.roam&&Ne<.8?Ve>0?String(3-Math.ceil(Ve)+1):"go":"";L.dataset.n!==A&&(L.dataset.n=A),L.classList.toggle("now",Ve>0&&Ve<.7);let D=Math.round(e*3.6);X("#speed").textContent=D,X("#gear").textContent=Qw.draw(D,s,n),X("#place").textContent=Q.roam?Q.count():_a(ny()),(F_-=n)<=0&&(F_=.2,X("#gap").textContent=$t==="race"&&Ve<=0&&!Q.roam?iT():""),X("#progress").style.width=Rt((E.i-Q.start)/(Q.finish-Q.start),0,1)*100+"%";let C=E.nitro>=mm-.001&&$t==="race"&&Ve<=0;X("#charge").style.width=E.nitro*100+"%",X("#meter").classList.toggle("ready",C),X("#tNitro").classList.toggle("ready",C);let I=C?ui?"NITRO READY":j_?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${ts("nitro")[0].toUpperCase()}`:"NITRO";X("#meterName").textContent!==I&&(X("#meterName").textContent=I),X("#rush").classList.toggle("on",s&&!In);let U=0,H=Rt(Math.round(e*1.8/rn),25,70);for(let z=E.i+8;z<Math.min(Q.n,E.i+H);z++)if(Math.abs(Q.S[z].curve)>.016){U=Math.sign(Q.S[z].curve);break}($t!=="race"||Ve>0)&&(U=0),U!==O_&&(O_=U,X("#turn").textContent=U?U>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",U&&hn(U>0?700:760,.07,.045)),$t==="race"?Ar.update({counting:Ve>0,bend:U,speed:e,drifting:E.drifting,ready:E.charge>=Xe.longDrift,nitro:C}):Ar.hide(),Z_.draw(E,le?Sa().map(z=>({x:z.p[0],z:z.p[2],paint:parseInt(dm[z.paint].slice(1),16)})):Q.roam?Q.traffic.dots:be,Gi[js]);let J=E.drifting&&!E.air?Rt(.35+Math.abs(Ie(E.h,Math.atan2(E.vx,E.vz)))*1.2,0,1):0;pf(g,e,J,s,$t==="race"&&E.scrape>0),gT(g&&Ve<=0,n,r,o),xy()}var sc=0;function gT(n,t,e,i){let s=99,r=null,o=le?[...wr.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(E.vx,E.vz)})):Q.roam?Q.traffic.heard:be.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-E.x,c.z-E.z);h<s&&(s=h,r=c)}if(!r||!n){df(!1),sc=0;return}let a=r.x-E.x,l=r.z-E.z;df(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,sc&&t>0&&Math.abs(sc-s)<6?(sc-s)/t:0),sc=s}var rc=0;function xy(){let n=Q.roam?.3:Rt((E.i-Q.start)/(Q.finish-Q.start),0,1),t=$t==="podium"?.9:$t==="paused"?rc:$t!=="race"?0:Ve>0?.2:E.boost>0||E.charge>1?1:n>.8?.9:.4+n*.4;rc+=(t-rc)*(t>rc?.05:.01),R_(Q.roam?Q.placeAt(E):Q.biomeName,Q.id,rc,$t==="paused")}function on(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&X(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==Dm&&yT(n==="garage"),n==="title"&&Q&&xT()}function xT(){let n=vt.get(vc(Q.id)),t=Di?.id===Q.id,e=n&&be.find(r=>n.time<=r.finishTime)?.medal,i=Ye[Q.biomeName];X("#trackName").textContent=`${i.emoji} ${Q.id===ti()?"Today: ":""}${Q.name}, ${i.label}${zf(Q)}`,X("#bestLine").textContent=n?`Your best on this track: ${ci(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Can you beat all three?",X("#titleMedals").replaceChildren(...be.map(r=>fy(r,n&&n.time<=r.finishTime,`${r.name}
${r.medal} ${ci(r.finishTime)}`)));let s=Bp();X("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",X("#challenge").hidden=!t,t&&(X("#challenge").textContent=`You've been challenged: beat ${ci(Di.time)} on this track.${Di.ghost?" Their ghost will race you.":""}`),X("#daily").textContent=t?"Race the challenge":"Race today's track",X("#toToday").hidden=!t||Q.id===ti()}function wc(){kf(),qs(),$t="menu",Le=null,Of.hide(),wm(Di?.id||ti()),Mc(Q.start-3),Ne=0,Je.clear(),Ku(be,Q,0),bc(),Qs=0,on("title")}var Hf=()=>{if($t==="race"){qs(),$t="paused";for(let n in Ke)Ke[n]=!1;on("pause")}},Gf=()=>{$t==="paused"&&($t="race",on(null))};document.title=`${ki.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=ki.gameName);var _y=()=>X("#paints").replaceChildren(...Object.entries(Gi).map(([n,t])=>{let e=document.createElement("button"),i=K_(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===js),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(bn.userData.skin.color.set(t),X("#paintNote").textContent=i?"":`Win the ${pm(n).name} to unlock ${n} paint.`,!!i){js=n,vt.set("paint",n),le?.change({paint:n});for(let s of X("#paints").children)s.ariaPressed=String(s===e)}},e}));_y();var xc=Gl[vt.get("rims")]&&eo()>=Gl[vt.get("rims")][1]?vt.get("rims"):"Chrome",Vf=n=>{(n!=="Chrome"||bn.userData.rimSkin)&&Dx(bn,Gl[n][0])},_T=()=>X("#rims").replaceChildren(...Object.entries(Gl).map(([n,[t,e]])=>{let i=document.createElement("button"),s=eo()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===xc),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(Vf(n),X("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${eo()}. Daily goals earn them.`,!!s){xc=n,vt.set("rims",n);for(let r of X("#rims").children)r.ariaPressed=String(r===i)}},i}));Vf(xc);function yy(){X("#cars").replaceChildren(...Object.entries(Ms).map(([n,t])=>{let e=document.createElement("button"),i=Pp(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===is),e.onclick=()=>{if(!i){Nm(n),G_(n),X("#carNote").textContent=Fx(n);return}vT(n),yy(),X("#cars [aria-pressed=true]").focus()},e})),G_(is)}function G_(n){let t=Ms[n];X("#carNote").textContent=t.about,X("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var Dm=!1,xa=0;function yT(n){Dm=n,xa=.6;for(let t of be)t.car.visible=!n&&!Q?.roam&&!le;n?(yy(),_T(),X("#paintNote").textContent=X("#rimNote").textContent=""):(Nm(is),bn.userData.skin.color.set(Gi[js]),Vf(xc))}function vy(n){if(!n){Se.view?.enabled&&Se.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=X(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return vy(!1);t>e?Se.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Se.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function vT(n){Nm(n),n!==is&&(is=n,vt.set("car",n),le?.change({car:n}))}var V_=is;function Nm(n){if(n===V_)return;V_=n;let t=bn;bn=br(Gi[js],!1,n),bn.position.copy(t.position),bn.rotation.copy(t.rotation),Vf(xc),Pn.remove(t),Pn.add(bn),mc&&Lm(bn,mc),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var If=["Chase","Far","Bonnet"],ro=If.includes(vt.get("view"))?vt.get("view"):"Chase",My=()=>{X("#view").textContent=`Camera: ${ro}`};function Sy(){ro=If[(If.indexOf(ro)+1)%If.length],vt.set("view",ro),My(),$t==="race"&&yi(`${ro} camera`,.8)}X("#view").onclick=Sy;My();X("#daily").onclick=()=>Xn(Di?.id||ti());X("#roam").onclick=()=>Xn("roam");X("#isles").onclick=()=>Xn("roam-isles");X("#tourOpen").onclick=()=>{Um(),on("tour")};X("#podDone").onclick=()=>{wc(),uy(),on("cups")};X("#garageOpen").onclick=()=>on("garage");X("#cupsOpen").onclick=()=>{uy(),on("cups")};X("#cupLevel").append(...Object.keys(Vl).map(n=>new Option(n,n)));X("#cupLevel").onchange=n=>vt.set("cupLevel",n.target.value);X("#recordsOpen").onclick=()=>{by(),on("records")};function by(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};X("#starCount").textContent=`You have ${eo()} star${eo()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,X("#goalList").replaceChildren(...cf().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":`${Math.floor(a.have*10)/10} of ${a.n}`),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;X("#totals").replaceChildren(...[["Races",Ze("races")],["First places",Ze("wins")],["Distance",`${Ze("km").toFixed(Ze("km")<10?1:0)} km`],["Time driving",e(Ze("secs"))],["Top speed",`${Math.floor(Ze("top"))} km/h`],["Longest drift",`${Ze("longDrift").toFixed(1)} s`],["Longest jump",`${Ze("longAir").toFixed(1)} s`],["Near misses",Ze("near")],["Rivals passed",Ze("passed")]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=hf();X("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,X("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won||a.n===1?"":` (${Math.floor(a.have)} of ${a.n})`)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=vt.names().filter(a=>/^best4\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=Kr(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];X("#bestNone").hidden=!!o.length,X("#bestRuns").replaceChildren(...o.map(a=>{let l=vt.get(vc(a)),c=Nl(a),h=n("li",""),u=`${c.name}${zf({mirror:c.mirror,biome:c.storm?Yr(c.place):{}})}`;h.append(n("span",`${Ye[c.place].emoji} ${u}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?aa[Ip(r[a])]+" ":""}${ci(l.time)}`));let d=n("button","Race");if(d.ariaLabel=`Race ${u}`,d.onclick=()=>Xn(a),h.append(d),l.path){let f=n("button","Watch");f.ariaLabel=`Watch ${u}`,f.onclick=()=>{wm(a),Mc(Q.start),Cm("watch",{path:l.path,time:l.time})},h.append(f)}return h}))}var Uf=!1,_c=!1,W_=()=>(Uf?"m":"")+(_c?"s":"");X("#tourMirror").onclick=()=>{Uf=!Uf,Um()};X("#tourStorm").onclick=()=>{_c=!_c,Um()};function Um(){let n=Kr(),t=Object.fromEntries(ai.map((e,i)=>`tour-${i+1}${W_()}`).filter(e=>n[e]).map(e=>[e,n[e]]));X("#tourMirror").ariaPressed=String(Uf),X("#tourStorm").ariaPressed=String(_c),X("#tourCount").textContent=`Medals on ${Object.keys(t).length} of ${ai.length} tracks, ${Object.values(t).filter(e=>e===3).length} of them gold.`,X("#tourList").replaceChildren(...ai.map(([e,i],s)=>{let r=`tour-${s+1}${W_()}`,o=document.createElement("button"),a=vt.get(vc(r)),l=Ip(t[r]),c=document.createElement("canvas"),h=document.createElement("span"),u=document.createElement("small");return c.width=c.height=96,c.ariaHidden="true",MT(c,r),h.textContent=`${(_c?Yr(i):Ye[i]).emoji} ${e}`,u.textContent=a?`${l?aa[l]+" ":""}${ci(a.time)}`:"Not raced yet",o.type="button",o.className="trackpick",o.append(c,h," ",u),o.ariaLabel=`${h.textContent} ${u.textContent}, ${Ye[i].label}${l?`, ${l.toLowerCase()} medal`:""}`,o.onclick=()=>{le?.go(r),Xn(r)},o}))}function MT(n,t){let e=px(t),i=n.getContext("2d"),s=e.map(_=>_.x),r=e.map(_=>_.z),o=n.width,a=9,[l,c,h,u]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],d=(o-a*2)/Math.max(c-l,u-h),f=_=>o/2-(_.x-(l+c)/2)*d,g=_=>o/2-(_.z-(h+u)/2)*d;i.lineJoin=i.lineCap="round";for(let[_,m]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=_,i.strokeStyle=m,i.beginPath(),i.moveTo(f(e[0]),g(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(f(e[x]),g(e[x]),(f(e[x])+f(e[x+1]))/2,(g(e[x])+g(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(f(e.at(-1))-5,g(e.at(-1))-5,10,10)}X("#mpOpen").onclick=()=>{on("mp"),Ss(""),Ss()};X("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));X("#ageGo").onclick=()=>{let n=+X("#ageMonth").value,t=+X("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){X("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);vt.set("mpAge",i>=13),X("#ageYear").value="",X("#ageMonth").value="",X("#mpNote").textContent="",Ss(),X("#mp h2").focus()};X("#mpCreate").onclick=()=>my(bx());var Ey=()=>{let n=Ep(X("#mpCode").value);n?my(n):X("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};X("#mpJoin").onclick=Ey;X("#mpCode").onkeydown=n=>{n.key==="Enter"&&Ey()};X("#mpLeave").onclick=gy;X("#mpFollow").onclick=()=>{let n=le&&[...le.peers.values()].find(t=>t.k);n&&Xn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...wp.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(le){le.say(e),ya(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));X("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${le.code}`:le.code;try{await navigator.clipboard.writeText(t),X("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{X("#mpNote").textContent=t}};X("#mpTrack").append(new Option("Today's track",""),...ai.map(([n,t],e)=>new Option(`${Ye[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>X("#mpTrack").value?X("#mpTrack").value+(X("#mpMirror").checked?"m":"")+(X("#mpStorm").checked?"s":""):ti()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])X(n).onclick=()=>{let e=t();le?.go(e),Xn(e)};addEventListener("pagehide",()=>{qs(),le?.leave()});X("#toToday").onclick=()=>{Di=null,wc()};X("#random").onclick=()=>Xn("practice-"+Math.random().toString(36).slice(2,8));var Fm=()=>Le?sa(Le)?hT():Xn(Qu(Le)):(le?.go(Q.id),Xn(Q.id));X("#again").onclick=Fm;X("#restart").onclick=()=>Xn(Q.id);X("#resume").onclick=Gf;async function wy(n,t){if(ui&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{X("#resNote").textContent=t}}X("#watch").onclick=()=>{Be.paused=!1,Cm("watch")};X("#events").onclick=()=>{ST(),on("eventList")};X("#eventsBack").onclick=()=>on("pause");function ST(){X("#eventRows").replaceChildren(...Q.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{ey(n.x,n.z,n.h),Gf(),yi(n.name,1.6)},t.append(e,i,r),t}))}X("#photo").onclick=()=>{Be.shot="Free",Be.free.yaw=E.h+2.6,Cm("photo")};X("#filmBack").onclick=Im;X("#filmPlay").onclick=()=>{Be.paused=!Be.paused,Ec()};X("#filmSpeed").onclick=()=>{Be.speed={1:.5,.5:.25,.25:1}[Be.speed],Ec()};X("#filmShot").onclick=()=>{Be.shot=ef[(ef.indexOf(Be.shot)+1)%ef.length],Ec()};X("#filmAt").oninput=n=>{Be.seek(+n.target.value),Je.clear(),bc()};X("#filmSnap").onclick=async()=>{un.render();let n=[ki.gameName,Q.name+(Q.mirror?" (mirrored)":""),fn==="watch"&&ci(ly)].filter(Boolean).join(", ");X("#filmNote").textContent=await Kx(tr.domElement,n,`boot-sprint-${Q.id}.png`,ui)};{let n=new Map,t=X("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?Cf(-r*.008,o*.006):n.size===2&&Cf(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>Cf(0,0,Math.exp(Rt(i.deltaY,-120,120)*.002)),{passive:!0})}X("#share").onclick=n=>wy(n.currentTarget,Tm);X("#shareGhost").onclick=n=>wy(n.currentTarget,Nf);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?wc():on(n.dataset.go));X("#mute").textContent=_i.muted?"Sound off":"Sound on";X("#mute").onclick=n=>{ff({muted:!_i.muted}),n.currentTarget.textContent=_i.muted?"Sound off":"Sound on",n.currentTarget.blur()};var X_=document.querySelectorAll("input.vol");for(let n of X_)n.value=Math.round(_i.volume*100),n.oninput=()=>{ff({volume:n.value/100});for(let t of X_)t.value=n.value},n.onchange=()=>hn(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(no.volume*100),n.oninput=()=>{im(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,Qp,{capture:!0});X("#auto").checked=Es;X("#steerHelp").checked=Pf;X("#brakeDrift").checked=Ks;X("#auto").onchange=n=>{Om(n.target.checked),vt.set("auto",Es)};X("#steerHelp").onchange=n=>{Pf=n.target.checked,vt.set("help",Pf)};X("#brakeDrift").onchange=n=>{Ks=n.target.checked,vt.set("brakeDrift",Ks),Ar.words(ui,Es,Ks)};function Om(n){Es=n,X("#auto").checked=n,document.body.classList.toggle("auto",n),Ar.words(ui,Es,Ks)}Om(Es);X("#pauseBtn").onclick=n=>{n.currentTarget.blur(),Hf()};function Wf(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===un.match);for(let n of io)X("#gfx-"+n).checked=un.settings[n];X("#gfxAuto").hidden=!un.chosen,X("#gfxNote").textContent=un.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${un.settings.level[0].toUpperCase()+un.settings.level.slice(1)}. It steps down if the race runs slowly.`}var Ty=()=>{Wf(),on("gfx")},Bm=()=>on($t==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=Ty;X("#gfxBack").onclick=Bm;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{un.pick(n.dataset.preset),Wf()};for(let n of io)X("#gfx-"+n).onchange=t=>{un.toggle(n,t.target.checked),Wf()};X("#gfxAuto").onclick=()=>{un.automatic(),Wf(),X("#gfxBack").focus()};var ao=null;function lo(n=""){X("#keyRows").replaceChildren(...Object.entries(ra).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=ts(t).join(" or "),o.textContent=ao===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{ao=t,lo(`Press the new key for "${e}". Esc cancels.`),X(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),X("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=ts(t.dataset.key).join(" or ");Ar.words(ui,Es,Ks)}function bT(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=ao,e=ra[t][0];ao=null,n.code==="Escape"?lo("Nothing changed."):lo(t_(t,n.code)?`"${e}" is now ${ts(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),X(`#keyRows [data-action=${t}]`).focus()}X("#keysOpen").onclick=()=>{lo(),on("keys")};X("#keysReset").onclick=()=>{ao=null,e_(),lo("The keys are back to how they started.")};X("#keysBack").onclick=X("#savesBack").onclick=()=>{ao=null,Ty()};lo();i_().then(()=>lo());var bm=!1;X("#savesOpen").onclick=()=>{bm=!1,X("#wipe").textContent="Delete everything saved",X("#saveNote").textContent="",X("#saveText").value="",on("saves")};X("#saveCopy").onclick=async()=>{qs();let n=await a_();X("#saveText").value=n;try{await navigator.clipboard.writeText(n),X("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{X("#saveText").select(),X("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};X("#saveLoad").onclick=async()=>{let n=await l_(X("#saveText").value);if(n<0)return void(X("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");X("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,kp(),setTimeout(()=>location.reload(),1400)};X("#wipe").onclick=()=>{if(!bm){bm=!0,X("#wipe").textContent="Press again to delete it all",X("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}kp(),vt.drop(()=>!0),location.reload()};var Ay=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(X("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?Im():e&&n.target!==X("#filmAt")?(n.preventDefault(),Cf(...e)):n.code==="Space"&&fn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),X("#filmPlay").click());return}if(ao)return void bT(n);if(n.code==="Escape")return X("#gfx").classList.contains("on")?Bm():void($t==="paused"?Gf():Hf());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if($t==="done")return Fm();if($t==="menu"&&X("#title").classList.contains("on"))return Xn(Di?.id||ti())}if($t!=="race"&&$t!=="done")return;let t=nf(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!(Le&&$t==="done"))return Xn(Q.id);if($t==="race"){if(t==="camera")return Sy();if(t==="reset"&&Ve<=0)return Bf();if(t==="nitro"){n.preventDefault(),n.repeat||Sc();return}Ay.includes(t)&&(Ke[t]=!0,n.preventDefault(),ui&&Ry(!1),!n.repeat&&(t==="drift"||t==="brake"&&Ks)&&(E.tap=.2))}}});addEventListener("keyup",n=>{let t=nf(n.code);Ay.includes(t)&&(Ke[t]=!1)});addEventListener("blur",Hf);addEventListener("contextmenu",n=>{$t==="race"&&n.preventDefault()});function Ry(n){n===ui&&document.body.classList.contains("touch")===n||(ui=n,document.body.classList.toggle("touch",n),Om(vt.get("auto")??n))}ui&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&Ry(!0)},{capture:!0});var ET=I_(Ke,n=>{if(X("#film").classList.contains("on")){(n==="ok"||n==="pause")&&Im();return}n==="pause"?X("#gfx").classList.contains("on")?Bm():$t==="paused"?Gf():Hf():n==="reset"&&$t==="race"&&Ve<=0?Bf():n==="nitro"?Sc():n==="ok"&&($t==="done"||$t==="menu"&&X("#title").classList.contains("on"))&&($t==="done"?Fm():Xn(Di?.id||ti()))});document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),Ke[n.dataset.k]=e,e&&E&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&Ks)&&(E.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var co=X("#steer"),Em=co.querySelectorAll("b"),yc=null,Cy=n=>{let t=co.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);Ke.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),Em[0].classList.toggle("on",Ke.axis>0),Em[1].classList.toggle("on",Ke.axis<0)},wT=n=>{if(n.pointerId===yc){yc=null,Ke.axis=0;for(let t of Em)t.classList.remove("on")}};co.addEventListener("pointerdown",n=>{n.preventDefault(),yc=n.pointerId,co.setPointerCapture?.(yc),Cy(n)});co.addEventListener("pointermove",n=>{n.pointerId===yc&&Cy(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])co.addEventListener(n,wT);co.addEventListener("contextmenu",n=>n.preventDefault());X("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),Sc()});X("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());X("#tNitro").onclick=n=>{n.detail===0&&Sc()};X("#tReset").onclick=()=>{$t==="race"&&Ve<=0&&Bf()};var Tf=0,Af=0;function TT(n){$t==="race"&&(++Tf<=0||(Af+=Math.min(1,n),!(Tf<120&&Af<3)&&(Tf=un.report(Tf/Af)?-30:0,Af=0)))}var Ma=!!vt.get("fps"),hm=0,um=performance.now();X("#fps").hidden=!Ma;X("#gfx-fps").checked=Ma;X("#gfx-fps").onchange=n=>{Ma=n.target.checked,vt.set("fps",Ma),X("#fps").hidden=!Ma};function AT(n){hm++,!(n-um<500)&&(Ma&&(X("#fps").textContent=`${Math.round(hm*1e3/(n-um))} fps`),hm=0,um=n)}var ba=1/120,$_=performance.now(),dc=0,Ff=0,q_=0,Ys=null,Js=be.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function RT(){Ys={P:E,x:E.x,y:E.y,z:E.z,h:E.h},be.forEach((n,t)=>Js[t].from.copy(Js[t].to)),ry(ba),oy(ba),be.forEach((n,t)=>{Js[t].to.copy(n.car.position),Js[t].from.distanceToSquared(Js[t].to)>16&&Js[t].from.copy(Js[t].to)})}function CT(n,t){if($t!=="race"||Ys?.P!==E||Math.hypot(E.x-Ys.x,E.z-Ys.z)>4)return Ff=0,gc(n,t);let e=dc/ba,{x:i,y:s,z:r,h:o}=E;Ff=ba-dc,E.x=Ce(Ys.x,i,e),E.y=Ce(Ys.y,s,e),E.z=Ce(Ys.z,r,e),E.h=Ys.h+Ie(Ys.h,o)*e,Q.roam||be.forEach((a,l)=>a.car.position.lerpVectors(Js[l].from,Js[l].to,e)),gc(n,t),Object.assign(E,{x:i,y:s,z:r,h:o})}function Iy(n){let t=(n-$_)/1e3,e=Math.min(.1,t);for($_=n,dc+=e,j_=ET(),TT(t),AT(n);dc>=ba;)$t==="race"&&RT(),dc-=ba;$t==="done"&&!fn&&!le&&!In&&(ay-=e)<0&&cy("back"),fn==="photo"?(gc(0,n),pf(!1,0)):fn?(aT(e),gc(Be.paused?0:e*Be.speed,n)):$t!=="paused"?CT(e,n):(pf(!1,0),xy()),gm>0&&(gm-=e)<=0&&(X("#msg").textContent=""),_m>0&&(_m-=e)<=0&&(X("#toast").textContent=""),($t!=="paused"||fn||(q_-=e)<=0)&&(un.render(),q_=1/6),requestAnimationFrame(Iy)}y_();Gp();wc();var Y_=location.hash.startsWith("#room=")&&Ep(location.hash);Y_&&(X("#mpCode").value=Y_,on("mp"),Ss(ki.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(Iy);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={keys:Ke,step:n=>{ry(n),oy(n)},start:Xn,rivals:be,nitro:Sc,get P(){return E},get track(){return Q},get state(){return $t},get clock(){return Ne},gfx:un,skip:()=>{Ve=0},respawn:Bf,get share(){return Tm},get ghostLink(){return Nf},get guest(){return hi},get rec(){return oo},packGhost:Tp,unpackGhost:Ap,makeBand:nm,get cup(){return Le},add:xn,most:Xl,goals:cf,badges:hf,total:Ze,stars:eo,reel:Be,get film(){return fn},get late(){return Ff},camera:Se,renderer:tr,scene:Pn,draw:gc});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
