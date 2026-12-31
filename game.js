(()=>{var T0=0,Td=1,A0=2;var Nr=1,R0=2,Wo=3,lr=0,Tn=1,Fe=2,Is=0,cr=1,qn=2,Ad=3,Rd=4,C0=5;var Ur=100,I0=101,P0=102,L0=103,D0=104,N0=200,U0=201,F0=202,O0=203,Cd=204,Id=205,B0=206,z0=207,k0=208,H0=209,G0=210,V0=211,W0=212,X0=213,$0=214,rh=0,oh=1,ah=2,To=3,lh=4,ch=5,hh=6,uh=7,fl=0,q0=1,Y0=2,cs=0,dl=1,pl=2,ml=3,Fr=4,gl=5,xl=6,_l=7;var Pd=300,Ps=301,hr=302,yl=303,vl=304,Qs=1e3,ns=1001,fh=1002,on=1003,kh=1004;var Ld=1005;var Qn=1006,Z0=1007;var Or=1008;var fi=1009,Dd=1010,Nd=1011,Xo=1012,Hh=1013,qi=1014,ii=1015,An=1016,Gh=1017,Vh=1018,Br=1020,Ud=35902,Fd=35899,Od=1021,Bd=1022,Yi=1023,ss=1026,hs=1027,Wh=1028,Xh=1029,ur=1030,$h=1031;var qh=1033,Ml=33776,Sl=33777,bl=33778,El=33779,Yh=35840,Zh=35841,Jh=35842,Kh=35843,jh=36196,Qh=37492,tu=37496,eu=37488,nu=37489,wl=37490,iu=37491,su=37808,ru=37809,ou=37810,au=37811,lu=37812,cu=37813,hu=37814,uu=37815,fu=37816,du=37817,pu=37818,mu=37819,gu=37820,xu=37821,_u=36492,yu=36494,vu=36495,Mu=36283,Su=36284,Tl=36285,bu=36286;var Fa=2300,dh=2301,ih=2302,pd=2303,md=2400,gd=2401,xd=2402;var J0=3200;var $o=0,K0=1,Ls="",vn="srgb",Oa="srgb-linear",Ba="linear",Ue="srgb";var sh=7680;var j0=519,Q0=512,tg=513,eg=514,zd=515,ng=516,ig=517,kd=518,Hd=519,Gd=35044;var Vd="300 es",Li=2e3,Ao=2001;function gy(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var xy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xy.Float16Array=Float16Array);function _y(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sg(){let n=za("canvas");return n.style.display="block",n}var Fm={},Ro=null;function ka(...n){let t="THREE."+n.shift();Ro?Ro("log",t,...n):console.log(t,...n)}function rg(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function le(...n){n=rg(n);let t="THREE."+n.shift();if(Ro)Ro("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function he(...n){n=rg(n);let t="THREE."+n.shift();if(Ro)Ro("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Di(...n){let t=n.join(" ");t in Fm||(Fm[t]=!0,le(...n))}function og(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ag={[rh]:rh,[ah]:hh,[lh]:lh,[To]:ch,[oh]:oh,[hh]:ah,[uh]:uh,[ch]:To},rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Om=1234567,La=Math.PI/180,Co=180/Math.PI;function Ds(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[t&255]+Xn[t>>8&255]+"-"+Xn[t>>16&15|64]+Xn[t>>24&255]+"-"+Xn[e&63|128]+Xn[e>>8&255]+"-"+Xn[e>>16&255]+Xn[e>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function Wd(n,t){return(n%t+t)%t}function yy(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function vy(n,t,e){return n!==t?(e-n)/(t-n):0}function Da(n,t,e){return(1-e)*n+e*t}function My(n,t,e,i){return Da(n,t,1-Math.exp(-e*i))}function Sy(n,t=1){return t-Math.abs(Wd(n,t*2)-t)}function by(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ey(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function wy(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ty(n,t){return n+Math.random()*(t-n)}function Ay(n){return n*(.5-Math.random())}function Ry(n){n!==void 0&&(Om=n);let t=Om+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cy(n){return n*La}function Iy(n){return n*Co}function Py(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ly(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Al(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Dy(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),m=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*m,a*c);break;case"YZY":n.set(l*m,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*m,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Eu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Eu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function $d(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Eu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var wu={DEG2RAD:La,RAD2DEG:Co,generateUUID:Ds,clamp:_e,euclideanModulo:Wd,mapLinear:yy,inverseLerp:vy,lerp:Da,damp:My,pingpong:Sy,smoothstep:by,smootherstep:Ey,randInt:wy,randFloat:Ty,randFloatSpread:Ay,seededRandom:Ry,degToRad:Cy,radToDeg:Iy,isPowerOfTwo:Py,ceilPowerOfTwo:Ly,floorPowerOfTwo:Al,setQuaternionFromProperEuler:Dy,normalize:$d,denormalize:Xd},mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ni=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],m=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(u!==_||l!==m||c!==d||h!==g){let f=l*m+c*d+h*g+u*_;f<0&&(m=-m,d=-d,g=-g,_=-_,f=-f);let x=1-a;if(f<.9995){let v=Math.acos(f),E=Math.sin(v);x=Math.sin(x*v)/E,a=Math.sin(a*v)/E,l=l*x+m*a,c=c*x+d*a,h=h*x+g*a,u=u*x+_*a}else{l=l*x+m*a,c=c*x+d*a,h=h*x+g*a,u=u*x+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],m=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*m,t[e+1]=l*g+h*m+c*u-a*d,t[e+2]=c*g+h*d+a*m-l*u,t[e+3]=h*g-a*u-l*m-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),m=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=m*h*u+c*d*g,this._y=c*d*u-m*h*g,this._z=c*h*g+m*d*u,this._w=c*h*u-m*d*g;break;case"YXZ":this._x=m*h*u+c*d*g,this._y=c*d*u-m*h*g,this._z=c*h*g-m*d*u,this._w=c*h*u+m*d*g;break;case"ZXY":this._x=m*h*u-c*d*g,this._y=c*d*u+m*h*g,this._z=c*h*g+m*d*u,this._w=c*h*u-m*d*g;break;case"ZYX":this._x=m*h*u-c*d*g,this._y=c*d*u+m*h*g,this._z=c*h*g-m*d*u,this._w=c*h*u+m*d*g;break;case"YZX":this._x=m*h*u+c*d*g,this._y=c*d*u+m*h*g,this._z=c*h*g-m*d*u,this._w=c*h*u-m*d*g;break;case"XZY":this._x=m*h*u-c*d*g,this._y=c*d*u-m*h*g,this._z=c*h*g+m*d*u,this._w=c*h*u+m*d*g;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],m=i+a+u;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Hf.copy(this).projectOnVector(t),this.sub(Hf)}reflect(t){return this.sub(Hf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hf=new G,Bm=new Ni,me=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],m=i[2],d=i[5],g=i[8],_=s[0],f=s[3],x=s[6],v=s[1],E=s[4],M=s[7],w=s[2],y=s[5],p=s[8];return r[0]=o*_+a*v+l*w,r[3]=o*f+a*E+l*y,r[6]=o*x+a*M+l*p,r[1]=c*_+h*v+u*w,r[4]=c*f+h*E+u*y,r[7]=c*x+h*M+u*p,r[2]=m*_+d*v+g*w,r[5]=m*f+d*E+g*y,r[8]=m*x+d*M+g*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,m=a*l-h*r,d=c*r-o*l,g=e*u+i*m+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=m*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gf.makeScale(t,e)),this}rotate(t){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gf.makeRotation(-t)),this}translate(t,e){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gf=new me,zm=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),km=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ny(){let n={enabled:!0,workingColorSpace:Oa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ue&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(s.r=wo(s.r),s.g=wo(s.g),s.b=wo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ls?Ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Oa]:{primaries:t,whitePoint:i,transfer:Ba,toXYZ:zm,fromXYZ:km,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:i,transfer:Ue,toXYZ:zm,fromXYZ:km,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}var Ee=Ny();function ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var oo,ph=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{oo===void 0&&(oo=za("canvas")),oo.width=t.width,oo.height=t.height;let s=oo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=oo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=za("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ws(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ws(e[i]/255)*255):e[i]=ws(e[i]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Uy=0,Io=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vf(s[o].image)):r.push(Vf(s[o]))}else r=Vf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Vf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ph.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var Fy=0,Wf=new G,ti=class n extends rs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ns,s=ns,r=Qn,o=Or,a=Yi,l=fi,c=n.DEFAULT_ANISOTROPY,h=Ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fy++}),this.uuid=Ds(),this.name="",this.source=new Io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wf).x}get height(){return this.source.getSize(Wf).y}get depth(){return this.source.getSize(Wf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qs:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case fh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qs:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case fh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Pd;ti.DEFAULT_ANISOTROPY=1;var $e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],m=l[1],d=l[5],g=l[9],_=l[2],f=l[6],x=l[10];if(Math.abs(h-m)<.01&&Math.abs(u-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(d+1)/2,w=(x+1)/2,y=(h+m)/4,p=(u+_)/4,S=(g+f)/4;return E>M&&E>w?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=y/i,r=p/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=y/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=p/r,s=S/r),this.set(i,s,r,e),this}let v=Math.sqrt((f-g)*(f-g)+(u-_)*(u-_)+(m-h)*(m-h));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(u-_)/v,this.z=(m-h)/v,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mh=class extends rs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ti({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Io(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends mh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ha=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gh=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var De=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,m,d,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,m,d,g,_,f)}set(t,e,i,s,r,o,a,l,c,h,u,m,d,g,_,f){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=m,x[3]=d,x[7]=g,x[11]=_,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ao.setFromMatrixColumn(t,0).length(),r=1/ao.setFromMatrixColumn(t,1).length(),o=1/ao.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let m=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=m-_*c,e[9]=-a*l,e[2]=_-m*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let m=l*h,d=l*u,g=c*h,_=c*u;e[0]=m+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+m*a,e[10]=o*l}else if(t.order==="ZXY"){let m=l*h,d=l*u,g=c*h,_=c*u;e[0]=m-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-m*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let m=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=m*c+_,e[1]=l*u,e[5]=_*c+m,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let m=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-m*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=m-_*u}else if(t.order==="XZY"){let m=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=m*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Oy,t,By)}lookAt(t,e,i){let s=this.elements;return xi.subVectors(t,e),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),Zs.crossVectors(i,xi),Zs.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),Zs.crossVectors(i,xi)),Zs.normalize(),Sc.crossVectors(xi,Zs),s[0]=Zs.x,s[4]=Sc.x,s[8]=xi.x,s[1]=Zs.y,s[5]=Sc.y,s[9]=xi.y,s[2]=Zs.z,s[6]=Sc.z,s[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],m=i[9],d=i[13],g=i[2],_=i[6],f=i[10],x=i[14],v=i[3],E=i[7],M=i[11],w=i[15],y=s[0],p=s[4],S=s[8],P=s[12],A=s[1],L=s[5],B=s[9],U=s[13],O=s[2],q=s[6],et=s[10],z=s[14],W=s[3],X=s[7],Y=s[11],F=s[15];return r[0]=o*y+a*A+l*O+c*W,r[4]=o*p+a*L+l*q+c*X,r[8]=o*S+a*B+l*et+c*Y,r[12]=o*P+a*U+l*z+c*F,r[1]=h*y+u*A+m*O+d*W,r[5]=h*p+u*L+m*q+d*X,r[9]=h*S+u*B+m*et+d*Y,r[13]=h*P+u*U+m*z+d*F,r[2]=g*y+_*A+f*O+x*W,r[6]=g*p+_*L+f*q+x*X,r[10]=g*S+_*B+f*et+x*Y,r[14]=g*P+_*U+f*z+x*F,r[3]=v*y+E*A+M*O+w*W,r[7]=v*p+E*L+M*q+w*X,r[11]=v*S+E*B+M*et+w*Y,r[15]=v*P+E*U+M*z+w*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],m=t[10],d=t[14],g=t[3],_=t[7],f=t[11],x=t[15],v=l*d-c*m,E=a*d-c*u,M=a*m-l*u,w=o*d-c*h,y=o*m-l*h,p=o*u-a*h;return e*(_*v-f*E+x*M)-i*(g*v-f*w+x*y)+s*(g*E-_*w+x*p)-r*(g*M-_*y+f*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],m=t[10],d=t[11],g=t[12],_=t[13],f=t[14],x=t[15],v=e*a-i*o,E=e*l-s*o,M=e*c-r*o,w=i*l-s*a,y=i*c-r*a,p=s*c-r*l,S=h*_-u*g,P=h*f-m*g,A=h*x-d*g,L=u*f-m*_,B=u*x-d*_,U=m*x-d*f,O=v*U-E*B+M*L+w*A-y*P+p*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/O;return t[0]=(a*U-l*B+c*L)*q,t[1]=(s*B-i*U-r*L)*q,t[2]=(_*p-f*y+x*w)*q,t[3]=(m*y-u*p-d*w)*q,t[4]=(l*A-o*U-c*P)*q,t[5]=(e*U-s*A+r*P)*q,t[6]=(f*M-g*p-x*E)*q,t[7]=(h*p-m*M+d*E)*q,t[8]=(o*B-a*A+c*S)*q,t[9]=(i*A-e*B-r*S)*q,t[10]=(g*y-_*M+x*v)*q,t[11]=(u*M-h*y-d*v)*q,t[12]=(a*P-o*L-l*S)*q,t[13]=(e*L-i*P+s*S)*q,t[14]=(_*E-g*w-f*v)*q,t[15]=(h*w-u*E+m*v)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,m=r*c,d=r*h,g=r*u,_=o*h,f=o*u,x=a*u,v=l*c,E=l*h,M=l*u,w=i.x,y=i.y,p=i.z;return s[0]=(1-(_+x))*w,s[1]=(d+M)*w,s[2]=(g-E)*w,s[3]=0,s[4]=(d-M)*y,s[5]=(1-(m+x))*y,s[6]=(f+v)*y,s[7]=0,s[8]=(g+E)*p,s[9]=(f-v)*p,s[10]=(1-(m+_))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ao.set(s[0],s[1],s[2]).length(),a=ao.set(s[4],s[5],s[6]).length(),l=ao.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Hi.copy(this);let c=1/o,h=1/a,u=1/l;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=h,Hi.elements[5]*=h,Hi.elements[6]*=h,Hi.elements[8]*=u,Hi.elements[9]*=u,Hi.elements[10]*=u,e.setFromRotationMatrix(Hi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Li,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),m=(e+t)/(e-t),d=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Li)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ao)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Li,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),m=-(e+t)/(e-t),d=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Li)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ao)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ao=new G,Hi=new De,Oy=new G(0,0,0),By=new G(1,1,1),Zs=new G,Sc=new G,xi=new G,Hm=new De,Gm=new Ni,yi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gm.setFromEuler(this),this.setFromQuaternion(Gm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zy=0,Vm=new G,lo=new Ni,vs=new De,bc=new G,Ma=new G,ky=new G,Hy=new Ni,Wm=new G(1,0,0),Xm=new G(0,1,0),$m=new G(0,0,1),qm={type:"added"},Gy={type:"removed"},co={type:"childadded",child:null},Xf={type:"childremoved",child:null},$f=!0,qf=!0,an=class n extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new yi,i=new Ni,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new me}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=$f,this.matrixWorldAutoUpdate=qf,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.multiply(lo),this}rotateOnWorldAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.premultiply(lo),this}rotateX(t){return this.rotateOnAxis(Wm,t)}rotateY(t){return this.rotateOnAxis(Xm,t)}rotateZ(t){return this.rotateOnAxis($m,t)}translateOnAxis(t,e){return Vm.copy(t).applyQuaternion(this.quaternion),this.position.add(Vm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wm,t)}translateY(t){return this.translateOnAxis(Xm,t)}translateZ(t){return this.translateOnAxis($m,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bc.copy(t):bc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(Ma,bc,this.up):vs.lookAt(bc,Ma,this.up),this.quaternion.setFromRotationMatrix(vs),s&&(vs.extractRotation(s.matrixWorld),lo.setFromRotationMatrix(vs),this.quaternion.premultiply(lo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qm),co.child=t,this.dispatchEvent(co),co.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gy),Xf.child=t,this.dispatchEvent(Xf),Xf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vs.multiply(t.parent.matrixWorld)),t.applyMatrix4(vs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qm),co.child=t,this.dispatchEvent(co),co.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,t,ky),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,Hy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),m=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),m.length>0&&(i.skeletons=m),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$f}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$f=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qf=t}};an.DEFAULT_UP=new G(0,1,0);var Re=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vy={type:"move"},Po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let f=e.getJointPose(_,i),x=this._getHandJoint(c,_);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],m=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&m>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},lg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function Yf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=Wd(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Yf(o,r,t+1/3),this.g=Yf(o,r,t),this.b=Yf(o,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function i(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let i=lg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}copyLinearToSRGB(t){return this.r=wo(t.r),this.g=wo(t.g),this.b=wo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return Ee.workingToColorSpace($n.copy(this),t),Math.round(_e($n.r*255,0,255))*65536+Math.round(_e($n.g*255,0,255))*256+Math.round(_e($n.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace($n.copy(this),e);let i=$n.r,s=$n.g,r=$n.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace($n.copy(this),e),t.r=$n.r,t.g=$n.g,t.b=$n.b,t}getStyle(t=vn){Ee.workingToColorSpace($n.copy(this),t);let e=$n.r,i=$n.g,s=$n.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Sr),Gi.s===0&&(Gi.h=Sr.h),Sr.s===0&&(Sr.h=Gi.h);let i=Da(Gi.h,Sr.h,e),s=Da(Gi.s,Sr.s,e),r=Da(Gi.l,Sr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new wt;wt.NAMES=lg;var Ar=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new wt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rr=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vi=new G,Ms=new G,Zf=new G,Ss=new G,ho=new G,uo=new G,Ym=new G,Jf=new G,Kf=new G,jf=new G,Qf=new $e,td=new $e,ed=new $e,Lo=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vi.subVectors(t,e),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vi.subVectors(s,e),Ms.subVectors(i,e),Zf.subVectors(t,e);let o=Vi.dot(Vi),a=Vi.dot(Ms),l=Vi.dot(Zf),c=Ms.dot(Ms),h=Ms.dot(Zf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let m=1/u,d=(c*l-a*h)*m,g=(o*h-a*l)*m;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ss.x),l.addScaledVector(o,Ss.y),l.addScaledVector(a,Ss.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Qf.setScalar(0),td.setScalar(0),ed.setScalar(0),Qf.fromBufferAttribute(t,e),td.fromBufferAttribute(t,i),ed.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qf,r.x),o.addScaledVector(td,r.y),o.addScaledVector(ed,r.z),o}static isFrontFacing(t,e,i,s){return Vi.subVectors(i,e),Ms.subVectors(t,e),Vi.cross(Ms).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),Ms.subVectors(this.a,this.b),Vi.cross(Ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ho.subVectors(s,i),uo.subVectors(r,i),Jf.subVectors(t,i);let l=ho.dot(Jf),c=uo.dot(Jf);if(l<=0&&c<=0)return e.copy(i);Kf.subVectors(t,s);let h=ho.dot(Kf),u=uo.dot(Kf);if(h>=0&&u<=h)return e.copy(s);let m=l*u-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(ho,o);jf.subVectors(t,r);let d=ho.dot(jf),g=uo.dot(jf);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(uo,a);let f=h*g-d*u;if(f<=0&&u-h>=0&&d-g>=0)return Ym.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Ym,a);let x=1/(f+_+m);return o=_*x,a=m*x,e.copy(i).addScaledVector(ho,o).addScaledVector(uo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},os=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wi):Wi.fromBufferAttribute(r,o),Wi.applyMatrix4(t.matrixWorld),this.expandByPoint(Wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ec.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ec.copy(i.boundingBox)),Ec.applyMatrix4(t.matrixWorld),this.union(Ec)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wi),Wi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Sa),wc.subVectors(this.max,Sa),fo.subVectors(t.a,Sa),po.subVectors(t.b,Sa),mo.subVectors(t.c,Sa),!nd(Wy,fo,po,mo,wc)))return!1;Js.subVectors(po,fo),Ks.subVectors(mo,po),br.subVectors(fo,mo);let e=[0,-Js.z,Js.y,0,-Ks.z,Ks.y,0,-br.z,br.y,Js.z,0,-Js.x,Ks.z,0,-Ks.x,br.z,0,-br.x,-Js.y,Js.x,0,-Ks.y,Ks.x,0,-br.y,br.x,0];return nd(e,fo,po,mo,wc)?(Tc.crossVectors(Js,Ks),e=[Tc.x,Tc.y,Tc.z],nd(e,fo,po,mo,wc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bs=[new G,new G,new G,new G,new G,new G,new G,new G],Wi=new G,Ec=new os,fo=new G,po=new G,mo=new G,Js=new G,Ks=new G,br=new G,Sa=new G,wc=new G,Tc=new G,Er=new G,Wy=[1,0,0,0,1,0,0,0,1];function nd(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Er.fromArray(n,r);let a=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),l=t.dot(Er),c=e.dot(Er),h=i.dot(Er);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var yn=new G,Ac=new mt,Xy=0,je=class extends rs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Gd,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=t!==void 0?Eu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ac.fromBufferAttribute(this,e),Ac.applyMatrix3(t),this.setXY(e,Ac.x,Ac.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$d(t,this.array)}};var Do=class extends je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var No=class extends je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends je{constructor(t,e,i){super(new Float32Array(t),e,i)}},$y=new os,ba=new G,id=new G,as=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$y.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);let e=ba.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ba,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(id.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(id)),this.expandByPoint(ba.copy(t.center).sub(id))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qy=0,Pi=new De,sd=new an,go=new G,_i=new os,Ea=new os,ts=new G,Rc=new G,Cc=new G,xe=class n extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gy(t)?No:Do)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new me().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,i){return Pi.makeTranslation(t,e,i),this.applyMatrix4(Pi),this}scale(t,e,i){return Pi.makeScale(t,e,i),this.applyMatrix4(Pi),this}lookAt(t){return sd.lookAt(t),sd.updateMatrix(),this.applyMatrix4(sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(Rc.addVectors(this.boundingBox.min,_i.min),Cc.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Rc),this.boundingBox.expandByPoint(Cc)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ea.setFromBufferAttribute(a),this.morphTargetsRelative?(Rc.addVectors(_i.min,Ea.min),Cc.addVectors(_i.max,Ea.max),_i.expandByPoint(Rc),_i.expandByPoint(Cc)):(_i.expandByPoint(Ea.min),_i.expandByPoint(Ea.max))}_i.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ts.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ts));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ts.fromBufferAttribute(a,c),l&&(go.fromBufferAttribute(t,c),ts.add(go)),s=Math.max(s,i.distanceToSquared(ts))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new je(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new G,l[P]=new G;let h=new G,u=new G,m=new G,d=new mt,g=new mt,_=new mt,f=new G,x=new G;function v(P,A,L){c[P]=c[A]=c[L]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,A),m.fromBufferAttribute(i,L),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,L),u.sub(h),m.sub(h),g.sub(d),_.sub(d);let B=1/(g.x*_.y-_.x*g.y);isFinite(B)&&(f.copy(u).multiplyScalar(_.y).addScaledVector(m,-g.y).multiplyScalar(B),x.copy(m).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(B),a[P].add(f),a[A].add(f),a[L].add(f),l[P].add(x),l[A].add(x),l[L].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,A=E.length;P<A;++P){let L=E[P],B=L.start,U=L.count;for(let O=B,q=Math.min(t.count,B+U);O<q;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new G,w=new G,y=new G,p=new G;function S(P){y.fromBufferAttribute(s,P),p.copy(y);let A=a[P];M.copy(A),M.sub(y.multiplyScalar(y.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),w.crossVectors(p,A);let B=w.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,B)}for(let P=0,A=i.count;P<A;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,d=i.count;m<d;m++)i.setXYZ(m,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(t)for(let m=0,d=t.count;m<d;m+=3){let g=t.getX(m+0),_=t.getX(m+1),f=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,f),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(m+0,h.x,h.y,h.z),i.setXYZ(m+1,h.x,h.y,h.z),i.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ts.fromBufferAttribute(t,e),ts.normalize(),t.setXYZ(e,ts.x,ts.y,ts.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,m=new c.constructor(l.length*h),d=0,g=0;for(let _=0,f=l.length;_<f;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let x=0;x<h;x++)m[g++]=c[d++]}return new je(m,h,u)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let m=c[h],d=t(m,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,m=c.length;u<m;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let m=0,d=u.length;m<d;m++)h.push(u[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Va=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gd,this.updateRanges=[],this.version=0,this.uuid=Ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Zm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ds()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Kn=new G,Uo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Eu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Kn.fromBufferAttribute(this,e),Kn.applyMatrix4(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Kn.fromBufferAttribute(this,e),Kn.applyNormalMatrix(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Kn.fromBufferAttribute(this,e),Kn.transformDirection(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$d(t,this.data.array)}},rd=new G,Yy=new G,Zy=new me,Xi=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=rd.subVectors(i,e).cross(Yy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(rd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Zy.getNormalMatrix(t),s=this.coplanarPoint(rd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jy=0,vi=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=cr,this.side=lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cd,this.blendDst=Id,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=To,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=j0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sh,this.stencilZFail=sh,this.stencilZPass=sh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new mt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Mi=class extends vi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xo,wa=new G,_o=new G,yo=new G,vo=new mt,Ta=new mt,cg=new De,Ic=new G,Aa=new G,Pc=new G,Jm=new mt,od=new mt,Km=new mt,Ui=class extends an{constructor(t=new Mi){if(super(),this.isSprite=!0,this.type="Sprite",xo===void 0){xo=new xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Va(e,5);xo.setIndex([0,1,2,0,2,3]),xo.setAttribute("position",new Uo(i,3,0,!1)),xo.setAttribute("uv",new Uo(i,2,3,!1))}this.geometry=xo,this.material=t,this.center=new mt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&he('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_o.setFromMatrixScale(this.matrixWorld),cg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),yo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_o.multiplyScalar(-yo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Lc(Ic.set(-.5,-.5,0),yo,o,_o,s,r),Lc(Aa.set(.5,-.5,0),yo,o,_o,s,r),Lc(Pc.set(.5,.5,0),yo,o,_o,s,r),Jm.set(0,0),od.set(1,0),Km.set(1,1);let a=t.ray.intersectTriangle(Ic,Aa,Pc,!1,wa);if(a===null&&(Lc(Aa.set(-.5,.5,0),yo,o,_o,s,r),od.set(0,1),a=t.ray.intersectTriangle(Ic,Pc,Aa,!1,wa),a===null))return;let l=t.ray.origin.distanceTo(wa);l<t.near||l>t.far||e.push({distance:l,point:wa.clone(),uv:Lo.getInterpolation(wa,Ic,Aa,Pc,Jm,od,Km,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Lc(n,t,e,i,s,r){vo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ta.x=r*vo.x-s*vo.y,Ta.y=s*vo.x+r*vo.y):Ta.copy(vo),n.copy(t),n.x+=Ta.x,n.y+=Ta.y,n.applyMatrix4(cg)}var Es=new G,ad=new G,Dc=new G,Nc=new G,Fo=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Es.copy(this.origin).addScaledVector(this.direction,e),Es.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ad.copy(t).add(e).multiplyScalar(.5),Dc.copy(e).sub(t).normalize(),Nc.copy(this.origin).sub(ad);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Dc),a=Nc.dot(this.direction),l=-Nc.dot(Dc),c=Nc.lengthSq(),h=Math.abs(1-o*o),u,m,d,g;if(h>0)if(u=o*l-a,m=o*a-l,g=r*h,u>=0)if(m>=-g)if(m<=g){let _=1/h;u*=_,m*=_,d=u*(u+o*m+2*a)+m*(o*u+m+2*l)+c}else m=r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*l)+c;else m=-r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*l)+c;else m<=-g?(u=Math.max(0,-(-o*r+a)),m=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+m*(m+2*l)+c):m<=g?(u=0,m=Math.min(Math.max(-r,-l),r),d=m*(m+2*l)+c):(u=Math.max(0,-(o*r+a)),m=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+m*(m+2*l)+c);else m=o>0?-r:r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ad).addScaledVector(Dc,m),d}intersectSphere(t,e){if(t.radius<0)return null;Es.subVectors(t.center,this.origin);let i=Es.dot(this.direction),s=Es.dot(Es)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return c>=0?(i=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(i=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),h>=0?(r=(t.min.y-m.y)*h,o=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,o=(t.min.y-m.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-m.z)*u,l=(t.max.z-m.z)*u):(a=(t.max.z-m.z)*u,l=(t.min.z-m.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Es)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,m=t.y-o.y,d=t.z-o.z,g=e.x-o.x,_=e.y-o.y,f=e.z-o.z,x=i.x-o.x,v=i.y-o.y,E=i.z-o.z,M=Math.abs(l),w=Math.abs(c),y=Math.abs(h),p,S,P,A,L,B,U,O,q,et,z,W;if(M>=w&&M>=y?(P=l,B=u,q=g,W=x,l>=0?(p=c,S=h,A=m,L=d,U=_,O=f,et=v,z=E):(p=h,S=c,A=d,L=m,U=f,O=_,et=E,z=v)):w>=y?(P=c,B=m,q=_,W=v,c>=0?(p=h,S=l,A=d,L=u,U=f,O=g,et=E,z=x):(p=l,S=h,A=u,L=d,U=g,O=f,et=x,z=E)):(P=h,B=d,q=f,W=E,h>=0?(p=l,S=c,A=u,L=m,U=g,O=_,et=x,z=v):(p=c,S=l,A=m,L=u,U=_,O=g,et=v,z=x)),P===0)return null;let X=p/P,Y=S/P,F=1/P,Q=A-X*B,ct=L-Y*B,K=U-X*q,gt=O-Y*q,ft=et-X*W,Et=z-Y*W,pt=ft*gt-Et*K,It=Q*Et-ct*ft,ne=K*ct-gt*Q;if(s){if(pt<0||It<0||ne<0)return null}else if((pt<0||It<0||ne<0)&&(pt>0||It>0||ne>0))return null;let kt=pt+It+ne;if(kt===0)return null;let Kt=F*(pt*B+It*q+ne*W);return(kt>0?Kt<0:Kt>0)?null:this.at(Kt/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jm=new De,wr=new Fo,Uc=new as,Qm=new G,Fc=new G,Oc=new G,Bc=new G,t0=new G,e0=new G,n0=new G,zc=new mt,kc=new mt,Hc=new mt,ld=new $e,Gc=new $e,i0=new G,Vc=new G,ae=class extends an{constructor(t=new xe,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Gc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(ld.fromBufferAttribute(o[c],e),a?Gc.addScaledVector(ld,u):Gc.addScaledVector(ld.sub(i),u))}i.add(Gc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uc.copy(i.boundingSphere),Uc.applyMatrix4(r),wr.copy(t.ray).recast(t.near),!(Uc.containsPoint(wr.origin)===!1&&(wr.intersectSphere(Uc,Qm)===null||wr.origin.distanceToSquared(Qm)>(t.far-t.near)**2))&&(jm.copy(r).invert(),wr.copy(t.ray).applyMatrix4(jm),!(i.boundingBox!==null&&wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,wr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,m=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=m.length;g<_;g++){let f=m[g],x=o[f.materialIndex],v=Math.max(f.start,d.start),E=Math.min(a.count,Math.min(f.start+f.count,d.start+d.count));for(let M=v,w=E;M<w;M+=3){let y=a.getX(M),p=a.getX(M+1),S=a.getX(M+2);s=Wc(this,x,t,i,c,h,u,y,p,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let f=g,x=_;f<x;f+=3){let v=a.getX(f),E=a.getX(f+1),M=a.getX(f+2);s=Wc(this,o,t,i,c,h,u,v,E,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=m.length;g<_;g++){let f=m[g],x=o[f.materialIndex],v=Math.max(f.start,d.start),E=Math.min(l.count,Math.min(f.start+f.count,d.start+d.count));for(let M=v,w=E;M<w;M+=3){let y=M,p=M+1,S=M+2;s=Wc(this,x,t,i,c,h,u,y,p,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let f=g,x=_;f<x;f+=3){let v=f,E=f+1,M=f+2;s=Wc(this,o,t,i,c,h,u,v,E,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Ky(n,t,e,i,s,r,o,a){let l;if(t.side===Tn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===lr,a),l===null)return null;Vc.copy(a),Vc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Vc);return c<e.near||c>e.far?null:{distance:c,point:Vc.clone(),object:n}}function Wc(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Fc),n.getVertexAttribute("position",l,Oc),n.getVertexAttribute("position",c,Bc);let h=Ky(n,t,e,i,Fc,Oc,Bc,i0);if(h){let u=new G;Lo.getBarycoord(i0,Fc,Oc,Bc,u),s&&(n.getVertexAttribute("uv",a,zc),n.getVertexAttribute("uv",l,kc),n.getVertexAttribute("uv",c,Hc),h.uv=new mt().addScaledVector(zc,u.x).addScaledVector(kc,u.y).addScaledVector(Hc,u.z)),r&&(n.getVertexAttribute("uv1",a,zc),n.getVertexAttribute("uv1",l,kc),n.getVertexAttribute("uv1",c,Hc),h.uv1=new mt().addScaledVector(zc,u.x).addScaledVector(kc,u.y).addScaledVector(Hc,u.z)),o&&(n.getVertexAttribute("normal",a,t0),n.getVertexAttribute("normal",l,e0),n.getVertexAttribute("normal",c,n0),h.normal=new G().addScaledVector(t0,u.x).addScaledVector(e0,u.y).addScaledVector(n0,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new G,materialIndex:0};Lo.getNormal(Fc,Oc,Bc,m.normal),h.face=m,h.barycoord=u}return h}var Wa=class extends ti{constructor(t=null,e=1,i=1,s,r,o,a,l,c=on,h=on,u,m){super(null,o,a,l,c,h,s,r,u,m),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oo=class extends je{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mo=new De,s0=new De,Xc=[],r0=new os,jy=new De,Ra=new ae,Ca=new as,Ts=class extends ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Oo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new os),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Mo),r0.copy(t.boundingBox).applyMatrix4(Mo),this.boundingBox.union(r0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Mo),Ca.copy(t.boundingSphere).applyMatrix4(Mo),this.boundingSphere.union(Ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(i),t.ray.intersectsSphere(Ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mo),s0.multiplyMatrices(i,Mo),Ra.matrixWorld=s0,Ra.raycast(t,Xc);for(let o=0,a=Xc.length;o<a;o++){let l=Xc[o];l.instanceId=r,l.object=this,e.push(l)}Xc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Oo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wa(new Float32Array(s*this.count),s,this.count,Wh,ii));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Tr=new as,Qy=new mt(.5,.5),$c=new G,tr=class{constructor(t=new Xi,e=new Xi,i=new Xi,s=new Xi,r=new Xi,o=new Xi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Li,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],m=r[6],d=r[7],g=r[8],_=r[9],f=r[10],x=r[11],v=r[12],E=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,x-g,w-v).normalize(),s[1].setComponents(c+o,d+h,x+g,w+v).normalize(),s[2].setComponents(c+a,d+u,x+_,w+E).normalize(),s[3].setComponents(c-a,d-u,x-_,w-E).normalize(),i)s[4].setComponents(l,m,f,M).normalize(),s[5].setComponents(c-l,d-m,x-f,w-M).normalize();else if(s[4].setComponents(c-l,d-m,x-f,w-M).normalize(),e===Li)s[5].setComponents(c+l,d+m,x+f,w+M).normalize();else if(e===Ao)s[5].setComponents(l,m,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(t){Tr.center.set(0,0,0);let e=Qy.distanceTo(t.center);return Tr.radius=.7071067811865476+e,Tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if($c.x=s.normal.x>0?t.max.x:t.min.x,$c.y=s.normal.y>0?t.max.y:t.min.y,$c.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($c)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},o0=new De,xh=class n{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];o0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new tr),i[s].setFromProjectionMatrix(o0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new tr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var er=class extends vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},_h=new G,yh=new G,a0=new De,Ia=new Fo,qc=new as,cd=new G,l0=new G,vh=class extends an{constructor(t=new xe,e=new er){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)_h.fromBufferAttribute(e,s-1),yh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=_h.distanceTo(yh);t.setAttribute("lineDistance",new Xt(i,1))}else le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qc.copy(i.boundingSphere),qc.applyMatrix4(s),qc.radius+=r,t.ray.intersectsSphere(qc)===!1)return;a0.copy(s).invert(),Ia.copy(t.ray).applyMatrix4(a0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,m=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,f=g-1;_<f;_+=c){let x=h.getX(_),v=h.getX(_+1),E=Yc(this,t,Ia,l,x,v,_);E&&e.push(E)}if(this.isLineLoop){let _=h.getX(g-1),f=h.getX(d),x=Yc(this,t,Ia,l,_,f,g-1);x&&e.push(x)}}else{let d=Math.max(0,o.start),g=Math.min(m.count,o.start+o.count);for(let _=d,f=g-1;_<f;_+=c){let x=Yc(this,t,Ia,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=Yc(this,t,Ia,l,g-1,d,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(_h.fromBufferAttribute(a,s),yh.fromBufferAttribute(a,r),e.distanceSqToSegment(_h,yh,cd,l0)>i)return;cd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(cd);if(!(c<t.near||c>t.far))return{distance:c,point:l0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var c0=new G,h0=new G,Cr=class extends vh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)c0.fromBufferAttribute(e,s),h0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+c0.distanceTo(h0);t.setAttribute("lineDistance",new Xt(i,1))}else le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var As=class extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},u0=new De,_d=new Fo,Zc=new as,Jc=new G,nr=class extends an{constructor(t=new xe,e=new As){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zc.copy(i.boundingSphere),Zc.applyMatrix4(s),Zc.radius+=r,t.ray.intersectsSphere(Zc)===!1)return;u0.copy(s).invert(),_d.copy(t.ray).applyMatrix4(u0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let m=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=m,_=d;g<_;g++){let f=c.getX(g);Jc.fromBufferAttribute(u,f),f0(Jc,f,l,s,t,e,this)}}else{let m=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=m,_=d;g<_;g++)Jc.fromBufferAttribute(u,g),f0(Jc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function f0(n,t,e,i,s,r,o){let a=_d.distanceSqToPoint(n);if(a<e){let l=new G;_d.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Xa=class extends ti{constructor(t=[],e=Ps,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$i=class extends ti{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Rs=class extends ti{constructor(t,e,i=qi,s,r,o,a=on,l=on,c,h=ss,u=1){if(h!==ss&&h!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:u};super(m,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Io(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$a=class extends Rs{constructor(t,e=qi,i=Ps,s,r,o=on,a=on,l,c=ss){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qa=class extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pn=class n extends xe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],m=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function g(_,f,x,v,E,M,w,y,p,S,P){let A=M/p,L=w/S,B=M/2,U=w/2,O=y/2,q=p+1,et=S+1,z=0,W=0,X=new G;for(let Y=0;Y<et;Y++){let F=Y*L-U;for(let Q=0;Q<q;Q++){let ct=Q*A-B;X[_]=ct*v,X[f]=F*E,X[x]=O,c.push(X.x,X.y,X.z),X[_]=0,X[f]=0,X[x]=y>0?1:-1,h.push(X.x,X.y,X.z),u.push(Q/p),u.push(1-Y/S),z+=1}}for(let Y=0;Y<S;Y++)for(let F=0;F<p;F++){let Q=m+F+q*Y,ct=m+F+q*(Y+1),K=m+(F+1)+q*(Y+1),gt=m+(F+1)+q*Y;l.push(Q,ct,gt),l.push(ct,K,gt),W+=6}a.addGroup(d,W,P),d+=W,m+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ir=class n extends xe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new G,h=new mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,m=3;u<=e;u++,m+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[m]/t+1)/2,h.y=(o[m+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ei=class n extends xe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],m=[],d=[],g=0,_=[],f=i/2,x=0;v(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(m,3)),this.setAttribute("uv",new Xt(d,2));function v(){let M=new G,w=new G,y=0,p=(e-t)/i;for(let S=0;S<=r;S++){let P=[],A=S/r,L=A*(e-t)+t;for(let B=0;B<=s;B++){let U=B/s,O=U*l+a,q=Math.sin(O),et=Math.cos(O);w.x=L*q,w.y=-A*i+f,w.z=L*et,u.push(w.x,w.y,w.z),M.set(q,p,et).normalize(),m.push(M.x,M.y,M.z),d.push(U,1-A),P.push(g++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let A=_[P][S],L=_[P+1][S],B=_[P+1][S+1],U=_[P][S+1];(t>0||P!==0)&&(h.push(A,L,U),y+=3),(e>0||P!==r-1)&&(h.push(L,B,U),y+=3)}c.addGroup(x,y,0),x+=y}function E(M){let w=g,y=new mt,p=new G,S=0,P=M===!0?t:e,A=M===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,f*A,0),m.push(0,A,0),d.push(.5,.5),g++;let L=g;for(let B=0;B<=s;B++){let O=B/s*l+a,q=Math.cos(O),et=Math.sin(O);p.x=P*et,p.y=f*A,p.z=P*q,u.push(p.x,p.y,p.z),m.push(0,A,0),y.x=q*.5+.5,y.y=et*.5*A+.5,d.push(y.x,y.y),g++}for(let B=0;B<s;B++){let U=w+B,O=L+B;M===!0?h.push(O,O+1,U):h.push(O+1,O,U),S+=3}c.addGroup(x,S,M===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sr=class n extends ei{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ya=class n extends xe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new G,M=new G,w=new G;for(let y=0;y<e.length;y+=3)d(e[y+0],E),d(e[y+1],M),d(e[y+2],w),l(E,M,w,v)}function l(v,E,M,w){let y=w+1,p=[];for(let S=0;S<=y;S++){p[S]=[];let P=v.clone().lerp(M,S/y),A=E.clone().lerp(M,S/y),L=y-S;for(let B=0;B<=L;B++)B===0&&S===y?p[S][B]=P:p[S][B]=P.clone().lerp(A,B/L)}for(let S=0;S<y;S++)for(let P=0;P<2*(y-S)-1;P++){let A=Math.floor(P/2);P%2===0?(m(p[S][A+1]),m(p[S+1][A]),m(p[S][A])):(m(p[S][A+1]),m(p[S+1][A+1]),m(p[S+1][A]))}}function c(v){let E=new G;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(v),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let v=new G;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let M=f(v)/2/Math.PI+.5,w=x(v)/Math.PI+.5;o.push(M,1-w)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let E=o[v+0],M=o[v+2],w=o[v+4],y=Math.max(E,M,w),p=Math.min(E,M,w);y>.9&&p<.1&&(E<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function m(v){r.push(v.x,v.y,v.z)}function d(v,E){let M=v*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function g(){let v=new G,E=new G,M=new G,w=new G,y=new mt,p=new mt,S=new mt;for(let P=0,A=0;P<r.length;P+=9,A+=6){v.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),y.set(o[A+0],o[A+1]),p.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),w.copy(v).add(E).add(M).divideScalar(3);let L=f(w);_(y,A+0,v,L),_(p,A+2,E,L),_(S,A+4,M,L)}}function _(v,E,M,w){w<0&&v.x===1&&(o[E]=v.x-1),M.x===0&&M.z===0&&(o[E]=w/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Ln=class n extends Ya{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],m=i[s+1]-h,d=(o-h)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new mt:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new G,s=[],r=[],o=[],a=new G,l=new De;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),m<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(_e(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(_e(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Bo=class extends Si{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=l-this.aX,d=c-this.aY;l=m*h-d*u+this.aX,c=m*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mh=class extends Bo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qd(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let m=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;m*=h,d*=h,s(o,a,m,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var d0=new G,p0=new G,hd=new qd,ud=new qd,fd=new qd,zo=class extends Si{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new G){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(p0.subVectors(s[0],s[1]).add(s[0]),c=p0);let u=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(d0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=d0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(m),d),f=Math.pow(m.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),f<1e-4&&(f=_),hd.initNonuniformCatmullRom(c.x,u.x,m.x,h.x,g,_,f),ud.initNonuniformCatmullRom(c.y,u.y,m.y,h.y,g,_,f),fd.initNonuniformCatmullRom(c.z,u.z,m.z,h.z,g,_,f)}else this.curveType==="catmullrom"&&(hd.initCatmullRom(c.x,u.x,m.x,h.x,this.tension),ud.initCatmullRom(c.y,u.y,m.y,h.y,this.tension),fd.initCatmullRom(c.z,u.z,m.z,h.z,this.tension));return i.set(hd.calc(l),ud.calc(l),fd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function m0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function tv(n,t){let e=1-n;return e*e*t}function ev(n,t){return 2*(1-n)*n*t}function nv(n,t){return n*n*t}function Na(n,t,e,i){return tv(n,t)+ev(n,e)+nv(n,i)}function iv(n,t){let e=1-n;return e*e*e*t}function sv(n,t){let e=1-n;return 3*e*e*n*t}function rv(n,t){return 3*(1-n)*n*n*t}function ov(n,t){return n*n*n*t}function Ua(n,t,e,i,s){return iv(n,t)+sv(n,e)+rv(n,i)+ov(n,s)}var Za=class extends Si{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ua(t,s.x,r.x,o.x,a.x),Ua(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sh=class extends Si{constructor(t=new G,e=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new G){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ua(t,s.x,r.x,o.x,a.x),Ua(t,s.y,r.y,o.y,a.y),Ua(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ja=class extends Si{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bh=class extends Si{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends Si{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Na(t,s.x,r.x,o.x),Na(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eh=class extends Si{constructor(t=new G,e=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new G){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Na(t,s.x,r.x,o.x),Na(t,s.y,r.y,o.y),Na(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends Si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(m0(a,l.x,c.x,h.x,u.x),m0(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},yd=Object.freeze({__proto__:null,ArcCurve:Mh,CatmullRomCurve3:zo,CubicBezierCurve:Za,CubicBezierCurve3:Sh,EllipseCurve:Bo,LineCurve:Ja,LineCurve3:bh,QuadraticBezierCurve:Ka,QuadraticBezierCurve3:Eh,SplineCurve:ja}),wh=class extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yd[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new yd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qa=class extends wh{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ja(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ka(this.currentPoint.clone(),new mt(t,e),new mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Za(this.currentPoint.clone(),new mt(t,e),new mt(i,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ja(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Bo(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ci=class extends Qa{constructor(t){super(t),this.uuid=Ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Qa().fromJSON(s))}return this}};function av(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=hg(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=fv(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let m=e;m<s;m+=e){let d=n[m],g=n[m+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return tl(r,o,e,a,l,c,0),o}function hg(n,t,e,i,s){let r;if(s===bv(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=g0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=g0(o/i|0,n[o],n[o+1],r);return r&&ko(r,r.next)&&(nl(r),r=r.next),r}function Ir(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ko(e,e.next)||rn(e.prev,e,e.next)===0)){if(nl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function tl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&xv(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?cv(n,i,s,r):lv(n)){t.push(l.i,n.i,c.i),nl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=hv(Ir(n),t),tl(n,t,e,i,s,r,2)):o===2&&uv(n,t,e,i,s,r):tl(Ir(n),t,e,i,s,r,1);break}}}function lv(n){let t=n.prev,e=n,i=n.next;if(rn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),m=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=m&&g.y>=u&&g.y<=d&&Pa(s,a,r,l,o,c,g.x,g.y)&&rn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cv(n,t,e,i){let s=n.prev,r=n,o=n.next;if(rn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,m=o.y,d=Math.min(a,l,c),g=Math.min(h,u,m),_=Math.max(a,l,c),f=Math.max(h,u,m),x=vd(d,g,t,e,i),v=vd(_,f,t,e,i),E=n.prevZ,M=n.nextZ;for(;E&&E.z>=x&&M&&M.z<=v;){if(E.x>=d&&E.x<=_&&E.y>=g&&E.y<=f&&E!==s&&E!==o&&Pa(a,h,l,u,c,m,E.x,E.y)&&rn(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=d&&M.x<=_&&M.y>=g&&M.y<=f&&M!==s&&M!==o&&Pa(a,h,l,u,c,m,M.x,M.y)&&rn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=x;){if(E.x>=d&&E.x<=_&&E.y>=g&&E.y<=f&&E!==s&&E!==o&&Pa(a,h,l,u,c,m,E.x,E.y)&&rn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=f&&M!==s&&M!==o&&Pa(a,h,l,u,c,m,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function hv(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ko(i,s)&&fg(i,e,e.next,s)&&el(i,s)&&el(s,i)&&(t.push(i.i,e.i,s.i),nl(e),nl(e.next),e=n=s),e=e.next}while(e!==n);return Ir(e)}function uv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vv(o,a)){let l=dg(o,a);o=Ir(o,o.next),l=Ir(l,l.next),tl(o,t,e,i,s,r,0),tl(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function fv(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=hg(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(yv(c))}s.sort(dv);for(let r=0;r<s.length;r++)e=pv(s[r],e);return e}function dv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function pv(n,t){let e=mv(n,t);if(!e)return t;let i=dg(e,n);return Ir(i,i.next),Ir(e,e.next)}function mv(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ko(n,e))return e;do{if(ko(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ug(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);el(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&gv(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function gv(n,t){return rn(n.prev,n,t.prev)<0&&rn(t.next,n,n.next)<0}function xv(n,t,e,i){let s=n;do s.z===0&&(s.z=vd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_v(s)}function _v(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function vd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function yv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ug(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Pa(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&ug(n,t,e,i,s,r,o,a)}function vv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Mv(n,t)&&(el(n,t)&&el(t,n)&&Sv(n,t)&&(rn(n.prev,n,t.prev)||rn(n,t.prev,t))||ko(n,t)&&rn(n.prev,n,n.next)>0&&rn(t.prev,t,t.next)>0)}function rn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ko(n,t){return n.x===t.x&&n.y===t.y}function fg(n,t,e,i){let s=jc(rn(n,t,e)),r=jc(rn(n,t,i)),o=jc(rn(e,i,n)),a=jc(rn(e,i,t));return!!(s!==r&&o!==a||s===0&&Kc(n,e,t)||r===0&&Kc(n,i,t)||o===0&&Kc(e,n,i)||a===0&&Kc(e,t,i))}function Kc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function jc(n){return n>0?1:n<0?-1:0}function Mv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&fg(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function el(n,t){return rn(n.prev,n,n.next)<0?rn(n,t,n.next)>=0&&rn(n,n.prev,t)>=0:rn(n,t,n.prev)<0||rn(n,n.next,t)<0}function Sv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function dg(n,t){let e=Md(n.i,n.x,n.y),i=Md(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function g0(n,t,e,i){let s=Md(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function nl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Md(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Sd=class{static triangulate(t,e,i=2){return av(t,e,i)}},is=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];x0(t),_0(i,t);let o=t.length;e.forEach(x0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,_0(i,e[l]);let a=Sd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function x0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function _0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Cs=class n extends xe{constructor(t=new ci([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Ev,E,M=!1,w,y,p,S;if(x){E=x.getSpacedPoints(h),M=!0,m=!1;let ut=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(h,ut),y=new G,p=new G,S=new G}m||(f=0,d=0,g=0,_=0);let P=a.extractPoints(c),A=P.shape,L=P.holes;!is.isClockWise(A)&&(A=A.reverse());for(let ut=0,At=L.length;ut<At;ut++){let Z=L[ut];is.isClockWise(Z)&&(L[ut]=Z.reverse())}function U(ut){let Z=10000000000000001e-36,ot=ut[0];for(let tt=1;tt<=ut.length;tt++){let dt=tt%ut.length,lt=ut[dt],bt=lt.x-ot.x,Pt=lt.y-ot.y,zt=bt*bt+Pt*Pt,H=Math.max(Math.abs(lt.x),Math.abs(lt.y),Math.abs(ot.x),Math.abs(ot.y)),Ht=Z*H*H;if(zt<=Ht){ut.splice(dt,1),tt--;continue}ot=lt}}U(A),L.forEach(U);let O=L.length,q=A;for(let ut=0;ut<O;ut++){let At=L[ut];A=A.concat(At)}function et(ut,At,Z){return At||he("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(At,Z)}let z=A.length;function W(ut,At,Z){let ot,tt,dt,lt=ut.x-At.x,bt=ut.y-At.y,Pt=Z.x-ut.x,zt=Z.y-ut.y,H=lt*lt+bt*bt,Ht=lt*zt-bt*Pt;if(Math.abs(Ht)>Number.EPSILON){let Vt=Math.sqrt(H),te=Math.sqrt(Pt*Pt+zt*zt),Tt=At.x-bt/Vt,ve=At.y+lt/Vt,qt=Z.x-zt/te,ee=Z.y+Pt/te,D=((qt-Tt)*zt-(ee-ve)*Pt)/(lt*zt-bt*Pt);ot=Tt+lt*D-ut.x,tt=ve+bt*D-ut.y;let T=ot*ot+tt*tt;if(T<=2)return new mt(ot,tt);dt=Math.sqrt(T/2)}else{let Vt=!1;lt>Number.EPSILON?Pt>Number.EPSILON&&(Vt=!0):lt<-Number.EPSILON?Pt<-Number.EPSILON&&(Vt=!0):Math.sign(bt)===Math.sign(zt)&&(Vt=!0),Vt?(ot=-bt,tt=lt,dt=Math.sqrt(H)):(ot=lt,tt=bt,dt=Math.sqrt(H/2))}return new mt(ot/dt,tt/dt)}let X=[];for(let ut=0,At=q.length,Z=At-1,ot=ut+1;ut<At;ut++,Z++,ot++)Z===At&&(Z=0),ot===At&&(ot=0),X[ut]=W(q[ut],q[Z],q[ot]);let Y=[],F,Q=X.concat();for(let ut=0,At=O;ut<At;ut++){let Z=L[ut];F=[];for(let ot=0,tt=Z.length,dt=tt-1,lt=ot+1;ot<tt;ot++,dt++,lt++)dt===tt&&(dt=0),lt===tt&&(lt=0),F[ot]=W(Z[ot],Z[dt],Z[lt]);Y.push(F),Q=Q.concat(F)}let ct;if(f===0)ct=is.triangulateShape(q,L);else{let ut=[],At=[];for(let Z=0;Z<f;Z++){let ot=Z/f,tt=d*Math.cos(ot*Math.PI/2),dt=g*Math.sin(ot*Math.PI/2)+_;for(let lt=0,bt=q.length;lt<bt;lt++){let Pt=et(q[lt],X[lt],dt);It(Pt.x,Pt.y,-tt),ot===0&&ut.push(Pt)}for(let lt=0,bt=O;lt<bt;lt++){let Pt=L[lt];F=Y[lt];let zt=[];for(let H=0,Ht=Pt.length;H<Ht;H++){let Vt=et(Pt[H],F[H],dt);It(Vt.x,Vt.y,-tt),ot===0&&zt.push(Vt)}ot===0&&At.push(zt)}}ct=is.triangulateShape(ut,At)}let K=ct.length,gt=g+_;for(let ut=0;ut<z;ut++){let At=m?et(A[ut],Q[ut],gt):A[ut];M?(p.copy(w.normals[0]).multiplyScalar(At.x),y.copy(w.binormals[0]).multiplyScalar(At.y),S.copy(E[0]).add(p).add(y),It(S.x,S.y,S.z)):It(At.x,At.y,0)}for(let ut=1;ut<=h;ut++)for(let At=0;At<z;At++){let Z=m?et(A[At],Q[At],gt):A[At];M?(p.copy(w.normals[ut]).multiplyScalar(Z.x),y.copy(w.binormals[ut]).multiplyScalar(Z.y),S.copy(E[ut]).add(p).add(y),It(S.x,S.y,S.z)):It(Z.x,Z.y,u/h*ut)}for(let ut=f-1;ut>=0;ut--){let At=ut/f,Z=d*Math.cos(At*Math.PI/2),ot=g*Math.sin(At*Math.PI/2)+_;for(let tt=0,dt=q.length;tt<dt;tt++){let lt=et(q[tt],X[tt],ot);It(lt.x,lt.y,u+Z)}for(let tt=0,dt=L.length;tt<dt;tt++){let lt=L[tt];F=Y[tt];for(let bt=0,Pt=lt.length;bt<Pt;bt++){let zt=et(lt[bt],F[bt],ot);M?It(zt.x,zt.y+E[h-1].y,E[h-1].x+Z):It(zt.x,zt.y,u+Z)}}}ft(),Et();function ft(){let ut=s.length/3;if(m){let At=0,Z=z*At;for(let ot=0;ot<K;ot++){let tt=ct[ot];ne(tt[2]+Z,tt[1]+Z,tt[0]+Z)}At=h+f*2,Z=z*At;for(let ot=0;ot<K;ot++){let tt=ct[ot];ne(tt[0]+Z,tt[1]+Z,tt[2]+Z)}}else{for(let At=0;At<K;At++){let Z=ct[At];ne(Z[2],Z[1],Z[0])}for(let At=0;At<K;At++){let Z=ct[At];ne(Z[0]+z*h,Z[1]+z*h,Z[2]+z*h)}}i.addGroup(ut,s.length/3-ut,0)}function Et(){let ut=s.length/3,At=0;pt(q,At),At+=q.length;for(let Z=0,ot=L.length;Z<ot;Z++){let tt=L[Z];pt(tt,At),At+=tt.length}i.addGroup(ut,s.length/3-ut,1)}function pt(ut,At){let Z=ut.length;for(;--Z>=0;){let ot=Z,tt=Z-1;tt<0&&(tt=ut.length-1);for(let dt=0,lt=h+f*2;dt<lt;dt++){let bt=z*dt,Pt=z*(dt+1),zt=At+ot+bt,H=At+tt+bt,Ht=At+tt+Pt,Vt=At+ot+Pt;kt(zt,H,Ht,Vt)}}}function It(ut,At,Z){l.push(ut),l.push(At),l.push(Z)}function ne(ut,At,Z){Kt(ut),Kt(At),Kt(Z);let ot=s.length/3,tt=v.generateTopUV(i,s,ot-3,ot-2,ot-1);re(tt[0]),re(tt[1]),re(tt[2])}function kt(ut,At,Z,ot){Kt(ut),Kt(At),Kt(ot),Kt(At),Kt(Z),Kt(ot);let tt=s.length/3,dt=v.generateSideWallUV(i,s,tt-6,tt-3,tt-2,tt-1);re(dt[0]),re(dt[1]),re(dt[3]),re(dt[1]),re(dt[2]),re(dt[3])}function Kt(ut){s.push(l[ut*3+0]),s.push(l[ut*3+1]),s.push(l[ut*3+2])}function re(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return wv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new yd[s.type]().fromJSON(s)),new n(i,t.options)}},Ev={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new mt(r,o),new mt(a,l),new mt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],m=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],f=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new mt(o,1-l),new mt(c,1-u),new mt(m,1-g),new mt(_,1-x)]:[new mt(a,1-l),new mt(h,1-u),new mt(d,1-g),new mt(f,1-x)]}};function wv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ls=class n extends Ya{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},il=class n extends xe{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new G,m=new mt,d=new G,g=new G,_=new G,f=0,x=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:f=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,d.x=x*1,d.y=-f,d.z=x*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:f=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,d.x=x*1,d.y=-f,d.z=x*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let v=0;v<=e;v++){let E=i+v*h*s,M=Math.sin(E),w=Math.cos(E);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*M,u.y=t[y].y,u.z=t[y].x*w,o.push(u.x,u.y,u.z),m.x=v/e,m.y=y/(t.length-1),a.push(m.x,m.y);let p=l[3*y+0]*M,S=l[3*y+1],P=l[3*y+0]*w;c.push(p,S,P)}}for(let v=0;v<e;v++)for(let E=0;E<t.length-1;E++){let M=E+v*t.length,w=M,y=M+t.length,p=M+t.length+1,S=M+1;r.push(w,y,S),r.push(p,S,y)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var bi=class n extends xe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,m=e/l,d=[],g=[],_=[],f=[];for(let x=0;x<h;x++){let v=x*m-o;for(let E=0;E<c;E++){let M=E*u-r;g.push(M,-v,0),_.push(0,0,1),f.push(E/a),f.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let E=v+c*x,M=v+c*(x+1),w=v+1+c*(x+1),y=v+1+c*x;d.push(E,M,y),d.push(M,w,y)}this.setIndex(d),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},sl=class n extends xe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,m=(e-t)/s,d=new G,g=new mt;for(let _=0;_<=s;_++){for(let f=0;f<=i;f++){let x=r+f/i*o;d.x=u*Math.cos(x),d.y=u*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=m}for(let _=0;_<s;_++){let f=_*(i+1);for(let x=0;x<i;x++){let v=x+f,E=v,M=v+i+1,w=v+i+2,y=v+1;a.push(E,M,y),a.push(M,w,y)}}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Pr=class n extends xe{constructor(t=new ci([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(o,2));function c(h){let u=s.length/3,m=h.extractPoints(e),d=m.shape,g=m.holes;is.isClockWise(d)===!1&&(d=d.reverse());for(let f=0,x=g.length;f<x;f++){let v=g[f];is.isClockWise(v)===!0&&(g[f]=v.reverse())}let _=is.triangulateShape(d,g);for(let f=0,x=g.length;f<x;f++){let v=g[f];d=d.concat(v)}for(let f=0,x=d.length;f<x;f++){let v=d[f];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let f=0,x=_.length;f<x;f++){let v=_[f],E=v[0]+u,M=v[1]+u,w=v[2]+u;i.push(E,M,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Tv(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Tv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var zn=class n extends xe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new G,m=new G,d=[],g=[],_=[],f=[];for(let x=0;x<=i;x++){let v=[],E=x/i,M=o+E*a,w=t*Math.cos(M),y=Math.sqrt(t*t-w*w),p=0;x===0&&o===0?p=.5/e:x===i&&l===Math.PI&&(p=-.5/e);for(let S=0;S<=e;S++){let P=S/e,A=s+P*r;u.x=-y*Math.cos(A),u.y=w,u.z=y*Math.sin(A),g.push(u.x,u.y,u.z),m.copy(u).normalize(),_.push(m.x,m.y,m.z),f.push(P+p,1-E),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<e;v++){let E=h[x][v+1],M=h[x][v],w=h[x+1][v],y=h[x+1][v+1];(x!==0||o>0)&&d.push(E,M,y),(x!==i-1||l<Math.PI)&&d.push(M,w,y)}this.setIndex(d),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ni=class n extends xe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],m=new G,d=new G,g=new G;for(let _=0;_<=i;_++){let f=o+_/i*a;for(let x=0;x<=s;x++){let v=x/s*r;d.x=(t+e*Math.cos(f))*Math.cos(v),d.y=(t+e*Math.cos(f))*Math.sin(v),d.z=e*Math.sin(f),c.push(d.x,d.y,d.z),m.x=t*Math.cos(v),m.y=t*Math.sin(v),g.subVectors(d,m).normalize(),h.push(g.x,g.y,g.z),u.push(x/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let f=1;f<=s;f++){let x=(s+1)*_+f-1,v=(s+1)*(_-1)+f-1,E=(s+1)*(_-1)+f,M=(s+1)*_+f;l.push(x,v,M),l.push(v,E,M)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function zr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(y0(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(y0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Yn(n){let t={};for(let e=0;e<n.length;e++){let i=zr(n[e]);for(let s in i)t[s]=i[s]}return t}function y0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Av(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Yd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var Ns={clone:zr,merge:Yn},Rv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rv,this.fragmentShader=Cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zr(t.uniforms),this.uniformsGroups=Av(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[i].value=new me().fromArray(s.value);break;case"m4":this.uniforms[i].value=new De().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ho=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hi=class extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},rl=class extends hi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Lr=class extends vi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new wt(16777215),this.specular=new wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=fl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ui=class extends vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=fl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Th=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=J0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ah=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function So(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Qc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var rr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rh=class extends rr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:md,endingEnd:md}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gd:r=t,a=2*e-i;break;case xd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gd:o=t,l=2*i-e;break;case xd:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),_=g*g,f=_*g,x=-m*f+2*m*_-m*g,v=(1+m)*f+(-1.5-2*m)*_+(-.5+m)*g+1,E=(-1-d)*f+(1.5+d)*_+.5*g,M=d*f-d*_;for(let w=0;w!==a;++w)r[w]=x*o[h+w]+v*o[c+w]+E*o[l+w]+M*o[u+w];return r}},Ch=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let m=0;m!==a;++m)r[m]=o[c+m]*u+o[l+m]*h;return r}},Ih=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ph=class extends rr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),_=1-g;for(let f=0;f!==a;++f)r[f]=o[c+f]*_+o[l+f]*g;return r}let m=a*2,d=t-1;for(let g=0;g!==a;++g){let _=o[c+g],f=o[l+g],x=d*m+g*2,v=u[x],E=u[x+1],M=t*m+g*2,w=h[M],y=h[M+1],p=Pv(i,e,v,w,s);r[g]=pg(p,_,E,y,f)}return r}};function pg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Iv(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Pv(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=pg(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Iv(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ei=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=So(e,this.TimeBufferType),this.values=So(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:So(t.times,Array),values:So(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Qc(t.settings)&&(i.settings={inTangents:So(t.settings.inTangents,Array),outTangents:So(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ph(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fa:e=this.InterpolantFactoryMethodDiscrete;break;case dh:e=this.InterpolantFactoryMethodLinear;break;case ih:e=this.InterpolantFactoryMethodSmooth;break;case pd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return le("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return dh;case this.InterpolantFactoryMethodSmooth:return ih;case this.InterpolantFactoryMethodBezier:return pd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Qc(this.settings)&&(v0(this.settings.inTangents,t),v0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Qc(this.settings)&&(M0(this.settings.inTangents,t),M0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){he("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){he("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&_y(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){he("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ih,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,m=u-i,d=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[m+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,m=o*i;for(let d=0;d!==i;++d)e[m+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function v0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function M0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=dh;var or=class extends Ei{constructor(t,e,i){super(t,e,i)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Fa;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Lh=class extends Ei{constructor(t,e,i,s){super(t,e,i,s)}};Lh.prototype.ValueTypeName="color";var Dh=class extends Ei{constructor(t,e,i,s){super(t,e,i,s)}};Dh.prototype.ValueTypeName="number";var Nh=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ni.slerpFlat(r,0,o,c-a,o,c,l);return r}},ol=class extends Ei{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Nh(this.times,this.values,this.getValueSize(),t)}};ol.prototype.ValueTypeName="quaternion";ol.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends Ei{constructor(t,e,i){super(t,e,i)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Fa;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends Ei{constructor(t,e,i,s){super(t,e,i,s)}};Uh.prototype.ValueTypeName="vector";var Fh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=c.length;u<m;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mg=new Fh,Oh=class{constructor(t){this.manager=t!==void 0?t:mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Oh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Go=class extends an{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},al=class extends Go{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},dd=new De,S0=new G,b0=new G,Bh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;S0.setFromMatrixPosition(t.matrixWorld),e.position.copy(S0),b0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(b0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){dd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(dd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ao||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(dd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},th=new G,eh=new Ni,es=new G,ll=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(th,eh,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(th,eh,es.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(th,eh,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(th,eh,es.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},js=new G,E0=new mt,w0=new mt,jn=class extends ll{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(js.x,js.y).multiplyScalar(-t/js.z),js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(js.x,js.y).multiplyScalar(-t/js.z)}getViewSize(t,e){return this.getViewBounds(t,E0,w0),e.subVectors(w0,E0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(La*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Dr=class extends ll{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bd=class extends Bh{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cl=class extends Go{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new bd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},hl=class extends Go{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var bo=-90,Eo=1,Vo=class extends an{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jn(bo,Eo,t,e);s.layers=this.layers,this.add(s);let r=new jn(bo,Eo,t,e);r.layers=this.layers,this.add(r);let o=new jn(bo,Eo,t,e);o.layers=this.layers,this.add(o);let a=new jn(bo,Eo,t,e);a.layers=this.layers,this.add(a);let l=new jn(bo,Eo,t,e);l.layers=this.layers,this.add(l);let c=new jn(bo,Eo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ao)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,m,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},zh=class extends jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ul=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Lv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Lv(){this._document.hidden===!1&&this.reset()}var Zd="\\[\\]\\.:\\/",Dv=new RegExp("["+Zd+"]","g"),Jd="[^"+Zd+"]",Nv="[^"+Zd.replace("\\.","")+"]",Uv=/((?:WC+[\/:])*)/.source.replace("WC",Jd),Fv=/(WCOD+)?/.source.replace("WCOD",Nv),Ov=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jd),Bv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jd),zv=new RegExp("^"+Uv+Fv+Ov+Bv+"$"),kv=["material","materials","bones","map"],nh=["__proto__","constructor","prototype"],Ed=class{constructor(t,e,i){let s=i||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},en=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dv,"")}static parseTrackName(t){let e=zv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);kv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(nh.includes(i)||nh.includes(e.objectIndex)||nh.includes(s)||nh.includes(r)){he("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;he("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){he("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Ed;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aT=new Float32Array(1);var wd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Kd(n,t,e,i){let s=Hv(i);switch(e){case Od:return n*t;case Wh:return n*t/s.components*s.byteLength;case Xh:return n*t/s.components*s.byteLength;case ur:return n*t*2/s.components*s.byteLength;case $h:return n*t*2/s.components*s.byteLength;case Bd:return n*t*3/s.components*s.byteLength;case Yi:return n*t*4/s.components*s.byteLength;case qh:return n*t*4/s.components*s.byteLength;case Ml:case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bl:case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zh:case Kh:return Math.max(n,16)*Math.max(t,8)/4;case Yh:case Jh:return Math.max(n,8)*Math.max(t,8)/2;case jh:case Qh:case eu:case nu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tu:case wl:case iu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case su:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ru:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ou:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case au:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case lu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case cu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case hu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case uu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case fu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case du:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case pu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case mu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case gu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _u:case yu:case vu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Mu:case Su:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Tl:case bu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hv(n){switch(n){case fi:case Dd:return{byteLength:1,components:1};case Xo:case Nd:case An:return{byteLength:2,components:1};case Gh:case Vh:return{byteLength:2,components:4};case qi:case Hh:case ii:return{byteLength:4,components:1};case Ud:case Fd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Og(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function $v(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,m=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:m}}function i(l,c,h){let u=c.array,m=c.updateRanges;if(n.bindBuffer(h,l),m.length===0)n.bufferSubData(h,0,u);else{m.sort(s);let d=0;for(let g=1;g<m.length;g++){let _=m[d],f=m[g];f.start<=_.start+_.count+1?_.count=Math.max(_.count,f.start+f.count-_.start):(++d,m[d]=f)}m.length=d+1;for(let g=0,_=m.length;g<_;g++){let f=m[g];n.bufferSubData(h,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var qv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yv=`#ifdef USE_ALPHAHASH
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
#endif`,Zv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qv=`#ifdef USE_AOMAP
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
#endif`,tM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eM=`#ifdef USE_BATCHING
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
#endif`,nM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oM=`#ifdef USE_IRIDESCENCE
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
#endif`,aM=`#ifdef USE_BUMPMAP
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
#endif`,lM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gM=`#define PI 3.141592653589793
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
} // validated`,xM=`vec3 transformedNormal = objectNormal;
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
#endif`,_M=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,MM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,SM="gl_FragColor = linearToOutputTexel( gl_FragColor );",bM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,EM=`#ifdef USE_ENVMAP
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
#endif`,wM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,TM=`#ifdef USE_ENVMAP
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
#endif`,AM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,RM=`#ifdef USE_ENVMAP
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
#endif`,CM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,IM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,PM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,LM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DM=`#ifdef USE_GRADIENTMAP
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
}`,NM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,UM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,FM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,OM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,BM=`#ifdef USE_ANISOTROPY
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
#endif`,zM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,HM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,VM=`PhysicalMaterial material;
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
#endif`,WM=`uniform sampler2D dfgLUT;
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
}`,XM=`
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
#endif`,$M=`#if defined( RE_IndirectDiffuse )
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
#endif`,qM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ZM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n1=`#if defined( USE_POINTS_UV )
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
#endif`,i1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o1=`#if defined( USE_MORPHCOLORS )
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
#endif`,a1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`#ifdef USE_MORPHTARGETS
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
#endif`,c1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,m1=`#ifdef USE_NORMALMAP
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
#endif`,g1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P1=`float getShadowMask() {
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
}`,L1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D1=`#ifdef USE_SKINNING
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
#endif`,N1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,F1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k1=`#ifdef USE_TRANSMISSION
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
#endif`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q1=`uniform sampler2D t2D;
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`uniform float backgroundBlurriness;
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`#include <common>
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
}`,Q1=`#if DEPTH_PACKING == 3200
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
}`,tS=`#define DISTANCE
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
}`,eS=`#define DISTANCE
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
}`,nS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sS=`uniform float scale;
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
}`,rS=`uniform vec3 diffuse;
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
}`,oS=`#include <common>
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
}`,aS=`uniform vec3 diffuse;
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
}`,lS=`#define LAMBERT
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
}`,cS=`#define LAMBERT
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
}`,hS=`#define MATCAP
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
}`,uS=`#define MATCAP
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
}`,fS=`#define NORMAL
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
}`,dS=`#define NORMAL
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
}`,pS=`#define PHONG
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
}`,mS=`#define PHONG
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
}`,gS=`#define STANDARD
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
}`,xS=`#define STANDARD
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
}`,_S=`#define TOON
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
}`,yS=`#define TOON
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
}`,vS=`uniform float size;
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
}`,MS=`uniform vec3 diffuse;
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
}`,SS=`#include <common>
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
}`,bS=`uniform vec3 color;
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
}`,ES=`uniform float rotation;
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
}`,wS=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:qv,alphahash_pars_fragment:Yv,alphamap_fragment:Zv,alphamap_pars_fragment:Jv,alphatest_fragment:Kv,alphatest_pars_fragment:jv,aomap_fragment:Qv,aomap_pars_fragment:tM,batching_pars_vertex:eM,batching_vertex:nM,begin_vertex:iM,beginnormal_vertex:sM,bsdfs:rM,iridescence_fragment:oM,bumpmap_pars_fragment:aM,clipping_planes_fragment:lM,clipping_planes_pars_fragment:cM,clipping_planes_pars_vertex:hM,clipping_planes_vertex:uM,color_fragment:fM,color_pars_fragment:dM,color_pars_vertex:pM,color_vertex:mM,common:gM,defaultnormal_vertex:xM,displacementmap_pars_vertex:_M,displacementmap_vertex:yM,emissivemap_fragment:vM,emissivemap_pars_fragment:MM,colorspace_fragment:SM,colorspace_pars_fragment:bM,envmap_fragment:EM,envmap_common_pars_fragment:wM,envmap_pars_fragment:TM,envmap_pars_vertex:AM,envmap_physical_pars_fragment:BM,envmap_vertex:RM,fog_vertex:CM,fog_pars_vertex:IM,fog_fragment:PM,fog_pars_fragment:LM,gradientmap_pars_fragment:DM,lightmap_pars_fragment:NM,lights_lambert_fragment:UM,lights_lambert_pars_fragment:FM,lights_pars_begin:OM,lights_toon_fragment:zM,lights_toon_pars_fragment:kM,lights_phong_fragment:HM,lights_phong_pars_fragment:GM,lights_physical_fragment:VM,lights_physical_pars_fragment:WM,lights_fragment_begin:XM,lights_fragment_maps:$M,lights_fragment_end:qM,lightprobes_pars_fragment:YM,logdepthbuf_fragment:ZM,logdepthbuf_pars_fragment:JM,logdepthbuf_pars_vertex:KM,logdepthbuf_vertex:jM,map_fragment:QM,map_pars_fragment:t1,map_particle_fragment:e1,map_particle_pars_fragment:n1,metalnessmap_fragment:i1,metalnessmap_pars_fragment:s1,morphinstance_vertex:r1,morphcolor_vertex:o1,morphnormal_vertex:a1,morphtarget_pars_vertex:l1,morphtarget_vertex:c1,normal_fragment_begin:h1,normal_fragment_maps:u1,normal_pars_fragment:f1,normal_pars_vertex:d1,normal_vertex:p1,normalmap_pars_fragment:m1,clearcoat_normal_fragment_begin:g1,clearcoat_normal_fragment_maps:x1,clearcoat_pars_fragment:_1,iridescence_pars_fragment:y1,opaque_fragment:v1,packing:M1,premultiplied_alpha_fragment:S1,project_vertex:b1,dithering_fragment:E1,dithering_pars_fragment:w1,roughnessmap_fragment:T1,roughnessmap_pars_fragment:A1,shadowmap_pars_fragment:R1,shadowmap_pars_vertex:C1,shadowmap_vertex:I1,shadowmask_pars_fragment:P1,skinbase_vertex:L1,skinning_pars_vertex:D1,skinning_vertex:N1,skinnormal_vertex:U1,specularmap_fragment:F1,specularmap_pars_fragment:O1,tonemapping_fragment:B1,tonemapping_pars_fragment:z1,transmission_fragment:k1,transmission_pars_fragment:H1,uv_pars_fragment:G1,uv_pars_vertex:V1,uv_vertex:W1,worldpos_vertex:X1,background_vert:$1,background_frag:q1,backgroundCube_vert:Y1,backgroundCube_frag:Z1,cube_vert:J1,cube_frag:K1,depth_vert:j1,depth_frag:Q1,distance_vert:tS,distance_frag:eS,equirect_vert:nS,equirect_frag:iS,linedashed_vert:sS,linedashed_frag:rS,meshbasic_vert:oS,meshbasic_frag:aS,meshlambert_vert:lS,meshlambert_frag:cS,meshmatcap_vert:hS,meshmatcap_frag:uS,meshnormal_vert:fS,meshnormal_frag:dS,meshphong_vert:pS,meshphong_frag:mS,meshphysical_vert:gS,meshphysical_frag:xS,meshtoon_vert:_S,meshtoon_frag:yS,points_vert:vS,points_frag:MS,shadow_vert:SS,shadow_frag:bS,sprite_vert:ES,sprite_frag:wS},Il=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pn(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:Is});r.uniforms.tEquirect.value=e;let o=new ae(s,r),a=e.minFilter;return e.minFilter===Or&&(e.minFilter=Qn),new Vo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ru=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vo(1,10,null),this._boxMesh=new ae(new pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ps||t.mapping===hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=xg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cu(n,t,e){return new Il(n,{minFilter:Or,generateMipmaps:t,type:An,colorSpace:Oa,depthBuffer:e})}function Zo(n,t,e){return new Dn({name:n,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:Tn,blending:Is,depthTest:!1,depthWrite:!1})}function gg(n){return Zo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xg(n){return Zo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var TS=256,_g=256,AS=512,tp=class{constructor(t){this._cubeMapGenerator=new Ru(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Al(6/r),16),TS),a=Math.min(2*o,_g),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Cu(o,!1,!1),i.texture.minFilter=Qn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=RS());let m=this._blurMaterial.uniforms;return m.envMap.value=u.texture,m.falloff.value=-.5/(h*h),m.level.value=Math.log2(u.width/a),m.sourceSize.value=a,m.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ps||t.mapping===hr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Al(s),_g),AS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function RS(){return Zo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},fs={basic:{uniforms:Yn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Yn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Yn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Yn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Yn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new wt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Yn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Yn([Ot.points,Ot.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Yn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Yn([Ot.common,Ot.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Yn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Yn([Ot.sprite,Ot.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Yn([Ot.common,Ot.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Yn([Ot.lights,Ot.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};fs.physical={uniforms:Yn([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var Tu={r:0,b:0,g:0},CS=new De,Bg=new me;Bg.set(-1,0,0,0,1,0,0,0,1);function IS(n,t,e,i,s,r){let o=new wt(0),a=s===!0?0:1,l,c,h=null,u=0,m=null,d=new WeakMap,g=null;function _(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let p=y.mapping;(p===Ps||p===hr||p===yl||p===vl)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=f(w):y=t.get(y)}return y}function f(w){let y=w.background,p=d.get(w);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(w,p));let S=w.backgroundBlurriness;if(p.texture!==y||p.version!==y.pmremVersion||p.blurriness!==S){let P=y.image;if(!(P&&(y.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new tp(n)),p.renderTarget=g.fromTexture(y,S,p.renderTarget),p.texture!==y&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),y.addEventListener("dispose",p.onTextureDispose),p.texture=y),p.version=y.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function x(w){let y=!1,p=_(w);p===null?E(o,a):p&&p.isColor&&(E(p,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(w,y){let p=_(y);p&&p.isCubeTexture?(c===void 0&&(c=new ae(new pn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:zr(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(CS.makeRotationFromEuler(y.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bg),c.material.toneMapped=Ee.getTransfer(p.colorSpace)!==Ue,(h!==p||u!==p.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,m=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ae(new bi(2,2),new Dn({name:"BackgroundMaterial",uniforms:zr(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(p.colorSpace)!==Ue,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,m=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,y){w.getRGB(Tu,Yd(n)),e.buffers.color.setClear(Tu.r,Tu.g,Tu.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),a=y,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,E(o,a)},render:x,addToRenderList:v,dispose:M}}function PS(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(L,B,U,O,q){let et=!1,z=u(L,O,U,B);r!==z&&(r=z,c(r.object)),et=d(L,O,U,q),et&&g(L,O,U,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,M(L,B,U,O),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,B,U,O){let q=O.wireframe===!0,et=i[B.id];et===void 0&&(et={},i[B.id]=et);let z=L.isInstancedMesh===!0?L.id:0,W=et[z];W===void 0&&(W={},et[z]=W);let X=W[U.id];X===void 0&&(X={},W[U.id]=X);let Y=X[q];return Y===void 0&&(Y=m(l()),X[q]=Y),Y}function m(L){let B=[],U=[],O=[];for(let q=0;q<e;q++)B[q]=0,U[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:O,object:L,attributes:{},index:null}}function d(L,B,U,O){let q=r.attributes,et=B.attributes,z=0,W=U.getAttributes();for(let X in W)if(W[X].location>=0){let F=q[X],Q=et[X];if(Q===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),F===void 0||F.attribute!==Q||Q&&F.data!==Q.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function g(L,B,U,O){let q={},et=B.attributes,z=0,W=U.getAttributes();for(let X in W)if(W[X].location>=0){let F=et[X];F===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(F=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(F=L.instanceColor));let Q={};Q.attribute=F,F&&F.data&&(Q.data=F.data),q[X]=Q,z++}r.attributes=q,r.attributesNum=z,r.index=O}function _(){let L=r.newAttributes;for(let B=0,U=L.length;B<U;B++)L[B]=0}function f(L){x(L,0)}function x(L,B){let U=r.newAttributes,O=r.enabledAttributes,q=r.attributeDivisors;U[L]=1,O[L]===0&&(n.enableVertexAttribArray(L),O[L]=1),q[L]!==B&&(n.vertexAttribDivisor(L,B),q[L]=B)}function v(){let L=r.newAttributes,B=r.enabledAttributes;for(let U=0,O=B.length;U<O;U++)B[U]!==L[U]&&(n.disableVertexAttribArray(U),B[U]=0)}function E(L,B,U,O,q,et,z){z===!0?n.vertexAttribIPointer(L,B,U,q,et):n.vertexAttribPointer(L,B,U,O,q,et)}function M(L,B,U,O){_();let q=O.attributes,et=U.getAttributes(),z=B.defaultAttributeValues;for(let W in et){let X=et[W];if(X.location>=0){let Y=q[W];if(Y===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){let F=Y.normalized,Q=Y.itemSize,ct=t.get(Y);if(ct===void 0)continue;let K=ct.buffer,gt=ct.type,ft=ct.bytesPerElement,Et=gt===n.INT||gt===n.UNSIGNED_INT||Y.gpuType===Hh;if(Y.isInterleavedBufferAttribute){let pt=Y.data,It=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ne=Y.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let kt=0;kt<X.locationSize;kt++)x(X.location+kt,pt.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let kt=0;kt<X.locationSize;kt++)f(X.location+kt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let kt=0;kt<X.locationSize;kt++)E(X.location+kt,Q/X.locationSize,gt,F,It*ft,(ne+Q/X.locationSize*kt)*ft,Et)}else{if(Y.isInstancedBufferAttribute){for(let pt=0;pt<X.locationSize;pt++)x(X.location+pt,Y.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let pt=0;pt<X.locationSize;pt++)f(X.location+pt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let pt=0;pt<X.locationSize;pt++)E(X.location+pt,Q/X.locationSize,gt,F,Q*ft,Q/X.locationSize*pt*ft,Et)}}else if(z!==void 0){let F=z[W];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(X.location,F);break;case 3:n.vertexAttrib3fv(X.location,F);break;case 4:n.vertexAttrib4fv(X.location,F);break;default:n.vertexAttrib1fv(X.location,F)}}}}v()}function w(){P();for(let L in i){let B=i[L];for(let U in B){let O=B[U];for(let q in O){let et=O[q];for(let z in et)h(et[z].object),delete et[z];delete O[q]}}delete i[L]}}function y(L){if(i[L.id]===void 0)return;let B=i[L.id];for(let U in B){let O=B[U];for(let q in O){let et=O[q];for(let z in et)h(et[z].object),delete et[z];delete O[q]}}delete i[L.id]}function p(L){for(let B in i){let U=i[B];for(let O in U){let q=U[O];if(q[L.id]===void 0)continue;let et=q[L.id];for(let z in et)h(et[z].object),delete et[z];delete q[L.id]}}}function S(L){for(let B in i){let U=i[B],O=L.isInstancedMesh===!0?L.id:0,q=U[O];if(q!==void 0){for(let et in q){let z=q[et];for(let W in z)h(z[W].object),delete z[W];delete q[et]}delete U[O],Object.keys(U).length===0&&delete i[B]}}}function P(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:f,disableUnusedAttributes:v}}function LS(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let m=0;for(let d=0;d<h;d++)m+=c[d];e.update(m,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function DS(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Yi&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let S=p===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==fi&&p!==ii&&!S&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:x,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:w,samples:y}}function NS(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Xi,a=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let d=u.length!==0||m||i!==0||s;return s=m,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){e=h(u,m,0)},this.setState=function(u,m,d){let g=u.clippingPlanes,_=u.clipIntersection,f=u.clipShadows,x=n.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let v=r?0:i,E=v*4,M=x.clippingState||null;l.value=M,M=h(g,m,E,d);for(let w=0;w!==E;++w)M[w]=e[w];x.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,m,d,g){let _=u!==null?u.length:0,f=null;if(_!==0){if(f=l.value,g!==!0||f===null){let x=d+_*4,v=m.matrixWorldInverse;a.getNormalMatrix(v),(f===null||f.length<x)&&(f=new Float32Array(x));for(let E=0,M=d;E!==_;++E,M+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(f,M),f[M+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}var yg=256,US=3,FS=20,zg=256,kg=16,OS=3,BS=new G,zS=new wt,Yo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ru(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=BS}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,m=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(zS));let f=new Vo(i,s,h);return f.position.copy(a),f.update(l,t),l.autoClear=u,l.autoClearColor=m,l.autoClearDepth=d,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yg,Al(t))}_fromTexture(t,e){t.mapping===Ps||t.mapping===hr?this._setSize(t.image.length===0?yg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Cu(t,!1,!1),i=Math.log2(t)-US;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Cu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=kS(),this._integrationMaterial=HS());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kg);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-OS)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(zg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=GS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function kS(){return Zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zg}u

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
	`)}function HS(){return Zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kg}},`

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
	`)}function GS(){return Zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${FS}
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
	`)}function VS(n){let t=new WeakMap,e=new WeakMap,i=null;function s(m,d=!1){return m==null?null:d?o(m):r(m)}function r(m){if(m&&m.isTexture){let d=m.mapping;if(d===yl||d===vl)if(t.has(m)){let g=t.get(m).texture;return a(g,m.mapping)}else{let g=m.image;if(g&&g.height>0){let _=new Il(g.height);return _.fromEquirectangularTexture(n,m),t.set(m,_),m.addEventListener("dispose",c),a(_.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let d=m.mapping,g=d===yl||d===vl,_=d===Ps||d===hr;if(g||_){let f=e.get(m),x=f!==void 0?f.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==x)return i===null&&(i=new Yo(n)),f=g?i.fromEquirectangular(m,f):i.fromCubemap(m,f),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),f.texture;if(f!==void 0)return f.texture;{let v=m.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Yo(n)),f=g?i.fromEquirectangular(m):i.fromCubemap(m),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),m.addEventListener("dispose",h),f.texture):null}}}return m}function a(m,d){return d===yl?m.mapping=Ps:d===vl&&(m.mapping=hr),m}function l(m){let d=0,g=6;for(let _=0;_<g;_++)m[_]!==void 0&&d++;return d===g}function c(m){let d=m.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(m){let d=m.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function WS(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Di("WebGLRenderer: "+i+" extension not supported."),s}}}function XS(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let f in _)t.update(_[f],n.ARRAY_BUFFER)}function u(g){let _=g.index,f=g.attributes.position,x=0;if(f===void 0)return;let v=_!==null?_.count:f.count-1,E=f.count>=65535?No:Do,M=new E(Math.ceil(v/3)*6,1),w=M.array;if(_!==null){let p=_.array;x=_.version;for(let S=0,P=0;S<v;S+=3){let A=p[S+0],L=p[S+1],B=p[S+2];w[P++]=A,w[P++]=L,w[P++]=L,w[P++]=B,w[P++]=B,w[P++]=A}}else{x=f.version;for(let p=0,S=0;p<v;p+=3){let P=p+0,A=p+1,L=p+2;w[S++]=P,w[S++]=A,w[S++]=A,w[S++]=L,w[S++]=L,w[S++]=P}}M.version=x;let y=r.get(g);y&&t.remove(y),r.set(g,M)}function m(g){let _=r.get(g);if(_){let f=g.index;f!==null&&_.version<f.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:m,dispose:d}}function $S(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,m){n.drawElements(i,m,r,u*o),e.update(m,i,1)}function c(u,m,d){d!==0&&(n.drawElementsInstanced(i,m,r,u*o,d),e.update(m,i,d))}function h(u,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,d);let _=0;for(let f=0;f<d;f++)_+=m[f];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qS(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:he("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function YS(n,t,e){let i=new WeakMap,s=new $e;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,m=i.get(a);if(m===void 0||m.count!==u){let P=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",P)};m!==void 0&&m.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let M=a.attributes.position.count*E,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*w*4*u),p=new Ha(y,M,w,u);p.type=ii,p.needsUpdate=!0;let S=E*4;for(let A=0;A<u;A++){let L=f[A],B=x[A],U=v[A],O=M*w*4*A;for(let q=0;q<L.count;q++){let et=q*S;d===!0&&(s.fromBufferAttribute(L,q),y[O+et+0]=s.x,y[O+et+1]=s.y,y[O+et+2]=s.z,y[O+et+3]=0),g===!0&&(s.fromBufferAttribute(B,q),y[O+et+4]=s.x,y[O+et+5]=s.y,y[O+et+6]=s.z,y[O+et+7]=0),_===!0&&(s.fromBufferAttribute(U,q),y[O+et+8]=s.x,y[O+et+9]=s.y,y[O+et+10]=s.z,y[O+et+11]=U.itemSize===4?s.w:1)}}m={count:u,texture:p,size:new mt(M,w)},i.set(a,m),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function ZS(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,m=t.get(c,u);if(r.get(m)!==h&&(t.update(m),r.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return m}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var JS={[dl]:"LINEAR_TONE_MAPPING",[pl]:"REINHARD_TONE_MAPPING",[ml]:"CINEON_TONE_MAPPING",[Fr]:"ACES_FILMIC_TONE_MAPPING",[xl]:"AGX_TONE_MAPPING",[_l]:"NEUTRAL_TONE_MAPPING",[gl]:"CUSTOM_TONE_MAPPING"};function KS(n,t,e,i,s,r){let o=new dn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new xe;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let u=new Ho({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ae(h,u),d=new Dr(-1,1,1,-1,0,1),g=null,_=null,f=!1,x,v=null,E=[],M=!1,w=performance.now();this.setSize=function(y,p){o.setSize(y,p),a!==null&&a.setSize(y,p),l!==null&&l.setSize(y,p);for(let S=0;S<E.length;S++){let P=E[S];P.setSize&&P.setSize(y,p)}},this.setEffects=function(y){E=y,M=E.length>0&&E[0].isRenderPass===!0;let p=o.width,S=o.height;E.length>0&&a===null&&(a=new dn(p,S,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new dn(p,S,{type:An,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(A=>A.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Rs(p,S),r===!0&&(c.format=hs,c.type=Br)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let A=0;A<E.length;A++){let L=E[A];L.setSize&&L.setSize(p,S),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(y,p){if(f||y.toneMapping===cs&&E.length===0)return!1;if(v=p,p!==null){let S=p.width,P=p.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return M===!1&&y.setRenderTarget(o),x=y.toneMapping,y.toneMapping=cs,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=x,f=!0;let p=performance.now(),S=(p-w)/1e3;w=p;let P=o,A=a;for(let L=0;L<E.length;L++){let B=E[L];B.enabled!==!1&&(B.render(y,A,P,S),B.needsSwap!==!1&&(P=A,A=A===a?l:a))}if(g!==y.outputColorSpace||_!==y.toneMapping){g=y.outputColorSpace,_=y.toneMapping,u.defines={},Ee.getTransfer(g)===Ue&&(u.defines.SRGB_TRANSFER="");let L=JS[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,y.setRenderTarget(v),y.render(m,d),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Hg=new ti,Gg=new Rs(1,1),Vg=new $a(1),Wg=new Ha,Xg=new gh,$g=new Xa,vg=[],Mg=[],Sg=new Float32Array(16),bg=new Float32Array(9),Eg=new Float32Array(4);function Jo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=vg[s];if(r===void 0&&(r=new Float32Array(s),vg[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Pu(n,t){let e=Mg[t];e===void 0&&(e=new Int32Array(t),Mg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function jS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function QS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2fv(this.addr,t),Cn(e,t)}}function tb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;n.uniform3fv(this.addr,t),Cn(e,t)}}function eb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4fv(this.addr,t),Cn(e,t)}}function nb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;Eg.set(i),n.uniformMatrix2fv(this.addr,!1,Eg),Cn(e,i)}}function ib(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;bg.set(i),n.uniformMatrix3fv(this.addr,!1,bg),Cn(e,i)}}function sb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;Sg.set(i),n.uniformMatrix4fv(this.addr,!1,Sg),Cn(e,i)}}function rb(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ob(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2iv(this.addr,t),Cn(e,t)}}function ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;n.uniform3iv(this.addr,t),Cn(e,t)}}function lb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4iv(this.addr,t),Cn(e,t)}}function cb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2uiv(this.addr,t),Cn(e,t)}}function ub(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;n.uniform3uiv(this.addr,t),Cn(e,t)}}function fb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4uiv(this.addr,t),Cn(e,t)}}function Lu(n){return n.version===0&&(n.compareFunction=Hd,n.needsUpdate=!0),n}function db(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Lu(Gg):r=Hg,e.setTexture2D(t||r,s)}function pb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Xg,s)}function mb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Lu(Vg):r=$g,e.setTextureCube(t||r,s)}function gb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Wg,s)}function xb(n){switch(n){case 5126:return jS;case 35664:return QS;case 35665:return tb;case 35666:return eb;case 35674:return nb;case 35675:return ib;case 35676:return sb;case 5124:case 35670:return rb;case 35667:case 35671:return ob;case 35668:case 35672:return ab;case 35669:case 35673:return lb;case 5125:return cb;case 36294:return hb;case 36295:return ub;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return db;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}function _b(n,t){n.uniform1fv(this.addr,t)}function yb(n,t){let e=Jo(t,this.size,2);n.uniform2fv(this.addr,e)}function vb(n,t){let e=Jo(t,this.size,3);n.uniform3fv(this.addr,e)}function Mb(n,t){let e=Jo(t,this.size,4);n.uniform4fv(this.addr,e)}function Sb(n,t){let e=Jo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function bb(n,t){let e=Jo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Eb(n,t){let e=Jo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function wb(n,t){n.uniform1iv(this.addr,t)}function Tb(n,t){n.uniform2iv(this.addr,t)}function Ab(n,t){n.uniform3iv(this.addr,t)}function Rb(n,t){n.uniform4iv(this.addr,t)}function Cb(n,t){n.uniform1uiv(this.addr,t)}function Ib(n,t){n.uniform2uiv(this.addr,t)}function Pb(n,t){n.uniform3uiv(this.addr,t)}function Lb(n,t){n.uniform4uiv(this.addr,t)}function Db(n,t,e){let i=this.cache,s=t.length,r=Pu(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Lu(Gg):o=Hg;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Nb(n,t,e){let i=this.cache,s=t.length,r=Pu(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xg,r[o])}function Ub(n,t,e){let i=this.cache,s=t.length,r=Pu(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Lu(Vg):o=$g;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Fb(n,t,e){let i=this.cache,s=t.length,r=Pu(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wg,r[o])}function Ob(n){switch(n){case 5126:return _b;case 35664:return yb;case 35665:return vb;case 35666:return Mb;case 35674:return Sb;case 35675:return bb;case 35676:return Eb;case 5124:case 35670:return wb;case 35667:case 35671:return Tb;case 35668:case 35672:return Ab;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Ib;case 36295:return Pb;case 36296:return Lb;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return Nb;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Fb}}var ep=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=xb(e.type)}},np=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ob(e.type)}},ip=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},jd=/(\w+)(\])?(\[|\.)?/g;function wg(n,t){n.seq.push(t),n.map[t.id]=t}function Bb(n,t,e){let i=n.name,s=i.length;for(jd.lastIndex=0;;){let r=jd.exec(i),o=jd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wg(e,c===void 0?new ep(a,n,t):new np(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new ip(a),wg(e,u)),e=u}}}var qo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Bb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Tg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var zb=37297,kb=0;function Hb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ag=new me;function Gb(n){Ee._getMatrix(Ag,Ee.workingColorSpace,n);let t=`mat3( ${Ag.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case Ba:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Rg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Hb(n.getShaderSource(t),a)}else return r}function Vb(n,t){let e=Gb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wb={[dl]:"Linear",[pl]:"Reinhard",[ml]:"Cineon",[Fr]:"ACESFilmic",[xl]:"AgX",[_l]:"Neutral",[gl]:"Custom"};function Xb(n,t){let e=Wb[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Au=new G;function $b(){Ee.getLuminanceCoefficients(Au);let n=Au.x.toFixed(4),t=Au.y.toFixed(4),e=Au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cl).join(`
`)}function Yb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Cl(n){return n!==""}function Cg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ig(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jb=/^[ \t]*#include +<([\w\d./]+)>/gm;function sp(n){return n.replace(Jb,Kb)}function Kb(n,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sp(e)}var jb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pg(n){return n.replace(jb,Qb)}function Qb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lg(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var tE={[Nr]:"SHADOWMAP_TYPE_PCF",[Wo]:"SHADOWMAP_TYPE_VSM"};function eE(n){return tE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nE={[hr]:"ENVMAP_MODE_REFRACTION"};function iE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":nE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sE={[fl]:"ENVMAP_BLENDING_MULTIPLY",[q0]:"ENVMAP_BLENDING_MIX",[Y0]:"ENVMAP_BLENDING_ADD"};function rE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sE[n.combine]||"ENVMAP_BLENDING_NONE"}function oE(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=eE(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=iE(e),u=rE(e),m=qb(e),d=Yb(r),g=s.createProgram(),_,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Cl).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Cl).join(`
`),f.length>0&&(f+=`
`)):(_=[Lg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cl).join(`
`),f=[Lg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cs?"#define TONE_MAPPING":"",e.toneMapping!==cs?ye.tonemapping_pars_fragment:"",e.toneMapping!==cs?Xb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Vb("linearToOutputTexel",e.outputColorSpace),$b(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cl).join(`
`)),o=sp(o),o=Cg(o,e),o=Ig(o,e),a=sp(a),a=Cg(a,e),a=Ig(a,e),o=Pg(o),a=Pg(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",e.glslVersion===Vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=x+_+o,E=x+f+a,M=Tg(s,s.VERTEX_SHADER,v),w=Tg(s,s.FRAGMENT_SHADER,E);s.attachShader(g,M),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(w)||"",O=L.trim(),q=B.trim(),et=U.trim(),z=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,w);else{let X=Rg(s,M,"vertex"),Y=Rg(s,w,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+X+`
`+Y)}else O!==""?le("WebGLProgram: Program Info Log:",O):(q===""||et==="")&&(W=!1);W&&(A.diagnostics={runnable:z,programLog:O,vertexShader:{log:q,prefix:_},fragmentShader:{log:et,prefix:f}})}s.deleteShader(M),s.deleteShader(w),p=new qo(s,g),S=Zb(s,g)}let p;this.getUniforms=function(){return p===void 0&&y(this),p};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,zb)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var aE=0,rp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new op(t),e.set(t,i)),i}},op=class{constructor(t){this.id=aE++,this.code=t,this.usedTimes=0}};function lE(n){return n===ur||n===wl||n===Tl}function cE(n,t,e,i,s,r){let o=new Ga,a=new rp,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,S,P,A,L,B){let U=A.fog,O=L.geometry,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,et=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=t.get(p.envMap||q,et),W=m[p.type],X=i.precision;p.precision!==null&&(X=i.getMaxPrecision(p.precision),X!==p.precision&&le("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let Y=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,F=Y!==void 0?Y.length:0,Q=0;O.morphAttributes.position!==void 0&&(Q=1),O.morphAttributes.normal!==void 0&&(Q=2),O.morphAttributes.color!==void 0&&(Q=3);let ct,K,gt,ft;if(W){let Nt=fs[W];ct=Nt.vertexShader,K=Nt.fragmentShader}else{ct=p.vertexShader,K=p.fragmentShader;let Nt=a.getVertexShaderStage(p),ue=a.getFragmentShaderStage(p);a.update(p,Nt,ue),gt=Nt.id,ft=ue.id}let Et=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),It=L.isInstancedMesh===!0,ne=L.isBatchedMesh===!0,kt=!!p.map,Kt=!!p.matcap,re=!!z,ut=re&&z.isPMREMTexture===!0,At=!!p.aoMap,Z=!!p.lightMap,ot=!!p.bumpMap&&p.wireframe===!1,tt=!!p.normalMap,dt=!!p.displacementMap,lt=!!p.emissiveMap,bt=!!p.metalnessMap,Pt=!!p.roughnessMap,zt=p.anisotropy>0,H=p.clearcoat>0,Ht=p.diffuseRoughness>0,Vt=p.dispersion>0,te=p.retroreflectivity>0,Tt=p.iridescence>0,ve=p.sheen>0,qt=p.transmission>0,ee=zt&&!!p.anisotropyMap,D=H&&!!p.clearcoatMap,T=H&&!!p.clearcoatNormalMap,it=H&&!!p.clearcoatRoughnessMap,St=Ht&&!!p.diffuseRoughnessMap,xt=Tt&&!!p.iridescenceMap,Lt=Tt&&!!p.iridescenceThicknessMap,Dt=ve&&!!p.sheenColorMap,I=ve&&!!p.sheenRoughnessMap,N=!!p.specularMap,V=!!p.specularColorMap,j=!!p.specularIntensityMap,C=qt&&!!p.transmissionMap,$=qt&&!!p.thicknessMap,st=!!p.gradientMap,_t=!!p.alphaMap,yt=p.alphaTest>0,Rt=!!p.alphaHash,Qt=!!p.extensions,Mt=cs;p.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(Mt=n.toneMapping);let pe=ut?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Wt={shaderID:W,shaderType:p.type,shaderName:p.name,vertexShader:ct,fragmentShader:K,defines:p.defines,customVertexShaderID:gt,customFragmentShaderID:ft,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:ne,batchingColor:ne&&L._colorsTexture!==null,instancing:It,instancingColor:It&&L.instanceColor!==null,instancingMorph:It&&L.morphTexture!==null,outputColorSpace:Et===null?n.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:kt,matcap:Kt,envMap:re,envMapMode:re&&z.mapping,envMapPMREM:ut,envMapMaxLod:ut?pe.length-1:null,envMapSize:ut?pe[0].width:null,aoMap:At,lightMap:Z,bumpMap:ot,normalMap:tt,displacementMap:dt,emissiveMap:lt,normalMapObjectSpace:tt&&p.normalMapType===K0,normalMapTangentSpace:tt&&p.normalMapType===$o,packedNormalMap:tt&&p.normalMapType===$o&&lE(p.normalMap.format),metalnessMap:bt,roughnessMap:Pt,anisotropy:zt,anisotropyMap:ee,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:it,diffuseRoughness:Ht,diffuseRoughnessMap:St,dispersion:Vt,retroreflection:te,iridescence:Tt,iridescenceMap:xt,iridescenceThicknessMap:Lt,sheen:ve,sheenColorMap:Dt,sheenRoughnessMap:I,specularMap:N,specularColorMap:V,specularIntensityMap:j,transmission:qt,transmissionMap:C,thicknessMap:$,gradientMap:st,opaque:p.transparent===!1&&p.blending===cr&&p.alphaToCoverage===!1,alphaMap:_t,alphaTest:yt,alphaHash:Rt,combine:p.combine,mapUv:kt&&d(p.map.channel),aoMapUv:At&&d(p.aoMap.channel),lightMapUv:Z&&d(p.lightMap.channel),bumpMapUv:ot&&d(p.bumpMap.channel),normalMapUv:tt&&d(p.normalMap.channel),displacementMapUv:dt&&d(p.displacementMap.channel),emissiveMapUv:lt&&d(p.emissiveMap.channel),metalnessMapUv:bt&&d(p.metalnessMap.channel),roughnessMapUv:Pt&&d(p.roughnessMap.channel),anisotropyMapUv:ee&&d(p.anisotropyMap.channel),clearcoatMapUv:D&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:I&&d(p.sheenRoughnessMap.channel),specularMapUv:N&&d(p.specularMap.channel),specularColorMapUv:V&&d(p.specularColorMap.channel),specularIntensityMapUv:j&&d(p.specularIntensityMap.channel),transmissionMapUv:C&&d(p.transmissionMap.channel),thicknessMapUv:$&&d(p.thicknessMap.channel),alphaMapUv:_t&&d(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(tt||zt),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(kt||_t),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&tt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:kt&&p.map.isVideoTexture===!0&&Ee.getTransfer(p.map.colorSpace)===Ue,decodeVideoTextureEmissive:lt&&p.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(p.emissiveMap.colorSpace)===Ue,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Fe,flipSided:p.side===Tn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Qt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&p.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function _(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let P in p.defines)S.push(P),S.push(p.defines[P]);return p.isRawShaderMaterial===!1&&(f(S,p),x(S,p)),S.push(p.customProgramCacheKey),S.join()}function f(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function x(p,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function v(p){let S=m[p.type],P;if(S){let A=fs[S];P=Ns.clone(A.uniforms)}else P=p.uniforms;return P}function E(p,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new oE(n,S,p,s),c.push(P),h.set(S,P)),P}function M(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function w(p){a.remove(p)}function y(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:y}}function hE(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function uE(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Dg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ng(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(m){let d=0;return m.isInstancedMesh&&(d+=2),m.isSkinnedMesh&&(d+=1),d}function a(m,d,g,_,f,x){let v=n[t];return v===void 0?(v={id:m.id,object:m,geometry:d,material:g,materialVariant:o(m),groupOrder:_,renderOrder:m.renderOrder,z:f,group:x},n[t]=v):(v.id=m.id,v.object=m,v.geometry=d,v.material=g,v.materialVariant=o(m),v.groupOrder=_,v.renderOrder=m.renderOrder,v.z=f,v.group=x),t++,v}function l(m,d,g,_,f,x,v){v.reversedDepth===!0&&(f=-f);let E=a(m,d,g,_,f,x);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(m,d,g,_,f,x){let v=a(m,d,g,_,f,x);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(m,d){e.length>1&&e.sort(m||uE),i.length>1&&i.sort(d||Dg),s.length>1&&s.sort(d||Dg)}function u(){for(let m=t,d=n.length;m<d;m++){let g=n[m];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function fE(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ng,n.set(i,[o])):s>=r.length?(o=new Ng,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function dE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new wt};break;case"SpotLight":e={position:new G,direction:new G,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function pE(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var mE=0;function gE(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function xE(n){let t=new dE,e=pE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new De,o=new De;function a(c){let h=0,u=0,m=0,d=0,g=0,_=0,f=0,x=0,v=0,E=0,M=0,w=0,y=0,p=0,S=0,P=0;c.sort(gE);for(let L=0,B=c.length;L<B;L++){let U=c[L],O=U.color,q=U.intensity,et=U.distance,z=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ur?z=U.shadow.map.texture:z=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=O.r*q,u+=O.g*q,m+=O.b*q;else if(U.isSunLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,Y=e.get(U);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=Y,i.sunShadowMap[g]=z;let F=X.getViewportCount();for(let Q=0;Q<F;Q++)i.sunShadowMatrix[_+Q]=X.getMatrix(Q),i.sunShadowCascade[_+Q]=X._cascadeData[Q];_+=F,g++}i.sun[d]=W,d++}else if(U.isDirectionalLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,Y=e.get(U);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,i.directionalShadow[f]=Y,i.directionalShadowMap[f]=z,i.directionalShadowMatrix[f]=U.shadow.matrix,w++}i.directional[f]=W,f++}else if(U.isSpotLight){let W=t.get(U);W.position.setFromMatrixPosition(U.matrixWorld),W.color.copy(O).multiplyScalar(q),W.distance=et,W.coneCos=Math.cos(U.angle),W.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),W.decay=U.decay,i.spot[v]=W;let X=U.shadow;if(U.map&&(i.spotLightMap[S]=U.map,S++,X.updateMatrices(U),U.castShadow&&P++),i.spotLightMatrix[v]=X.matrix,U.castShadow){let Y=e.get(U);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,i.spotShadow[v]=Y,i.spotShadowMap[v]=z,p++}v++}else if(U.isRectAreaLight){let W=t.get(U);W.color.copy(O).multiplyScalar(q),W.halfWidth.set(U.width*.5,0,0),W.halfHeight.set(0,U.height*.5,0),i.rectArea[E]=W,E++}else if(U.isPointLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),W.distance=U.distance,W.decay=U.decay,U.castShadow){let X=U.shadow,Y=e.get(U);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,Y.shadowCameraNear=X.camera.near,Y.shadowCameraFar=X.camera.far,i.pointShadow[x]=Y,i.pointShadowMap[x]=z,i.pointShadowMatrix[x]=U.shadow.matrix,y++}i.point[x]=W,x++}else if(U.isHemisphereLight){let W=t.get(U);W.skyColor.copy(U.color).multiplyScalar(q),W.groundColor.copy(U.groundColor).multiplyScalar(q),i.hemi[M]=W,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ot.LTC_FLOAT_1,i.rectAreaLTC2=Ot.LTC_FLOAT_2):(i.rectAreaLTC1=Ot.LTC_HALF_1,i.rectAreaLTC2=Ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=m;let A=i.hash;(A.sunLength!==d||A.directionalLength!==f||A.pointLength!==x||A.spotLength!==v||A.rectAreaLength!==E||A.hemiLength!==M||A.numSunShadows!==g||A.numDirectionalShadows!==w||A.numPointShadows!==y||A.numSpotShadows!==p||A.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=f,i.spot.length=v,i.rectArea.length=E,i.point.length=x,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,A.sunLength=d,A.directionalLength=f,A.pointLength=x,A.spotLength=v,A.rectAreaLength=E,A.hemiLength=M,A.numSunShadows=g,A.numDirectionalShadows=w,A.numPointShadows=y,A.numSpotShadows=p,A.numSpotMaps=S,i.version=mE++)}function l(c,h){let u=0,m=0,d=0,g=0,_=0,f=0,x=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let M=c[v];if(M.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),u++}else if(M.isDirectionalLight){let w=i.directional[m];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),m++}else if(M.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),g++}else if(M.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){let w=i.hemi[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),f++}}}return{setup:a,setupView:l,state:i}}function Ug(n){let t=new xE(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,m)=>u.priority-m.priority||u.id-m.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _E(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ug(n),t.set(s,[a])):r>=o.length?(a=new Ug(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var yE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vE=`uniform sampler2D shadow_pass;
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
}`,ME=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],SE=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Fg=new De,Rl=new G,Qd=new G;function bE(n,t,e){let i=new tr,s=new mt,r=new mt,o=new $e,a=new Th,l=new Ah,c={},h=e.maxTextureSize,u={[lr]:Tn,[Tn]:lr,[Fe]:Fe},m=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:yE,fragmentShader:vE}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ae(g,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let x=this.type;this.render=function(y,p,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||y.length===0)return;this.type===R0&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);let P=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Is),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=x!==this.type;U&&p.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(q=>q.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,q=y.length;O<q;O++){let et=y[O],z=et.shadow;if(z===void 0){le("WebGLShadowMap:",et,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let W=z.getFrameExtents();s.multiply(W),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,z.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Wo){if(et.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new dn(s.x,s.y,{format:ur,type:An,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),z.map.texture.name=et.name+".shadowMap",z.map.depthTexture=new Rs(s.x,s.y,ii),z.map.depthTexture.name=et.name+".shadowMapDepth",z.map.depthTexture.format=ss,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=on,z.map.depthTexture.magFilter=on}else et.isPointLight?(z.map=new Il(s.x),z.map.depthTexture=new $a(s.x,qi)):(z.map=new dn(s.x,s.y),z.map.depthTexture=new Rs(s.x,s.y,qi)),z.map.depthTexture.name=et.name+".shadowMap",z.map.depthTexture.format=ss,this.type===Nr?(z.map.depthTexture.compareFunction=X?kd:zd,z.map.depthTexture.minFilter=Qn,z.map.depthTexture.magFilter=Qn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=on,z.map.depthTexture.magFilter=on);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();et.isPointLight!==!0&&z.updateMatrices(et,S);let F=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let Q=0;Q<Y;Q++){let ct=z.getCamera(Q);if(et.isPointLight){let K=z.camera,gt=z.matrix,ft=et.distance||K.far;ft!==K.far&&(K.far=ft,K.updateProjectionMatrix()),Rl.setFromMatrixPosition(et.matrixWorld),K.position.copy(Rl),Qd.copy(K.position),Qd.add(ME[Q]),K.up.copy(SE[Q]),K.lookAt(Qd),K.updateMatrixWorld(),gt.makeTranslation(-Rl.x,-Rl.y,-Rl.z),Fg.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Fg,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Q),n.clear();else{Q===0&&(n.setRenderTarget(z.map),n.clear());let K=z.getViewport(Q);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),B.viewport(o)}i=z.getFrustum(Q),M(p,S,ct,et,F,this.type)}z.isPointLightShadow!==!0&&this.type===Wo&&v(z,S),z.needsUpdate=!1}x=this.type,f.needsUpdate=!1,n.setRenderTarget(P,A,L)};function v(y,p){let S=t.update(_);m.defines.VSM_SAMPLES!==y.blurSamples&&(m.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new dn(s.x,s.y,{format:ur,type:An}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),m.uniforms.shadow_pass.value=y.map.depthTexture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(p,null,S,m,_,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(p,null,S,d,_,null)}function E(y,p,S,P){let A=null,L=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let B=A.uuid,U=p.uuid,O=c[B];O===void 0&&(O={},c[B]=O);let q=O[U];q===void 0&&(q=A.clone(),O[U]=q,p.addEventListener("dispose",w)),A=q}if(A.visible=p.visible,A.wireframe=p.wireframe,P===Wo?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:u[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=n.properties.get(A);B.light=S}return A}function M(y,p,S,P,A,L){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===Wo)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let O=t.update(y),q=y.material;if(Array.isArray(q)){let et=O.groups;for(let z=0,W=et.length;z<W;z++){let X=et[z],Y=q[X.materialIndex];if(Y&&Y.visible){let F=E(y,Y,P,L);y.onBeforeShadow(n,y,p,S,O,F,X),n.renderBufferDirect(S,null,O,F,y,X),y.onAfterShadow(n,y,p,S,O,F,X)}}}else if(q.visible){let et=E(y,q,P,L);y.onBeforeShadow(n,y,p,S,O,et,null),n.renderBufferDirect(S,null,O,et,y,null),y.onAfterShadow(n,y,p,S,O,et,null)}}let U=y.children;for(let O=0,q=U.length;O<q;O++)M(U[O],p,S,P,A,L)}function w(y){y.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],A=y.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function EE(n,t){function e(){let C=!1,$=new $e,st=null,_t=new $e(0,0,0,0);return{setMask:function(yt){st!==yt&&!C&&(n.colorMask(yt,yt,yt,yt),st=yt)},setLocked:function(yt){C=yt},setClear:function(yt,Rt,Qt,Mt,pe){pe===!0&&(yt*=Mt,Rt*=Mt,Qt*=Mt),$.set(yt,Rt,Qt,Mt),_t.equals($)===!1&&(n.clearColor(yt,Rt,Qt,Mt),_t.copy($))},reset:function(){C=!1,st=null,_t.set(-1,0,0,0)}}}function i(){let C=!1,$=!1,st=null,_t=null,yt=null;return{setReversed:function(Rt){if($!==Rt){let Qt=t.get("EXT_clip_control");Rt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),$=Rt;let Mt=yt;yt=null,this.setClear(Mt)}},getReversed:function(){return $},setTest:function(Rt){Rt?pt(n.DEPTH_TEST):It(n.DEPTH_TEST)},setMask:function(Rt){st!==Rt&&!C&&(n.depthMask(Rt),st=Rt)},setFunc:function(Rt){if($&&(Rt=ag[Rt]),_t!==Rt){switch(Rt){case rh:n.depthFunc(n.NEVER);break;case oh:n.depthFunc(n.ALWAYS);break;case ah:n.depthFunc(n.LESS);break;case To:n.depthFunc(n.LEQUAL);break;case lh:n.depthFunc(n.EQUAL);break;case ch:n.depthFunc(n.GEQUAL);break;case hh:n.depthFunc(n.GREATER);break;case uh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=Rt}},setLocked:function(Rt){C=Rt},setClear:function(Rt){yt!==Rt&&(yt=Rt,$&&(Rt=1-Rt),n.clearDepth(Rt))},reset:function(){C=!1,st=null,_t=null,yt=null,$=!1}}}function s(){let C=!1,$=null,st=null,_t=null,yt=null,Rt=null,Qt=null,Mt=null,pe=null;return{setTest:function(Wt){C||(Wt?pt(n.STENCIL_TEST):It(n.STENCIL_TEST))},setMask:function(Wt){$!==Wt&&!C&&(n.stencilMask(Wt),$=Wt)},setFunc:function(Wt,Nt,ue){(st!==Wt||_t!==Nt||yt!==ue)&&(n.stencilFunc(Wt,Nt,ue),st=Wt,_t=Nt,yt=ue)},setOp:function(Wt,Nt,ue){(Rt!==Wt||Qt!==Nt||Mt!==ue)&&(n.stencilOp(Wt,Nt,ue),Rt=Wt,Qt=Nt,Mt=ue)},setLocked:function(Wt){C=Wt},setClear:function(Wt){pe!==Wt&&(n.clearStencil(Wt),pe=Wt)},reset:function(){C=!1,$=null,st=null,_t=null,yt=null,Rt=null,Qt=null,Mt=null,pe=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},m={},d=new WeakMap,g=[],_=null,f=!1,x=null,v=null,E=null,M=null,w=null,y=null,p=null,S=new wt(0,0,0),P=0,A=!1,L=null,B=null,U=null,O=null,q=null,et=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,W=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=W>=1):X.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=W>=2);let Y=null,F={},Q=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),K=new $e().fromArray(Q),gt=new $e().fromArray(ct);function ft(C,$,st,_t){let yt=new Uint8Array(4),Rt=n.createTexture();n.bindTexture(C,Rt),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<st;Qt++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D($+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return Rt}let Et={};Et[n.TEXTURE_2D]=ft(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=ft(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=ft(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=ft(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(n.DEPTH_TEST),o.setFunc(To),tt(!1),dt(Td),pt(n.CULL_FACE),Z(Is);function pt(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function It(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function ne(C,$){return C===n.FRAMEBUFFER?m[n.DRAW_FRAMEBUFFER]===$&&m[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),m[n.DRAW_FRAMEBUFFER]=$,m[n.READ_FRAMEBUFFER]=$,!0):m[C]===$?!1:(n.bindFramebuffer(C,$),m[C]=$,!0)}function kt(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),m[C]||null}function Kt(C,$){let st=g,_t=!1;if(C){st=d.get($),st===void 0&&(st=[],d.set($,st));let yt=C.textures;if(st.length!==yt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let Rt=0,Qt=yt.length;Rt<Qt;Rt++)st[Rt]=n.COLOR_ATTACHMENT0+Rt;st.length=yt.length,_t=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,_t=!0);_t&&n.drawBuffers(st)}function re(C){return _!==C?(n.useProgram(C),_=C,!0):!1}let ut={[Ur]:n.FUNC_ADD,[I0]:n.FUNC_SUBTRACT,[P0]:n.FUNC_REVERSE_SUBTRACT};ut[L0]=n.MIN,ut[D0]=n.MAX;let At={[N0]:n.ZERO,[U0]:n.ONE,[F0]:n.SRC_COLOR,[Cd]:n.SRC_ALPHA,[G0]:n.SRC_ALPHA_SATURATE,[k0]:n.DST_COLOR,[B0]:n.DST_ALPHA,[O0]:n.ONE_MINUS_SRC_COLOR,[Id]:n.ONE_MINUS_SRC_ALPHA,[H0]:n.ONE_MINUS_DST_COLOR,[z0]:n.ONE_MINUS_DST_ALPHA,[V0]:n.CONSTANT_COLOR,[W0]:n.ONE_MINUS_CONSTANT_COLOR,[X0]:n.CONSTANT_ALPHA,[$0]:n.ONE_MINUS_CONSTANT_ALPHA};function Z(C,$,st,_t,yt,Rt,Qt,Mt,pe,Wt){if(C===Is){f===!0&&(It(n.BLEND),f=!1);return}if(f===!1&&(pt(n.BLEND),f=!0),C!==C0){if(C!==x||Wt!==A){if((v!==Ur||w!==Ur)&&(n.blendEquation(n.FUNC_ADD),v=Ur,w=Ur),Wt)switch(C){case cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qn:n.blendFunc(n.ONE,n.ONE);break;case Ad:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:he("WebGLState: Invalid blending: ",C);break}else switch(C){case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ad:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rd:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",C);break}E=null,M=null,y=null,p=null,S.set(0,0,0),P=0,x=C,A=Wt}return}yt=yt||$,Rt=Rt||st,Qt=Qt||_t,($!==v||yt!==w)&&(n.blendEquationSeparate(ut[$],ut[yt]),v=$,w=yt),(st!==E||_t!==M||Rt!==y||Qt!==p)&&(n.blendFuncSeparate(At[st],At[_t],At[Rt],At[Qt]),E=st,M=_t,y=Rt,p=Qt),(Mt.equals(S)===!1||pe!==P)&&(n.blendColor(Mt.r,Mt.g,Mt.b,pe),S.copy(Mt),P=pe),x=C,A=!1}function ot(C,$){C.side===Fe?It(n.CULL_FACE):pt(n.CULL_FACE);let st=C.side===Tn;$&&(st=!st),tt(st),C.blending===cr&&C.transparent===!1?Z(Is):Z(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let _t=C.stencilWrite;a.setTest(_t),_t&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),bt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):It(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(C){L!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),L=C)}function dt(C){C!==T0?(pt(n.CULL_FACE),C!==B&&(C===Td?n.cullFace(n.BACK):C===A0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):It(n.CULL_FACE),B=C}function lt(C){C!==U&&(z&&n.lineWidth(C),U=C)}function bt(C,$,st){C?(pt(n.POLYGON_OFFSET_FILL),(O!==$||q!==st)&&(O=$,q=st,o.getReversed()&&($=-$,st=-st),n.polygonOffset($,st))):It(n.POLYGON_OFFSET_FILL)}function Pt(C){C?pt(n.SCISSOR_TEST):It(n.SCISSOR_TEST)}function zt(C){C===void 0&&(C=n.TEXTURE0+et-1),Y!==C&&(n.activeTexture(C),Y=C)}function H(C,$,st){st===void 0&&(Y===null?st=n.TEXTURE0+et-1:st=Y);let _t=F[st];_t===void 0&&(_t={type:void 0,texture:void 0},F[st]=_t),(_t.type!==C||_t.texture!==$)&&(Y!==st&&(n.activeTexture(st),Y=st),n.bindTexture(C,$||Et[C]),_t.type=C,_t.texture=$)}function Ht(){let C=F[Y];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Vt(){try{n.compressedTexImage2D(...arguments)}catch(C){he("WebGLState:",C)}}function te(){try{n.compressedTexImage3D(...arguments)}catch(C){he("WebGLState:",C)}}function Tt(){try{n.texSubImage2D(...arguments)}catch(C){he("WebGLState:",C)}}function ve(){try{n.texSubImage3D(...arguments)}catch(C){he("WebGLState:",C)}}function qt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){he("WebGLState:",C)}}function ee(){try{n.compressedTexSubImage3D(...arguments)}catch(C){he("WebGLState:",C)}}function D(){try{n.texStorage2D(...arguments)}catch(C){he("WebGLState:",C)}}function T(){try{n.texStorage3D(...arguments)}catch(C){he("WebGLState:",C)}}function it(){try{n.texImage2D(...arguments)}catch(C){he("WebGLState:",C)}}function St(){try{n.texImage3D(...arguments)}catch(C){he("WebGLState:",C)}}function xt(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function Lt(C,$){u[C]!==$&&(n.pixelStorei(C,$),u[C]=$)}function Dt(C){K.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),K.copy(C))}function I(C){gt.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),gt.copy(C))}function N(C,$){let st=c.get($);st===void 0&&(st=new WeakMap,c.set($,st));let _t=st.get(C);_t===void 0&&(_t=n.getUniformBlockIndex($,C.name),n.uniformBlockBinding($,_t,_t),st.set(C,_t))}function V(C,$,st){let yt=c.get($).get(C);l[yt]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,yt,st),l[yt]=st)}function j(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,F={},m={},l={},d=new WeakMap,g=[],_=null,f=!1,x=null,v=null,E=null,M=null,w=null,y=null,p=null,S=new wt(0,0,0),P=0,A=!1,L=null,B=null,U=null,O=null,q=null,K.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:It,bindFramebuffer:ne,getBoundFramebuffer:kt,drawBuffers:Kt,useProgram:re,setBlending:Z,setMaterial:ot,setFlipSided:tt,setCullFace:dt,setLineWidth:lt,setPolygonOffset:bt,setScissorTest:Pt,activeTexture:zt,bindTexture:H,unbindTexture:Ht,compressedTexImage2D:Vt,compressedTexImage3D:te,texImage2D:it,texImage3D:St,pixelStorei:Lt,getParameter:xt,updateUBOMapping:N,uniformBlockBinding:V,texStorage2D:D,texStorage3D:T,texSubImage2D:Tt,texSubImage3D:ve,compressedTexSubImage2D:qt,compressedTexSubImage3D:ee,scissor:Dt,viewport:I,reset:j}}function wE(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,u=new Set,m,d=new WeakMap,g=new Set,_=new FinalizationRegistry(D=>g.delete(D)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,T){return f?new OffscreenCanvas(D,T):za("canvas")}function v(D,T,it){let St=1,xt=ee(D);if((xt.width>it||xt.height>it)&&(St=it/Math.max(xt.width,xt.height)),St<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Lt=Math.floor(St*xt.width),Dt=Math.floor(St*xt.height);m===void 0&&(m=x(Lt,Dt));let I=T?x(Lt,Dt):m;return I.width=Lt,I.height=Dt,I.getContext("2d").drawImage(D,0,0,Lt,Dt),le("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Lt+"x"+Dt+")."),I}else return"data"in D&&le("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),D;return D}function E(D){return D.type===ii&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){n.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(D,T,it,St,xt,Lt=!1){if(D!==null){if(n[D]!==void 0)return n[D];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Dt;St&&(Dt=t.get("EXT_texture_norm16"),Dt||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let I=T;if(T===n.RED&&(it===n.FLOAT&&(I=n.R32F),it===n.HALF_FLOAT&&(I=n.R16F),it===n.UNSIGNED_BYTE&&(I=n.R8),it===n.UNSIGNED_SHORT&&Dt&&(I=Dt.R16_EXT),it===n.SHORT&&Dt&&(I=Dt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(it===n.UNSIGNED_BYTE&&(I=n.R8UI),it===n.UNSIGNED_SHORT&&(I=n.R16UI),it===n.UNSIGNED_INT&&(I=n.R32UI),it===n.BYTE&&(I=n.R8I),it===n.SHORT&&(I=n.R16I),it===n.INT&&(I=n.R32I)),T===n.RG&&(it===n.FLOAT&&(I=n.RG32F),it===n.HALF_FLOAT&&(I=n.RG16F),it===n.UNSIGNED_BYTE&&(I=n.RG8),it===n.UNSIGNED_SHORT&&Dt&&(I=Dt.RG16_EXT),it===n.SHORT&&Dt&&(I=Dt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(it===n.UNSIGNED_BYTE&&(I=n.RG8UI),it===n.UNSIGNED_SHORT&&(I=n.RG16UI),it===n.UNSIGNED_INT&&(I=n.RG32UI),it===n.BYTE&&(I=n.RG8I),it===n.SHORT&&(I=n.RG16I),it===n.INT&&(I=n.RG32I)),T===n.RGB_INTEGER&&(it===n.UNSIGNED_BYTE&&(I=n.RGB8UI),it===n.UNSIGNED_SHORT&&(I=n.RGB16UI),it===n.UNSIGNED_INT&&(I=n.RGB32UI),it===n.BYTE&&(I=n.RGB8I),it===n.SHORT&&(I=n.RGB16I),it===n.INT&&(I=n.RGB32I)),T===n.RGBA_INTEGER&&(it===n.UNSIGNED_BYTE&&(I=n.RGBA8UI),it===n.UNSIGNED_SHORT&&(I=n.RGBA16UI),it===n.UNSIGNED_INT&&(I=n.RGBA32UI),it===n.BYTE&&(I=n.RGBA8I),it===n.SHORT&&(I=n.RGBA16I),it===n.INT&&(I=n.RGBA32I)),T===n.RGB&&(it===n.UNSIGNED_SHORT&&Dt&&(I=Dt.RGB16_EXT),it===n.SHORT&&Dt&&(I=Dt.RGB16_SNORM_EXT),it===n.UNSIGNED_INT_5_9_9_9_REV&&(I=n.RGB9_E5),it===n.UNSIGNED_INT_10F_11F_11F_REV&&(I=n.R11F_G11F_B10F)),T===n.RGBA){let N=Lt?Ba:Ee.getTransfer(xt);it===n.FLOAT&&(I=n.RGBA32F),it===n.HALF_FLOAT&&(I=n.RGBA16F),it===n.UNSIGNED_BYTE&&(I=N===Ue?n.SRGB8_ALPHA8:n.RGBA8),it===n.UNSIGNED_SHORT&&Dt&&(I=Dt.RGBA16_EXT),it===n.SHORT&&Dt&&(I=Dt.RGBA16_SNORM_EXT),it===n.UNSIGNED_SHORT_4_4_4_4&&(I=n.RGBA4),it===n.UNSIGNED_SHORT_5_5_5_1&&(I=n.RGB5_A1)}return(I===n.R16F||I===n.R32F||I===n.RG16F||I===n.RG32F||I===n.RGBA16F||I===n.RGBA32F)&&t.get("EXT_color_buffer_float"),I}function p(D,T){let it;return D?T===null||T===qi||T===Br?it=n.DEPTH24_STENCIL8:T===ii?it=n.DEPTH32F_STENCIL8:T===Xo&&(it=n.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qi||T===Br?it=n.DEPTH_COMPONENT24:T===ii?it=n.DEPTH_COMPONENT32F:T===Xo&&(it=n.DEPTH_COMPONENT16),it}function S(D,T){return E(D)===!0||D.isFramebufferTexture&&D.minFilter!==on&&D.minFilter!==Qn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function P(D){let T=new WeakRef(D);i.get(D).__ref=T,g.add(T),_.register(D,T,T)}function A(D){let T=i.get(D).__ref;T!==void 0&&(g.delete(T),_.unregister(T))}function L(D){U(D.target)}function B(D){O(D.target)}function U(D){D.removeEventListener("dispose",L),A(D),et(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function O(D){D.removeEventListener("dispose",B),A(D),W(D)}function q(){for(let D of g){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):U(T))}g.clear(),u.clear()}function et(D){let T=i.get(D);if(T.__webglInit===void 0)return;let it=D.source,St=d.get(it);if(St){let xt=St[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&z(D),Object.keys(St).length===0&&d.delete(it)}i.remove(D)}function z(D){let T=i.get(D);n.deleteTexture(T.__webglTexture);let it=D.source,St=d.get(it);delete St[T.__cacheKey],o.memory.textures--}function W(D){let T=i.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let it=D.depthTexture;if(it&&it.renderTarget===D&&U(it),D.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(T.__webglFramebuffer[xt]))for(let Lt=0;Lt<T.__webglFramebuffer[xt].length;Lt++)n.deleteFramebuffer(T.__webglFramebuffer[xt][Lt]);else n.deleteFramebuffer(T.__webglFramebuffer[xt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[xt])}else{if(Array.isArray(T.__webglFramebuffer))for(let xt=0;xt<T.__webglFramebuffer.length;xt++)n.deleteFramebuffer(T.__webglFramebuffer[xt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xt=0;xt<T.__webglColorRenderbuffer.length;xt++)T.__webglColorRenderbuffer[xt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[xt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let St=D.textures;for(let xt=0,Lt=St.length;xt<Lt;xt++){let Dt=i.get(St[xt]);Dt.__webglTexture&&(n.deleteTexture(Dt.__webglTexture),o.memory.textures--),i.remove(St[xt])}i.remove(D)}let X=0;function Y(){X=0}function F(){return X}function Q(D){X=D}function ct(){let D=X;return D>=s.maxTextures&&le("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,D}function K(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function gt(D,T){let it=i.get(D);if(D.isVideoTexture&&ve(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&it.__version!==D.version){let St=D.image;if(St===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(it,D,T);return}}else D.isExternalTexture&&(it.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,it.__webglTexture,n.TEXTURE0+T)}function ft(D,T){let it=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&it.__version!==D.version){Z(it,D,T);return}else D.isExternalTexture&&(it.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,it.__webglTexture,n.TEXTURE0+T)}function Et(D,T){let it=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&it.__version!==D.version){Z(it,D,T);return}e.bindTexture(n.TEXTURE_3D,it.__webglTexture,n.TEXTURE0+T)}function pt(D,T){let it=i.get(D);if(D.version>0&&it.__version!==D.version){ot(it,D,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture,n.TEXTURE0+T)}let It={[Qs]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[fh]:n.MIRRORED_REPEAT},ne={[on]:n.NEAREST,[kh]:n.NEAREST_MIPMAP_NEAREST,[Ld]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[Z0]:n.LINEAR_MIPMAP_NEAREST,[Or]:n.LINEAR_MIPMAP_LINEAR},kt={[Q0]:n.NEVER,[Hd]:n.ALWAYS,[tg]:n.LESS,[zd]:n.LEQUAL,[eg]:n.EQUAL,[kd]:n.GEQUAL,[ng]:n.GREATER,[ig]:n.NOTEQUAL};function Kt(D,T){let it=T.magFilter,St=T.minFilter;if(T.type===ii&&T.format!==ss&&T.format!==hs&&t.has("OES_texture_float_linear")===!1&&((it!==on||St!==on&&St!==kh)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),it=on,St=St!==on&&St!==Qn&&T.mipmaps.length>0?kh:on),n.texParameteri(D,n.TEXTURE_WRAP_S,It[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,It[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,It[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ne[it]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ne[St]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,kt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===on||T.minFilter!==Ld&&T.minFilter!==Or||T.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let xt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function re(D,T){let it=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",L),P(T));let St=T.source,xt=d.get(St);xt===void 0&&(xt={},d.set(St,xt));let Lt=K(T);if(Lt!==D.__cacheKey){xt[Lt]===void 0&&(xt[Lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,it=!0),xt[Lt].usedTimes++;let Dt=xt[D.__cacheKey];Dt!==void 0&&(xt[D.__cacheKey].usedTimes--,Dt.usedTimes===0&&z(T)),D.__cacheKey=Lt,D.__webglTexture=xt[Lt].texture}return it}function ut(D,T,it){return Math.floor(Math.floor(D/it)/T)}function At(D,T,it,St){let Lt=D.updateRanges;if(Lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,it,St,T.data);else{Lt.sort((j,C)=>j.start-C.start);let Dt=0;for(let j=1;j<Lt.length;j++){let C=Lt[Dt],$=Lt[j],st=C.start+C.count,_t=ut($.start,T.width,4),yt=ut(C.start,T.width,4);$.start<=st+1&&_t===yt&&ut($.start+$.count-1,T.width,4)===_t?C.count=Math.max(C.count,$.start+$.count-C.start):(++Dt,Lt[Dt]=$)}Lt.length=Dt+1;let I=e.getParameter(n.UNPACK_ROW_LENGTH),N=e.getParameter(n.UNPACK_SKIP_PIXELS),V=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let j=0,C=Lt.length;j<C;j++){let $=Lt[j],st=Math.floor($.start/4),_t=Math.ceil($.count/4),yt=st%T.width,Rt=Math.floor(st/T.width),Qt=_t,Mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(n.TEXTURE_2D,0,yt,Rt,Qt,Mt,it,St,T.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,I),e.pixelStorei(n.UNPACK_SKIP_PIXELS,N),e.pixelStorei(n.UNPACK_SKIP_ROWS,V)}}function Z(D,T,it){let St=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(St=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(St=n.TEXTURE_3D);let xt=re(D,T),Lt=T.source;e.bindTexture(St,D.__webglTexture,n.TEXTURE0+it);let Dt=i.get(Lt);if(Lt.version!==Dt.__version||xt===!0){if(e.activeTexture(n.TEXTURE0+it),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Mt=Ee.getPrimaries(Ee.workingColorSpace),pe=T.colorSpace===Ls?null:Ee.getPrimaries(T.colorSpace),Wt=T.colorSpace===Ls||Mt===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let N=v(T.image,!1,s.maxTextureSize);N=qt(T,N);let V=r.convert(T.format,T.colorSpace),j=r.convert(T.type),C=y(T.internalFormat,V,j,T.normalized,T.colorSpace,T.isVideoTexture);Kt(St,T);let $,st=T.mipmaps,_t=T.isVideoTexture!==!0,yt=Dt.__version===void 0||xt===!0,Rt=Lt.dataReady,Qt=S(T,N);if(T.isDepthTexture)C=p(T.format===hs,T.type),yt&&(_t?e.texStorage2D(n.TEXTURE_2D,1,C,N.width,N.height):e.texImage2D(n.TEXTURE_2D,0,C,N.width,N.height,0,V,j,null));else if(T.isDataTexture)if(st.length>0){_t&&yt&&e.texStorage2D(n.TEXTURE_2D,Qt,C,st[0].width,st[0].height);for(let Mt=0,pe=st.length;Mt<pe;Mt++)$=st[Mt],_t?Rt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,$.width,$.height,V,j,$.data):e.texImage2D(n.TEXTURE_2D,Mt,C,$.width,$.height,0,V,j,$.data);T.generateMipmaps=!1}else _t?(yt&&e.texStorage2D(n.TEXTURE_2D,Qt,C,N.width,N.height),Rt&&At(T,N,V,j)):e.texImage2D(n.TEXTURE_2D,0,C,N.width,N.height,0,V,j,N.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_t&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,C,st[0].width,st[0].height,N.depth);for(let Mt=0,pe=st.length;Mt<pe;Mt++)if($=st[Mt],T.format!==Yi)if(V!==null)if(_t){if(Rt)if(T.layerUpdates.size>0){let Wt=Kd($.width,$.height,T.format,T.type);for(let Nt of T.layerUpdates){let ue=$.data.subarray(Nt*Wt/$.data.BYTES_PER_ELEMENT,(Nt+1)*Wt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,Nt,$.width,$.height,1,V,ue)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,$.width,$.height,N.depth,V,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,C,$.width,$.height,N.depth,0,$.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,$.width,$.height,N.depth,V,j,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,C,$.width,$.height,N.depth,0,V,j,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{_t&&yt&&e.texStorage2D(n.TEXTURE_2D,Qt,C,st[0].width,st[0].height);for(let Mt=0,pe=st.length;Mt<pe;Mt++)$=st[Mt],T.format!==Yi?V!==null?_t?Rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,$.width,$.height,V,$.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,C,$.width,$.height,0,$.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Rt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,$.width,$.height,V,j,$.data):e.texImage2D(n.TEXTURE_2D,Mt,C,$.width,$.height,0,V,j,$.data)}else if(T.isDataArrayTexture)if(_t){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,C,N.width,N.height,N.depth),Rt)if(T.layerUpdates.size>0){let Mt=Kd(N.width,N.height,T.format,T.type);for(let pe of T.layerUpdates){let Wt=N.data.subarray(pe*Mt/N.data.BYTES_PER_ELEMENT,(pe+1)*Mt/N.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,N.width,N.height,1,V,j,Wt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,V,j,N.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,C,N.width,N.height,N.depth,0,V,j,N.data);else if(T.isData3DTexture)_t?(yt&&e.texStorage3D(n.TEXTURE_3D,Qt,C,N.width,N.height,N.depth),Rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,V,j,N.data)):e.texImage3D(n.TEXTURE_3D,0,C,N.width,N.height,N.depth,0,V,j,N.data);else if(T.isFramebufferTexture){if(yt)if(_t)e.texStorage2D(n.TEXTURE_2D,Qt,C,N.width,N.height);else{let Mt=N.width,pe=N.height;for(let Wt=0;Wt<Qt;Wt++)e.texImage2D(n.TEXTURE_2D,Wt,C,Mt,pe,0,V,j,null),Mt>>=1,pe>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Mt=n.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),N.hasAttribute("drawable")||N.setAttribute("drawable",""),N.parentNode!==Mt){Mt.appendChild(N),u.add(T),Mt.onpaint=ue=>{let Yt=ue.changedElements;for(let ie of u)Yt.includes(ie.image)&&(ie.needsUpdate=!0)},Mt.requestPaint();return}let pe;try{pe=Mt.getElementImageDefaultSize(N)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;Mt.requestPaint();return}let Wt=Math.ceil(pe.width),Nt=Math.ceil(pe.height);if(Wt===0||Nt===0)return;(yt||D.__width!==Wt||D.__height!==Nt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Wt,Nt,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=Wt,D.__height=Nt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,N,{width:Wt,height:Nt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(_t&&yt){let Mt=ee(st[0]);e.texStorage2D(n.TEXTURE_2D,Qt,C,Mt.width,Mt.height)}for(let Mt=0,pe=st.length;Mt<pe;Mt++)$=st[Mt],_t?Rt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,V,j,$):e.texImage2D(n.TEXTURE_2D,Mt,C,V,j,$);T.generateMipmaps=!1}else if(_t){if(yt){let Mt=ee(N);e.texStorage2D(n.TEXTURE_2D,Qt,C,Mt.width,Mt.height)}Rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,V,j,N)}else e.texImage2D(n.TEXTURE_2D,0,C,V,j,N);E(T)&&T.mipmapsAutoUpdate===!0&&M(St),Dt.__version=Lt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ot(D,T,it){if(T.image.length!==6)return;let St=re(D,T),xt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+it);let Lt=i.get(xt);if(xt.version!==Lt.__version||St===!0){e.activeTexture(n.TEXTURE0+it);let Dt=Ee.getPrimaries(Ee.workingColorSpace),I=T.colorSpace===Ls?null:Ee.getPrimaries(T.colorSpace),N=T.colorSpace===Ls||Dt===I?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let V=T.isCompressedTexture||T.image[0].isCompressedTexture,j=T.image[0]&&T.image[0].isDataTexture,C=[];for(let Nt=0;Nt<6;Nt++)!V&&!j?C[Nt]=v(T.image[Nt],!0,s.maxCubemapSize):C[Nt]=j?T.image[Nt].image:T.image[Nt],C[Nt]=qt(T,C[Nt]);let $=C[0],st=r.convert(T.format,T.colorSpace),_t=r.convert(T.type),yt=y(T.internalFormat,st,_t,T.normalized,T.colorSpace),Rt=T.isVideoTexture!==!0,Qt=Lt.__version===void 0||St===!0,Mt=xt.dataReady,pe=S(T,$);Kt(n.TEXTURE_CUBE_MAP,T);let Wt;if(T.isDepthTexture){if(yt=p(T.format===hs,T.type),Qt)if(Rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,yt,$.width,$.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,yt,$.width,$.height,0,st,_t,null)}else if(V){Rt&&Qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,yt,$.width,$.height);for(let Nt=0;Nt<6;Nt++){Wt=C[Nt].mipmaps;for(let ue=0;ue<Wt.length;ue++){let Yt=Wt[ue];T.format!==Yi?st!==null?Rt?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ue,0,0,Yt.width,Yt.height,st,Yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ue,yt,Yt.width,Yt.height,0,Yt.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ue,0,0,Yt.width,Yt.height,st,_t,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ue,yt,Yt.width,Yt.height,0,st,_t,Yt.data)}}}else{if(Wt=T.mipmaps,Rt&&Qt){Wt.length>0&&pe++;let Nt=ee(C[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,yt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(j){Rt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,C[Nt].width,C[Nt].height,st,_t,C[Nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,yt,C[Nt].width,C[Nt].height,0,st,_t,C[Nt].data);for(let ue=0;ue<Wt.length;ue++){let ie=Wt[ue].image[Nt].image;Rt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ue+1,0,0,ie.width,ie.height,st,_t,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ue+1,yt,ie.width,ie.height,0,st,_t,ie.data)}}else{Rt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,st,_t,C[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,yt,st,_t,C[Nt]);for(let ue=0;ue<Wt.length;ue++){let Yt=Wt[ue];Rt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ue+1,0,0,st,_t,Yt.image[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ue+1,yt,st,_t,Yt.image[Nt])}}}E(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Lt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function tt(D,T,it,St,xt,Lt){let Dt=r.convert(it.format,it.colorSpace),I=r.convert(it.type),N=y(it.internalFormat,Dt,I,it.normalized,it.colorSpace),V=i.get(T),j=i.get(it);if(j.__renderTarget=T,!V.__hasExternalTextures){let C=Math.max(1,T.width>>Lt),$=Math.max(1,T.height>>Lt);xt===n.TEXTURE_3D||xt===n.TEXTURE_2D_ARRAY?e.texImage3D(xt,Lt,N,C,$,T.depth,0,Dt,I,null):e.texImage2D(xt,Lt,N,C,$,0,Dt,I,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),Tt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,xt,j.__webglTexture,0,te(T)):(xt===n.TEXTURE_2D||xt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,St,xt,j.__webglTexture,Lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(D,T,it){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){let St=T.depthTexture,xt=St&&St.isDepthTexture?St.type:null,Lt=p(T.stencilBuffer,xt),Dt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Tt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te(T),Lt,T.width,T.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,te(T),Lt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,D)}else{let St=T.textures;for(let xt=0;xt<St.length;xt++){let Lt=St[xt],Dt=r.convert(Lt.format,Lt.colorSpace),I=r.convert(Lt.type),N=y(Lt.internalFormat,Dt,I,Lt.normalized,Lt.colorSpace);Tt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te(T),N,T.width,T.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,te(T),N,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,N,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function lt(D,T,it){let St=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=i.get(T.depthTexture);xt.__renderTarget=T;let Lt=St?T.depthTexture.image[0]:T.depthTexture.image;(!xt.__webglTexture||Lt.width!==T.width||Lt.height!==T.height)&&(Lt.width=T.width,Lt.height=T.height,T.depthTexture.needsUpdate=!0),St?pt(T.depthTexture,0):gt(T.depthTexture,0);let Dt=xt.__webglTexture,I=te(T),N=St?n.TEXTURE_CUBE_MAP_POSITIVE_X+it:n.TEXTURE_2D,V=T.depthTexture.format===hs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ss)Tt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,N,Dt,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,V,N,Dt,0);else if(T.depthTexture.format===hs)Tt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,N,Dt,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,V,N,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(D){let T=i.get(D),it=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let St=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),St){let xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,St.removeEventListener("dispose",xt)};St.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=St}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(it)for(let St=0;St<6;St++)lt(T.__webglFramebuffer[St],D,St);else D.texture.mipmaps.length>0?lt(T.__webglFramebuffer[0],D,0):lt(T.__webglFramebuffer,D,0);else if(it){T.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[St]),T.__webglDepthbuffer[St]===void 0)T.__webglDepthbuffer[St]=n.createRenderbuffer(),dt(T.__webglDepthbuffer[St],D,!1);else{let xt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=T.__webglDepthbuffer[St];n.bindRenderbuffer(n.RENDERBUFFER,Lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,Lt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),dt(T.__webglDepthbuffer,D,!1);else{let xt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,Lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(D,T,it){let St=i.get(D);T!==void 0&&tt(St.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),it!==void 0&&bt(D)}function zt(D){let T=D.texture,it=i.get(D),St=i.get(T);D.addEventListener("dispose",B),P(D);let xt=D.textures,Lt=D.isWebGLCubeRenderTarget===!0,Dt=xt.length>1;if(Dt||(St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture()),St.__version=T.version,o.memory.textures++),Lt){it.__webglFramebuffer=[];for(let I=0;I<6;I++)if(T.mipmaps.length>0){it.__webglFramebuffer[I]=[];for(let N=0;N<T.mipmaps.length;N++)it.__webglFramebuffer[I][N]=n.createFramebuffer()}else it.__webglFramebuffer[I]=n.createFramebuffer()}else{if(T.mipmaps.length>0){it.__webglFramebuffer=[];for(let I=0;I<T.mipmaps.length;I++)it.__webglFramebuffer[I]=n.createFramebuffer()}else it.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let I=0,N=xt.length;I<N;I++){let V=i.get(xt[I]);V.__webglTexture===void 0&&(V.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Tt(D)===!1){it.__webglMultisampledFramebuffer=n.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let I=0;I<xt.length;I++){let N=xt[I];it.__webglColorRenderbuffer[I]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,it.__webglColorRenderbuffer[I]);let V=r.convert(N.format,N.colorSpace),j=r.convert(N.type),C=y(N.internalFormat,V,j,N.normalized,N.colorSpace,D.isXRRenderTarget===!0),$=te(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,C,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,it.__webglColorRenderbuffer[I])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(it.__webglDepthRenderbuffer=n.createRenderbuffer(),dt(it.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(n.TEXTURE_CUBE_MAP,St.__webglTexture),Kt(n.TEXTURE_CUBE_MAP,T);for(let I=0;I<6;I++)if(T.mipmaps.length>0)for(let N=0;N<T.mipmaps.length;N++)tt(it.__webglFramebuffer[I][N],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,N);else tt(it.__webglFramebuffer[I],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);E(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let I=0,N=xt.length;I<N;I++){let V=xt[I],j=i.get(V),C=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(C=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(C,j.__webglTexture),Kt(C,V),tt(it.__webglFramebuffer,D,V,n.COLOR_ATTACHMENT0+I,C,0),E(V)&&M(C)}e.unbindTexture()}else{let I=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(I=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,St.__webglTexture),Kt(I,T),T.mipmaps.length>0)for(let N=0;N<T.mipmaps.length;N++)tt(it.__webglFramebuffer[N],D,T,n.COLOR_ATTACHMENT0,I,N);else tt(it.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,I,0);E(T)?M(I):T.mipmaps.length>0&&n.texParameteri(I,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&bt(D)}function H(D){let T=D.textures;for(let it=0,St=T.length;it<St;it++){let xt=T[it];if(E(xt)&&xt.mipmapsAutoUpdate===!0){let Lt=w(D),Dt=i.get(xt).__webglTexture;e.bindTexture(Lt,Dt),M(Lt),e.unbindTexture()}}}let Ht=[];function Vt(D){if(D.samples>0){if(Tt(D)===!1){let T=D.textures,it=D.width,St=D.height,xt=n.COLOR_BUFFER_BIT,Lt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(D),I=T.length>1;if(I)for(let V=0;V<T.length;V++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let V=0;V<T.length;V++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(xt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(xt|=n.STENCIL_BUFFER_BIT)),I){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[V]);let j=i.get(T[V]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,it,St,0,0,it,St,xt,n.NEAREST),l===!0&&(Ht.length=0,Ht.push(n.COLOR_ATTACHMENT0+V),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ht.push(Lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),I)for(let V=0;V<T.length;V++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[V]);let j=i.get(T[V]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.TEXTURE_2D,j,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function te(D){return Math.min(s.maxSamples,D.samples)}function Tt(D){let T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ve(D){let T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function qt(D,T){let it=D.colorSpace,St=D.format,xt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||it!==Oa&&it!==Ls&&(Ee.getTransfer(it)===Ue?(St!==Yi||xt!==fi)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",it)),T}function ee(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=ct,this.resetTextureUnits=Y,this.getTextureUnits=F,this.setTextureUnits=Q,this.setTexture2D=gt,this.setTexture2DArray=ft,this.setTexture3D=Et,this.setTextureCube=pt,this.rebindTextures=Pt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Tt,this.dispose=q}function TE(n,t){function e(i,s=Ls){let r,o=Ee.getTransfer(s);if(i===fi)return n.UNSIGNED_BYTE;if(i===Gh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ud)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dd)return n.BYTE;if(i===Nd)return n.SHORT;if(i===Xo)return n.UNSIGNED_SHORT;if(i===Hh)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===An)return n.HALF_FLOAT;if(i===Od)return n.ALPHA;if(i===Bd)return n.RGB;if(i===Yi)return n.RGBA;if(i===ss)return n.DEPTH_COMPONENT;if(i===hs)return n.DEPTH_STENCIL;if(i===Wh)return n.RED;if(i===Xh)return n.RED_INTEGER;if(i===ur)return n.RG;if(i===$h)return n.RG_INTEGER;if(i===qh)return n.RGBA_INTEGER;if(i===Ml||i===Sl||i===bl||i===El)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ml)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ml)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===El)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yh||i===Zh||i===Jh||i===Kh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jh||i===Qh||i===tu||i===eu||i===nu||i===wl||i===iu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jh||i===Qh)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===eu)return r.COMPRESSED_R11_EAC;if(i===nu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wl)return r.COMPRESSED_RG11_EAC;if(i===iu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===su||i===ru||i===ou||i===au||i===lu||i===cu||i===hu||i===uu||i===fu||i===du||i===pu||i===mu||i===gu||i===xu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===su)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ru)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ou)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===au)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===du)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xu)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_u||i===yu||i===vu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_u)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mu||i===Su||i===Tl||i===bu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var AE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RE=`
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

}`,ap=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new qa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Dn({vertexShader:AE,fragmentShader:RE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lp=class extends rs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,m=null,d=null,g=null,_=typeof XRWebGLBinding<"u",f=new ap,x={},v=e.getContextAttributes(),E=null,M=null,w=[],y=[],p=new mt,S=null,P=null,A=new jn;A.viewport=new $e;let L=new jn;L.viewport=new $e;let B=[A,L],U=new zh,O=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let gt=w[K];return gt===void 0&&(gt=new Po,w[K]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(K){let gt=w[K];return gt===void 0&&(gt=new Po,w[K]=gt),gt.getGripSpace()},this.getHand=function(K){let gt=w[K];return gt===void 0&&(gt=new Po,w[K]=gt),gt.getHandSpace()};function et(K){let gt=y.indexOf(K.inputSource);if(gt===-1)return;let ft=w[gt];ft!==void 0&&(ft.update(K.inputSource,K.frame,c||o),ft.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",W);for(let K=0;K<w.length;K++){let gt=y[K];gt!==null&&(y[K]=null,w[K].disconnect(gt))}O=null,q=null,f.reset();for(let K in x)delete x[K];if(t.setRenderTarget(E),d=null,m=null,u=null,s=null,M=null,ct.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(p.width,p.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",z),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Et=null,pt=null;v.depth&&(pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=v.stencil?hs:ss,Et=v.stencil?Br:qi);let It={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),m=u.createProjectionLayer(It),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),M=new dn(m.textureWidth,m.textureHeight,{format:Yi,type:fi,depthTexture:new Rs(m.textureWidth,m.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let ft={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new dn(d.framebufferWidth,d.framebufferHeight,{format:Yi,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function W(K){for(let gt=0;gt<K.removed.length;gt++){let ft=K.removed[gt],Et=y.indexOf(ft);Et>=0&&(y[Et]=null,w[Et].disconnect(ft))}for(let gt=0;gt<K.added.length;gt++){let ft=K.added[gt],Et=y.indexOf(ft);if(Et===-1){for(let It=0;It<w.length;It++)if(It>=y.length){y.push(ft),Et=It;break}else if(y[It]===null){y[It]=ft,Et=It;break}if(Et===-1)break}let pt=w[Et];pt&&pt.connect(ft)}}function X(K,gt){gt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(gt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let gt=K.near,ft=K.far;f.texture!==null&&(f.depthNear>0&&(gt=f.depthNear),f.depthFar>0&&(ft=f.depthFar)),U.near=L.near=A.near=gt,U.far=L.far=A.far=ft,(O!==U.near||q!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,q=U.far),U.layers.mask=K.layers.mask|6,A.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let Et=K.parent,pt=U.cameras;X(U,Et);for(let It=0;It<pt.length;It++)X(pt[It],Et);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),Y(K,U,Et)};function Y(K,gt,ft){ft===null?K.matrix.copy(gt.matrixWorld):(K.matrix.copy(ft.matrixWorld),K.matrix.invert(),K.matrix.multiply(gt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(gt.projectionMatrix),K.projectionMatrixInverse.copy(gt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Co*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(m===null&&d===null))return l},this.setFoveation=function(K){l=K,m!==null&&(m.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(K){return x[K]};let F=null;function Q(K,gt){if(h=gt.getViewerPose(c||o),g=gt,h!==null){let ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Et=!1;ft.length!==U.cameras.length&&(U.cameras.length=0,Et=!0);for(let kt=0;kt<ft.length;kt++){let Kt=ft[kt],re=null;if(d!==null)re=d.getViewport(Kt);else{let At=u.getViewSubImage(m,Kt);re=At.viewport,kt===0&&(t.setRenderTargetTextures(M,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(M))}let ut=B[kt];ut===void 0&&(ut=new jn,ut.layers.enable(kt),ut.viewport=new $e,B[kt]=ut),ut.matrix.fromArray(Kt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(Kt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(re.x,re.y,re.width,re.height),kt===0&&(U.matrix.copy(ut.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Et===!0&&U.cameras.push(ut)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let kt=u.getDepthInformation(ft[0]);kt&&kt.isValid&&kt.texture&&f.init(kt,s.renderState)}if(pt&&pt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let kt=0;kt<ft.length;kt++){let Kt=ft[kt].camera;if(Kt){let re=x[Kt];re||(re=new qa,x[Kt]=re);let ut=u.getCameraImage(Kt);re.sourceTexture=ut}}}}for(let ft=0;ft<w.length;ft++){let Et=y[ft],pt=w[ft];Et!==null&&pt!==void 0&&pt.update(Et,gt,c||o)}F&&F(K,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),g=null}let ct=new Og;ct.setAnimationLoop(Q),this.setAnimationLoop=function(K){F=K},this.dispose=function(){}}},CE=new De,qg=new me;qg.set(-1,0,0,0,1,0,0,0,1);function IE(n,t){function e(f,x){f.matrixAutoUpdate===!0&&f.updateMatrix(),x.value.copy(f.matrix)}function i(f,x){x.color.getRGB(f.fogColor.value,Yd(n)),x.isFog?(f.fogNear.value=x.near,f.fogFar.value=x.far):x.isFogExp2&&(f.fogDensity.value=x.density)}function s(f,x,v,E,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(f,x):x.isMeshLambertMaterial?(r(f,x),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(f,x),u(f,x)):x.isMeshPhongMaterial?(r(f,x),h(f,x),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(f,x),m(f,x),x.isMeshPhysicalMaterial&&d(f,x,M)):x.isMeshMatcapMaterial?(r(f,x),g(f,x)):x.isMeshDepthMaterial?r(f,x):x.isMeshDistanceMaterial?(r(f,x),_(f,x)):x.isMeshNormalMaterial?r(f,x):x.isLineBasicMaterial?(o(f,x),x.isLineDashedMaterial&&a(f,x)):x.isPointsMaterial?l(f,x,v,E):x.isSpriteMaterial?c(f,x):x.isShadowMaterial?(f.color.value.copy(x.color),f.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(f,x){f.opacity.value=x.opacity,x.color&&f.diffuse.value.copy(x.color),x.emissive&&f.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.bumpMap&&(f.bumpMap.value=x.bumpMap,e(x.bumpMap,f.bumpMapTransform),f.bumpScale.value=x.bumpScale,x.side===Tn&&(f.bumpScale.value*=-1)),x.normalMap&&(f.normalMap.value=x.normalMap,e(x.normalMap,f.normalMapTransform),f.normalScale.value.copy(x.normalScale),x.side===Tn&&f.normalScale.value.negate()),x.displacementMap&&(f.displacementMap.value=x.displacementMap,e(x.displacementMap,f.displacementMapTransform),f.displacementScale.value=x.displacementScale,f.displacementBias.value=x.displacementBias),x.emissiveMap&&(f.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,f.emissiveMapTransform)),x.specularMap&&(f.specularMap.value=x.specularMap,e(x.specularMap,f.specularMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest);let v=t.get(x),E=v.envMap,M=v.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(CE.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(qg),f.reflectivity.value=x.reflectivity,f.ior.value=x.ior,f.refractionRatio.value=x.refractionRatio),x.lightMap&&(f.lightMap.value=x.lightMap,f.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,f.lightMapTransform)),x.aoMap&&(f.aoMap.value=x.aoMap,f.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,f.aoMapTransform))}function o(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform))}function a(f,x){f.dashSize.value=x.dashSize,f.totalSize.value=x.dashSize+x.gapSize,f.scale.value=x.scale}function l(f,x,v,E){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.size.value=x.size*v,f.scale.value=E*.5,x.map&&(f.map.value=x.map,e(x.map,f.uvTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function c(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.rotation.value=x.rotation,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function h(f,x){f.specular.value.copy(x.specular),f.shininess.value=Math.max(x.shininess,1e-4)}function u(f,x){x.gradientMap&&(f.gradientMap.value=x.gradientMap)}function m(f,x){f.metalness.value=x.metalness,x.metalnessMap&&(f.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,f.metalnessMapTransform)),f.roughness.value=x.roughness,x.roughnessMap&&(f.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,f.roughnessMapTransform)),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)}function d(f,x,v){f.ior.value=x.ior,x.diffuseRoughness>0&&(f.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),x.sheen>0&&(f.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),f.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(f.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,f.sheenColorMapTransform)),x.sheenRoughnessMap&&(f.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,f.sheenRoughnessMapTransform))),x.clearcoat>0&&(f.clearcoat.value=x.clearcoat,f.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(f.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,f.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(f.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Tn&&f.clearcoatNormalScale.value.negate())),x.dispersion>0&&(f.dispersion.value=x.dispersion),x.retroreflectivity>0&&(f.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(f.iridescence.value=x.iridescence,f.iridescenceIOR.value=x.iridescenceIOR,f.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(f.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,f.iridescenceMapTransform)),x.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),x.transmission>0&&(f.transmission.value=x.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(f.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,f.transmissionMapTransform)),f.thickness.value=x.thickness,x.thicknessMap&&(f.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=x.attenuationDistance,f.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(f.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(f.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=x.specularIntensity,f.specularColor.value.copy(x.specularColor),x.specularColorMap&&(f.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,f.specularColorMapTransform)),x.specularIntensityMap&&(f.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,x){x.matcap&&(f.matcap.value=x.matcap)}function _(f,x){let v=t.get(x).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function PE(n,t,e,i){let s={},r={};function o(v,E){let M=E.program;i.uniformBlockBinding(v,M,s[v.id])}function a(v,E){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",f));let w=E.program;i.updateUBOMapping(v,w);let y=t.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let E=n.createBuffer(),M=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],M=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let y=0,p=M.length;y<p;y++){let S=M[y];if(Array.isArray(S))for(let P=0,A=S.length;P<A;P++)h(S[P],y,P,w);else h(S,y,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,E,M,w){if(m(v,E,M,w)===!0){let y=v.__offset,p=v.value;if(Array.isArray(p)){let S=0;for(let P=0;P<p.length;P++){let A=p[P],L=_(A,!0);u(A,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function u(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function m(v,E,M,w){let y=v.value,p=E+"_"+M;if(Array.isArray(y)){w[p]===void 0&&(w[p]=[]);let S=w[p],P=!1;for(let A=0;A<y.length;A++)d(y[A],S,A)===!0&&(P=!0);return P}return d(y,w,p)}function d(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{let w=E[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){let E=v.uniforms,M=0,w=16;for(let p=0,S=E.length;p<S;p++){let P=Array.isArray(E[p])?E[p]:[E[p]];for(let A=0,L=P.length;A<L;A++){let B=P[A],U=Array.isArray(B.value)?B.value:[B.value],O=Array.isArray(E[p])||Array.isArray(B.value),q=M;for(let z=0,W=U.length;z<W;z++){let X=U[z],Y=_(X,O),F=M%w,Q=F%Y.boundary,ct=F+Q;M+=Q,ct!==0&&w-ct<Y.storage&&(M+=w-ct),z===0&&(q=M),M+=Y.storage}let et=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new et((M-q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=q}}let y=M%w;return y>0&&(M+=w-y),v.__size=M,v.__cache={},this}function _(v,E){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):le("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(v){let E=v.target;E.removeEventListener("dispose",f),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var LE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),us=null;function DE(){return us===null&&(us=new Wa(LE,16,16,ur,An),us.name="DFG_LUT",us.minFilter=Qn,us.magFilter=Qn,us.wrapS=ns,us.wrapT=ns,us.generateMipmaps=!1,us.needsUpdate=!0),us}var Iu=class{constructor(t={}){let{canvas:e=sg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1,outputBufferType:d=fi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=d,f=new Set([qh,$h,Xh]),x=new Set([fi,qi,Xo,Br,Gh,Vh]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,p=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,B=null,U=null,O=null,q=null;this._outputColorSpace=vn;let et=0,z=0,W=null,X=-1,Y=null,F=new $e,Q=new $e,ct=null,K=new wt(0),gt=0,ft=e.width,Et=e.height,pt=1,It=null,ne=null,kt=new $e(0,0,ft,Et),Kt=new $e(0,0,ft,Et),re=!1,ut=new tr,At=new xh,Z=!1,ot=!1,tt=new De,dt=new G,lt=new $e,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function zt(){return W===null?pt:1}let H=i;function Ht(R,J){return e.getContext(R,J)}let Vt,te,Tt,ve,qt,ee,D,T,it,St,xt,Lt,Dt,I,N,V,j,C,$,st,_t,yt,Rt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),H===null){let J="webgl2";if(H=Ht(J,R),H===null)throw Ht(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(R){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),he("WebGLRenderer: "+R.message),R}function Qt(){Vt=new WS(H),Vt.init(),_t=new TE(H,Vt),te=new DS(H,Vt,t,_t),Tt=new EE(H,Vt),te.reversedDepthBuffer&&m&&Tt.buffers.depth.setReversed(!0),U=H.createFramebuffer(),O=H.createFramebuffer(),q=H.createFramebuffer(),ve=new qS(H),qt=new hE,ee=new wE(H,Vt,Tt,qt,te,_t,ve),D=new VS(A),T=new $v(H),yt=new PS(H,T),it=new XS(H,T,ve,yt),St=new ZS(H,it,T,yt,ve),C=new YS(H,te,ee),N=new NS(qt),xt=new cE(A,D,Vt,te,yt,N),Lt=new IE(A,qt),Dt=new fE,I=new _E(Vt),j=new IS(A,D,Tt,St,g,l),V=new bE(A,St,te),Rt=new PE(H,ve,te,Tt),$=new LS(H,Vt,ve),st=new $S(H,Vt,ve),ve.programs=xt.programs,A.capabilities=te,A.extensions=Vt,A.properties=qt,A.renderLists=Dt,A.shadowMap=V,A.state=Tt,A.info=ve}_!==fi&&(P=new KS(_,e.width,e.height,a,s,r));let Mt=new lp(A,H);this.xr=Mt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=Vt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Vt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(R){R===void 0||R===pt||(pt=R,this.setSize(ft,Et,!1))},this.getSize=function(R){return R.set(ft,Et)},this.setSize=function(R,J,ht=!0){if(Mt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=R,Et=J,e.width=Math.floor(R*pt),e.height=Math.floor(J*pt),ht===!0&&(e.style.width=R+"px",e.style.height=J+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,R,J)},this.getDrawingBufferSize=function(R){return R.set(ft*pt,Et*pt).floor()},this.setDrawingBufferSize=function(R,J,ht){ft=R,Et=J,pt=ht,e.width=Math.floor(R*ht),e.height=Math.floor(J*ht),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,R,J)},this.setEffects=function(R){if(_===fi){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let J=0;J<R.length;J++)if(R[J].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(kt)},this.setViewport=function(R,J,ht,rt){R.isVector4?kt.set(R.x,R.y,R.z,R.w):kt.set(R,J,ht,rt),Tt.viewport(F.copy(kt).multiplyScalar(zt()).round())},this.getScissor=function(R){return R.copy(Kt)},this.setScissor=function(R,J,ht,rt){R.isVector4?Kt.set(R.x,R.y,R.z,R.w):Kt.set(R,J,ht,rt),Tt.scissor(Q.copy(Kt).multiplyScalar(zt()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(R){Tt.setScissorTest(re=R)},this.setOpaqueSort=function(R){It=R},this.setTransparentSort=function(R){ne=R},this.getClearColor=function(R){return R.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(R=!0,J=!0,ht=!0){let rt=0;if(R){let at=!1;if(W!==null){let Ut=W.texture.format;at=f.has(Ut)}if(at){let Ut=W.texture.type,Zt=x.has(Ut),Ft=j.getClearColor(),Bt=j.getClearAlpha(),oe=Ft.r,de=Ft.g,Te=Ft.b;Zt?(v[0]=oe,v[1]=de,v[2]=Te,v[3]=Bt,H.clearBufferuiv(H.COLOR,0,v)):(E[0]=oe,E[1]=de,E[2]=Te,E[3]=Bt,H.clearBufferiv(H.COLOR,0,E))}else rt|=H.COLOR_BUFFER_BIT}J&&(rt|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(rt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&H.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),B=R},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),P!==null&&P.dispose(),j.dispose(),Dt.dispose(),I.dispose(),ee.dispose(),qt.dispose(),D.dispose(),St.dispose(),it.dispose(),yt.dispose(),Rt.dispose(),xt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",cn),Mt.removeEventListener("sessionend",bn),Gn.stop()};function pe(R){R.preventDefault(),ka("WebGLRenderer: Context Lost."),L=!0}function Wt(){ka("WebGLRenderer: Context Restored."),L=!1;let R=ve.autoReset,J=V.enabled,ht=V.autoUpdate,rt=V.needsUpdate,at=V.type;Qt(),ve.autoReset=R,V.enabled=J,V.autoUpdate=ht,V.needsUpdate=rt,V.type=at}function Nt(R){he("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ue(R){let J=R.target;J.removeEventListener("dispose",ue),Yt(J)}function Yt(R){ie(R),qt.remove(R)}function ie(R){let J=qt.get(R).programs;J!==void 0&&(J.forEach(function(ht){xt.releaseProgram(ht)}),(R.isShaderMaterial||R.isNodeMaterial)&&xt.releaseShaderCache(R))}this.renderBufferDirect=function(R,J,ht,rt,at,Ut){J===null&&(J=bt);let Zt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Ft=dy(R,J,ht,rt,at);Tt.setMaterial(rt,Zt);let Bt=ht.index,oe=1;if(rt.wireframe===!0){if(Bt=it.getWireframeAttribute(ht),Bt===void 0)return;oe=2}let de=ht.drawRange,Te=ht.attributes.position,jt=de.start*oe,be=(de.start+de.count)*oe;Ut!==null&&(jt=Math.max(jt,Ut.start*oe),be=Math.min(be,(Ut.start+Ut.count)*oe)),Bt!==null?(jt=Math.max(jt,0),be=Math.min(be,Bt.count)):Te!=null&&(jt=Math.max(jt,0),be=Math.min(be,Te.count));let hn=be-jt;if(hn<0||hn===1/0)return;yt.setup(at,rt,Ft,ht,Bt);let Ke,Xe=$;if(Bt!==null&&(Ke=T.get(Bt),Xe=st,Xe.setIndex(Ke)),at.isMesh)rt.wireframe===!0?(Tt.setLineWidth(rt.wireframeLinewidth*zt()),Xe.setMode(H.LINES)):Xe.setMode(H.TRIANGLES);else if(at.isLine){let Vn=rt.linewidth;Vn===void 0&&(Vn=1),Tt.setLineWidth(Vn*zt()),at.isLineSegments?Xe.setMode(H.LINES):at.isLineLoop?Xe.setMode(H.LINE_LOOP):Xe.setMode(H.LINE_STRIP)}else at.isPoints?Xe.setMode(H.POINTS):at.isSprite&&Xe.setMode(H.TRIANGLES);if(at.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Xe.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let Vn=at._multiDrawStarts,Jt=at._multiDrawCounts,Jn=at._multiDrawCount,Be=Bt?T.get(Bt).bytesPerElement:1,vr=qt.get(rt).currentProgram.getUniforms();for(let Wn=0;Wn<Jn;Wn++)vr.setValue(H,"_gl_DrawID",Wn),Xe.render(Vn[Wn]/Be,Jt[Wn])}else if(at.isInstancedMesh)Xe.renderInstances(jt,hn,at.count);else if(ht.isInstancedBufferGeometry){let Vn=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Jt=Math.min(ht.instanceCount,Vn);Xe.renderInstances(jt,hn,Jt)}else Xe.render(jt,hn)};function Je(R,J,ht,rt){B!==null&&R.isNodeMaterial&&B.setObject(rt,R),Z===!0&&N.setState(R,ht,!1),R.transparent===!0&&R.side===Fe&&R.forceSinglePass===!1?(R.side=Tn,R.needsUpdate=!0,va(R,J,rt),R.side=lr,R.needsUpdate=!0,va(R,J,rt),R.side=Fe):va(R,J,rt)}this.compile=function(R,J,ht=null){ht===null&&(ht=R),B!==null&&B.renderStart(R,J,ht),y=I.get(ht),y.init(J),S.push(y),ht.traverseVisible(function(at){at.isLight&&at.layers.test(J.layers)&&(y.pushLight(at),at.castShadow&&y.pushShadow(at))}),R!==ht&&R.traverseVisible(function(at){at.isLight&&at.layers.test(J.layers)&&(y.pushLight(at),at.castShadow&&y.pushShadow(at))}),y.setupLights(),B!==null&&B.updateLights(y.state.lightsArray),ot=this.localClippingEnabled,Z=N.init(this.clippingPlanes,ot),Z===!0&&N.setGlobalState(this.clippingPlanes,J),B!==null&&V.render(y.state.shadowsArray,ht,J);let rt=new Set;return R.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Ut=at.material;if(Ut)if(Array.isArray(Ut))for(let Zt=0;Zt<Ut.length;Zt++){let Ft=Ut[Zt];Je(Ft,ht,J,at),rt.add(Ft)}else Je(Ut,ht,J,at),rt.add(Ut)}),y=S.pop(),B!==null&&B.renderEnd(),rt},this.compileAsync=function(R,J,ht=null){let rt=this.compile(R,J,ht);return new Promise(at=>{function Ut(){if(rt.forEach(function(Zt){let Bt=qt.get(Zt).currentProgram;(Bt===void 0||Bt.isReady())&&rt.delete(Zt)}),rt.size===0){at(R);return}setTimeout(Ut,10)}Vt.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let We=null;function _n(R){We&&We(R)}function cn(){Gn.stop()}function bn(){Gn.start()}let Gn=new Og;Gn.setAnimationLoop(_n),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(R){We=R,Mt.setAnimationLoop(R),R===null?Gn.stop():Gn.start()},Mt.addEventListener("sessionstart",cn),Mt.addEventListener("sessionend",bn),this.render=function(R,J){if(J!==void 0&&J.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(R,J);let ht=Mt.enabled===!0&&Mt.isPresenting===!0,rt=P!==null&&(W===null||ht)&&P.begin(A,W);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(J),J=Mt.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,J,W),y=I.get(R,S.length),y.init(J),y.state.textureUnits=ee.getTextureUnits(),S.push(y),tt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?At.setFromArrayCamera(J):ut.setFromProjectionMatrix(tt,Li,J.reversedDepth),ot=this.localClippingEnabled,Z=N.init(this.clippingPlanes,ot),w=Dt.get(R,p.length),w.init(),p.push(w),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Zt=A.xr.getDepthSensingMesh();Zt!==null&&En(Zt,J,-1/0,A.sortObjects)}En(R,J,0,A.sortObjects),w.finish(),B!==null&&B.updateLights(y.state.lightsArray),A.sortObjects===!0&&w.sort(It,ne),Pt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Pt&&j.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),Z===!0&&N.beginShadows();let at=y.state.shadowsArray;if(V.render(at,R,J),Z===!0&&N.endShadows(),(rt&&P.hasRenderPass())===!1){let Zt=w.opaque,Ft=w.transmissive;if(y.setupLights(),J.isArrayCamera){let Bt=J.cameras;if(Ft.length>0)for(let oe=0,de=Bt.length;oe<de;oe++){let Te=Bt[oe];so(Zt,Ft,R,Te)}Pt&&j.render(R);for(let oe=0,de=Bt.length;oe<de;oe++){let Te=Bt[oe];ji(w,R,Te,Te.viewport)}}else Ft.length>0&&so(Zt,Ft,R,J),Pt&&j.render(R),ji(w,R,J)}W!==null&&z===0&&(ee.updateMultisampleRenderTarget(W),ee.updateRenderTargetMipmap(W)),rt&&P.end(A),R.isScene===!0&&R.onAfterRender(A,R,J),yt.resetDefaultState(),X=-1,Y=null,S.pop(),S.length>0?(y=S[S.length-1],ee.setTextureUnits(y.state.textureUnits),Z===!0&&N.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,B!==null&&B.renderEnd()};function En(R,J,ht,rt){if(R.visible===!1)return;if(R.layers.test(J.layers)){if(R.isGroup)ht=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(J);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){let Zt=J.isArrayCamera?At:ut;if(!R.frustumCulled||R.intersectsFrustum(Zt)){rt&&lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(tt);let Ft=St.update(R),Bt=R.material;Bt.visible&&w.push(R,Ft,Bt,ht,lt.z,null,J)}}else if(R.isMesh||R.isLine||R.isPoints){let Zt=J.isArrayCamera?At:ut;if(!R.frustumCulled||R.intersectsFrustum(Zt)){let Ft=St.update(R),Bt=R.material;if(rt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),lt.copy(R.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),lt.copy(Ft.boundingSphere.center)),lt.applyMatrix4(R.matrixWorld).applyMatrix4(tt)),Array.isArray(Bt)){let oe=Ft.groups;for(let de=0,Te=oe.length;de<Te;de++){let jt=oe[de],be=Bt[jt.materialIndex];be&&be.visible&&w.push(R,Ft,be,ht,lt.z,jt,J)}}else Bt.visible&&w.push(R,Ft,Bt,ht,lt.z,null,J)}}}let Ut=R.children;for(let Zt=0,Ft=Ut.length;Zt<Ft;Zt++)En(Ut[Zt],J,ht,rt)}function ji(R,J,ht,rt){let{opaque:at,transmissive:Ut,transparent:Zt}=R;y.setupLightsView(ht),Z===!0&&N.setGlobalState(A.clippingPlanes,ht),rt&&Tt.viewport(F.copy(rt)),at.length>0&&ro(at,J,ht),Ut.length>0&&ro(Ut,J,ht),Zt.length>0&&ro(Zt,J,ht),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function so(R,J,ht,rt){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[rt.id]===void 0){let jt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[rt.id]=new dn(1,1,{generateMipmaps:!0,type:jt?An:fi,minFilter:Or,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let Ut=y.state.transmissionRenderTarget[rt.id],Zt=rt.viewport||F;Ut.setSize(Zt.z*A.transmissionResolutionScale,Zt.w*A.transmissionResolutionScale);let Ft=A.getRenderTarget(),Bt=A.getActiveCubeFace(),oe=A.getActiveMipmapLevel();A.setRenderTarget(Ut),A.getClearColor(K),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),Pt&&j.render(ht);let de=A.toneMapping;A.toneMapping=cs;let Te=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),y.setupLightsView(rt),Z===!0&&N.setGlobalState(A.clippingPlanes,rt),ro(R,ht,rt),ee.updateMultisampleRenderTarget(Ut),ee.updateRenderTargetMipmap(Ut),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let be=0,hn=J.length;be<hn;be++){let Ke=J[be],{object:Xe,geometry:Vn,material:Jt,group:Jn}=Ke;if(Jt.side===Fe&&Xe.layers.test(rt.layers)){let Be=Jt.side;Jt.side=Tn,Jt.needsUpdate=!0,Im(Xe,ht,rt,Vn,Jt,Jn),Jt.side=Be,Jt.needsUpdate=!0,jt=!0}}jt===!0&&(ee.updateMultisampleRenderTarget(Ut),ee.updateRenderTargetMipmap(Ut))}A.setRenderTarget(Ft,Bt,oe),A.setClearColor(K,gt),Te!==void 0&&(rt.viewport=Te),A.toneMapping=de}function ro(R,J,ht){let rt=J.isScene===!0?J.overrideMaterial:null;for(let at=0,Ut=R.length;at<Ut;at++){let Zt=R[at],{object:Ft,geometry:Bt,group:oe}=Zt,de=Zt.material;de.allowOverride===!0&&rt!==null&&(de=rt),Ft.layers.test(ht.layers)&&Im(Ft,J,ht,Bt,de,oe)}}function Im(R,J,ht,rt,at,Ut){B!==null&&at.isNodeMaterial&&B.setObject(R,at),R.onBeforeRender(A,J,ht,rt,at,Ut),R.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),at.onBeforeRender(A,J,ht,rt,R,Ut),at.transparent===!0&&at.side===Fe&&at.forceSinglePass===!1?(at.side=Tn,at.needsUpdate=!0,A.renderBufferDirect(ht,J,rt,at,R,Ut),at.side=lr,at.needsUpdate=!0,A.renderBufferDirect(ht,J,rt,at,R,Ut),at.side=Fe):A.renderBufferDirect(ht,J,rt,at,R,Ut),R.onAfterRender(A,J,ht,rt,at,Ut)}function Pm(R){let J=0;for(let ht of R)ht.texture!==null&&J++;return J}function va(R,J,ht){J.isScene!==!0&&(J=bt);let rt=qt.get(R),at=y.state.lights,Ut=y.state.shadowsArray,Zt=at.state.version,Ft=xt.getParameters(R,at.state,Ut,J,ht,y.state.lightProbeGridArray),Bt=xt.getProgramCacheKey(Ft),oe=rt.programs;rt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?J.environment:null,rt.fog=J.fog;let de=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;rt.envMap=D.get(R.envMap||rt.environment,de),rt.envMapRotation=rt.environment!==null&&R.envMap===null?J.environmentRotation:R.envMapRotation,oe===void 0&&(R.addEventListener("dispose",ue),oe=new Map,rt.programs=oe,rt.programVariants=new Map);let Te=oe.get(Bt);if(Te!==void 0){if(rt.currentProgram===Te&&rt.lightsStateVersion===Zt)return Dm(R,Ft),Te}else Ft.uniforms=xt.getUniforms(R),B!==null&&R.isNodeMaterial&&B.build(R,ht,Ft),R.onBeforeCompile(Ft,A),Te=xt.acquireProgram(Ft,Bt),oe.set(Bt,Te),rt.uniforms=Ft.uniforms;let jt=rt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(jt.clippingPlanes=N.uniform),Dm(R,Ft),rt.needsLights=my(R),rt.lightsStateVersion=Zt,rt.needsLights&&(jt.ambientLightColor.value=at.state.ambient,jt.sunLights.value=at.state.sun,jt.sunLightShadows.value=at.state.sunShadow,jt.directionalLights.value=at.state.directional,jt.directionalLightShadows.value=at.state.directionalShadow,jt.spotLights.value=at.state.spot,jt.spotLightShadows.value=at.state.spotShadow,jt.rectAreaLights.value=at.state.rectArea,jt.ltc_1.value=at.state.rectAreaLTC1,jt.ltc_2.value=at.state.rectAreaLTC2,jt.pointLights.value=at.state.point,jt.pointLightShadows.value=at.state.pointShadow,jt.hemisphereLights.value=at.state.hemi,jt.sunShadowMatrix.value=at.state.sunShadowMatrix,jt.sunShadowCascade.value=at.state.sunShadowCascade,jt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,jt.spotLightMatrix.value=at.state.spotLightMatrix,jt.spotLightMap.value=at.state.spotLightMap,jt.pointShadowMatrix.value=at.state.pointShadowMatrix),rt.numLightProbeGrids=Pm(y.state.lightProbeGridArray),rt.currentProgram=Te,rt.uniformsList=null,Te}function fy(R,J,ht,rt,at){let Ut=qt.get(R),Zt=Ut.currentProgram.id+","+rt+","+at,Ft=Ut.programVariants.get(Zt);return Ft===void 0?(Ft=va(R,J,ht),Ut.programVariants.set(Zt,Ft)):(Ut.currentProgram=Ft,Ut.uniformsList=null,Ut.outputColorSpace=rt,Ut.toneMapping=at),Ft}function Lm(R){if(R.uniformsList===null){let J=R.currentProgram.getUniforms();R.uniformsList=qo.seqWithValue(J.seq,R.uniforms)}return R.uniformsList}function Dm(R,J){let ht=qt.get(R);ht.outputColorSpace=J.outputColorSpace,ht.batching=J.batching,ht.batchingColor=J.batchingColor,ht.instancing=J.instancing,ht.instancingColor=J.instancingColor,ht.instancingMorph=J.instancingMorph,ht.skinning=J.skinning,ht.morphTargets=J.morphTargets,ht.morphNormals=J.morphNormals,ht.morphColors=J.morphColors,ht.morphTargetsCount=J.morphTargetsCount,ht.numClippingPlanes=J.numClippingPlanes,ht.numIntersection=J.numClipIntersection,ht.vertexAlphas=J.vertexAlphas,ht.vertexTangents=J.vertexTangents,ht.toneMapping=J.toneMapping}function dy(R,J,ht,rt,at){J.isScene!==!0&&(J=bt),ee.resetTextureUnits();let Ut=J.fog,Zt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?J.environment:null,Ft=W===null?A.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Ee.workingColorSpace,Bt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,oe=D.get(rt.envMap||Zt,Bt),de=rt.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,Te=!!ht.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),jt=!!ht.morphAttributes.position,be=!!ht.morphAttributes.normal,hn=!!ht.morphAttributes.color,Ke=cs;rt.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ke=A.toneMapping);let Xe=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Vn=Xe!==void 0?Xe.length:0,Jt=qt.get(rt),Jn=y.state.lights;if(Z===!0&&(ot===!0||R!==Y)){let tn=R===Y&&rt.id===X;N.setState(rt,R,tn)}let Be=!1,vr=!1;rt.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==Jn.state.version||at.isBatchedMesh&&Jt.batching===!1||!at.isBatchedMesh&&Jt.batching===!0||at.isBatchedMesh&&Jt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Jt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Jt.instancing===!1||!at.isInstancedMesh&&Jt.instancing===!0||at.isSkinnedMesh&&Jt.skinning===!1||!at.isSkinnedMesh&&Jt.skinning===!0||at.isInstancedMesh&&Jt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Jt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Jt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Jt.instancingMorph===!1&&at.morphTexture!==null||Jt.envMap!==oe||rt.fog===!0&&Jt.fog!==Ut||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==N.numPlanes||Jt.numIntersection!==N.numIntersection)||Jt.vertexAlphas!==de||Jt.vertexTangents!==Te||Jt.morphTargets!==jt||Jt.morphNormals!==be||Jt.morphColors!==hn||Jt.morphTargetsCount!==Vn||Jt.numLightProbeGrids!==Pm(y.state.lightProbeGridArray)?Be=!0:(Jt.outputColorSpace!==Ft||Jt.toneMapping!==Ke)&&(vr=!0):(Be=!0,Jt.__version=rt.version);let Wn=Jt.currentProgram;(Be===!0||vr===!0)&&(Wn=vr===!0?fy(rt,J,at,Ft,Ke):va(rt,J,at),B&&rt.isNodeMaterial&&B.onUpdateProgram(rt,Wn,Jt));let Mc=!1,Ys=!1,Mr=!1,Le=Wn.getUniforms(),Pn=Jt.uniforms;if(Tt.useProgram(Wn.program)&&(Mc=!0,Ys=!0,Mr=!0),rt.id!==X&&(X=rt.id,Ys=!0),Mc||Y!==R){Tt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Le.setValue(H,"projectionMatrix",R.projectionMatrix),Le.setValue(H,"viewMatrix",R.matrixWorldInverse);let wn=Le.map.cameraPosition;wn!==void 0&&wn.setValue(H,dt.setFromMatrixPosition(R.matrixWorld)),te.logarithmicDepthBuffer&&Le.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Le.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,Ys=!0,Mr=!0)}if(Jt.needsLights&&(Jn.state.sunShadowMap.length>0&&Le.setValue(H,"sunShadowMap",Jn.state.sunShadowMap,ee),Jn.state.directionalShadowMap.length>0&&Le.setValue(H,"directionalShadowMap",Jn.state.directionalShadowMap,ee),Jn.state.spotShadowMap.length>0&&Le.setValue(H,"spotShadowMap",Jn.state.spotShadowMap,ee),Jn.state.pointShadowMap.length>0&&Le.setValue(H,"pointShadowMap",Jn.state.pointShadowMap,ee)),at.isSkinnedMesh){Le.setOptional(H,at,"bindMatrix"),Le.setOptional(H,at,"bindMatrixInverse");let tn=at.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Le.setValue(H,"boneTexture",tn.boneTexture,ee))}at.isBatchedMesh&&(Le.setOptional(H,at,"batchingTexture"),Le.setValue(H,"batchingTexture",at._matricesTexture,ee),Le.setOptional(H,at,"batchingIdTexture"),Le.setValue(H,"batchingIdTexture",at._indirectTexture,ee),Le.setOptional(H,at,"batchingColorTexture"),at._colorsTexture!==null&&Le.setValue(H,"batchingColorTexture",at._colorsTexture,ee));let ki=ht.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&C.update(at,ht,Wn),(Ys||Jt.receiveShadow!==at.receiveShadow)&&(Jt.receiveShadow=at.receiveShadow,Le.setValue(H,"receiveShadow",at.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&J.environment!==null&&(Pn.envMapIntensity.value=J.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=DE()),Ys){if(Le.setValue(H,"toneMappingExposure",A.toneMappingExposure),Jt.needsLights&&py(Pn,Mr),Ut&&rt.fog===!0&&Lt.refreshFogUniforms(Pn,Ut),Lt.refreshMaterialUniforms(Pn,rt,pt,Et,y.state.transmissionRenderTarget[R.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let tn=M,wn=0;for(let Qi of y.state.lightProbeGridArray)Qi.texture!==null&&(tn.textures[wn]=Qi.texture,tn.min[wn]=Qi.boundingBox.min,tn.max[wn]=Qi.boundingBox.max,tn.resolution[wn]=Qi.resolution,tn.intensity[wn]=Qi.intensity,wn++);for(let Qi in tn)tn[Qi].length=wn;Pn.probesSH.value=tn.textures,Pn.probesMin.value=tn.min,Pn.probesMax.value=tn.max,Pn.probesResolution.value=tn.resolution,Pn.probesIntensity.value=tn.intensity}qo.upload(H,Lm(Jt),Pn,ee)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(qo.upload(H,Lm(Jt),Pn,ee),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Le.setValue(H,"center",at.center),Le.setValue(H,"modelViewMatrix",at.modelViewMatrix),Le.setValue(H,"normalMatrix",at.normalMatrix),Le.setValue(H,"modelMatrix",at.matrixWorld),rt.uniformsGroups!==void 0){let tn=rt.uniformsGroups;for(let wn=0,Qi=tn.length;wn<Qi;wn++){let Um=tn[wn];Rt.update(Um,Wn),Rt.bind(Um,Wn)}}return Wn}function py(R,J){R.ambientLightColor.needsUpdate=J,R.sunLights.needsUpdate=J,R.sunLightShadows.needsUpdate=J,R.directionalLights.needsUpdate=J,R.directionalLightShadows.needsUpdate=J,R.pointLights.needsUpdate=J,R.pointLightShadows.needsUpdate=J,R.spotLights.needsUpdate=J,R.spotLightShadows.needsUpdate=J,R.rectAreaLights.needsUpdate=J,R.hemisphereLights.needsUpdate=J}function my(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(R,J,ht){let rt=qt.get(R);rt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),qt.get(R.texture).__webglTexture=J,qt.get(R.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ht,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,J){let ht=qt.get(R);ht.__webglFramebuffer=J,ht.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(R,J=0,ht=0){W=R,et=J,z=ht;let rt=null,at=!1,Ut=!1;if(R){let Ft=qt.get(R);if(Ft.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(H.FRAMEBUFFER,Ft.__webglFramebuffer),F.copy(R.viewport),Q.copy(R.scissor),ct=R.scissorTest,Tt.viewport(F),Tt.scissor(Q),Tt.setScissorTest(ct),X=-1;return}else if(Ft.__webglFramebuffer===void 0)ee.setupRenderTarget(R);else if(Ft.__hasExternalTextures)ee.rebindTextures(R,qt.get(R.texture).__webglTexture,qt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let de=R.depthTexture;if(Ft.__boundDepthTexture!==de){if(de!==null&&qt.has(de)&&(R.width!==de.image.width||R.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(R)}}let Bt=R.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Ut=!0);let oe=qt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(oe[J])?rt=oe[J][ht]:rt=oe[J],at=!0):R.samples>0&&ee.useMultisampledRTT(R)===!1?rt=qt.get(R).__webglMultisampledFramebuffer:Array.isArray(oe)?rt=oe[ht]:rt=oe,F.copy(R.viewport),Q.copy(R.scissor),ct=R.scissorTest}else F.copy(kt).multiplyScalar(pt).round(),Q.copy(Kt).multiplyScalar(pt).round(),ct=re;if(ht!==0&&(rt=U),Tt.bindFramebuffer(H.FRAMEBUFFER,rt)&&Tt.drawBuffers(R,rt),Tt.viewport(F),Tt.scissor(Q),Tt.setScissorTest(ct),at){let Ft=qt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ft.__webglTexture,ht)}else if(Ut){let Ft=J;for(let Bt=0;Bt<R.textures.length;Bt++){let oe=qt.get(R.textures[Bt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Bt,oe.__webglTexture,ht,Ft)}}else if(R!==null&&ht!==0){let Ft=qt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ft.__webglTexture,ht)}X=-1};function Nm(R){let J=qt.get(R);return(J.__readFormat!==R.format||J.__readType!==R.type)&&(J.__readFormat=R.format,J.__readType=R.type,J.__formatReadable=te.textureFormatReadable(R.format),J.__typeReadable=te.textureTypeReadable(R.type)),J}this.readRenderTargetPixels=function(R,J,ht,rt,at,Ut,Zt,Ft=0){if(!(R&&R.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Zt!==void 0&&(Bt=Bt[Zt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt){let oe=Tt.getBoundFramebuffer(H.READ_FRAMEBUFFER);Tt.bindFramebuffer(H.READ_FRAMEBUFFER,Bt);try{let de=R.textures[Ft],Te=de.format,jt=de.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ft);let be=Nm(de);if(be.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=R.width-rt&&ht>=0&&ht<=R.height-at&&H.readPixels(J,ht,rt,at,_t.convert(Te),_t.convert(jt),Ut)}finally{Tt.bindFramebuffer(H.READ_FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(R,J,ht,rt,at,Ut,Zt,Ft=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Zt!==void 0&&(Bt=Bt[Zt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt)if(J>=0&&J<=R.width-rt&&ht>=0&&ht<=R.height-at){let oe=Tt.getBoundFramebuffer(H.READ_FRAMEBUFFER);Tt.bindFramebuffer(H.READ_FRAMEBUFFER,Bt);let de=R.textures[Ft],Te=de.format,jt=de.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ft);let be=Nm(de);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,hn),H.bufferData(H.PIXEL_PACK_BUFFER,Ut.byteLength,H.STREAM_READ),H.readPixels(J,ht,rt,at,_t.convert(Te),_t.convert(jt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(H.READ_FRAMEBUFFER,oe);let Ke=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await og(H,Ke,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,hn),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ut),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(hn),H.deleteSync(Ke),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,J=null,ht=0){let rt=Math.pow(2,-ht),at=Math.floor(R.image.width*rt),Ut=Math.floor(R.image.height*rt),Zt=J!==null?J.x:0,Ft=J!==null?J.y:0;ee.setTexture2D(R,0),Tt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,ht,0,0,Zt,Ft,at,Ut),Tt.unbindTexture()},this.copyTextureToTexture=function(R,J,ht=null,rt=null,at=0,Ut=0){let Zt,Ft,Bt,oe,de,Te,jt,be,hn,Ke=R.isCompressedTexture?R.mipmaps[Ut]:R.image;if(ht!==null)Zt=ht.max.x-ht.min.x,Ft=ht.max.y-ht.min.y,Bt=ht.isBox3?ht.max.z-ht.min.z:1,oe=ht.min.x,de=ht.min.y,Te=ht.isBox3?ht.min.z:0;else{let Le=Math.pow(2,-at);Zt=Math.floor(R.width*Le),Ft=Math.floor(R.height*Le),R.isDataArrayTexture?Bt=Ke.depth:R.isData3DTexture?Bt=Math.floor(Ke.depth*Le):Bt=1,oe=0,de=0,Te=0}rt!==null?(jt=rt.x,be=rt.y,hn=rt.z):(jt=0,be=0,hn=0);let Xe=_t.convert(J.format),Vn=_t.convert(J.type),Jt;J.isData3DTexture?(ee.setTexture3D(J,0),Jt=H.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ee.setTexture2DArray(J,0),Jt=H.TEXTURE_2D_ARRAY):(ee.setTexture2D(J,0),Jt=H.TEXTURE_2D),Tt.activeTexture(H.TEXTURE0),Tt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,J.flipY),Tt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Tt.pixelStorei(H.UNPACK_ALIGNMENT,J.unpackAlignment);let Jn=Tt.getParameter(H.UNPACK_ROW_LENGTH),Be=Tt.getParameter(H.UNPACK_IMAGE_HEIGHT),vr=Tt.getParameter(H.UNPACK_SKIP_PIXELS),Wn=Tt.getParameter(H.UNPACK_SKIP_ROWS),Mc=Tt.getParameter(H.UNPACK_SKIP_IMAGES);Tt.pixelStorei(H.UNPACK_ROW_LENGTH,Ke.width),Tt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ke.height),Tt.pixelStorei(H.UNPACK_SKIP_PIXELS,oe),Tt.pixelStorei(H.UNPACK_SKIP_ROWS,de),Tt.pixelStorei(H.UNPACK_SKIP_IMAGES,Te);let Ys=R.isDataArrayTexture||R.isData3DTexture,Mr=J.isDataArrayTexture||J.isData3DTexture;if(R.isDepthTexture){let Le=qt.get(R),Pn=qt.get(J),ki=qt.get(Le.__renderTarget),tn=qt.get(Pn.__renderTarget);Tt.bindFramebuffer(H.READ_FRAMEBUFFER,ki.__webglFramebuffer),Tt.bindFramebuffer(H.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let wn=0;wn<Bt;wn++)Ys&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(R).__webglTexture,at,Te+wn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(J).__webglTexture,Ut,hn+wn)),H.blitFramebuffer(oe,de,oe+Zt,de+Ft,jt,be,jt+Zt,be+Ft,H.DEPTH_BUFFER_BIT,H.NEAREST);Tt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(at!==0||R.isRenderTargetTexture||qt.has(R)){let Le=qt.get(R),Pn=qt.get(J);Tt.bindFramebuffer(H.READ_FRAMEBUFFER,O),Tt.bindFramebuffer(H.DRAW_FRAMEBUFFER,q);for(let ki=0;ki<Bt;ki++)Ys?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Le.__webglTexture,at,Te+ki):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Le.__webglTexture,at),Mr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Pn.__webglTexture,Ut,hn+ki):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pn.__webglTexture,Ut),at!==0?H.blitFramebuffer(oe,de,oe+Zt,de+Ft,jt,be,jt+Zt,be+Ft,H.COLOR_BUFFER_BIT,H.NEAREST):Mr?H.copyTexSubImage3D(Jt,Ut,jt,be,hn+ki,oe,de,Zt,Ft):H.copyTexSubImage2D(Jt,Ut,jt,be,oe,de,Zt,Ft);Tt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Mr?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Jt,Ut,jt,be,hn,Zt,Ft,Bt,Xe,Vn,Ke.data):J.isCompressedArrayTexture?H.compressedTexSubImage3D(Jt,Ut,jt,be,hn,Ke.width,Ke.height,Bt,Xe,Ke.data):H.texSubImage3D(Jt,Ut,jt,be,hn,Zt,Ft,Bt,Xe,Vn,Ke):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ut,jt,be,Zt,Ft,Xe,Vn,Ke.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ut,jt,be,Ke.width,Ke.height,Xe,Ke.data):H.texSubImage2D(H.TEXTURE_2D,Ut,jt,be,Zt,Ft,Xe,Vn,Ke);Tt.pixelStorei(H.UNPACK_ROW_LENGTH,Jn),Tt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Be),Tt.pixelStorei(H.UNPACK_SKIP_PIXELS,vr),Tt.pixelStorei(H.UNPACK_SKIP_ROWS,Wn),Tt.pixelStorei(H.UNPACK_SKIP_IMAGES,Mc),Ut===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&H.generateMipmap(Jt),Tt.unbindTexture()},this.initRenderTarget=function(R){qt.get(R).__webglFramebuffer===void 0&&ee.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ee.setTextureCube(R,0):R.isData3DTexture?ee.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ee.setTexture2DArray(R,0):ee.setTexture2D(R,0),Tt.unbindTexture()},this.resetState=function(){et=0,z=0,W=null,Tt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var Oi={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var k=n=>document.querySelector(n),Ct=(n,t,e)=>Math.max(t,Math.min(e,n)),Ne=(n,t,e)=>n+(t-n)*e,Ge=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),vt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},cp=new Map;function Du(n,t){let e=n+JSON.stringify(t||{});return cp.has(e)||cp.set(e,new ui({color:n,flatShading:!0,...t})),cp.get(e)}function Mn(n,t,e,i,s=0,r=0,o=0,a){let l=new ae(new pn(n,t,e),Du(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function ds(n,t,e,i="#10141c",s="#ffffff"){let r=document.createElement("canvas");r.width=512,r.height=Math.round(512*e/t);let o=r.getContext("2d");o.fillStyle=i,o.fillRect(0,0,r.width,r.height),o.fillStyle="#3d8bff",o.fillRect(0,r.height-10,r.width,10);let a=r.height*.5;for(o.font=`700 ${a}px system-ui, sans-serif`;o.measureText(n).width>470;)o.font=`700 ${--a}px system-ui, sans-serif`;o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",o.fillText(n,256,r.height/2);let l=new $i(r);return l.colorSpace=vn,new ae(new bi(t,e),new Ae({map:l}))}function mn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function kn(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var hp=null;function Us(){if(hp)return hp;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),hp=new $i(n)}function Ko(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new xe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],m=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let m=0;m<n.length;++m){let d=n[m].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[m].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Yg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<u;++m){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][m]);let g=Yg(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Yg(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?ii:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new je(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let m=0,d=h.count;m<d;m++)for(let g=0;g<e;g++){let _=h.getComponent(m,g);a.setComponent(m+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var NE=new Float64Array(1),tR=new Int32Array(NE.buffer);var qe={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},Nu={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},si=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],UE={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},FE={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"};function kr(n){let t=FE[n]||"rain",e=qe[n],i=UE[t],s=e.dim?.6:1,r=(o,a)=>new wt(o).lerp(new wt(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new wt(o).lerp(new wt(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new wt(e.ground).lerp(new wt(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}function Pl(n){let t=/^tour-(\d{1,2})(m?)(s?)$/.exec(n),e=si[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:!!t[3],base:`tour-${t[1]}`};let i=/^\d{4}-/.test(n)&&n<"2027-01-01",s=/^\d/.test(n)?n>="2027-01-08":/^practice-.{6}/.test(n),r=mn(kn(n))(),o=Object.keys(qe).slice(0,i?3:s?void 0:7),a=o[Math.floor(r*o.length)],l=mn(kn(n+"name")),[c,h]=qe[a].names,u=_=>_[Math.floor(l()*_.length)],m=`${u(c)} ${u(h)}`,d=Object.keys(Nu),g=i?"classic":d[Math.floor(l()*d.length)];return{name:m,place:a,layout:g,old:i,mirror:!1,storm:!i&&l()<.2,base:n}}function ge(n){return Ko(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new wt(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h.set([l.r,l.g,l.b],u*3);return a.setAttribute("color",new je(h,3)),a}))}var se=(n,t,e,i=7)=>new ei(n,t,e,i),ze=(n,t,e=8)=>new sr(n,t,e),$t=(n,t,e)=>new pn(n,t,e),di=(n,t=0)=>new ls(n,t),Fs=(n,t)=>{let e=new zn(n,10,5);return e.scale(1,t/n*2,1),e},Zg=(n,t,e,i)=>{let s=new sr(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},OE=(n,t,e)=>{let i=new ci([new mt(-n/2,0),new mt(n/2,0),new mt(0,t)]),s=new Cs(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},BE=()=>{let n=new ci([new mt(-2.1,0),new mt(.2,0),new mt(.2,5.6)]),t=new Cs(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},ps=new Ae({vertexColors:!0}),Bi=n=>{let t=ge(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},Uu={woods:()=>[ge([[se(.3,.45,2),7030572,0,1],[ze(2.7,3.6),2256956,0,3.3],[ze(2.1,3.2),2918471,0,4.9],[ze(1.4,2.6),4629589,0,6.4]]),ge([[se(.28,.4,2.6),7030572,0,1.3],[new ls(2.1,0),6989882,0,3.9],[new ls(1.5,0),9223234,1.1,4.8],[new ls(1.3,0),5216828,-1.2,3.4]]),ge([[new Ln(1.5),9147012,0,.6]])],desert:()=>[ge([[se(.55,.65,5,8),4160850,0,2.5],[new zn(.55,8,4),4160850,0,5],[se(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[se(.36,.36,1.8),4951388,1.6,3.2],[new zn(.36,7,4),4951388,1.6,4.1],[se(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[se(.33,.33,1.3),4951388,-1.35,3.8]]),ge([[se(1.9,2.4,3.2,7),11558975,0,1.6],[se(1.4,1.75,2.2,7),12875082,.2,4.2],[se(1.1,1.3,.7,7),9324084,.2,5.6]]),ge([[new Ln(1.6),11888703,0,.5],[new Ln(.8),13206614,1.7,.2]])],highlands:()=>[ge([[se(.25,.35,1.4),5917252,0,.7],[ze(2.2,4.2,7),3036240,0,3],[ze(1.6,3.2,7),3893344,0,4.9],[ze(.95,2,7),15922943,0,6.2]]),ge([[ze(2.6,4.6,5),7831708,0,2.3],[ze(1.15,2,5),16054271,0,3.75]]),ge([[new Ln(1.7),9410476,0,.6],[new Ln(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([se(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([Zg(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[ge([...n,...t,[di(.26),7031340,e(6)-.3,7.45,.2],[di(.26),7031340,e(6)+.15,7.4,-.25]]),ge([[di(1.3,1),5085768,0,.7],[di(1,1),7189070,1.1,.5],[di(.3),16740241,.3,1.9,.5],[di(.26),16765788,1.3,1.4,.3],[di(.26),16740241,-.6,1.5,-.6]]),ge([[new Ln(1.4),13218956,0,.4],[new Ln(.8),14469538,1.4,.1]])]},city:()=>[ge([[$t(1.8,.8,1.8),5857656,0,.4],[se(.16,.2,2.4,6),5522236,0,1.9],[di(1.35,1),4164188,0,3.8],[di(.9,1),5217644,.8,4.5]]),ge([[se(.12,.16,6,6),3817560,0,3],[$t(.5,3.2,1.5),1448492,0,5.2]]),ge([[$t(3.2,1.1,1.3),5660280,0,.5],[$t(3.4,.2,1.5),8094882,0,1.1]]),Bi([[$t(.6,2.7,.12),16727972,0,5.2,.55],[$t(.6,2.7,.12),3135743,0,5.2,-.55],[$t(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[ge([[se(.26,.42,2.8,6),5980216,0,1.4],[di(1.9,1),15967936,0,3.9],[di(1.4,1),16368597,1.4,4.3,.4],[di(1.35,1),15239854,-1.4,3.6,-.3],[di(1.1,1),16504803,.1,5.2,-.5]]),ge([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[se(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[ze(.55,1.5,4),9420894,t*1.2,i,e],[ze(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),ge([[$t(1,.3,1),10133664,0,.15],[se(.2,.26,1.1,6),9080976,0,.8],[$t(.8,.16,.8),10133664,0,1.4],[$t(.14,.5,.14),9080976,.27,1.7,.27],[$t(.14,.5,.14),9080976,-.27,1.7,.27],[$t(.14,.5,.14),9080976,.27,1.7,-.27],[$t(.14,.5,.14),9080976,-.27,1.7,-.27],[ze(.85,.5,4),8225924,0,2.2]]),null,Bi([[$t(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[ge([[se(.16,.4,4.6,6),2826790,0,2.3],[se(.07,.14,2,5),3484206,.75,3.5,0,-.9],[se(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[se(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),ge([[se(.85,.95,4.6,6),4866896,0,2.3],[se(.75,.85,3.3,6),3946050,1.35,1.6,.4],[se(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[se(.65,.75,1.6,6),4537930,.4,.8,1.4]]),ge([[new Ln(1.5),3813432,0,.5],[new Ln(.75),4865092,1.6,.2]]),null,Bi([[Fs(2.5,.14),16734740,.3,.02],[Fs(1.5,.2),16752688,.5,.03]])],moon:()=>[ge([[new Ln(1.7),9277854,0,.7],[new Ln(1.05),10725299,1.9,.35,.5],[new Ln(.7),7633030,-1.5,.25,.9]]),ge([[ze(.7,3.4,5),5925532,0,1.6],[ze(.5,2.3,5),7044272,.8,1,.3,-.35],[ze(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new Ln(.9),7633030,0,.1,.6]]),ge([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[ze(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[Fs(2.6,.1),5001310,0,.12]]),Bi([[ze(.3,1.45,5),8381439,0,2.62],[ze(.2,.9,5),12033023,1.16,1.95,.3,-.35],[ze(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[ge([[se(.34,.75,6.4,7),6967094,0,3.2],[ze(1,1.3,5),5915184,.4,.5,.3],[Fs(3.4,1),2323514,0,6.6],[Fs(2.6,.9),3117128,.7,7.6,.4],[Fs(1.7,.8),5615694,-.4,8.5,-.3],[se(.05,.05,3,4),5216828,2.2,5,.6],[se(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[se(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),ge([[se(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[Zg(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[ze(.24,.9,5),16734794,0,2.7]]),ge([[$t(1.5,1.1,1.5),10132614,0,.5],[se(.55,.62,2.6,8),11184527,.1,2.2],[$t(1.4,.4,1.4),9145976,.1,3.6],[$t(1.1,.8,.9),9145976,1.8,.3,.5,.3],[Fs(.95,.2),6266954,.1,3.82],[Fs(.8,.16),6266954,1.8,.72,.5]])]},Fu={woods:()=>({solid:ge([[se(2.1,3.3,13,8),15327954,0,6.5],[se(2.5,2.5,.5,8),8016440,0,12.8],[ze(2.6,3,8),10829871,0,14.6],[$t(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[$t(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[$t(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:ge([[se(3.4,5,10,8),11031866,0,5],[se(2.2,3,6,8),12875082,0,13],[new Ln(4.2),11558975,.4,19],[se(4.6,6,8,9),12083778,11,4,-3],[se(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:ge([[$t(9,4,7),8015412,0,2],[$t(9.2,.5,7.2),6109734,0,4.1],[OE(10.4,3.6,8.6),15922943,0,4.3],[$t(1.1,3.4,1.1),7171964,2.8,7,-1],[$t(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:Bi([[$t(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[$t(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:ge([[se(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[se(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[se(2.3,2.3,.4,12),3095116,0,18.4],[ze(1.7,1.7,12),13184820,0,21.4]]),glow:Bi([[se(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:ge([[new ni(13,.35,6,40),8423592,0,17],[$t(1,19,1),5857656,-4,8.6,1.6,-.42],[$t(1,19,1),5857656,4,8.6,1.6,.42],[$t(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[$t(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:Bi([[new ni(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[$t(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:ge([[$t(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[$t(t,2.4,t),n%2?15852752:15325376,0,e],[ze(t*1.06,1.3,4),4020840,0,e+1.75],[$t(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[se(.1,.16,3,5),14066748,0,18]]),glow:Bi([0,1,2,3].map(n=>[$t(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:ge([[ze(4.6,22,6),3090224,0,10.5],[ze(3.4,14,6),3879484,5.6,6.6,1.5],[ze(2.8,10,6),2761258,-4.6,4.6,2]]),glow:Bi([[Fs(7.4,.3),16734740,.6,.1,.6],[$t(.34,7,.3),16742946,.7,5,3.05,.12],[$t(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:ge([[new zn(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[se(6.3,6.6,1.2,14),9146790,0,.4],[new zn(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[se(3.8,4,1,12),9146790,9.4,.3,1.5],[se(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new zn(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[se(3,3.2,.9,12),9146790,-8.6,.3,2],[se(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[se(.18,.34,15,6),10133942,-3,7.5,-6.5],[$t(2.6,.16,.16),10133942,-3,11.5,-6.5],[se(.25,.35,5,6),10133942,12.6,2.5,-5],[se(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:Bi([...[-2,-1,0,1,2].map(n=>[$t(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[$t(1.5,.7,.3),8381439,9.4,1.8,4.9],[$t(1.2,.6,.3),8381439,-8.6,1.6,4.6],[di(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:ge([...[0,1,2,3,4].map(n=>[$t(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[$t(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[$t(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[$t(4.6,3.4,4.2),10132614,0,16.6],[$t(5.4,.7,5),11907993,0,18.6],[$t(1.6,2.4,.3),3095092,0,16.2,2.1],[se(.5,.7,1.6,7),9145976,-4.6,.9,12],[se(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:Bi([[ze(.5,1.3,6),16752688,-4.6,2.3,12],[ze(.5,1.3,6),16752688,4.6,2.3,12],[$t(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},Jg=()=>ge([[$t(1.6,.7,4.6),16250094,0,.3],[$t(1.7,.2,4.7),3108804,0,.62],[se(.07,.09,6.4,5),9071176,0,3.8,.3],[BE(),16777215,0,1]]);function Kg(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=mn(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new $i(n);r.wrapS=r.wrapT=Qs,r.colorSpace=vn;let o=Object.assign(new ui({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let u=new pn(l,c+24,h),m=u.attributes.uv,d=u.attributes.normal;for(let _=0;_<m.count;_++)m.setXY(_,d.getY(_)?.01:m.getX(_)*l/16,d.getY(_)?.01:m.getY(_)*(c+24)/32);u.translate(0,c/2-12,0);let g=_=>Bi([[$t(l+.5,.35,.3),_,0,c-.6,h/2+.1],[$t(l+.5,.35,.3),_,0,c-.6,-h/2-.1],[$t(.3,.35,h+.5),_,l/2+.1,c-.6],[$t(.3,.35,h+.5),_,-l/2-.1,c-.6],[$t(.4,c*.55,.4),_,l/2+.05,c*.7,h/2+.05]]);return{geo:u,material:o,frames:[16727972,3135743,16763210].map(g)}})}var fe=8,nn=2,jo=G,up=200,Nn=(n,t)=>n.bank*Ct(t,-fe-1,fe+1),jg=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function zE(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=mn(7),s=o=>(o+fe)/(fe*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let u=0;u<5;u++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new $i(t);return r.wrapS=r.wrapT=Qs,r.colorSpace=vn,r}var Os=zE(),Hr=new hi({color:14673132,metalness:.8,roughness:.38,side:Fe}),pi=new ui({vertexColors:!0,flatShading:!0}),Qg=new Ae({color:new wt(16767392).multiplyScalar(2.4)});function fp(n,t){let e=new Re,i=_=>Object.assign(_,{userData:{own:!0}}),s=new zn(760,32,40),r=[],o=new wt,[a,l,c]=n.sky.map(_=>new wt(_)),h=s.attributes.position;for(let _=0;_<h.count;_++){let f=h.getY(_);f<110?o.lerpColors(c,l,Ct(f/110,0,1)):o.lerpColors(l,a,Ct((f-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Xt(r,3)),e.add(new ae(s,i(new Ae({vertexColors:!0,side:Tn,fog:!1,depthWrite:!1,toneMapped:!0}))));let u=new jo(190,115,600),m=new Ui(i(new Mi({map:Us(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.stars?.3:.75,blending:qn,depthWrite:!1})));m.position.copy(u),m.scale.set(n.clear?170:420,n.clear?170:300,1),e.add(m);let d=new ae(new ir(30,32),i(new Ae({color:new wt(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));d.position.copy(u),d.lookAt(0,0,0),n.storm||e.add(d);for(let _=0;_<(n.clear?0:12);_++){let f=_/12*Math.PI*2+t()*.3,x=560,v=90+t()*150,E=new Ui(i(new Mi({map:Us(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));E.position.set(Math.sin(f)*x,v,Math.cos(f)*x),E.scale.set(160+t()*180,18+t()*30,1),e.add(E)}if(n.stars){let _=[];for(let v=0;v<260;v++){let E=t()*Math.PI*2,M=.25+t()*1.2,w=740;_.push(Math.sin(E)*Math.cos(M)*w,Math.sin(M)*w,Math.cos(E)*Math.cos(M)*w)}let f=new xe;f.setAttribute("position",new Xt(_,3));let x=new nr(f,i(new As({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let _=document.createElement("canvas");_.width=_.height=256;let f=_.getContext("2d"),x=mn(5);f.beginPath(),f.arc(128,128,120,0,7),f.clip(),f.fillStyle="#2a6fd0",f.fillRect(0,0,256,256);for(let w=0;w<9;w++){f.fillStyle=w%3?"#4fa564":"#c2a765",f.beginPath();let y=x()*256,p=x()*256;for(let S=0;S<9;S++){let P=S/9*6.283,A=14+x()*32;f.lineTo(y+Math.cos(P)*A*1.3,p+Math.sin(P)*A)}f.fill()}f.strokeStyle="rgba(255,255,255,.75)",f.lineCap="round";for(let w=0;w<16;w++){f.lineWidth=3+x()*8;let y=x()*256,p=x()*256;f.beginPath(),f.moveTo(y,p),f.quadraticCurveTo(y+24,p-10,y+30+x()*44,p+4),f.stroke()}let v=f.createRadialGradient(168,96,30,128,128,128);v.addColorStop(0,"rgba(4,6,16,0)"),v.addColorStop(.62,"rgba(4,6,16,.18)"),v.addColorStop(1,"rgba(4,6,16,.94)"),f.fillStyle=v,f.fillRect(0,0,256,256);let E=new $i(_);E.colorSpace=vn;let M=new Ui(Object.assign(new Mi({map:E,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[E]}}));M.position.set(-190,205,610),M.scale.setScalar(150),e.add(M)}if(n.peak){let{x:_,r:f,h:x,color:v,top:E,glow:M}=n.peak,w=.72,y=A=>new wt(A).lerp(c,M?.14:.32),p=(A,L,B,U,O,q=1)=>{let et=new ae(new ei(L,A,U-B,18,1,!0),i(new Ae({color:M&&q>1?new wt(O).multiplyScalar(q):y(O),fog:!1})));et.position.set(_,(B+U)/2-45,590),e.add(et)},S=M?26:8,P=A=>f+(S-f)*(1-(1-A)**1.7);for(let A=0;A<6;A++)p(P(A/6),P((A+1)/6),x*A/6,x*(A+1)/6,!M&&(A+1)/6>w?E:v);if(M){p(S-1,S-5,x-1,x+3,E,2.4);let A=new Ui(i(new Mi({map:Us(),color:E,fog:!1,transparent:!0,opacity:.55,blending:qn,depthWrite:!1})));A.position.set(_,x-30,560),A.scale.set(230,170,1),e.add(A)}}function g(_,f,x,v){let E=[],M=[],w=[],y=[],S=(U,O,q,et)=>{E.push(Math.sin(U)*q,O,Math.cos(U)*q),M.push(et.r,et.g,et.b)};for(let U=0;U<84;U++){let O=U/84*Math.PI*2,q=O+Math.PI*2/84*(.7+t()*.3),et=f*(.3+t()**2*.7)-25;S(O,-70,_,v),S(q,-70,_,v),S(q,et,_,x),S(O,-70,_,v),S(q,et,_,x),S(O,et,_,x);for(let z=0;z<9;z++){let W=O+(q-O)*(.12+t()*.76),X=-20+t()*(et+14);if(X>et-5)continue;w.push(Math.sin(W)*(_-3),X,Math.cos(W)*(_-3));let Y=new wt(t()<.7?16765066:t()<.5?8378623:16748496);y.push(Y.r,Y.g,Y.b)}}let P=new xe;P.setAttribute("position",new Xt(E,3)),P.setAttribute("color",new Xt(M,3));let A=new ae(P,i(new Ae({vertexColors:!0,fog:!1,side:Fe})));A.frustumCulled=!1,e.add(A);let L=new xe;L.setAttribute("position",new Xt(w,3)),L.setAttribute("color",new Xt(y,3));let B=new nr(L,i(new As({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));B.frustumCulled=!1,e.add(B)}return n.hills.forEach((_,f)=>{let x=660-f*55,v=96,E=[],M=[],w=new wt(_).lerp(c,[.5,.28,.08][f]),y=n.patchName==="ice"?new wt(16180978).lerp(c,[.35,.2,.05][f]):null,p=(n.tall||[150,100,55])[f],S=[];if(n.skyline)return g(x,p,w,w.clone().lerp(c,.3));for(let L=0;L<v;L++)S.push((L%2?.35+t()*.3:.65+t()*.35)*p*(.75+.25*Math.sin(L*.37+f*2)));for(let L=0;L<v;L++){let B=L/v*Math.PI*2,U=(L+1)/v*Math.PI*2,O=S[L],q=S[(L+1)%v],et=(F,Q)=>[Math.sin(F)*x,Q,Math.cos(F)*x],z=(F,Q)=>F.forEach((ct,K)=>{E.push(...ct),M.push(Q[K].r,Q[K].g,Q[K].b)}),W=w.clone().lerp(c,.35);z([et(B,-70),et(U,-70),et(U,q-25)],[W,W,w]),z([et(B,-70),et(U,q-25),et(B,O-25)],[W,w,w]);let X=S[(L+v-1)%v],Y=U-B;if(y&&O>p*.62&&O>=X&&O>=q){let F=(Q,ct)=>[Math.sin(Q)*(x-2),ct,Math.cos(Q)*(x-2)];z([F(B,O-25),F(B-Y*.55,O+(X-O)*.55-25),F(B+Y*.55,O+(q-O)*.55-25)],[y,y,y])}}let P=new xe;P.setAttribute("position",new Xt(E,3)),P.setAttribute("color",new Xt(M,3));let A=new ae(P,i(new Ae({vertexColors:!0,fog:!1,side:Fe})));A.frustumCulled=!1,e.add(A)}),e}function kE(n,t){n.updateMatrixWorld(!0);let e=[],i=o=>{o.userData.moving||o.userData.keep||(o.isMesh&&!o.isInstancedMesh&&o.material.isMeshLambertMaterial&&!o.material.map&&!o.material.vertexColors&&e.push(o),o.children.forEach(i))};i(n);let s=new Map,r=new G;for(let o of e){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.deleteAttribute("uv"),a.applyMatrix4(o.matrixWorld);let l=o.material.color,c=a.attributes.position.count,h=new Float32Array(c*3);for(let m=0;m<c;m++)h.set([l.r,l.g,l.b],m*3);a.setAttribute("color",new je(h,3));let u=t(r.setFromMatrixPosition(o.matrixWorld).z);s.has(u)||s.set(u,[]),s.get(u).push(a),o.geometry.dispose(),o.removeFromParent()}for(let[o,a]of s){let l=new ae(Ko(a),pi);l.castShadow=!0,o.add(l),a.forEach(c=>c.dispose())}}function dp(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==Os&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function tx(n,t){let e=[new jo(0,0,-60),new jo(0,0,0),new jo(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Ct(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Ct(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}var ex=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},nx=391;function ix(n){let{base:t,layout:e,mirror:i}=Pl(n),s=mn(kn(t));for(let r=0;r<nx;r++)s();return ex(tx(s,Nu[e]),i)}function sx(n,t,e){dp(n,e);let i=new Re,s=new Re;i.add(s),n.add(i);let r=new Map,o=(I,N=i)=>{let V=(N===s?"x":"w")+Math.floor(I/up);if(!r.has(V)){let j=new Re;j.userData.z=(Math.floor(I/up)+.5)*up,N.add(j),r.set(V,j)}return r.get(V)},{name:a,place:l,layout:c,old:h,mirror:u,storm:m,base:d}=Pl(t),g=m?kr(l):qe[l],_=Nu[c],f=mn(kn(d)),x=mn(kn(d+"scenery")),v=mn(kn(d+"features"));for(let I=0;I<nx;I++)f();let E=fp(g,x);n.add(E),n.fog=new Ar(g.fog,g.haze||.0023);let M=ex(tx(f,_),u),w=new zo(M,!1,"centripetal"),y=Math.floor(w.getLength()/nn),p=[];for(let I=0;I<=y;I++){let N=I/y,V=w.getPointAt(N),j=w.getTangentAt(N).setY(0).normalize();p.push({pos:V,t:j,r:new jo(j.z,0,-j.x),patch:!1,lift:0,curve:0,bank:0})}for(let I=3;I<y-3;I++)p[I].curve=Ge(Math.atan2(p[I-3].t.x,p[I-3].t.z),Math.atan2(p[I+3].t.x,p[I+3].t.z))/(6*nn);let S=24,P=y-40,A=P-S,L=I=>Math.floor(S+A*I);for(let I=0;I<6;I++){let N=L(.08+I*.15+f()*.05);for(let V=N;V<N+30;V++)p[V]&&(p[V].patch=!0)}for(let I=0;I<_.ramps;I++){let N=L(.14+I*.9/_.ramps+f()*.03);for(let V=0;V<8;V++)p[N+V].lift=2.6*(V+1)/8}p.forEach(I=>I.y=I.pos.y+I.lift);let B=[1,2,3,4].map(I=>L(I/5)+10),U=[];for(let I=0;I<60&&!h&&U.length<_.tunnels;I++){let N=L(.07+v()*.8),V=N+34+Math.floor(v()*26);if(!(V>P-40||B.some(j=>j>N-10&&j<V+10)||U.some(j=>N<j.b+70&&V>j.a-70))&&!p.slice(N-14,V+20).some(j=>j.lift||Math.abs(j.curve)>.02)){U.push({a:N,b:V});for(let j=N;j<=V;j++)p[j].tunnel=!0}}let O=(I,N=0)=>U.some(V=>I>V.a-N&&I<V.b+N),q=[];if(g.river)for(let I=0;I<4;I++){let N=L(.03+I*.24+v()*.05);q.push({from:N,to:Math.min(y-4,N+70+Math.floor(v()*70)),side:v()<.5?1:-1})}let et=(I,N,V)=>V>12&&V<24&&q.some(j=>j.side===N&&I>j.from-3&&I<j.to+3),z=(I,N)=>I.map((V,j)=>{let C=0,$=0;for(let st=Math.max(0,j-N);st<=Math.min(y,j+N);st++)C+=I[st],$++;return C/$}),W=z(p.map(I=>I.curve),8).map((I,N)=>p.slice(Math.max(0,N-6),N+12).some(V=>V.lift)||N<S+10?0:Ct(-I*6.5,-.12,.12));z(W,5).forEach((I,N)=>p[N].bank=I);let X=(I,N,V,j,C,$,st,_t=!0,yt=0,Rt=y)=>{let Qt=[],Mt=[],pe=[],Wt=new wt,Nt=st===Os;for(let ie=yt;ie<Rt;ie++){let Je=p[ie],We=p[ie+1],_n=(En,ji,so)=>[En.pos.x+En.r.x*ji,($&&!(We.lift<Je.lift)?En.y:En.pos.y)+Nn(En,ji)+so,En.pos.z+En.r.z*ji],cn=[_n(Je,I,V),_n(Je,N,j),_n(We,N,j),_n(Je,I,V),_n(We,N,j),_n(We,I,V)];Wt.set(C(ie));for(let En of cn)Qt.push(...En),Mt.push(Wt.r,Wt.g,Wt.b);let bn=ie*nn/(fe*2),Gn=(ie+1)*nn/(fe*2);pe.push(0,bn,1,bn,1,Gn,0,bn,1,Gn,0,Gn)}let ue=new xe;ue.setAttribute("position",new Xt(Qt,3)),ue.setAttribute("color",new Xt(Mt,3)),ue.setAttribute("uv",new Xt(pe,2)),ue.computeVertexNormals();let Yt=new ae(ue,st?.isMaterial?st:Object.assign(new ui({vertexColors:!0,side:Fe,map:Nt?Os:null}),{userData:{own:!Nt}}));Nt&&(Yt.material.userData.own=!0),Yt.receiveShadow=_t,Yt.frustumCulled=!1,i.add(Yt)},Y=g.storm==="rain"?Object.assign(new hi({vertexColors:!0,side:Fe,map:Os,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,F=I=>Y?new wt(I).multiplyScalar(.62):I;X(fe,-fe,0,0,I=>F(p[I].lift?4033535:p[I].patch?g.patch:g.road),!0,Y||Os),X(.16,-.16,.03,.03,I=>I%6<3&&!p[I].patch&&!p[I].lift?16774872:p[I].patch?g.patch:g.road,!0);for(let I of[-1,1]){let N=(j,C,$,st,_t,yt=!0)=>I>0?X(C,j,st,$,_t,yt):X(-j,-C,$,st,_t,yt);N(fe-.5,fe-.2,.035,.035,j=>p[j].patch?g.patch:15922423);let V=j=>j%2?16250094:14689836;N(fe-.05,fe+.2,.02,.18,V),N(fe+.2,fe+.62,.18,.18,V),N(fe+.62,fe+.82,.18,0,V),N(fe+.82,fe+1.3,-.02,-.02,()=>3948359),N(fe+1.3,26,-.05,-3,()=>g.ground,!1),N(26,80,-3,-28,()=>g.ground,!1),N(80,130,-28,-52,()=>g.ground,!1);for(let[j,C]of[[.42,.62],[.74,.94]])X(I*(fe+.98),I*(fe+.98),j,C,()=>16777215,!0,Hr,!1)}let Q=g.sea&&Object.assign(new Lr({color:g.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),ct=new ae(new bi(6e3,6e3),Q||Du(g.ground));ct.rotation.x=-Math.PI/2,ct.position.set(0,g.sea?g.sea.y:-58,1200),ct.userData.keep=!0,i.add(ct);let K=I=>Object.assign(new Ae({color:new wt(g.river.color).multiplyScalar(g.river.glow*I),side:Fe}),{userData:{own:!0}});for(let{from:I,to:N,side:V}of q){let j=C=>-.05-(C-fe-1.3)/16.7*2.95;X(V*14.5,V*21.5,j(14.5)+.06,j(21.5)+.06,()=>16777215,!1,K(.55),!1,I,N),X(V*16,V*20,j(16)+.1,j(20)+.1,()=>16777215,!1,K(1),!1,I,N)}for(let{a:I,b:N}of U){for(let Yt of[-1,1])X(Yt*(fe+.8),Yt*10.6,.01,.01,()=>4870504,!1,null,!0,I,N);let V=12,j=[],C=[],$=new wt,st=(Yt,ie,Je,We,_n,cn=0)=>{let bn=p[Yt],Gn=ie/V*Math.PI,En=Math.cos(Gn)*(Je+cn),ji=bn.pos.y+_n+Math.sin(Gn)*(We+cn);return[bn.pos.x+bn.r.x*En,ji,bn.pos.z+bn.r.z*En]},_t=(Yt,ie,Je,We,_n)=>{j.push(...Yt,...ie,...Je,...Yt,...Je,...We),$.set(_n);for(let cn=0;cn<6;cn++)C.push($.r,$.g,$.b)},yt=Array.from({length:N-I+3},()=>Array.from({length:V+1},()=>v()*2.6)),Rt=new wt(g.ground).multiplyScalar(g.dim?1.25:.82),Qt=Rt.clone().multiplyScalar(.86);for(let Yt=I;Yt<N;Yt+=2)for(let ie=0;ie<V;ie++){let Je=Math.min(N,Yt+2),We=Yt-I,_n=Je-I;_t(st(Yt,ie,10.4,9.5,-1.2),st(Yt,ie+1,10.4,9.5,-1.2),st(Je,ie+1,10.4,9.5,-1.2),st(Je,ie,10.4,9.5,-1.2),We/2%6<1?9147832:5857919),_t(st(Yt,ie,16,14.5,-4,yt[We][ie]),st(Yt,ie+1,16,14.5,-4,yt[We][ie+1]),st(Je,ie+1,16,14.5,-4,yt[_n][ie+1]),st(Je,ie,16,14.5,-4,yt[_n][ie]),(We/2+ie)%2?Rt:Qt)}for(let Yt of[I,N])for(let ie=0;ie<V;ie++)_t(st(Yt,ie,10.4,9.5,-1.2),st(Yt,ie+1,10.4,9.5,-1.2),st(Yt,ie+1,16,14.5,-4,yt[Yt-I][ie+1]),st(Yt,ie,16,14.5,-4,yt[Yt-I][ie]),4870248);let Mt=new xe;Mt.setAttribute("position",new Xt(j,3)),Mt.setAttribute("color",new Xt(C,3)),Mt.computeVertexNormals();let pe=new ae(Mt,Object.assign(new ui({vertexColors:!0,side:Fe}),{userData:{own:!0}}));pe.castShadow=!0,i.add(pe);let Wt=[],Nt=(Yt,ie,Je,We,_n)=>{let cn=(so,ro)=>st(so,ro,_n,_n-.9,-1.2),bn=cn(Yt,ie),Gn=cn(Yt,We),En=cn(Je,We),ji=cn(Je,ie);Wt.push(...bn,...Gn,...En,...bn,...En,...ji)};for(let Yt=I;Yt<N;Yt+=2)for(let[ie,Je]of[[2.6,2.7],[V-2.7,V-2.6]])Nt(Yt,ie,Math.min(N,Yt+2),Je,10.25);for(let Yt of[I,N]){let ie=p[Yt],Je=Yt===I?-.08:.08;for(let We=0;We<V;We++){let _n=bn=>(bn[0]+=ie.t.x*Je,bn[2]+=ie.t.z*Je,bn),cn=[st(Yt,We,10.4,9.5,-1.2),st(Yt,We+1,10.4,9.5,-1.2),st(Yt,We+1,10.8,9.9,-1.2),st(Yt,We,10.8,9.9,-1.2)].map(_n);Wt.push(...cn[0],...cn[1],...cn[2],...cn[0],...cn[2],...cn[3])}}let ue=new xe;ue.setAttribute("position",new Xt(Wt,3)),i.add(new ae(ue,Object.assign(new Ae({color:new wt(l==="city"?3135743:16763274).multiplyScalar(1.7),side:Fe}),{userData:{own:!0}})))}let gt=new an,ft=(I,N,V,{parent:j=i,shadow:C=!1}={})=>{let $=new Map;for(let st of V){let _t=o(st.v.z,j);$.has(_t)||$.set(_t,[]),$.get(_t).push(st)}for(let[st,_t]of $){let yt=new Ts(I,N,_t.length);_t.forEach((Rt,Qt)=>{gt.position.copy(Rt.v),gt.rotation.set(0,Rt.rot||0,0),gt.scale.setScalar(Rt.sc||1),gt.updateMatrix(),yt.setMatrixAt(Qt,gt.matrix)}),yt.castShadow=C,yt.computeBoundingSphere(),st.add(yt)}},Et=(I,N,V)=>I.pos.y+Nn(I,V*Math.min(N,fe+1))-(N<26?.05+(N-fe-1.3)/16.7*2.95:N<80?3+(N-26)/54*25:28+(N-80)/50*24),pt=(I,N=fe+5)=>p.every((V,j)=>j%4||(V.pos.x-I.x)**2+(V.pos.z-I.z)**2>(V.tunnel?Math.max(N,21):N)**2),It=I=>!g.sea||I.y>g.sea.y+1.5,ne=[];for(let I=0;I<y;I+=3)for(let N of[-1,1]){if(f()<.25)continue;let V=13+f()*40,j=p[I],C=j.pos.clone().addScaledVector(j.r,N*V);if(!pt(C))continue;C.y=Et(j,V,N);let $={v:C,sc:.7+f()*.8,rot:f()*7};It(C)&&!et(I,N,V)&&ne.push($)}let[kt,Kt,re,ut,At]=Uu[l](),Z=ne.filter((I,N)=>N%5);ft(kt,pi,Z.filter((I,N)=>N%3),{shadow:!0}),ft(Kt,pi,Z.filter((I,N)=>!(N%3)),{shadow:!0}),ft(re,pi,ne.filter((I,N)=>!(N%5))),ut&&ft(ut,ps,Z.filter((I,N)=>!(N%3))),At&&ft(At,ps,ne.filter((I,N)=>!(N%5)));let ot=[];for(let I=0;I<y;I+=2)for(let N of[-1,1]){let V=34+x()*60,j=p[I],C=j.pos.clone().addScaledVector(j.r,N*V).addScaledVector(j.t,x()*4);if(!pt(C))continue;C.y=Et(j,V,N);let $={v:C,sc:.9+x()*1.1,rot:x()*7};It(C)&&!g.towers&&ot.push($)}if(ft(kt,pi,ot.filter((I,N)=>N%3),{parent:s}),ft(Kt,pi,ot.filter((I,N)=>!(N%3)),{parent:s}),ut&&ft(ut,ps,ot.filter((I,N)=>!(N%3)),{parent:s}),g.towers){let I=[[],[],[]],N=j=>Math.min(...p.map((C,$)=>$%3?1/0:Math.hypot(C.pos.x-j.x,C.pos.z-j.z))),V=[];for(let j=4;j<y;j+=9)for(let C of[-1,1])for(let $ of[25,48,72]){let st=p[j],_t=$+v()*9,yt=st.pos.clone().addScaledVector(st.r,C*_t);if(v()<.12||N(yt)<21||V.some(Qt=>(Qt.x-yt.x)**2+(Qt.z-yt.z)**2<400))continue;yt.y=Et(st,_t,C),V.push(yt);let Rt=$===25?v()<.75?0:1:Math.floor(v()*3);I[Rt].push({v:yt,rot:Math.atan2(st.t.x,st.t.z),tone:Math.floor(v()*3),far:$>60})}Kg().forEach(({geo:j,material:C,frames:$},st)=>{ft(j,C,I[st].filter(_t=>!_t.far)),ft(j,C,I[st].filter(_t=>_t.far),{parent:s}),$.forEach((_t,yt)=>ft(_t,ps,I[st].filter(Rt=>Rt.tone===yt)))})}let tt=Fu[l](),dt=[];for(let I=0;I<24&&dt.length<3;I++){let N=L(.06+I%3*.3+v()*.24),V=v()<.5?1:-1,j=p[N],C=tt.off+v()*6,$=j.pos.clone().addScaledVector(j.r,V*C);$.y=Et(j,C,V)-.6,!(!pt($,tt.off-12)||!It($)||dt.some(st=>st.v.distanceTo($)<250))&&dt.push({v:$,rot:Math.atan2(-j.r.x*V,-j.r.z*V),sc:tt.grow||1})}if(ft(tt.solid,pi,dt,{shadow:!0}),tt.glow&&ft(tt.glow,ps,dt),g.sea){let I=[];for(let N=10;N<y;N+=26)for(let V of[-1,1]){let j=p[N],C=j.pos.clone().addScaledVector(j.r,V*(105+v()*90));C.y=g.sea.y;let $={v:C,rot:v()*7,sc:1.2+v()*1.4};pt(C,95)&&I.push($)}ft(Jg(),pi,I)}let lt=[];for(let I=0;I<y;I+=2)for(let N of[-1,1]){let V=fe+2.4+x()*5,j=p[I],C=j.pos.clone().addScaledVector(j.r,N*V).addScaledVector(j.t,x()*4);C.y=Et(j,V,N);let $={v:C,sc:.22+x()*.3,rot:x()*7};!O(I,3)&&!et(I,N,V)&&lt.push($)}ft(ge([[ze(.9,1.6,5),g.tuft[0],0,.7],[ze(.7,1.1,5),g.tuft[1],.7,.5]]),pi,lt,{parent:s});let bt=[],Pt=[],zt=[];for(let I=8;I<y-4;I+=15){if(O(I,2))continue;let N=p[I],V=I/15%2<1?1:-1,j=Math.atan2(N.t.x,N.t.z)+(V>0?0:Math.PI),C=N.pos.clone().addScaledVector(N.r,V*(fe+2.1));C.y=N.y-N.lift+Nn(N,V*(fe+1))-.1,bt.push([I,V,3]),Pt.push({v:C,rot:j}),zt.push({v:C.clone().addScaledVector(N.r,-V*1.7).add(new jo(0,6.35,0)),rot:j})}ft(ge([[se(.1,.16,6.5,6),4870236,0,3.25],[$t(1.9,.1,.1),4870236,-.9,6.5],[$t(.66,.12,.36),2895928,-1.7,6.46]]),pi,Pt),ft($t(.5,.07,.26),Qg,zt);let H=[];for(let I=0;I<=y;I+=2)for(let N of[-1,1]){let V=p[I],j=V.pos.clone().addScaledVector(V.r,N*(fe+1.04));j.y=(I&&p[I-1].lift>V.lift?V.pos.y:V.y)+Nn(V,N*(fe+1))+.42,H.push({v:j,rot:Math.atan2(V.t.x,V.t.z)})}ft($t(.12,1.06,.16),Du(5660009),H);let Ht=(I,N,V,j=7.6)=>{let C=p[I],$=new Re,st=fe+1.7;bt.push([I,1,3],[I,-1,3]);for(let yt of[-st,st])Mn(.55,j+3,.55,5857648,yt,(j-3)/2,0,$),Mn(1.2,.5,1.2,2764600,yt,.1,0,$);for(let yt of[j-.2,j+2.1])Mn(st*2+.55,.22,.3,5857648,0,yt,.12,$);for(let yt=-st+1.2;yt<st-1;yt+=2.4){let Rt=Mn(.12,2.6,.12,7634317,yt,j+.95,.2,$);Rt.rotation.z=Math.round(yt/2.4)%2?.75:-.75}let _t=ds(N,fe*2-1,2.1,"#11141d","#ffffff");_t.position.set(0,j+.95,-.14),_t.rotation.y=Math.PI,$.add(_t),Mn(fe*2-.7,.22,.12,V,0,j+2,-.14,$),Mn(fe*2-.7,.22,.12,V,0,j-.1,-.14,$);for(let yt of[-6,-2,2,6]){let Rt=new ae(new pn(.5,.14,.2),Qg);Rt.position.set(yt,j-.38,-.1),$.add(Rt)}$.position.set(C.pos.x,C.y,C.pos.z),$.lookAt($.position.clone().add(C.t)),i.add($)};for(let I=150,N=0;I<y-60;I+=190,N++){if(p[I].lift||O(I,8)||B.some(C=>Math.abs(C-I)<30))continue;let[V,j]=jg[N%jg.length];Ht(I,V,j)}let Vt=[],te=[S+6,S+20,P-20,P-6];for(let I of te)for(let N of[-1,1]){let V=p[I],j=new Re;bt.push([I,N,8]);for(let $=0;$<5;$++)Mn(1.7,1+$*.8,14,$%2?10134453:8555680,N*$*1.7,(1+$*.8)/2,0,j);for(let $ of[-7,0,7])Mn(.22,9,.22,5857648,N*8.2,4.5,$,j);let C=Mn(7.6,.24,15,I<S+14?4033535:15025467,N*5,9,0,j);C.rotation.z=N*.12,j.position.copy(V.pos).addScaledVector(V.r,N*(fe+3.6)),j.position.y-=1,j.rotation.y=Math.atan2(V.t.x,V.t.z),i.add(j);for(let $=0;$<3;$++)for(let st=-6;st<=6;st+=1.5){let _t=V.pos.clone().addScaledVector(V.r,N*(fe+3.6+$*2)).addScaledVector(V.t,st+f()*.5);_t.y=V.pos.y+1+$,Vt.push({v:_t,sc:1,rot:f()*7,row:$})}}let Tt=[15025467,4033535,15906852,15922423].map(I=>ge([[$t(.36,.48,.24),I,0,.24],[new ls(.15,0),13209446,0,.64]])),ve=[];for(let I of te)for(let N of[-1,1])for(let V=0;V<5;V++)for(let j=-6.6;j<=6.6;j+=.8){if(x()<.25)continue;let C=p[I],$=C.pos.clone().addScaledVector(C.r,N*(fe+3.6+V*1.7)).addScaledVector(C.t,j);$.y=C.pos.y+V*.8,ve.push({v:$,rot:Math.atan2(C.t.x,C.t.z),shirt:Math.floor(x()*4)})}Tt.forEach((I,N)=>ft(I,pi,ve.filter(V=>V.shirt===N),{parent:N<2?i:s}));let qt=[],ee=[];for(let I=30;I<y-30;I+=4){let N=p[I];if(Math.abs(N.curve)<.014||O(I,4))continue;let V=N.curve>0?-1:1,j=N.pos.clone().addScaledVector(N.r,V*(fe+2.4));j.y=N.y+Nn(N,V*(fe+1))-.2,qt.push({v:j}),bt.push([I,V,3]),I%12<4&&ee.push({i:I,outside:V})}let D=()=>{let I=new ni(.55,.24,5,9);return I.rotateX(Math.PI/2),I};ft(ge([[D(),1513759,0,.25],[D(),15264752,0,.72],[D(),1513759,0,1.19]]),pi,qt,{shadow:!0});for(let{i:I,outside:N}of ee){let V=p[I],j=ds(V.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");j.position.copy(V.pos).addScaledVector(V.r,N*(fe+3.3)),j.position.y+=2.2+Nn(V,N*(fe+1)),j.rotation.y=Math.atan2(V.t.x,V.t.z)+Math.PI,i.add(j)}let T=[Oi.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let I=55,N=0;I<P-10;I+=85,N++){if(O(I,6))continue;let V=p[I],j=N%2?1:-1,C=new Re;Mn(.3,4,.3,2764600,-4,2,0,C),Mn(.3,4,.3,2764600,4,2,0,C);let $=ds(T[N%T.length],10,2.8);$.position.set(0,5.2,-.02),$.rotation.y=Math.PI,C.add($),Mn(10.2,3,.1,2764600,0,5.2,.07,C),C.position.copy(V.pos).addScaledVector(V.r,j*(fe+7)),C.position.y-=1.2,C.lookAt(C.position.clone().add(V.t)),i.add(C),bt.push([I,j,5])}Ht(S,Oi.gameName.toUpperCase(),"#3d8bff"),B.forEach((I,N)=>Ht(I,"CHECKPOINT "+(N+1),"#ff7a1a")),Ht(P,"FINISH","#3d8bff");let it=(I,N,V,j)=>{let C=p[N];I.position.copy(C.pos).addScaledVector(C.r,V),I.position.y=Math.max(C.y,p[N+2].y)+Nn(C,V)+j,I.rotation.order="YXZ",I.rotation.set(0,Math.atan2(C.t.x,C.t.z),Math.atan(C.bank)),i.add(I)},St=new ci([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(I=>new mt(...I))),xt=[],Lt=Object.assign(new Ae({color:new wt(3528447).multiplyScalar(2.4),side:Fe}),{userData:{own:!0}});for(let I=0;I<9;I++){let N=L(.05+I*.105+f()*.03),V=p[N];if(V.lift||p[N+6].lift)continue;let j=Ct(V.curve*260,-4,4),C=new Re;for(let $=0;$<3;$++){let st=new ae(new Pr(St),Lt);st.rotation.x=Math.PI/2,st.position.z=$*2-2,C.add(st)}it(C,N,j,.12),C.userData.moving=!0,xt.push({i:N,x:C.position.x,z:C.position.z})}let Dt=[];for(let I=0;I<10;I++){let N=L(.1+I*.088+f()*.02),V=p[N];if(p.slice(N-25,N+8).some($=>$.lift||$.tunnel)||B.some($=>Math.abs($-N)<8))continue;let j=(V.curve>0?-1:V.curve<0||f()<.5?1:-1)*(2.5+f()*3),C=new Re;for(let $ of[.65,1.3])for(let st=0;st<6;st++)Mn(.4,.42,.2,st%2?16250094:14689836,-1+st*.4,$,0,C);for(let $ of[-1,1])Mn(.14,1.55,.14,2764600,$,.78,.14,C),Mn(.3,.1,.8,2764600,$,.05,.14,C),Mn(.22,.22,.22,16757279,$,1.66,.14,C);C.position.copy(V.pos).addScaledVector(V.r,j),C.position.y=V.y+Nn(V,j),C.rotation.y=Math.atan2(V.t.x,V.t.z),C.userData.moving=!0,i.add(C),Dt.push({i:N,x:C.position.x,z:C.position.z,y:C.position.y,off:j,mesh:C})}return kE(i,o),{id:t,name:a,layout:c,S:p,n:y,start:S,finish:P,cps:B,pads:xt,hazards:Dt,tunnels:U,biome:g,biomeName:l,mirror:u,wet:Y,beside:bt,world:i,sky:E,extra:s,slices:[...r.values()]}}var Ou=[0,45,85,125,165,205],rx=Math.PI*.75,HE=Math.PI*2.25;function Bu(n){let t=1;for(;t<Ou.length&&n>=Ou[t];)t++;let e=Ou[t-1],i=Ou[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function ox(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=Bu(o);r+=(h-r)*Math.min(1,l*12);let u=i/2,m=s/2,d=Math.min(i,s)/2-9,g=f=>rx+(HE-rx)*f;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(u,m,d+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let f=0;f<30;f++){let x=f/30,v=x<r;t.beginPath(),t.arc(u,m,d,g(x),g(x+.025)),t.lineWidth=9,t.strokeStyle=v?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=v?a?14:6:0,t.stroke()}t.shadowBlur=0;let _=g(r);return t.beginPath(),t.moveTo(u+Math.cos(_)*d*.68,m+Math.sin(_)*d*.68),t.lineTo(u+Math.cos(_)*(d+5),m+Math.sin(_)*(d+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var pp=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,Ll=["","Bronze","Silver","Gold"],GE=["","\u{1F949}","\u{1F948}","\u{1F947}"],zu=3528447,VE=11889663,WE=16761375,mp={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:pp},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:n=>`${Math.round(n)} km/h`},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>`${Math.round(n)} m`}},Dl=(n,t)=>t==null||!t?0:n.medals.filter(e=>mp[n.kind].low?t<=e:t>=e).length;function ax(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(F,Q)=>[Math.sin(F)*Q,Math.cos(F)*Q],h=(F,Q,ct,K)=>Array.from({length:K},(gt,ft)=>c(Q+(ct-Q)*(ft+1)/K,F)),u=(F,Q,ct,K)=>Array.from({length:K},(gt,ft)=>c(s[F],Q+(ct-Q)*(ft+1)/K));function m(F,Q,ct){let K=[],gt=F;for(let ft=0;ft<ct;ft++){gt+=.2;let Et=c(gt,Q);for(let pt=0;pt<40;pt++){let[It,ne]=c(gt+t.random()*.06,Q+(ft%2?1:-1)*(12+t.random()*34));if(r(It,ne,9)){Et=[It,ne];break}}K.push(Et)}return K}let d=t.trials({arc:h,spoke:u,wild:m,ring:e,S:s,TURN:l}).map((F,Q)=>({id:`trial${Q}`,kind:"trial",...F}));for(let F of d){let[Q,ct]=F.route[0],[K,gt]=F.from,ft=Math.atan2(Q-K,ct-gt),Et=[K,gt];t:for(let pt=0;pt<60;pt+=4)for(let It of F.open?[0,6,-6]:[i+4.5,-i-4.5]){let ne=K-Math.sin(ft)*pt+Math.cos(ft)*It,kt=gt-Math.cos(ft)*pt-Math.sin(ft)*It;if(r(ne,kt,5)){Et=[ne,kt];break t}}[F.px,F.pz]=Et,F.h=Math.atan2(Q-F.px,ct-F.pz),F.x=F.px-Math.sin(F.h)*14,F.z=F.pz-Math.cos(F.h)*14}t.zones.forEach(([F,Q,ct=e],K)=>{let[gt,ft]=c(F-34/ct,ct);d.push({id:`drift${K}`,kind:"drift",name:t.zoneNames[K],medals:t.driftMedals,from:F,to:Q,r:ct,x:gt,z:ft,h:F-34/ct+Math.PI/2});for(let Et of[-i+.5,i-.5])o(Array.from({length:21},(pt,It)=>c(F+(Q-F)*It/20,ct+Et)),.4,.07,VE);for(let Et of[F,Q])f("DRIFT ZONE",...c(Et,ct),Et+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((F,Q)=>{let[ct,K]=c(F.a,40);d.push({id:`trap${Q}`,kind:"trap",name:t.trapNames[Q],medals:[190,225,245],x:ct,z:K,h:F.a})});{let F=t.ramp;d.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:F.x-Math.sin(F.dir)*70,z:F.z-Math.cos(F.dir)*70,h:F.dir})}let g=F=>Object.assign(F,{userData:{own:!0}}),_=(F,Q=1)=>g(new Ae({color:new wt(F).multiplyScalar(1.6),transparent:Q<1,opacity:Q,depthWrite:Q>=1,side:Fe}));function f(F,Q,ct,K,gt,ft,Et,pt){let It=new Re,ne=t.steel,kt=gt/2-.3;for(let re of[-kt,kt]){let ut=new ae(new pn(pt?.5:.16,ft,pt?.5:.16),ne);ut.position.set(re,ft/2,0),It.add(ut)}let Kt=ds(F,gt,pt?2:1.1,"#11141d",Et);Kt.position.y=ft,Kt.material.side=Fe,It.add(Kt),It.position.set(Q,0,ct),It.rotation.y=K+Math.PI,n.add(It)}let x=new sl(3.1,4,36),v=new ei(.5,.5,26,8,1,!0),E=_(zu),M=_(zu,.2);for(let F of d)if(F.kind==="trial"){let Q=new ae(x,E),ct=new ae(v,M);Q.rotation.x=-Math.PI/2,Q.position.set(F.px,.08,F.pz),ct.position.set(F.px,13,F.pz),n.add(Q,ct),f("TIME TRIAL",F.px+Math.sin(F.h)*5,F.pz+Math.cos(F.h)*5,F.h,4.4,3.4,"#35d6ff")}let w=new ni(i-.6,.26,8,40),y=new ei(.6,.6,60,8,1,!0),p=[1,.3].map((F,Q)=>{let ct=new Re,K=_(zu,F);return ct.add(new ae(w,K)),Q||ct.add(new ae(y,M)),ct.children[0].position.y=1.6,ct.visible=!1,ct.userData.skin=K,n.add(ct),ct});function S(){p.forEach((F,Q)=>{let ct=L&&L.route[B+Q];if(F.visible=!!ct,!ct)return;let K=L.route[B+Q-1]||[L.px,L.pz];F.position.set(ct[0],0,ct[1]),F.rotation.y=Math.atan2(ct[0]-K[0],ct[1]-K[1]),F.userData.skin.color.set(B+Q===L.route.length-1?WE:zu).multiplyScalar(1.6)})}let P=()=>{let F=vt.get("events"+a);return F&&typeof F=="object"?F:{}},A=F=>F.kind==="trap"?vt.get(`trap${a}${F.id.slice(4)}`):F.kind==="jump"?vt.get("jump"+a):P()[F.id],L=null,B=0,U=0,O=null,q=0,et=null,z={};function W(){let F=vt.get("eventWins")||{},Q=Object.fromEntries(d.map(ct=>[t.id+"/"+ct.id,Dl(ct,z[ct.id])]).filter(([ct,K])=>K>(F[ct]||0)));Object.keys(Q).length&&vt.set("eventWins",{...F,...Q})}z=Object.fromEntries(d.map(F=>[F.id,A(F)])),W();function X(F,Q){let ct=z[F.id],K=mp[F.kind],gt=!ct||(K.low?Q<ct:Q>ct),ft=Dl(F,Q),Et=Dl(F,ct);gt&&((F.kind==="trial"||F.kind==="drift")&&vt.set("events"+a,{...P(),[F.id]:+Q.toFixed(2)}),z[F.id]=Q,W());let pt=ft<3?`${Ll[ft+1]} is ${K.show(F.medals[ft])}`:"";return{text:`${GE[ft]} ${K.show(Q)}${gt&&ct?"  NEW BEST":""}`.trim(),more:`${F.name}. ${ft?`${Ll[ft]} medal. `:""}${pt}`,secs:2.4,tone:ft?1040:520,medal:ft,fresh:ft>Et}}let Y=()=>{L=null,O=null,S()};return{events:d,stop:Y,get target(){return L?{x:L.route[B][0],z:L.route[B][1],name:B===L.route.length-1?"Finish":`Gate ${B+1}`}:null},get line(){if(L){let F=[...L.medals].reverse().find(Q=>U<=Q);return`\u23F1\uFE0F ${pp(U)}   Gate ${B+1} of ${L.route.length}${F?`   ${Ll[L.medals.indexOf(F)+1]} ${pp(F)}`:""}`}if(O){let F=O.medals.find(Q=>q<Q);return`\u{1F300} ${Math.round(q)} points${F?`   ${Ll[O.medals.indexOf(F)+1]} ${F}`:"   Gold!"}`}return""},table:()=>d.map(F=>{let Q=z[F.id],ct=Dl(F,Q),K=mp[F.kind];return{...F,icon:K.icon,word:K.word,medal:ct,best:Q?K.show(Q):"",want:ct<3?`${Ll[ct+1]}: ${K.show(F.medals[ct])}`:"Gold won"}}),won:()=>d.filter(F=>Dl(F,z[F.id])).length,record(F,Q){let ct=d.find(gt=>gt.id===F);return X(ct,Q)},update(F,Q){let ct=d.find(pt=>pt.kind==="trial"&&Math.hypot(F.x-pt.px,F.z-pt.pz)<4.2)||null,K=ct&&ct!==et;if(et=ct,K)return L=ct,B=0,U=0,O=null,S(),{text:ct.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(L){U+=Q;let[pt,It]=L.route[B];if(Math.hypot(F.x-pt,F.z-It)<i+1){if(B++,B<L.route.length)return S(),{tone:700+B*20};let ne=L,kt=U;return Y(),X(ne,kt)}return U>L.medals[0]*1.6+8?(Y(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let gt=Math.hypot(F.x,F.z),ft=(Math.atan2(F.x,F.z)+l*2)%l,Et=d.find(pt=>pt.kind==="drift"&&Math.abs(gt-pt.r)<i+6&&((ft-pt.from)%l+l)%l<pt.to-pt.from)||null;if(Et&&!O)return O=Et,q=0,{text:"DRIFT ZONE",more:"Stay sideways to the end",secs:1,tone:880};if(O&&Et===O)F.drifting&&!F.air&&(q+=Math.abs(Math.sin(Ct(F.lead,-1.2,1.2)))*Math.hypot(F.vx,F.vz)*Q*10);else if(O){let pt=O,It=q;if(O=null,It>20)return X(pt,It)}return null}}}var ms=520,wi=300,fr=7,Nl=160,dr=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),Ul={roam:{names:["woods","desert","highlands"],sky:()=>qe.desert,seed:"free-roam",save:"",rings:[wi],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...qe.coast,peak:qe.volcano.peak}),seed:"isles",save:"-isles",rings:[wi,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:qe.coast.sea.color}},ku=16761375,Hu=Math.PI*2/3,XE={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[37,30,26]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[41,33,28]}],zones:[0,1,2].map(n=>[n*Hu+.38,n*Hu+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[47,38,33]}],zones:[0,1,2].map(n=>[n*Hu+.38,n*Hu+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]}},$E=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),Fl=(n,t)=>Math.floor($E(n,t)/(Math.PI*2/3))%3;function qE(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of dr){let a=Ct(t*Math.sin(o)+e*Math.cos(o),0,wi),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var YE=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=dr[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),Un={len:16,width:10,high:3,soft:2.5};function ZE(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>Un.len+Un.soft||a>Un.width/2+Un.soft)continue;let l=o<=Un.len?o/Un.len:1-(o-Un.len)/Un.soft;return Un.high*l*Ct((Un.width/2+Un.soft-a)/Un.soft,0,1)}return 0}function lx(n,t,e="roam",i=()=>{}){dp(n,t);let s=Ul[e]||Ul.roam,r=s.names,o=YE(s),a=s.save,l=(Z,ot)=>qE(s.rings,Z,ot),c=(Z,ot)=>ZE(o,Z,ot),h=dr[s.lake.region]+s.lake.turn,u={x:Math.sin(h)*s.lake.far,z:Math.cos(h)*s.lake.far,r:s.lake.r},m=new Re,d=new Re;m.add(d),n.add(m);let g=mn(kn(s.seed)),_=s.sky(),f=fp(_,mn(5));n.add(f),n.fog=new Ar(_.fog,.0023);let x=Z=>Object.assign(Z,{userData:{own:!0}}),v=(Z,ot,tt=!1)=>{let dt=new ae(Z,ot);return dt.receiveShadow=tt,m.add(dt),dt},E=(Z,ot,tt,dt)=>{let lt=new xe;return lt.setAttribute("position",new Xt(Z,3)),lt.setAttribute("color",new Xt(ot,3)),tt&&lt.setAttribute("uv",new Xt(tt,2)),lt.computeVertexNormals(),v(lt,x(new ui({vertexColors:!0,side:Fe,map:dt||null})),!0)};{let Z=[],ot=[],tt=r.map(H=>new wt(qe[H].ground)),dt=new wt,lt=180,bt=[0,40,90,150,220,290,360,440,530,s.sea?560:720],Pt=H=>{let Ht=(H/(Math.PI*2/3)%3+3)%3,Vt=Math.floor(Ht),te=Ht-Vt;return dt.copy(tt[Vt]),te<.06?dt.lerp(tt[(Vt+2)%3],.5-te/.12):te>.94&&dt.lerp(tt[(Vt+1)%3],.5-(1-te)/.12),[dt.r,dt.g,dt.b]},zt=(H,Ht)=>[Math.sin(H)*Ht,-.02,Math.cos(H)*Ht];for(let H=0;H<lt;H++){let Ht=H/lt*Math.PI*2,Vt=(H+1)/lt*Math.PI*2;for(let te=0;te<bt.length-1;te++)for(let[Tt,ve]of[[Ht,bt[te]],[Vt,bt[te+1]],[Vt,bt[te]],[Ht,bt[te]],[Ht,bt[te+1]],[Vt,bt[te+1]]])Z.push(...zt(Tt,ve)),ot.push(...Pt(Tt))}if(E(Z,ot),s.sea){let H=v(new ir(3e3,40),x(new Lr({color:s.sea,specular:16771520,shininess:38})));H.rotation.x=-Math.PI/2,H.position.y=-1.2}}let M=(Z,ot,tt,dt,lt)=>{let bt=[],Pt=[],zt=[],H=new wt(dt),Ht=0;for(let Vt=0;Vt<Z.length-1;Vt++){let[te,Tt]=Z[Vt],[ve,qt]=Z[Vt+1],ee=Math.hypot(ve-te,qt-Tt),D=(qt-Tt)/ee*ot,T=-(ve-te)/ee*ot;for(let[it,St,xt,Lt]of[[te+D,Tt+T,0,Ht],[te-D,Tt-T,1,Ht],[ve-D,qt-T,1,Ht+ee],[te+D,Tt+T,0,Ht],[ve-D,qt-T,1,Ht+ee],[ve+D,qt+T,0,Ht+ee]])bt.push(it,tt,St),Pt.push(H.r,H.g,H.b),zt.push(xt,Lt/16);Ht+=ee}E(bt,Pt,zt,lt)},w=s.rings.map(Z=>Array.from({length:145},(ot,tt)=>[Math.sin(tt/144*Math.PI*2)*Z,Math.cos(tt/144*Math.PI*2)*Z])),y=[...w,...dr.map(Z=>[[0,0],[Math.sin(Z)*wi,Math.cos(Z)*wi]])];y.forEach((Z,ot)=>{if(M(Z,fr,.02+ot*.002,5858432,Os),ot>=w.length)for(let tt=14;tt<wi-14;tt+=9){let[dt,lt]=Z[1],bt=tt/wi,Pt=(tt+4)/wi;M([[dt*bt,lt*bt],[dt*Pt,lt*Pt]],.16,.05,16774872)}});for(let Z of w)M(Z,.16,.05,16774872);let p=v(new ir(u.r,48),x(new hi({color:s.lake.color||qe[s.lake.place].patch,roughness:.15,metalness:.4})),!0);p.rotation.x=-Math.PI/2,p.position.set(u.x,.04,u.z);let S=new Map,P=new Map,A=new an,L=(Z,ot,tt)=>Math.floor(Z/tt)+","+Math.floor(ot/tt),B=(Z,ot,tt)=>{let dt=(tt===d?"x":"w")+L(Z,ot,Nl);if(!S.has(dt)){let lt=new Re;lt.userData={x:(Math.floor(Z/Nl)+.5)*Nl,z:(Math.floor(ot/Nl)+.5)*Nl},tt.add(lt),S.set(dt,lt)}return S.get(dt)},U=(Z,ot,{parent:tt=m,shadow:dt=!1,material:lt=pi}={})=>{let bt=new Map;for(let Pt of ot){let zt=B(Pt.x,Pt.z,tt);bt.has(zt)||bt.set(zt,[]),bt.get(zt).push(Pt)}for(let[Pt,zt]of bt){let H=new Ts(Z,lt,zt.length);zt.forEach((Ht,Vt)=>{A.position.set(Ht.x,0,Ht.z),A.rotation.set(0,Ht.rot||0,0),A.scale.setScalar(Ht.sc||1),A.updateMatrix(),H.setMatrixAt(Vt,A.matrix)}),H.castShadow=dt,H.computeBoundingSphere(),Pt.add(H)}},O=r.map(()=>[[],[],[],[]]),q=r.map(Z=>qe[Z].thick),et=(Z,ot)=>o.some(tt=>Math.hypot(Z-tt.x-Math.sin(tt.dir)*24,ot-tt.z-Math.cos(tt.dir)*24)<52);for(let Z=-ms;Z<ms;Z+=21)for(let ot=-ms;ot<ms;ot+=21){let tt=Z+g()*17,dt=ot+g()*17,lt=Math.hypot(tt,dt),bt=g(),Pt=.7+g()*.7,zt=g()*7;if(lt>ms-8||lt<36||l(tt,dt).d<fr+7||Math.hypot(tt-u.x,dt-u.z)<u.r+5||et(tt,dt)||bt<.3)continue;let H=Fl(tt,dt),Ht=bt<.55?3:bt<.72?0:bt<.88?1:2;if(O[H][Ht].push({x:tt,z:dt,sc:Pt,rot:zt}),Ht===3)continue;let Vt=L(tt,dt,20);P.has(Vt)||P.set(Vt,[]),P.get(Vt).push({x:tt,z:dt,r:q[H][Ht]*Pt})}r.forEach((Z,ot)=>{let[tt,dt,lt,bt,Pt]=Uu[Z](),zt=O[ot][3].filter(Ht=>Math.hypot(Ht.x,Ht.z)<wi),H=O[ot][3].filter(Ht=>Math.hypot(Ht.x,Ht.z)>=wi);for(let Ht of zt){let Vt=L(Ht.x,Ht.z,20);P.has(Vt)||P.set(Vt,[]),P.get(Vt).push({x:Ht.x,z:Ht.z,r:q[ot][0]*Ht.sc})}U(tt,[...O[ot][0],...zt],{shadow:!0}),U(tt,H,{parent:d}),U(dt,O[ot][1],{shadow:!0}),U(lt,O[ot][2]),bt&&U(bt,O[ot][1],{material:ps}),Pt&&U(Pt,O[ot][2],{material:ps})});let z=Array.from({length:360},(Z,ot)=>({x:Math.sin(ot/360*Math.PI*2)*(ms+2),z:Math.cos(ot/360*Math.PI*2)*(ms+2),rot:ot/360*Math.PI*2}));U(ge([[$t(.4,1.4,.4),14689836,0,.7],[$t(9,.2,.1),16250094,0,1]]),z);for(let Z of o){let ot=Un.width+Un.soft*2,tt=Un.len+Un.soft,dt=new bi(ot,tt,Math.round(ot/1.25),Math.round(tt/1.25)).toNonIndexed(),lt=dt.attributes.position,bt=[];for(let Pt=0;Pt<lt.count;Pt++){let zt=lt.getX(Pt),H=lt.getY(Pt)+tt/2,Ht=Z.x+Math.sin(Z.dir)*H+Math.cos(Z.dir)*zt,Vt=Z.z+Math.cos(Z.dir)*H-Math.sin(Z.dir)*zt;lt.setXYZ(Pt,Ht,c(Ht,Vt)+.06,Vt);let te=new wt(Math.abs(zt)>Un.width/2||H>Un.len?16742938:4033535);bt.push(te.r,te.g,te.b)}dt.setAttribute("color",new Xt(bt,3)),dt.computeVertexNormals(),v(dt,x(new ui({vertexColors:!0,side:Fe})),!0)}let W=dr.map((Z,ot)=>{let tt=new Re,dt=185;for(let bt of[-fr-1.2,fr+1.2]){let Pt=new ae(new pn(.6,8,.6),Hr);Pt.position.set(bt,4,0),tt.add(Pt)}let lt=ds("SPEED TRAP",fr*2+3,2.2,"#11141d","#ffd21f");return lt.position.y=8,lt.material.side=Fe,tt.add(lt),tt.position.set(Math.sin(Z)*dt,0,Math.cos(Z)*dt),tt.rotation.y=Z+Math.PI,m.add(tt),{k:ot,a:Z,far:dt}}),X=new Set((vt.get("wheels"+a)||[]).filter(Z=>Number.isInteger(Z))),Y=[];for(let[Z,ot]of dr.entries()){Y.push([Math.sin(ot)*80,Math.cos(ot)*80,1.3],[Math.sin(ot)*265,Math.cos(ot)*265,1.3]);let tt=ot+Math.PI/3;Y.push([Math.sin(tt)*wi,Math.cos(tt)*wi,1.3]);let dt=o[Z*s.ramps.length];Y.push([dt.x+Math.sin(dt.dir)*30,dt.z+Math.cos(dt.dir)*30,3.6])}for(Y.push([u.x,u.z,1.3]);Y.length<24;){let Z=g()*Math.PI*2,ot=90+g()*(ms-140),tt=Math.sin(Z)*ot,dt=Math.cos(Z)*ot;l(tt,dt).d>25&&!et(tt,dt)&&!(P.get(L(tt,dt,20))||[]).some(lt=>Math.hypot(lt.x-tt,lt.z-dt)<lt.r+4)&&Y.push([tt,dt,1.3])}r.forEach((Z,ot)=>{let tt=Fu[Z]();for(let dt=0;dt<200;dt++){let lt=dr[ot]+(g()-.5)*1.7,bt=70+g()*190,Pt=Math.sin(lt)*bt,zt=Math.cos(lt)*bt,H=l(Pt,zt),Ht=H.d>24&&!et(Pt,zt)&&Math.hypot(Pt-u.x,zt-u.z)>u.r+14&&!Y.some(([Tt,ve])=>Math.hypot(Tt-Pt,ve-zt)<18);for(let Tt=-1;Tt<=1&&Ht;Tt++)for(let ve=-1;ve<=1;ve++)(P.get(L(Pt+Tt*20,zt+ve*20,20))||[]).some(qt=>Math.hypot(qt.x-Pt,qt.z-zt)<9+qt.r)&&(Ht=!1);if(!Ht&&dt<199)continue;let Vt=[{x:Pt,z:zt,rot:Math.atan2(H.x-Pt,H.z-zt)}];U(tt.solid,Vt,{shadow:!0}),tt.glow&&U(tt.glow,Vt,{material:ps});let te=L(Pt,zt,20);P.has(te)||P.set(te,[]),P.get(te).push({x:Pt,z:zt,r:5});break}});let F=new ei(.35,.35,30,8,1,!0),Q=ge([[new ni(.8,.22,8,20),ku],[new zn(.22,8,6),ku],...[0,1,2,3,4].map(Z=>{let ot=Z/5*Math.PI*2,tt=$t(.14,.75,.14);return tt.rotateZ(ot),[tt,ku,-Math.sin(ot)*.38,Math.cos(ot)*.38]})]),ct=x(new Ae({color:new wt(1.8,1.8,1.8),vertexColors:!0})),K=x(new Ae({color:ku,transparent:!0,opacity:.22,depthWrite:!1,blending:qn,side:Fe})),gt=Y.map(([Z,ot,tt],dt)=>{let lt=new Re,bt=new ae(Q.clone(),ct),Pt=new ae(F,K);return bt.position.y=tt,Pt.position.y=tt+17,lt.add(bt,Pt),lt.position.set(Z,0,ot),lt.visible=!X.has(dt),m.add(lt),{n:dt,x:Z,y:tt,z:ot,group:lt,spinner:bt}});Q.dispose();let ft=(Z,ot,tt)=>{if(Math.hypot(Z,ot)>ms-12||et(Z,ot))return!1;for(let dt=-1;dt<=1;dt++)for(let lt=-1;lt<=1;lt++)if((P.get(L(Z+dt*20,ot+lt*20,20))||[]).some(bt=>Math.hypot(bt.x-Z,bt.z-ot)<bt.r+tt))return!1;return!0},Et=ax(m,{...XE[Ul[e]?e:"roam"],id:Ul[e]?e:"roam",ring:wi,half:fr,spokes:dr,free:ft,pave:M,steel:Hr,save:a,random:mn(kn(s.seed+" events")),traps:W,ramp:o[0],driftMedals:[120,260,400],jumpMedals:[35,50,65]}),pt={pos:new G,t:new G(0,0,1),r:new G(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},It={..._},ne=new wt,kt=0,Kt=null,re=null,ut=0,At=null;return{id:Ul[e]?e:"roam",roam:!0,S:[pt],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:It,biomeName:r[0],placeAt:Z=>r[Fl(Z.x,Z.z)],world:m,sky:f,extra:d,wheels:gt,found:X,roads:y,lake:u,edge:ms,heightAt:c,events:Et,count:()=>`${X.size}/${gt.length} wheels, ${Et.won()}/${Et.events.length} events`,surface(Z){kt=Fl(Z.x,Z.z);let ot=Math.hypot(Z.x-u.x,Z.z-u.z)<u.r,tt=qe[r[kt]];pt.patch=ot||l(Z.x,Z.z).d>fr+.5&&Math.hypot(Z.x,Z.z)>18,It.grip=ot?s.lake.grip:tt.patchName==="ice"?4.2:tt.grip,It.patchName=ot?s.lake.word:tt.patchName==="ice"?"snow":tt.patchName,It.dust=tt.dust},near(Z,ot){let tt=[],dt=Math.floor(Z/20),lt=Math.floor(ot/20);for(let bt=-1;bt<=1;bt++)for(let Pt=-1;Pt<=1;Pt++){let zt=P.get(`${dt+bt},${lt+Pt}`);zt&&tt.push(...zt)}return tt},nearestRoad:(Z,ot)=>l(Z,ot),update(Z,ot){let tt=Et.update(Z,ot);for(let lt of gt)!X.has(lt.n)&&Math.hypot(lt.x-Z.x,lt.z-Z.z)<3.2&&Math.abs(Z.y+1-lt.y)<3&&(X.add(lt.n),vt.set("wheels"+a,[...X]),lt.group.visible=!1,tt={text:X.size===gt.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${X.size}/${gt.length}`,secs:2,tone:880});let dt=Math.round(Math.hypot(Z.vx,Z.vz)*3.6);for(let lt of W){let bt=Z.x*Math.sin(lt.a)+Z.z*Math.cos(lt.a),Pt=Math.abs(Z.x*Math.cos(lt.a)-Z.z*Math.sin(lt.a));if(Kt&&Pt<fr+1&&(Kt[lt.k]-lt.far)*(bt-lt.far)<0&&dt>40){let zt=vt.get("trap"+a+lt.k)||0;dt>zt&&vt.set("trap"+a+lt.k,dt),tt=Et.record("trap"+lt.k,dt)}}if(Kt=W.map(lt=>Z.x*Math.sin(lt.a)+Z.z*Math.cos(lt.a)),Z.air&&!re&&(re={x:Z.x,z:Z.z,t:0}),re&&Z.air&&(re.t+=ot),re&&!Z.air){let lt=Math.round(Math.hypot(Z.x-re.x,Z.z-re.z));if(re.t>.45&&lt>=5){let bt=vt.get("jump"+a)||0;lt>bt&&vt.set("jump"+a,lt),tt=Et.record("jump",lt)}re=null}return tt},moved(){Kt=null,re=null,Et.stop()},frame(Z,ot){ut+=ot;let tt=qe[r[Fl(Z.x,Z.z)]].air;tt!==At&&(At=tt,i(tt));for(let dt of gt)dt.spinner.rotation.y=ut*2+dt.n;for(let dt of S.values())dt.visible=Math.hypot(dt.userData.x-Z.x,dt.userData.z-Z.z)<430;n.fog.color.lerp(ne.set(qe[r[Fl(Z.x,Z.z)]].fog),Math.min(1,ot*1.5))}}}var JE="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",cx=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>JE[n%32]).join(""),gp=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,xp=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],Ol="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?s?|practice-[a-z0-9]{1,8}",vR=new RegExp(`^(?:roam|roam-isles|${Ol})$`);var Gr=40,KE=.045;function hx(n,t,e){let i=new Map,s=new G;function r(l){let c=document.createElement("div"),h=document.createElement("i"),u=document.createElement("span");c.className="tag",c.append(h,u),e.append(c);let m=new Float32Array(Gr*12),d=new Float32Array(Gr*16),g=[];for(let v=0;v<Gr-1;v++)for(let E of[0,2]){let M=v*4+E;g.push(M,M+1,M+5,M,M+5,M+4)}let _=new xe;_.setIndex(g),_.setAttribute("position",new je(m,3)),_.setAttribute("color",new je(d,4));let f=new ae(_,new Ae({vertexColors:!0,transparent:!0,depthWrite:!1,side:Fe,fog:!1}));f.frustumCulled=!1,n.add(f);let x={tag:c,dot:h,text:u,ribbon:f,geo:_,pos:m,col:d,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let u=l.trail.at(-1);u&&Math.hypot(u.x-c.x,u.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=KE,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>Gr-1&&l.trail.shift());let m=[...l.trail,c],d=new wt(c.colour);for(let g=0;g<Gr;g++){let _=m[Math.max(0,g-(Gr-m.length))],f=Ct((g-(Gr-m.length))/m.length,0,1),x=2.2,v=_.x-Math.sin(_.h)*x,E=_.z-Math.cos(_.h)*x,M=.3+f*.55,w=Math.cos(_.h)*M,y=-Math.sin(_.h)*M;l.pos.set([v-w,_.y+.75,E-y,v+w,_.y+.75,E+y,v,_.y+.45,E,v,_.y+1.15,E],g*12);for(let p=0;p<4;p++)l.col.set([d.r,d.g,d.b,f*.8],(g*4+p)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let m of i.keys())l.some(d=>d.id===m)||o(m);if(!l.length)return;t.updateMatrixWorld();let u=Math.tan(t.fov*Math.PI/360);for(let m of l){let d=i.get(m.id)||r(m.id);a(d,m,h),s.set(m.x,m.y+2.7,m.z).applyMatrix4(t.matrixWorldInverse);let g=s.z>-1,_=Math.max(1,Math.abs(s.z)),f=s.x/(_*u*t.aspect),x=g?-1:s.y/(_*u),v=g?"\u25BC ":f<-.92?"\u25C0 ":f>.92?"\u25B6 ":"";f=Ct(f,-.86,.86),x=Ct(x,-.62,.7),d.tag.style.transform=`translate(-50%,-100%) translate(${((f+1)/2*innerWidth).toFixed(1)}px,${((1-x)/2*innerHeight).toFixed(1)}px)`;let E=Math.hypot(m.x-c.x,m.z-c.z),M=`${v}${m.name} ${E<100?Math.round(E):Math.round(E/10)*10} m`;M!==d.said&&(d.said=M,d.text.textContent=M),d.dot.style.background=m.colour,d.tag.style.opacity=E<9&&!v?.35:1}}}}var ux="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",fx=280,Bs={go:.15,side:.25,turn:.06,high:.3};function _p(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(fx,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),u=n[Math.floor(h)],m=n[Math.min(n.length-1,Math.floor(h)+1)],d=h%1,g=Ne(u[0],m[0],d),_=Ne(u[1],m[1],d),f=Ne(u[2],m[2],d),x=u[3]+Ge(u[3],m[3])*d,v=1/0,E=o;for(let L=Math.max(0,o-10);L<=Math.min(i.length-1,o+45);L++){let B=(i[L].pos.x-g)**2+(i[L].pos.z-f)**2;B<v&&(v=B,E=L)}o=E;let M=i[o],w=g-M.pos.x,y=f-M.pos.z,p=w*M.r.x+y*M.r.z,S=Ct(Math.round(((o-s)*nn+w*M.t.x+y*M.t.z-a)/Bs.go),0,255);a+=S*Bs.go;let P=_-M.pos.y-Nn(M,p)-(w*M.t.x+y*M.t.z)*jE(i,o),A=S*65536+Ct(Math.round(p/Bs.side)+32,0,63)*1024+Ct(Math.round(Ge(Math.atan2(M.t.x,M.t.z),x)/Bs.turn)+16,0,31)*32+Ct(Math.round(P/Bs.high),0,31);for(let L of[262144,4096,64,1])l+=ux[Math.floor(A/L)%64]}return l}var jE=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/nn:0;function yp(n,t,e){if(n.length%4||n.length<40||n.length>fx*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,u)=>h*64+ux.indexOf(u),0);o+=Math.floor(c/65536)*Bs.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*Bs.side,turn:(Math.floor(c/32)%32-16)*Bs.turn,high:c%32*Bs.high})}let a=(l,c,h)=>{let[u,m,d,g]=[c-1,c,c+1,c+2].map(_=>r[Ct(_,0,r.length-1)][l]);return m+.5*h*(d-u+h*(2*u-5*m+4*d-g+h*(3*(m-d)+g-u)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),u=Math.floor(h),m=h-u,d=Ct(s+a("gone",u,m)/nn,0,i.length-1.001),g=Math.floor(d),_=d-g,f=i[g],x=i[g+1],v=Ct(a("side",u,m),-8,8),E=Math.atan2(f.t.x,f.t.z),M=w=>Ne(f.pos[w]+f.r[w]*v,x.pos[w]+x.r[w]*v,_);return[M("x"),Ne(f.pos.y,x.pos.y,_)+Nn(f,v)+Math.max(0,Ne(r[u].high,r[u+1].high,m)),M("z"),E+Ge(E,Math.atan2(x.t.x,x.t.z))*_+Ne(r[u].turn,r[u+1].turn,m)]})}var QE=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = min( outgoingLight, vec3( 1.5 ) );
#include <opaque_fragment>`)},Xu=n=>Object.assign(new rl(n),{onBeforeCompile:QE}),tw=(n,t)=>new Ae({color:new wt(n).multiplyScalar(t)}),dx=Xu({color:857638,metalness:.7,roughness:.06,clearcoat:1}),Gu=Xu({color:14278374,metalness:1,roughness:.18}),ew=new hi({color:1316379,metalness:.2,roughness:.6}),nw=new hi({color:1052948,roughness:.85}),iw=tw(16773583,2.3),sw=new hi({color:14100014,roughness:.4});function Vu(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],u=wu.clamp((t-r)/(a-r),0,1),m=a-r,d=(l-s)/Math.max(.001,a-i)*m,g=(h-o)/Math.max(.001,c-r)*m,_=u*u,f=_*u;return(2*f-3*_+1)*o+(f-2*_+u)*d+(-2*f+3*_)*l+(f-_)*g}}var Ce=-2.16,ln=2.3,gx={Comet:{width:[[Ce,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[ln,.8]],shoulder:[[Ce,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[ln,.47]],deck:[[Ce,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[ln,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Ce,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[ln,.96]],shoulder:[[Ce,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[ln,.72]],deck:[[Ce,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[ln,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Ce,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[ln,.6]],shoulder:[[Ce,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[ln,.4]],deck:[[Ce,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[ln,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Ce,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[ln,1]],shoulder:[[Ce,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[ln,.8]],deck:[[Ce,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[ln,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Ce,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[ln,.72]],shoulder:[[Ce,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[ln,.52]],deck:[[Ce,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[ln,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9}},rw=n=>({width:Vu(n.width),shoulder:Vu(n.shoulder),deck:Vu(n.deck)}),Vr=.46,Wu=[[1.36,.99],[-1.32,1.05]];function ow(n){let t=.32;for(let[e]of Wu){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,Vr+Math.sqrt(s*s-i*i)))}return t}function aw({width:n,shoulder:t,deck:e},i){let s=n(i),r=ow(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function Qo(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((u,m)=>{for(let d=e;d<=i;d++)r.push(n[m][d][0]*c,n[m][d][1],u)});for(let u=0;u<t.length-1;u++)if(s((t[u]+t[u+1])/2))for(let m=0;m<a-1;m++){let d=h+u*a+m,g=d+1,_=d+a,f=_+1;c>0?o.push(d,g,_,g,f,_):o.push(d,_,g,g,_,f)}}let l=new xe;return l.setAttribute("position",new Xt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function px(n,t,e){let i=new ci([...n.map(([r,o])=>new mt(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new mt(-r,o))]),s=new Pr(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function mx(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new De().compose(new G(i,s,r),new Ni().setFromEuler(new yi(o,a,l)),new G(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,Ko(e)]))}}}var Me=(n,t,e)=>new pn(n,t,e),zs=(n,t,e=16,i=n)=>new ei(n,i,t,e),lw={};function cw(n){let t=gx[n],e=rw(t),{width:i,deck:s}=e,r=mx(),o=[];for(let y=0;y<=72;y++)o.push(Ce+(ln-Ce)*y/72);let a=o.map(y=>aw(e,y));r.add("trim",Qo(a,o,0,3)),r.add("paint",Qo(a,o,3,9)),r.add("paint",px(a[0],Ce,!1)),r.add("paint",px(a.at(-1),ln,!0));let l=Vu(t.roof),c=[];for(let y=0;y<=40;y++)c.push(t.from+(t.front-t.from)*y/40);let h=c.map(y=>{let p=l(y),S=s(y)-.02,P=Math.max(0,p-S),A=Math.min(1,P/.5);return[[.86-.06*A,S],[.84-.26*A,S+P*.9],[(.84-.26*A)*.86,S+P*.975],[0,S+P]]});r.add("glass",Qo(h,c,0,1)),r.add("paint",Qo(h,c,1,2));let u=t.front-.72;r.add("paint",Qo(h,c,2,3,y=>y>t.glassTail&&y<u)),r.add("glass",Qo(h,c,2,3,y=>y<=t.glassTail||y>=u));for(let y of[-1,1]){let p=Math.max(t.glassTail+.1,-.62),S=s(p);r.add("paint",Me(.05,l(p)-S,.11),y*.71,(l(p)+S)/2-.02,p,0,0,y*.42);for(let P of[-.62,.62])r.add("trim",Me(.012,.42,.018),y*(i(P)+.003),.66,P,0,0,y*-.04);r.add("chrome",Me(.03,.03,.16),y*(i(-.42)+.005),.78,-.42)}let m=i(2.2),d=s(ln)-.43;if(r.add("trim",Me(m*1.85,.05,.24),0,.29,2.2),r.add("trim",Me(m*1.1,.1+d*.7,.05),0,.38+d*.3,2.31),n==="Badger"||n==="Thumper"){r.add("trim",Me(m*1.8,.2,.04),0,s(ln)-.13,2.3);for(let y of n==="Badger"?[-.62,.62]:[-.76,-.5,.5,.76])r.add("chrome",zs(.115,.05,18),y,s(ln)-.13,2.32,Math.PI/2),r.add("head",zs(.09,.05,18),y,s(ln)-.13,2.335,Math.PI/2);for(let y of[-.2,-.13,-.06])r.add("chrome",Me(.74,.014,.03),0,s(ln)+y,2.325)}else if(n==="Wisp")r.add("head",Me(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let y of[-.54,.54])r.add("trim",Me(.56,.04,.24),y*m/.85,s(2.04)+.012,2.04,.36,y>0?.14:-.14),r.add("head",Me(.46,.045,.085),y*m/.85,s(2.07)+.032,2.07,.36,y>0?.14:-.14);for(let y of[-1,1]){if(r.add("trim",Me(.12,.1,1.5),y*1,.33,0),n==="Comet"||n==="Arrow")for(let P=0;P<3;P++)r.add("trim",Me(.05,.035,.5),y*(i(-.9)-.06+P*.012),.56+P*.085,-.9,.12);let p=s(t.front-.28)+.1,S=i(t.front-.28);r.add("trim",Me(.2,.035,.05),y*(S-.14),p-.03,t.front-.28),r.add("paint",Me(.14,.085,.1),y*S,p,t.front-.28,0,y*.2)}let g=i(Ce),_=s(Ce)-.16;if(r.add("trim",Me(g*1.8,.26,.05),0,_-.02,Ce-.015),n==="Badger")for(let y of[-1,1])for(let p of[0,.15])r.add("brake",zs(.075,.05,16),y*(g-.2),_-.08+p,Ce-.04,Math.PI/2);else if(n==="Thumper")for(let y of[-1,1])for(let p=0;p<3;p++)r.add("brake",Me(.15,.16,.04),y*(g-.2-p*.2),_,Ce-.045);else{if(r.add("brake",Me(g*1.67,.085,.04),0,_+.02,Ce-.045),n==="Comet")for(let y of[-.72,.72])r.add("brake",Me(.3,.05,.04),y,_-.08,Ce-.045);if(n==="Arrow")for(let y of[-1,1])r.add("brake",zs(.07,.05,16),y*.62,_-.1,Ce-.04,Math.PI/2)}r.add("chrome",Me(.44,.12,.02),0,_-.085,Ce-.05),r.add("trim",Me(.34,.05,.02),0,_-.085,Ce-.055),r.add("trim",Me(1.7,.14,.3),0,.36,Ce+.08,-.25);for(let y of[-.24,0,.24])r.add("trim",Me(.035,.13,.36),y,.31,Ce);for(let y of[-.55,.55])r.add("chrome",zs(.095,.2),y,.47,Ce-.04,Math.PI/2),r.add("trim",zs(.068,.02),y,.47,Ce-.145,Math.PI/2);for(let[y,p]of Wu)for(let S of[-1,1])r.add("trim",zs(.25,.04,20),S*(p+.08),Vr,y,0,0,Math.PI/2),r.add("caliper",Me(.07,.14,.2),S*(p+.125),Vr+.15,y);if(n==="Comet"){let y=new ci;y.moveTo(-.22,0),y.quadraticCurveTo(.02,.09,.22,.02),y.quadraticCurveTo(0,-.02,-.22,0);let p=new Cs(y,{depth:2.08,bevelEnabled:!1,curveSegments:6});p.translate(0,0,-1.04),p.rotateY(-Math.PI/2),r.add("paint",p,0,1.27,-1.93,-.08);for(let S of[-1,1])r.add("trim",Me(.05,.2,.46),S*1.05,1.3,-1.93),r.add("trim",Me(.07,.3,.16),S*.66,1.11,-1.89,-.2);for(let S=0;S<5;S++)r.add("trim",Me(.9,.03,.06),0,s(-1.34-S*.12)+.03,-1.34-S*.12)}else if(n==="Badger"){r.add("paint",Me(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",Me(1,.05,.09),0,1.57,.02);for(let p of[-.36,-.12,.12,.36])r.add("trim",Me(.19,.14,.09),p,1.65,.02),r.add("head",Me(.14,.09,.02),p,1.65,.07);for(let p of[-1,1])r.add("trim",Me(.36,.32,.04),p*1.02,.3,-1.92);let y=new ni(.62,.055,6,16,Math.PI);y.rotateY(Math.PI/2);for(let[p]of Wu)for(let S of[-1,1])r.add("trim",y,S*(i(p)-.01),Vr-.02,p)}else if(n==="Thumper"){let y=(p,S,P)=>{for(let A of[-1,1])for(let L=0;L<16;L++){let B=p+(S-p)*L/16,U=p+(S-p)*(L+1)/16,O=P(B),q=P(U);r.add("trim",Me(.2,.012,Math.hypot(U-B,q-O)+.012),A*.2,(O+q)/2+.034,(B+U)/2,-Math.atan2(q-O,U-B))}};y(t.front,ln-.06,s),y(t.glassTail,u,p=>l(p)-.03),r.add("paint",Me(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",Me(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",Me(2,.07,.26),0,s(Ce)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",Me(1.7,.045,.3),0,1.16,-2,-.1);for(let y of[-1,1])r.add("paint",Me(.045,.32,.3),y*.84,1.02,-1.98,-.15),r.add("trim",Me(.03,.1,1.1),y*(i(1.36)-.02),.4,.55)}else{let y=new ci;y.moveTo(-.5,0),y.lineTo(.45,0),y.lineTo(-.4,.42),y.lineTo(-.55,.4);let p=new Cs(y,{depth:.05,bevelEnabled:!1});p.translate(0,0,-.025),p.rotateY(-Math.PI/2);for(let S of[-1,1])r.add("paint",p,S*.9,.96,-1.65),r.add("paint",zs(.04,.75,12,.2),S*.42,1.02,-1.45,-Math.PI/2+.2)}let f=[[.27,-.2],[.4,-.22],[.455,-.17],[Vr,-.08],[Vr,.08],[.455,.17],[.4,.22],[.27,.2]].map(([y,p])=>new mt(y,p)),x=new il(f,24);x.rotateZ(Math.PI/2);let v=mx(),E=t.spokes,M=new ni(.29,.035,8,24);M.rotateY(Math.PI/2);for(let y of[-1,1]){v.add("rim",M,y*.19);for(let p=0;p<E*2;p++){let S=(Math.floor(p/2)/E+(p%2?.2:-.2)/E)*Math.PI*2;v.add("rim",Me(.035,.27,.15/E+.006),y*.19,Math.cos(S)*.15,Math.sin(S)*.15,S)}v.add("rim",zs(.085,.05,12),y*.2,0,0,0,0,Math.PI/2)}let w=(y,p)=>{let S=new sr(y,p,12,1,!0);return S.translate(0,p/2,0),S.rotateX(-Math.PI/2),S};return{lamp:_,body:r.merged(),tyre:x,rim:v.merged().rim,flameOuter:w(.2,2),flameInner:w(.11,1.1)}}var xx=(n,t)=>new Ae({color:new wt(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:qn,depthWrite:!1,side:Fe}),hw=xx(16742942,1.8),uw=xx(4175103,2.6),fw=new Mi({map:Us(),color:16722462,transparent:!0,opacity:0,blending:qn,depthWrite:!1});function _x(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=Xu({color:t,metalness:.75,roughness:.24,envMap:Gu.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}function pr(n=15659509,t=!1,e="Comet"){let i=gx[e],s=lw[e]||=cw(e),r=new Re,o=new Re;r.add(o);let a=new Re;a.position.y=i.lift,o.add(a),r.rotation.order="YXZ";let l=Xu({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),c=new hi({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),h={paint:l,trim:ew,glass:dx,chrome:Gu,head:iw,brake:c,caliper:sw};for(let[_,f]of Object.entries(s.body)){let x=new ae(f,h[_]);x.castShadow=_==="paint"||_==="trim",x.receiveShadow=_==="paint",a.add(x)}let u=[],m=[];for(let[_,f]of Wu)for(let x of[-1,1]){let v=new Re,E=new Re;v.position.set(x*f,Vr*i.wheel,_),v.scale.setScalar(i.wheel),v.add(E);let M=new ae(s.tyre,nw);M.castShadow=!0;let w=new ae(s.rim,Gu);m.push(w),E.add(M,w),r.add(v),u.push({hub:v,spin:E,front:_>0})}let d=[];for(let _ of[-.55,.55]){let f=new Re;f.position.set(_,.47,Ce-.14),f.visible=!1,f.add(new ae(s.flameOuter,hw),new ae(s.flameInner,uw)),a.add(f),d.push(f)}let g=new Ui(fw.clone());if(g.position.set(0,s.lamp,Ce-.12),g.scale.set(2.6,.7,1),g.visible=!1,a.add(g),t){let _=new Ae({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(f=>{f.isMesh&&(f.material=_,f.castShadow=f.receiveShadow=!1)})}return r.userData={body:o,wheels:u,rims:m,flames:d,halo:g,skin:l,brake:c,shiny:[l,dx,Gu]},r}var gs={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}}},Bl={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},vp={Bronze:1,Silver:2,Gold:3},Wr=()=>{let n=vt.get("tour");return n&&typeof n=="object"?n:{}},yx=(n,t)=>{let e=vp[n]||0;e>(vt.get("rank")||0)&&vt.set("rank",e);let i=Wr();t.startsWith("tour-")&&e>(i[t]||0)&&vt.set("tour",{...i,[t]:e})},Mp=n=>Object.keys(vp).find(t=>vp[t]===n)||"",dw=()=>(vt.get("wheels")?.length||0)+(vt.get("wheels-isles")?.length||0),Sp=n=>{let t=gs[n].need;if(!t)return!0;let e=Object.values(Wr());return dw()>=t.wheels||t.medal&&(vt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},vx=n=>{let t=gs[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var bp=[{name:"Apex Annie",medal:"Gold",body:"Arrow",paint:15906852,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",body:"Thumper",paint:10135480,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",body:"Badger",paint:13201727,top:50,corner:40,accel:13,lane:0}];function Mx(n){return bp.map(t=>{let e=pr(t.paint,!1,t.body);return n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function Sx(n,t){let{S:e,start:i,finish:s}=t;for(let r of n){let o=t.biome.slick?.5+t.biome.slick/2:1,a=e.map(l=>Math.min(r.top,Math.sqrt(r.corner*o/Math.max(Math.abs(l.curve),1e-4))));for(let l=a.length-2;l>=0;l--)a[l]=Math.min(a[l],Math.sqrt(a[l+1]**2+44*nn));a[i]=0;for(let l=i+1;l<a.length;l++)a[l]=Math.min(a[l],Math.sqrt(a[l-1]**2+2*r.accel*nn));r.times=new Array(e.length).fill(0);for(let l=i+1;l<e.length;l++)r.times[l]=r.times[l-1]+nn/Math.max(3,(a[l]+a[l-1])/2);r.finishTime=r.times[s],pw(r,t,a,o)}}var $u=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function pw(n,t,e,i){let{S:s}=t,r=s.length,o=$u(s.map((d,g)=>Ct(n.lane*(1-Math.min(1,n.times[g]/6)*.6)+d.curve*180,-5.5,5.5)),3);for(let d of t.hazards){let g=o[d.i]>=d.off?1:-1,_=3.2;if(Math.abs(o[d.i]-d.off)>_)continue;let f=Math.abs(d.off+g*_)<6?d.off+g*_:d.off-g*_;for(let x=-30;x<=22;x++){let v=d.i+x;if(v<0||v>=r)continue;let E=Ct(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[v]=Ne(o[v],f,E*E*(3-2*E))}}let a=s.map((d,g)=>[d.pos.x+d.r.x*o[g],d.pos.z+d.r.z*o[g]]),l=a.map((d,g)=>{let _=a[Math.min(g,r-2)],f=a[Math.min(g,r-2)+1];return Math.atan2(f[0]-_[0],f[1]-_[1])}),c=$u(l.map((d,g)=>g?Ge(l[g-1],d)/nn:0),3),h=$u(c.map((d,g)=>Math.sign(d)*.34*Ct((e[g]*e[g]*Math.abs(d)/(n.corner*i)-.62)/.3,0,1)),5),u=$u(e.map((d,g)=>g<r-1?(e[g+1]**2-d*d)/(2*nn):0),2),m=[];for(let d=1;d<r-1;d++)s[d].lift-s[d+1].lift>1&&m.push({at:n.times[d],y:s[d].y,up:(s[d].y-s[d-1].y)/nn*e[d]});n.plan={line:o,h:l,bend:c,slip:h,push:u,v:e,jumps:m,pull:t.biome.gravity||30}}function qu(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=Ct((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1;else{let u=(h.i-i)*nn,m=Math.sign(u)*Ct((Math.abs(u)-30)/1500,0,.06);h.clock+=e*(1-m*a)*(h.form||1),h.chasing=m*a<-.02;let d=0,g=h.plan.line[h.i];for(let _ of s?[c,...n]:[]){let f=_===c?_.side:_.plan.line[_.i]+_.dodge,x=g+h.dodge-f;_!==h&&Math.abs(h.i-_.i)*nn<5.5&&Math.abs(x)<2.7&&(d+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=Ct(h.dodge+(d?d*5:-h.dodge*.8)*e,-6-g,6-g)}Yu(h,t)}}function Yu(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=f=>Ne(f[s],f[s+1],c),c=Ct((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,u=n.car.userData;n.x=Ne(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Ne(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let m=Ne(r.y,o.lift<r.lift-1?r.y:o.y,c)+Nn(r,h),d=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/nn;n.air=!1;for(let f of a.jumps){let x=i-f.at,v=f.y+f.up*x-a.pull/2*x*x;x>0&&x<4&&v>m&&(m=v,d=(f.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,m,n.z);let g=a.h[s]+Ge(a.h[s],a.h[s+1])*c,_=l(a.bend);n.car.rotation.set(-Math.atan(d),g+n.slip,n.air?0:Math.atan(r.bank)),u.body.rotation.z=Ct(n.v*n.v*_/42,-1,1)*.085,u.body.rotation.x=-Ct(n.push/36,-1,1)*.065,n.braking=n.push<-7,u.brake.emissiveIntensity=n.braking?3.4:2,u.halo.visible=n.braking;for(let f of u.wheels)f.spin.rotation.x=i*40,f.front&&(f.hub.rotation.y=Ct(_*9-n.slip*1.1,-.5,.5))}var ri=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"}],zl={Relaxed:.93,Normal:1,Expert:1.05},bx=[10,7,5,3],Xr="You",Ep=(n,t)=>({k:n,level:t,race:0,points:Object.fromEntries([Xr,...bp.map(e=>e.name)].map(e=>[e,0])),last:[]}),Zu=n=>`tour-${ri[n.k].tracks[n.race]}${ri[n.k].how||""}`,ta=n=>n.race>=ri[n.k].tracks.length,mw={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function Ex(n,t){let[e,i]=mw[t.medal],s=mn(kn(`cup ${n.k} ${n.race} ${t.name}`))();return(e+(i-e)*s)*zl[n.level]}function wx(n,t){t.forEach((e,i)=>{n.points[e]+=bx[i]}),n.last=t,n.race++,vt.set("cupNow",ta(n)?null:n)}var wp=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:bx[n.last.indexOf(t)]||0})),$r=()=>{let n=vt.get("cups");return n&&typeof n=="object"?n:{}};function Tx(n,t){let e=$r(),i=ri[n.k].name;t<(e[i]||9)&&vt.set("cups",{...e,[i]:t})}function Ju(){let n=vt.get("cupNow"),t=n&&ri[n.k]&&zl[n.level]&&Ep(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||ta(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var Tp={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function Ax(n){let t=$r(),e=Ju();return ri.map((i,s)=>{let r=document.createElement("button"),o=document.createElement("strong"),a=document.createElement("span"),l=document.createElement("small");o.textContent=`${i.emoji} ${i.name}`,a.textContent=i.tracks.map(u=>`${(i.how==="s"?kr(si[u-1][1]):qe[si[u-1][1]]).emoji} ${si[u-1][0]}`).join(", ");let c=t[i.name],h=c?`${Tp[c]||""} Best: ${["1st","2nd","3rd","4th"][c-1]}`:`Win it for ${i.prize} paint`;return l.textContent=e?.k===s?`Continue: race ${e.race+1} of ${i.tracks.length}`:h,r.type="button",r.className="cuppick",r.append(o," ",a," ",l),r.onclick=()=>n(s),r})}var Rx=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],gw=[14723374,12174550,12154431];function Cx(n){let t=null,e=0,i=new G;function s(){t=new Re,Rx.slice(0,3).forEach(({x:o,h:a},l)=>{Mn(3.7,a,5.6,1778227,o,a/2,0,t),Mn(3.8,.12,5.7,gw[l],o,a-.04,0,t);let c=ds(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:u,car:m},d)=>{let{x:g,h:_,z:f=0}=Rx[d],x=new G(g,_+.02,f).applyAxisAngle(new G(0,1,0),c).add(t.position);u?h={x:x.x,y:x.y,z:x.z,h:c}:(m.position.copy(x),m.rotation.set(0,c,0),m.visible=!0,r(m.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var kl=20,Ku=["TV","Chase","Low","Above","Free"],Ix=["roadside","low","roadside","above","front","roadside","chase","circle"],Dx=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],Px=10,Lx=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function Nx(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,u=0,m=0,d=0,g=new G,_=new G;function f(M,w,y){let p=Math.max(0,w),S=1/0;for(let P=p;P<=Math.min(t.n,y);P++){let A=t.S[P].pos,L=(A.x-M[0])**2+(A.z-M[2])**2;L<S&&(S=L,p=P)}return p}let x=(M,w=M.i)=>{let y=t.S[w];return(M.x-y.pos.x)*y.r.x+(M.z-y.pos.z)*y.r.z};function v(M){let w=n.position,y=f([w.x,0,w.z],M.i-10,M.i+10),p=t.S[y],S=x(w,y),P=S-Ct(S,-fe-.3,fe+.3);w.x-=p.r.x*P,w.z-=p.r.z*P,w.y=Math.max(w.y,p.y+Nn(p,S)+.5)}function E(M,w,y){h-=y;let p=c==="roadside"&&M.i>d&&Math.hypot(g.x-M.x,g.z-M.z)>46;if(h>0&&!p)return c;let S=P=>t.S.slice(M.i,M.i+P).some(A=>A.tunnel);if(c=Ix[l++%Ix.length],h=4.2+l*7%5*.4,u=M.h,c==="roadside"){let P=M.i+Math.round(Ct(w*1.5,24,88)/nn),A=l%4<2?1:-1,L=0,B=0;for(let U=0;U<24&&!B;U++){let O=P+(U>>1)*2,q=U%2?-A:A;!t.beside.some(([et,z,W])=>z===q&&Math.abs(et-O)<=W)&&!t.S.slice(Math.max(0,O-30),O+4).some(et=>et.lift)&&(L=O,B=q)}if(!B||L>t.n-3||S(L-M.i+14))c="low";else{let U=t.S[L],O=B*(fe+2.6);g.set(U.pos.x+U.r.x*O,U.pos.y+Nn(U,O)+1.8+l%3*.9,U.pos.z+U.r.z*O),d=L,h=7}}else(c==="above"||c==="circle")&&S(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/kl)},load(M){({track:t,path:e,tape:i=null,hits:s=[]}=M),l=0,this.seek(0)},seek(M){r=Ct(M,0,this.length),a=0,h=0;let w=Math.floor(r*kl);o=i?i[w][0]:f(e[w],0,t.n)},play(M){return this.paused?!1:r>=this.length?(a+=M)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+M*this.speed),!1)},pose(M,w){let y=Math.min(e.length-2,Math.floor(r*kl)),p=Ct(r*kl-y,0,1),S=W=>e[Ct(W,0,e.length-1)],[P,A,L,B]=[y-1,y,y+1,y+2].map(S),U=Math.hypot(L[0]-A[0],L[2]-A[2])>12;M.x=U?A[0]:Lx(P[0],A[0],L[0],B[0],p),M.z=U?A[2]:Lx(P[2],A[2],L[2],B[2],p),M.y=U?A[1]:Ne(A[1],L[1],p),M.h=A[3]+Ge(A[3],L[3])*p;let O=r>=this.length||U?0:kl;if(M.vx=(L[0]-A[0])*O,M.vz=(L[2]-A[2])*O,M.vy=(L[1]-A[1])*O,!i)return M.i=o=f(A,o-2,o+12),M.drifting=M.air=!1,M.boost=M.steer=M.charge=0,null;let q=i[y],et=i[y+1]||q,z=W=>Ne(q[W],et[W],p);return M.i=q[0],M.drifting=!!q[1],M.boost=q[2],M.air=!!q[3],M.steer=z(4),M.charge=q[5],M.lead=z(6),w.roll=z(7),w.pitch=z(8),w.y=z(9),M.drifting&&(M.h-=M.steer*.2),q.slice(Px).map((W,X)=>z(Px+X))},hitsSoFar:()=>s.filter(M=>M.at<=r),film(M,w){let y=Math.hypot(M.vx,M.vz),p=n.aspect<1?1.35:1;u+=Ge(u,M.h)*(1-Math.exp(-7*w)),m+=w*.3;let S=(L,B,U)=>n.position.set(M.x+Math.sin(L)*B*p,M.y+U,M.z+Math.cos(L)*B*p),P=50;_.set(M.x,M.y+.8,M.z);let A=this.shot==="TV"?E(M,y,w):this.shot.toLowerCase();if(A==="roadside")n.position.copy(g),P=Ct(Math.atan(5.5*p/Math.max(4,g.distanceTo(_)))*115,12,62);else if(A==="chase")S(u+Math.PI,7.4,2.7),_.y+=.5,P=62;else if(A==="low")S(u+Math.PI*(x(M)>0?1.2:.8),5,.75),_.x+=Math.sin(M.h)*3,_.z+=Math.cos(M.h)*3,P=66;else if(A==="front")S(u+.35,6.4,1.3),P=56;else if(A==="above")S(u+Math.PI*.85,19,15),P=44;else if(A==="circle")S(m,9.5,2.6),P=52;else{let{yaw:L,up:B,far:U}=this.free,O=Math.cos(B)*U;n.position.set(M.x+Math.sin(L)*O,M.y+.7+Math.sin(B)*U,M.z+Math.cos(L)*O)}["chase","low","front","circle"].includes(A)&&v(M),n.lookAt(_),n.fov=P,n.updateProjectionMatrix()}}}async function Ux(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(d=>s.toBlob(d,"image/png"));if(!h)return"The photo could not be made.";let u=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[u]}))try{return await navigator.share({files:[u]}),""}catch(d){if(d.name==="AbortError")return""}let m=document.createElement("a");return m.href=URL.createObjectURL(h),m.download=e,m.click(),setTimeout(()=>URL.revokeObjectURL(m.href),1e4),"Photo saved to your downloads."}var ea={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},Fx=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,Ox=()=>Object.fromEntries(Object.entries(ea).map(([n,[,t]])=>[n,[...t]])),Ti=Ox();{let n=vt.get("keys");n&&Object.keys(ea).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>Fx.test(e)))&&(Ti=Object.fromEntries(Object.keys(ea).map(t=>[t,n[t].slice(0,2)])))}var ju=n=>Object.keys(Ti).find(t=>Ti[t].includes(n));function Bx(n,t){if(!Fx.test(t))return!1;let e=Ti[n][0],i=ju(t);return i===n?Ti[n].sort((s,r)=>(r===t)-(s===t)):(i&&(Ti[i]=Ti[i].filter(s=>s!==t),Ti[i].length||(Ti[i]=[e])),Ti[n][0]=t),vt.set("keys",Ti),!0}function zx(){Ti=Ox(),vt.drop(n=>n==="keys")}var kx=null,Hx=async()=>{try{kx=await navigator.keyboard?.getLayoutMap?.()}catch{}},Ap={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},xw=n=>(!Ap[n]||Ap[n].length===1&&!n.startsWith("Arrow"))&&kx?.get(n)?.toUpperCase()||Ap[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),Zi=n=>[...new Set(Ti[n].map(xw))];var Vx="BOOTSPRINT1.",qr=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,Qu=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},na=(n,t,e=()=>!1)=>{let i={...Qu(n)};for(let[s,r]of Object.entries(Qu(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&qr(r)&&(i[s]=qr(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},Rp=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),tf={tour:na,stats:na,eventWins:na,cups:(n,t)=>na(n,t,()=>!0),events:(n,t)=>na(n,t,e=>e.startsWith("trial")),"events-isles":(n,t)=>na(n,t,e=>e.startsWith("trial")),wheels:(n,t)=>Rp(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),"wheels-isles":(n,t)=>Rp(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),badges:(n,t)=>Rp(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!qr(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of["rank","jump","jump-isles",...[0,1,2].flatMap(t=>["trap"+t,"trap-isles"+t])])tf[n]=(t,e)=>qr(e)?qr(t)?Math.max(t,e):e:t;var _w=new RegExp(`^(?:${Ol})$`);async function Wx(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var Gx=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},yw=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function Xx(){let n={best:{}};for(let e in tf){let i=vt.get(e);i!==null&&(n[e]=i)}for(let e of vt.names())if(e.startsWith("best4.")&&!e.includes("practice")){let i=vt.get(e);qr(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return Vx+(typeof CompressionStream=="function"?"z"+Gx(await Wx(t,new CompressionStream("deflate-raw"))):"p"+Gx(t))}async function $x(n){let t=new RegExp(`${Vx.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=yw(t[2]);if(t[1]==="z"&&(s=await Wx(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=Qu(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}for(let s in tf)if(e[s]!==void 0&&e[s]!==null){let r=tf[s](vt.get(s),e[s]);r!=null&&vt.set(s,r)}let i=0;for(let[s,r]of Object.entries(Qu(e.best)).slice(0,1e3)){if(!_w.test(s)||!Array.isArray(r)||!r.every(qr)||r[0]<20||r.length>8)continue;let o=vt.get("best4."+s);o&&o.time<=r[0]||(vt.set("best4."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var oi=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),Yx=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Zn=()=>Yx(new Date),vw=()=>{let n=new Date;return n.setDate(n.getDate()-1),Yx(n)};function Cp(){let n=vt.get("streak");return n&&(n.day===Zn()||n.day===vw())?n.n|0:0}function Zx(){let n=vt.get("streak");if(n?.day===Zn())return n.n|0;let t=Cp()+1;return vt.set("streak",{day:Zn(),n:t}),t}function Jx(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function Kx(n){let t=new RegExp(`^#race=(${Ol}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function Ip(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function jx(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var ia={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},qx=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function Qx({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:u}){let m=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":""}`:" practice",d=[`\u{1F525} ${qx(l,"drift boost")}`,c?`\u{1F4A5} ${qx(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+m,`${i} ${e}`,`${ia[r||""]} ${oi(s)}, ${o} place`,a.map(g=>ia[g]).join(""),d.join("  "),u&&`Beat my time: ${u}`].filter(Boolean).join(`
`)}var n_=n=>{let t=vt.get(n);return t&&typeof t=="object"?t:{}},sa=n_("stats"),nf=n_("goals"),ra=!1;function sf(){let n=Zn();return nf.day!==n&&(nf={day:n,n:{},done:[]}),nf}function gn(n,t=1){let e=sf();sa[n]=(sa[n]||0)+t,e.n[n]=(e.n[n]||0)+t,ra=!0}function Hl(n,t){let e=sf();t>(sa[n]||0)&&(sa[n]=t,ra=!0),t>(e.n[n]||0)&&(e.n[n]=t,ra=!0)}function ks(){!ra||ks.off||(ra=!1,vt.set("stats",sa),vt.set("goals",nf))}function Pp(){ra=!1,ks.off=!0}var Qe=n=>sa[n]||0,mr=n=>n===1?"":"s",t_=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${mr(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${mr(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${mr(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${mr(n)}`,[1,2]],["km",n=>`Drive ${n} km`,[6,9,15]],["roamKm",n=>`Drive ${n} km in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${mr(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${mr(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${mr(n)} in free roam events`,[1,2]],...Object.entries(qe).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${mr(e)} in ${t.label}`,[1,2]])];function rf(){let n=sf(),t=mn(kn("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[i,s,r]=t_[Math.floor(t()*t_.length)];e.some(o=>o[0]===i)||e.push([i,s,r[Math.floor(t()*r.length)]])}return e.map(([i,s,r],o)=>({text:s(r),n:r,have:Math.min(r,n.n[i]||0),done:n.done.includes(o)}))}function Lp(){let n=rf().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)sf().done.push(t.i),gn("stars");return n.length&&ks(),n}var Yr=()=>Math.floor(Qe("stars")),Mw=()=>(vt.get("wheels")?.length||0)+(vt.get("wheels-isles")?.length||0),ef=(n,t=1)=>Object.entries(Wr()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,e_=()=>Object.values($r()).filter(n=>n===1).length,Sw=[["\u{1F3C1}","First Finish","Finish a race",()=>Qe("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>Qe("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>Qe("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>Qe("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>Qe("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>Qe("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>Qe("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>Qe("passed"),100],["\u{1F680}","Flat Out","Reach 285 km/h",()=>Qe("top"),285],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>Qe("clean"),10],["\u{1F6E3}\uFE0F","Road Trip","Drive 500 km",()=>Qe("km"),500],["\u{1F949}","Medal Wall",`Win a medal on all ${si.length} tracks`,()=>ef(""),si.length],["\u{1F947}","Golden",`Win gold on all ${si.length} tracks`,()=>ef("",3),si.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>ef("s$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>ef("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",e_,1],["\u{1F451}","Clean Sweep",`Win all ${ri.length} cups`,e_,ri.length],["\u{1F6DE}","Explorer","Find all 48 gold wheels in the open maps",Mw,48],["\u{1F5FA}\uFE0F","Open Road","Win a medal in all 20 events in the open maps",()=>Object.keys(vt.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>Qe("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>Qe("stars"),30]],of=()=>Sw.map(([n,t,e,i,s])=>({icon:n,name:t,how:e,n:s,have:Math.min(s,i()),won:i()>=s}));function Dp(){let n=vt.get("badges")||[],t=of().filter(e=>e.won&&!n.includes(e.name));return t.length&&vt.set("badges",[...n,...t.map(e=>e.name)]),t}function i_(){vt.drop(e=>/^best4\.practice-/.test(e));let n=new Date;n.setDate(n.getDate()-14);let t=n.toISOString().slice(0,10);for(let e of vt.names())if(/^best4\.\d{4}-/.test(e)&&e.slice(6)<t){let i=vt.get(e);i?.path&&vt.set(e,{time:i.time,splits:i.splits})}}var bw={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},Gl=[56,20,56],s_={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},Ew=s_.rain.drops,ww=120,Np=30,Up=1400;function r_(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(X,Y)=>{let F=Math.random()*Math.PI*2,Q=4+Math.random()*7;i.set([Math.cos(F)*Q,Math.sin(F)*Q*.65,Y],X*3)};for(let X=0;X<70;X++)r(X,-5-Math.random()*40);let o=new xe;o.setAttribute("position",new je(s,3));let a=new er({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new Cr(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:ww},()=>{let X=new Ui(new Mi({map:Us(),transparent:!0,depthWrite:!1}));return X.visible=!1,n.add(X),{m:X,life:0,max:1,v:new G,grow:0,alpha:1}}),h=new bi(.38,1);h.rotateX(-Math.PI/2);let u=new Ts(h,new Ae({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Up);u.frustumCulled=!1,u.count=0,n.add(u);let m=[null,null],d=new an,g=new G,_=new Float32Array(Np*6),f=new xe;f.setAttribute("position",new je(_,3));let x=new Cr(f,new er({color:new wt(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:qn}));x.frustumCulled=!1,n.add(x);let v=Array.from({length:Np},()=>({p:new G,v:new G,life:0})),E=0,M=0,w=0,y=420,p=Float32Array.from({length:y*4},()=>Math.random()),S=new Float32Array(y*3),P=new xe;P.setAttribute("position",new je(S,3));let A=new As({map:Us(),transparent:!0,depthWrite:!1,opacity:.85}),L=new nr(P,A);L.frustumCulled=!1,L.visible=!1,n.add(L);let B=null,U=0,O=new Float32Array(Ew*6),q=new xe;q.setAttribute("position",new je(O,3));let et=new Cr(q,new er({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));et.frustumCulled=!1,et.visible=!1,n.add(et);let z=null,W=(X,Y)=>(X%Y+Y)%Y;return{air(X){if(z=s_[X]||null,z&&et.material.color.set(z.color).multiplyScalar(z.bright),B=bw[X]||null,!B)return;let[Y,F,,,Q,ct]=B;A.color.set(Y).multiplyScalar(ct?2:1),A.size=F*2,A.blending=ct?qn:cr,A.needsUpdate=!0,P.setDrawRange(0,Q)},drift(X,Y,F,Q){if(et.visible=!!z&&F,U+=X,et.visible){let{box:pt,up:It,speed:ne,drift:kt,tail:Kt}=z,re=Math.floor(z.drops*(Q?.4:1)),ut=[Y.x,Y.y+It,Y.z];q.setDrawRange(0,re*2);for(let At=0;At<re;At++){let Z=p[At*2%p.length],ot=p[(At*2+1)%p.length],tt=p[At*3%p.length],dt=ne*(1+Z*.32),lt=[Z*97*pt[0]/44+U*kt[0],ot*61*pt[1]/22-U*dt,tt*83*pt[2]/44+U*kt[1]];for(let bt=0;bt<3;bt++)lt[bt]=ut[bt]+W(lt[bt]-ut[bt],pt[bt])-pt[bt]/2;O.set([lt[0],lt[1],lt[2],lt[0]+Kt[0],lt[1]+Kt[1],lt[2]+Kt[2]],At*6)}q.attributes.position.needsUpdate=!0}if(L.visible=!!B&&F,!L.visible)return;let[,,ct,K,gt,,ft=0]=B,Et=[Y.x,Y.y+2,Y.z];for(let pt=0;pt<gt;pt++){let It=p[pt*4],ne=p[pt*4+1],kt=p[pt*4+2],Kt=.7+p[pt*4+3]*.6,re=[It*Gl[0]+U*ft*Kt+Math.sin(U*Kt+It*40)*K,ne*Gl[1]-U*ct*Kt,kt*Gl[2]+Math.cos(U*Kt*.8+kt*40)*K];for(let ut=0;ut<3;ut++)S[pt*3+ut]=Et[ut]+W(re[ut]-Et[ut],Gl[ut])-Gl[ut]/2}P.attributes.position.needsUpdate=!0},puff(X,Y,F,Q,ct=0,K=1,gt=0,ft=.7,Et=2,pt=.6,It=.65){let ne=c[E++%c.length];ne.m.position.set(X,Y,F),ne.m.scale.setScalar(pt),ne.m.material.color.set(Q),ne.m.visible=!0,ne.v.set(ct,K,gt),ne.life=ne.max=ft,ne.grow=Et,ne.alpha=It},mark(X,Y,F,Q){g.set(Y,F+.06,Q);let ct=m[X];if(!ct||ct.distanceTo(g)>6){m[X]=g.clone();return}let K=ct.distanceTo(g);K<.7||(d.position.copy(ct).lerp(g,.5),d.lookAt(g),d.scale.set(1,1,K*1.05),d.updateMatrix(),u.setMatrixAt(M++%Up,d.matrix),u.count=Math.min(M,Up),u.instanceMatrix.needsUpdate=!0,ct.copy(g))},lift(){m[0]=m[1]=null},spark(X,Y,F,Q,ct){let K=v[w++%Np];K.p.set(X,Y,F),K.v.set(Q+(Math.random()-.5)*9,2+Math.random()*5,ct+(Math.random()-.5)*9),K.life=.25+Math.random()*.3},clear(){c.forEach(X=>{X.life=0,X.m.visible=!1}),v.forEach(X=>X.life=0),M=u.count=0,this.lift()},streak(X,Y,F){if(a.opacity=F,l.visible=F>.01,!!l.visible){for(let Q=0;Q<70;Q++){i[Q*3+2]+=Y*X*1.4,i[Q*3+2]>-3&&r(Q,-35-Math.random()*10);let ct=i[Q*3],K=i[Q*3+1],gt=i[Q*3+2];s.set([ct,K,gt,ct,K,gt-Y*.06],Q*6)}o.attributes.position.needsUpdate=!0}},update(X){for(let Y of c)Y.life<=0||(Y.life-=X,Y.m.position.addScaledVector(Y.v,X),Y.m.scale.addScalar(Y.grow*X),Y.m.material.opacity=Math.max(0,Y.life/Y.max)*Y.alpha,Y.m.visible=Y.life>0);v.forEach((Y,F)=>{Y.life>0&&(Y.life-=X,Y.v.y-=22*X,Y.p.addScaledVector(Y.v,X));let Q=Y.life>0?.025:0;_.set([Y.p.x,Y.p.y,Y.p.z,Y.p.x-Y.v.x*Q,Y.p.y-Y.v.y*Q,Y.p.z-Y.v.z*Q],F*6)}),f.attributes.position.needsUpdate=!0}}}function o_(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,u=(d,g,_,f)=>{t.save(),t.translate(d,g),t.rotate(-_),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+f.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function m(d,g,_){let f=E=>i/2-(E-d.x)*h,x=E=>s/2-(E-d.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(f(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[E,M]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=E,t.strokeStyle=M;for(let w of c.roads)t.beginPath(),w.forEach(([y,p],S)=>S?t.lineTo(f(y),x(p)):t.moveTo(f(y),x(p))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(f(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let E of c.events.events){let M=f(E.px??E.x),w=x(E.pz??E.z);if(t.lineWidth=2.4,E.kind==="trial"&&M>-5&&M<i+5&&w>-5&&w<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(M,w,5,0,Math.PI*2),t.stroke()),E.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let y=0;y<=8;y++){let p=E.from+(E.to-E.from)*y/8;t.lineTo(f(Math.sin(p)*E.r),x(Math.cos(p)*E.r))}t.stroke()}}let v=c.events.target;v&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Ct(f(v.x),7,i-7),Ct(x(v.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let E of c.wheels)if(!c.found.has(E.n)){let M=Ct(f(E.x),5,i-5),w=Ct(x(E.z),5,s-5),y=M===f(E.x)&&w===x(E.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(M,w,y?3.6:2,0,Math.PI*2),t.fill()}for(let E of _)t.fillStyle="#"+E.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Ct(f(E.x),7,i-7),Ct(x(E.z),7,s-7),5,0,Math.PI*2),t.fill(),t.stroke();u(i/2,s/2,d.h,g)}return{load(d){if(c=d.roam?d:null,c)return;let g=d.S.slice(d.start,d.finish).map(S=>S.pos),_=g.map(S=>S.x),f=g.map(S=>S.z),x=Math.min(..._),v=Math.max(..._),E=Math.min(...f),M=Math.max(...f),w=Math.min((i-r*2)/Math.max(1,v-x),(s-r*2)/Math.max(1,M-E));a=S=>i/2-(S.x-(x+v)/2)*w,l=S=>s/2-(S.z-(E+M)/2)*w;let y=e.getContext("2d");y.setTransform(o,0,0,o,0,0),y.clearRect(0,0,i,s),y.lineJoin=y.lineCap="round";for(let[S,P]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])y.lineWidth=S,y.strokeStyle=P,y.beginPath(),g.forEach((A,L)=>L?y.lineTo(a(A),l(A)):y.moveTo(a(A),l(A))),y.stroke();let p=g.at(-1);y.fillStyle="#ffd21f",y.fillRect(a(p)-5,l(p)-3,10,6)},draw(d,g,_){if(c)return m(d,_,g);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let f of g)t.beginPath(),t.arc(a(f),l(f),4.5,0,Math.PI*2),t.fillStyle="#"+f.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();u(a(d),l(d),d.h,_)}}}var ke,Ai,Jl,Wl,Xl,$l,Fp,Op,Bp,ql,zp,kp,Hp,Gp,Vp,Yl,Zl,af,mi={muted:!!vt.get("muted"),volume:Ct(vt.get("volume")??.7,0,1)};function lf(n){Object.assign(mi,n),vt.set("muted",mi.muted),vt.set("volume",mi.volume),Ai&&(Ai.gain.value=mi.muted?0:mi.volume*1.4)}var Fn=(n,t,...e)=>{let i=n==="gain"?ke.createGain():ke.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},Vl=()=>{let n=ke.createBufferSource();return n.buffer=Jl,n.loop=!0,n.start(),n};function Wp(){if(ke)return void(ke.state==="suspended"&&ke.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;ke=new n,Ai=Fn("gain",{}),Ai.connect(ke.destination),lf({}),$l=Fn("lowpass",{frequency:600}),Fp=Fn("gain",{gain:0}),$l.connect(Fp).connect(Ai),Wl=ke.createOscillator(),Wl.type="sawtooth",Wl.connect($l),Wl.start(),Xl=ke.createOscillator(),Xl.type="square";let t=Fn("gain",{gain:.35});Xl.connect(t).connect($l),Xl.start(),Yl=ke.createOscillator(),Yl.type="sawtooth",Zl=Fn("gain",{gain:0}),af=ke.createStereoPanner?.(),Yl.connect(Fn("lowpass",{frequency:900})).connect(Zl),(af?Zl.connect(af):Zl).connect(Ai),Yl.start(),Jl=ke.createBuffer(1,ke.sampleRate,ke.sampleRate);let e=Jl.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;Op=Fn("bandpass",{frequency:1250,Q:14}),Bp=Fn("bandpass",{frequency:2100,Q:18}),ql=Fn("gain",{gain:0}),Vl().connect(Op).connect(ql),Vl().connect(Bp).connect(ql),ql.connect(Ai),zp=Fn("gain",{gain:0}),Vl().connect(Fn("highpass",{frequency:2600})).connect(zp).connect(Ai),Hp=Fn("bandpass",{frequency:500,Q:.7}),kp=Fn("gain",{gain:0}),Vl().connect(Hp).connect(kp).connect(Ai),Vp=Fn("bandpass",{frequency:2400,Q:.4}),Gp=Fn("gain",{gain:0}),Vl().connect(Vp).connect(Gp).connect(Ai)}var a_=()=>({ac:ke,master:Ai,noise:Jl,silent:mi.muted||!mi.volume});function Sn(n,t=.15,e=.08){if(!ke||mi.muted)return;let i=ke.createOscillator(),s=Fn("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,ke.currentTime),s.gain.exponentialRampToValueAtTime(.001,ke.currentTime+t),i.connect(s).connect(Ai),i.start(),i.stop(ke.currentTime+t)}function l_(){if(!ke||mi.muted)return;let n=ke.currentTime,t=ke.createBufferSource(),e=Fn("bandpass",{Q:1.3}),i=Fn("gain",{gain:0});t.buffer=Jl,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Ai),t.start(n),t.stop(n+.95)}function cf(n,t=99,e=0,i=0,s=0){if(!ke)return;let r=ke.currentTime,{gear:o,rpm:a}=Bu(i*3.6);Yl.frequency.setTargetAtTime((50+a*128+o*6)*Ct(1+s/160,.75,1.3),r,.05),Zl.gain.setTargetAtTime(n?.085*Ct(1-t/38,0,1)**2:0,r,.06),af?.pan.setTargetAtTime(Ct(e,-1,1)*.8,r,.06)}function c_(n,t){ke&&(Vp.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,ke.currentTime,.1),Gp.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,ke.currentTime,.15))}function hf(n,t=0,e=0,i=!1,s=!1){if(!ke)return;n||cf(!1);let r=ke.currentTime,o=(h,u,m=.04)=>h.setTargetAtTime(u,r,m),{gear:a,rpm:l}=Bu(t*3.6),c=42+l*118+a*6+(i?22:0);o(Wl.frequency,c),o(Xl.frequency,c*.5),o($l.frequency,380+l*900),o(Fp.gain,n?.04+l*.02:0),o(Op.frequency,1150+e*250+Math.random()*120),o(Bp.frequency,2e3+Math.random()*220),o(ql.gain,n?e*.5:0,.05),o(zp.gain,n&&s?.07:0,.02),o(Hp.frequency,400+t*10),o(kp.gain,n?i?.09:t*6e-4:0,.08)}var Kl=[0,2,3,5,7,8,10],h_=[0,2,4,5,7,9,11],u_=[0,2,3,5,7,9,10],uf={woods:{bpm:124,key:45,scale:Kl,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:u_,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:Kl,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:h_,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:Kl,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:h_,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:Kl,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:u_,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:Kl,chords:[0,6,3,4],warm:1,swing:.12}},Tw=n=>440*2**((n-69)/12);function qp(n,t,e){let i=(f,x)=>{let v=n.createGain();return v.gain.value=f,x&&v.connect(x),v},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(f,x,v,E,M,w,y,p=0,S=0,P=.006)=>{let A=n.createOscillator(),L=n.createBiquadFilter(),B=i(0);if(A.type=f,A.frequency.value=x,A.detune.value=S,L.type="lowpass",L.Q.value=1.2,L.frequency.automationRate="k-rate",L.frequency.setValueAtTime(w,v),L.frequency.exponentialRampToValueAtTime(Math.max(90,w*.35),v+E),B.gain.setValueAtTime(1e-4,v),B.gain.linearRampToValueAtTime(M,v+P),B.gain.setValueAtTime(M,v+Math.max(P,E*.55)),B.gain.exponentialRampToValueAtTime(1e-4,v+E),A.connect(L).connect(B).connect(y),p){let U=i(p,a);B.connect(U)}A.start(v),A.stop(v+E+.02)},u=(f,x,v,E,M)=>{let w=n.createBufferSource(),y=n.createBiquadFilter(),p=i(0);w.buffer=e,y.type=E,y.frequency.value=M,p.gain.setValueAtTime(v,f),p.gain.exponentialRampToValueAtTime(1e-4,f+x),w.connect(y).connect(p).connect(o),w.start(f,f*7.3%.5),w.stop(f+x+.02)},m=(f,x)=>{let v=n.createOscillator(),E=i(0);v.frequency.setValueAtTime(150,f),v.frequency.exponentialRampToValueAtTime(46,f+.11),E.gain.setValueAtTime(x,f),E.gain.exponentialRampToValueAtTime(1e-4,f+.24),v.connect(E).connect(o),v.start(f),v.stop(f+.26),r.gain.setValueAtTime(.5,f),r.gain.linearRampToValueAtTime(1,f+.2)},d=null,g="";function _(f){let x=mn(kn("tune "+f)),v=()=>{let w=2+Math.floor(x()*4);return Array.from({length:16},(y,p)=>x()>(p%4===0?.85:p%2===0?.5:.14)?null:(w=Ct(w+Math.floor(x()*5)-2,0,9),w))},[E,M]=[v(),v()];d=[E,E,M,E],g=f,d.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(f,x,v,E,M){E!==g&&_(E);let w=uf[v]||uf.woods,y=60/w.bpm,p=f%16,S=Math.floor(f/16),P=w.chords[S%4];a.delayTime.setValueAtTime(y*.75,x),p%2&&(x+=w.swing*y/4);let A=(U,O=0)=>Tw(w.key+12*O+w.scale[(U%7+7)%7]+12*Math.floor(U/7)),L=[0,2,4,5,7,9,11];if(p===0)for(let U of[0,2,4])for(let O of[-7,7])h("sawtooth",A(P+U,1),x,y*3.95,.022,620*w.warm+M*700,r,0,O,.12);(M>.1||p%2===0)&&h("square",A(P+[0,2,4,7][d.picks[p]],2),x,y*.3,M>.1?.024:.016,(900+M*1500)*w.warm,r,.5),M>.1&&(p%2===0&&h("sawtooth",A(P,p%8===6?1:0),x,y*.42,.1,340+M*260,r),u(x,p%4===2?.09:.03,p%4===2?.05:.022,"highpass",8200)),M>.3&&(p%4===0&&m(x,.42),p%8===4&&(u(x,.15,.12,"bandpass",1900),u(x,.06,.06,"highpass",4200)),S%4===3&&p>12&&u(x,.08,.04+(p-12)*.02,"bandpass",1500));let B=d[S%4][p];if(M>.6&&B!==null&&S%8<4+(M>.85?4:0)){let U=A(P+L[B%7]%7+(B>6?7:0),2);h("triangle",U,x,y*.85,.06,2600,s,.45),h("sawtooth",U,x,y*.7,.014,1900*w.warm,s,.3,6)}},beat:f=>60/(uf[f]||uf.woods).bpm/4}}var Zr={volume:Ct(vt.get("music")??.5,0,1)},ff=null,df=null,oa=null,Xp=0,aa=0,$p={place:"woods",seed:"",heat:0,muffled:!1};function Yp(n){Zr.volume=Ct(n,0,1),vt.set("music",Zr.volume),df&&(df.gain.value=Zr.volume*1.1)}function f_(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=a_();if(s){if(ff||(oa=s.createBiquadFilter(),oa.type="lowpass",oa.frequency.value=12e3,df=s.createGain(),oa.connect(df).connect(r),ff=qp(s,oa,o),Yp(Zr.volume)),$p.muffled!==i&&oa.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),$p.place!==n&&(Xp=Math.ceil(Xp/16)*16),$p={place:n,seed:t,heat:e,muffled:i},a||!Zr.volume||document.hidden||s.state!=="running"){aa=0;return}for(aa<s.currentTime&&(aa=s.currentTime+.05);aa<s.currentTime+.2;)ff.step(Xp++,aa,n,t,e),aa+=ff.beat(n)}}function d_(n){let t=vt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${Zi("gas").join(" or ")} just before GO`,drift:`Tap ${Zi("drift")[0]}${l?` or ${Zi("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${Zi("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,k("#tip").textContent=o?i[o]:"",k("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:u}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&u&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,vt.set("learned2",t))},hide:()=>r("")}}function p_(n,t){let e={};return function(){let s=[...navigator.getGamepads?.()||[]].find(Boolean);if(!s)return!1;let r=l=>(s.buttons[l]?.value||0)>.3,o=s.axes[0]||0,a={gas:r(7)||r(0),brake:r(6)||r(1),drift:r(2),left:r(14),right:r(15),axis:Math.abs(o)<.14?0:-Math.sign(o)*Math.min(1,(Math.abs(o)-.14)/.72)**1.25};a.axis!==(e.axis||0)&&(n.axis=a.axis,e.axis=a.axis),delete a.axis;for(let l in a)a[l]!==!!e[l]&&(n[l]=a[l],e[l]=a[l]);for(let[l,c]of[["ok",0],["reset",3],["nitro",4],["nitro",5],["pause",9]])r(c)&&!e[c]&&t(l),e[c]=r(c);return!0}}var la={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Aw=new Dr(-1,1,1,-1,0,1),Zp=class extends xe{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}},Rw=new Zp,gr=class{constructor(t){this._mesh=new ae(Rw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Aw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var pf=class extends Ri{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Dn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ns.clone(t.uniforms),this.material=new Dn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new gr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var jl=class extends Ri{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},mf=class extends Ri{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var gf=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new mt);this._width=i.width,this._height=i.height,e=new dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new pf(la),this.copyPass.material.blending=Is,this.timer=new ul}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}jl!==void 0&&(o instanceof jl?i=!0:o instanceof mf&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new mt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var xf=class extends Ri{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new wt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var m_={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ca=class n extends Ri{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new mt(t.x,t.y):new mt(256,256),this.clearColor=new wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new dn(r,o,{type:An,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new dn(r,o,{type:An,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let m=new dn(r,o,{type:An,depthBuffer:!1});m.texture.name="UnrealBloomPass.v"+h,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}let a=m_;this.highPassUniforms=Ns.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new mt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ns.clone(la.uniforms),this.blendMaterial=new Dn({uniforms:this.copyUniforms,vertexShader:la.vertexShader,fragmentShader:la.fragmentShader,premultipliedAlpha:!0,blending:qn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new wt,this._oldClearAlpha=1,this._basic=new Ae,this._fsQuad=new gr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new mt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Dn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new mt(.5,.5)},direction:{value:new mt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};ca.BlurDirectionX=new mt(1,0);ca.BlurDirectionY=new mt(0,1);var Ql={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var _f=class extends Ri{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ns.clone(Ql.uniforms),this.material=new Ho({name:Ql.name,uniforms:this.uniforms,vertexShader:Ql.vertexShader,fragmentShader:Ql.fragmentShader}),this._fsQuad=new gr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ee.getTransfer(this._outputColorSpace)===Ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===dl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ml?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var yf={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},Jr=["shadows","glow","shake","particles"];function g_(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function x_({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=f=>({level:f,...yf[f],shake:s}),o=vt.get("gfx"),a=o&&yf[o.level]&&Jr.every(f=>typeof o[f]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(Jr.map(f=>[f,o[f]]))}:r(g_()),h=null,u=null,m=null;function d(){u=new gf(n,new dn(1,1,{type:An,samples:4}));let f=new ca(new mt(256,256),.55,.4,1.75),x=f.materialHighPassFilter;x.fragmentShader=x.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),x.fragmentShader=x.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),u.addPass(new xf(t,e)),u.addPass(f),u.addPass(new _f)}function g(){let f=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(f),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!u&&d(),u&&(u.setPixelRatio(f),u.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",g),g();let _=()=>{l=!0,vt.set("gfx",Object.fromEntries(["level",...Jr].map(f=>[f,c[f]])))};return{settings:c,watch(f){h=f,f(c)},get chosen(){return l},get match(){return Jr.every(f=>f==="shake"||c[f]===yf[c.level][f])?c.level:""},pick(f){Object.assign(c,yf[f],{level:f}),_(),g()},toggle(f,x){c[f]=x,_(),g()},automatic(){l=!1,vt.set("gfx",null),Object.assign(c,r(g_())),g()},slow(){let f={high:"medium",medium:"low"}[c.level];l||!f||(Object.assign(c,r(f)),g())},reflections(f){let x=new Rr,[v,E,M]=f.sky.map(O=>new wt(O)),w=new wt(f.ground),y=new wt,p=new zn(20,32,24),S=p.attributes.position,P=[];for(let O=0;O<S.count;O++){let q=S.getY(O)/20;q<0?y.copy(w).multiplyScalar(.45):q<.25?y.lerpColors(M,E,q*4):y.lerpColors(E,v,Math.min(1,(q-.25)*2)),P.push(y.r,y.g,y.b)}p.setAttribute("color",new Xt(P,3)),x.add(new ae(p,new Ae({vertexColors:!0,side:Tn})));let A=(O,q)=>new Ae({color:new wt(O).multiplyScalar(q)}),L=new ae(new zn(2.6,12,8),A(f.sun,6));L.position.set(8,6,16),x.add(L);for(let O of[-12,12]){let q=new ae(new pn(.5,1.6,22),A(16777215,2));q.position.set(O,9,0),x.add(q)}let B=new Yo(n),U=B.fromScene(x,.02);return B.dispose(),x.traverse(O=>{O.geometry?.dispose(),O.material?.dispose()}),m?.dispose(),m=U,m.texture},render(){c.glow?u.render():n.render(t,e)}}}var Ve={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},Jp={roll:[95,11],pitch:[120,13],heave:[190,13]},qs;try{qs=new Iu({canvas:k("#game"),antialias:!0})}catch(n){throw k("#nogl").hidden=!1,n}qs.shadowMap.enabled=!0;qs.shadowMap.type=Nr;qs.toneMapping=Fr;qs.toneMappingExposure=1;Os.anisotropy=qs.capabilities.getMaxAnisotropy();var Bn=new Rr,we=new jn(62,1,.5,1600),im=new al(14478591,5591103,2.3);Bn.add(im);Bn.add(new hl(16765600,.35));var Ji=new cl(16763024,3.3);Object.assign(Ji.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});Ji.shadow.bias=-4e-4;Ji.shadow.normalBias=.03;Ji.shadow.radius=1.5;Bn.add(Ji,Ji.target);var un=x_({renderer:qs,scene:Bn,camera:we,sun:Ji}),In=matchMedia("(prefers-reduced-motion: reduce)").matches,I_=o_(k("#map")),Iw=ox(k("#tach")),Ki=gs[vt.get("car")]&&Sp(vt.get("car"))?vt.get("car"):"Comet",xn=pr(16777215,!1,Ki);xn.rotation.order="YXZ";var P_=pr(16777215,!0);Bn.add(xn,P_);var Se=Mx(Bn),Ye=r_(Bn,we),zi={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779},sm={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},rm=n=>ri.find(t=>t.prize===n),L_=n=>!rm(n)||$r()[rm(n).name]===1,$s=zi[vt.get("paint")]&&L_(vt.get("paint"))?vt.get("paint"):"White";xn.userData.skin.color.set(zi[$s]);var Ze={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},om=1/3,li=matchMedia("(pointer: coarse)").matches,_r=d_(li),Pw=n=>{li&&!In&&navigator.vibrate?.(n)},ys=vt.get("auto")??li,Tf=vt.get("help")??!0,Xs=vt.get("brakeDrift")??!0,Ii=Kx(location.hash),nt=null,Gt="menu",hc={boosts:0,crashes:0},b,to,oc,Ci,Pe=0,He=0,Kr=0,Af=0,am=0,_s=0,ha=null,Rf=new G,On={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},ua=0,nc=0,ic=0,bf=0,Kp=0,__=0,Gs=0,sc=0,rc=0,ac=0,y_=0,D_=!1,ce=null,uc=null,jr=new Map,Lw=hx(Bn,we,k("#tags")),lc=()=>ce?[]:Se,_a=()=>ce?[...ce.peers.values()].filter(n=>n.p&&n.k===nt.id):[],lm=0,gi=(n,t=1.4)=>{k("#msg").textContent=n,am=t},mc=n=>"best4."+n;vt.drop(n=>/^best[23]?\./.test(n));var N_=[-1.05,1.05];function gm(n){if(nt?.id===n)return;nt=n.startsWith("roam")?lx(Bn,nt,n,e=>Ye.air(e)):sx(Bn,n,nt),Ye.air({rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"}[nt.biome.storm]||nt.biome.air),nt.roam||Sx(Se,nt);for(let e of Se)e.car.visible=!nt.roam&&!ce;document.body.classList.toggle("roam",!!nt.roam),I_.load(nt),Ji.color.set(nt.biome.light),im.color.set(nt.biome.fill[0]),im.groundColor.set(nt.biome.fill[1]),Ji.intensity=3.3*(nt.biome.dim||1);let t=uc=un.reflections(nt.biome);for(let e of jr.values())bm(e,t);for(let e of[xn,...Se.map(i=>i.car)])for(let i of e.userData.shiny)i.envMap=t,i.envMapIntensity=.95,i.needsUpdate=!0;Hr.envMap=t,Hr.needsUpdate=!0,nt.wet&&(nt.wet.envMap=t,nt.wet.envMapIntensity=.8),U_(un.settings)}function U_({detail:n}){nt&&(nt.extra.visible=n);for(let t of[xn,...Se.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}un.watch(U_);function gc(n){let t=nt.S[n];b={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in On)On[e]=0;ac=0,Rf.set(b.x-t.t.x*9,b.y+4.2,b.z-t.t.z*9),Gs=b.h,sc=0,ua=b.y,nc=ic=bf=0}var Ie=null,Df=Cx(Bn),ai=null;function Dw(){let n=Ii?.id===nt.id?Ii.ghost:null,t=Object.keys(gs)[n?.car],e=Object.keys(zi)[n?.paint];ai&&(Bn.remove(ai.car),ai=null);let i=t&&e&&yp(n.run,Ii.time,nt);i&&(ai={path:i,colour:e,car:pr(zi[e],!0,t)},Bn.add(ai.car))}function Hn(n){Wp(),gm(n),Ie&&n!==Zu(Ie)&&(Ie=null);for(let t of Se)t.form=Ie?Ex(Ie,t):1;Df.hide(),Dw(),Ff(),um++,Ci=nt.roam?null:vt.get(mc(n)),hc={boosts:0,crashes:0},k("#split").textContent="",to=[],_m=[],ym=[],oc=[],Pe=0,He=nt.roam?0:3,Kr=0,Af=nt.start,ha=null,_s=0,gc(nt.roam?0:nt.start-3),Ye.clear(),nt.roam||qu(Se,nt,0),_c(),yr=0;for(let t of Se)t.car.visible=!nt.roam&&!ce;for(let t of Se)t.ahead=!1;Gt="race",sn(null),k("#where").textContent=nt.roam?"":(Ie?`Race ${Ie.race+1} of ${ri[Ie.k].tracks.length}: `:"")+nt.name+Uf(nt),nt.roam?(nt.moved(),gi("Find the gold wheels",2.2)):gi("3",1),Sn(440)}function F_(n,t,e){let{nitro:i}=b;gc(0),Object.assign(b,{x:n,z:t,h:e,nitro:i}),Gs=e,Rf.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),nt.moved(),Ye.clear()}function Nf(){let{nitro:n,x:t,z:e}=b;if(nt.roam){let i=nt.nearestRoad(t,e);F_(i.x,i.z,i.h)}else gc(Af);b.nitro=n,Sn(220),gi(nt.roam?"Back on the road":"Back to checkpoint")}var Ws=(n,t)=>{b.boost=Math.max(b.boost,n),b.punch=1,t&&gi(t,.9),v_[t]&&gn(v_[t]),l_()},v_={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function xc(){if(!(Gt!=="race"||He>0)){if(b.nitro<om-.001){gi("DRIFT TO FILL NITRO",.7),Sn(150,.08);return}b.nitro=Math.max(0,b.nitro-om),_r.learn("nitro"),Ws(Math.min(2.6,Math.max(0,b.boost)+1.3),"NITRO")}}function vf(n){let t=b.charge;b.drifting=!1,b.charge=0,b.latch=0,!(!n||t<Ve.longDrift)&&(_r.learn("drift"),hc.boosts++,t>2.4?Ws(1.7,"MEGA BOOST"):t>1.7?Ws(1.2,"SUPER BOOST"):Ws(.8,"BOOST"))}function _c(){for(let n of nt.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(nt.S[n.i].t.x,nt.S[n.i].t.z),0)}var yr=0,O_=()=>1+(ce?_a().filter(n=>n.p[6]>b.i).length:Se.filter(n=>n.i>b.i).length),pa=n=>n+(["th","st","nd","rd"][n]||"th");function Nw(){if(ce)return"";let n=Se.filter(i=>i.i>b.i).sort((i,s)=>i.i-s.i)[0],t=n||[...Se].sort((i,s)=>s.i-i.i)[0],e=Math.abs(t.clock-t.times[b.i]).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function jp(n,t,e,[i,s],r){On[t]+=((e-On[n])*i-On[t]*(In?2*Math.sqrt(i):s))*r,On[n]+=On[t]*r}function B_(n,t,e){if(b.y>t+.25||b.air&&b.y+b.vy*n>t){b.air=!0,b.airTime+=n,b.vy-=(nt.biome.gravity||30)*n,b.y=Math.max(t,b.y+b.vy*n);return}if(b.air&&b.airTime>.25){if(un.settings.particles)for(let i=0;i<10;i++)Ye.spark(b.x,b.y+.2,b.z,b.vx*.6,b.vz*.6);Sn(90,.2),_s=.35,On.yV-=Math.min(3.4,-b.vy*.22),On.pitchV+=Math.min(.7,-b.vy*.05),Math.abs(Ge(b.h,e))<.25&&b.airTime>.45&&Ws(.6,"CLEAN LANDING")}b.air=!1,b.airTime=0,b.vy=Ct((t-b.y)/n,-20,15),b.y=t}function z_(n){jp("roll","rollV",Ct(b.latG/42,-1,1)*.085,Jp.roll,n),jp("pitch","pitchV",-Ct(b.longG/36,-1,1)*.065,Jp.pitch,n),jp("y","yV",b.air?.06:-Math.min(.05,Math.abs(b.longG)*.0012),Jp.heave,n)}function Uw(n,t){let e=(r,o,a)=>{b.x+=r*a,b.z+=o*a;let l=b.vx*r+b.vz*o;if(l>=0)return;let c=Math.hypot(b.vx,b.vz);b.vx-=r*l,b.vz-=o*l;let h=Math.hypot(b.vx,b.vz),u=c*(1-Ct((-l-4)/80,0,.35));h>1&&h<u&&(b.vx*=u/h,b.vz*=u/h),(t||c>8)&&(b.h+=Math.sign(Ge(b.h,Math.atan2(h>1?b.vx:o,h>1?b.vz:-r)))*3*n),-l>9&&b.scrape<=0&&(Sn(110,.12),_s=Math.min(.5,-l/40),b.scrape=.25)};for(let r of nt.near(b.x,b.z)){let o=b.x-r.x,a=b.z-r.z,l=Math.hypot(o,a),c=r.r+1.1;l<c&&l>.01&&b.y<2.5&&e(o/l,a/l,c-l)}let i=Math.hypot(b.x,b.z);i>nt.edge&&e(-b.x/i,-b.z/i,i-nt.edge),B_(n,nt.heightAt(b.x,b.z),Math.atan2(b.vx,b.vz)),z_(n);let s=nt.update(b,n);s&&(s.text&&gi(s.text,s.secs),s.more&&ma(s.more),Sn(s.tone,.2),s.medal&&gn("events"),s.fresh&&(s.medal===3&&(yr=1.2),[784,988,1175].forEach((r,o)=>setTimeout(()=>Sn(r,.18),120+o*110)))),b.wrong=0}function k_(n){if(He>0){let W=Ze.gas||ys&&li&&Ze.drift;W&&ha===null&&(ha=He),W||(ha=null);let X=Math.ceil(He);He-=n,Math.ceil(He)<X&&(gi(He>0?String(Math.ceil(He)):"GO",.8),Sn(He>0?440:880,.25),He<=0&&ha!==null&&ha<.7&&(Ws(1.1,"PERFECT START"),_r.learn("start")));return}Pe+=n,b.hurt-=n,b.boost-=n,b.scrape-=n,b.tap-=n,b.punch=Math.max(0,b.punch-n*2.5);let t=Ze.gas||ys&&!Ze.brake;nt.roam&&nt.surface(b);let{S:e,biome:i,roam:s}=nt,r=e[b.i],o=Math.sin(b.h),a=Math.cos(b.h),l=b.vx*o+b.vz*a,c=b.vx*a-b.vz*o,h=Math.hypot(b.vx,b.vz),u=Math.atan2(b.vx,b.vz),m=b.boost>0,d=b.draft>.3,g=gs[Ki],_=Ve.top+g.top+(m?Ve.boostExtra:0)+(d?6:0),f=Ct((Ze.left?1:0)-(Ze.right?1:0)+(Ze.axis||0),-1,1),x=Math.abs(f)>.2?Math.sign(f):0;if(b.steer+=(f-b.steer)*Math.min(1,n*10),b.air)b.yaw=b.steer*.7,b.lead=0,b.h+=b.yaw*n;else{if(!b.drifting&&(Ze.drift||Ze.brake&&Xs||b.tap>0)&&x!==0&&l>Ve.driftFrom&&(b.drifting=!0,b.latch=x,b.kick=.16,b.loose=0,b.charge=0),b.drifting&&(Ze.drift&&x!==0&&(b.latch=x),b.loose=x===b.latch||Ze.drift?0:b.loose+n,l<14?vf(!1):b.loose>(x===-b.latch?.12:.25)&&vf(!0)),b.drifting&&Math.abs(b.steer)>.3){let ft=n*(.6+.4*Math.abs(b.steer)),Et=b.charge;b.charge+=ft,b.nitro=Math.min(1,b.nitro+ft*Ve.fill),Et<Ve.longDrift&&b.charge>=Ve.longDrift&&Sn(990,.09,.05)}let W=b.drifting;t&&(l<-.5?l+=Ve.brake*n:l+=(Ve.accel*g.accel*(1-Ct(l/_,0,1)**2.2)+1)*n),m&&l<_&&(l=Math.min(_,l+30*n)),d&&t&&(l+=7*n),Ze.brake&&(l-=(l>1?W?9:Ve.brake:l>-12?14:0)*n),!t&&!Ze.brake&&(l-=l*.45*n),l>_&&(l-=(l-_)*1.6*n),r.patch&&i.patchName!=="ice"&&!m&&(l-=l*.22*n),s||(l-=(e[Math.min(nt.n,b.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[b.i].t.x*o+e[b.i].t.z*a));let X=r.patch?i.grip*g.loose:Ve.grip*g.grip*(i.slick||1);W&&(X=Math.min(X,Ve.driftGrip));let Y=c*(1-Math.exp(-X*n));if(c-=Y,W){let ft=Math.max(0,l)*Math.tan(Ve.slip),Et=Math.abs(c)-ft;Et>0&&(c=Math.sign(c)*ft,Y+=Math.sign(Y)*Et),l+=Math.abs(Y)*.55}let F=Ct(l/12,-1,1);t&&l>=-.5&&F<.4&&(F=.4);let Q=b.steer*(W?Ve.driftTurn:Ve.turn)*F/(1+Math.max(0,l-24)*.013);if(b.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,W&&(s||(Q+=(e[Math.min(nt.n,b.i+6)].curve*Math.max(0,l)-Q)*Ve.assist),Q-=Math.sign(b.lead)*Math.max(0,Math.abs(b.lead)-.3)*Ve.steady),Tf&&!s&&!W){let ft=e[Math.min(nt.n,b.i+5)].t,Et=Ge(Math.atan2(ft.x,ft.z),b.h);Math.sign(Et)===Math.sign(Q)&&Math.abs(Et)<1.5&&(Q*=Ct(1-(Math.abs(Et)-.22)/.3,0,1))}let ct=Ne(Ve.turnInSlow,Ve.turnInFast,Ct(Math.abs(l)/Ve.top,0,1));b.yaw+=(Q-b.yaw)*(1-Math.exp(-ct*n));let K=b.yaw;W&&b.kick>0&&(K+=b.latch*Ve.kick,b.kick-=n);let gt=Ge(Math.atan2(r.t.x,r.t.z),b.h);!s&&W&&Math.abs(gt)>1.05&&Math.sign(K)===Math.sign(gt)&&(K=b.yaw=0),b.h+=K*n}b.vx=o*l+a*c,b.vz=a*l-o*c,b.x+=b.vx*n,b.z+=b.vz*n;let v=Math.hypot(b.vx,b.vz),E=b.air||He>0?0:Ct((v-h)/n,-45,45),M=b.air||h<3?0:Ct(v*Ge(u,Math.atan2(b.vx,b.vz))/n,-45,45);if(b.longG+=(E-b.longG)*Math.min(1,n*14),b.latG+=(M-b.latG)*Math.min(1,n*14),s)return Uw(n,t);let w=b.i,y=1/0;for(let W=Math.max(0,b.i-8);W<=Math.min(nt.n,b.i+12);W++){let X=(e[W].pos.x-b.x)**2+(e[W].pos.z-b.z)**2;X<y&&(y=X,w=W)}b.i=w;let p=e[w],S=Math.atan2(p.t.x,p.t.z),P=(b.x-p.pos.x)*p.r.x+(b.z-p.pos.z)*p.r.z,A=(b.x-p.pos.x)*p.t.x+(b.z-p.pos.z)*p.t.z,L=fe-.55;if(b.rub=Math.max(0,b.rub-n*.8),Math.abs(P)>L){let W=Math.sign(P),X=P-W*L;b.x-=p.r.x*X,b.z-=p.r.z*X;let Y=b.vx*p.r.x+b.vz*p.r.z;if(Y*W>0){let F=Math.hypot(b.vx,b.vz),Q=Math.abs(Y),ct=b.vx*p.t.x+b.vz*p.t.z,K=Math.sign(ct)||(Math.cos(Ge(b.h,S))<0?-1:1);ct=K*Math.max(Math.abs(ct),F*(1-Ct((Q-4)/80,0,Ve.railHit))),b.rub=Math.min(1,b.rub+n*2.6),ct-=K*Math.max(0,Math.abs(ct)-Ve.railSpeed)*b.rub**1.5*Ve.railDrag*n,b.vx=p.t.x*ct,b.vz=p.t.z*ct;let gt=S+(K<0&&F>12?Math.PI:0),ft=Ge(b.h,gt),Et=W*(Math.sin(b.h)*p.r.x+Math.cos(b.h)*p.r.z)>.05;Q>7&&Et?b.h+=ft*.7:(Et||F<8)&&(t||F>8)&&(b.h+=Math.sign(ft)*Math.min(Math.abs(ft),2.8*n)),Q>9&&b.scrape<=0&&(Sn(110,.12),_s=Math.min(.5,Q/40)),Q>22&&b.drifting&&vf(!1)}Math.hypot(b.vx,b.vz)>8&&(b.scrape=.12,un.settings.particles&&Math.random()<n*90&&Ye.spark(b.x+p.r.x*W*.9,b.y+.5,b.z+p.r.z*W*.9,b.vx*.5,b.vz*.5)),P=W*L}if(w===0&&A<0){b.x-=p.t.x*A,b.z-=p.t.z*A,b.vx=b.vz=0;let W=Ge(b.h,S);t&&(b.h+=Math.sign(W)*Math.min(Math.abs(W),2.8*n))}let B=e[Ct(w+(A>=0?1:-1),0,nt.n)],U=Ct(Math.abs(A)/nn,0,1),O=(Math.abs(B.lift-p.lift)>1?p.y:p.y+(B.y-p.y)*U)+Nn({bank:p.bank+(B.bank-p.bank)*U},P);B_(n,O,S),z_(n);for(let W of nt.pads)!b.air&&Math.hypot(W.x-b.x,W.z-b.z)<3&&b.boost<.9&&Ws(1.1,"BOOST PAD");for(let W of nt.hazards){let X=Math.hypot(W.x-b.x,W.z-b.z),Y=b.y-W.y<1.6;if(!W.hit&&Y&&X<2.3)W.hit=!0,W.fly={x:b.vx*.7,y:9,z:b.vz*.7},ym.push({at:Pe,hz:W,fly:{...W.fly}}),b.vx*=.55,b.vz*=.55,b.hurt=1,b.boost=0,vf(!1),_s=.6,hc.crashes++,gi("CRASH!"),Sn(70,.35,.14),Pw(60);else if(!W.hit&&!W.passed&&b.i>W.i&&(W.passed=!0,Y&&X<4.2&&Math.hypot(b.vx,b.vz)>30&&(Ws(.45,"NEAR MISS"),un.settings.particles)))for(let F=0;F<9;F++)Ye.spark((b.x+W.x)/2,b.y+.5+Math.random(),(b.z+W.z)/2,b.vx*.7,b.vz*.7)}qu(Se,nt,n,b.i,ce?null:b);for(let W of lc())W.i>b.i+2?W.ahead=!0:W.ahead&&b.i>W.i+2&&(W.ahead=!1,gn("passed"),gi(`Passed ${W.name}!`,.9),Sn(600,.12));let q=!1;for(let W of lc()){let X=(W.x-b.x)*o+(W.z-b.z)*a,Y=Math.abs((W.x-b.x)*a-(W.z-b.z)*o);X>3&&X<18&&Y<2.2&&l>30&&(q=!0)}let et=b.draft;b.draft=q?b.draft+n:Math.max(0,b.draft-n*2),et<=.3&&b.draft>.3&&gi("SLIPSTREAM",.8),b.draft>1.6&&(Ws(.9,"SLINGSHOT"),b.draft=0);for(let W of lc()){let X=b.x-W.x,Y=b.z-W.z,F=Math.hypot(X,Y);if(F<2.5&&F>.01&&Math.abs(b.y-W.car.position.y)<2){let Q=(2.5-F)*.5;b.x+=X/F*Q,b.z+=Y/F*Q,_s=Math.max(_s,.12)}}if(Kr<nt.cps.length&&w>=nt.cps[Kr]){Af=nt.cps[Kr];let W=Ci?.splits?.[Kr];oc.push(Pe),Kr++,gi(`Checkpoint ${Kr} \xB7 ${pa(O_())}`);let X=Pe-(W||Se[0].times[Af]),Y=X<0;if(k("#split").textContent=`${Y?"\u2212":"+"}${Math.abs(X).toFixed(2)}`,!W){let F=document.createElement("span");F.textContent=" to gold",k("#split").append(F)}k("#split").className=Y?"gain":"loss",lm=3,Sn(Y?780:560)}b.wrong=Math.abs(Ge(b.h,S))>2&&Math.hypot(b.vx,b.vz)>3?b.wrong+n:0,b.wrong>1&&gi(li?"WRONG WAY":`WRONG WAY  (${Zi("reset")[0]} to reset)`,.3);let z=Math.floor(Pe*20);for(;to.length<=z;)to.push([+b.x.toFixed(2),+b.y.toFixed(2),+b.z.toFixed(2),+Sm().toFixed(3)]),_m.push(Dx(b,On,Se));w>=nt.finish&&Fw()}var Uf=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:""),xm="",Cf="";function Fw(){Gt="done",G_=1.5;let n=!Ci||Pe<Ci.time,t=1+(ce?_a().filter(u=>u.time&&u.timeOn===nt.id&&u.time<Pe).length:Se.filter(u=>u.i>=nt.finish).length);n&&vt.set(mc(nt.id),{time:Pe,splits:oc,path:to});let e=Se.find(u=>Pe<=u.finishTime)?.medal;yx(e,nt.id),gn("races"),gn("in-"+nt.biomeName),t===1&&gn("wins"),e&&gn("medals"),e==="Gold"&&gn("golds"),hc.crashes||gn("clean"),nt.biome.storm&&gn("storm"),nt.mirror&&gn("mirror"),nt.id===Zn()&&(gn("daily"),vt.get("streak")?.day!==Zn()&&gn("days"));let i=[...Se].reverse().find(u=>u.finishTime<Pe);yr=1.6,k("#resTitle").textContent=e&&!Ie?`${e} medal, ${pa(t)} place`:`${pa(t)} place`,k("#resTime").textContent=oi(Pe);let s=Ci&&Math.abs(Pe-Ci.time)<.005;k("#resNote").textContent=s?`Exactly your best (${oi(Ci.time)})`:n?Ci?`New best, ${(Ci.time-Pe).toFixed(2)} s faster`:"First finish on this track":`+${(Pe-Ci.time).toFixed(2)} s off your best (${oi(Ci.time)})`,k("#resGoal").textContent=i?`Only ${(Pe-i.finishTime).toFixed(2)} s off the ${i.medal.toLowerCase()} time`:"You beat the gold time",k("#resMedals").replaceChildren(...Se.map(u=>q_(u,Pe<=u.finishTime,`${u.medal}
${oi(u.finishTime)}`)));let r=jx(oc,Pe,Se,[...nt.cps,nt.finish]);k("#resPace").textContent=r.map(u=>ia[u]).join(" "),k("#resPace").ariaLabel="Pace, part by part: "+r.map(u=>u.toLowerCase()||"slower than bronze").join(", "),k("#resWhere").textContent=`${qe[nt.biomeName].emoji} ${nt.name}${Uf(nt)}`,Ie&&wx(Ie,[{name:Xr,at:Pe},...Se.map(u=>({name:u.name,at:Pe+(u.finishTime-u.clock)/u.form}))].sort((u,m)=>u.at-m.at).map(u=>u.name)),kw(),Ow();let o=Jx(oc,Pe,Ci);k("#resSplits").replaceChildren(...o.map((u,m)=>{let d=document.createElement("li"),g=Math.abs(u)<.005;return d.className=g?"":u<0?"gain":"loss",d.textContent=`Part ${m+1}
${g?"even":(u<0?"\u2212":"+")+Math.abs(u).toFixed(2)}`,d})),k("#resSplits").hidden=!o.length;let a=nt.id===Zn()?Zx():0;k("#resStreak").textContent=a>1?`${a} days in a row on the daily track`:"";let l=Ii?.id===nt.id?Pe-Ii.time:null;k("#resChallenge").textContent=l===null?"":l<0?`You beat their time by ${(-l).toFixed(2)} s. Send it back!`:`${l.toFixed(2)} s behind the time you were sent`;let c=Ip(nt.id,Pe);xm=Qx({game:Oi.gameName,id:nt.id,name:nt.name,emoji:nt.biome.emoji,time:Pe,medal:e,place:pa(t),pace:r,...hc,days:a,link:c});let h=(u,m)=>Object.keys(u).indexOf(m).toString(36);Cf=nt.id&&Ip(nt.id,Pe,`${h(gs,Ki)}${h(zi,$s)}${_p(to,Pe,nt)}`),k("#shareGhost").textContent="Send my ghost",k("#shareGhost").hidden=!Cf,k("#share").textContent="Share result",ce&&ce.done(nt.id,+Pe.toFixed(2)),fm(),sn("results"),[523,659,784].forEach((u,m)=>setTimeout(()=>Sn(u,.2),m*130))}var Qp=0,Mf=0,M_=0;function H_(n){if(Gt!=="race"||He>0)return;let t=Math.hypot(b.vx,b.vz),e=t*n/1e3;if(gn("km",e),gn("secs",n),nt.roam&&gn("roamKm",e),Hl("top",t*3.6),b.drifting&&!b.air?(Qp+=n,gn("drift",n),Hl("longDrift",Qp)):b.drifting||(Qp=0),b.air?(Mf+=n,Mf>.25&&gn("air",n),Hl("longAir",Mf)):Mf=0,(M_-=n)<0){M_=1;for(let i of Lp())ma(`\u2B50 Goal done: ${i.text}`,!0)}}var cm=0,ma=(n,t=!1)=>{k("#toast").textContent=n,cm=4,t&&Sn(1040,.18,.05)};function Ow(){let n=[...Lp().map(t=>`\u2B50 Goal done: ${t.text}`),...Dp().map(t=>`${t.icon} New badge: ${t.name}`)];k("#resNews").replaceChildren(...n.map(t=>{let e=document.createElement("li");return e.textContent=t,e})),k("#resNews").hidden=!n.length,ks()}var fn="",_m=[],ym=[],xr=null,G_=0,Oe=Nx(we);In&&(Oe.shot="Chase");var V_=0;function W_(n,t={path:to,tape:_m,hits:ym,time:Pe}){if(n!=="photo"&&!xr){if(t.path.length<40)return;V_=t.time,xr={car:{...b},clocks:Se.map(e=>e.clock),aside:Se.map(e=>e.dodge)},Oe.load({track:nt,...t}),Ye.clear(),_c(),yr=0}fn=n}function Ff(){xr&&(Object.assign(b,xr.car),Se.forEach((n,t)=>{n.clock=xr.clocks[t],n.dodge=xr.aside[t],nt.roam||Yu(n,nt)}),Ye.clear()),fn="",xr=null,Oe.paused=!1}function Bw(n){Oe.play(n)&&(Ye.clear(),_c());let t=Oe.pose(b,On);Se.forEach((e,i)=>{e.clock=t?t[i]:Oe.time,e.dodge=t?t[i+Se.length]:0,Yu(e,nt)});for(let{hz:e,fly:i}of Oe.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});fn==="watch"&&document.activeElement!==k("#filmAt")&&(k("#filmAt").value=Oe.time),k("#filmTime").textContent=oi(Oe.time)}function vm(n,t){W_(n,t),fn===n&&(k("#film").dataset.how=n,k("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",k("#filmAt").max=Oe.length,k("#filmNote").textContent="Drag the picture to look around",yc(),sn("film"))}function Mm(){if(fn==="photo")return fn="",sn("pause");if(Gt==="menu")return vc(),sy(),sn("records");In||ce?Ff():fn="back",sn("results")}function yc(){k("#filmPlay").textContent=Oe.paused?"Play":"Pause",k("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[Oe.speed]}`,k("#filmShot").textContent=`Camera: ${Oe.shot}`}var zw=()=>{fn==="watch"&&Oe.shot!=="Free"&&(Oe.shot="Free",Oe.free.yaw=Math.atan2(we.position.x-b.x,we.position.z-b.z),yc())},Ef=(n,t,e=1)=>{zw();let i=Oe.free;i.yaw+=n,i.up=Ct(i.up+t,.02,1.45),i.far=Ct(i.far*e,3.6,40)};function kw(){k("#resCup").hidden=!Ie,k("#again").textContent=Ie?ta(Ie)?"To the podium":"Next race":"Race again",Ie&&(k("#resCupName").textContent=`${ri[Ie.k].name}, ${ta(Ie)?"final points":`after race ${Ie.race} of ${ri[Ie.k].tracks.length}`}`,k("#resCupList").replaceChildren(...wp(Ie).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===Xr&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function X_(n){let t=Ju();if(ce){k("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Ie=t?.k===n?t:Ep(n,k("#cupLevel").value),Hn(Zu(Ie))}function Hw(){let n=wp(Ie),t=1+n.findIndex(o=>o.name===Xr),{name:e,prize:i}=ri[Ie.k],s=$r()[e]===1;Ff(),Tx(Ie,t),vt.set("cupLevel",Ie.level),Gt="podium";let r=Df.show(nt,n.map(o=>o.name===Xr?{me:!0}:{car:Se.find(a=>a.name===o.name).car}));Object.assign(b,{x:r.x,y:r.y,z:r.z,h:r.h,i:nt.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),rc=0;for(let o in On)On[o]=0;Ye.clear(),yr=t<4?6:0,k("#podTitle").textContent=`${Tp[t]||"\u{1F3C1}"} ${pa(t)} in the ${e}`,k("#podText").textContent=t===1?s?`You won it again, on ${Ie.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,k("#podList").replaceChildren(...n.map(o=>{let a=document.createElement("li"),l=document.createElement("b");return o.name===Xr&&(a.className="you"),l.textContent=o.points,a.append(o.name+" ",l),a})),k("#podAgain").onclick=(o=>()=>X_(o))(Ie.k),Ie=null,Q_(),sn("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((o,a)=>setTimeout(()=>Sn(o,.3),a*170))}function $_(){k("#cupList").replaceChildren(...Ax(X_)),k("#cupLevel").value=zl[vt.get("cupLevel")]?vt.get("cupLevel"):"Normal",k("#cupNote").textContent=Ju()?"You can carry on with the cup you started. Starting another one replaces it.":""}function q_(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var Sm=(n=b)=>n.h+(n.drifting?n.steer*.2:0);function bm(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=un.settings.detail?1:0}function Gw(n,t){let e=new Set;for(let a of fn&&fn!=="photo"?[]:_a()){let l=jr.get(a.id);l&&l.userData.paint!==a.paint&&(l.userData.skin.color.set(zi[a.paint]),l.userData.paint=a.paint),l&&l.userData.kind!==a.car&&(Bn.remove(l),l=null),l||(l=pr(zi[a.paint],!1,a.car),l.userData.kind=a.car,l.userData.paint=a.paint,Bn.add(l),jr.set(a.id,l),uc&&bm(l,uc),l.position.set(a.p[0],a.p[1],a.p[2]));let[c,h,u,m,d,g]=a.p,_=Math.min(.4,(t-a.seen)/1e3),f=c+d*_,x=u+g*_,v=Math.hypot(f-l.position.x,x-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Ne(l.position.x,f,v),Ne(l.position.y,h,v),Ne(l.position.z,x,v)),l.rotation.y+=Ge(l.rotation.y,m)*v;for(let E of l.userData.wheels)E.spin.rotation.x+=Math.hypot(d,g)*n/.52;e.add(a.id)}let i=Gt==="race"||Gt==="paused"||Gt==="done",s=ai?.car.visible?[{id:"ghost",name:"Their ghost",colour:sm[ai.colour],x:ai.car.position.x,y:ai.car.position.y,z:ai.car.position.z,h:ai.car.rotation.y}]:[],r=nt.roam&&Gt==="race"&&nt.events.target,o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];Lw.update(i&&(!fn||fn==="photo")?_a().map(a=>{let l=jr.get(a.id);return{id:a.id,name:`${a.paint} ${a.car}`,colour:sm[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],b,n);for(let[a,l]of jr)l.visible=e.has(a)&&Gt!=="menu",(ce&&!ce.peers.has(a)||!ce)&&(Bn.remove(l),jr.delete(a))}function Y_(){let n=document.createElement("li");n.textContent=`You: ${$s} ${Ki}`;let t=ce&&[...ce.peers.values()].find(e=>e.k);k("#mpFollow").hidden=!t,k("#mpWins").textContent=Z_(),t&&(k("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),k("#mpList").replaceChildren(n,...ce?[...ce.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${e.paint} ${e.car}`,i}):[])}var ga={},hm=0,um=0,Z_=()=>ce&&Object.keys(ga).length?`Wins so far: you ${ga.me||0}${[...ce.peers.values()].map(n=>`, ${n.paint} ${n.car} ${ga[n.id]||0}`).join("")}`:"";function fm(){let n=ce&&!nt.roam?[...ce.peers.values()].filter(e=>e.time&&e.timeOn===nt.id):[];if(k("#resFriends").hidden=!n.length,!(ce&&!nt.roam&&Gt==="done"?_a().some(e=>!(e.time&&e.timeOn===nt.id)):!0)&&n.length&&hm!==um&&!n.some(e=>e.counted)){hm=um;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+Pe.toFixed(2)?e.id:"me";ga[i]=(ga[i]||0)+1}k("#resWins").textContent=Z_();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!ce;k("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${e.paint} ${e.car}: ${oi(e.time)}`,i}))}var Vw=(n=xr?.car||b)=>({k:Gt==="menu"||!n?"":nt.id,p:n?[n.x,n.y,n.z,Sm(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function xs(n){let t=!!(Oi.multiplayer.url&&Oi.multiplayer.key),e=vt.get("mpAge");k("#mpWho").hidden=!t,k("#mpAge").hidden=!t||e!==null,k("#mpOut").hidden=!t||!!ce||e!==!0,k("#mpIn").hidden=!ce,k("#mpRoom").textContent=ce?ce.code:"",n!==void 0?k("#mpNote").textContent=n:t?e===!1&&(k("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):k("#mpNote").textContent="Playing with friends isn't switched on yet.",Y_()}var S_=null,dm=0,fa=null,Ww=()=>S_||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{S_=null,e.remove(),t()},document.head.append(e)});async function J_(n){if(vt.get("mpAge")!==!0)return;K_(),xs("Joining\u2026");let t=++dm,e;try{e=await Ww()}catch{return xs("Can't load the friends part of the game. Check your connection and try again.")}t!==dm||ce||(ce=e.joinRoom(Oi.multiplayer,n,{paint:$s,car:Ki},{paint:Object.keys(zi),car:Object.keys(gs)},Vw,{players(){Y_()},go(i){Gt==="race"&&nt.id===i&&!nt.roam||Hn(i)},done(){Gt==="done"&&fm()},news(i,s){ma(`${i.paint} ${i.car} ${s==="in"?"joined":s==="out"?"left":`says: ${xp[s]}`}`),Sn(s==="out"?330:740,.1,.05),Gt==="done"&&fm()},status(i){i==="full"?(ce=null,xs(`That room is full (${4} players).`)):xs(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&fa?ma("Connection to your friends lost. Trying again\u2026"):i==="in"&&fa===!1&&ma("Back with your friends"),i==="in"?fa=!0:fa&&(fa=!1)}}),xs("Joining\u2026"))}function K_(){dm++,fa=null,ga={},hm=0;let n=ce;ce=null,n?.leave(),xs("")}function b_(n,t){let e=Math.max(0,Pe-Lf)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(Gt==="race"||Gt==="paused")&&He<=0&&!!r,n.visible&&(n.position.set(Ne(s[0],r[0],o),Ne(s[1],r[1],o),Ne(s[2],r[2],o)),n.rotation.y=s[3]+Ge(s[3],r[3])*o)}function Xw(n,t,e,i){if(nt.roam)return Math.atan((nt.heightAt(n+e*1.4,t+i*1.4)-nt.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=nt.S[Math.max(0,b.i-1)],r=nt.S[Math.min(nt.n,b.i+1)];return s.lift>r.lift+1?ac:Math.atan((r.y-s.y)/(2*nn))*(s.t.x*e+s.t.z*i)}function $w(n,t){for(let e of lc()){let i=Math.abs(e.i-b.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&Gt==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,In?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!un.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of N_)Math.random()<n*26&&Ye.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,nt.S[e.i].patch?nt.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function If(n,t){let e=Math.hypot(b.vx,b.vz),i=Gt==="race"||!!fn,s=b.boost>0&&i,r=Math.sin(b.h),o=Math.cos(b.h),a=xn.userData;xn.position.set(b.x,b.y,b.z),xn.rotation.y=Sm();let l=In?.5:1;a.body.rotation.z=Ct(On.roll,-.12,.12)*l,a.body.rotation.x=Ct(On.pitch+(b.air?-.06:0),-.11,.11)*l,a.body.position.y=Ct(On.y,-.22,.1)*l;for(let z of nt.hazards)z.fly&&z.hit&&Gt!=="paused"&&(z.mesh.position.x+=z.fly.x*n,z.mesh.position.y+=z.fly.y*n,z.mesh.position.z+=z.fly.z*n,z.fly.y-=24*n,z.mesh.rotation.x+=9*n,z.mesh.position.y<-60&&(z.fly=null));let c=Ze.brake&&Gt==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,rc=Ne(rc,b.air?0:Math.atan(nt.S[b.i].bank),Math.min(1,n*10)),xn.rotation.z=rc,ac=Ne(ac,b.air?Math.atan(b.vy/Math.max(20,e))*.6:Xw(b.x,b.z,r,o),Math.min(1,n*14)),xn.rotation.x=-ac;for(let z of a.flames)z.visible=s,s&&z.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,In?1:.75+Math.random()*.6);let{particles:h,shake:u}=un.settings,m=!!nt.biome.storm,d=!nt.roam&&!!nt.S[b.i].tunnel;for(let z of a.wheels)z.spin.rotation.x+=e*n/.52,z.front&&(z.hub.rotation.y=Ct(b.steer*.42-(b.drifting?b.lead*.9:0),-.5,.5));if(i&&!b.air&&He<=0){let z=!b.drifting&&Math.abs(b.steer)>.8&&e>32;if(N_.forEach((W,X)=>{let Y=b.x-r*1.32+o*W,F=b.z-o*1.32-r*W,Q=b.y+Math.sin(rc)*W;b.drifting&&Ye.mark(X,Y,Q,F),h&&(b.drifting?(Math.random()<n*40&&Ye.puff(Y,Q+.35,F,b.charge>2.4?16743092:b.charge>1.7?16755797:b.charge>=Ve.longDrift?8837375:16053752,-b.vx*.1,1.4,-b.vz*.1,.7,2.5,.7,.42),b.charge>=Ve.longDrift&&Math.random()<n*14&&Ye.spark(Y,Q+.1,F,b.vx*.55,b.vz*.55)):m&&e>16&&!nt.S[b.i].tunnel?Math.random()<n*e*.5&&Ye.puff(Y,Q+.25,F,nt.biome.dust,b.vx*.35,1.6,b.vz*.35,.5,3,.4,.3):nt.S[b.i].patch&&e>10?Math.random()<n*25&&Ye.puff(Y,Q+.3,F,nt.biome.dust,-b.vx*.08,1,-b.vz*.08):z&&Math.random()<n*40&&Ye.puff(Y,Q+.25,F,14672874,b.vx*.6,.7,b.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(Ze.gas||ys)&&!Ze.brake)for(let W of[-.55,.55])Math.random()<n*10&&Ye.puff(b.x-r*2.45+o*W,b.y+.47,b.z-o*2.45-r*W,11449792,b.vx*.86,.4,b.vz*.86,.24,1.2,.2,.3)}if((!b.drifting||b.air||!i)&&Ye.lift(),Ye.streak(n,e,In||Gt!=="race"?0:Math.max(Ct((e-38)/30,0,1)*.55,b.draft>.1?.8:0)),yr>0&&!In&&h){yr-=n;for(let z=0;z<3;z++)Ye.puff(b.x+r*12+(Math.random()-.5)*14,b.y+6+Math.random()*3,b.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}Ye.update(n),Ye.drift(n,we.position,!d&&!In&&(h||!!nt.biome.storm),!h);let g=Gt==="race"||fn==="watch"&&!Oe.paused;if(c_(g||Gt==="menu"?nt.biome.storm:"",d),m&&h&&i&&He<=0){for(let z of lc())if(Math.abs(z.i-b.i)<45&&Math.random()<n*14){let W=nt.S[z.i].t;Ye.puff(z.x-W.x*1.6,z.car.position.y+.4,z.z-W.z*1.6,nt.biome.dust,W.x*14,1.8,W.z*14,.55,3.4,.5,.3)}}Gt!=="paused"&&$w(n,i&&He<=0),b_(P_,Ci?.path),ai&&b_(ai.car,ai.path);let _=we.aspect<1?1.3:1,f=Qr==="Far"?1.6:1,x=(8.4+(s&&!In?1.2:0))*_*f,v=b.drifting?b.h+Ge(b.h,Math.atan2(b.vx,b.vz))*.5:b.h;if(In||Gt!=="race")Gs=v,sc=0;else for(let z=n;z>0;z-=.01){let W=Math.min(.01,z);sc+=(Ge(Gs,v)*200-sc*24)*W,Gs+=sc*W}let E=new G(b.x-Math.sin(Gs)*x,b.y+3.35*_*f,b.z-Math.cos(Gs)*x);Rf.lerp(E,1-Math.exp(-11*n)),we.position.copy(Rf);let M=b.vx*o-b.vz*r,w=!In&&Gt==="race";for(let z=n;z>0;z-=.01){let W=Math.min(.01,z);bf+=(((w?Ct(-M*.09,-1.7,1.7):0)-ic)*55-bf*11)*W,ic+=bf*W,nc+=((b.y+(w?On.y*2.2:0)-ua)*110-nc*15)*W,ua+=nc*W}w||(ua=b.y,nc=0),we.position.x+=Math.cos(Gs)*ic,we.position.z-=Math.sin(Gs)*ic,we.position.y=ua+3.35*_*f,_s=Math.max(0,_s-n*1.6);let y=u?_s+(s?.06:0)+Ct((e-42)/12,0,1)*.055:0;if(we.position.x+=(Math.random()-.5)*y,we.position.y+=(Math.random()-.5)*y,we.lookAt(b.x+r*6,Ne(b.y,ua,.5)+1.5,b.z+o*6),Qr==="Bonnet"&&Gt!=="menu"){let z=Math.sin(v),W=Math.cos(v);we.position.set(b.x+z*.8,b.y+1.62,b.z+W*.8),we.position.x+=(Math.random()-.5)*y*.4,we.position.y+=(Math.random()-.5)*y*.4,we.lookAt(b.x+z*14,b.y+1.1,b.z+W*14)}if(Gt==="podium")Df.film(we,n);else if(Em){da+=In?0:n*.35;let z=we.aspect<1?9.5:7.4;we.position.set(b.x+Math.sin(b.h+da)*z,b.y+2.3,b.z+Math.cos(b.h+da)*z),we.lookAt(b.x,b.y+.75,b.z)}else if(Gt==="menu"){da+=In?0:n*.13;let z=b.h+Math.sin(da)*.55-.35,W=we.aspect<1?17:13;we.position.set(b.x+r*3+Math.sin(z)*W,b.y+2.6,b.z+o*3+Math.cos(z)*W),we.lookAt(b.x+r*3,b.y+1.1,b.z+o*3)}ey(fn!=="watch"&&["podium","menu","done"].includes(Gt)),Kp=Ne(Kp,In||Gt!=="race"?0:Ct(On.roll,-.1,.1)*.45,Math.min(1,n*6)),we.rotateZ(-Kp);let p=In?64:62+Ct(e/Ve.top,0,1.2)**1.5*17+(s?7+b.punch*9:0);we.fov=Ne(we.fov,p,Math.min(1,n*(s&&b.punch>.5?10:5))),we.updateProjectionMatrix(),fn&&Oe.film(b,n),Gw(n,performance.now()),nt.sky.position.set(we.position.x,0,we.position.z),nt.roam&&nt.frame(b,Gt==="paused"?0:n);for(let z of nt.slices)z.visible=z.userData.z-b.z>-350&&z.userData.z-b.z<750;Ji.position.set(b.x-38,b.y+44,b.z-28),Ji.target.position.set(b.x,b.y,b.z),k("#time").textContent=oi(Pe);let S=nt.roam?nt.events.line:"";k("#event").textContent!==S&&(k("#event").textContent=S),lm>0&&(lm-=n)<=0&&(k("#split").textContent="");let P=k("#lights"),A=Gt==="race"&&!nt.roam&&Pe<.8?He>0?String(3-Math.ceil(He)+1):"go":"";P.dataset.n!==A&&(P.dataset.n=A),P.classList.toggle("now",He>0&&He<.7);let L=Math.round(e*3.6);k("#speed").textContent=L,k("#gear").textContent=Iw.draw(L,s,n),k("#place").textContent=nt.roam?nt.count():pa(O_()),(__-=n)<=0&&(__=.2,k("#gap").textContent=Gt==="race"&&He<=0&&!nt.roam?Nw():""),k("#progress").style.width=Ct((b.i-nt.start)/(nt.finish-nt.start),0,1)*100+"%";let B=b.nitro>=om-.001&&Gt==="race"&&He<=0;k("#charge").style.width=b.nitro*100+"%",k("#meter").classList.toggle("ready",B),k("#tNitro").classList.toggle("ready",B);let U=B?li?"NITRO READY":D_?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${Zi("nitro")[0].toUpperCase()}`:"NITRO";k("#meterName").textContent!==U&&(k("#meterName").textContent=U),k("#rush").classList.toggle("on",s&&!In);let O=0,q=Ct(Math.round(e*1.8/nn),25,70);for(let z=b.i+8;z<Math.min(nt.n,b.i+q);z++)if(Math.abs(nt.S[z].curve)>.016){O=Math.sign(nt.S[z].curve);break}(Gt!=="race"||He>0)&&(O=0),O!==y_&&(y_=O,k("#turn").textContent=O?O>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",O&&Sn(O>0?700:760,.07,.045)),Gt==="race"?_r.update({counting:He>0,bend:O,speed:e,drifting:b.drifting,ready:b.charge>=Ve.longDrift,nitro:B}):_r.hide(),I_.draw(b,ce?_a().map(z=>({x:z.p[0],z:z.p[2],paint:parseInt(sm[z.paint].slice(1),16)})):nt.roam?[]:Se,zi[$s]);let et=b.drifting&&!b.air?Ct(.35+Math.abs(Ge(b.h,Math.atan2(b.vx,b.vz)))*1.2,0,1):0;hf(g,e,et,s,Gt==="race"&&b.scrape>0),qw(g&&He<=0,n,r,o),j_()}var tc=0;function qw(n,t,e,i){let s=99,r=null;for(let c of nt.roam&&!ce?[]:ce?jr.values():Se.map(h=>h.car))if(c.visible){let h=c.position.distanceTo(xn.position);h<s&&(s=h,r=c)}if(!r||!n){cf(!1),tc=0;return}let o=r.position.x-b.x,a=r.position.z-b.z,l=Se.find(c=>c.car===r);cf(!0,s,(a*e-o*i)/Math.max(4,s),l?l.v:Math.hypot(b.vx,b.vz),tc&&t>0&&Math.abs(tc-s)<6?(tc-s)/t:0),tc=s}var ec=0;function j_(){let n=nt.roam?.3:Ct((b.i-nt.start)/(nt.finish-nt.start),0,1),t=Gt==="podium"?.9:Gt==="paused"?ec:Gt!=="race"?0:He>0?.2:b.boost>0||b.charge>1?1:n>.8?.9:.4+n*.4;ec+=(t-ec)*(t>ec?.05:.01),f_(nt.roam?nt.placeAt(b):nt.biomeName,nt.id,ec,Gt==="paused")}function sn(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&k(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==Em&&Jw(n==="garage"),n==="title"&&nt&&Yw()}function Yw(){let n=vt.get(mc(nt.id)),t=Ii?.id===nt.id,e=n&&Se.find(r=>n.time<=r.finishTime)?.medal,i=qe[nt.biomeName];k("#trackName").textContent=`${i.emoji} ${nt.id===Zn()?"Today: ":""}${nt.name}, ${i.label}${Uf(nt)}`,k("#bestLine").textContent=n?`Your best on this track: ${oi(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Can you beat all three?",k("#titleMedals").replaceChildren(...Se.map(r=>q_(r,n&&n.time<=r.finishTime,`${r.name}
${r.medal} ${oi(r.finishTime)}`)));let s=Cp();k("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",k("#challenge").hidden=!t,t&&(k("#challenge").textContent=`You've been challenged: beat ${oi(Ii.time)} on this track.${Ii.ghost?" Their ghost will race you.":""}`),k("#daily").textContent=t?"Race the challenge":"Race today's track",k("#toToday").hidden=!t||nt.id===Zn()}function vc(){Ff(),ks(),Gt="menu",Ie=null,Df.hide(),gm(Ii?.id||Zn()),gc(nt.start-3),Pe=0,Ye.clear(),qu(Se,nt,0),_c(),yr=0,sn("title")}var Of=()=>{if(Gt==="race"){ks(),Gt="paused";for(let n in Ze)Ze[n]=!1;sn("pause")}},Bf=()=>{Gt==="paused"&&(Gt="race",sn(null))};document.title=`${Oi.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Oi.gameName);var Q_=()=>k("#paints").replaceChildren(...Object.entries(zi).map(([n,t])=>{let e=document.createElement("button"),i=L_(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===$s),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(xn.userData.skin.color.set(t),k("#paintNote").textContent=i?"":`Win the ${rm(n).name} to unlock ${n} paint.`,!!i){$s=n,vt.set("paint",n),ce?.change({paint:n});for(let s of k("#paints").children)s.ariaPressed=String(s===e)}},e}));Q_();var fc=Bl[vt.get("rims")]&&Yr()>=Bl[vt.get("rims")][1]?vt.get("rims"):"Chrome",zf=n=>{(n!=="Chrome"||xn.userData.rimSkin)&&_x(xn,Bl[n][0])},Zw=()=>k("#rims").replaceChildren(...Object.entries(Bl).map(([n,[t,e]])=>{let i=document.createElement("button"),s=Yr()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===fc),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(zf(n),k("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${Yr()}. Daily goals earn them.`,!!s){fc=n,vt.set("rims",n);for(let r of k("#rims").children)r.ariaPressed=String(r===i)}},i}));zf(fc);function ty(){k("#cars").replaceChildren(...Object.entries(gs).map(([n,t])=>{let e=document.createElement("button"),i=Sp(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===Ki),e.onclick=()=>{if(!i){wm(n),E_(n),k("#carNote").textContent=vx(n);return}Kw(n),ty(),k("#cars [aria-pressed=true]").focus()},e})),E_(Ki)}function E_(n){let t=gs[n];k("#carNote").textContent=t.about,k("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var Em=!1,da=0;function Jw(n){Em=n,da=.6;for(let t of Se)t.car.visible=!n&&!nt?.roam&&!ce;n?(ty(),Zw(),k("#paintNote").textContent=k("#rimNote").textContent=""):(wm(Ki),xn.userData.skin.color.set(zi[$s]),zf(fc))}function ey(n){if(!n){we.view?.enabled&&we.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=k(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return ey(!1);t>e?we.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):we.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function Kw(n){wm(n),n!==Ki&&(Ki=n,vt.set("car",n),ce?.change({car:n}))}var w_=Ki;function wm(n){if(n===w_)return;w_=n;let t=xn;xn=pr(zi[$s],!1,n),xn.position.copy(t.position),xn.rotation.copy(t.rotation),zf(fc),Bn.remove(t),Bn.add(xn),uc&&bm(xn,uc),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var wf=["Chase","Far","Bonnet"],Qr=wf.includes(vt.get("view"))?vt.get("view"):"Chase",ny=()=>{k("#view").textContent=`Camera: ${Qr}`};function iy(){Qr=wf[(wf.indexOf(Qr)+1)%wf.length],vt.set("view",Qr),ny(),Gt==="race"&&gi(`${Qr} camera`,.8)}k("#view").onclick=iy;ny();k("#daily").onclick=()=>Hn(Ii?.id||Zn());k("#roam").onclick=()=>Hn("roam");k("#isles").onclick=()=>Hn("roam-isles");k("#tourOpen").onclick=()=>{Tm(),sn("tour")};k("#podDone").onclick=()=>{vc(),$_(),sn("cups")};k("#garageOpen").onclick=()=>sn("garage");k("#cupsOpen").onclick=()=>{$_(),sn("cups")};k("#cupLevel").append(...Object.keys(zl).map(n=>new Option(n,n)));k("#cupLevel").onchange=n=>vt.set("cupLevel",n.target.value);k("#recordsOpen").onclick=()=>{sy(),sn("records")};function sy(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};k("#starCount").textContent=`You have ${Yr()} star${Yr()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,k("#goalList").replaceChildren(...rf().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":`${Math.floor(a.have*10)/10} of ${a.n}`),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;k("#totals").replaceChildren(...[["Races",Qe("races")],["First places",Qe("wins")],["Distance",`${Qe("km").toFixed(Qe("km")<10?1:0)} km`],["Time driving",e(Qe("secs"))],["Top speed",`${Math.floor(Qe("top"))} km/h`],["Longest drift",`${Qe("longDrift").toFixed(1)} s`],["Longest jump",`${Qe("longAir").toFixed(1)} s`],["Near misses",Qe("near")],["Rivals passed",Qe("passed")]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=of();k("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,k("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won||a.n===1?"":` (${Math.floor(a.have)} of ${a.n})`)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=vt.names().filter(a=>/^best4\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=Wr(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];k("#bestNone").hidden=!!o.length,k("#bestRuns").replaceChildren(...o.map(a=>{let l=vt.get(mc(a)),c=Pl(a),h=n("li",""),u=`${c.name}${Uf({mirror:c.mirror,biome:c.storm?kr(c.place):{}})}`;h.append(n("span",`${qe[c.place].emoji} ${u}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?ia[Mp(r[a])]+" ":""}${oi(l.time)}`));let m=n("button","Race");if(m.ariaLabel=`Race ${u}`,m.onclick=()=>Hn(a),h.append(m),l.path){let d=n("button","Watch");d.ariaLabel=`Watch ${u}`,d.onclick=()=>{gm(a),gc(nt.start),vm("watch",{path:l.path,time:l.time})},h.append(d)}return h}))}var Pf=!1,dc=!1,T_=()=>(Pf?"m":"")+(dc?"s":"");k("#tourMirror").onclick=()=>{Pf=!Pf,Tm()};k("#tourStorm").onclick=()=>{dc=!dc,Tm()};function Tm(){let n=Wr(),t=Object.fromEntries(si.map((e,i)=>`tour-${i+1}${T_()}`).filter(e=>n[e]).map(e=>[e,n[e]]));k("#tourMirror").ariaPressed=String(Pf),k("#tourStorm").ariaPressed=String(dc),k("#tourCount").textContent=`Medals on ${Object.keys(t).length} of ${si.length} tracks, ${Object.values(t).filter(e=>e===3).length} of them gold.`,k("#tourList").replaceChildren(...si.map(([e,i],s)=>{let r=`tour-${s+1}${T_()}`,o=document.createElement("button"),a=vt.get(mc(r)),l=Mp(t[r]),c=document.createElement("canvas"),h=document.createElement("span"),u=document.createElement("small");return c.width=c.height=96,c.ariaHidden="true",jw(c,r),h.textContent=`${(dc?kr(i):qe[i]).emoji} ${e}`,u.textContent=a?`${l?ia[l]+" ":""}${oi(a.time)}`:"Not raced yet",o.type="button",o.className="trackpick",o.append(c,h," ",u),o.ariaLabel=`${h.textContent} ${u.textContent}, ${qe[i].label}${l?`, ${l.toLowerCase()} medal`:""}`,o.onclick=()=>{ce?.go(r),Hn(r)},o}))}function jw(n,t){let e=ix(t),i=n.getContext("2d"),s=e.map(_=>_.x),r=e.map(_=>_.z),o=n.width,a=9,[l,c,h,u]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],m=(o-a*2)/Math.max(c-l,u-h),d=_=>o/2-(_.x-(l+c)/2)*m,g=_=>o/2-(_.z-(h+u)/2)*m;i.lineJoin=i.lineCap="round";for(let[_,f]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=_,i.strokeStyle=f,i.beginPath(),i.moveTo(d(e[0]),g(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(d(e[x]),g(e[x]),(d(e[x])+d(e[x+1]))/2,(g(e[x])+g(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(d(e.at(-1))-5,g(e.at(-1))-5,10,10)}k("#mpOpen").onclick=()=>{sn("mp"),xs(""),xs()};k("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));k("#ageGo").onclick=()=>{let n=+k("#ageMonth").value,t=+k("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){k("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);vt.set("mpAge",i>=13),k("#ageYear").value="",k("#ageMonth").value="",k("#mpNote").textContent="",xs(),k("#mp h2").focus()};k("#mpCreate").onclick=()=>J_(cx());var ry=()=>{let n=gp(k("#mpCode").value);n?J_(n):k("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};k("#mpJoin").onclick=ry;k("#mpCode").onkeydown=n=>{n.key==="Enter"&&ry()};k("#mpLeave").onclick=K_;k("#mpFollow").onclick=()=>{let n=ce&&[...ce.peers.values()].find(t=>t.k);n&&Hn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...xp.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(ce){ce.say(e),ma(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));k("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${ce.code}`:ce.code;try{await navigator.clipboard.writeText(t),k("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{k("#mpNote").textContent=t}};k("#mpTrack").append(new Option("Today's track",""),...si.map(([n,t],e)=>new Option(`${qe[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>k("#mpTrack").value?k("#mpTrack").value+(k("#mpMirror").checked?"m":"")+(k("#mpStorm").checked?"s":""):Zn()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])k(n).onclick=()=>{let e=t();ce?.go(e),Hn(e)};addEventListener("pagehide",()=>{ks(),ce?.leave()});k("#toToday").onclick=()=>{Ii=null,vc()};k("#random").onclick=()=>Hn("practice-"+Math.random().toString(36).slice(2,8));var Am=()=>Ie?ta(Ie)?Hw():Hn(Zu(Ie)):(ce?.go(nt.id),Hn(nt.id));k("#again").onclick=Am;k("#restart").onclick=()=>Hn(nt.id);k("#resume").onclick=Bf;async function oy(n,t){if(li&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{k("#resNote").textContent=t}}k("#watch").onclick=()=>{Oe.paused=!1,vm("watch")};k("#events").onclick=()=>{Qw(),sn("eventList")};k("#eventsBack").onclick=()=>sn("pause");function Qw(){k("#eventRows").replaceChildren(...nt.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{F_(n.x,n.z,n.h),Bf(),gi(n.name,1.6)},t.append(e,i,r),t}))}k("#photo").onclick=()=>{Oe.shot="Free",Oe.free.yaw=b.h+2.6,vm("photo")};k("#filmBack").onclick=Mm;k("#filmPlay").onclick=()=>{Oe.paused=!Oe.paused,yc()};k("#filmSpeed").onclick=()=>{Oe.speed={1:.5,.5:.25,.25:1}[Oe.speed],yc()};k("#filmShot").onclick=()=>{Oe.shot=Ku[(Ku.indexOf(Oe.shot)+1)%Ku.length],yc()};k("#filmAt").oninput=n=>{Oe.seek(+n.target.value),Ye.clear(),_c()};k("#filmSnap").onclick=async()=>{un.render();let n=[Oi.gameName,nt.name+(nt.mirror?" (mirrored)":""),fn==="watch"&&oi(V_)].filter(Boolean).join(", ");k("#filmNote").textContent=await Ux(qs.domElement,n,`boot-sprint-${nt.id}.png`,li)};{let n=new Map,t=k("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?Ef(-r*.008,o*.006):n.size===2&&Ef(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>Ef(0,0,Math.exp(Ct(i.deltaY,-120,120)*.002)),{passive:!0})}k("#share").onclick=n=>oy(n.currentTarget,xm);k("#shareGhost").onclick=n=>oy(n.currentTarget,Cf);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?vc():sn(n.dataset.go));k("#mute").textContent=mi.muted?"Sound off":"Sound on";k("#mute").onclick=n=>{lf({muted:!mi.muted}),n.currentTarget.textContent=mi.muted?"Sound off":"Sound on",n.currentTarget.blur()};var A_=document.querySelectorAll("input.vol");for(let n of A_)n.value=Math.round(mi.volume*100),n.oninput=()=>{lf({volume:n.value/100});for(let t of A_)t.value=n.value},n.onchange=()=>Sn(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(Zr.volume*100),n.oninput=()=>{Yp(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,Wp,{capture:!0});k("#auto").checked=ys;k("#steerHelp").checked=Tf;k("#brakeDrift").checked=Xs;k("#auto").onchange=n=>{Rm(n.target.checked),vt.set("auto",ys)};k("#steerHelp").onchange=n=>{Tf=n.target.checked,vt.set("help",Tf)};k("#brakeDrift").onchange=n=>{Xs=n.target.checked,vt.set("brakeDrift",Xs),_r.words(li,ys,Xs)};function Rm(n){ys=n,k("#auto").checked=n,document.body.classList.toggle("auto",n),_r.words(li,ys,Xs)}Rm(ys);k("#pauseBtn").onclick=n=>{n.currentTarget.blur(),Of()};function kf(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===un.match);for(let n of Jr)k("#gfx-"+n).checked=un.settings[n];k("#gfxAuto").hidden=!un.chosen,k("#gfxNote").textContent=un.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${un.settings.level[0].toUpperCase()+un.settings.level.slice(1)}. It steps down if the race runs slowly.`}var ay=()=>{kf(),sn("gfx")},Cm=()=>sn(Gt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=ay;k("#gfxBack").onclick=Cm;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{un.pick(n.dataset.preset),kf()};for(let n of Jr)k("#gfx-"+n).onchange=t=>{un.toggle(n,t.target.checked),kf()};k("#gfxAuto").onclick=()=>{un.automatic(),kf(),k("#gfxBack").focus()};var eo=null;function no(n=""){k("#keyRows").replaceChildren(...Object.entries(ea).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=Zi(t).join(" or "),o.textContent=eo===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{eo=t,no(`Press the new key for "${e}". Esc cancels.`),k(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),k("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=Zi(t.dataset.key).join(" or ");_r.words(li,ys,Xs)}function tT(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=eo,e=ea[t][0];eo=null,n.code==="Escape"?no("Nothing changed."):no(Bx(t,n.code)?`"${e}" is now ${Zi(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),k(`#keyRows [data-action=${t}]`).focus()}k("#keysOpen").onclick=()=>{no(),sn("keys")};k("#keysReset").onclick=()=>{eo=null,zx(),no("The keys are back to how they started.")};k("#keysBack").onclick=k("#savesBack").onclick=()=>{eo=null,ay()};no();Hx().then(()=>no());var pm=!1;k("#savesOpen").onclick=()=>{pm=!1,k("#wipe").textContent="Delete everything saved",k("#saveNote").textContent="",k("#saveText").value="",sn("saves")};k("#saveCopy").onclick=async()=>{ks();let n=await Xx();k("#saveText").value=n;try{await navigator.clipboard.writeText(n),k("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{k("#saveText").select(),k("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};k("#saveLoad").onclick=async()=>{let n=await $x(k("#saveText").value);if(n<0)return void(k("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");k("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,Pp(),setTimeout(()=>location.reload(),1400)};k("#wipe").onclick=()=>{if(!pm){pm=!0,k("#wipe").textContent="Press again to delete it all",k("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}Pp(),vt.drop(()=>!0),location.reload()};var ly=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(k("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?Mm():e&&n.target!==k("#filmAt")?(n.preventDefault(),Ef(...e)):n.code==="Space"&&fn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),k("#filmPlay").click());return}if(eo)return void tT(n);if(n.code==="Escape")return k("#gfx").classList.contains("on")?Cm():void(Gt==="paused"?Bf():Of());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(Gt==="done")return Am();if(Gt==="menu"&&k("#title").classList.contains("on"))return Hn(Ii?.id||Zn())}if(Gt!=="race"&&Gt!=="done")return;let t=ju(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!(Ie&&Gt==="done"))return Hn(nt.id);if(Gt==="race"){if(t==="camera")return iy();if(t==="reset"&&He<=0)return Nf();if(t==="nitro"){n.preventDefault(),n.repeat||xc();return}ly.includes(t)&&(Ze[t]=!0,n.preventDefault(),li&&cy(!1),!n.repeat&&(t==="drift"||t==="brake"&&Xs)&&(b.tap=.2))}}});addEventListener("keyup",n=>{let t=ju(n.code);ly.includes(t)&&(Ze[t]=!1)});addEventListener("blur",Of);addEventListener("contextmenu",n=>{Gt==="race"&&n.preventDefault()});function cy(n){n===li&&document.body.classList.contains("touch")===n||(li=n,document.body.classList.toggle("touch",n),Rm(vt.get("auto")??n))}li&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&cy(!0)},{capture:!0});var eT=p_(Ze,n=>{if(k("#film").classList.contains("on")){(n==="ok"||n==="pause")&&Mm();return}n==="pause"?k("#gfx").classList.contains("on")?Cm():Gt==="paused"?Bf():Of():n==="reset"&&Gt==="race"&&He<=0?Nf():n==="nitro"?xc():n==="ok"&&(Gt==="done"||Gt==="menu"&&k("#title").classList.contains("on"))&&(Gt==="done"?Am():Hn(Ii?.id||Zn()))});document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),Ze[n.dataset.k]=e,e&&b&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&Xs)&&(b.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var io=k("#steer"),mm=io.querySelectorAll("b"),pc=null,hy=n=>{let t=io.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);Ze.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),mm[0].classList.toggle("on",Ze.axis>0),mm[1].classList.toggle("on",Ze.axis<0)},nT=n=>{if(n.pointerId===pc){pc=null,Ze.axis=0;for(let t of mm)t.classList.remove("on")}};io.addEventListener("pointerdown",n=>{n.preventDefault(),pc=n.pointerId,io.setPointerCapture?.(pc),hy(n)});io.addEventListener("pointermove",n=>{n.pointerId===pc&&hy(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])io.addEventListener(n,nT);io.addEventListener("contextmenu",n=>n.preventDefault());k("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),xc()});k("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());k("#tNitro").onclick=n=>{n.detail===0&&xc()};k("#tReset").onclick=()=>{Gt==="race"&&He<=0&&Nf()};var Sf=0,tm=0;function iT(n){Gt==="race"&&(Sf++,tm+=n,!(Sf<120)&&(tm/Sf>1/35&&un.slow(),Sf=tm=0))}var xa=!!vt.get("fps"),em=0,nm=performance.now();k("#fps").hidden=!xa;k("#gfx-fps").checked=xa;k("#gfx-fps").onchange=n=>{xa=n.target.checked,vt.set("fps",xa),k("#fps").hidden=!xa};function sT(n){em++,!(n-nm<500)&&(xa&&(k("#fps").textContent=`${Math.round(em*1e3/(n-nm))} fps`),em=0,nm=n)}var ya=1/120,R_=performance.now(),cc=0,Lf=0,Hs=null,Vs=Se.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function rT(){Hs={P:b,x:b.x,y:b.y,z:b.z,h:b.h},Se.forEach((n,t)=>Vs[t].from.copy(Vs[t].to)),k_(ya),H_(ya),Se.forEach((n,t)=>{Vs[t].to.copy(n.car.position),Vs[t].from.distanceToSquared(Vs[t].to)>16&&Vs[t].from.copy(Vs[t].to)})}function oT(n,t){if(Gt!=="race"||Hs?.P!==b||Math.hypot(b.x-Hs.x,b.z-Hs.z)>4)return Lf=0,If(n,t);let e=cc/ya,{x:i,y:s,z:r,h:o}=b;Lf=ya-cc,b.x=Ne(Hs.x,i,e),b.y=Ne(Hs.y,s,e),b.z=Ne(Hs.z,r,e),b.h=Hs.h+Ge(Hs.h,o)*e,nt.roam||Se.forEach((a,l)=>a.car.position.lerpVectors(Vs[l].from,Vs[l].to,e)),If(n,t),Object.assign(b,{x:i,y:s,z:r,h:o})}function uy(n){let t=Math.min(.1,(n-R_)/1e3);for(R_=n,cc+=t,D_=eT(),iT(t),sT(n);cc>=ya;)Gt==="race"&&rT(),cc-=ya;Gt==="done"&&!fn&&!ce&&!In&&(G_-=t)<0&&W_("back"),fn==="photo"?(If(0,n),hf(!1,0)):fn?(Bw(t),If(Oe.paused?0:t*Oe.speed,n)):Gt!=="paused"?oT(t,n):(hf(!1,0),j_()),am>0&&(am-=t)<=0&&(k("#msg").textContent=""),cm>0&&(cm-=t)<=0&&(k("#toast").textContent=""),un.render(),requestAnimationFrame(uy)}i_();Dp();vc();var C_=location.hash.startsWith("#room=")&&gp(location.hash);C_&&(k("#mpCode").value=C_,sn("mp"),xs(Oi.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(uy);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={keys:Ze,step:n=>{k_(n),H_(n)},start:Hn,rivals:Se,nitro:xc,get P(){return b},get track(){return nt},get state(){return Gt},get clock(){return Pe},gfx:un,skip:()=>{He=0},respawn:Nf,get share(){return xm},get ghostLink(){return Cf},get guest(){return ai},get rec(){return to},packGhost:_p,unpackGhost:yp,makeBand:qp,get cup(){return Ie},add:gn,most:Hl,goals:rf,badges:of,total:Qe,stars:Yr,reel:Oe,get film(){return fn},get late(){return Lf},camera:we,renderer:qs});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
