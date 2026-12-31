(()=>{var bm=0,If=1,Em=2;var br=1,wm=2,Ro=3,er=0,vn=1,Oe=2,Ss=0,nr=1,zn=2,Pf=3,Lf=4,Tm=5;var Er=100,Am=101,Rm=102,Cm=103,Im=104,Pm=200,Lm=201,Dm=202,Nm=203,Df=204,Nf=205,Um=206,Fm=207,Om=208,Bm=209,zm=210,km=211,Hm=212,Gm=213,Vm=214,Sc=0,bc=1,Ec=2,co=3,wc=4,Tc=5,Ac=6,Rc=7,Va=0,Wm=1,Xm=2,is=0,Wa=1,Xa=2,qa=3,wr=4,Ya=5,$a=6,Za=7;var Uf=300,bs=301,ir=302,Ja=303,Ka=304,qs=1e3,Zi=1001,Cc=1002,en=1003,ih=1004;var Ff=1005;var qn=1006,qm=1007;var Tr=1008;var ni=1009,Of=1010,Bf=1011,Co=1012,sh=1013,ki=1014,$n=1015,yn=1016,rh=1017,oh=1018,Ar=1020,zf=35902,kf=35899,Hf=1021,Gf=1022,Hi=1023,Ki=1026,ss=1027,ah=1028,lh=1029,sr=1030,ch=1031;var hh=1033,ja=33776,Qa=33777,tl=33778,el=33779,uh=35840,fh=35841,dh=35842,ph=35843,mh=36196,gh=37492,xh=37496,_h=37488,vh=37489,nl=37490,yh=37491,Mh=37808,Sh=37809,bh=37810,Eh=37811,wh=37812,Th=37813,Ah=37814,Rh=37815,Ch=37816,Ih=37817,Ph=37818,Lh=37819,Dh=37820,Nh=37821,Uh=36492,Fh=36494,Oh=36495,Bh=36283,zh=36284,il=36285,kh=36286;var pa=2300,Ic=2301,yc=2302,_f=2303,vf=2400,yf=2401,Mf=2402;var Ym=3200;var Io=0,$m=1,Es="",xn="srgb",ma="srgb-linear",ga="linear",Ne="srgb";var Mc=7680;var Zm=519,Jm=512,Km=513,jm=514,Vf=515,Qm=516,tg=517,Wf=518,Xf=519,qf=35044;var Yf="300 es",Si=2e3,ho=2001;function Gx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Vx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Vx.Float16Array=Float16Array);function Wx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function eg(){let n=xa("canvas");return n.style.display="block",n}var Dp={},uo=null;function _a(...n){let t="THREE."+n.shift();uo?uo("log",t,...n):console.log(t,...n)}function ng(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ie(...n){n=ng(n);let t="THREE."+n.shift();if(uo)uo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function se(...n){n=ng(n);let t="THREE."+n.shift();if(uo)uo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function bi(...n){let t=n.join(" ");t in Dp||(Dp[t]=!0,ie(...n))}function ig(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var sg={[Sc]:Sc,[Ec]:Ac,[wc]:wc,[co]:Tc,[bc]:bc,[Ac]:Ec,[Rc]:Rc,[Tc]:co},ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Np=1234567,ha=Math.PI/180,fo=180/Math.PI;function ws(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function me(n,t,e){return Math.max(t,Math.min(e,n))}function $f(n,t){return(n%t+t)%t}function Xx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function qx(n,t,e){return n!==t?(e-n)/(t-n):0}function ua(n,t,e){return(1-e)*n+e*t}function Yx(n,t,e,i){return ua(n,t,1-Math.exp(-e*i))}function $x(n,t=1){return t-Math.abs($f(n,t*2)-t)}function Zx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Jx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Kx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function jx(n,t){return n+Math.random()*(t-n)}function Qx(n){return n*(.5-Math.random())}function t_(n){n!==void 0&&(Np=n);let t=Np+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function e_(n){return n*ha}function n_(n){return n*fo}function i_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function s_(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function sl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function r_(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),m=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*m,a*c);break;case"YXY":n.set(l*m,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*m,a*h,a*c);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Jf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Gh={DEG2RAD:ha,RAD2DEG:fo,generateUUID:ws,clamp:me,euclideanModulo:$f,mapLinear:Xx,inverseLerp:qx,lerp:ua,damp:Yx,pingpong:$x,smoothstep:Zx,smootherstep:Jx,randInt:Kx,randFloat:jx,randFloatSpread:Qx,seededRandom:t_,degToRad:e_,radToDeg:n_,isPowerOfTwo:i_,ceilPowerOfTwo:s_,floorPowerOfTwo:sl,setQuaternionFromProperEuler:r_,normalize:Jf,denormalize:Zf},ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ei=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==m||h!==g){let p=l*d+c*m+h*g+u*_;p<0&&(d=-d,m=-m,g=-g,_=-_,p=-p);let x=1-a;if(p<.9995){let y=Math.acos(p),E=Math.sin(y);x=Math.sin(x*y)/E,a=Math.sin(a*y)/E,l=l*x+d*a,c=c*x+m*a,h=h*x+g*a,u=u*x+_*a}else{l=l*x+d*a,c=c*x+m*a,h=h*x+g*a,u=u*x+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*m-c*d,t[e+1]=l*g+h*d+c*u-a*m,t[e+2]=c*g+h*m+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Up.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Up.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wu.copy(this).projectOnVector(t),this.sub(Wu)}reflect(t){return this.sub(Wu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wu=new B,Up=new Ei,ue=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],m=i[5],g=i[8],_=s[0],p=s[3],x=s[6],y=s[1],E=s[4],M=s[7],T=s[2],v=s[5],f=s[8];return r[0]=o*_+a*y+l*T,r[3]=o*p+a*E+l*v,r[6]=o*x+a*M+l*f,r[1]=c*_+h*y+u*T,r[4]=c*p+h*E+u*v,r[7]=c*x+h*M+u*f,r[2]=d*_+m*y+g*T,r[5]=d*p+m*E+g*v,r[8]=d*x+m*M+g*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,m=c*r-o*l,g=e*u+i*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xu.makeScale(t,e)),this}rotate(t){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xu.makeRotation(-t)),this}translate(t,e){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xu=new ue,Fp=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Op=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o_(){let n={enabled:!0,workingColorSpace:ma,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ma]:{primaries:t,whitePoint:i,transfer:ga,toXYZ:Fp,fromXYZ:Op,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:Fp,fromXYZ:Op,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}var ye=o_();function xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wr,Pc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Wr===void 0&&(Wr=xa("canvas")),Wr.width=t.width,Wr.height=t.height;let s=Wr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Wr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xs(e[i]/255)*255):e[i]=xs(e[i]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},a_=0,po=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qu(s[o].image)):r.push(qu(s[o]))}else r=qu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function qu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Pc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var l_=0,Yu=new B,Yn=class n extends ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Zi,s=Zi,r=qn,o=Tr,a=Hi,l=ni,c=n.DEFAULT_ANISOTROPY,h=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=ws(),this.name="",this.source=new po(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yu).x}get height(){return this.source.getSize(Yu).y}get depth(){return this.source.getSize(Yu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qs:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case Cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qs:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case Cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=Uf;Yn.DEFAULT_ANISOTROPY=1;var Ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],_=l[2],p=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(m+1)/2,T=(x+1)/2,v=(h+d)/4,f=(u+_)/4,S=(g+p)/4;return E>M&&E>T?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=v/i,r=f/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=v/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=f/r,s=S/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+m+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lc=class extends ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Yn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new po(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Lc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},va=class extends Yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends Yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ie=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,d,m,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,m,g,_,p)}set(t,e,i,s,r,o,a,l,c,h,u,d,m,g,_,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=m,x[7]=g,x[11]=_,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Xr.setFromMatrixColumn(t,0).length(),r=1/Xr.setFromMatrixColumn(t,1).length(),o=1/Xr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,m=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,m=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,m=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,m=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-m,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,m=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(c_,t,h_)}lookAt(t,e,i){let s=this.elements;return ai.subVectors(t,e),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Gs.crossVectors(i,ai),Gs.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Gs.crossVectors(i,ai)),Gs.normalize(),zl.crossVectors(ai,Gs),s[0]=Gs.x,s[4]=zl.x,s[8]=ai.x,s[1]=Gs.y,s[5]=zl.y,s[9]=ai.y,s[2]=Gs.z,s[6]=zl.z,s[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],m=i[13],g=i[2],_=i[6],p=i[10],x=i[14],y=i[3],E=i[7],M=i[11],T=i[15],v=s[0],f=s[4],S=s[8],P=s[12],R=s[1],N=s[5],z=s[9],U=s[13],O=s[2],q=s[6],V=s[10],Y=s[14],Z=s[3],G=s[7],X=s[11],ct=s[15];return r[0]=o*v+a*R+l*O+c*Z,r[4]=o*f+a*N+l*q+c*G,r[8]=o*S+a*z+l*V+c*X,r[12]=o*P+a*U+l*Y+c*ct,r[1]=h*v+u*R+d*O+m*Z,r[5]=h*f+u*N+d*q+m*G,r[9]=h*S+u*z+d*V+m*X,r[13]=h*P+u*U+d*Y+m*ct,r[2]=g*v+_*R+p*O+x*Z,r[6]=g*f+_*N+p*q+x*G,r[10]=g*S+_*z+p*V+x*X,r[14]=g*P+_*U+p*Y+x*ct,r[3]=y*v+E*R+M*O+T*Z,r[7]=y*f+E*N+M*q+T*G,r[11]=y*S+E*z+M*V+T*X,r[15]=y*P+E*U+M*Y+T*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],g=t[3],_=t[7],p=t[11],x=t[15],y=l*m-c*d,E=a*m-c*u,M=a*d-l*u,T=o*m-c*h,v=o*d-l*h,f=o*u-a*h;return e*(_*y-p*E+x*M)-i*(g*y-p*T+x*v)+s*(g*E-_*T+x*f)-r*(g*M-_*v+p*f)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],g=t[12],_=t[13],p=t[14],x=t[15],y=e*a-i*o,E=e*l-s*o,M=e*c-r*o,T=i*l-s*a,v=i*c-r*a,f=s*c-r*l,S=h*_-u*g,P=h*p-d*g,R=h*x-m*g,N=u*p-d*_,z=u*x-m*_,U=d*x-m*p,O=y*U-E*z+M*N+T*R-v*P+f*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/O;return t[0]=(a*U-l*z+c*N)*q,t[1]=(s*z-i*U-r*N)*q,t[2]=(_*f-p*v+x*T)*q,t[3]=(d*v-u*f-m*T)*q,t[4]=(l*R-o*U-c*P)*q,t[5]=(e*U-s*R+r*P)*q,t[6]=(p*M-g*f-x*E)*q,t[7]=(h*f-d*M+m*E)*q,t[8]=(o*z-a*R+c*S)*q,t[9]=(i*R-e*z-r*S)*q,t[10]=(g*v-_*M+x*y)*q,t[11]=(u*M-h*v-m*y)*q,t[12]=(a*P-o*N-l*S)*q,t[13]=(e*N-i*P+s*S)*q,t[14]=(_*E-g*T-p*y)*q,t[15]=(h*T-u*E+d*y)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,m=r*h,g=r*u,_=o*h,p=o*u,x=a*u,y=l*c,E=l*h,M=l*u,T=i.x,v=i.y,f=i.z;return s[0]=(1-(_+x))*T,s[1]=(m+M)*T,s[2]=(g-E)*T,s[3]=0,s[4]=(m-M)*v,s[5]=(1-(d+x))*v,s[6]=(p+y)*v,s[7]=0,s[8]=(g+E)*f,s[9]=(p-y)*f,s[10]=(1-(d+_))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Xr.set(s[0],s[1],s[2]).length(),a=Xr.set(s[4],s[5],s[6]).length(),l=Xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ni.copy(this);let c=1/o,h=1/a,u=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,e.setFromRotationMatrix(Ni),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Si,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),m=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Si)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ho)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Si,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),m=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Si)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===ho)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Xr=new B,Ni=new Ie,c_=new B(0,0,0),h_=new B(1,1,1),Gs=new B,zl=new B,ai=new B,Bp=new Ie,zp=new Ei,ci=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zp.setFromEuler(this),this.setFromQuaternion(zp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},u_=0,kp=new B,qr=new Ei,fs=new Ie,kl=new B,Qo=new B,f_=new B,d_=new Ei,Hp=new B(1,0,0),Gp=new B(0,1,0),Vp=new B(0,0,1),Wp={type:"added"},p_={type:"removed"},Yr={type:"childadded",child:null},$u={type:"childremoved",child:null},Zu=!0,Ju=!0,nn=class n extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new ci,i=new Ei,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new ue}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Zu,this.matrixWorldAutoUpdate=Ju,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(Hp,t)}rotateY(t){return this.rotateOnAxis(Gp,t)}rotateZ(t){return this.rotateOnAxis(Vp,t)}translateOnAxis(t,e){return kp.copy(t).applyQuaternion(this.quaternion),this.position.add(kp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hp,t)}translateY(t){return this.translateOnAxis(Gp,t)}translateZ(t){return this.translateOnAxis(Vp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?kl.copy(t):kl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(Qo,kl,this.up):fs.lookAt(kl,Qo,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(fs),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wp),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(p_),$u.child=t,this.dispatchEvent($u),$u.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wp),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,t,f_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,d_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ju}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ju=t}};nn.DEFAULT_UP=new B(0,1,0);var De=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},m_={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),x=this._getHandJoint(c,_);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(m_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new De;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Ku(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ye.workingColorSpace){if(t=$f(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ku(o,r,t+1/3),this.g=Ku(o,r,t),this.b=Ku(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function i(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let i=rg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=lo(t.r),this.g=lo(t.g),this.b=lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return ye.workingToColorSpace(Bn.copy(this),t),Math.round(me(Bn.r*255,0,255))*65536+Math.round(me(Bn.g*255,0,255))*256+Math.round(me(Bn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(Bn.copy(this),e);let i=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=xn){ye.workingToColorSpace(Bn.copy(this),t);let e=Bn.r,i=Bn.g,s=Bn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(ur),Ui.s===0&&(Ui.h=ur.h),ur.s===0&&(ur.h=Ui.h);let i=ua(Ui.h,ur.h,e),s=ua(Ui.s,ur.s,e),r=ua(Ui.l,ur.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new yt;yt.NAMES=rg;var gr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new yt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xr=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new B,ds=new B,ju=new B,ps=new B,$r=new B,Zr=new B,Xp=new B,Qu=new B,tf=new B,ef=new B,nf=new Ge,sf=new Ge,rf=new Ge,go=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fi.subVectors(s,e),ds.subVectors(i,e),ju.subVectors(t,e);let o=Fi.dot(Fi),a=Fi.dot(ds),l=Fi.dot(ju),c=ds.dot(ds),h=ds.dot(ju),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(o,ps.y),l.addScaledVector(a,ps.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return nf.setScalar(0),sf.setScalar(0),rf.setScalar(0),nf.fromBufferAttribute(t,e),sf.fromBufferAttribute(t,i),rf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(nf,r.x),o.addScaledVector(sf,r.y),o.addScaledVector(rf,r.z),o}static isFrontFacing(t,e,i,s){return Fi.subVectors(i,e),ds.subVectors(t,e),Fi.cross(ds).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Fi.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;$r.subVectors(s,i),Zr.subVectors(r,i),Qu.subVectors(t,i);let l=$r.dot(Qu),c=Zr.dot(Qu);if(l<=0&&c<=0)return e.copy(i);tf.subVectors(t,s);let h=$r.dot(tf),u=Zr.dot(tf);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector($r,o);ef.subVectors(t,r);let m=$r.dot(ef),g=Zr.dot(ef);if(g>=0&&m<=g)return e.copy(r);let _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Zr,a);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Xp.subVectors(r,s),a=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(Xp,a);let x=1/(p+_+d);return o=_*x,a=d*x,e.copy(i).addScaledVector($r,o).addScaledVector(Zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Oi):Oi.fromBufferAttribute(r,o),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hl.copy(i.boundingBox)),Hl.applyMatrix4(t.matrixWorld),this.union(Hl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ta),Gl.subVectors(this.max,ta),Jr.subVectors(t.a,ta),Kr.subVectors(t.b,ta),jr.subVectors(t.c,ta),!of(g_,Jr,Kr,jr,Gl)))return!1;Vs.subVectors(Kr,Jr),Ws.subVectors(jr,Kr),fr.subVectors(Jr,jr);let e=[0,-Vs.z,Vs.y,0,-Ws.z,Ws.y,0,-fr.z,fr.y,Vs.z,0,-Vs.x,Ws.z,0,-Ws.x,fr.z,0,-fr.x,-Vs.y,Vs.x,0,-Ws.y,Ws.x,0,-fr.y,fr.x,0];return of(e,Jr,Kr,jr,Gl)?(Vl.crossVectors(Vs,Ws),e=[Vl.x,Vl.y,Vl.z],of(e,Jr,Kr,jr,Gl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ms=[new B,new B,new B,new B,new B,new B,new B,new B],Oi=new B,Hl=new Qi,Jr=new B,Kr=new B,jr=new B,Vs=new B,Ws=new B,fr=new B,ta=new B,Gl=new B,Vl=new B,dr=new B,g_=[1,0,0,0,1,0,0,0,1];function of(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){dr.fromArray(n,r);let a=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),l=t.dot(dr),c=e.dot(dr),h=i.dot(dr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var un=new B,Wl=new ht,x_=0,Ye=class extends ji{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=qf,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=t!==void 0?Hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Wl.fromBufferAttribute(this,e),Wl.applyMatrix3(t),this.setXY(e,Wl.x,Wl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jf(t,this.array)}};var xo=class extends Ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _o=class extends Ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends Ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},__=new Qi,ea=new B,af=new B,ts=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):__.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ea.subVectors(t,this.center);let e=ea.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ea,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(af.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ea.copy(t.center).add(af)),this.expandByPoint(ea.copy(t.center).sub(af))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},v_=0,Mi=new Ie,lf=new nn,Qr=new B,li=new Qi,na=new Qi,Yi=new B,Xl=new B,ql=new B,pe=class n extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gx(t)?_o:xo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ue().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,i){return Mi.makeTranslation(t,e,i),this.applyMatrix4(Mi),this}scale(t,e,i){return Mi.makeScale(t,e,i),this.applyMatrix4(Mi),this}lookAt(t){return lf.lookAt(t),lf.updateMatrix(),this.applyMatrix4(lf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Xl.addVectors(this.boundingBox.min,li.min),ql.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Xl),this.boundingBox.expandByPoint(ql)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];na.setFromBufferAttribute(a),this.morphTargetsRelative?(Xl.addVectors(li.min,na.min),ql.addVectors(li.max,na.max),li.expandByPoint(Xl),li.expandByPoint(ql)):(li.expandByPoint(na.min),li.expandByPoint(na.max))}li.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Yi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Yi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yi.fromBufferAttribute(a,c),l&&(Qr.fromBufferAttribute(t,c),Yi.add(Qr)),s=Math.max(s,i.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ye(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new B,l[P]=new B;let h=new B,u=new B,d=new B,m=new ht,g=new ht,_=new ht,p=new B,x=new B;function y(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),m.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),u.sub(h),d.sub(h),g.sub(m),_.sub(m);let z=1/(g.x*_.y-_.x*g.y);isFinite(z)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(z),x.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(z),a[P].add(p),a[R].add(p),a[N].add(p),l[P].add(x),l[R].add(x),l[N].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,R=E.length;P<R;++P){let N=E[P],z=N.start,U=N.count;for(let O=z,q=Math.min(t.count,z+U);O<q;O+=3)y(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new B,T=new B,v=new B,f=new B;function S(P){v.fromBufferAttribute(s,P),f.copy(v);let R=a[P];M.copy(R),M.sub(v.multiplyScalar(v.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(f.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(f,M).normalize()),T.crossVectors(f,R);let z=T.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,z)}for(let P=0,R=i.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Yi.fromBufferAttribute(t,e),Yi.normalize(),t.setXYZ(e,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*h;for(let x=0;x<h;x++)d[g++]=c[m++]}return new Ye(d,h,u)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=t(d,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ma=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qf,this.updateRanges=[],this.version=0,this.uuid=ws()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=qp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=qp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function qp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ws()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Wn=new B,vo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Hh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){_a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){_a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jf(t,this.data.array)}},cf=new B,y_=new B,M_=new ue,Bi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=cf.subVectors(i,e).cross(y_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(cf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||M_.getNormalMatrix(t),s=this.coplanarPoint(cf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},S_=0,hi=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S_++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=nr,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Df,this.blendDst=Nf,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mc,this.stencilZFail=Mc,this.stencilZPass=Mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Bi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ht().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wi=class extends hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},to,ia=new B,eo=new B,no=new B,io=new ht,sa=new ht,og=new Ie,Yl=new B,ra=new B,$l=new B,Yp=new ht,hf=new ht,$p=new ht,zi=class extends nn{constructor(t=new wi){if(super(),this.isSprite=!0,this.type="Sprite",to===void 0){to=new pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ma(e,5);to.setIndex([0,1,2,0,2,3]),to.setAttribute("position",new vo(i,3,0,!1)),to.setAttribute("uv",new vo(i,2,3,!1))}this.geometry=to,this.material=t,this.center=new ht(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),eo.setFromMatrixScale(this.matrixWorld),og.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&eo.multiplyScalar(-no.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Zl(Yl.set(-.5,-.5,0),no,o,eo,s,r),Zl(ra.set(.5,-.5,0),no,o,eo,s,r),Zl($l.set(.5,.5,0),no,o,eo,s,r),Yp.set(0,0),hf.set(1,0),$p.set(1,1);let a=t.ray.intersectTriangle(Yl,ra,$l,!1,ia);if(a===null&&(Zl(ra.set(-.5,.5,0),no,o,eo,s,r),hf.set(0,1),a=t.ray.intersectTriangle(Yl,$l,ra,!1,ia),a===null))return;let l=t.ray.origin.distanceTo(ia);l<t.near||l>t.far||e.push({distance:l,point:ia.clone(),uv:go.getInterpolation(ia,Yl,ra,$l,Yp,hf,$p,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Zl(n,t,e,i,s,r){io.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(sa.x=r*io.x-s*io.y,sa.y=s*io.x+r*io.y):sa.copy(io),n.copy(t),n.x+=sa.x,n.y+=sa.y,n.applyMatrix4(og)}var gs=new B,uf=new B,Jl=new B,Kl=new B,yo=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gs.copy(this.origin).addScaledVector(this.direction,e),gs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){uf.copy(t).add(e).multiplyScalar(.5),Jl.copy(e).sub(t).normalize(),Kl.copy(this.origin).sub(uf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Jl),a=Kl.dot(this.direction),l=-Kl.dot(Jl),c=Kl.lengthSq(),h=Math.abs(1-o*o),u,d,m,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,m=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(uf).addScaledVector(Jl,d),m}intersectSphere(t,e){if(t.radius<0)return null;gs.subVectors(t.center,this.origin);let i=gs.dot(this.direction),s=gs.dot(gs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,m=t.z-o.z,g=e.x-o.x,_=e.y-o.y,p=e.z-o.z,x=i.x-o.x,y=i.y-o.y,E=i.z-o.z,M=Math.abs(l),T=Math.abs(c),v=Math.abs(h),f,S,P,R,N,z,U,O,q,V,Y,Z;if(M>=T&&M>=v?(P=l,z=u,q=g,Z=x,l>=0?(f=c,S=h,R=d,N=m,U=_,O=p,V=y,Y=E):(f=h,S=c,R=m,N=d,U=p,O=_,V=E,Y=y)):T>=v?(P=c,z=d,q=_,Z=y,c>=0?(f=h,S=l,R=m,N=u,U=p,O=g,V=E,Y=x):(f=l,S=h,R=u,N=m,U=g,O=p,V=x,Y=E)):(P=h,z=m,q=p,Z=E,h>=0?(f=l,S=c,R=u,N=d,U=g,O=_,V=x,Y=y):(f=c,S=l,R=d,N=u,U=_,O=g,V=y,Y=x)),P===0)return null;let G=f/P,X=S/P,ct=1/P,ut=R-G*z,Tt=N-X*z,st=U-G*q,vt=O-X*q,xt=V-G*Z,It=Y-X*Z,St=xt*vt-It*st,kt=ut*It-Tt*xt,Qt=st*Tt-vt*ut;if(s){if(St<0||kt<0||Qt<0)return null}else if((St<0||kt<0||Qt<0)&&(St>0||kt>0||Qt>0))return null;let zt=St+kt+Qt;if(zt===0)return null;let ne=ct*(St*z+kt*q+Qt*Z);return(zt>0?ne<0:ne>0)?null:this.at(ne/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zp=new Ie,pr=new yo,jl=new ts,Jp=new B,Ql=new B,tc=new B,ec=new B,Kp=new B,jp=new B,Qp=new B,nc=new ht,ic=new ht,sc=new ht,ff=new Ge,rc=new Ge,tm=new B,oc=new B,he=class extends nn{constructor(t=new pe,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){rc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(ff.fromBufferAttribute(o[c],e),a?rc.addScaledVector(ff,u):rc.addScaledVector(ff.sub(i),u))}i.add(rc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jl.copy(i.boundingSphere),jl.applyMatrix4(r),pr.copy(t.ray).recast(t.near),!(jl.containsPoint(pr.origin)===!1&&(pr.intersectSphere(jl,Jp)===null||pr.origin.distanceToSquared(Jp)>(t.far-t.near)**2))&&(Zp.copy(r).invert(),pr.copy(t.ray).applyMatrix4(Zp),!(i.boundingBox!==null&&pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,pr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],x=o[p.materialIndex],y=Math.max(p.start,m.start),E=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let M=y,T=E;M<T;M+=3){let v=a.getX(M),f=a.getX(M+1),S=a.getX(M+2);s=ac(this,x,t,i,c,h,u,v,f,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,x=_;p<x;p+=3){let y=a.getX(p),E=a.getX(p+1),M=a.getX(p+2);s=ac(this,o,t,i,c,h,u,y,E,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],x=o[p.materialIndex],y=Math.max(p.start,m.start),E=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=y,T=E;M<T;M+=3){let v=M,f=M+1,S=M+2;s=ac(this,x,t,i,c,h,u,v,f,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,x=_;p<x;p+=3){let y=p,E=p+1,M=p+2;s=ac(this,o,t,i,c,h,u,y,E,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function b_(n,t,e,i,s,r,o,a){let l;if(t.side===vn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===er,a),l===null)return null;oc.copy(a),oc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(oc);return c<e.near||c>e.far?null:{distance:c,point:oc.clone(),object:n}}function ac(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Ql),n.getVertexAttribute("position",l,tc),n.getVertexAttribute("position",c,ec);let h=b_(n,t,e,i,Ql,tc,ec,tm);if(h){let u=new B;go.getBarycoord(tm,Ql,tc,ec,u),s&&(n.getVertexAttribute("uv",a,nc),n.getVertexAttribute("uv",l,ic),n.getVertexAttribute("uv",c,sc),h.uv=new ht().addScaledVector(nc,u.x).addScaledVector(ic,u.y).addScaledVector(sc,u.z)),r&&(n.getVertexAttribute("uv1",a,nc),n.getVertexAttribute("uv1",l,ic),n.getVertexAttribute("uv1",c,sc),h.uv1=new ht().addScaledVector(nc,u.x).addScaledVector(ic,u.y).addScaledVector(sc,u.z)),o&&(n.getVertexAttribute("normal",a,Kp),n.getVertexAttribute("normal",l,jp),n.getVertexAttribute("normal",c,Qp),h.normal=new B().addScaledVector(Kp,u.x).addScaledVector(jp,u.y).addScaledVector(Qp,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};go.getNormal(Ql,tc,ec,d.normal),h.face=d,h.barycoord=u}return h}var Sa=class extends Yn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=en,h=en,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mo=class extends Ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},so=new Ie,em=new Ie,lc=[],nm=new Qi,E_=new Ie,oa=new he,aa=new ts,_s=class extends he{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,E_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,so),nm.copy(t.boundingBox).applyMatrix4(so),this.boundingBox.union(nm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,so),aa.copy(t.boundingSphere).applyMatrix4(so),this.boundingSphere.union(aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(i),t.ray.intersectsSphere(aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,so),em.multiplyMatrices(i,so),oa.matrixWorld=em,oa.raycast(t,lc);for(let o=0,a=lc.length;o<a;o++){let l=lc[o];l.instanceId=r,l.object=this,e.push(l)}lc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sa(new Float32Array(s*this.count),s,this.count,ah,$n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},mr=new ts,w_=new ht(.5,.5),cc=new B,Ys=class{constructor(t=new Bi,e=new Bi,i=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],m=r[7],g=r[8],_=r[9],p=r[10],x=r[11],y=r[12],E=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,m-h,x-g,T-y).normalize(),s[1].setComponents(c+o,m+h,x+g,T+y).normalize(),s[2].setComponents(c+a,m+u,x+_,T+E).normalize(),s[3].setComponents(c-a,m-u,x-_,T-E).normalize(),i)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,m-d,x-p,T-M).normalize();else if(s[4].setComponents(c-l,m-d,x-p,T-M).normalize(),e===Si)s[5].setComponents(c+l,m+d,x+p,T+M).normalize();else if(e===ho)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(t){mr.center.set(0,0,0);let e=w_.distanceTo(t.center);return mr.radius=.7071067811865476+e,mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(cc.x=s.normal.x>0?t.max.x:t.min.x,cc.y=s.normal.y>0?t.max.y:t.min.y,cc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},im=new Ie,Nc=class n{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];im.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ys),i[s].setFromProjectionMatrix(im,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ys),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var $s=class extends hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Uc=new B,Fc=new B,sm=new Ie,la=new yo,hc=new ts,df=new B,rm=new B,Oc=class extends nn{constructor(t=new pe,e=new $s){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Uc.fromBufferAttribute(e,s-1),Fc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Uc.distanceTo(Fc);t.setAttribute("lineDistance",new Vt(i,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hc.copy(i.boundingSphere),hc.applyMatrix4(s),hc.radius+=r,t.ray.intersectsSphere(hc)===!1)return;sm.copy(s).invert(),la.copy(t.ray).applyMatrix4(sm);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=m,p=g-1;_<p;_+=c){let x=h.getX(_),y=h.getX(_+1),E=uc(this,t,la,l,x,y,_);E&&e.push(E)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(m),x=uc(this,t,la,l,_,p,g-1);x&&e.push(x)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=m,p=g-1;_<p;_+=c){let x=uc(this,t,la,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=uc(this,t,la,l,g-1,m,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function uc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Uc.fromBufferAttribute(a,s),Fc.fromBufferAttribute(a,r),e.distanceSqToSegment(Uc,Fc,df,rm)>i)return;df.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(df);if(!(c<t.near||c>t.far))return{distance:c,point:rm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var om=new B,am=new B,_r=class extends Oc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)om.fromBufferAttribute(e,s),am.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+om.distanceTo(am);t.setAttribute("lineDistance",new Vt(i,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vs=class extends hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lm=new Ie,Sf=new yo,fc=new ts,dc=new B,Zs=class extends nn{constructor(t=new pe,e=new vs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fc.copy(i.boundingSphere),fc.applyMatrix4(s),fc.radius+=r,t.ray.intersectsSphere(fc)===!1)return;lm.copy(s).invert(),Sf.copy(t.ray).applyMatrix4(lm);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,_=m;g<_;g++){let p=c.getX(g);dc.fromBufferAttribute(u,p),cm(dc,p,l,s,t,e,this)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,_=m;g<_;g++)dc.fromBufferAttribute(u,g),cm(dc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cm(n,t,e,i,s,r,o){let a=Sf.distanceSqToPoint(n);if(a<e){let l=new B;Sf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ba=class extends Yn{constructor(t=[],e=bs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},es=class extends Yn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ys=class extends Yn{constructor(t,e,i=ki,s,r,o,a=en,l=en,c,h=Ki,u=1){if(h!==Ki&&h!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new po(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ea=class extends ys{constructor(t,e=ki,i=bs,s,r,o=en,a=en,l,c=Ki){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wa=class extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_n=class n extends pe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function g(_,p,x,y,E,M,T,v,f,S,P){let R=M/f,N=T/S,z=M/2,U=T/2,O=v/2,q=f+1,V=S+1,Y=0,Z=0,G=new B;for(let X=0;X<V;X++){let ct=X*N-U;for(let ut=0;ut<q;ut++){let Tt=ut*R-z;G[_]=Tt*y,G[p]=ct*E,G[x]=O,c.push(G.x,G.y,G.z),G[_]=0,G[p]=0,G[x]=v>0?1:-1,h.push(G.x,G.y,G.z),u.push(ut/f),u.push(1-X/S),Y+=1}}for(let X=0;X<S;X++)for(let ct=0;ct<f;ct++){let ut=d+ct+q*X,Tt=d+ct+q*(X+1),st=d+(ct+1)+q*(X+1),vt=d+(ct+1)+q*X;l.push(ut,Tt,vt),l.push(Tt,st,vt),Z+=6}a.addGroup(m,Z,P),m+=Z,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Js=class n extends pe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new B,h=new ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let m=i+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ti=class n extends pe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],g=0,_=[],p=i/2,x=0;y(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(m,2));function y(){let M=new B,T=new B,v=0,f=(e-t)/i;for(let S=0;S<=r;S++){let P=[],R=S/r,N=R*(e-t)+t;for(let z=0;z<=s;z++){let U=z/s,O=U*l+a,q=Math.sin(O),V=Math.cos(O);T.x=N*q,T.y=-R*i+p,T.z=N*V,u.push(T.x,T.y,T.z),M.set(q,f,V).normalize(),d.push(M.x,M.y,M.z),m.push(U,1-R),P.push(g++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let R=_[P][S],N=_[P+1][S],z=_[P+1][S+1],U=_[P][S+1];(t>0||P!==0)&&(h.push(R,N,U),v+=3),(e>0||P!==r-1)&&(h.push(N,z,U),v+=3)}c.addGroup(x,v,0),x+=v}function E(M){let T=g,v=new ht,f=new B,S=0,P=M===!0?t:e,R=M===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,p*R,0),d.push(0,R,0),m.push(.5,.5),g++;let N=g;for(let z=0;z<=s;z++){let O=z/s*l+a,q=Math.cos(O),V=Math.sin(O);f.x=P*V,f.y=p*R,f.z=P*q,u.push(f.x,f.y,f.z),d.push(0,R,0),v.x=q*.5+.5,v.y=V*.5*R+.5,m.push(v.x,v.y),g++}for(let z=0;z<s;z++){let U=T+z,O=N+z;M===!0?h.push(O,O+1,U):h.push(O+1,O,U),S+=3}c.addGroup(x,S,M===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ks=class n extends Ti{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ta=class n extends pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let E=new B,M=new B,T=new B;for(let v=0;v<e.length;v+=3)m(e[v+0],E),m(e[v+1],M),m(e[v+2],T),l(E,M,T,y)}function l(y,E,M,T){let v=T+1,f=[];for(let S=0;S<=v;S++){f[S]=[];let P=y.clone().lerp(M,S/v),R=E.clone().lerp(M,S/v),N=v-S;for(let z=0;z<=N;z++)z===0&&S===v?f[S][z]=P:f[S][z]=P.clone().lerp(R,z/N)}for(let S=0;S<v;S++)for(let P=0;P<2*(v-S)-1;P++){let R=Math.floor(P/2);P%2===0?(d(f[S][R+1]),d(f[S+1][R]),d(f[S][R])):(d(f[S][R+1]),d(f[S+1][R+1]),d(f[S+1][R]))}}function c(y){let E=new B;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(y),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let y=new B;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let M=p(y)/2/Math.PI+.5,T=x(y)/Math.PI+.5;o.push(M,1-T)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let E=o[y+0],M=o[y+2],T=o[y+4],v=Math.max(E,M,T),f=Math.min(E,M,T);v>.9&&f<.1&&(E<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function m(y,E){let M=y*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function g(){let y=new B,E=new B,M=new B,T=new B,v=new ht,f=new ht,S=new ht;for(let P=0,R=0;P<r.length;P+=9,R+=6){y.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),v.set(o[R+0],o[R+1]),f.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),T.copy(y).add(E).add(M).divideScalar(3);let N=p(T);_(v,R+0,y,N),_(f,R+2,E,N),_(S,R+4,M,N)}}function _(y,E,M,T){T<0&&y.x===1&&(o[E]=y.x-1),M.x===0&&M.z===0&&(o[E]=T/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Kn=class n extends Ta{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,m=(o-h)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ht:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],o=[],a=new B,l=new Ie;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(me(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(me(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},So=class extends ui{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bc=class extends So{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kf(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,m*=h,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var hm=new B,um=new B,pf=new Kf,mf=new Kf,gf=new Kf,bo=class extends ui{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(um.subVectors(s[0],s[1]).add(s[0]),c=um);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(hm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hm),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),m),_=Math.pow(u.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),pf.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,p),mf.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,p),gf.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(pf.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),mf.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),gf.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(pf.calc(l),mf.calc(l),gf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fm(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function T_(n,t){let e=1-n;return e*e*t}function A_(n,t){return 2*(1-n)*n*t}function R_(n,t){return n*n*t}function fa(n,t,e,i){return T_(n,t)+A_(n,e)+R_(n,i)}function C_(n,t){let e=1-n;return e*e*e*t}function I_(n,t){let e=1-n;return 3*e*e*n*t}function P_(n,t){return 3*(1-n)*n*n*t}function L_(n,t){return n*n*n*t}function da(n,t,e,i,s){return C_(n,t)+I_(n,e)+P_(n,i)+L_(n,s)}var Aa=class extends ui{constructor(t=new ht,e=new ht,i=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(da(t,s.x,r.x,o.x,a.x),da(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zc=class extends ui{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(da(t,s.x,r.x,o.x,a.x),da(t,s.y,r.y,o.y,a.y),da(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ra=class extends ui{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kc=class extends ui{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends ui{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fa(t,s.x,r.x,o.x),fa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hc=class extends ui{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fa(t,s.x,r.x,o.x),fa(t,s.y,r.y,o.y),fa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(fm(a,l.x,c.x,h.x,u.x),fm(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},bf=Object.freeze({__proto__:null,ArcCurve:Bc,CatmullRomCurve3:bo,CubicBezierCurve:Aa,CubicBezierCurve3:zc,EllipseCurve:So,LineCurve:Ra,LineCurve3:kc,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:Hc,SplineCurve:Ia}),Gc=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new bf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pa=class extends Gc{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ra(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ca(this.currentPoint.clone(),new ht(t,e),new ht(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Aa(this.currentPoint.clone(),new ht(t,e),new ht(i,s),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ia(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new So(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},jn=class extends Pa{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Pa().fromJSON(s))}return this}};function D_(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ag(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=B_(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let d=e;d<s;d+=e){let m=n[d],g=n[d+1];m<a&&(a=m),g<l&&(l=g),m>h&&(h=m),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return La(r,o,e,a,l,c,0),o}function ag(n,t,e,i,s){let r;if(s===Z_(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=dm(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=dm(o/i|0,n[o],n[o+1],r);return r&&Eo(r,r.next)&&(Na(r),r=r.next),r}function vr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Eo(e,e.next)||tn(e.prev,e,e.next)===0)){if(Na(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function La(n,t,e,i,s,r,o){if(!n)return;!o&&r&&V_(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?U_(n,i,s,r):N_(n)){t.push(l.i,n.i,c.i),Na(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=F_(vr(n),t),La(n,t,e,i,s,r,2)):o===2&&O_(n,t,e,i,s,r):La(vr(n),t,e,i,s,r,1);break}}}function N_(n){let t=n.prev,e=n,i=n.next;if(tn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),m=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&ca(s,a,r,l,o,c,g.x,g.y)&&tn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function U_(n,t,e,i){let s=n.prev,r=n,o=n.next;if(tn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,m=Math.min(a,l,c),g=Math.min(h,u,d),_=Math.max(a,l,c),p=Math.max(h,u,d),x=Ef(m,g,t,e,i),y=Ef(_,p,t,e,i),E=n.prevZ,M=n.nextZ;for(;E&&E.z>=x&&M&&M.z<=y;){if(E.x>=m&&E.x<=_&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&ca(a,h,l,u,c,d,E.x,E.y)&&tn(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=m&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&ca(a,h,l,u,c,d,M.x,M.y)&&tn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=x;){if(E.x>=m&&E.x<=_&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&ca(a,h,l,u,c,d,E.x,E.y)&&tn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=y;){if(M.x>=m&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&ca(a,h,l,u,c,d,M.x,M.y)&&tn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function F_(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Eo(i,s)&&cg(i,e,e.next,s)&&Da(i,s)&&Da(s,i)&&(t.push(i.i,e.i,s.i),Na(e),Na(e.next),e=n=s),e=e.next}while(e!==n);return vr(e)}function O_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&q_(o,a)){let l=hg(o,a);o=vr(o,o.next),l=vr(l,l.next),La(o,t,e,i,s,r,0),La(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function B_(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=ag(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(X_(c))}s.sort(z_);for(let r=0;r<s.length;r++)e=k_(s[r],e);return e}function z_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function k_(n,t){let e=H_(n,t);if(!e)return t;let i=hg(e,n);return vr(i,i.next),vr(e,e.next)}function H_(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Eo(n,e))return e;do{if(Eo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&lg(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Da(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&G_(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function G_(n,t){return tn(n.prev,n,t.prev)<0&&tn(t.next,n,n.next)<0}function V_(n,t,e,i){let s=n;do s.z===0&&(s.z=Ef(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,W_(s)}function W_(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Ef(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function X_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function lg(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ca(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&lg(n,t,e,i,s,r,o,a)}function q_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Y_(n,t)&&(Da(n,t)&&Da(t,n)&&$_(n,t)&&(tn(n.prev,n,t.prev)||tn(n,t.prev,t))||Eo(n,t)&&tn(n.prev,n,n.next)>0&&tn(t.prev,t,t.next)>0)}function tn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Eo(n,t){return n.x===t.x&&n.y===t.y}function cg(n,t,e,i){let s=mc(tn(n,t,e)),r=mc(tn(n,t,i)),o=mc(tn(e,i,n)),a=mc(tn(e,i,t));return!!(s!==r&&o!==a||s===0&&pc(n,e,t)||r===0&&pc(n,i,t)||o===0&&pc(e,n,i)||a===0&&pc(e,t,i))}function pc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function mc(n){return n>0?1:n<0?-1:0}function Y_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&cg(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Da(n,t){return tn(n.prev,n,n.next)<0?tn(n,t,n.next)>=0&&tn(n,n.prev,t)>=0:tn(n,t,n.prev)<0||tn(n,n.next,t)<0}function $_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function hg(n,t){let e=wf(n.i,n.x,n.y),i=wf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function dm(n,t,e,i){let s=wf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Na(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Z_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Tf=class{static triangulate(t,e,i=2){return D_(t,e,i)}},Ji=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];pm(t),mm(i,t);let o=t.length;e.forEach(pm);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,mm(i,e[l]);let a=Tf.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pm(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function mm(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ms=class n extends pe{constructor(t=new jn([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:J_,E,M=!1,T,v,f,S;if(x){E=x.getSpacedPoints(h),M=!0,d=!1;let F=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,F),v=new B,f=new B,S=new B}d||(p=0,m=0,g=0,_=0);let P=a.extractPoints(c),R=P.shape,N=P.holes;!Ji.isClockWise(R)&&(R=R.reverse());for(let F=0,Q=N.length;F<Q;F++){let j=N[F];Ji.isClockWise(j)&&(N[F]=j.reverse())}function U(F){let j=10000000000000001e-36,at=F[0];for(let it=1;it<=F.length;it++){let Mt=it%F.length,gt=F[Mt],At=gt.x-at.x,Ut=gt.y-at.y,Pt=At*At+Ut*Ut,k=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(at.x),Math.abs(at.y)),ee=j*k*k;if(Pt<=ee){F.splice(Mt,1),it--;continue}at=gt}}U(R),N.forEach(U);let O=N.length,q=R;for(let F=0;F<O;F++){let Q=N[F];R=R.concat(Q)}function V(F,Q,j){return Q||se("ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(Q,j)}let Y=R.length;function Z(F,Q,j){let at,it,Mt,gt=F.x-Q.x,At=F.y-Q.y,Ut=j.x-F.x,Pt=j.y-F.y,k=gt*gt+At*At,ee=gt*Pt-At*Ut;if(Math.abs(ee)>Number.EPSILON){let jt=Math.sqrt(k),fe=Math.sqrt(Ut*Ut+Pt*Pt),bt=Q.x-At/jt,Le=Q.y+gt/jt,Yt=j.x-Pt/fe,Jt=j.y+Ut/fe,D=((Yt-bt)*Pt-(Jt-Le)*Ut)/(gt*Pt-At*Ut);at=bt+gt*D-F.x,it=Le+At*D-F.y;let w=at*at+it*it;if(w<=2)return new ht(at,it);Mt=Math.sqrt(w/2)}else{let jt=!1;gt>Number.EPSILON?Ut>Number.EPSILON&&(jt=!0):gt<-Number.EPSILON?Ut<-Number.EPSILON&&(jt=!0):Math.sign(At)===Math.sign(Pt)&&(jt=!0),jt?(at=-At,it=gt,Mt=Math.sqrt(k)):(at=gt,it=At,Mt=Math.sqrt(k/2))}return new ht(at/Mt,it/Mt)}let G=[];for(let F=0,Q=q.length,j=Q-1,at=F+1;F<Q;F++,j++,at++)j===Q&&(j=0),at===Q&&(at=0),G[F]=Z(q[F],q[j],q[at]);let X=[],ct,ut=G.concat();for(let F=0,Q=O;F<Q;F++){let j=N[F];ct=[];for(let at=0,it=j.length,Mt=it-1,gt=at+1;at<it;at++,Mt++,gt++)Mt===it&&(Mt=0),gt===it&&(gt=0),ct[at]=Z(j[at],j[Mt],j[gt]);X.push(ct),ut=ut.concat(ct)}let Tt;if(p===0)Tt=Ji.triangulateShape(q,N);else{let F=[],Q=[];for(let j=0;j<p;j++){let at=j/p,it=m*Math.cos(at*Math.PI/2),Mt=g*Math.sin(at*Math.PI/2)+_;for(let gt=0,At=q.length;gt<At;gt++){let Ut=V(q[gt],G[gt],Mt);kt(Ut.x,Ut.y,-it),at===0&&F.push(Ut)}for(let gt=0,At=O;gt<At;gt++){let Ut=N[gt];ct=X[gt];let Pt=[];for(let k=0,ee=Ut.length;k<ee;k++){let jt=V(Ut[k],ct[k],Mt);kt(jt.x,jt.y,-it),at===0&&Pt.push(jt)}at===0&&Q.push(Pt)}}Tt=Ji.triangulateShape(F,Q)}let st=Tt.length,vt=g+_;for(let F=0;F<Y;F++){let Q=d?V(R[F],ut[F],vt):R[F];M?(f.copy(T.normals[0]).multiplyScalar(Q.x),v.copy(T.binormals[0]).multiplyScalar(Q.y),S.copy(E[0]).add(f).add(v),kt(S.x,S.y,S.z)):kt(Q.x,Q.y,0)}for(let F=1;F<=h;F++)for(let Q=0;Q<Y;Q++){let j=d?V(R[Q],ut[Q],vt):R[Q];M?(f.copy(T.normals[F]).multiplyScalar(j.x),v.copy(T.binormals[F]).multiplyScalar(j.y),S.copy(E[F]).add(f).add(v),kt(S.x,S.y,S.z)):kt(j.x,j.y,u/h*F)}for(let F=p-1;F>=0;F--){let Q=F/p,j=m*Math.cos(Q*Math.PI/2),at=g*Math.sin(Q*Math.PI/2)+_;for(let it=0,Mt=q.length;it<Mt;it++){let gt=V(q[it],G[it],at);kt(gt.x,gt.y,u+j)}for(let it=0,Mt=N.length;it<Mt;it++){let gt=N[it];ct=X[it];for(let At=0,Ut=gt.length;At<Ut;At++){let Pt=V(gt[At],ct[At],at);M?kt(Pt.x,Pt.y+E[h-1].y,E[h-1].x+j):kt(Pt.x,Pt.y,u+j)}}}xt(),It();function xt(){let F=s.length/3;if(d){let Q=0,j=Y*Q;for(let at=0;at<st;at++){let it=Tt[at];Qt(it[2]+j,it[1]+j,it[0]+j)}Q=h+p*2,j=Y*Q;for(let at=0;at<st;at++){let it=Tt[at];Qt(it[0]+j,it[1]+j,it[2]+j)}}else{for(let Q=0;Q<st;Q++){let j=Tt[Q];Qt(j[2],j[1],j[0])}for(let Q=0;Q<st;Q++){let j=Tt[Q];Qt(j[0]+Y*h,j[1]+Y*h,j[2]+Y*h)}}i.addGroup(F,s.length/3-F,0)}function It(){let F=s.length/3,Q=0;St(q,Q),Q+=q.length;for(let j=0,at=N.length;j<at;j++){let it=N[j];St(it,Q),Q+=it.length}i.addGroup(F,s.length/3-F,1)}function St(F,Q){let j=F.length;for(;--j>=0;){let at=j,it=j-1;it<0&&(it=F.length-1);for(let Mt=0,gt=h+p*2;Mt<gt;Mt++){let At=Y*Mt,Ut=Y*(Mt+1),Pt=Q+at+At,k=Q+it+At,ee=Q+it+Ut,jt=Q+at+Ut;zt(Pt,k,ee,jt)}}}function kt(F,Q,j){l.push(F),l.push(Q),l.push(j)}function Qt(F,Q,j){ne(F),ne(Q),ne(j);let at=s.length/3,it=y.generateTopUV(i,s,at-3,at-2,at-1);de(it[0]),de(it[1]),de(it[2])}function zt(F,Q,j,at){ne(F),ne(Q),ne(at),ne(Q),ne(j),ne(at);let it=s.length/3,Mt=y.generateSideWallUV(i,s,it-6,it-3,it-2,it-1);de(Mt[0]),de(Mt[1]),de(Mt[3]),de(Mt[1]),de(Mt[2]),de(Mt[3])}function ne(F){s.push(l[F*3+0]),s.push(l[F*3+1]),s.push(l[F*3+2])}function de(F){r.push(F.x),r.push(F.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return K_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bf[s.type]().fromJSON(s)),new n(i,t.options)}},J_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ht(r,o),new ht(a,l),new ht(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],m=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ht(o,1-l),new ht(c,1-u),new ht(d,1-g),new ht(_,1-x)]:[new ht(a,1-l),new ht(h,1-u),new ht(m,1-g),new ht(p,1-x)]}};function K_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ns=class n extends Ta{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ua=class n extends pe{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=me(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new B,d=new ht,m=new B,g=new B,_=new B,p=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,m.x=x*1,m.y=-p,m.z=x*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,m.x=x*1,m.y=-p,m.z=x*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(g)}for(let y=0;y<=e;y++){let E=i+y*h*s,M=Math.sin(E),T=Math.cos(E);for(let v=0;v<=t.length-1;v++){u.x=t[v].x*M,u.y=t[v].y,u.z=t[v].x*T,o.push(u.x,u.y,u.z),d.x=y/e,d.y=v/(t.length-1),a.push(d.x,d.y);let f=l[3*v+0]*M,S=l[3*v+1],P=l[3*v+0]*T;c.push(f,S,P)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){let M=E+y*t.length,T=M,v=M+t.length,f=M+t.length+1,S=M+1;r.push(T,v,S),r.push(f,S,v)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var fi=class n extends pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,m=[],g=[],_=[],p=[];for(let x=0;x<h;x++){let y=x*d-o;for(let E=0;E<c;E++){let M=E*u-r;g.push(M,-y,0),_.push(0,0,1),p.push(E/a),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let E=y+c*x,M=y+c*(x+1),T=y+1+c*(x+1),v=y+1+c*x;m.push(E,M,v),m.push(M,T,v)}this.setIndex(m),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var yr=class n extends pe{constructor(t=new jn([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),m=d.shape,g=d.holes;Ji.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,x=g.length;p<x;p++){let y=g[p];Ji.isClockWise(y)===!0&&(g[p]=y.reverse())}let _=Ji.triangulateShape(m,g);for(let p=0,x=g.length;p<x;p++){let y=g[p];m=m.concat(y)}for(let p=0,x=m.length;p<x;p++){let y=m[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,x=_.length;p<x;p++){let y=_[p],E=y[0]+u,M=y[1]+u,T=y[2]+u;i.push(E,M,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return j_(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function j_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Qn=class n extends pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,d=new B,m=[],g=[],_=[],p=[];for(let x=0;x<=i;x++){let y=[],E=x/i,M=o+E*a,T=t*Math.cos(M),v=Math.sqrt(t*t-T*T),f=0;x===0&&o===0?f=.5/e:x===i&&l===Math.PI&&(f=-.5/e);for(let S=0;S<=e;S++){let P=S/e,R=s+P*r;u.x=-v*Math.cos(R),u.y=T,u.z=v*Math.sin(R),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(P+f,1-E),y.push(c++)}h.push(y)}for(let x=0;x<i;x++)for(let y=0;y<e;y++){let E=h[x][y+1],M=h[x][y],T=h[x+1][y],v=h[x+1][y+1];(x!==0||o>0)&&m.push(E,M,v),(x!==i-1||l<Math.PI)&&m.push(M,T,v)}this.setIndex(m),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var di=class n extends pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new B,m=new B,g=new B;for(let _=0;_<=i;_++){let p=o+_/i*a;for(let x=0;x<=s;x++){let y=x/s*r;m.x=(t+e*Math.cos(p))*Math.cos(y),m.y=(t+e*Math.cos(p))*Math.sin(y),m.z=e*Math.sin(p),c.push(m.x,m.y,m.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),g.subVectors(m,d).normalize(),h.push(g.x,g.y,g.z),u.push(x/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let x=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,E=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(x,y,M),l.push(y,E,M)}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Rr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(gm(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(gm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function kn(n){let t={};for(let e=0;e<n.length;e++){let i=Rr(n[e]);for(let s in i)t[s]=i[s]}return t}function gm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Q_(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function jf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Ts={clone:Rr,merge:kn},tv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ev=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tv,this.fragmentShader=ev,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=Q_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new yt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ie().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wo=class extends En{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ti=class extends hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fa=class extends ti{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Mr=class extends hi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new yt(16777215),this.specular=new yt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Va,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ei=class extends hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Va,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vc=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wc=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ro(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function gc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var js=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xc=class extends js{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vf,endingEnd:vf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yf:r=t,a=2*e-i;break;case Mf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yf:o=t,l=2*i-e;break;case Mf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),_=g*g,p=_*g,x=-d*p+2*d*_-d*g,y=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,E=(-1-m)*p+(1.5+m)*_+.5*g,M=m*p-m*_;for(let T=0;T!==a;++T)r[T]=x*o[h+T]+y*o[c+T]+E*o[l+T]+M*o[u+T];return r}},qc=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Yc=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$c=class extends js{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),_=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*g;return r}let d=a*2,m=t-1;for(let g=0;g!==a;++g){let _=o[c+g],p=o[l+g],x=m*d+g*2,y=u[x],E=u[x+1],M=t*d+g*2,T=h[M],v=h[M+1],f=iv(i,e,y,T,s);r[g]=ug(f,_,E,v,p)}return r}};function ug(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function nv(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function iv(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=ug(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=nv(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var pi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ro(e,this.TimeBufferType),this.values=ro(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ro(t.times,Array),values:ro(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),gc(t.settings)&&(i.settings={inTangents:ro(t.settings.inTangents,Array),outTangents:ro(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $c(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pa:e=this.InterpolantFactoryMethodDiscrete;break;case Ic:e=this.InterpolantFactoryMethodLinear;break;case yc:e=this.InterpolantFactoryMethodSmooth;break;case _f:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ie("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return Ic;case this.InterpolantFactoryMethodSmooth:return yc;case this.InterpolantFactoryMethodBezier:return _f}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;gc(this.settings)&&(xm(this.settings.inTangents,t),xm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;gc(this.settings)&&(_m(this.settings.inTangents,t),_m(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){se("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Wx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===yc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,m=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[m+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let m=0;m!==i;++m)e[d+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,gc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function _m(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Ic;var Qs=class extends pi{constructor(t,e,i){super(t,e,i)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=pa;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};Zc.prototype.ValueTypeName="color";var Jc=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};Jc.prototype.ValueTypeName="number";var Kc=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ei.slerpFlat(r,0,o,c-a,o,c,l);return r}},Oa=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends pi{constructor(t,e,i){super(t,e,i)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=pa;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};jc.prototype.ValueTypeName="vector";var Qc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fg=new Qc,th=class{constructor(t){this.manager=t!==void 0?t:fg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};th.DEFAULT_MATERIAL_NAME="__DEFAULT";var To=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ba=class extends To{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},xf=new Ie,vm=new B,ym=new B,eh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vm.setFromMatrixPosition(t.matrixWorld),e.position.copy(vm),ym.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ym),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){xf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(xf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ho||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(xf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xc=new B,_c=new Ei,$i=new B,za=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xc,_c,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,_c,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(xc,_c,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,_c,$i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Xs=new B,Mm=new ht,Sm=new ht,Xn=class extends za{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xs.x,Xs.y).multiplyScalar(-t/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xs.x,Xs.y).multiplyScalar(-t/Xs.z)}getViewSize(t,e){return this.getViewBounds(t,Mm,Sm),e.subVectors(Sm,Mm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ha*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Sr=class extends za{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Af=class extends eh{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ka=class extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Af}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ha=class extends To{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var oo=-90,ao=1,Ao=class extends nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xn(oo,ao,t,e);s.layers=this.layers,this.add(s);let r=new Xn(oo,ao,t,e);r.layers=this.layers,this.add(r);let o=new Xn(oo,ao,t,e);o.layers=this.layers,this.add(o);let a=new Xn(oo,ao,t,e);a.layers=this.layers,this.add(a);let l=new Xn(oo,ao,t,e);l.layers=this.layers,this.add(l);let c=new Xn(oo,ao,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},nh=class extends Xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ga=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=sv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function sv(){this._document.hidden===!1&&this.reset()}var Qf="\\[\\]\\.:\\/",rv=new RegExp("["+Qf+"]","g"),td="[^"+Qf+"]",ov="[^"+Qf.replace("\\.","")+"]",av=/((?:WC+[\/:])*)/.source.replace("WC",td),lv=/(WCOD+)?/.source.replace("WCOD",ov),cv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",td),hv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",td),uv=new RegExp("^"+av+lv+cv+hv+"$"),fv=["material","materials","bones","map"],vc=["__proto__","constructor","prototype"],Rf=class{constructor(t,e,i){let s=i||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rv,"")}static parseTrackName(t){let e=uv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);fv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(vc.includes(i)||vc.includes(e.objectIndex)||vc.includes(s)||vc.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=Rf;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vE=new Float32Array(1);var Cf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function ed(n,t,e,i){let s=dv(i);switch(e){case Hf:return n*t;case ah:return n*t/s.components*s.byteLength;case lh:return n*t/s.components*s.byteLength;case sr:return n*t*2/s.components*s.byteLength;case ch:return n*t*2/s.components*s.byteLength;case Gf:return n*t*3/s.components*s.byteLength;case Hi:return n*t*4/s.components*s.byteLength;case hh:return n*t*4/s.components*s.byteLength;case ja:case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tl:case el:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fh:case ph:return Math.max(n,16)*Math.max(t,8)/4;case uh:case dh:return Math.max(n,8)*Math.max(t,8)/2;case mh:case gh:case _h:case vh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xh:case nl:case yh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case bh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case wh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Th:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ch:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Dh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Nh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Uh:case Fh:case Oh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Bh:case zh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case il:case kh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dv(n){switch(n){case ni:case Of:return{byteLength:1,components:1};case Co:case Bf:case yn:return{byteLength:2,components:1};case rh:case oh:return{byteLength:2,components:4};case ki:case sh:case $n:return{byteLength:4,components:1};case zf:case kf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ng(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _v(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let m=0;for(let g=1;g<d.length;g++){let _=d[m],p=d[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++m,d[m]=p)}d.length=m+1;for(let g=0,_=d.length;g<_;g++){let p=d[g];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var vv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yv=`#ifdef USE_ALPHAHASH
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
#endif`,Mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ev=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wv=`#ifdef USE_AOMAP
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
#endif`,Tv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Av=`#ifdef USE_BATCHING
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
#endif`,Rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lv=`#ifdef USE_IRIDESCENCE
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
#endif`,Dv=`#ifdef USE_BUMPMAP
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
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gv=`#define PI 3.141592653589793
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
} // validated`,Vv=`vec3 transformedNormal = objectNormal;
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
#endif`,Wv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$v="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ny=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ry=`#ifdef USE_GRADIENTMAP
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
}`,oy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ay=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hy=`#ifdef USE_ANISOTROPY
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
#endif`,uy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,my=`PhysicalMaterial material;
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
#endif`,gy=`uniform sampler2D dfgLUT;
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
}`,xy=`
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
#endif`,_y=`#if defined( RE_IndirectDiffuse )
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
#endif`,vy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,My=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ty=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ry=`#if defined( USE_POINTS_UV )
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
#endif`,Cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Py=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ly=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ny=`#ifdef USE_MORPHTARGETS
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
#endif`,Uy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Oy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,By=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ky=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hy=`#ifdef USE_NORMALMAP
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
#endif`,Gy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ky=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iM=`float getShadowMask() {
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
}`,sM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rM=`#ifdef USE_SKINNING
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
#endif`,oM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aM=`#ifdef USE_SKINNING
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
#endif`,lM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fM=`#ifdef USE_TRANSMISSION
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
#endif`,dM=`#ifdef USE_TRANSMISSION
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
#endif`,pM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_M=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vM=`uniform sampler2D t2D;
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
}`,yM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MM=`uniform float backgroundBlurriness;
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
}`,SM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EM=`#include <common>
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
}`,wM=`#if DEPTH_PACKING == 3200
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
}`,TM=`#define DISTANCE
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
}`,AM=`#define DISTANCE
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
}`,RM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,CM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IM=`uniform float scale;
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
}`,PM=`uniform vec3 diffuse;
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
}`,LM=`#include <common>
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
}`,DM=`uniform vec3 diffuse;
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
}`,NM=`#define LAMBERT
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
}`,UM=`#define LAMBERT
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
}`,FM=`#define MATCAP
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
}`,OM=`#define MATCAP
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
}`,BM=`#define NORMAL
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
}`,zM=`#define NORMAL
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
}`,kM=`#define PHONG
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
}`,HM=`#define PHONG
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
}`,GM=`#define STANDARD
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
}`,VM=`#define STANDARD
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
}`,WM=`#define TOON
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
}`,XM=`#define TOON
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
}`,qM=`uniform float size;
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
}`,YM=`uniform vec3 diffuse;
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
}`,$M=`#include <common>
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
}`,ZM=`uniform vec3 color;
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
}`,JM=`uniform float rotation;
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
}`,KM=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:vv,alphahash_pars_fragment:yv,alphamap_fragment:Mv,alphamap_pars_fragment:Sv,alphatest_fragment:bv,alphatest_pars_fragment:Ev,aomap_fragment:wv,aomap_pars_fragment:Tv,batching_pars_vertex:Av,batching_vertex:Rv,begin_vertex:Cv,beginnormal_vertex:Iv,bsdfs:Pv,iridescence_fragment:Lv,bumpmap_pars_fragment:Dv,clipping_planes_fragment:Nv,clipping_planes_pars_fragment:Uv,clipping_planes_pars_vertex:Fv,clipping_planes_vertex:Ov,color_fragment:Bv,color_pars_fragment:zv,color_pars_vertex:kv,color_vertex:Hv,common:Gv,defaultnormal_vertex:Vv,displacementmap_pars_vertex:Wv,displacementmap_vertex:Xv,emissivemap_fragment:qv,emissivemap_pars_fragment:Yv,colorspace_fragment:$v,colorspace_pars_fragment:Zv,envmap_fragment:Jv,envmap_common_pars_fragment:Kv,envmap_pars_fragment:jv,envmap_pars_vertex:Qv,envmap_physical_pars_fragment:hy,envmap_vertex:ty,fog_vertex:ey,fog_pars_vertex:ny,fog_fragment:iy,fog_pars_fragment:sy,gradientmap_pars_fragment:ry,lightmap_pars_fragment:oy,lights_lambert_fragment:ay,lights_lambert_pars_fragment:ly,lights_pars_begin:cy,lights_toon_fragment:uy,lights_toon_pars_fragment:fy,lights_phong_fragment:dy,lights_phong_pars_fragment:py,lights_physical_fragment:my,lights_physical_pars_fragment:gy,lights_fragment_begin:xy,lights_fragment_maps:_y,lights_fragment_end:vy,lightprobes_pars_fragment:yy,logdepthbuf_fragment:My,logdepthbuf_pars_fragment:Sy,logdepthbuf_pars_vertex:by,logdepthbuf_vertex:Ey,map_fragment:wy,map_pars_fragment:Ty,map_particle_fragment:Ay,map_particle_pars_fragment:Ry,metalnessmap_fragment:Cy,metalnessmap_pars_fragment:Iy,morphinstance_vertex:Py,morphcolor_vertex:Ly,morphnormal_vertex:Dy,morphtarget_pars_vertex:Ny,morphtarget_vertex:Uy,normal_fragment_begin:Fy,normal_fragment_maps:Oy,normal_pars_fragment:By,normal_pars_vertex:zy,normal_vertex:ky,normalmap_pars_fragment:Hy,clearcoat_normal_fragment_begin:Gy,clearcoat_normal_fragment_maps:Vy,clearcoat_pars_fragment:Wy,iridescence_pars_fragment:Xy,opaque_fragment:qy,packing:Yy,premultiplied_alpha_fragment:$y,project_vertex:Zy,dithering_fragment:Jy,dithering_pars_fragment:Ky,roughnessmap_fragment:jy,roughnessmap_pars_fragment:Qy,shadowmap_pars_fragment:tM,shadowmap_pars_vertex:eM,shadowmap_vertex:nM,shadowmask_pars_fragment:iM,skinbase_vertex:sM,skinning_pars_vertex:rM,skinning_vertex:oM,skinnormal_vertex:aM,specularmap_fragment:lM,specularmap_pars_fragment:cM,tonemapping_fragment:hM,tonemapping_pars_fragment:uM,transmission_fragment:fM,transmission_pars_fragment:dM,uv_pars_fragment:pM,uv_pars_vertex:mM,uv_vertex:gM,worldpos_vertex:xM,background_vert:_M,background_frag:vM,backgroundCube_vert:yM,backgroundCube_frag:MM,cube_vert:SM,cube_frag:bM,depth_vert:EM,depth_frag:wM,distance_vert:TM,distance_frag:AM,equirect_vert:RM,equirect_frag:CM,linedashed_vert:IM,linedashed_frag:PM,meshbasic_vert:LM,meshbasic_frag:DM,meshlambert_vert:NM,meshlambert_frag:UM,meshmatcap_vert:FM,meshmatcap_frag:OM,meshnormal_vert:BM,meshnormal_frag:zM,meshphong_vert:kM,meshphong_frag:HM,meshphysical_vert:GM,meshphysical_frag:VM,meshtoon_vert:WM,meshtoon_frag:XM,points_vert:qM,points_frag:YM,shadow_vert:$M,shadow_frag:ZM,sprite_vert:JM,sprite_frag:KM},al=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ba(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:Rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Ss});r.uniforms.tEquirect.value=e;let o=new he(s,r),a=e.minFilter;return e.minFilter===Tr&&(e.minFilter=qn),new Ao(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Xh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ao(1,10,null),this._boxMesh=new he(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===bs||t.mapping===ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=pg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qh(n,t,e){return new al(n,{minFilter:Tr,generateMipmaps:t,type:yn,colorSpace:ma,depthBuffer:e})}function Do(n,t,e){return new En({name:n,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:vn,blending:Ss,depthTest:!1,depthWrite:!1})}function dg(n){return Do(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pg(n){return Do(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jM=256,mg=256,QM=512,sd=class{constructor(t){this._cubeMapGenerator=new Xh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(sl(6/r),16),jM),a=Math.min(2*o,mg),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=qh(o,!1,!1),i.texture.minFilter=qn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=tS());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===bs||t.mapping===ir?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(sl(s),mg),QM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function tS(){return Do("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},os={basic:{uniforms:kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:kn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:kn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new yt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:kn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:kn([Ft.points,Ft.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:kn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:kn([Ft.common,Ft.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:kn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:kn([Ft.sprite,Ft.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:kn([Ft.common,Ft.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:kn([Ft.lights,Ft.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};os.physical={uniforms:kn([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var Vh={r:0,b:0,g:0},eS=new Ie,Ug=new ue;Ug.set(-1,0,0,0,1,0,0,0,1);function nS(n,t,e,i,s,r){let o=new yt(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,m=new WeakMap,g=null;function _(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let f=v.mapping;(f===bs||f===ir||f===Ja||f===Ka)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(T):v=t.get(v)}return v}function p(T){let v=T.background,f=m.get(T);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(T,f));let S=T.backgroundBlurriness;if(f.texture!==v||f.version!==v.pmremVersion||f.blurriness!==S){let P=v.image;if(!(P&&(v.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new sd(n)),f.renderTarget=g.fromTexture(v,S,f.renderTarget),f.texture!==v&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),v.addEventListener("dispose",f.onTextureDispose),f.texture=v),f.version=v.pmremVersion,f.blurriness=S}return f.renderTarget.texture}function x(T){let v=!1,f=_(T);f===null?E(o,a):f&&f.isColor&&(E(f,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(T,v){let f=_(v);f&&f.isCubeTexture?(c===void 0&&(c=new he(new _n(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Rr(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(eS.makeRotationFromEuler(v.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ug),c.material.toneMapped=ye.getTransfer(f.colorSpace)!==Ne,(h!==f||u!==f.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=f,u=f.version,d=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new he(new fi(2,2),new En({name:"BackgroundMaterial",uniforms:Rr(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ye.getTransfer(f.colorSpace)!==Ne,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||u!==f.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=f,u=f.version,d=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,v){T.getRGB(Vh,jf(n)),e.buffers.color.setClear(Vh.r,Vh.g,Vh.b,v,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(T,v=1){o.set(T),a=v,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,E(o,a)},render:x,addToRenderList:y,dispose:M}}function iS(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(N,z,U,O,q){let V=!1,Y=u(N,O,U,z);r!==Y&&(r=Y,c(r.object)),V=m(N,O,U,q),V&&g(N,O,U,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(N,z,U,O),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function u(N,z,U,O){let q=O.wireframe===!0,V=i[z.id];V===void 0&&(V={},i[z.id]=V);let Y=N.isInstancedMesh===!0?N.id:0,Z=V[Y];Z===void 0&&(Z={},V[Y]=Z);let G=Z[U.id];G===void 0&&(G={},Z[U.id]=G);let X=G[q];return X===void 0&&(X=d(l()),G[q]=X),X}function d(N){let z=[],U=[],O=[];for(let q=0;q<e;q++)z[q]=0,U[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:U,attributeDivisors:O,object:N,attributes:{},index:null}}function m(N,z,U,O){let q=r.attributes,V=z.attributes,Y=0,Z=U.getAttributes();for(let G in Z)if(Z[G].location>=0){let ct=q[G],ut=V[G];if(ut===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(ut=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(ut=N.instanceColor)),ct===void 0||ct.attribute!==ut||ut&&ct.data!==ut.data)return!0;Y++}return r.attributesNum!==Y||r.index!==O}function g(N,z,U,O){let q={},V=z.attributes,Y=0,Z=U.getAttributes();for(let G in Z)if(Z[G].location>=0){let ct=V[G];ct===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(ct=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(ct=N.instanceColor));let ut={};ut.attribute=ct,ct&&ct.data&&(ut.data=ct.data),q[G]=ut,Y++}r.attributes=q,r.attributesNum=Y,r.index=O}function _(){let N=r.newAttributes;for(let z=0,U=N.length;z<U;z++)N[z]=0}function p(N){x(N,0)}function x(N,z){let U=r.newAttributes,O=r.enabledAttributes,q=r.attributeDivisors;U[N]=1,O[N]===0&&(n.enableVertexAttribArray(N),O[N]=1),q[N]!==z&&(n.vertexAttribDivisor(N,z),q[N]=z)}function y(){let N=r.newAttributes,z=r.enabledAttributes;for(let U=0,O=z.length;U<O;U++)z[U]!==N[U]&&(n.disableVertexAttribArray(U),z[U]=0)}function E(N,z,U,O,q,V,Y){Y===!0?n.vertexAttribIPointer(N,z,U,q,V):n.vertexAttribPointer(N,z,U,O,q,V)}function M(N,z,U,O){_();let q=O.attributes,V=U.getAttributes(),Y=z.defaultAttributeValues;for(let Z in V){let G=V[Z];if(G.location>=0){let X=q[Z];if(X===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(X=N.instanceColor)),X!==void 0){let ct=X.normalized,ut=X.itemSize,Tt=t.get(X);if(Tt===void 0)continue;let st=Tt.buffer,vt=Tt.type,xt=Tt.bytesPerElement,It=vt===n.INT||vt===n.UNSIGNED_INT||X.gpuType===sh;if(X.isInterleavedBufferAttribute){let St=X.data,kt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Qt=X.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let zt=0;zt<G.locationSize;zt++)x(G.location+zt,St.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let zt=0;zt<G.locationSize;zt++)p(G.location+zt);n.bindBuffer(n.ARRAY_BUFFER,st);for(let zt=0;zt<G.locationSize;zt++)E(G.location+zt,ut/G.locationSize,vt,ct,kt*xt,(Qt+ut/G.locationSize*zt)*xt,It)}else{if(X.isInstancedBufferAttribute){for(let St=0;St<G.locationSize;St++)x(G.location+St,X.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let St=0;St<G.locationSize;St++)p(G.location+St);n.bindBuffer(n.ARRAY_BUFFER,st);for(let St=0;St<G.locationSize;St++)E(G.location+St,ut/G.locationSize,vt,ct,ut*xt,ut/G.locationSize*St*xt,It)}}else if(Y!==void 0){let ct=Y[Z];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(G.location,ct);break;case 3:n.vertexAttrib3fv(G.location,ct);break;case 4:n.vertexAttrib4fv(G.location,ct);break;default:n.vertexAttrib1fv(G.location,ct)}}}}y()}function T(){P();for(let N in i){let z=i[N];for(let U in z){let O=z[U];for(let q in O){let V=O[q];for(let Y in V)h(V[Y].object),delete V[Y];delete O[q]}}delete i[N]}}function v(N){if(i[N.id]===void 0)return;let z=i[N.id];for(let U in z){let O=z[U];for(let q in O){let V=O[q];for(let Y in V)h(V[Y].object),delete V[Y];delete O[q]}}delete i[N.id]}function f(N){for(let z in i){let U=i[z];for(let O in U){let q=U[O];if(q[N.id]===void 0)continue;let V=q[N.id];for(let Y in V)h(V[Y].object),delete V[Y];delete q[N.id]}}}function S(N){for(let z in i){let U=i[z],O=N.isInstancedMesh===!0?N.id:0,q=U[O];if(q!==void 0){for(let V in q){let Y=q[V];for(let Z in Y)h(Y[Z].object),delete Y[Z];delete q[V]}delete U[O],Object.keys(U).length===0&&delete i[z]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function sS(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function rS(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==Hi&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){let S=f===yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==ni&&f!==$n&&!S&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,maxSamples:T,samples:v}}function oS(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Bi,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,x=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,E=y*4,M=x.clippingState||null;l.value=M,M=h(g,d,E,m);for(let T=0;T!==E;++T)M[T]=e[T];x.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,m,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let x=m+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<x)&&(p=new Float32Array(x));for(let E=0,M=m;E!==_;++E,M+=4)o.copy(u[E]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var gg=256,aS=3,lS=20,Fg=256,Og=16,cS=3,hS=new B,uS=new yt,Lo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=hS}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(uS));let p=new Ao(i,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gg,sl(t))}_fromTexture(t,e){t.mapping===bs||t.mapping===ir?this._setSize(t.image.length===0?gg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=qh(t,!1,!1),i=Math.log2(t)-aS;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fS(),this._integrationMaterial=dS());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Og);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-cS)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Fg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=pS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function fS(){return Do("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fg}u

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
	`)}function dS(){return Do("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Og}},`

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
	`)}function pS(){return Do("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lS}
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
	`)}function mS(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Ja||m===Ka)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new al(g.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,g=m===Ja||m===Ka,_=m===bs||m===ir;if(g||_){let p=e.get(d),x=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Lo(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return g&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Lo(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,m){return m===Ja?d.mapping=bs:m===Ka&&(d.mapping=ir),d}function l(d){let m=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&m++;return m===g}function c(d){let m=d.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function gS(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&bi("WebGLRenderer: "+i+" extension not supported."),s}}}function xS(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function u(g){let _=g.index,p=g.attributes.position,x=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,E=p.count>=65535?_o:xo,M=new E(Math.ceil(y/3)*6,1),T=M.array;if(_!==null){let f=_.array;x=_.version;for(let S=0,P=0;S<y;S+=3){let R=f[S+0],N=f[S+1],z=f[S+2];T[P++]=R,T[P++]=N,T[P++]=N,T[P++]=z,T[P++]=z,T[P++]=R}}else{x=p.version;for(let f=0,S=0;f<y;f+=3){let P=f+0,R=f+1,N=f+2;T[S++]=P,T[S++]=R,T[S++]=R,T[S++]=N,T[S++]=N,T[S++]=P}}M.version=x;let v=r.get(g);v&&t.remove(v),r.set(g,M)}function d(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&u(g)}else u(g);return r.get(g)}function m(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function _S(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*o,m),e.update(d,i,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let _=0;for(let p=0;p<m;p++)_+=d[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vS(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function yS(n,t,e){let i=new WeakMap,s=new Ge;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let P=function(){f.dispose(),i.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;m===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let M=a.attributes.position.count*E,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let v=new Float32Array(M*T*4*u),f=new va(v,M,T,u);f.type=$n,f.needsUpdate=!0;let S=E*4;for(let R=0;R<u;R++){let N=p[R],z=x[R],U=y[R],O=M*T*4*R;for(let q=0;q<N.count;q++){let V=q*S;m===!0&&(s.fromBufferAttribute(N,q),v[O+V+0]=s.x,v[O+V+1]=s.y,v[O+V+2]=s.z,v[O+V+3]=0),g===!0&&(s.fromBufferAttribute(z,q),v[O+V+4]=s.x,v[O+V+5]=s.y,v[O+V+6]=s.z,v[O+V+7]=0),_===!0&&(s.fromBufferAttribute(U,q),v[O+V+8]=s.x,v[O+V+9]=s.y,v[O+V+10]=s.z,v[O+V+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:f,size:new ht(M,T)},i.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function MS(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var SS={[Wa]:"LINEAR_TONE_MAPPING",[Xa]:"REINHARD_TONE_MAPPING",[qa]:"CINEON_TONE_MAPPING",[wr]:"ACES_FILMIC_TONE_MAPPING",[$a]:"AGX_TONE_MAPPING",[Za]:"NEUTRAL_TONE_MAPPING",[Ya]:"CUSTOM_TONE_MAPPING"};function bS(n,t,e,i,s,r){let o=new ln(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new pe;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let u=new wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new he(h,u),m=new Sr(-1,1,1,-1,0,1),g=null,_=null,p=!1,x,y=null,E=[],M=!1,T=performance.now();this.setSize=function(v,f){o.setSize(v,f),a!==null&&a.setSize(v,f),l!==null&&l.setSize(v,f);for(let S=0;S<E.length;S++){let P=E[S];P.setSize&&P.setSize(v,f)}},this.setEffects=function(v){E=v,M=E.length>0&&E[0].isRenderPass===!0;let f=o.width,S=o.height;E.length>0&&a===null&&(a=new ln(f,S,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(f,S,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new ys(f,S),r===!0&&(c.format=ss,c.type=Ar)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<E.length;R++){let N=E[R];N.setSize&&N.setSize(f,S),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(v,f){if(p||v.toneMapping===is&&E.length===0)return!1;if(y=f,f!==null){let S=f.width,P=f.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return M===!1&&v.setRenderTarget(o),x=v.toneMapping,v.toneMapping=is,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=x,p=!0;let f=performance.now(),S=(f-T)/1e3;T=f;let P=o,R=a;for(let N=0;N<E.length;N++){let z=E[N];z.enabled!==!1&&(z.render(v,R,P,S),z.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(g!==v.outputColorSpace||_!==v.toneMapping){g=v.outputColorSpace,_=v.toneMapping,u.defines={},ye.getTransfer(g)===Ne&&(u.defines.SRGB_TRANSFER="");let N=SS[_];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,v.setRenderTarget(y),v.render(d,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Bg=new Yn,zg=new ys(1,1),kg=new Ea(1),Hg=new va,Gg=new Dc,Vg=new ba,xg=[],_g=[],vg=new Float32Array(16),yg=new Float32Array(9),Mg=new Float32Array(4);function No(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=xg[s];if(r===void 0&&(r=new Float32Array(s),xg[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $h(n,t){let e=_g[t];e===void 0&&(e=new Int32Array(t),_g[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ES(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function wS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2fv(this.addr,t),Sn(e,t)}}function TS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;n.uniform3fv(this.addr,t),Sn(e,t)}}function AS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4fv(this.addr,t),Sn(e,t)}}function RS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,i))return;Mg.set(i),n.uniformMatrix2fv(this.addr,!1,Mg),Sn(e,i)}}function CS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,i))return;yg.set(i),n.uniformMatrix3fv(this.addr,!1,yg),Sn(e,i)}}function IS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,i))return;vg.set(i),n.uniformMatrix4fv(this.addr,!1,vg),Sn(e,i)}}function PS(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function LS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2iv(this.addr,t),Sn(e,t)}}function DS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3iv(this.addr,t),Sn(e,t)}}function NS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4iv(this.addr,t),Sn(e,t)}}function US(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function FS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2uiv(this.addr,t),Sn(e,t)}}function OS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3uiv(this.addr,t),Sn(e,t)}}function BS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4uiv(this.addr,t),Sn(e,t)}}function Zh(n){return n.version===0&&(n.compareFunction=Xf,n.needsUpdate=!0),n}function zS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Zh(zg):r=Bg,e.setTexture2D(t||r,s)}function kS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Gg,s)}function HS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Zh(kg):r=Vg,e.setTextureCube(t||r,s)}function GS(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Hg,s)}function VS(n){switch(n){case 5126:return ES;case 35664:return wS;case 35665:return TS;case 35666:return AS;case 35674:return RS;case 35675:return CS;case 35676:return IS;case 5124:case 35670:return PS;case 35667:case 35671:return LS;case 35668:case 35672:return DS;case 35669:case 35673:return NS;case 5125:return US;case 36294:return FS;case 36295:return OS;case 36296:return BS;case 35678:case 36198:case 36298:case 36306:case 35682:return zS;case 35679:case 36299:case 36307:return kS;case 35680:case 36300:case 36308:case 36293:return HS;case 36289:case 36303:case 36311:case 36292:return GS}}function WS(n,t){n.uniform1fv(this.addr,t)}function XS(n,t){let e=No(t,this.size,2);n.uniform2fv(this.addr,e)}function qS(n,t){let e=No(t,this.size,3);n.uniform3fv(this.addr,e)}function YS(n,t){let e=No(t,this.size,4);n.uniform4fv(this.addr,e)}function $S(n,t){let e=No(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ZS(n,t){let e=No(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function JS(n,t){let e=No(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function KS(n,t){n.uniform1iv(this.addr,t)}function jS(n,t){n.uniform2iv(this.addr,t)}function QS(n,t){n.uniform3iv(this.addr,t)}function t1(n,t){n.uniform4iv(this.addr,t)}function e1(n,t){n.uniform1uiv(this.addr,t)}function n1(n,t){n.uniform2uiv(this.addr,t)}function i1(n,t){n.uniform3uiv(this.addr,t)}function s1(n,t){n.uniform4uiv(this.addr,t)}function r1(n,t,e){let i=this.cache,s=t.length,r=$h(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Zh(zg):o=Bg;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function o1(n,t,e){let i=this.cache,s=t.length,r=$h(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gg,r[o])}function a1(n,t,e){let i=this.cache,s=t.length,r=$h(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Zh(kg):o=Vg;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function l1(n,t,e){let i=this.cache,s=t.length,r=$h(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hg,r[o])}function c1(n){switch(n){case 5126:return WS;case 35664:return XS;case 35665:return qS;case 35666:return YS;case 35674:return $S;case 35675:return ZS;case 35676:return JS;case 5124:case 35670:return KS;case 35667:case 35671:return jS;case 35668:case 35672:return QS;case 35669:case 35673:return t1;case 5125:return e1;case 36294:return n1;case 36295:return i1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return l1}}var rd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=VS(e.type)}},od=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c1(e.type)}},ad=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},nd=/(\w+)(\])?(\[|\.)?/g;function Sg(n,t){n.seq.push(t),n.map[t.id]=t}function h1(n,t,e){let i=n.name,s=i.length;for(nd.lastIndex=0;;){let r=nd.exec(i),o=nd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sg(e,c===void 0?new rd(a,n,t):new od(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new ad(a),Sg(e,u)),e=u}}}var Po=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);h1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function bg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var u1=37297,f1=0;function d1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Eg=new ue;function p1(n){ye._getMatrix(Eg,ye.workingColorSpace,n);let t=`mat3( ${Eg.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(n)){case ga:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function wg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+d1(n.getShaderSource(t),a)}else return r}function m1(n,t){let e=p1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var g1={[Wa]:"Linear",[Xa]:"Reinhard",[qa]:"Cineon",[wr]:"ACESFilmic",[$a]:"AgX",[Za]:"Neutral",[Ya]:"Custom"};function x1(n,t){let e=g1[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wh=new B;function _1(){ye.getLuminanceCoefficients(Wh);let n=Wh.x.toFixed(4),t=Wh.y.toFixed(4),e=Wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ol).join(`
`)}function y1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function M1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ol(n){return n!==""}function Tg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ag(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(n){return n.replace(S1,b1)}function b1(n,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ld(e)}var E1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rg(n){return n.replace(E1,w1)}function w1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cg(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var T1={[br]:"SHADOWMAP_TYPE_PCF",[Ro]:"SHADOWMAP_TYPE_VSM"};function A1(n){return T1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var R1={[ir]:"ENVMAP_MODE_REFRACTION"};function C1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":R1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var I1={[Va]:"ENVMAP_BLENDING_MULTIPLY",[Wm]:"ENVMAP_BLENDING_MIX",[Xm]:"ENVMAP_BLENDING_ADD"};function P1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":I1[n.combine]||"ENVMAP_BLENDING_NONE"}function L1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=A1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=C1(e),u=P1(e),d=v1(e),m=y1(r),g=s.createProgram(),_,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ol).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ol).join(`
`),p.length>0&&(p+=`
`)):(_=[Cg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ol).join(`
`),p=[Cg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==is?"#define TONE_MAPPING":"",e.toneMapping!==is?ge.tonemapping_pars_fragment:"",e.toneMapping!==is?x1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,m1("linearToOutputTexel",e.outputColorSpace),_1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ol).join(`
`)),o=ld(o),o=Tg(o,e),o=Ag(o,e),a=ld(a),a=Tg(a,e),a=Ag(a,e),o=Rg(o),a=Rg(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+_+o,E=x+p+a,M=bg(s,s.VERTEX_SHADER,y),T=bg(s,s.FRAGMENT_SHADER,E);s.attachShader(g,M),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function v(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(T)||"",O=N.trim(),q=z.trim(),V=U.trim(),Y=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,T);else{let G=wg(s,M,"vertex"),X=wg(s,T,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+G+`
`+X)}else O!==""?ie("WebGLProgram: Program Info Log:",O):(q===""||V==="")&&(Z=!1);Z&&(R.diagnostics={runnable:Y,programLog:O,vertexShader:{log:q,prefix:_},fragmentShader:{log:V,prefix:p}})}s.deleteShader(M),s.deleteShader(T),f=new Po(s,g),S=M1(s,g)}let f;this.getUniforms=function(){return f===void 0&&v(this),f};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,u1)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var D1=0,cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new hd(t),e.set(t,i)),i}},hd=class{constructor(t){this.id=D1++,this.code=t,this.usedTimes=0}};function N1(n){return n===sr||n===nl||n===il}function U1(n,t,e,i,s,r){let o=new ya,a=new cd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return l.add(f),f===0?"uv":`uv${f}`}function g(f,S,P,R,N,z){let U=R.fog,O=N.geometry,q=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,V=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,Y=t.get(f.envMap||q,V),Z=d[f.type],G=i.precision;f.precision!==null&&(G=i.getMaxPrecision(f.precision),G!==f.precision&&ie("WebGLProgram.getParameters:",f.precision,"not supported, using",G,"instead."));let X=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ct=X!==void 0?X.length:0,ut=0;O.morphAttributes.position!==void 0&&(ut=1),O.morphAttributes.normal!==void 0&&(ut=2),O.morphAttributes.color!==void 0&&(ut=3);let Tt,st,vt,xt;if(Z){let Ct=os[Z];Tt=Ct.vertexShader,st=Ct.fragmentShader}else{Tt=f.vertexShader,st=f.fragmentShader;let Ct=a.getVertexShaderStage(f),oe=a.getFragmentShaderStage(f);a.update(f,Ct,oe),vt=Ct.id,xt=oe.id}let It=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),kt=N.isInstancedMesh===!0,Qt=N.isBatchedMesh===!0,zt=!!f.map,ne=!!f.matcap,de=!!Y,F=de&&Y.isPMREMTexture===!0,Q=!!f.aoMap,j=!!f.lightMap,at=!!f.bumpMap&&f.wireframe===!1,it=!!f.normalMap,Mt=!!f.displacementMap,gt=!!f.emissiveMap,At=!!f.metalnessMap,Ut=!!f.roughnessMap,Pt=f.anisotropy>0,k=f.clearcoat>0,ee=f.diffuseRoughness>0,jt=f.dispersion>0,fe=f.retroreflectivity>0,bt=f.iridescence>0,Le=f.sheen>0,Yt=f.transmission>0,Jt=Pt&&!!f.anisotropyMap,D=k&&!!f.clearcoatMap,w=k&&!!f.clearcoatNormalMap,tt=k&&!!f.clearcoatRoughnessMap,_t=ee&&!!f.diffuseRoughnessMap,ft=bt&&!!f.iridescenceMap,wt=bt&&!!f.iridescenceThicknessMap,Rt=Le&&!!f.sheenColorMap,I=Le&&!!f.sheenRoughnessMap,L=!!f.specularMap,H=!!f.specularColorMap,J=!!f.specularIntensityMap,C=Yt&&!!f.transmissionMap,W=Yt&&!!f.thicknessMap,et=!!f.gradientMap,dt=!!f.alphaMap,pt=f.alphaTest>0,Et=!!f.alphaHash,Zt=!!f.extensions,mt=is;f.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(mt=n.toneMapping);let ce=F?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Ht={shaderID:Z,shaderType:f.type,shaderName:f.name,vertexShader:Tt,fragmentShader:st,defines:f.defines,customVertexShaderID:vt,customFragmentShaderID:xt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:G,batching:Qt,batchingColor:Qt&&N._colorsTexture!==null,instancing:kt,instancingColor:kt&&N.instanceColor!==null,instancingMorph:kt&&N.morphTexture!==null,outputColorSpace:It===null?n.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:zt,matcap:ne,envMap:de,envMapMode:de&&Y.mapping,envMapPMREM:F,envMapMaxLod:F?ce.length-1:null,envMapSize:F?ce[0].width:null,aoMap:Q,lightMap:j,bumpMap:at,normalMap:it,displacementMap:Mt,emissiveMap:gt,normalMapObjectSpace:it&&f.normalMapType===$m,normalMapTangentSpace:it&&f.normalMapType===Io,packedNormalMap:it&&f.normalMapType===Io&&N1(f.normalMap.format),metalnessMap:At,roughnessMap:Ut,anisotropy:Pt,anisotropyMap:Jt,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:tt,diffuseRoughness:ee,diffuseRoughnessMap:_t,dispersion:jt,retroreflection:fe,iridescence:bt,iridescenceMap:ft,iridescenceThicknessMap:wt,sheen:Le,sheenColorMap:Rt,sheenRoughnessMap:I,specularMap:L,specularColorMap:H,specularIntensityMap:J,transmission:Yt,transmissionMap:C,thicknessMap:W,gradientMap:et,opaque:f.transparent===!1&&f.blending===nr&&f.alphaToCoverage===!1,alphaMap:dt,alphaTest:pt,alphaHash:Et,combine:f.combine,mapUv:zt&&m(f.map.channel),aoMapUv:Q&&m(f.aoMap.channel),lightMapUv:j&&m(f.lightMap.channel),bumpMapUv:at&&m(f.bumpMap.channel),normalMapUv:it&&m(f.normalMap.channel),displacementMapUv:Mt&&m(f.displacementMap.channel),emissiveMapUv:gt&&m(f.emissiveMap.channel),metalnessMapUv:At&&m(f.metalnessMap.channel),roughnessMapUv:Ut&&m(f.roughnessMap.channel),anisotropyMapUv:Jt&&m(f.anisotropyMap.channel),clearcoatMapUv:D&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:w&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:I&&m(f.sheenRoughnessMap.channel),specularMapUv:L&&m(f.specularMap.channel),specularColorMapUv:H&&m(f.specularColorMap.channel),specularIntensityMapUv:J&&m(f.specularIntensityMap.channel),transmissionMapUv:C&&m(f.transmissionMap.channel),thicknessMapUv:W&&m(f.thicknessMap.channel),alphaMapUv:dt&&m(f.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(it||Pt),vertexNormals:!!O.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(zt||dt),fog:!!U,useFog:f.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||O.attributes.normal===void 0&&it===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ut,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,decodeVideoTexture:zt&&f.map.isVideoTexture===!0&&ye.getTransfer(f.map.colorSpace)===Ne,decodeVideoTextureEmissive:gt&&f.emissiveMap.isVideoTexture===!0&&ye.getTransfer(f.emissiveMap.colorSpace)===Ne,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Oe,flipSided:f.side===vn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Zt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&f.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function _(f){let S=[];if(f.shaderID?S.push(f.shaderID):(S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID)),f.defines!==void 0)for(let P in f.defines)S.push(P),S.push(f.defines[P]);return f.isRawShaderMaterial===!1&&(p(S,f),x(S,f)),S.push(f.customProgramCacheKey),S.join()}function p(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function x(f,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function y(f){let S=d[f.type],P;if(S){let R=os[S];P=Ts.clone(R.uniforms)}else P=f.uniforms;return P}function E(f,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new L1(n,S,f,s),c.push(P),h.set(S,P)),P}function M(f){if(--f.usedTimes===0){let S=c.indexOf(f);c[S]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function T(f){a.remove(f)}function v(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:v}}function F1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function O1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ig(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,g,_,p,x){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:m,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:x},n[t]=y):(y.id=d.id,y.object=d,y.geometry=m,y.material=g,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=p,y.group=x),t++,y}function l(d,m,g,_,p,x,y){y.reversedDepth===!0&&(p=-p);let E=a(d,m,g,_,p,x);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(d,m,g,_,p,x){let y=a(d,m,g,_,p,x);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,m){e.length>1&&e.sort(d||O1),i.length>1&&i.sort(m||Ig),s.length>1&&s.sort(m||Ig)}function u(){for(let d=t,m=n.length;d<m;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function B1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Pg,n.set(i,[o])):s>=r.length?(o=new Pg,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function z1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new yt};break;case"SpotLight":e={position:new B,direction:new B,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function k1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var H1=0;function G1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function V1(n){let t=new z1,e=k1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Ie,o=new Ie;function a(c){let h=0,u=0,d=0,m=0,g=0,_=0,p=0,x=0,y=0,E=0,M=0,T=0,v=0,f=0,S=0,P=0;c.sort(G1);for(let N=0,z=c.length;N<z;N++){let U=c[N],O=U.color,q=U.intensity,V=U.distance,Y=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===sr?Y=U.shadow.map.texture:Y=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=O.r*q,u+=O.g*q,d+=O.b*q;else if(U.isSunLight){let Z=t.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let G=U.shadow,X=e.get(U);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=X,i.sunShadowMap[g]=Y;let ct=G.getViewportCount();for(let ut=0;ut<ct;ut++)i.sunShadowMatrix[_+ut]=G.getMatrix(ut),i.sunShadowCascade[_+ut]=G._cascadeData[ut];_+=ct,g++}i.sun[m]=Z,m++}else if(U.isDirectionalLight){let Z=t.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let G=U.shadow,X=e.get(U);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=U.shadow.matrix,T++}i.directional[p]=Z,p++}else if(U.isSpotLight){let Z=t.get(U);Z.position.setFromMatrixPosition(U.matrixWorld),Z.color.copy(O).multiplyScalar(q),Z.distance=V,Z.coneCos=Math.cos(U.angle),Z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Z.decay=U.decay,i.spot[y]=Z;let G=U.shadow;if(U.map&&(i.spotLightMap[S]=U.map,S++,G.updateMatrices(U),U.castShadow&&P++),i.spotLightMatrix[y]=G.matrix,U.castShadow){let X=e.get(U);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.spotShadow[y]=X,i.spotShadowMap[y]=Y,f++}y++}else if(U.isRectAreaLight){let Z=t.get(U);Z.color.copy(O).multiplyScalar(q),Z.halfWidth.set(U.width*.5,0,0),Z.halfHeight.set(0,U.height*.5,0),i.rectArea[E]=Z,E++}else if(U.isPointLight){let Z=t.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),Z.distance=U.distance,Z.decay=U.decay,U.castShadow){let G=U.shadow,X=e.get(U);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,i.pointShadow[x]=X,i.pointShadowMap[x]=Y,i.pointShadowMatrix[x]=U.shadow.matrix,v++}i.point[x]=Z,x++}else if(U.isHemisphereLight){let Z=t.get(U);Z.skyColor.copy(U.color).multiplyScalar(q),Z.groundColor.copy(U.groundColor).multiplyScalar(q),i.hemi[M]=Z,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==m||R.directionalLength!==p||R.pointLength!==x||R.spotLength!==y||R.rectAreaLength!==E||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==T||R.numPointShadows!==v||R.numSpotShadows!==f||R.numSpotMaps!==S)&&(i.sun.length=m,i.directional.length=p,i.spot.length=y,i.rectArea.length=E,i.point.length=x,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,R.sunLength=m,R.directionalLength=p,R.pointLength=x,R.spotLength=y,R.rectAreaLength=E,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=T,R.numPointShadows=v,R.numSpotShadows=f,R.numSpotMaps=S,i.version=H1++)}function l(c,h){let u=0,d=0,m=0,g=0,_=0,p=0,x=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let M=c[y];if(M.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),u++}else if(M.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),d++}else if(M.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),g++}else if(M.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let T=i.point[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),m++}else if(M.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),p++}}}return{setup:a,setupView:l,state:i}}function Lg(n){let t=new V1(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function W1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Lg(n),t.set(s,[a])):r>=o.length?(a=new Lg(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var X1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q1=`uniform sampler2D shadow_pass;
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
}`,Y1=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],$1=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Dg=new Ie,rl=new B,id=new B;function Z1(n,t,e){let i=new Ys,s=new ht,r=new ht,o=new Ge,a=new Vc,l=new Wc,c={},h=e.maxTextureSize,u={[er]:vn,[vn]:er,[Oe]:Oe},d=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:X1,fragmentShader:q1}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new pe;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new he(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=br;let x=this.type;this.render=function(v,f,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===wm&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=br);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Ss),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let U=x!==this.type;U&&f.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(q=>q.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,q=v.length;O<q;O++){let V=v[O],Y=V.shadow;if(Y===void 0){ie("WebGLShadowMap:",V,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let Z=Y.getFrameExtents();s.multiply(Z),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,Y.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=G,Y.map===null||U===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Ro){if(V.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new ln(s.x,s.y,{format:sr,type:yn,minFilter:qn,magFilter:qn,generateMipmaps:!1}),Y.map.texture.name=V.name+".shadowMap",Y.map.depthTexture=new ys(s.x,s.y,$n),Y.map.depthTexture.name=V.name+".shadowMapDepth",Y.map.depthTexture.format=Ki,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=en,Y.map.depthTexture.magFilter=en}else V.isPointLight?(Y.map=new al(s.x),Y.map.depthTexture=new Ea(s.x,ki)):(Y.map=new ln(s.x,s.y),Y.map.depthTexture=new ys(s.x,s.y,ki)),Y.map.depthTexture.name=V.name+".shadowMap",Y.map.depthTexture.format=Ki,this.type===br?(Y.map.depthTexture.compareFunction=G?Wf:Vf,Y.map.depthTexture.minFilter=qn,Y.map.depthTexture.magFilter=qn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=en,Y.map.depthTexture.magFilter=en);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let X=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();V.isPointLight!==!0&&Y.updateMatrices(V,S);let ct=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:S.layers;for(let ut=0;ut<X;ut++){let Tt=Y.getCamera(ut);if(V.isPointLight){let st=Y.camera,vt=Y.matrix,xt=V.distance||st.far;xt!==st.far&&(st.far=xt,st.updateProjectionMatrix()),rl.setFromMatrixPosition(V.matrixWorld),st.position.copy(rl),id.copy(st.position),id.add(Y1[ut]),st.up.copy($1[ut]),st.lookAt(id),st.updateMatrixWorld(),vt.makeTranslation(-rl.x,-rl.y,-rl.z),Dg.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Dg,st.coordinateSystem,st.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,ut),n.clear();else{ut===0&&(n.setRenderTarget(Y.map),n.clear());let st=Y.getViewport(ut);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),z.viewport(o)}i=Y.getFrustum(ut),M(f,S,Tt,V,ct,this.type)}Y.isPointLightShadow!==!0&&this.type===Ro&&y(Y,S),Y.needsUpdate=!1}x=this.type,p.needsUpdate=!1,n.setRenderTarget(P,R,N)};function y(v,f){let S=t.update(_);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,m.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),v.mapPass===null?v.mapPass=new ln(s.x,s.y,{format:sr,type:yn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(f,null,S,d,_,null),m.uniforms.shadow_pass.value=v.mapPass.texture,m.uniforms.resolution.value.set(v.map.width,v.map.height),m.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(f,null,S,m,_,null)}function E(v,f,S,P){let R=null,N=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:a,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let z=R.uuid,U=f.uuid,O=c[z];O===void 0&&(O={},c[z]=O);let q=O[U];q===void 0&&(q=R.clone(),O[U]=q,f.addEventListener("dispose",T)),R=q}if(R.visible=f.visible,R.wireframe=f.wireframe,P===Ro?R.side=f.shadowSide!==null?f.shadowSide:f.side:R.side=f.shadowSide!==null?f.shadowSide:u[f.side],R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=n.properties.get(R);z.light=S}return R}function M(v,f,S,P,R,N){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&N===Ro)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let O=t.update(v),q=v.material;if(Array.isArray(q)){let V=O.groups;for(let Y=0,Z=V.length;Y<Z;Y++){let G=V[Y],X=q[G.materialIndex];if(X&&X.visible){let ct=E(v,X,P,N);v.onBeforeShadow(n,v,f,S,O,ct,G),n.renderBufferDirect(S,null,O,ct,v,G),v.onAfterShadow(n,v,f,S,O,ct,G)}}}else if(q.visible){let V=E(v,q,P,N);v.onBeforeShadow(n,v,f,S,O,V,null),n.renderBufferDirect(S,null,O,V,v,null),v.onAfterShadow(n,v,f,S,O,V,null)}}let U=v.children;for(let O=0,q=U.length;O<q;O++)M(U[O],f,S,P,R,N)}function T(v){v.target.removeEventListener("dispose",T);for(let S in c){let P=c[S],R=v.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function J1(n,t){function e(){let C=!1,W=new Ge,et=null,dt=new Ge(0,0,0,0);return{setMask:function(pt){et!==pt&&!C&&(n.colorMask(pt,pt,pt,pt),et=pt)},setLocked:function(pt){C=pt},setClear:function(pt,Et,Zt,mt,ce){ce===!0&&(pt*=mt,Et*=mt,Zt*=mt),W.set(pt,Et,Zt,mt),dt.equals(W)===!1&&(n.clearColor(pt,Et,Zt,mt),dt.copy(W))},reset:function(){C=!1,et=null,dt.set(-1,0,0,0)}}}function i(){let C=!1,W=!1,et=null,dt=null,pt=null;return{setReversed:function(Et){if(W!==Et){let Zt=t.get("EXT_clip_control");Et?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),W=Et;let mt=pt;pt=null,this.setClear(mt)}},getReversed:function(){return W},setTest:function(Et){Et?St(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(Et){et!==Et&&!C&&(n.depthMask(Et),et=Et)},setFunc:function(Et){if(W&&(Et=sg[Et]),dt!==Et){switch(Et){case Sc:n.depthFunc(n.NEVER);break;case bc:n.depthFunc(n.ALWAYS);break;case Ec:n.depthFunc(n.LESS);break;case co:n.depthFunc(n.LEQUAL);break;case wc:n.depthFunc(n.EQUAL);break;case Tc:n.depthFunc(n.GEQUAL);break;case Ac:n.depthFunc(n.GREATER);break;case Rc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}dt=Et}},setLocked:function(Et){C=Et},setClear:function(Et){pt!==Et&&(pt=Et,W&&(Et=1-Et),n.clearDepth(Et))},reset:function(){C=!1,et=null,dt=null,pt=null,W=!1}}}function s(){let C=!1,W=null,et=null,dt=null,pt=null,Et=null,Zt=null,mt=null,ce=null;return{setTest:function(Ht){C||(Ht?St(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(Ht){W!==Ht&&!C&&(n.stencilMask(Ht),W=Ht)},setFunc:function(Ht,Ct,oe){(et!==Ht||dt!==Ct||pt!==oe)&&(n.stencilFunc(Ht,Ct,oe),et=Ht,dt=Ct,pt=oe)},setOp:function(Ht,Ct,oe){(Et!==Ht||Zt!==Ct||mt!==oe)&&(n.stencilOp(Ht,Ct,oe),Et=Ht,Zt=Ct,mt=oe)},setLocked:function(Ht){C=Ht},setClear:function(Ht){ce!==Ht&&(n.clearStencil(Ht),ce=Ht)},reset:function(){C=!1,W=null,et=null,dt=null,pt=null,Et=null,Zt=null,mt=null,ce=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},m=new WeakMap,g=[],_=null,p=!1,x=null,y=null,E=null,M=null,T=null,v=null,f=null,S=new yt(0,0,0),P=0,R=!1,N=null,z=null,U=null,O=null,q=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,Z=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),Y=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Y=Z>=2);let X=null,ct={},ut=n.getParameter(n.SCISSOR_BOX),Tt=n.getParameter(n.VIEWPORT),st=new Ge().fromArray(ut),vt=new Ge().fromArray(Tt);function xt(C,W,et,dt){let pt=new Uint8Array(4),Et=n.createTexture();n.bindTexture(C,Et),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<et;Zt++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(W,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(W+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return Et}let It={};It[n.TEXTURE_2D]=xt(n.TEXTURE_2D,n.TEXTURE_2D,1),It[n.TEXTURE_CUBE_MAP]=xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[n.TEXTURE_2D_ARRAY]=xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),It[n.TEXTURE_3D]=xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(n.DEPTH_TEST),o.setFunc(co),it(!1),Mt(If),St(n.CULL_FACE),j(Ss);function St(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function kt(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function Qt(C,W){return C===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===W&&d[n.READ_FRAMEBUFFER]===W?!1:(n.bindFramebuffer(n.FRAMEBUFFER,W),d[n.DRAW_FRAMEBUFFER]=W,d[n.READ_FRAMEBUFFER]=W,!0):d[C]===W?!1:(n.bindFramebuffer(C,W),d[C]=W,!0)}function zt(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),d[C]||null}function ne(C,W){let et=g,dt=!1;if(C){et=m.get(W),et===void 0&&(et=[],m.set(W,et));let pt=C.textures;if(et.length!==pt.length||et[0]!==n.COLOR_ATTACHMENT0){for(let Et=0,Zt=pt.length;Et<Zt;Et++)et[Et]=n.COLOR_ATTACHMENT0+Et;et.length=pt.length,dt=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,dt=!0);dt&&n.drawBuffers(et)}function de(C){return _!==C?(n.useProgram(C),_=C,!0):!1}let F={[Er]:n.FUNC_ADD,[Am]:n.FUNC_SUBTRACT,[Rm]:n.FUNC_REVERSE_SUBTRACT};F[Cm]=n.MIN,F[Im]=n.MAX;let Q={[Pm]:n.ZERO,[Lm]:n.ONE,[Dm]:n.SRC_COLOR,[Df]:n.SRC_ALPHA,[zm]:n.SRC_ALPHA_SATURATE,[Om]:n.DST_COLOR,[Um]:n.DST_ALPHA,[Nm]:n.ONE_MINUS_SRC_COLOR,[Nf]:n.ONE_MINUS_SRC_ALPHA,[Bm]:n.ONE_MINUS_DST_COLOR,[Fm]:n.ONE_MINUS_DST_ALPHA,[km]:n.CONSTANT_COLOR,[Hm]:n.ONE_MINUS_CONSTANT_COLOR,[Gm]:n.CONSTANT_ALPHA,[Vm]:n.ONE_MINUS_CONSTANT_ALPHA};function j(C,W,et,dt,pt,Et,Zt,mt,ce,Ht){if(C===Ss){p===!0&&(kt(n.BLEND),p=!1);return}if(p===!1&&(St(n.BLEND),p=!0),C!==Tm){if(C!==x||Ht!==R){if((y!==Er||T!==Er)&&(n.blendEquation(n.FUNC_ADD),y=Er,T=Er),Ht)switch(C){case nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zn:n.blendFunc(n.ONE,n.ONE);break;case Pf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:se("WebGLState: Invalid blending: ",C);break}else switch(C){case nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pf:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lf:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",C);break}E=null,M=null,v=null,f=null,S.set(0,0,0),P=0,x=C,R=Ht}return}pt=pt||W,Et=Et||et,Zt=Zt||dt,(W!==y||pt!==T)&&(n.blendEquationSeparate(F[W],F[pt]),y=W,T=pt),(et!==E||dt!==M||Et!==v||Zt!==f)&&(n.blendFuncSeparate(Q[et],Q[dt],Q[Et],Q[Zt]),E=et,M=dt,v=Et,f=Zt),(mt.equals(S)===!1||ce!==P)&&(n.blendColor(mt.r,mt.g,mt.b,ce),S.copy(mt),P=ce),x=C,R=!1}function at(C,W){C.side===Oe?kt(n.CULL_FACE):St(n.CULL_FACE);let et=C.side===vn;W&&(et=!et),it(et),C.blending===nr&&C.transparent===!1?j(Ss):j(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let dt=C.stencilWrite;a.setTest(dt),dt&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),At(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(C){N!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),N=C)}function Mt(C){C!==bm?(St(n.CULL_FACE),C!==z&&(C===If?n.cullFace(n.BACK):C===Em?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),z=C}function gt(C){C!==U&&(Y&&n.lineWidth(C),U=C)}function At(C,W,et){C?(St(n.POLYGON_OFFSET_FILL),(O!==W||q!==et)&&(O=W,q=et,o.getReversed()&&(W=-W,et=-et),n.polygonOffset(W,et))):kt(n.POLYGON_OFFSET_FILL)}function Ut(C){C?St(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function Pt(C){C===void 0&&(C=n.TEXTURE0+V-1),X!==C&&(n.activeTexture(C),X=C)}function k(C,W,et){et===void 0&&(X===null?et=n.TEXTURE0+V-1:et=X);let dt=ct[et];dt===void 0&&(dt={type:void 0,texture:void 0},ct[et]=dt),(dt.type!==C||dt.texture!==W)&&(X!==et&&(n.activeTexture(et),X=et),n.bindTexture(C,W||It[C]),dt.type=C,dt.texture=W)}function ee(){let C=ct[X];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function jt(){try{n.compressedTexImage2D(...arguments)}catch(C){se("WebGLState:",C)}}function fe(){try{n.compressedTexImage3D(...arguments)}catch(C){se("WebGLState:",C)}}function bt(){try{n.texSubImage2D(...arguments)}catch(C){se("WebGLState:",C)}}function Le(){try{n.texSubImage3D(...arguments)}catch(C){se("WebGLState:",C)}}function Yt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){se("WebGLState:",C)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(C){se("WebGLState:",C)}}function D(){try{n.texStorage2D(...arguments)}catch(C){se("WebGLState:",C)}}function w(){try{n.texStorage3D(...arguments)}catch(C){se("WebGLState:",C)}}function tt(){try{n.texImage2D(...arguments)}catch(C){se("WebGLState:",C)}}function _t(){try{n.texImage3D(...arguments)}catch(C){se("WebGLState:",C)}}function ft(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function wt(C,W){u[C]!==W&&(n.pixelStorei(C,W),u[C]=W)}function Rt(C){st.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),st.copy(C))}function I(C){vt.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),vt.copy(C))}function L(C,W){let et=c.get(W);et===void 0&&(et=new WeakMap,c.set(W,et));let dt=et.get(C);dt===void 0&&(dt=n.getUniformBlockIndex(W,C.name),n.uniformBlockBinding(W,dt,dt),et.set(C,dt))}function H(C,W,et){let pt=c.get(W).get(C);l[pt]!==et&&(n.bindBufferBase(n.UNIFORM_BUFFER,pt,et),l[pt]=et)}function J(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,ct={},d={},l={},m=new WeakMap,g=[],_=null,p=!1,x=null,y=null,E=null,M=null,T=null,v=null,f=null,S=new yt(0,0,0),P=0,R=!1,N=null,z=null,U=null,O=null,q=null,st.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:St,disable:kt,bindFramebuffer:Qt,getBoundFramebuffer:zt,drawBuffers:ne,useProgram:de,setBlending:j,setMaterial:at,setFlipSided:it,setCullFace:Mt,setLineWidth:gt,setPolygonOffset:At,setScissorTest:Ut,activeTexture:Pt,bindTexture:k,unbindTexture:ee,compressedTexImage2D:jt,compressedTexImage3D:fe,texImage2D:tt,texImage3D:_t,pixelStorei:wt,getParameter:ft,updateUBOMapping:L,uniformBlockBinding:H,texStorage2D:D,texStorage3D:w,texSubImage2D:bt,texSubImage3D:Le,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Jt,scissor:Rt,viewport:I,reset:J}}function K1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,u=new Set,d,m=new WeakMap,g=new Set,_=new FinalizationRegistry(D=>g.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,w){return p?new OffscreenCanvas(D,w):xa("canvas")}function y(D,w,tt){let _t=1,ft=Jt(D);if((ft.width>tt||ft.height>tt)&&(_t=tt/Math.max(ft.width,ft.height)),_t<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let wt=Math.floor(_t*ft.width),Rt=Math.floor(_t*ft.height);d===void 0&&(d=x(wt,Rt));let I=w?x(wt,Rt):d;return I.width=wt,I.height=Rt,I.getContext("2d").drawImage(D,0,0,wt,Rt),ie("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+wt+"x"+Rt+")."),I}else return"data"in D&&ie("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),D;return D}function E(D){return D.type===$n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){n.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(D,w,tt,_t,ft,wt=!1){if(D!==null){if(n[D]!==void 0)return n[D];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Rt;_t&&(Rt=t.get("EXT_texture_norm16"),Rt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let I=w;if(w===n.RED&&(tt===n.FLOAT&&(I=n.R32F),tt===n.HALF_FLOAT&&(I=n.R16F),tt===n.UNSIGNED_BYTE&&(I=n.R8),tt===n.UNSIGNED_SHORT&&Rt&&(I=Rt.R16_EXT),tt===n.SHORT&&Rt&&(I=Rt.R16_SNORM_EXT)),w===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&(I=n.R8UI),tt===n.UNSIGNED_SHORT&&(I=n.R16UI),tt===n.UNSIGNED_INT&&(I=n.R32UI),tt===n.BYTE&&(I=n.R8I),tt===n.SHORT&&(I=n.R16I),tt===n.INT&&(I=n.R32I)),w===n.RG&&(tt===n.FLOAT&&(I=n.RG32F),tt===n.HALF_FLOAT&&(I=n.RG16F),tt===n.UNSIGNED_BYTE&&(I=n.RG8),tt===n.UNSIGNED_SHORT&&Rt&&(I=Rt.RG16_EXT),tt===n.SHORT&&Rt&&(I=Rt.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&(I=n.RG8UI),tt===n.UNSIGNED_SHORT&&(I=n.RG16UI),tt===n.UNSIGNED_INT&&(I=n.RG32UI),tt===n.BYTE&&(I=n.RG8I),tt===n.SHORT&&(I=n.RG16I),tt===n.INT&&(I=n.RG32I)),w===n.RGB_INTEGER&&(tt===n.UNSIGNED_BYTE&&(I=n.RGB8UI),tt===n.UNSIGNED_SHORT&&(I=n.RGB16UI),tt===n.UNSIGNED_INT&&(I=n.RGB32UI),tt===n.BYTE&&(I=n.RGB8I),tt===n.SHORT&&(I=n.RGB16I),tt===n.INT&&(I=n.RGB32I)),w===n.RGBA_INTEGER&&(tt===n.UNSIGNED_BYTE&&(I=n.RGBA8UI),tt===n.UNSIGNED_SHORT&&(I=n.RGBA16UI),tt===n.UNSIGNED_INT&&(I=n.RGBA32UI),tt===n.BYTE&&(I=n.RGBA8I),tt===n.SHORT&&(I=n.RGBA16I),tt===n.INT&&(I=n.RGBA32I)),w===n.RGB&&(tt===n.UNSIGNED_SHORT&&Rt&&(I=Rt.RGB16_EXT),tt===n.SHORT&&Rt&&(I=Rt.RGB16_SNORM_EXT),tt===n.UNSIGNED_INT_5_9_9_9_REV&&(I=n.RGB9_E5),tt===n.UNSIGNED_INT_10F_11F_11F_REV&&(I=n.R11F_G11F_B10F)),w===n.RGBA){let L=wt?ga:ye.getTransfer(ft);tt===n.FLOAT&&(I=n.RGBA32F),tt===n.HALF_FLOAT&&(I=n.RGBA16F),tt===n.UNSIGNED_BYTE&&(I=L===Ne?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT&&Rt&&(I=Rt.RGBA16_EXT),tt===n.SHORT&&Rt&&(I=Rt.RGBA16_SNORM_EXT),tt===n.UNSIGNED_SHORT_4_4_4_4&&(I=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&(I=n.RGB5_A1)}return(I===n.R16F||I===n.R32F||I===n.RG16F||I===n.RG32F||I===n.RGBA16F||I===n.RGBA32F)&&t.get("EXT_color_buffer_float"),I}function f(D,w){let tt;return D?w===null||w===ki||w===Ar?tt=n.DEPTH24_STENCIL8:w===$n?tt=n.DEPTH32F_STENCIL8:w===Co&&(tt=n.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ki||w===Ar?tt=n.DEPTH_COMPONENT24:w===$n?tt=n.DEPTH_COMPONENT32F:w===Co&&(tt=n.DEPTH_COMPONENT16),tt}function S(D,w){return E(D)===!0||D.isFramebufferTexture&&D.minFilter!==en&&D.minFilter!==qn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function P(D){let w=new WeakRef(D);i.get(D).__ref=w,g.add(w),_.register(D,w,w)}function R(D){let w=i.get(D).__ref;w!==void 0&&(g.delete(w),_.unregister(w))}function N(D){U(D.target)}function z(D){O(D.target)}function U(D){D.removeEventListener("dispose",N),R(D),V(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function O(D){D.removeEventListener("dispose",z),R(D),Z(D)}function q(){for(let D of g){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):U(w))}g.clear(),u.clear()}function V(D){let w=i.get(D);if(w.__webglInit===void 0)return;let tt=D.source,_t=m.get(tt);if(_t){let ft=_t[w.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&Y(D),Object.keys(_t).length===0&&m.delete(tt)}i.remove(D)}function Y(D){let w=i.get(D);n.deleteTexture(w.__webglTexture);let tt=D.source,_t=m.get(tt);delete _t[w.__cacheKey],o.memory.textures--}function Z(D){let w=i.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let tt=D.depthTexture;if(tt&&tt.renderTarget===D&&U(tt),D.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(w.__webglFramebuffer[ft]))for(let wt=0;wt<w.__webglFramebuffer[ft].length;wt++)n.deleteFramebuffer(w.__webglFramebuffer[ft][wt]);else n.deleteFramebuffer(w.__webglFramebuffer[ft]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ft])}else{if(Array.isArray(w.__webglFramebuffer))for(let ft=0;ft<w.__webglFramebuffer.length;ft++)n.deleteFramebuffer(w.__webglFramebuffer[ft]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ft=0;ft<w.__webglColorRenderbuffer.length;ft++)w.__webglColorRenderbuffer[ft]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ft]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let _t=D.textures;for(let ft=0,wt=_t.length;ft<wt;ft++){let Rt=i.get(_t[ft]);Rt.__webglTexture&&(n.deleteTexture(Rt.__webglTexture),o.memory.textures--),i.remove(_t[ft])}i.remove(D)}let G=0;function X(){G=0}function ct(){return G}function ut(D){G=D}function Tt(){let D=G;return D>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,D}function st(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function vt(D,w){let tt=i.get(D);if(D.isVideoTexture&&Le(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&tt.__version!==D.version){let _t=D.image;if(_t===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{j(tt,D,w);return}}else D.isExternalTexture&&(tt.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+w)}function xt(D,w){let tt=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&tt.__version!==D.version){j(tt,D,w);return}else D.isExternalTexture&&(tt.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+w)}function It(D,w){let tt=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&tt.__version!==D.version){j(tt,D,w);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+w)}function St(D,w){let tt=i.get(D);if(D.version>0&&tt.__version!==D.version){at(tt,D,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+w)}let kt={[qs]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[Cc]:n.MIRRORED_REPEAT},Qt={[en]:n.NEAREST,[ih]:n.NEAREST_MIPMAP_NEAREST,[Ff]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[qm]:n.LINEAR_MIPMAP_NEAREST,[Tr]:n.LINEAR_MIPMAP_LINEAR},zt={[Jm]:n.NEVER,[Xf]:n.ALWAYS,[Km]:n.LESS,[Vf]:n.LEQUAL,[jm]:n.EQUAL,[Wf]:n.GEQUAL,[Qm]:n.GREATER,[tg]:n.NOTEQUAL};function ne(D,w){let tt=w.magFilter,_t=w.minFilter;if(w.type===$n&&w.format!==Ki&&w.format!==ss&&t.has("OES_texture_float_linear")===!1&&((tt!==en||_t!==en&&_t!==ih)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),tt=en,_t=_t!==en&&_t!==qn&&w.mipmaps.length>0?ih:en),n.texParameteri(D,n.TEXTURE_WRAP_S,kt[w.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,kt[w.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,kt[w.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Qt[tt]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Qt[_t]),w.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,zt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===en||w.minFilter!==Ff&&w.minFilter!==Tr||w.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function de(D,w){let tt=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",N),P(w));let _t=w.source,ft=m.get(_t);ft===void 0&&(ft={},m.set(_t,ft));let wt=st(w);if(wt!==D.__cacheKey){ft[wt]===void 0&&(ft[wt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),ft[wt].usedTimes++;let Rt=ft[D.__cacheKey];Rt!==void 0&&(ft[D.__cacheKey].usedTimes--,Rt.usedTimes===0&&Y(w)),D.__cacheKey=wt,D.__webglTexture=ft[wt].texture}return tt}function F(D,w,tt){return Math.floor(Math.floor(D/tt)/w)}function Q(D,w,tt,_t){let wt=D.updateRanges;if(wt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,tt,_t,w.data);else{wt.sort((J,C)=>J.start-C.start);let Rt=0;for(let J=1;J<wt.length;J++){let C=wt[Rt],W=wt[J],et=C.start+C.count,dt=F(W.start,w.width,4),pt=F(C.start,w.width,4);W.start<=et+1&&dt===pt&&F(W.start+W.count-1,w.width,4)===dt?C.count=Math.max(C.count,W.start+W.count-C.start):(++Rt,wt[Rt]=W)}wt.length=Rt+1;let I=e.getParameter(n.UNPACK_ROW_LENGTH),L=e.getParameter(n.UNPACK_SKIP_PIXELS),H=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let J=0,C=wt.length;J<C;J++){let W=wt[J],et=Math.floor(W.start/4),dt=Math.ceil(W.count/4),pt=et%w.width,Et=Math.floor(et/w.width),Zt=dt,mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(n.TEXTURE_2D,0,pt,Et,Zt,mt,tt,_t,w.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,I),e.pixelStorei(n.UNPACK_SKIP_PIXELS,L),e.pixelStorei(n.UNPACK_SKIP_ROWS,H)}}function j(D,w,tt){let _t=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(_t=n.TEXTURE_3D);let ft=de(D,w),wt=w.source;e.bindTexture(_t,D.__webglTexture,n.TEXTURE0+tt);let Rt=i.get(wt);if(wt.version!==Rt.__version||ft===!0){if(e.activeTexture(n.TEXTURE0+tt),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let mt=ye.getPrimaries(ye.workingColorSpace),ce=w.colorSpace===Es?null:ye.getPrimaries(w.colorSpace),Ht=w.colorSpace===Es||mt===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let L=y(w.image,!1,s.maxTextureSize);L=Yt(w,L);let H=r.convert(w.format,w.colorSpace),J=r.convert(w.type),C=v(w.internalFormat,H,J,w.normalized,w.colorSpace,w.isVideoTexture);ne(_t,w);let W,et=w.mipmaps,dt=w.isVideoTexture!==!0,pt=Rt.__version===void 0||ft===!0,Et=wt.dataReady,Zt=S(w,L);if(w.isDepthTexture)C=f(w.format===ss,w.type),pt&&(dt?e.texStorage2D(n.TEXTURE_2D,1,C,L.width,L.height):e.texImage2D(n.TEXTURE_2D,0,C,L.width,L.height,0,H,J,null));else if(w.isDataTexture)if(et.length>0){dt&&pt&&e.texStorage2D(n.TEXTURE_2D,Zt,C,et[0].width,et[0].height);for(let mt=0,ce=et.length;mt<ce;mt++)W=et[mt],dt?Et&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,W.width,W.height,H,J,W.data):e.texImage2D(n.TEXTURE_2D,mt,C,W.width,W.height,0,H,J,W.data);w.generateMipmaps=!1}else dt?(pt&&e.texStorage2D(n.TEXTURE_2D,Zt,C,L.width,L.height),Et&&Q(w,L,H,J)):e.texImage2D(n.TEXTURE_2D,0,C,L.width,L.height,0,H,J,L.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){dt&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Zt,C,et[0].width,et[0].height,L.depth);for(let mt=0,ce=et.length;mt<ce;mt++)if(W=et[mt],w.format!==Hi)if(H!==null)if(dt){if(Et)if(w.layerUpdates.size>0){let Ht=ed(W.width,W.height,w.format,w.type);for(let Ct of w.layerUpdates){let oe=W.data.subarray(Ct*Ht/W.data.BYTES_PER_ELEMENT,(Ct+1)*Ht/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,Ct,W.width,W.height,1,H,oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,W.width,W.height,L.depth,H,W.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,C,W.width,W.height,L.depth,0,W.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,W.width,W.height,L.depth,H,J,W.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,C,W.width,W.height,L.depth,0,H,J,W.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{dt&&pt&&e.texStorage2D(n.TEXTURE_2D,Zt,C,et[0].width,et[0].height);for(let mt=0,ce=et.length;mt<ce;mt++)W=et[mt],w.format!==Hi?H!==null?dt?Et&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,W.width,W.height,H,W.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,C,W.width,W.height,0,W.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Et&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,W.width,W.height,H,J,W.data):e.texImage2D(n.TEXTURE_2D,mt,C,W.width,W.height,0,H,J,W.data)}else if(w.isDataArrayTexture)if(dt){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Zt,C,L.width,L.height,L.depth),Et)if(w.layerUpdates.size>0){let mt=ed(L.width,L.height,w.format,w.type);for(let ce of w.layerUpdates){let Ht=L.data.subarray(ce*mt/L.data.BYTES_PER_ELEMENT,(ce+1)*mt/L.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,L.width,L.height,1,H,J,Ht)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,H,J,L.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,C,L.width,L.height,L.depth,0,H,J,L.data);else if(w.isData3DTexture)dt?(pt&&e.texStorage3D(n.TEXTURE_3D,Zt,C,L.width,L.height,L.depth),Et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,H,J,L.data)):e.texImage3D(n.TEXTURE_3D,0,C,L.width,L.height,L.depth,0,H,J,L.data);else if(w.isFramebufferTexture){if(pt)if(dt)e.texStorage2D(n.TEXTURE_2D,Zt,C,L.width,L.height);else{let mt=L.width,ce=L.height;for(let Ht=0;Ht<Zt;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,C,mt,ce,0,H,J,null),mt>>=1,ce>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let mt=n.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),L.hasAttribute("drawable")||L.setAttribute("drawable",""),L.parentNode!==mt){mt.appendChild(L),u.add(w),mt.onpaint=oe=>{let Wt=oe.changedElements;for(let Kt of u)Wt.includes(Kt.image)&&(Kt.needsUpdate=!0)},mt.requestPaint();return}let ce;try{ce=mt.getElementImageDefaultSize(L)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;mt.requestPaint();return}let Ht=Math.ceil(ce.width),Ct=Math.ceil(ce.height);if(Ht===0||Ct===0)return;(pt||D.__width!==Ht||D.__height!==Ct)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ht,Ct,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=Ht,D.__height=Ct),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,L,{width:Ht,height:Ct}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(et.length>0){if(dt&&pt){let mt=Jt(et[0]);e.texStorage2D(n.TEXTURE_2D,Zt,C,mt.width,mt.height)}for(let mt=0,ce=et.length;mt<ce;mt++)W=et[mt],dt?Et&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,H,J,W):e.texImage2D(n.TEXTURE_2D,mt,C,H,J,W);w.generateMipmaps=!1}else if(dt){if(pt){let mt=Jt(L);e.texStorage2D(n.TEXTURE_2D,Zt,C,mt.width,mt.height)}Et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,H,J,L)}else e.texImage2D(n.TEXTURE_2D,0,C,H,J,L);E(w)&&w.mipmapsAutoUpdate===!0&&M(_t),Rt.__version=wt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function at(D,w,tt){if(w.image.length!==6)return;let _t=de(D,w),ft=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+tt);let wt=i.get(ft);if(ft.version!==wt.__version||_t===!0){e.activeTexture(n.TEXTURE0+tt);let Rt=ye.getPrimaries(ye.workingColorSpace),I=w.colorSpace===Es?null:ye.getPrimaries(w.colorSpace),L=w.colorSpace===Es||Rt===I?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let H=w.isCompressedTexture||w.image[0].isCompressedTexture,J=w.image[0]&&w.image[0].isDataTexture,C=[];for(let Ct=0;Ct<6;Ct++)!H&&!J?C[Ct]=y(w.image[Ct],!0,s.maxCubemapSize):C[Ct]=J?w.image[Ct].image:w.image[Ct],C[Ct]=Yt(w,C[Ct]);let W=C[0],et=r.convert(w.format,w.colorSpace),dt=r.convert(w.type),pt=v(w.internalFormat,et,dt,w.normalized,w.colorSpace),Et=w.isVideoTexture!==!0,Zt=wt.__version===void 0||_t===!0,mt=ft.dataReady,ce=S(w,W);ne(n.TEXTURE_CUBE_MAP,w);let Ht;if(w.isDepthTexture){if(pt=f(w.format===ss,w.type),Zt)if(Et)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,pt,W.width,W.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,pt,W.width,W.height,0,et,dt,null)}else if(H){Et&&Zt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ce,pt,W.width,W.height);for(let Ct=0;Ct<6;Ct++){Ht=C[Ct].mipmaps;for(let oe=0;oe<Ht.length;oe++){let Wt=Ht[oe];w.format!==Hi?et!==null?Et?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe,0,0,Wt.width,Wt.height,et,Wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe,pt,Wt.width,Wt.height,0,Wt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe,0,0,Wt.width,Wt.height,et,dt,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe,pt,Wt.width,Wt.height,0,et,dt,Wt.data)}}}else{if(Ht=w.mipmaps,Et&&Zt){Ht.length>0&&ce++;let Ct=Jt(C[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ce,pt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(J){Et?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,C[Ct].width,C[Ct].height,et,dt,C[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,pt,C[Ct].width,C[Ct].height,0,et,dt,C[Ct].data);for(let oe=0;oe<Ht.length;oe++){let Kt=Ht[oe].image[Ct].image;Et?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe+1,0,0,Kt.width,Kt.height,et,dt,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe+1,pt,Kt.width,Kt.height,0,et,dt,Kt.data)}}else{Et?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,et,dt,C[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,pt,et,dt,C[Ct]);for(let oe=0;oe<Ht.length;oe++){let Wt=Ht[oe];Et?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe+1,0,0,et,dt,Wt.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe+1,pt,et,dt,Wt.image[Ct])}}}E(w)&&w.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),wt.__version=ft.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function it(D,w,tt,_t,ft,wt){let Rt=r.convert(tt.format,tt.colorSpace),I=r.convert(tt.type),L=v(tt.internalFormat,Rt,I,tt.normalized,tt.colorSpace),H=i.get(w),J=i.get(tt);if(J.__renderTarget=w,!H.__hasExternalTextures){let C=Math.max(1,w.width>>wt),W=Math.max(1,w.height>>wt);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,wt,L,C,W,w.depth,0,Rt,I,null):e.texImage2D(ft,wt,L,C,W,0,Rt,I,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),bt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,ft,J.__webglTexture,0,fe(w)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,ft,J.__webglTexture,wt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(D,w,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,D),w.depthBuffer){let _t=w.depthTexture,ft=_t&&_t.isDepthTexture?_t.type:null,wt=f(w.stencilBuffer,ft),Rt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;bt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe(w),wt,w.width,w.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe(w),wt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,wt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,D)}else{let _t=w.textures;for(let ft=0;ft<_t.length;ft++){let wt=_t[ft],Rt=r.convert(wt.format,wt.colorSpace),I=r.convert(wt.type),L=v(wt.internalFormat,Rt,I,wt.normalized,wt.colorSpace);bt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe(w),L,w.width,w.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe(w),L,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,L,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function gt(D,w,tt){let _t=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=i.get(w.depthTexture);ft.__renderTarget=w;let wt=_t?w.depthTexture.image[0]:w.depthTexture.image;(!ft.__webglTexture||wt.width!==w.width||wt.height!==w.height)&&(wt.width=w.width,wt.height=w.height,w.depthTexture.needsUpdate=!0),_t?St(w.depthTexture,0):vt(w.depthTexture,0);let Rt=ft.__webglTexture,I=fe(w),L=_t?n.TEXTURE_CUBE_MAP_POSITIVE_X+tt:n.TEXTURE_2D,H=w.depthTexture.format===ss?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ki)bt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,L,Rt,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,H,L,Rt,0);else if(w.depthTexture.format===ss)bt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,L,Rt,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,H,L,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(D){let w=i.get(D),tt=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let _t=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),_t){let ft=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,_t.removeEventListener("dispose",ft)};_t.addEventListener("dispose",ft),w.__depthDisposeCallback=ft}w.__boundDepthTexture=_t}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(tt)for(let _t=0;_t<6;_t++)gt(w.__webglFramebuffer[_t],D,_t);else D.texture.mipmaps.length>0?gt(w.__webglFramebuffer[0],D,0):gt(w.__webglFramebuffer,D,0);else if(tt){w.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[_t]),w.__webglDepthbuffer[_t]===void 0)w.__webglDepthbuffer[_t]=n.createRenderbuffer(),Mt(w.__webglDepthbuffer[_t],D,!1);else{let ft=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=w.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,wt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Mt(w.__webglDepthbuffer,D,!1);else{let ft=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,wt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(D,w,tt){let _t=i.get(D);w!==void 0&&it(_t.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&At(D)}function Pt(D){let w=D.texture,tt=i.get(D),_t=i.get(w);D.addEventListener("dispose",z),P(D);let ft=D.textures,wt=D.isWebGLCubeRenderTarget===!0,Rt=ft.length>1;if(Rt||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=w.version,o.memory.textures++),wt){tt.__webglFramebuffer=[];for(let I=0;I<6;I++)if(w.mipmaps.length>0){tt.__webglFramebuffer[I]=[];for(let L=0;L<w.mipmaps.length;L++)tt.__webglFramebuffer[I][L]=n.createFramebuffer()}else tt.__webglFramebuffer[I]=n.createFramebuffer()}else{if(w.mipmaps.length>0){tt.__webglFramebuffer=[];for(let I=0;I<w.mipmaps.length;I++)tt.__webglFramebuffer[I]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let I=0,L=ft.length;I<L;I++){let H=i.get(ft[I]);H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&bt(D)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let I=0;I<ft.length;I++){let L=ft[I];tt.__webglColorRenderbuffer[I]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[I]);let H=r.convert(L.format,L.colorSpace),J=r.convert(L.type),C=v(L.internalFormat,H,J,L.normalized,L.colorSpace,D.isXRRenderTarget===!0),W=fe(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,W,C,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,tt.__webglColorRenderbuffer[I])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),Mt(tt.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(wt){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),ne(n.TEXTURE_CUBE_MAP,w);for(let I=0;I<6;I++)if(w.mipmaps.length>0)for(let L=0;L<w.mipmaps.length;L++)it(tt.__webglFramebuffer[I][L],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,L);else it(tt.__webglFramebuffer[I],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);E(w)?M(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let I=0,L=ft.length;I<L;I++){let H=ft[I],J=i.get(H),C=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(C=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(C,J.__webglTexture),ne(C,H),it(tt.__webglFramebuffer,D,H,n.COLOR_ATTACHMENT0+I,C,0),E(H)&&M(C)}e.unbindTexture()}else{let I=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(I=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,_t.__webglTexture),ne(I,w),w.mipmaps.length>0)for(let L=0;L<w.mipmaps.length;L++)it(tt.__webglFramebuffer[L],D,w,n.COLOR_ATTACHMENT0,I,L);else it(tt.__webglFramebuffer,D,w,n.COLOR_ATTACHMENT0,I,0);E(w)?M(I):w.mipmaps.length>0&&n.texParameteri(I,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&At(D)}function k(D){let w=D.textures;for(let tt=0,_t=w.length;tt<_t;tt++){let ft=w[tt];if(E(ft)&&ft.mipmapsAutoUpdate===!0){let wt=T(D),Rt=i.get(ft).__webglTexture;e.bindTexture(wt,Rt),M(wt),e.unbindTexture()}}}let ee=[];function jt(D){if(D.samples>0){if(bt(D)===!1){let w=D.textures,tt=D.width,_t=D.height,ft=n.COLOR_BUFFER_BIT,wt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(D),I=w.length>1;if(I)for(let H=0;H<w.length;H++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let H=0;H<w.length;H++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),I){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[H]);let J=i.get(w[H]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,J,0)}n.blitFramebuffer(0,0,tt,_t,0,0,tt,_t,ft,n.NEAREST),l===!0&&(ee.length=0,ee.push(n.COLOR_ATTACHMENT0+H),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ee.push(wt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),I)for(let H=0;H<w.length;H++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[H]);let J=i.get(w[H]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,J,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let w=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function fe(D){return Math.min(s.maxSamples,D.samples)}function bt(D){let w=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Le(D){let w=o.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function Yt(D,w){let tt=D.colorSpace,_t=D.format,ft=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||tt!==ma&&tt!==Es&&(ye.getTransfer(tt)===Ne?(_t!==Hi||ft!==ni)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",tt)),w}function Jt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=X,this.getTextureUnits=ct,this.setTextureUnits=ut,this.setTexture2D=vt,this.setTexture2DArray=xt,this.setTexture3D=It,this.setTextureCube=St,this.rebindTextures=Ut,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=it,this.useMultisampledRTT=bt,this.dispose=q}function j1(n,t){function e(i,s=Es){let r,o=ye.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===rh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===oh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Of)return n.BYTE;if(i===Bf)return n.SHORT;if(i===Co)return n.UNSIGNED_SHORT;if(i===sh)return n.INT;if(i===ki)return n.UNSIGNED_INT;if(i===$n)return n.FLOAT;if(i===yn)return n.HALF_FLOAT;if(i===Hf)return n.ALPHA;if(i===Gf)return n.RGB;if(i===Hi)return n.RGBA;if(i===Ki)return n.DEPTH_COMPONENT;if(i===ss)return n.DEPTH_STENCIL;if(i===ah)return n.RED;if(i===lh)return n.RED_INTEGER;if(i===sr)return n.RG;if(i===ch)return n.RG_INTEGER;if(i===hh)return n.RGBA_INTEGER;if(i===ja||i===Qa||i===tl||i===el)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===el)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uh||i===fh||i===dh||i===ph)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ph)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mh||i===gh||i===xh||i===_h||i===vh||i===nl||i===yh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===mh||i===gh)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===_h)return r.COMPRESSED_R11_EAC;if(i===vh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===nl)return r.COMPRESSED_RG11_EAC;if(i===yh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Mh||i===Sh||i===bh||i===Eh||i===wh||i===Th||i===Ah||i===Rh||i===Ch||i===Ih||i===Ph||i===Lh||i===Dh||i===Nh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Eh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Th)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ah)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ch)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ih)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ph)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nh)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uh||i===Fh||i===Oh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Uh)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bh||i===zh||i===il||i===kh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tb=`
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

}`,ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new En({vertexShader:Q1,fragmentShader:tb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fd=class extends ji{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null,_=typeof XRWebGLBinding<"u",p=new ud,x={},y=e.getContextAttributes(),E=null,M=null,T=[],v=[],f=new ht,S=null,P=null,R=new Xn;R.viewport=new Ge;let N=new Xn;N.viewport=new Ge;let z=[R,N],U=new nh,O=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let vt=T[st];return vt===void 0&&(vt=new mo,T[st]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(st){let vt=T[st];return vt===void 0&&(vt=new mo,T[st]=vt),vt.getGripSpace()},this.getHand=function(st){let vt=T[st];return vt===void 0&&(vt=new mo,T[st]=vt),vt.getHandSpace()};function V(st){let vt=v.indexOf(st.inputSource);if(vt===-1)return;let xt=T[vt];xt!==void 0&&(xt.update(st.inputSource,st.frame,c||o),xt.dispatchEvent({type:st.type,data:st.inputSource}))}function Y(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",Z);for(let st=0;st<T.length;st++){let vt=v[st];vt!==null&&(v[st]=null,T[st].disconnect(vt))}O=null,q=null,p.reset();for(let st in x)delete x[st];if(t.setRenderTarget(E),m=null,d=null,u=null,s=null,M=null,Tt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(f.width,f.height,!1),P!==null){let st=P.camera;st.fov=P.fov,st.zoom=P.zoom,st.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,i.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,i.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(f),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,It=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?ss:Ki,It=y.stencil?Ar:ki);let kt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ln(d.textureWidth,d.textureHeight,{format:Hi,type:ni,depthTexture:new ys(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new ln(m.framebufferWidth,m.framebufferHeight,{format:Hi,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(st){for(let vt=0;vt<st.removed.length;vt++){let xt=st.removed[vt],It=v.indexOf(xt);It>=0&&(v[It]=null,T[It].disconnect(xt))}for(let vt=0;vt<st.added.length;vt++){let xt=st.added[vt],It=v.indexOf(xt);if(It===-1){for(let kt=0;kt<T.length;kt++)if(kt>=v.length){v.push(xt),It=kt;break}else if(v[kt]===null){v[kt]=xt,It=kt;break}if(It===-1)break}let St=T[It];St&&St.connect(xt)}}function G(st,vt){vt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(vt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let vt=st.near,xt=st.far;p.texture!==null&&(p.depthNear>0&&(vt=p.depthNear),p.depthFar>0&&(xt=p.depthFar)),U.near=N.near=R.near=vt,U.far=N.far=R.far=xt,(O!==U.near||q!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,q=U.far),U.layers.mask=st.layers.mask|6,R.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let It=st.parent,St=U.cameras;G(U,It);for(let kt=0;kt<St.length;kt++)G(St[kt],It);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&st.isPerspectiveCamera&&(P={camera:st,fov:st.fov,zoom:st.zoom}),X(st,U,It)};function X(st,vt,xt){xt===null?st.matrix.copy(vt.matrixWorld):(st.matrix.copy(xt.matrixWorld),st.matrix.invert(),st.matrix.multiply(vt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(vt.projectionMatrix),st.projectionMatrixInverse.copy(vt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=fo*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(st){l=st,d!==null&&(d.fixedFoveation=st),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=st)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(st){return x[st]};let ct=null;function ut(st,vt){if(h=vt.getViewerPose(c||o),g=vt,h!==null){let xt=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let It=!1;xt.length!==U.cameras.length&&(U.cameras.length=0,It=!0);for(let zt=0;zt<xt.length;zt++){let ne=xt[zt],de=null;if(m!==null)de=m.getViewport(ne);else{let Q=u.getViewSubImage(d,ne);de=Q.viewport,zt===0&&(t.setRenderTargetTextures(M,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(M))}let F=z[zt];F===void 0&&(F=new Xn,F.layers.enable(zt),F.viewport=new Ge,z[zt]=F),F.matrix.fromArray(ne.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(ne.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(de.x,de.y,de.width,de.height),zt===0&&(U.matrix.copy(F.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),It===!0&&U.cameras.push(F)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let zt=u.getDepthInformation(xt[0]);zt&&zt.isValid&&zt.texture&&p.init(zt,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let zt=0;zt<xt.length;zt++){let ne=xt[zt].camera;if(ne){let de=x[ne];de||(de=new wa,x[ne]=de);let F=u.getCameraImage(ne);de.sourceTexture=F}}}}for(let xt=0;xt<T.length;xt++){let It=v[xt],St=T[xt];It!==null&&St!==void 0&&St.update(It,vt,c||o)}ct&&ct(st,vt),vt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:vt}),g=null}let Tt=new Ng;Tt.setAnimationLoop(ut),this.setAnimationLoop=function(st){ct=st},this.dispose=function(){}}},eb=new Ie,Wg=new ue;Wg.set(-1,0,0,0,1,0,0,0,1);function nb(n,t){function e(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function i(p,x){x.color.getRGB(p.fogColor.value,jf(n)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,y,E,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),u(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),d(p,x),x.isMeshPhysicalMaterial&&m(p,x,M)):x.isMeshMatcapMaterial?(r(p,x),g(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),_(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(o(p,x),x.isLineDashedMaterial&&a(p,x)):x.isPointsMaterial?l(p,x,y,E):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,e(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===vn&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,e(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===vn&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,e(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,e(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let y=t.get(x),E=y.envMap,M=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(eb.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Wg),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,p.aoMapTransform))}function o(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform))}function a(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,y,E){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*y,p.scale.value=E*.5,x.map&&(p.map.value=x.map,e(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function u(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function d(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function m(p,x,y){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===vn&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,x){x.matcap&&(p.matcap.value=x.matcap)}function _(p,x){let y=t.get(x).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ib(n,t,e,i){let s={},r={};function o(y,E){let M=E.program;i.uniformBlockBinding(y,M,s[y.id])}function a(y,E){let M=s[y.id];M===void 0&&(g(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",p));let T=E.program;i.updateUBOMapping(y,T);let v=t.render.frame;r[y.id]!==v&&(c(y),r[y.id]=v)}function l(y){let E=n.createBuffer(),M=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],M=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let v=0,f=M.length;v<f;v++){let S=M[v];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],v,P,T);else h(S,v,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,E,M,T){if(d(y,E,M,T)===!0){let v=y.__offset,f=y.value;if(Array.isArray(f)){let S=0;for(let P=0;P<f.length;P++){let R=f[P],N=_(R,!0);u(R,y.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,y.__data)}}function u(y,E,M){typeof y=="number"||typeof y=="boolean"?E[M]=y:y.isMatrix3?(E[M]=y.elements[0],E[M+1]=y.elements[1],E[M+2]=y.elements[2],E[M+3]=0,E[M+4]=y.elements[3],E[M+5]=y.elements[4],E[M+6]=y.elements[5],E[M+7]=0,E[M+8]=y.elements[6],E[M+9]=y.elements[7],E[M+10]=y.elements[8],E[M+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-M),M):y.toArray(E,M)}function d(y,E,M,T){let v=y.value,f=E+"_"+M;if(Array.isArray(v)){T[f]===void 0&&(T[f]=[]);let S=T[f],P=!1;for(let R=0;R<v.length;R++)m(v[R],S,R)===!0&&(P=!0);return P}return m(v,T,f)}function m(y,E,M){if(E[M]===void 0)return typeof y=="number"||typeof y=="boolean"?E[M]=y:ArrayBuffer.isView(y)?E[M]=y.slice():E[M]=y.clone(),!0;{let T=E[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return E[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let E=y.uniforms,M=0,T=16;for(let f=0,S=E.length;f<S;f++){let P=Array.isArray(E[f])?E[f]:[E[f]];for(let R=0,N=P.length;R<N;R++){let z=P[R],U=Array.isArray(z.value)?z.value:[z.value],O=Array.isArray(E[f])||Array.isArray(z.value),q=M;for(let Y=0,Z=U.length;Y<Z;Y++){let G=U[Y],X=_(G,O),ct=M%T,ut=ct%X.boundary,Tt=ct+ut;M+=ut,Tt!==0&&T-Tt<X.storage&&(M+=T-Tt),Y===0&&(q=M),M+=X.storage}let V=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new V((M-q)/Float32Array.BYTES_PER_ELEMENT),z.__offset=q}}let v=M%T;return v>0&&(M+=T-v),y.__size=M,y.__cache={},this}function _(y,E){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let E=y.target;E.removeEventListener("dispose",p),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var sb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rs=null;function rb(){return rs===null&&(rs=new Sa(sb,16,16,sr,yn),rs.name="DFG_LUT",rs.minFilter=qn,rs.magFilter=qn,rs.wrapS=Zi,rs.wrapT=Zi,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var Yh=class{constructor(t={}){let{canvas:e=eg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=ni}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=m,p=new Set([hh,ch,lh]),x=new Set([ni,ki,Co,Ar,rh,oh]),y=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,f=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,z=null,U=null,O=null,q=null;this._outputColorSpace=xn;let V=0,Y=0,Z=null,G=-1,X=null,ct=new Ge,ut=new Ge,Tt=null,st=new yt(0),vt=0,xt=e.width,It=e.height,St=1,kt=null,Qt=null,zt=new Ge(0,0,xt,It),ne=new Ge(0,0,xt,It),de=!1,F=new Ys,Q=new Nc,j=!1,at=!1,it=new Ie,Mt=new B,gt=new Ge,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function Pt(){return Z===null?St:1}let k=i;function ee(A,$){return e.getContext(A,$)}let jt,fe,bt,Le,Yt,Jt,D,w,tt,_t,ft,wt,Rt,I,L,H,J,C,W,et,dt,pt,Et;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),k===null){let $="webgl2";if(k=ee($,A),k===null)throw ee($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(A){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),se("WebGLRenderer: "+A.message),A}function Zt(){jt=new gS(k),jt.init(),dt=new j1(k,jt),fe=new rS(k,jt,t,dt),bt=new J1(k,jt),fe.reversedDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),U=k.createFramebuffer(),O=k.createFramebuffer(),q=k.createFramebuffer(),Le=new vS(k),Yt=new F1,Jt=new K1(k,jt,bt,Yt,fe,dt,Le),D=new mS(R),w=new _v(k),pt=new iS(k,w),tt=new xS(k,w,Le,pt),_t=new MS(k,tt,w,pt,Le),C=new yS(k,fe,Jt),L=new oS(Yt),ft=new U1(R,D,jt,fe,pt,L),wt=new nb(R,Yt),Rt=new B1,I=new W1(jt),J=new nS(R,D,bt,_t,g,l),H=new Z1(R,_t,fe),Et=new ib(k,Le,fe,bt),W=new sS(k,jt,Le),et=new _S(k,jt,Le),Le.programs=ft.programs,R.capabilities=fe,R.extensions=jt,R.properties=Yt,R.renderLists=Rt,R.shadowMap=H,R.state=bt,R.info=Le}_!==ni&&(P=new bS(_,e.width,e.height,a,s,r));let mt=new fd(R,k);this.xr=mt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=jt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=jt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(A){A===void 0||A===St||(St=A,this.setSize(xt,It,!1))},this.getSize=function(A){return A.set(xt,It)},this.setSize=function(A,$,lt=!0){if(mt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=A,It=$,e.width=Math.floor(A*St),e.height=Math.floor($*St),lt===!0&&(e.style.width=A+"px",e.style.height=$+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(xt*St,It*St).floor()},this.setDrawingBufferSize=function(A,$,lt){xt=A,It=$,St=lt,e.width=Math.floor(A*lt),e.height=Math.floor($*lt),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,$)},this.setEffects=function(A){if(_===ni){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let $=0;$<A.length;$++)if(A[$].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ct)},this.getViewport=function(A){return A.copy(zt)},this.setViewport=function(A,$,lt,nt){A.isVector4?zt.set(A.x,A.y,A.z,A.w):zt.set(A,$,lt,nt),bt.viewport(ct.copy(zt).multiplyScalar(Pt()).round())},this.getScissor=function(A){return A.copy(ne)},this.setScissor=function(A,$,lt,nt){A.isVector4?ne.set(A.x,A.y,A.z,A.w):ne.set(A,$,lt,nt),bt.scissor(ut.copy(ne).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(A){bt.setScissorTest(de=A)},this.setOpaqueSort=function(A){kt=A},this.setTransparentSort=function(A){Qt=A},this.getClearColor=function(A){return A.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(A=!0,$=!0,lt=!0){let nt=0;if(A){let rt=!1;if(Z!==null){let Lt=Z.texture.format;rt=p.has(Lt)}if(rt){let Lt=Z.texture.type,Xt=x.has(Lt),Dt=J.getClearColor(),Ot=J.getClearAlpha(),te=Dt.r,le=Dt.g,Ee=Dt.b;Xt?(y[0]=te,y[1]=le,y[2]=Ee,y[3]=Ot,k.clearBufferuiv(k.COLOR,0,y)):(E[0]=te,E[1]=le,E[2]=Ee,E[3]=Ot,k.clearBufferiv(k.COLOR,0,E))}else nt|=k.COLOR_BUFFER_BIT}$&&(nt|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(nt|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&k.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),P!==null&&P.dispose(),J.dispose(),Rt.dispose(),I.dispose(),Jt.dispose(),Yt.dispose(),D.dispose(),_t.dispose(),tt.dispose(),pt.dispose(),Et.dispose(),ft.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",rn),mt.removeEventListener("sessionend",pn),Nn.stop()};function ce(A){A.preventDefault(),_a("WebGLRenderer: Context Lost."),N=!0}function Ht(){_a("WebGLRenderer: Context Restored."),N=!1;let A=Le.autoReset,$=H.enabled,lt=H.autoUpdate,nt=H.needsUpdate,rt=H.type;Zt(),Le.autoReset=A,H.enabled=$,H.autoUpdate=lt,H.needsUpdate=nt,H.type=rt}function Ct(A){se("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function oe(A){let $=A.target;$.removeEventListener("dispose",oe),Wt($)}function Wt(A){Kt(A),Yt.remove(A)}function Kt(A){let $=Yt.get(A).programs;$!==void 0&&($.forEach(function(lt){ft.releaseProgram(lt)}),(A.isShaderMaterial||A.isNodeMaterial)&&ft.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,lt,nt,rt,Lt){$===null&&($=At);let Xt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Dt=zx(A,$,lt,nt,rt);bt.setMaterial(nt,Xt);let Ot=lt.index,te=1;if(nt.wireframe===!0){if(Ot=tt.getWireframeAttribute(lt),Ot===void 0)return;te=2}let le=lt.drawRange,Ee=lt.attributes.position,$t=le.start*te,ve=(le.start+le.count)*te;Lt!==null&&($t=Math.max($t,Lt.start*te),ve=Math.min(ve,(Lt.start+Lt.count)*te)),Ot!==null?($t=Math.max($t,0),ve=Math.min(ve,Ot.count)):Ee!=null&&($t=Math.max($t,0),ve=Math.min(ve,Ee.count));let on=ve-$t;if(on<0||on===1/0)return;pt.setup(rt,nt,Dt,lt,Ot);let qe,He=W;if(Ot!==null&&(qe=w.get(Ot),He=et,He.setIndex(qe)),rt.isMesh)nt.wireframe===!0?(bt.setLineWidth(nt.wireframeLinewidth*Pt()),He.setMode(k.LINES)):He.setMode(k.TRIANGLES);else if(rt.isLine){let Un=nt.linewidth;Un===void 0&&(Un=1),bt.setLineWidth(Un*Pt()),rt.isLineSegments?He.setMode(k.LINES):rt.isLineLoop?He.setMode(k.LINE_LOOP):He.setMode(k.LINE_STRIP)}else rt.isPoints?He.setMode(k.POINTS):rt.isSprite&&He.setMode(k.TRIANGLES);if(rt.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))He.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let Un=rt._multiDrawStarts,qt=rt._multiDrawCounts,Vn=rt._multiDrawCount,Fe=Ot?w.get(Ot).bytesPerElement:1,cr=Yt.get(nt).currentProgram.getUniforms();for(let Fn=0;Fn<Vn;Fn++)cr.setValue(k,"_gl_DrawID",Fn),He.render(Un[Fn]/Fe,qt[Fn])}else if(rt.isInstancedMesh)He.renderInstances($t,on,rt.count);else if(lt.isInstancedBufferGeometry){let Un=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,qt=Math.min(lt.instanceCount,Un);He.renderInstances($t,on,qt)}else He.render($t,on)};function Xe(A,$,lt,nt){z!==null&&A.isNodeMaterial&&z.setObject(nt,A),j===!0&&L.setState(A,lt,!1),A.transparent===!0&&A.side===Oe&&A.forceSinglePass===!1?(A.side=vn,A.needsUpdate=!0,jo(A,$,nt),A.side=er,A.needsUpdate=!0,jo(A,$,nt),A.side=Oe):jo(A,$,nt)}this.compile=function(A,$,lt=null){lt===null&&(lt=A),z!==null&&z.renderStart(A,$,lt),v=I.get(lt),v.init($),S.push(v),lt.traverseVisible(function(rt){rt.isLight&&rt.layers.test($.layers)&&(v.pushLight(rt),rt.castShadow&&v.pushShadow(rt))}),A!==lt&&A.traverseVisible(function(rt){rt.isLight&&rt.layers.test($.layers)&&(v.pushLight(rt),rt.castShadow&&v.pushShadow(rt))}),v.setupLights(),z!==null&&z.updateLights(v.state.lightsArray),at=this.localClippingEnabled,j=L.init(this.clippingPlanes,at),j===!0&&L.setGlobalState(this.clippingPlanes,$),z!==null&&H.render(v.state.shadowsArray,lt,$);let nt=new Set;return A.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Lt=rt.material;if(Lt)if(Array.isArray(Lt))for(let Xt=0;Xt<Lt.length;Xt++){let Dt=Lt[Xt];Xe(Dt,lt,$,rt),nt.add(Dt)}else Xe(Lt,lt,$,rt),nt.add(Lt)}),v=S.pop(),z!==null&&z.renderEnd(),nt},this.compileAsync=function(A,$,lt=null){let nt=this.compile(A,$,lt);return new Promise(rt=>{function Lt(){if(nt.forEach(function(Xt){let Ot=Yt.get(Xt).currentProgram;(Ot===void 0||Ot.isReady())&&nt.delete(Xt)}),nt.size===0){rt(A);return}setTimeout(Lt,10)}jt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let ke=null;function hn(A){ke&&ke(A)}function rn(){Nn.stop()}function pn(){Nn.start()}let Nn=new Ng;Nn.setAnimationLoop(hn),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(A){ke=A,mt.setAnimationLoop(A),A===null?Nn.stop():Nn.start()},mt.addEventListener("sessionstart",rn),mt.addEventListener("sessionend",pn),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(A,$);let lt=mt.enabled===!0&&mt.isPresenting===!0,nt=P!==null&&(Z===null||lt)&&P.begin(R,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera($),$=mt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,$,Z),v=I.get(A,S.length),v.init($),v.state.textureUnits=Jt.getTextureUnits(),S.push(v),it.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?Q.setFromArrayCamera($):F.setFromProjectionMatrix(it,Si,$.reversedDepth),at=this.localClippingEnabled,j=L.init(this.clippingPlanes,at),T=Rt.get(A,f.length),T.init(),f.push(T),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Xt=R.xr.getDepthSensingMesh();Xt!==null&&mn(Xt,$,-1/0,R.sortObjects)}mn(A,$,0,R.sortObjects),T.finish(),z!==null&&z.updateLights(v.state.lightsArray),R.sortObjects===!0&&T.sort(kt,Qt),Ut=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Ut&&J.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),j===!0&&L.beginShadows();let rt=v.state.shadowsArray;if(H.render(rt,A,$),j===!0&&L.endShadows(),(nt&&P.hasRenderPass())===!1){let Xt=T.opaque,Dt=T.transmissive;if(v.setupLights(),$.isArrayCamera){let Ot=$.cameras;if(Dt.length>0)for(let te=0,le=Ot.length;te<le;te++){let Ee=Ot[te];Gr(Xt,Dt,A,Ee)}Ut&&J.render(A);for(let te=0,le=Ot.length;te<le;te++){let Ee=Ot[te];Xi(T,A,Ee,Ee.viewport)}}else Dt.length>0&&Gr(Xt,Dt,A,$),Ut&&J.render(A),Xi(T,A,$)}Z!==null&&Y===0&&(Jt.updateMultisampleRenderTarget(Z),Jt.updateRenderTargetMipmap(Z)),nt&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,$),pt.resetDefaultState(),G=-1,X=null,S.pop(),S.length>0?(v=S[S.length-1],Jt.setTextureUnits(v.state.textureUnits),j===!0&&L.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,f.pop(),f.length>0?T=f[f.length-1]:T=null,z!==null&&z.renderEnd()};function mn(A,$,lt,nt){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)lt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){let Xt=$.isArrayCamera?Q:F;if(!A.frustumCulled||A.intersectsFrustum(Xt)){nt&&gt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(it);let Dt=_t.update(A),Ot=A.material;Ot.visible&&T.push(A,Dt,Ot,lt,gt.z,null,$)}}else if(A.isMesh||A.isLine||A.isPoints){let Xt=$.isArrayCamera?Q:F;if(!A.frustumCulled||A.intersectsFrustum(Xt)){let Dt=_t.update(A),Ot=A.material;if(nt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),gt.copy(A.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),gt.copy(Dt.boundingSphere.center)),gt.applyMatrix4(A.matrixWorld).applyMatrix4(it)),Array.isArray(Ot)){let te=Dt.groups;for(let le=0,Ee=te.length;le<Ee;le++){let $t=te[le],ve=Ot[$t.materialIndex];ve&&ve.visible&&T.push(A,Dt,ve,lt,gt.z,$t,$)}}else Ot.visible&&T.push(A,Dt,Ot,lt,gt.z,null,$)}}}let Lt=A.children;for(let Xt=0,Dt=Lt.length;Xt<Dt;Xt++)mn(Lt[Xt],$,lt,nt)}function Xi(A,$,lt,nt){let{opaque:rt,transmissive:Lt,transparent:Xt}=A;v.setupLightsView(lt),j===!0&&L.setGlobalState(R.clippingPlanes,lt),nt&&bt.viewport(ct.copy(nt)),rt.length>0&&Vr(rt,$,lt),Lt.length>0&&Vr(Lt,$,lt),Xt.length>0&&Vr(Xt,$,lt),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Gr(A,$,lt,nt){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[nt.id]===void 0){let $t=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[nt.id]=new ln(1,1,{generateMipmaps:!0,type:$t?yn:ni,minFilter:Tr,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let Lt=v.state.transmissionRenderTarget[nt.id],Xt=nt.viewport||ct;Lt.setSize(Xt.z*R.transmissionResolutionScale,Xt.w*R.transmissionResolutionScale);let Dt=R.getRenderTarget(),Ot=R.getActiveCubeFace(),te=R.getActiveMipmapLevel();R.setRenderTarget(Lt),R.getClearColor(st),vt=R.getClearAlpha(),vt<1&&R.setClearColor(16777215,.5),R.clear(),Ut&&J.render(lt);let le=R.toneMapping;R.toneMapping=is;let Ee=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),v.setupLightsView(nt),j===!0&&L.setGlobalState(R.clippingPlanes,nt),Vr(A,lt,nt),Jt.updateMultisampleRenderTarget(Lt),Jt.updateRenderTargetMipmap(Lt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ve=0,on=$.length;ve<on;ve++){let qe=$[ve],{object:He,geometry:Un,material:qt,group:Vn}=qe;if(qt.side===Oe&&He.layers.test(nt.layers)){let Fe=qt.side;qt.side=vn,qt.needsUpdate=!0,Ap(He,lt,nt,Un,qt,Vn),qt.side=Fe,qt.needsUpdate=!0,$t=!0}}$t===!0&&(Jt.updateMultisampleRenderTarget(Lt),Jt.updateRenderTargetMipmap(Lt))}R.setRenderTarget(Dt,Ot,te),R.setClearColor(st,vt),Ee!==void 0&&(nt.viewport=Ee),R.toneMapping=le}function Vr(A,$,lt){let nt=$.isScene===!0?$.overrideMaterial:null;for(let rt=0,Lt=A.length;rt<Lt;rt++){let Xt=A[rt],{object:Dt,geometry:Ot,group:te}=Xt,le=Xt.material;le.allowOverride===!0&&nt!==null&&(le=nt),Dt.layers.test(lt.layers)&&Ap(Dt,$,lt,Ot,le,te)}}function Ap(A,$,lt,nt,rt,Lt){z!==null&&rt.isNodeMaterial&&z.setObject(A,rt),A.onBeforeRender(R,$,lt,nt,rt,Lt),A.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),rt.onBeforeRender(R,$,lt,nt,A,Lt),rt.transparent===!0&&rt.side===Oe&&rt.forceSinglePass===!1?(rt.side=vn,rt.needsUpdate=!0,R.renderBufferDirect(lt,$,nt,rt,A,Lt),rt.side=er,rt.needsUpdate=!0,R.renderBufferDirect(lt,$,nt,rt,A,Lt),rt.side=Oe):R.renderBufferDirect(lt,$,nt,rt,A,Lt),A.onAfterRender(R,$,lt,nt,rt,Lt)}function Rp(A){let $=0;for(let lt of A)lt.texture!==null&&$++;return $}function jo(A,$,lt){$.isScene!==!0&&($=At);let nt=Yt.get(A),rt=v.state.lights,Lt=v.state.shadowsArray,Xt=rt.state.version,Dt=ft.getParameters(A,rt.state,Lt,$,lt,v.state.lightProbeGridArray),Ot=ft.getProgramCacheKey(Dt),te=nt.programs;nt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?$.environment:null,nt.fog=$.fog;let le=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;nt.envMap=D.get(A.envMap||nt.environment,le),nt.envMapRotation=nt.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,te===void 0&&(A.addEventListener("dispose",oe),te=new Map,nt.programs=te,nt.programVariants=new Map);let Ee=te.get(Ot);if(Ee!==void 0){if(nt.currentProgram===Ee&&nt.lightsStateVersion===Xt)return Ip(A,Dt),Ee}else Dt.uniforms=ft.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,lt,Dt),A.onBeforeCompile(Dt,R),Ee=ft.acquireProgram(Dt,Ot),te.set(Ot,Ee),nt.uniforms=Dt.uniforms;let $t=nt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&($t.clippingPlanes=L.uniform),Ip(A,Dt),nt.needsLights=Hx(A),nt.lightsStateVersion=Xt,nt.needsLights&&($t.ambientLightColor.value=rt.state.ambient,$t.sunLights.value=rt.state.sun,$t.sunLightShadows.value=rt.state.sunShadow,$t.directionalLights.value=rt.state.directional,$t.directionalLightShadows.value=rt.state.directionalShadow,$t.spotLights.value=rt.state.spot,$t.spotLightShadows.value=rt.state.spotShadow,$t.rectAreaLights.value=rt.state.rectArea,$t.ltc_1.value=rt.state.rectAreaLTC1,$t.ltc_2.value=rt.state.rectAreaLTC2,$t.pointLights.value=rt.state.point,$t.pointLightShadows.value=rt.state.pointShadow,$t.hemisphereLights.value=rt.state.hemi,$t.sunShadowMatrix.value=rt.state.sunShadowMatrix,$t.sunShadowCascade.value=rt.state.sunShadowCascade,$t.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,$t.spotLightMatrix.value=rt.state.spotLightMatrix,$t.spotLightMap.value=rt.state.spotLightMap,$t.pointShadowMatrix.value=rt.state.pointShadowMatrix),nt.numLightProbeGrids=Rp(v.state.lightProbeGridArray),nt.currentProgram=Ee,nt.uniformsList=null,Ee}function Bx(A,$,lt,nt,rt){let Lt=Yt.get(A),Xt=Lt.currentProgram.id+","+nt+","+rt,Dt=Lt.programVariants.get(Xt);return Dt===void 0?(Dt=jo(A,$,lt),Lt.programVariants.set(Xt,Dt)):(Lt.currentProgram=Dt,Lt.uniformsList=null,Lt.outputColorSpace=nt,Lt.toneMapping=rt),Dt}function Cp(A){if(A.uniformsList===null){let $=A.currentProgram.getUniforms();A.uniformsList=Po.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function Ip(A,$){let lt=Yt.get(A);lt.outputColorSpace=$.outputColorSpace,lt.batching=$.batching,lt.batchingColor=$.batchingColor,lt.instancing=$.instancing,lt.instancingColor=$.instancingColor,lt.instancingMorph=$.instancingMorph,lt.skinning=$.skinning,lt.morphTargets=$.morphTargets,lt.morphNormals=$.morphNormals,lt.morphColors=$.morphColors,lt.morphTargetsCount=$.morphTargetsCount,lt.numClippingPlanes=$.numClippingPlanes,lt.numIntersection=$.numClipIntersection,lt.vertexAlphas=$.vertexAlphas,lt.vertexTangents=$.vertexTangents,lt.toneMapping=$.toneMapping}function zx(A,$,lt,nt,rt){$.isScene!==!0&&($=At),Jt.resetTextureUnits();let Lt=$.fog,Xt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?$.environment:null,Dt=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ye.workingColorSpace,Ot=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,te=D.get(nt.envMap||Xt,Ot),le=nt.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Ee=!!lt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),$t=!!lt.morphAttributes.position,ve=!!lt.morphAttributes.normal,on=!!lt.morphAttributes.color,qe=is;nt.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(qe=R.toneMapping);let He=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Un=He!==void 0?He.length:0,qt=Yt.get(nt),Vn=v.state.lights;if(j===!0&&(at===!0||A!==X)){let Ze=A===X&&nt.id===G;L.setState(nt,A,Ze)}let Fe=!1,cr=!1;nt.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==Vn.state.version||rt.isBatchedMesh&&qt.batching===!1||!rt.isBatchedMesh&&qt.batching===!0||rt.isBatchedMesh&&qt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&qt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&qt.instancing===!1||!rt.isInstancedMesh&&qt.instancing===!0||rt.isSkinnedMesh&&qt.skinning===!1||!rt.isSkinnedMesh&&qt.skinning===!0||rt.isInstancedMesh&&qt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&qt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&qt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&qt.instancingMorph===!1&&rt.morphTexture!==null||qt.envMap!==te||nt.fog===!0&&qt.fog!==Lt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==L.numPlanes||qt.numIntersection!==L.numIntersection)||qt.vertexAlphas!==le||qt.vertexTangents!==Ee||qt.morphTargets!==$t||qt.morphNormals!==ve||qt.morphColors!==on||qt.morphTargetsCount!==Un||qt.numLightProbeGrids!==Rp(v.state.lightProbeGridArray)?Fe=!0:(qt.outputColorSpace!==Dt||qt.toneMapping!==qe)&&(cr=!0):(Fe=!0,qt.__version=nt.version);let Fn=qt.currentProgram;(Fe===!0||cr===!0)&&(Fn=cr===!0?Bx(nt,$,rt,Dt,qe):jo(nt,$,rt),z&&nt.isNodeMaterial&&z.onUpdateProgram(nt,Fn,qt));let Bl=!1,Hs=!1,hr=!1,Ce=Fn.getUniforms(),bn=qt.uniforms;if(bt.useProgram(Fn.program)&&(Bl=!0,Hs=!0,hr=!0),nt.id!==G&&(G=nt.id,Hs=!0),Bl||X!==A){bt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ce.setValue(k,"projectionMatrix",A.projectionMatrix),Ce.setValue(k,"viewMatrix",A.matrixWorldInverse);let gn=Ce.map.cameraPosition;gn!==void 0&&gn.setValue(k,Mt.setFromMatrixPosition(A.matrixWorld)),fe.logarithmicDepthBuffer&&Ce.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ce.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,Hs=!0,hr=!0)}if(qt.needsLights&&(Vn.state.sunShadowMap.length>0&&Ce.setValue(k,"sunShadowMap",Vn.state.sunShadowMap,Jt),Vn.state.directionalShadowMap.length>0&&Ce.setValue(k,"directionalShadowMap",Vn.state.directionalShadowMap,Jt),Vn.state.spotShadowMap.length>0&&Ce.setValue(k,"spotShadowMap",Vn.state.spotShadowMap,Jt),Vn.state.pointShadowMap.length>0&&Ce.setValue(k,"pointShadowMap",Vn.state.pointShadowMap,Jt)),rt.isSkinnedMesh){Ce.setOptional(k,rt,"bindMatrix"),Ce.setOptional(k,rt,"bindMatrixInverse");let Ze=rt.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Ce.setValue(k,"boneTexture",Ze.boneTexture,Jt))}rt.isBatchedMesh&&(Ce.setOptional(k,rt,"batchingTexture"),Ce.setValue(k,"batchingTexture",rt._matricesTexture,Jt),Ce.setOptional(k,rt,"batchingIdTexture"),Ce.setValue(k,"batchingIdTexture",rt._indirectTexture,Jt),Ce.setOptional(k,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Ce.setValue(k,"batchingColorTexture",rt._colorsTexture,Jt));let Di=lt.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&C.update(rt,lt,Fn),(Hs||qt.receiveShadow!==rt.receiveShadow)&&(qt.receiveShadow=rt.receiveShadow,Ce.setValue(k,"receiveShadow",rt.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&$.environment!==null&&(bn.envMapIntensity.value=$.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=rb()),Hs){if(Ce.setValue(k,"toneMappingExposure",R.toneMappingExposure),qt.needsLights&&kx(bn,hr),Lt&&nt.fog===!0&&wt.refreshFogUniforms(bn,Lt),wt.refreshMaterialUniforms(bn,nt,St,It,v.state.transmissionRenderTarget[A.id]),qt.needsLights&&qt.numLightProbeGrids>0){let Ze=M,gn=0;for(let qi of v.state.lightProbeGridArray)qi.texture!==null&&(Ze.textures[gn]=qi.texture,Ze.min[gn]=qi.boundingBox.min,Ze.max[gn]=qi.boundingBox.max,Ze.resolution[gn]=qi.resolution,Ze.intensity[gn]=qi.intensity,gn++);for(let qi in Ze)Ze[qi].length=gn;bn.probesSH.value=Ze.textures,bn.probesMin.value=Ze.min,bn.probesMax.value=Ze.max,bn.probesResolution.value=Ze.resolution,bn.probesIntensity.value=Ze.intensity}Po.upload(k,Cp(qt),bn,Jt)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Po.upload(k,Cp(qt),bn,Jt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ce.setValue(k,"center",rt.center),Ce.setValue(k,"modelViewMatrix",rt.modelViewMatrix),Ce.setValue(k,"normalMatrix",rt.normalMatrix),Ce.setValue(k,"modelMatrix",rt.matrixWorld),nt.uniformsGroups!==void 0){let Ze=nt.uniformsGroups;for(let gn=0,qi=Ze.length;gn<qi;gn++){let Lp=Ze[gn];Et.update(Lp,Fn),Et.bind(Lp,Fn)}}return Fn}function kx(A,$){A.ambientLightColor.needsUpdate=$,A.sunLights.needsUpdate=$,A.sunLightShadows.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function Hx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,$,lt){let nt=Yt.get(A);nt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Yt.get(A.texture).__webglTexture=$,Yt.get(A.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:lt,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,$){let lt=Yt.get(A);lt.__webglFramebuffer=$,lt.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(A,$=0,lt=0){Z=A,V=$,Y=lt;let nt=null,rt=!1,Lt=!1;if(A){let Dt=Yt.get(A);if(Dt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(k.FRAMEBUFFER,Dt.__webglFramebuffer),ct.copy(A.viewport),ut.copy(A.scissor),Tt=A.scissorTest,bt.viewport(ct),bt.scissor(ut),bt.setScissorTest(Tt),G=-1;return}else if(Dt.__webglFramebuffer===void 0)Jt.setupRenderTarget(A);else if(Dt.__hasExternalTextures)Jt.rebindTextures(A,Yt.get(A.texture).__webglTexture,Yt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let le=A.depthTexture;if(Dt.__boundDepthTexture!==le){if(le!==null&&Yt.has(le)&&(A.width!==le.image.width||A.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(A)}}let Ot=A.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Lt=!0);let te=Yt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(te[$])?nt=te[$][lt]:nt=te[$],rt=!0):A.samples>0&&Jt.useMultisampledRTT(A)===!1?nt=Yt.get(A).__webglMultisampledFramebuffer:Array.isArray(te)?nt=te[lt]:nt=te,ct.copy(A.viewport),ut.copy(A.scissor),Tt=A.scissorTest}else ct.copy(zt).multiplyScalar(St).round(),ut.copy(ne).multiplyScalar(St).round(),Tt=de;if(lt!==0&&(nt=U),bt.bindFramebuffer(k.FRAMEBUFFER,nt)&&bt.drawBuffers(A,nt),bt.viewport(ct),bt.scissor(ut),bt.setScissorTest(Tt),rt){let Dt=Yt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+$,Dt.__webglTexture,lt)}else if(Lt){let Dt=$;for(let Ot=0;Ot<A.textures.length;Ot++){let te=Yt.get(A.textures[Ot]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ot,te.__webglTexture,lt,Dt)}}else if(A!==null&&lt!==0){let Dt=Yt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Dt.__webglTexture,lt)}G=-1};function Pp(A){let $=Yt.get(A);return($.__readFormat!==A.format||$.__readType!==A.type)&&($.__readFormat=A.format,$.__readType=A.type,$.__formatReadable=fe.textureFormatReadable(A.format),$.__typeReadable=fe.textureTypeReadable(A.type)),$}this.readRenderTargetPixels=function(A,$,lt,nt,rt,Lt,Xt,Dt=0){if(!(A&&A.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ot=Ot[Xt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let te=bt.getBoundFramebuffer(k.READ_FRAMEBUFFER);bt.bindFramebuffer(k.READ_FRAMEBUFFER,Ot);try{let le=A.textures[Dt],Ee=le.format,$t=le.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Dt);let ve=Pp(le);if(ve.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-nt&&lt>=0&&lt<=A.height-rt&&k.readPixels($,lt,nt,rt,dt.convert(Ee),dt.convert($t),Lt)}finally{bt.bindFramebuffer(k.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(A,$,lt,nt,rt,Lt,Xt,Dt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ot=Ot[Xt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if($>=0&&$<=A.width-nt&&lt>=0&&lt<=A.height-rt){let te=bt.getBoundFramebuffer(k.READ_FRAMEBUFFER);bt.bindFramebuffer(k.READ_FRAMEBUFFER,Ot);let le=A.textures[Dt],Ee=le.format,$t=le.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Dt);let ve=Pp(le);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let on=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,on),k.bufferData(k.PIXEL_PACK_BUFFER,Lt.byteLength,k.STREAM_READ),k.readPixels($,lt,nt,rt,dt.convert(Ee),dt.convert($t),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(k.READ_FRAMEBUFFER,te);let qe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ig(k,qe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,on),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Lt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(on),k.deleteSync(qe),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,$=null,lt=0){let nt=Math.pow(2,-lt),rt=Math.floor(A.image.width*nt),Lt=Math.floor(A.image.height*nt),Xt=$!==null?$.x:0,Dt=$!==null?$.y:0;Jt.setTexture2D(A,0),bt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,lt,0,0,Xt,Dt,rt,Lt),bt.unbindTexture()},this.copyTextureToTexture=function(A,$,lt=null,nt=null,rt=0,Lt=0){let Xt,Dt,Ot,te,le,Ee,$t,ve,on,qe=A.isCompressedTexture?A.mipmaps[Lt]:A.image;if(lt!==null)Xt=lt.max.x-lt.min.x,Dt=lt.max.y-lt.min.y,Ot=lt.isBox3?lt.max.z-lt.min.z:1,te=lt.min.x,le=lt.min.y,Ee=lt.isBox3?lt.min.z:0;else{let Ce=Math.pow(2,-rt);Xt=Math.floor(A.width*Ce),Dt=Math.floor(A.height*Ce),A.isDataArrayTexture?Ot=qe.depth:A.isData3DTexture?Ot=Math.floor(qe.depth*Ce):Ot=1,te=0,le=0,Ee=0}nt!==null?($t=nt.x,ve=nt.y,on=nt.z):($t=0,ve=0,on=0);let He=dt.convert($.format),Un=dt.convert($.type),qt;$.isData3DTexture?(Jt.setTexture3D($,0),qt=k.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Jt.setTexture2DArray($,0),qt=k.TEXTURE_2D_ARRAY):(Jt.setTexture2D($,0),qt=k.TEXTURE_2D),bt.activeTexture(k.TEXTURE0),bt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,$.flipY),bt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),bt.pixelStorei(k.UNPACK_ALIGNMENT,$.unpackAlignment);let Vn=bt.getParameter(k.UNPACK_ROW_LENGTH),Fe=bt.getParameter(k.UNPACK_IMAGE_HEIGHT),cr=bt.getParameter(k.UNPACK_SKIP_PIXELS),Fn=bt.getParameter(k.UNPACK_SKIP_ROWS),Bl=bt.getParameter(k.UNPACK_SKIP_IMAGES);bt.pixelStorei(k.UNPACK_ROW_LENGTH,qe.width),bt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,qe.height),bt.pixelStorei(k.UNPACK_SKIP_PIXELS,te),bt.pixelStorei(k.UNPACK_SKIP_ROWS,le),bt.pixelStorei(k.UNPACK_SKIP_IMAGES,Ee);let Hs=A.isDataArrayTexture||A.isData3DTexture,hr=$.isDataArrayTexture||$.isData3DTexture;if(A.isDepthTexture){let Ce=Yt.get(A),bn=Yt.get($),Di=Yt.get(Ce.__renderTarget),Ze=Yt.get(bn.__renderTarget);bt.bindFramebuffer(k.READ_FRAMEBUFFER,Di.__webglFramebuffer),bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let gn=0;gn<Ot;gn++)Hs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yt.get(A).__webglTexture,rt,Ee+gn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yt.get($).__webglTexture,Lt,on+gn)),k.blitFramebuffer(te,le,te+Xt,le+Dt,$t,ve,$t+Xt,ve+Dt,k.DEPTH_BUFFER_BIT,k.NEAREST);bt.bindFramebuffer(k.READ_FRAMEBUFFER,null),bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(rt!==0||A.isRenderTargetTexture||Yt.has(A)){let Ce=Yt.get(A),bn=Yt.get($);bt.bindFramebuffer(k.READ_FRAMEBUFFER,O),bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,q);for(let Di=0;Di<Ot;Di++)Hs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ce.__webglTexture,rt,Ee+Di):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ce.__webglTexture,rt),hr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bn.__webglTexture,Lt,on+Di):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bn.__webglTexture,Lt),rt!==0?k.blitFramebuffer(te,le,te+Xt,le+Dt,$t,ve,$t+Xt,ve+Dt,k.COLOR_BUFFER_BIT,k.NEAREST):hr?k.copyTexSubImage3D(qt,Lt,$t,ve,on+Di,te,le,Xt,Dt):k.copyTexSubImage2D(qt,Lt,$t,ve,te,le,Xt,Dt);bt.bindFramebuffer(k.READ_FRAMEBUFFER,null),bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else hr?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(qt,Lt,$t,ve,on,Xt,Dt,Ot,He,Un,qe.data):$.isCompressedArrayTexture?k.compressedTexSubImage3D(qt,Lt,$t,ve,on,qe.width,qe.height,Ot,He,qe.data):k.texSubImage3D(qt,Lt,$t,ve,on,Xt,Dt,Ot,He,Un,qe):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Lt,$t,ve,Xt,Dt,He,Un,qe.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Lt,$t,ve,qe.width,qe.height,He,qe.data):k.texSubImage2D(k.TEXTURE_2D,Lt,$t,ve,Xt,Dt,He,Un,qe);bt.pixelStorei(k.UNPACK_ROW_LENGTH,Vn),bt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Fe),bt.pixelStorei(k.UNPACK_SKIP_PIXELS,cr),bt.pixelStorei(k.UNPACK_SKIP_ROWS,Fn),bt.pixelStorei(k.UNPACK_SKIP_IMAGES,Bl),Lt===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&k.generateMipmap(qt),bt.unbindTexture()},this.initRenderTarget=function(A){Yt.get(A).__webglFramebuffer===void 0&&Jt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Jt.setTextureCube(A,0):A.isData3DTexture?Jt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Jt.setTexture2DArray(A,0):Jt.setTexture2D(A,0),bt.unbindTexture()},this.resetState=function(){V=0,Y=0,Z=null,bt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var Ai={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var K=n=>document.querySelector(n),Nt=(n,t,e)=>Math.max(t,Math.min(e,n)),$e=(n,t,e)=>n+(t-n)*e,Ke=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),Bt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},dd=new Map;function Jh(n,t){let e=n+JSON.stringify(t||{});return dd.has(e)||dd.set(e,new ei({color:n,flatShading:!0,...t})),dd.get(e)}function fn(n,t,e,i,s=0,r=0,o=0,a){let l=new he(new _n(n,t,e),Jh(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function rr(n,t,e,i="#10141c",s="#ffffff"){let r=document.createElement("canvas");r.width=512,r.height=Math.round(512*e/t);let o=r.getContext("2d");o.fillStyle=i,o.fillRect(0,0,r.width,r.height),o.fillStyle="#3d8bff",o.fillRect(0,r.height-10,r.width,10);let a=r.height*.5;for(o.font=`700 ${a}px system-ui, sans-serif`;o.measureText(n).width>470;)o.font=`700 ${--a}px system-ui, sans-serif`;o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",o.fillText(n,256,r.height/2);let l=new es(r);return l.colorSpace=xn,new he(new fi(t,e),new Re({map:l}))}function Ln(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ii(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var pd=null;function As(){if(pd)return pd;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),pd=new es(n)}function Uo(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new pe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,m=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let m=n[d].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Xg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let m=[];for(let _=0;_<o[h].length;++_)m.push(o[h][_][d]);let g=Xg(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Xg(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?$n:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ye(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,m=h.count;d<m;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ob=new Float64Array(1),dA=new Int32Array(ob.buffer);var Qe={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}}},Kh={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},as=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"]],ab={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248}},lb={desert:"sand",highlands:"snow",volcano:"ash"};function Fo(n){let t=lb[n]||"rain",e=Qe[n],i=ab[t],s=e.dim?.6:1,r=(o,a)=>new yt(o).lerp(new yt(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new yt(o).lerp(new yt(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new yt(e.ground).lerp(new yt(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:!1,starsWere:e.stars}}function gd(n){let t=/^tour-(\d{1,2})(m?)(s?)$/.exec(n),e=as[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:!!t[3],base:`tour-${t[1]}`};let i=/^\d{4}-/.test(n)&&n<"2027-01-01",s=Ln(ii(n))(),r=Object.keys(Qe).slice(0,i?3:void 0),o=r[Math.floor(s*r.length)],a=Ln(ii(n+"name")),[l,c]=Qe[o].names,h=g=>g[Math.floor(a()*g.length)],u=`${h(l)} ${h(c)}`,d=Object.keys(Kh),m=i?"classic":d[Math.floor(a()*d.length)];return{name:u,place:o,layout:m,old:i,mirror:!1,storm:!i&&a()<.2,base:n}}function Me(n){return Uo(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new yt(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h.set([l.r,l.g,l.b],u*3);return a.setAttribute("color",new Ye(h,3)),a}))}var xe=(n,t,e,i=7)=>new Ti(n,t,e,i),dn=(n,t,e=8)=>new Ks(n,t,e),re=(n,t,e)=>new _n(n,t,e),mi=(n,t=0)=>new ns(n,t),md=(n,t)=>{let e=new Qn(n,10,5);return e.scale(1,t/n*2,1),e},cb=(n,t,e,i)=>{let s=new Ks(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},hb=(n,t,e)=>{let i=new jn([new ht(-n/2,0),new ht(n/2,0),new ht(0,t)]),s=new Ms(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},ub=()=>{let n=new jn([new ht(-2.1,0),new ht(.2,0),new ht(.2,5.6)]),t=new Ms(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},ls=new Re({vertexColors:!0}),Rs=n=>{let t=Me(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},jh={woods:()=>[Me([[xe(.3,.45,2),7030572,0,1],[dn(2.7,3.6),2256956,0,3.3],[dn(2.1,3.2),2918471,0,4.9],[dn(1.4,2.6),4629589,0,6.4]]),Me([[xe(.28,.4,2.6),7030572,0,1.3],[new ns(2.1,0),6989882,0,3.9],[new ns(1.5,0),9223234,1.1,4.8],[new ns(1.3,0),5216828,-1.2,3.4]]),Me([[new Kn(1.5),9147012,0,.6]])],desert:()=>[Me([[xe(.55,.65,5,8),4160850,0,2.5],[new Qn(.55,8,4),4160850,0,5],[xe(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[xe(.36,.36,1.8),4951388,1.6,3.2],[new Qn(.36,7,4),4951388,1.6,4.1],[xe(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[xe(.33,.33,1.3),4951388,-1.35,3.8]]),Me([[xe(1.9,2.4,3.2,7),11558975,0,1.6],[xe(1.4,1.75,2.2,7),12875082,.2,4.2],[xe(1.1,1.3,.7,7),9324084,.2,5.6]]),Me([[new Kn(1.6),11888703,0,.5],[new Kn(.8),13206614,1.7,.2]])],highlands:()=>[Me([[xe(.25,.35,1.4),5917252,0,.7],[dn(2.2,4.2,7),3036240,0,3],[dn(1.6,3.2,7),3893344,0,4.9],[dn(.95,2,7),15922943,0,6.2]]),Me([[dn(2.6,4.6,5),7831708,0,2.3],[dn(1.15,2,5),16054271,0,3.75]]),Me([[new Kn(1.7),9410476,0,.6],[new Kn(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([xe(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([cb(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[Me([...n,...t,[mi(.26),7031340,e(6)-.3,7.45,.2],[mi(.26),7031340,e(6)+.15,7.4,-.25]]),Me([[mi(1.3,1),5085768,0,.7],[mi(1,1),7189070,1.1,.5],[mi(.3),16740241,.3,1.9,.5],[mi(.26),16765788,1.3,1.4,.3],[mi(.26),16740241,-.6,1.5,-.6]]),Me([[new Kn(1.4),13218956,0,.4],[new Kn(.8),14469538,1.4,.1]])]},city:()=>[Me([[re(1.8,.8,1.8),5857656,0,.4],[xe(.16,.2,2.4,6),5522236,0,1.9],[mi(1.35,1),4164188,0,3.8],[mi(.9,1),5217644,.8,4.5]]),Me([[xe(.12,.16,6,6),3817560,0,3],[re(.5,3.2,1.5),1448492,0,5.2]]),Me([[re(3.2,1.1,1.3),5660280,0,.5],[re(3.4,.2,1.5),8094882,0,1.1]]),Rs([[re(.6,2.7,.12),16727972,0,5.2,.55],[re(.6,2.7,.12),3135743,0,5.2,-.55],[re(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[Me([[xe(.26,.42,2.8,6),5980216,0,1.4],[mi(1.9,1),15967936,0,3.9],[mi(1.4,1),16368597,1.4,4.3,.4],[mi(1.35,1),15239854,-1.4,3.6,-.3],[mi(1.1,1),16504803,.1,5.2,-.5]]),Me([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[xe(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[dn(.55,1.5,4),9420894,t*1.2,i,e],[dn(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),Me([[re(1,.3,1),10133664,0,.15],[xe(.2,.26,1.1,6),9080976,0,.8],[re(.8,.16,.8),10133664,0,1.4],[re(.14,.5,.14),9080976,.27,1.7,.27],[re(.14,.5,.14),9080976,-.27,1.7,.27],[re(.14,.5,.14),9080976,.27,1.7,-.27],[re(.14,.5,.14),9080976,-.27,1.7,-.27],[dn(.85,.5,4),8225924,0,2.2]]),null,Rs([[re(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[Me([[xe(.16,.4,4.6,6),2826790,0,2.3],[xe(.07,.14,2,5),3484206,.75,3.5,0,-.9],[xe(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[xe(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),Me([[xe(.85,.95,4.6,6),4866896,0,2.3],[xe(.75,.85,3.3,6),3946050,1.35,1.6,.4],[xe(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[xe(.65,.75,1.6,6),4537930,.4,.8,1.4]]),Me([[new Kn(1.5),3813432,0,.5],[new Kn(.75),4865092,1.6,.2]]),null,Rs([[md(2.5,.14),16734740,.3,.02],[md(1.5,.2),16752688,.5,.03]])]},Qh={woods:()=>({solid:Me([[xe(2.1,3.3,13,8),15327954,0,6.5],[xe(2.5,2.5,.5,8),8016440,0,12.8],[dn(2.6,3,8),10829871,0,14.6],[re(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[re(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[re(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:Me([[xe(3.4,5,10,8),11031866,0,5],[xe(2.2,3,6,8),12875082,0,13],[new Kn(4.2),11558975,.4,19],[xe(4.6,6,8,9),12083778,11,4,-3],[xe(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:Me([[re(9,4,7),8015412,0,2],[re(9.2,.5,7.2),6109734,0,4.1],[hb(10.4,3.6,8.6),15922943,0,4.3],[re(1.1,3.4,1.1),7171964,2.8,7,-1],[re(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:Rs([[re(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[re(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:Me([[xe(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[xe(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[xe(2.3,2.3,.4,12),3095116,0,18.4],[dn(1.7,1.7,12),13184820,0,21.4]]),glow:Rs([[xe(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:Me([[new di(13,.35,6,40),8423592,0,17],[re(1,19,1),5857656,-4,8.6,1.6,-.42],[re(1,19,1),5857656,4,8.6,1.6,.42],[re(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[re(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:Rs([[new di(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[re(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:Me([[re(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[re(t,2.4,t),n%2?15852752:15325376,0,e],[dn(t*1.06,1.3,4),4020840,0,e+1.75],[re(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[xe(.1,.16,3,5),14066748,0,18]]),glow:Rs([0,1,2,3].map(n=>[re(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:Me([[dn(4.6,22,6),3090224,0,10.5],[dn(3.4,14,6),3879484,5.6,6.6,1.5],[dn(2.8,10,6),2761258,-4.6,4.6,2]]),glow:Rs([[md(7.4,.3),16734740,.6,.1,.6],[re(.34,7,.3),16742946,.7,5,3.05,.12],[re(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36})},qg=()=>Me([[re(1.6,.7,4.6),16250094,0,.3],[re(1.7,.2,4.7),3108804,0,.62],[xe(.07,.09,6.4,5),9071176,0,3.8,.3],[ub(),16777215,0,1]]);function Yg(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=Ln(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new es(n);r.wrapS=r.wrapT=qs,r.colorSpace=xn;let o=Object.assign(new ei({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let u=new _n(l,c+24,h),d=u.attributes.uv,m=u.attributes.normal;for(let _=0;_<d.count;_++)d.setXY(_,m.getY(_)?.01:d.getX(_)*l/16,m.getY(_)?.01:d.getY(_)*(c+24)/32);u.translate(0,c/2-12,0);let g=_=>Rs([[re(l+.5,.35,.3),_,0,c-.6,h/2+.1],[re(l+.5,.35,.3),_,0,c-.6,-h/2-.1],[re(.3,.35,h+.5),_,l/2+.1,c-.6],[re(.3,.35,h+.5),_,-l/2-.1,c-.6],[re(.4,c*.55,.4),_,l/2+.05,c*.7,h/2+.05]]);return{geo:u,material:o,frames:[16727972,3135743,16763210].map(g)}})}var ae=8,Tn=2,Oo=B,xd=200,wn=(n,t)=>n.bank*Nt(t,-ae-1,ae+1),$g=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function fb(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=Ln(7),s=o=>(o+ae)/(ae*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let u=0;u<5;u++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new es(t);return r.wrapS=r.wrapT=qs,r.colorSpace=xn,r}var Cs=fb(),Bo=new ti({color:14673132,metalness:.8,roughness:.38,side:Oe}),si=new ei({vertexColors:!0,flatShading:!0}),Zg=new Re({color:new yt(16767392).multiplyScalar(2.4)});function _d(n,t){let e=new De,i=_=>Object.assign(_,{userData:{own:!0}}),s=new Qn(760,32,40),r=[],o=new yt,[a,l,c]=n.sky.map(_=>new yt(_)),h=s.attributes.position;for(let _=0;_<h.count;_++){let p=h.getY(_);p<110?o.lerpColors(c,l,Nt(p/110,0,1)):o.lerpColors(l,a,Nt((p-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Vt(r,3)),e.add(new he(s,i(new Re({vertexColors:!0,side:vn,fog:!1,depthWrite:!1,toneMapped:!0}))));let u=new Oo(190,115,600),d=new zi(i(new wi({map:As(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.stars?.3:.75,blending:zn,depthWrite:!1})));d.position.copy(u),d.scale.set(420,300,1),e.add(d);let m=new he(new Js(30,32),i(new Re({color:new yt(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));m.position.copy(u),m.lookAt(0,0,0),n.storm||e.add(m);for(let _=0;_<12;_++){let p=_/12*Math.PI*2+t()*.3,x=560,y=90+t()*150,E=new zi(i(new wi({map:As(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));E.position.set(Math.sin(p)*x,y,Math.cos(p)*x),E.scale.set(160+t()*180,18+t()*30,1),e.add(E)}if(n.stars){let _=[];for(let y=0;y<260;y++){let E=t()*Math.PI*2,M=.25+t()*1.2,T=740;_.push(Math.sin(E)*Math.cos(M)*T,Math.sin(M)*T,Math.cos(E)*Math.cos(M)*T)}let p=new pe;p.setAttribute("position",new Vt(_,3));let x=new Zs(p,i(new vs({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.peak){let{x:_,r:p,h:x,color:y,top:E,glow:M}=n.peak,T=.72,v=R=>new yt(R).lerp(c,M?.14:.32),f=(R,N,z,U,O,q=1)=>{let V=new he(new Ti(N,R,U-z,18,1,!0),i(new Re({color:M&&q>1?new yt(O).multiplyScalar(q):v(O),fog:!1})));V.position.set(_,(z+U)/2-45,590),e.add(V)},S=M?26:8,P=R=>p+(S-p)*(1-(1-R)**1.7);for(let R=0;R<6;R++)f(P(R/6),P((R+1)/6),x*R/6,x*(R+1)/6,!M&&(R+1)/6>T?E:y);if(M){f(S-1,S-5,x-1,x+3,E,2.4);let R=new zi(i(new wi({map:As(),color:E,fog:!1,transparent:!0,opacity:.55,blending:zn,depthWrite:!1})));R.position.set(_,x-30,560),R.scale.set(230,170,1),e.add(R)}}function g(_,p,x,y){let E=[],M=[],T=[],v=[],S=(U,O,q,V)=>{E.push(Math.sin(U)*q,O,Math.cos(U)*q),M.push(V.r,V.g,V.b)};for(let U=0;U<84;U++){let O=U/84*Math.PI*2,q=O+Math.PI*2/84*(.7+t()*.3),V=p*(.3+t()**2*.7)-25;S(O,-70,_,y),S(q,-70,_,y),S(q,V,_,x),S(O,-70,_,y),S(q,V,_,x),S(O,V,_,x);for(let Y=0;Y<9;Y++){let Z=O+(q-O)*(.12+t()*.76),G=-20+t()*(V+14);if(G>V-5)continue;T.push(Math.sin(Z)*(_-3),G,Math.cos(Z)*(_-3));let X=new yt(t()<.7?16765066:t()<.5?8378623:16748496);v.push(X.r,X.g,X.b)}}let P=new pe;P.setAttribute("position",new Vt(E,3)),P.setAttribute("color",new Vt(M,3));let R=new he(P,i(new Re({vertexColors:!0,fog:!1,side:Oe})));R.frustumCulled=!1,e.add(R);let N=new pe;N.setAttribute("position",new Vt(T,3)),N.setAttribute("color",new Vt(v,3));let z=new Zs(N,i(new vs({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));z.frustumCulled=!1,e.add(z)}return n.hills.forEach((_,p)=>{let x=660-p*55,y=96,E=[],M=[],T=new yt(_).lerp(c,[.5,.28,.08][p]),v=n.patchName==="ice"?new yt(16180978).lerp(c,[.35,.2,.05][p]):null,f=(n.tall||[150,100,55])[p],S=[];if(n.skyline)return g(x,f,T,T.clone().lerp(c,.3));for(let N=0;N<y;N++)S.push((N%2?.35+t()*.3:.65+t()*.35)*f*(.75+.25*Math.sin(N*.37+p*2)));for(let N=0;N<y;N++){let z=N/y*Math.PI*2,U=(N+1)/y*Math.PI*2,O=S[N],q=S[(N+1)%y],V=(ct,ut)=>[Math.sin(ct)*x,ut,Math.cos(ct)*x],Y=(ct,ut)=>ct.forEach((Tt,st)=>{E.push(...Tt),M.push(ut[st].r,ut[st].g,ut[st].b)}),Z=T.clone().lerp(c,.35);Y([V(z,-70),V(U,-70),V(U,q-25)],[Z,Z,T]),Y([V(z,-70),V(U,q-25),V(z,O-25)],[Z,T,T]);let G=S[(N+y-1)%y],X=U-z;if(v&&O>f*.62&&O>=G&&O>=q){let ct=(ut,Tt)=>[Math.sin(ut)*(x-2),Tt,Math.cos(ut)*(x-2)];Y([ct(z,O-25),ct(z-X*.55,O+(G-O)*.55-25),ct(z+X*.55,O+(q-O)*.55-25)],[v,v,v])}}let P=new pe;P.setAttribute("position",new Vt(E,3)),P.setAttribute("color",new Vt(M,3));let R=new he(P,i(new Re({vertexColors:!0,fog:!1,side:Oe})));R.frustumCulled=!1,e.add(R)}),e}function db(n,t){n.updateMatrixWorld(!0);let e=[],i=o=>{o.userData.moving||o.userData.keep||(o.isMesh&&!o.isInstancedMesh&&o.material.isMeshLambertMaterial&&!o.material.map&&!o.material.vertexColors&&e.push(o),o.children.forEach(i))};i(n);let s=new Map,r=new B;for(let o of e){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.deleteAttribute("uv"),a.applyMatrix4(o.matrixWorld);let l=o.material.color,c=a.attributes.position.count,h=new Float32Array(c*3);for(let d=0;d<c;d++)h.set([l.r,l.g,l.b],d*3);a.setAttribute("color",new Ye(h,3));let u=t(r.setFromMatrixPosition(o.matrixWorld).z);s.has(u)||s.set(u,[]),s.get(u).push(a),o.geometry.dispose(),o.removeFromParent()}for(let[o,a]of s){let l=new he(Uo(a),si);l.castShadow=!0,o.add(l),a.forEach(c=>c.dispose())}}function vd(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==Cs&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function Jg(n,t){let e=[new Oo(0,0,-60),new Oo(0,0,0),new Oo(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Nt(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Nt(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}var Kg=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},jg=391;function Qg(n){let{base:t,layout:e,mirror:i}=gd(n),s=Ln(ii(t));for(let r=0;r<jg;r++)s();return Kg(Jg(s,Kh[e]),i)}function t0(n,t,e){vd(n,e);let i=new De,s=new De;i.add(s),n.add(i);let r=new Map,o=(I,L=i)=>{let H=(L===s?"x":"w")+Math.floor(I/xd);if(!r.has(H)){let J=new De;J.userData.z=(Math.floor(I/xd)+.5)*xd,L.add(J),r.set(H,J)}return r.get(H)},{name:a,place:l,layout:c,old:h,mirror:u,storm:d,base:m}=gd(t),g=d?Fo(l):Qe[l],_=Kh[c],p=Ln(ii(m)),x=Ln(ii(m+"scenery")),y=Ln(ii(m+"features"));for(let I=0;I<jg;I++)p();let E=_d(g,x);n.add(E),n.fog=new gr(g.fog,g.haze||.0023);let M=Kg(Jg(p,_),u),T=new bo(M,!1,"centripetal"),v=Math.floor(T.getLength()/Tn),f=[];for(let I=0;I<=v;I++){let L=I/v,H=T.getPointAt(L),J=T.getTangentAt(L).setY(0).normalize();f.push({pos:H,t:J,r:new Oo(J.z,0,-J.x),patch:!1,lift:0,curve:0,bank:0})}for(let I=3;I<v-3;I++)f[I].curve=Ke(Math.atan2(f[I-3].t.x,f[I-3].t.z),Math.atan2(f[I+3].t.x,f[I+3].t.z))/(6*Tn);let S=24,P=v-40,R=P-S,N=I=>Math.floor(S+R*I);for(let I=0;I<6;I++){let L=N(.08+I*.15+p()*.05);for(let H=L;H<L+30;H++)f[H]&&(f[H].patch=!0)}for(let I=0;I<_.ramps;I++){let L=N(.14+I*.9/_.ramps+p()*.03);for(let H=0;H<8;H++)f[L+H].lift=2.6*(H+1)/8}f.forEach(I=>I.y=I.pos.y+I.lift);let z=[1,2,3,4].map(I=>N(I/5)+10),U=[];for(let I=0;I<60&&!h&&U.length<_.tunnels;I++){let L=N(.07+y()*.8),H=L+34+Math.floor(y()*26);if(!(H>P-40||z.some(J=>J>L-10&&J<H+10)||U.some(J=>L<J.b+70&&H>J.a-70))&&!f.slice(L-14,H+20).some(J=>J.lift||Math.abs(J.curve)>.02)){U.push({a:L,b:H});for(let J=L;J<=H;J++)f[J].tunnel=!0}}let O=(I,L=0)=>U.some(H=>I>H.a-L&&I<H.b+L),q=[];if(g.river)for(let I=0;I<4;I++){let L=N(.03+I*.24+y()*.05);q.push({from:L,to:Math.min(v-4,L+70+Math.floor(y()*70)),side:y()<.5?1:-1})}let V=(I,L,H)=>H>12&&H<24&&q.some(J=>J.side===L&&I>J.from-3&&I<J.to+3),Y=(I,L)=>I.map((H,J)=>{let C=0,W=0;for(let et=Math.max(0,J-L);et<=Math.min(v,J+L);et++)C+=I[et],W++;return C/W}),Z=Y(f.map(I=>I.curve),8).map((I,L)=>f.slice(Math.max(0,L-6),L+12).some(H=>H.lift)||L<S+10?0:Nt(-I*6.5,-.12,.12));Y(Z,5).forEach((I,L)=>f[L].bank=I);let G=(I,L,H,J,C,W,et,dt=!0,pt=0,Et=v)=>{let Zt=[],mt=[],ce=[],Ht=new yt,Ct=et===Cs;for(let Kt=pt;Kt<Et;Kt++){let Xe=f[Kt],ke=f[Kt+1],hn=(mn,Xi,Gr)=>[mn.pos.x+mn.r.x*Xi,(W&&!(ke.lift<Xe.lift)?mn.y:mn.pos.y)+wn(mn,Xi)+Gr,mn.pos.z+mn.r.z*Xi],rn=[hn(Xe,I,H),hn(Xe,L,J),hn(ke,L,J),hn(Xe,I,H),hn(ke,L,J),hn(ke,I,H)];Ht.set(C(Kt));for(let mn of rn)Zt.push(...mn),mt.push(Ht.r,Ht.g,Ht.b);let pn=Kt*Tn/(ae*2),Nn=(Kt+1)*Tn/(ae*2);ce.push(0,pn,1,pn,1,Nn,0,pn,1,Nn,0,Nn)}let oe=new pe;oe.setAttribute("position",new Vt(Zt,3)),oe.setAttribute("color",new Vt(mt,3)),oe.setAttribute("uv",new Vt(ce,2)),oe.computeVertexNormals();let Wt=new he(oe,et?.isMaterial?et:Object.assign(new ei({vertexColors:!0,side:Oe,map:Ct?Cs:null}),{userData:{own:!Ct}}));Ct&&(Wt.material.userData.own=!0),Wt.receiveShadow=dt,Wt.frustumCulled=!1,i.add(Wt)},X=g.storm==="rain"?Object.assign(new ti({vertexColors:!0,side:Oe,map:Cs,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,ct=I=>X?new yt(I).multiplyScalar(.62):I;G(ae,-ae,0,0,I=>ct(f[I].lift?4033535:f[I].patch?g.patch:g.road),!0,X||Cs),G(.16,-.16,.03,.03,I=>I%6<3&&!f[I].patch&&!f[I].lift?16774872:f[I].patch?g.patch:g.road,!0);for(let I of[-1,1]){let L=(J,C,W,et,dt,pt=!0)=>I>0?G(C,J,et,W,dt,pt):G(-J,-C,W,et,dt,pt);L(ae-.5,ae-.2,.035,.035,J=>f[J].patch?g.patch:15922423);let H=J=>J%2?16250094:14689836;L(ae-.05,ae+.2,.02,.18,H),L(ae+.2,ae+.62,.18,.18,H),L(ae+.62,ae+.82,.18,0,H),L(ae+.82,ae+1.3,-.02,-.02,()=>3948359),L(ae+1.3,26,-.05,-3,()=>g.ground,!1),L(26,80,-3,-28,()=>g.ground,!1),L(80,130,-28,-52,()=>g.ground,!1);for(let[J,C]of[[.42,.62],[.74,.94]])G(I*(ae+.98),I*(ae+.98),J,C,()=>16777215,!0,Bo,!1)}let ut=g.sea&&Object.assign(new Mr({color:g.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),Tt=new he(new fi(6e3,6e3),ut||Jh(g.ground));Tt.rotation.x=-Math.PI/2,Tt.position.set(0,g.sea?g.sea.y:-58,1200),Tt.userData.keep=!0,i.add(Tt);let st=I=>Object.assign(new Re({color:new yt(g.river.color).multiplyScalar(g.river.glow*I),side:Oe}),{userData:{own:!0}});for(let{from:I,to:L,side:H}of q){let J=C=>-.05-(C-ae-1.3)/16.7*2.95;G(H*14.5,H*21.5,J(14.5)+.06,J(21.5)+.06,()=>16777215,!1,st(.55),!1,I,L),G(H*16,H*20,J(16)+.1,J(20)+.1,()=>16777215,!1,st(1),!1,I,L)}for(let{a:I,b:L}of U){for(let Wt of[-1,1])G(Wt*(ae+.8),Wt*10.6,.01,.01,()=>4870504,!1,null,!0,I,L);let H=12,J=[],C=[],W=new yt,et=(Wt,Kt,Xe,ke,hn,rn=0)=>{let pn=f[Wt],Nn=Kt/H*Math.PI,mn=Math.cos(Nn)*(Xe+rn),Xi=pn.pos.y+hn+Math.sin(Nn)*(ke+rn);return[pn.pos.x+pn.r.x*mn,Xi,pn.pos.z+pn.r.z*mn]},dt=(Wt,Kt,Xe,ke,hn)=>{J.push(...Wt,...Kt,...Xe,...Wt,...Xe,...ke),W.set(hn);for(let rn=0;rn<6;rn++)C.push(W.r,W.g,W.b)},pt=Array.from({length:L-I+3},()=>Array.from({length:H+1},()=>y()*2.6)),Et=new yt(g.ground).multiplyScalar(g.dim?1.25:.82),Zt=Et.clone().multiplyScalar(.86);for(let Wt=I;Wt<L;Wt+=2)for(let Kt=0;Kt<H;Kt++){let Xe=Math.min(L,Wt+2),ke=Wt-I,hn=Xe-I;dt(et(Wt,Kt,10.4,9.5,-1.2),et(Wt,Kt+1,10.4,9.5,-1.2),et(Xe,Kt+1,10.4,9.5,-1.2),et(Xe,Kt,10.4,9.5,-1.2),ke/2%6<1?9147832:5857919),dt(et(Wt,Kt,16,14.5,-4,pt[ke][Kt]),et(Wt,Kt+1,16,14.5,-4,pt[ke][Kt+1]),et(Xe,Kt+1,16,14.5,-4,pt[hn][Kt+1]),et(Xe,Kt,16,14.5,-4,pt[hn][Kt]),(ke/2+Kt)%2?Et:Zt)}for(let Wt of[I,L])for(let Kt=0;Kt<H;Kt++)dt(et(Wt,Kt,10.4,9.5,-1.2),et(Wt,Kt+1,10.4,9.5,-1.2),et(Wt,Kt+1,16,14.5,-4,pt[Wt-I][Kt+1]),et(Wt,Kt,16,14.5,-4,pt[Wt-I][Kt]),4870248);let mt=new pe;mt.setAttribute("position",new Vt(J,3)),mt.setAttribute("color",new Vt(C,3)),mt.computeVertexNormals();let ce=new he(mt,Object.assign(new ei({vertexColors:!0,side:Oe}),{userData:{own:!0}}));ce.castShadow=!0,i.add(ce);let Ht=[],Ct=(Wt,Kt,Xe,ke,hn)=>{let rn=(Gr,Vr)=>et(Gr,Vr,hn,hn-.9,-1.2),pn=rn(Wt,Kt),Nn=rn(Wt,ke),mn=rn(Xe,ke),Xi=rn(Xe,Kt);Ht.push(...pn,...Nn,...mn,...pn,...mn,...Xi)};for(let Wt=I;Wt<L;Wt+=2)for(let[Kt,Xe]of[[2.6,2.7],[H-2.7,H-2.6]])Ct(Wt,Kt,Math.min(L,Wt+2),Xe,10.25);for(let Wt of[I,L]){let Kt=f[Wt],Xe=Wt===I?-.08:.08;for(let ke=0;ke<H;ke++){let hn=pn=>(pn[0]+=Kt.t.x*Xe,pn[2]+=Kt.t.z*Xe,pn),rn=[et(Wt,ke,10.4,9.5,-1.2),et(Wt,ke+1,10.4,9.5,-1.2),et(Wt,ke+1,10.8,9.9,-1.2),et(Wt,ke,10.8,9.9,-1.2)].map(hn);Ht.push(...rn[0],...rn[1],...rn[2],...rn[0],...rn[2],...rn[3])}}let oe=new pe;oe.setAttribute("position",new Vt(Ht,3)),i.add(new he(oe,Object.assign(new Re({color:new yt(l==="city"?3135743:16763274).multiplyScalar(1.7),side:Oe}),{userData:{own:!0}})))}let vt=new nn,xt=(I,L,H,{parent:J=i,shadow:C=!1}={})=>{let W=new Map;for(let et of H){let dt=o(et.v.z,J);W.has(dt)||W.set(dt,[]),W.get(dt).push(et)}for(let[et,dt]of W){let pt=new _s(I,L,dt.length);dt.forEach((Et,Zt)=>{vt.position.copy(Et.v),vt.rotation.set(0,Et.rot||0,0),vt.scale.setScalar(Et.sc||1),vt.updateMatrix(),pt.setMatrixAt(Zt,vt.matrix)}),pt.castShadow=C,pt.computeBoundingSphere(),et.add(pt)}},It=(I,L,H)=>I.pos.y+wn(I,H*Math.min(L,ae+1))-(L<26?.05+(L-ae-1.3)/16.7*2.95:L<80?3+(L-26)/54*25:28+(L-80)/50*24),St=(I,L=ae+5)=>f.every((H,J)=>J%4||(H.pos.x-I.x)**2+(H.pos.z-I.z)**2>(H.tunnel?Math.max(L,21):L)**2),kt=I=>!g.sea||I.y>g.sea.y+1.5,Qt=[];for(let I=0;I<v;I+=3)for(let L of[-1,1]){if(p()<.25)continue;let H=13+p()*40,J=f[I],C=J.pos.clone().addScaledVector(J.r,L*H);if(!St(C))continue;C.y=It(J,H,L);let W={v:C,sc:.7+p()*.8,rot:p()*7};kt(C)&&!V(I,L,H)&&Qt.push(W)}let[zt,ne,de,F,Q]=jh[l](),j=Qt.filter((I,L)=>L%5);xt(zt,si,j.filter((I,L)=>L%3),{shadow:!0}),xt(ne,si,j.filter((I,L)=>!(L%3)),{shadow:!0}),xt(de,si,Qt.filter((I,L)=>!(L%5))),F&&xt(F,ls,j.filter((I,L)=>!(L%3))),Q&&xt(Q,ls,Qt.filter((I,L)=>!(L%5)));let at=[];for(let I=0;I<v;I+=2)for(let L of[-1,1]){let H=34+x()*60,J=f[I],C=J.pos.clone().addScaledVector(J.r,L*H).addScaledVector(J.t,x()*4);if(!St(C))continue;C.y=It(J,H,L);let W={v:C,sc:.9+x()*1.1,rot:x()*7};kt(C)&&!g.towers&&at.push(W)}if(xt(zt,si,at.filter((I,L)=>L%3),{parent:s}),xt(ne,si,at.filter((I,L)=>!(L%3)),{parent:s}),F&&xt(F,ls,at.filter((I,L)=>!(L%3)),{parent:s}),g.towers){let I=[[],[],[]],L=J=>Math.min(...f.map((C,W)=>W%3?1/0:Math.hypot(C.pos.x-J.x,C.pos.z-J.z))),H=[];for(let J=4;J<v;J+=9)for(let C of[-1,1])for(let W of[25,48,72]){let et=f[J],dt=W+y()*9,pt=et.pos.clone().addScaledVector(et.r,C*dt);if(y()<.12||L(pt)<21||H.some(Zt=>(Zt.x-pt.x)**2+(Zt.z-pt.z)**2<400))continue;pt.y=It(et,dt,C),H.push(pt);let Et=W===25?y()<.75?0:1:Math.floor(y()*3);I[Et].push({v:pt,rot:Math.atan2(et.t.x,et.t.z),tone:Math.floor(y()*3),far:W>60})}Yg().forEach(({geo:J,material:C,frames:W},et)=>{xt(J,C,I[et].filter(dt=>!dt.far)),xt(J,C,I[et].filter(dt=>dt.far),{parent:s}),W.forEach((dt,pt)=>xt(dt,ls,I[et].filter(Et=>Et.tone===pt)))})}let it=Qh[l](),Mt=[];for(let I=0;I<24&&Mt.length<3;I++){let L=N(.06+I%3*.3+y()*.24),H=y()<.5?1:-1,J=f[L],C=it.off+y()*6,W=J.pos.clone().addScaledVector(J.r,H*C);W.y=It(J,C,H)-.6,!(!St(W,it.off-12)||!kt(W)||Mt.some(et=>et.v.distanceTo(W)<250))&&Mt.push({v:W,rot:Math.atan2(-J.r.x*H,-J.r.z*H)})}if(xt(it.solid,si,Mt,{shadow:!0}),it.glow&&xt(it.glow,ls,Mt),g.sea){let I=[];for(let L=10;L<v;L+=26)for(let H of[-1,1]){let J=f[L],C=J.pos.clone().addScaledVector(J.r,H*(105+y()*90));C.y=g.sea.y;let W={v:C,rot:y()*7,sc:1.2+y()*1.4};St(C,95)&&I.push(W)}xt(qg(),si,I)}let gt=[];for(let I=0;I<v;I+=2)for(let L of[-1,1]){let H=ae+2.4+x()*5,J=f[I],C=J.pos.clone().addScaledVector(J.r,L*H).addScaledVector(J.t,x()*4);C.y=It(J,H,L);let W={v:C,sc:.22+x()*.3,rot:x()*7};!O(I,3)&&!V(I,L,H)&&gt.push(W)}xt(Me([[dn(.9,1.6,5),g.tuft[0],0,.7],[dn(.7,1.1,5),g.tuft[1],.7,.5]]),si,gt,{parent:s});let At=[],Ut=[],Pt=[];for(let I=8;I<v-4;I+=15){if(O(I,2))continue;let L=f[I],H=I/15%2<1?1:-1,J=Math.atan2(L.t.x,L.t.z)+(H>0?0:Math.PI),C=L.pos.clone().addScaledVector(L.r,H*(ae+2.1));C.y=L.y-L.lift+wn(L,H*(ae+1))-.1,At.push([I,H,3]),Ut.push({v:C,rot:J}),Pt.push({v:C.clone().addScaledVector(L.r,-H*1.7).add(new Oo(0,6.35,0)),rot:J})}xt(Me([[xe(.1,.16,6.5,6),4870236,0,3.25],[re(1.9,.1,.1),4870236,-.9,6.5],[re(.66,.12,.36),2895928,-1.7,6.46]]),si,Ut),xt(re(.5,.07,.26),Zg,Pt);let k=[];for(let I=0;I<=v;I+=2)for(let L of[-1,1]){let H=f[I],J=H.pos.clone().addScaledVector(H.r,L*(ae+1.04));J.y=(I&&f[I-1].lift>H.lift?H.pos.y:H.y)+wn(H,L*(ae+1))+.42,k.push({v:J,rot:Math.atan2(H.t.x,H.t.z)})}xt(re(.12,1.06,.16),Jh(5660009),k);let ee=(I,L,H,J=7.6)=>{let C=f[I],W=new De,et=ae+1.7;At.push([I,1,3],[I,-1,3]);for(let pt of[-et,et])fn(.55,J+3,.55,5857648,pt,(J-3)/2,0,W),fn(1.2,.5,1.2,2764600,pt,.1,0,W);for(let pt of[J-.2,J+2.1])fn(et*2+.55,.22,.3,5857648,0,pt,.12,W);for(let pt=-et+1.2;pt<et-1;pt+=2.4){let Et=fn(.12,2.6,.12,7634317,pt,J+.95,.2,W);Et.rotation.z=Math.round(pt/2.4)%2?.75:-.75}let dt=rr(L,ae*2-1,2.1,"#11141d","#ffffff");dt.position.set(0,J+.95,-.14),dt.rotation.y=Math.PI,W.add(dt),fn(ae*2-.7,.22,.12,H,0,J+2,-.14,W),fn(ae*2-.7,.22,.12,H,0,J-.1,-.14,W);for(let pt of[-6,-2,2,6]){let Et=new he(new _n(.5,.14,.2),Zg);Et.position.set(pt,J-.38,-.1),W.add(Et)}W.position.set(C.pos.x,C.y,C.pos.z),W.lookAt(W.position.clone().add(C.t)),i.add(W)};for(let I=150,L=0;I<v-60;I+=190,L++){if(f[I].lift||O(I,8)||z.some(C=>Math.abs(C-I)<30))continue;let[H,J]=$g[L%$g.length];ee(I,H,J)}let jt=[],fe=[S+6,S+20,P-20,P-6];for(let I of fe)for(let L of[-1,1]){let H=f[I],J=new De;At.push([I,L,8]);for(let W=0;W<5;W++)fn(1.7,1+W*.8,14,W%2?10134453:8555680,L*W*1.7,(1+W*.8)/2,0,J);for(let W of[-7,0,7])fn(.22,9,.22,5857648,L*8.2,4.5,W,J);let C=fn(7.6,.24,15,I<S+14?4033535:15025467,L*5,9,0,J);C.rotation.z=L*.12,J.position.copy(H.pos).addScaledVector(H.r,L*(ae+3.6)),J.position.y-=1,J.rotation.y=Math.atan2(H.t.x,H.t.z),i.add(J);for(let W=0;W<3;W++)for(let et=-6;et<=6;et+=1.5){let dt=H.pos.clone().addScaledVector(H.r,L*(ae+3.6+W*2)).addScaledVector(H.t,et+p()*.5);dt.y=H.pos.y+1+W,jt.push({v:dt,sc:1,rot:p()*7,row:W})}}let bt=[15025467,4033535,15906852,15922423].map(I=>Me([[re(.36,.48,.24),I,0,.24],[new ns(.15,0),13209446,0,.64]])),Le=[];for(let I of fe)for(let L of[-1,1])for(let H=0;H<5;H++)for(let J=-6.6;J<=6.6;J+=.8){if(x()<.25)continue;let C=f[I],W=C.pos.clone().addScaledVector(C.r,L*(ae+3.6+H*1.7)).addScaledVector(C.t,J);W.y=C.pos.y+H*.8,Le.push({v:W,rot:Math.atan2(C.t.x,C.t.z),shirt:Math.floor(x()*4)})}bt.forEach((I,L)=>xt(I,si,Le.filter(H=>H.shirt===L),{parent:L<2?i:s}));let Yt=[],Jt=[];for(let I=30;I<v-30;I+=4){let L=f[I];if(Math.abs(L.curve)<.014||O(I,4))continue;let H=L.curve>0?-1:1,J=L.pos.clone().addScaledVector(L.r,H*(ae+2.4));J.y=L.y+wn(L,H*(ae+1))-.2,Yt.push({v:J}),At.push([I,H,3]),I%12<4&&Jt.push({i:I,outside:H})}let D=()=>{let I=new di(.55,.24,5,9);return I.rotateX(Math.PI/2),I};xt(Me([[D(),1513759,0,.25],[D(),15264752,0,.72],[D(),1513759,0,1.19]]),si,Yt,{shadow:!0});for(let{i:I,outside:L}of Jt){let H=f[I],J=rr(H.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");J.position.copy(H.pos).addScaledVector(H.r,L*(ae+3.3)),J.position.y+=2.2+wn(H,L*(ae+1)),J.rotation.y=Math.atan2(H.t.x,H.t.z)+Math.PI,i.add(J)}let w=[Ai.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let I=55,L=0;I<P-10;I+=85,L++){if(O(I,6))continue;let H=f[I],J=L%2?1:-1,C=new De;fn(.3,4,.3,2764600,-4,2,0,C),fn(.3,4,.3,2764600,4,2,0,C);let W=rr(w[L%w.length],10,2.8);W.position.set(0,5.2,-.02),W.rotation.y=Math.PI,C.add(W),fn(10.2,3,.1,2764600,0,5.2,.07,C),C.position.copy(H.pos).addScaledVector(H.r,J*(ae+7)),C.position.y-=1.2,C.lookAt(C.position.clone().add(H.t)),i.add(C),At.push([I,J,5])}ee(S,Ai.gameName.toUpperCase(),"#3d8bff"),z.forEach((I,L)=>ee(I,"CHECKPOINT "+(L+1),"#ff7a1a")),ee(P,"FINISH","#3d8bff");let tt=(I,L,H,J)=>{let C=f[L];I.position.copy(C.pos).addScaledVector(C.r,H),I.position.y=Math.max(C.y,f[L+2].y)+wn(C,H)+J,I.rotation.order="YXZ",I.rotation.set(0,Math.atan2(C.t.x,C.t.z),Math.atan(C.bank)),i.add(I)},_t=new jn([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(I=>new ht(...I))),ft=[],wt=Object.assign(new Re({color:new yt(3528447).multiplyScalar(2.4),side:Oe}),{userData:{own:!0}});for(let I=0;I<9;I++){let L=N(.05+I*.105+p()*.03),H=f[L];if(H.lift||f[L+6].lift)continue;let J=Nt(H.curve*260,-4,4),C=new De;for(let W=0;W<3;W++){let et=new he(new yr(_t),wt);et.rotation.x=Math.PI/2,et.position.z=W*2-2,C.add(et)}tt(C,L,J,.12),C.userData.moving=!0,ft.push({i:L,x:C.position.x,z:C.position.z})}let Rt=[];for(let I=0;I<10;I++){let L=N(.1+I*.088+p()*.02),H=f[L];if(f.slice(L-25,L+8).some(W=>W.lift||W.tunnel)||z.some(W=>Math.abs(W-L)<8))continue;let J=(H.curve>0?-1:H.curve<0||p()<.5?1:-1)*(2.5+p()*3),C=new De;for(let W of[.65,1.3])for(let et=0;et<6;et++)fn(.4,.42,.2,et%2?16250094:14689836,-1+et*.4,W,0,C);for(let W of[-1,1])fn(.14,1.55,.14,2764600,W,.78,.14,C),fn(.3,.1,.8,2764600,W,.05,.14,C),fn(.22,.22,.22,16757279,W,1.66,.14,C);C.position.copy(H.pos).addScaledVector(H.r,J),C.position.y=H.y+wn(H,J),C.rotation.y=Math.atan2(H.t.x,H.t.z),C.userData.moving=!0,i.add(C),Rt.push({i:L,x:C.position.x,z:C.position.z,y:C.position.y,off:J,mesh:C})}return db(i,o),{id:t,name:a,layout:c,S:f,n:v,start:S,finish:P,cps:z,pads:ft,hazards:Rt,tunnels:U,biome:g,biomeName:l,mirror:u,wet:X,beside:At,world:i,sky:E,extra:s,slices:[...r.values()]}}var tu=[0,45,85,125,165,205],e0=Math.PI*.75,pb=Math.PI*2.25;function yd(n){let t=1;for(;t<tu.length&&n>=tu[t];)t++;let e=tu[t-1],i=tu[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function n0(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=yd(o);r+=(h-r)*Math.min(1,l*12);let u=i/2,d=s/2,m=Math.min(i,s)/2-9,g=p=>e0+(pb-e0)*p;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(u,d,m+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let p=0;p<30;p++){let x=p/30,y=x<r;t.beginPath(),t.arc(u,d,m,g(x),g(x+.025)),t.lineWidth=9,t.strokeStyle=y?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=y?a?14:6:0,t.stroke()}t.shadowBlur=0;let _=g(r);return t.beginPath(),t.moveTo(u+Math.cos(_)*m*.68,d+Math.sin(_)*m*.68),t.lineTo(u+Math.cos(_)*(m+5),d+Math.sin(_)*(m+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var Is=520,Ri=300,Cr=7,ll=160,Ir=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),Md={roam:{names:["woods","desert","highlands"],sky:()=>Qe.desert,seed:"free-roam",save:"",rings:[Ri],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...Qe.coast,peak:Qe.volcano.peak}),seed:"isles",save:"-isles",rings:[Ri,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:Qe.coast.sea.color}},eu=16761375,mb=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),cl=(n,t)=>Math.floor(mb(n,t)/(Math.PI*2/3))%3;function gb(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of Ir){let a=Nt(t*Math.sin(o)+e*Math.cos(o),0,Ri),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var xb=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=Ir[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),An={len:16,width:10,high:3,soft:2.5};function _b(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>An.len+An.soft||a>An.width/2+An.soft)continue;let l=o<=An.len?o/An.len:1-(o-An.len)/An.soft;return An.high*l*Nt((An.width/2+An.soft-a)/An.soft,0,1)}return 0}function i0(n,t,e="roam",i=()=>{}){vd(n,t);let s=Md[e]||Md.roam,r=s.names,o=xb(s),a=s.save,l=(F,Q)=>gb(s.rings,F,Q),c=(F,Q)=>_b(o,F,Q),h=Ir[s.lake.region]+s.lake.turn,u={x:Math.sin(h)*s.lake.far,z:Math.cos(h)*s.lake.far,r:s.lake.r},d=new De,m=new De;d.add(m),n.add(d);let g=Ln(ii(s.seed)),_=s.sky(),p=_d(_,Ln(5));n.add(p),n.fog=new gr(_.fog,.0023);let x=F=>Object.assign(F,{userData:{own:!0}}),y=(F,Q,j=!1)=>{let at=new he(F,Q);return at.receiveShadow=j,d.add(at),at},E=(F,Q,j,at)=>{let it=new pe;return it.setAttribute("position",new Vt(F,3)),it.setAttribute("color",new Vt(Q,3)),j&&it.setAttribute("uv",new Vt(j,2)),it.computeVertexNormals(),y(it,x(new ei({vertexColors:!0,side:Oe,map:at||null})),!0)};{let F=[],Q=[],j=r.map(Ut=>new yt(Qe[Ut].ground)),at=new yt,it=180,Mt=[0,40,90,150,220,290,360,440,530,s.sea?560:720],gt=Ut=>{let Pt=(Ut/(Math.PI*2/3)%3+3)%3,k=Math.floor(Pt),ee=Pt-k;return at.copy(j[k]),ee<.06?at.lerp(j[(k+2)%3],.5-ee/.12):ee>.94&&at.lerp(j[(k+1)%3],.5-(1-ee)/.12),[at.r,at.g,at.b]},At=(Ut,Pt)=>[Math.sin(Ut)*Pt,-.02,Math.cos(Ut)*Pt];for(let Ut=0;Ut<it;Ut++){let Pt=Ut/it*Math.PI*2,k=(Ut+1)/it*Math.PI*2;for(let ee=0;ee<Mt.length-1;ee++)for(let[jt,fe]of[[Pt,Mt[ee]],[k,Mt[ee+1]],[k,Mt[ee]],[Pt,Mt[ee]],[Pt,Mt[ee+1]],[k,Mt[ee+1]]])F.push(...At(jt,fe)),Q.push(...gt(jt))}if(E(F,Q),s.sea){let Ut=y(new Js(3e3,40),x(new Mr({color:s.sea,specular:16771520,shininess:38})));Ut.rotation.x=-Math.PI/2,Ut.position.y=-1.2}}let M=(F,Q,j,at,it)=>{let Mt=[],gt=[],At=[],Ut=new yt(at),Pt=0;for(let k=0;k<F.length-1;k++){let[ee,jt]=F[k],[fe,bt]=F[k+1],Le=Math.hypot(fe-ee,bt-jt),Yt=(bt-jt)/Le*Q,Jt=-(fe-ee)/Le*Q;for(let[D,w,tt,_t]of[[ee+Yt,jt+Jt,0,Pt],[ee-Yt,jt-Jt,1,Pt],[fe-Yt,bt-Jt,1,Pt+Le],[ee+Yt,jt+Jt,0,Pt],[fe-Yt,bt-Jt,1,Pt+Le],[fe+Yt,bt+Jt,0,Pt+Le]])Mt.push(D,j,w),gt.push(Ut.r,Ut.g,Ut.b),At.push(tt,_t/16);Pt+=Le}E(Mt,gt,At,it)},T=s.rings.map(F=>Array.from({length:145},(Q,j)=>[Math.sin(j/144*Math.PI*2)*F,Math.cos(j/144*Math.PI*2)*F])),v=[...T,...Ir.map(F=>[[0,0],[Math.sin(F)*Ri,Math.cos(F)*Ri]])];v.forEach((F,Q)=>{if(M(F,Cr,.02+Q*.002,5858432,Cs),Q>=T.length)for(let j=14;j<Ri-14;j+=9){let[at,it]=F[1],Mt=j/Ri,gt=(j+4)/Ri;M([[at*Mt,it*Mt],[at*gt,it*gt]],.16,.05,16774872)}});for(let F of T)M(F,.16,.05,16774872);let f=y(new Js(u.r,48),x(new ti({color:s.lake.color||Qe[s.lake.place].patch,roughness:.15,metalness:.4})),!0);f.rotation.x=-Math.PI/2,f.position.set(u.x,.04,u.z);let S=new Map,P=new Map,R=new nn,N=(F,Q,j)=>Math.floor(F/j)+","+Math.floor(Q/j),z=(F,Q,j)=>{let at=(j===m?"x":"w")+N(F,Q,ll);if(!S.has(at)){let it=new De;it.userData={x:(Math.floor(F/ll)+.5)*ll,z:(Math.floor(Q/ll)+.5)*ll},j.add(it),S.set(at,it)}return S.get(at)},U=(F,Q,{parent:j=d,shadow:at=!1,material:it=si}={})=>{let Mt=new Map;for(let gt of Q){let At=z(gt.x,gt.z,j);Mt.has(At)||Mt.set(At,[]),Mt.get(At).push(gt)}for(let[gt,At]of Mt){let Ut=new _s(F,it,At.length);At.forEach((Pt,k)=>{R.position.set(Pt.x,0,Pt.z),R.rotation.set(0,Pt.rot||0,0),R.scale.setScalar(Pt.sc||1),R.updateMatrix(),Ut.setMatrixAt(k,R.matrix)}),Ut.castShadow=at,Ut.computeBoundingSphere(),gt.add(Ut)}},O=r.map(()=>[[],[],[],[]]),q=r.map(F=>Qe[F].thick),V=(F,Q)=>o.some(j=>Math.hypot(F-j.x-Math.sin(j.dir)*24,Q-j.z-Math.cos(j.dir)*24)<52);for(let F=-Is;F<Is;F+=21)for(let Q=-Is;Q<Is;Q+=21){let j=F+g()*17,at=Q+g()*17,it=Math.hypot(j,at),Mt=g(),gt=.7+g()*.7,At=g()*7;if(it>Is-8||it<36||l(j,at).d<Cr+7||Math.hypot(j-u.x,at-u.z)<u.r+5||V(j,at)||Mt<.3)continue;let Ut=cl(j,at),Pt=Mt<.55?3:Mt<.72?0:Mt<.88?1:2;if(O[Ut][Pt].push({x:j,z:at,sc:gt,rot:At}),Pt===3)continue;let k=N(j,at,20);P.has(k)||P.set(k,[]),P.get(k).push({x:j,z:at,r:q[Ut][Pt]*gt})}r.forEach((F,Q)=>{let[j,at,it,Mt,gt]=jh[F](),At=O[Q][3].filter(Pt=>Math.hypot(Pt.x,Pt.z)<Ri),Ut=O[Q][3].filter(Pt=>Math.hypot(Pt.x,Pt.z)>=Ri);for(let Pt of At){let k=N(Pt.x,Pt.z,20);P.has(k)||P.set(k,[]),P.get(k).push({x:Pt.x,z:Pt.z,r:q[Q][0]*Pt.sc})}U(j,[...O[Q][0],...At],{shadow:!0}),U(j,Ut,{parent:m}),U(at,O[Q][1],{shadow:!0}),U(it,O[Q][2]),Mt&&U(Mt,O[Q][1],{material:ls}),gt&&U(gt,O[Q][2],{material:ls})});let Y=Array.from({length:360},(F,Q)=>({x:Math.sin(Q/360*Math.PI*2)*(Is+2),z:Math.cos(Q/360*Math.PI*2)*(Is+2),rot:Q/360*Math.PI*2}));U(Me([[re(.4,1.4,.4),14689836,0,.7],[re(9,.2,.1),16250094,0,1]]),Y);for(let F of o){let Q=An.width+An.soft*2,j=An.len+An.soft,at=new fi(Q,j,Math.round(Q/1.25),Math.round(j/1.25)).toNonIndexed(),it=at.attributes.position,Mt=[];for(let gt=0;gt<it.count;gt++){let At=it.getX(gt),Ut=it.getY(gt)+j/2,Pt=F.x+Math.sin(F.dir)*Ut+Math.cos(F.dir)*At,k=F.z+Math.cos(F.dir)*Ut-Math.sin(F.dir)*At;it.setXYZ(gt,Pt,c(Pt,k)+.06,k);let ee=new yt(Math.abs(At)>An.width/2||Ut>An.len?16742938:4033535);Mt.push(ee.r,ee.g,ee.b)}at.setAttribute("color",new Vt(Mt,3)),at.computeVertexNormals(),y(at,x(new ei({vertexColors:!0,side:Oe})),!0)}let Z=Ir.map((F,Q)=>{let j=new De,at=185;for(let Mt of[-Cr-1.2,Cr+1.2]){let gt=new he(new _n(.6,8,.6),Bo);gt.position.set(Mt,4,0),j.add(gt)}let it=rr("SPEED TRAP",Cr*2+3,2.2,"#11141d","#ffd21f");return it.position.y=8,it.material.side=Oe,j.add(it),j.position.set(Math.sin(F)*at,0,Math.cos(F)*at),j.rotation.y=F+Math.PI,d.add(j),{k:Q,a:F,far:at}}),G=new Set((Bt.get("wheels"+a)||[]).filter(F=>Number.isInteger(F))),X=[];for(let[F,Q]of Ir.entries()){X.push([Math.sin(Q)*80,Math.cos(Q)*80,1.3],[Math.sin(Q)*265,Math.cos(Q)*265,1.3]);let j=Q+Math.PI/3;X.push([Math.sin(j)*Ri,Math.cos(j)*Ri,1.3]);let at=o[F*s.ramps.length];X.push([at.x+Math.sin(at.dir)*30,at.z+Math.cos(at.dir)*30,3.6])}for(X.push([u.x,u.z,1.3]);X.length<24;){let F=g()*Math.PI*2,Q=90+g()*(Is-140),j=Math.sin(F)*Q,at=Math.cos(F)*Q;l(j,at).d>25&&!V(j,at)&&!(P.get(N(j,at,20))||[]).some(it=>Math.hypot(it.x-j,it.z-at)<it.r+4)&&X.push([j,at,1.3])}r.forEach((F,Q)=>{let j=Qh[F]();for(let at=0;at<200;at++){let it=Ir[Q]+(g()-.5)*1.7,Mt=70+g()*190,gt=Math.sin(it)*Mt,At=Math.cos(it)*Mt,Ut=l(gt,At),Pt=Ut.d>24&&!V(gt,At)&&Math.hypot(gt-u.x,At-u.z)>u.r+14&&!X.some(([jt,fe])=>Math.hypot(jt-gt,fe-At)<18);for(let jt=-1;jt<=1&&Pt;jt++)for(let fe=-1;fe<=1;fe++)(P.get(N(gt+jt*20,At+fe*20,20))||[]).some(bt=>Math.hypot(bt.x-gt,bt.z-At)<9+bt.r)&&(Pt=!1);if(!Pt&&at<199)continue;let k=[{x:gt,z:At,rot:Math.atan2(Ut.x-gt,Ut.z-At)}];U(j.solid,k,{shadow:!0}),j.glow&&U(j.glow,k,{material:ls});let ee=N(gt,At,20);P.has(ee)||P.set(ee,[]),P.get(ee).push({x:gt,z:At,r:5});break}});let ct=new Ti(.35,.35,30,8,1,!0),ut=Me([[new di(.8,.22,8,20),eu],[new Qn(.22,8,6),eu],...[0,1,2,3,4].map(F=>{let Q=F/5*Math.PI*2,j=re(.14,.75,.14);return j.rotateZ(Q),[j,eu,-Math.sin(Q)*.38,Math.cos(Q)*.38]})]),Tt=x(new Re({color:new yt(1.8,1.8,1.8),vertexColors:!0})),st=x(new Re({color:eu,transparent:!0,opacity:.22,depthWrite:!1,blending:zn,side:Oe})),vt=X.map(([F,Q,j],at)=>{let it=new De,Mt=new he(ut.clone(),Tt),gt=new he(ct,st);return Mt.position.y=j,gt.position.y=j+17,it.add(Mt,gt),it.position.set(F,0,Q),it.visible=!G.has(at),d.add(it),{n:at,x:F,y:j,z:Q,group:it,spinner:Mt}});ut.dispose();let xt={pos:new B,t:new B(0,0,1),r:new B(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},It={..._},St=new yt,kt=0,Qt=null,zt=null,ne=0,de=null;return{id:Md[e]?e:"roam",roam:!0,S:[xt],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:It,biomeName:r[0],placeAt:F=>r[cl(F.x,F.z)],world:d,sky:p,extra:m,wheels:vt,found:G,roads:v,lake:u,edge:Is,heightAt:c,count:()=>`${G.size}/${vt.length} wheels`,surface(F){kt=cl(F.x,F.z);let Q=Math.hypot(F.x-u.x,F.z-u.z)<u.r,j=Qe[r[kt]];xt.patch=Q||l(F.x,F.z).d>Cr+.5&&Math.hypot(F.x,F.z)>18,It.grip=Q?s.lake.grip:j.patchName==="ice"?4.2:j.grip,It.patchName=Q?s.lake.word:j.patchName==="ice"?"snow":j.patchName,It.dust=j.dust},near(F,Q){let j=[],at=Math.floor(F/20),it=Math.floor(Q/20);for(let Mt=-1;Mt<=1;Mt++)for(let gt=-1;gt<=1;gt++){let At=P.get(`${at+Mt},${it+gt}`);At&&j.push(...At)}return j},nearestRoad:(F,Q)=>l(F,Q),update(F,Q){let j=null;for(let it of vt)!G.has(it.n)&&Math.hypot(it.x-F.x,it.z-F.z)<3.2&&Math.abs(F.y+1-it.y)<3&&(G.add(it.n),Bt.set("wheels"+a,[...G]),it.group.visible=!1,j={text:G.size===vt.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${G.size}/${vt.length}`,secs:2,tone:880});let at=Math.round(Math.hypot(F.vx,F.vz)*3.6);for(let it of Z){let Mt=F.x*Math.sin(it.a)+F.z*Math.cos(it.a),gt=Math.abs(F.x*Math.cos(it.a)-F.z*Math.sin(it.a));if(Qt&&gt<Cr+1&&(Qt[it.k]-it.far)*(Mt-it.far)<0&&at>40){let At=Bt.get("trap"+a+it.k)||0;at>At&&Bt.set("trap"+a+it.k,at),j={text:`SPEED TRAP ${at} km/h`+(at>At?"  NEW BEST":`  best ${At}`),secs:1.8,tone:700}}}if(Qt=Z.map(it=>F.x*Math.sin(it.a)+F.z*Math.cos(it.a)),F.air&&!zt&&(zt={x:F.x,z:F.z,t:0}),zt&&F.air&&(zt.t+=Q),zt&&!F.air){let it=Math.round(Math.hypot(F.x-zt.x,F.z-zt.z));if(zt.t>.45&&it>=5){let Mt=Bt.get("jump"+a)||0;it>Mt&&Bt.set("jump"+a,it),j={text:`JUMP ${it} m`+(it>Mt?"  NEW BEST":`  best ${Mt}`),secs:1.6,tone:620}}zt=null}return j},moved(){Qt=null,zt=null},frame(F,Q){ne+=Q;let j=Qe[r[cl(F.x,F.z)]].air;j!==de&&(de=j,i(j));for(let at of vt)at.spinner.rotation.y=ne*2+at.n;for(let at of S.values())at.visible=Math.hypot(at.userData.x-F.x,at.userData.z-F.z)<430;n.fog.color.lerp(St.set(Qe[r[cl(F.x,F.z)]].fog),Math.min(1,Q*1.5))}}}var vb="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",s0=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>vb[n%32]).join(""),Sd=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,bd="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?s?|practice-[a-z0-9]{1,8}",IA=new RegExp(`^(?:roam|roam-isles|${bd})$`);var Pr=40,yb=.045;function r0(n,t,e){let i=new Map,s=new B;function r(l){let c=document.createElement("div"),h=document.createElement("i"),u=document.createElement("span");c.className="tag",c.append(h,u),e.append(c);let d=new Float32Array(Pr*12),m=new Float32Array(Pr*16),g=[];for(let y=0;y<Pr-1;y++)for(let E of[0,2]){let M=y*4+E;g.push(M,M+1,M+5,M,M+5,M+4)}let _=new pe;_.setIndex(g),_.setAttribute("position",new Ye(d,3)),_.setAttribute("color",new Ye(m,4));let p=new he(_,new Re({vertexColors:!0,transparent:!0,depthWrite:!1,side:Oe,fog:!1}));p.frustumCulled=!1,n.add(p);let x={tag:c,dot:h,text:u,ribbon:p,geo:_,pos:d,col:m,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let u=l.trail.at(-1);u&&Math.hypot(u.x-c.x,u.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=yb,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>Pr-1&&l.trail.shift());let d=[...l.trail,c],m=new yt(c.colour);for(let g=0;g<Pr;g++){let _=d[Math.max(0,g-(Pr-d.length))],p=Nt((g-(Pr-d.length))/d.length,0,1),x=2.2,y=_.x-Math.sin(_.h)*x,E=_.z-Math.cos(_.h)*x,M=.3+p*.55,T=Math.cos(_.h)*M,v=-Math.sin(_.h)*M;l.pos.set([y-T,_.y+.75,E-v,y+T,_.y+.75,E+v,y,_.y+.45,E,y,_.y+1.15,E],g*12);for(let f=0;f<4;f++)l.col.set([m.r,m.g,m.b,p*.8],(g*4+f)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let d of i.keys())l.some(m=>m.id===d)||o(d);if(!l.length)return;t.updateMatrixWorld();let u=Math.tan(t.fov*Math.PI/360);for(let d of l){let m=i.get(d.id)||r(d.id);a(m,d,h),s.set(d.x,d.y+2.7,d.z).applyMatrix4(t.matrixWorldInverse);let g=s.z>-1,_=Math.max(1,Math.abs(s.z)),p=s.x/(_*u*t.aspect),x=g?-1:s.y/(_*u),y=g?"\u25BC ":p<-.92?"\u25C0 ":p>.92?"\u25B6 ":"";p=Nt(p,-.86,.86),x=Nt(x,-.62,.7),m.tag.style.transform=`translate(-50%,-100%) translate(${((p+1)/2*innerWidth).toFixed(1)}px,${((1-x)/2*innerHeight).toFixed(1)}px)`;let E=Math.hypot(d.x-c.x,d.z-c.z),M=`${y}${d.name} ${E<100?Math.round(E):Math.round(E/10)*10} m`;M!==m.said&&(m.said=M,m.text.textContent=M),m.dot.style.background=d.colour,m.tag.style.opacity=E<9&&!y?.35:1}}}}var o0="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",a0=280,Ps={go:.15,side:.25,turn:.06,high:.3};function Ed(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(a0,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),u=n[Math.floor(h)],d=n[Math.min(n.length-1,Math.floor(h)+1)],m=h%1,g=$e(u[0],d[0],m),_=$e(u[1],d[1],m),p=$e(u[2],d[2],m),x=u[3]+Ke(u[3],d[3])*m,y=1/0,E=o;for(let N=Math.max(0,o-10);N<=Math.min(i.length-1,o+45);N++){let z=(i[N].pos.x-g)**2+(i[N].pos.z-p)**2;z<y&&(y=z,E=N)}o=E;let M=i[o],T=g-M.pos.x,v=p-M.pos.z,f=T*M.r.x+v*M.r.z,S=Nt(Math.round(((o-s)*Tn+T*M.t.x+v*M.t.z-a)/Ps.go),0,255);a+=S*Ps.go;let P=_-M.pos.y-wn(M,f)-(T*M.t.x+v*M.t.z)*Mb(i,o),R=S*65536+Nt(Math.round(f/Ps.side)+32,0,63)*1024+Nt(Math.round(Ke(Math.atan2(M.t.x,M.t.z),x)/Ps.turn)+16,0,31)*32+Nt(Math.round(P/Ps.high),0,31);for(let N of[262144,4096,64,1])l+=o0[Math.floor(R/N)%64]}return l}var Mb=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/Tn:0;function wd(n,t,e){if(n.length%4||n.length<40||n.length>a0*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,u)=>h*64+o0.indexOf(u),0);o+=Math.floor(c/65536)*Ps.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*Ps.side,turn:(Math.floor(c/32)%32-16)*Ps.turn,high:c%32*Ps.high})}let a=(l,c,h)=>{let[u,d,m,g]=[c-1,c,c+1,c+2].map(_=>r[Nt(_,0,r.length-1)][l]);return d+.5*h*(m-u+h*(2*u-5*d+4*m-g+h*(3*(d-m)+g-u)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),u=Math.floor(h),d=h-u,m=Nt(s+a("gone",u,d)/Tn,0,i.length-1.001),g=Math.floor(m),_=m-g,p=i[g],x=i[g+1],y=Nt(a("side",u,d),-8,8),E=Math.atan2(p.t.x,p.t.z),M=T=>$e(p.pos[T]+p.r[T]*y,x.pos[T]+x.r[T]*y,_);return[M("x"),$e(p.pos.y,x.pos.y,_)+wn(p,y)+Math.max(0,$e(r[u].high,r[u+1].high,d)),M("z"),E+Ke(E,Math.atan2(x.t.x,x.t.z))*_+$e(r[u].turn,r[u+1].turn,d)]})}var Sb=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = min( outgoingLight, vec3( 1.5 ) );
#include <opaque_fragment>`)},Ad=n=>Object.assign(new Fa(n),{onBeforeCompile:Sb}),bb=(n,t)=>new Re({color:new yt(n).multiplyScalar(t)}),l0=Ad({color:857638,metalness:.7,roughness:.06,clearcoat:1}),Td=Ad({color:14278374,metalness:1,roughness:.18}),Eb=new ti({color:1316379,metalness:.2,roughness:.6}),wb=new ti({color:1052948,roughness:.85}),Tb=bb(16773583,2.3),Ab=new ti({color:14100014,roughness:.4});function nu(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],u=Gh.clamp((t-r)/(a-r),0,1),d=a-r,m=(l-s)/Math.max(.001,a-i)*d,g=(h-o)/Math.max(.001,c-r)*d,_=u*u,p=_*u;return(2*p-3*_+1)*o+(p-2*_+u)*m+(-2*p+3*_)*l+(p-_)*g}}var we=-2.16,sn=2.3,u0={Comet:{width:[[we,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[sn,.8]],shoulder:[[we,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[sn,.47]],deck:[[we,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[sn,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[we,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[sn,.96]],shoulder:[[we,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[sn,.72]],deck:[[we,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[sn,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[we,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[sn,.6]],shoulder:[[we,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[sn,.4]],deck:[[we,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[sn,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[we,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[sn,1]],shoulder:[[we,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[sn,.8]],deck:[[we,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[sn,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[we,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[sn,.72]],shoulder:[[we,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[sn,.52]],deck:[[we,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[sn,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9}},Rb=n=>({width:nu(n.width),shoulder:nu(n.shoulder),deck:nu(n.deck)}),Lr=.46,iu=[[1.36,.99],[-1.32,1.05]];function Cb(n){let t=.32;for(let[e]of iu){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,Lr+Math.sqrt(s*s-i*i)))}return t}function Ib({width:n,shoulder:t,deck:e},i){let s=n(i),r=Cb(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function zo(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((u,d)=>{for(let m=e;m<=i;m++)r.push(n[d][m][0]*c,n[d][m][1],u)});for(let u=0;u<t.length-1;u++)if(s((t[u]+t[u+1])/2))for(let d=0;d<a-1;d++){let m=h+u*a+d,g=m+1,_=m+a,p=_+1;c>0?o.push(m,g,_,g,p,_):o.push(m,_,g,g,_,p)}}let l=new pe;return l.setAttribute("position",new Vt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function c0(n,t,e){let i=new jn([...n.map(([r,o])=>new ht(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new ht(-r,o))]),s=new yr(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function h0(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new Ie().compose(new B(i,s,r),new Ei().setFromEuler(new ci(o,a,l)),new B(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,Uo(e)]))}}}var _e=(n,t,e)=>new _n(n,t,e),Ls=(n,t,e=16,i=n)=>new Ti(n,i,t,e),Pb={};function Lb(n){let t=u0[n],e=Rb(t),{width:i,deck:s}=e,r=h0(),o=[];for(let v=0;v<=72;v++)o.push(we+(sn-we)*v/72);let a=o.map(v=>Ib(e,v));r.add("trim",zo(a,o,0,3)),r.add("paint",zo(a,o,3,9)),r.add("paint",c0(a[0],we,!1)),r.add("paint",c0(a.at(-1),sn,!0));let l=nu(t.roof),c=[];for(let v=0;v<=40;v++)c.push(t.from+(t.front-t.from)*v/40);let h=c.map(v=>{let f=l(v),S=s(v)-.02,P=Math.max(0,f-S),R=Math.min(1,P/.5);return[[.86-.06*R,S],[.84-.26*R,S+P*.9],[(.84-.26*R)*.86,S+P*.975],[0,S+P]]});r.add("glass",zo(h,c,0,1)),r.add("paint",zo(h,c,1,2));let u=t.front-.72;r.add("paint",zo(h,c,2,3,v=>v>t.glassTail&&v<u)),r.add("glass",zo(h,c,2,3,v=>v<=t.glassTail||v>=u));for(let v of[-1,1]){let f=Math.max(t.glassTail+.1,-.62),S=s(f);r.add("paint",_e(.05,l(f)-S,.11),v*.71,(l(f)+S)/2-.02,f,0,0,v*.42);for(let P of[-.62,.62])r.add("trim",_e(.012,.42,.018),v*(i(P)+.003),.66,P,0,0,v*-.04);r.add("chrome",_e(.03,.03,.16),v*(i(-.42)+.005),.78,-.42)}let d=i(2.2),m=s(sn)-.43;if(r.add("trim",_e(d*1.85,.05,.24),0,.29,2.2),r.add("trim",_e(d*1.1,.1+m*.7,.05),0,.38+m*.3,2.31),n==="Badger"||n==="Thumper"){r.add("trim",_e(d*1.8,.2,.04),0,s(sn)-.13,2.3);for(let v of n==="Badger"?[-.62,.62]:[-.76,-.5,.5,.76])r.add("chrome",Ls(.115,.05,18),v,s(sn)-.13,2.32,Math.PI/2),r.add("head",Ls(.09,.05,18),v,s(sn)-.13,2.335,Math.PI/2);for(let v of[-.2,-.13,-.06])r.add("chrome",_e(.74,.014,.03),0,s(sn)+v,2.325)}else if(n==="Wisp")r.add("head",_e(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let v of[-.54,.54])r.add("trim",_e(.56,.04,.24),v*d/.85,s(2.04)+.012,2.04,.36,v>0?.14:-.14),r.add("head",_e(.46,.045,.085),v*d/.85,s(2.07)+.032,2.07,.36,v>0?.14:-.14);for(let v of[-1,1]){if(r.add("trim",_e(.12,.1,1.5),v*1,.33,0),n==="Comet"||n==="Arrow")for(let P=0;P<3;P++)r.add("trim",_e(.05,.035,.5),v*(i(-.9)-.06+P*.012),.56+P*.085,-.9,.12);let f=s(t.front-.28)+.1,S=i(t.front-.28);r.add("trim",_e(.2,.035,.05),v*(S-.14),f-.03,t.front-.28),r.add("paint",_e(.14,.085,.1),v*S,f,t.front-.28,0,v*.2)}let g=i(we),_=s(we)-.16;if(r.add("trim",_e(g*1.8,.26,.05),0,_-.02,we-.015),n==="Badger")for(let v of[-1,1])for(let f of[0,.15])r.add("brake",Ls(.075,.05,16),v*(g-.2),_-.08+f,we-.04,Math.PI/2);else if(n==="Thumper")for(let v of[-1,1])for(let f=0;f<3;f++)r.add("brake",_e(.15,.16,.04),v*(g-.2-f*.2),_,we-.045);else{if(r.add("brake",_e(g*1.67,.085,.04),0,_+.02,we-.045),n==="Comet")for(let v of[-.72,.72])r.add("brake",_e(.3,.05,.04),v,_-.08,we-.045);if(n==="Arrow")for(let v of[-1,1])r.add("brake",Ls(.07,.05,16),v*.62,_-.1,we-.04,Math.PI/2)}r.add("chrome",_e(.44,.12,.02),0,_-.085,we-.05),r.add("trim",_e(.34,.05,.02),0,_-.085,we-.055),r.add("trim",_e(1.7,.14,.3),0,.36,we+.08,-.25);for(let v of[-.24,0,.24])r.add("trim",_e(.035,.13,.36),v,.31,we);for(let v of[-.55,.55])r.add("chrome",Ls(.095,.2),v,.47,we-.04,Math.PI/2),r.add("trim",Ls(.068,.02),v,.47,we-.145,Math.PI/2);for(let[v,f]of iu)for(let S of[-1,1])r.add("trim",Ls(.25,.04,20),S*(f+.08),Lr,v,0,0,Math.PI/2),r.add("caliper",_e(.07,.14,.2),S*(f+.125),Lr+.15,v);if(n==="Comet"){let v=new jn;v.moveTo(-.22,0),v.quadraticCurveTo(.02,.09,.22,.02),v.quadraticCurveTo(0,-.02,-.22,0);let f=new Ms(v,{depth:2.08,bevelEnabled:!1,curveSegments:6});f.translate(0,0,-1.04),f.rotateY(-Math.PI/2),r.add("paint",f,0,1.27,-1.93,-.08);for(let S of[-1,1])r.add("trim",_e(.05,.2,.46),S*1.05,1.3,-1.93),r.add("trim",_e(.07,.3,.16),S*.66,1.11,-1.89,-.2);for(let S=0;S<5;S++)r.add("trim",_e(.9,.03,.06),0,s(-1.34-S*.12)+.03,-1.34-S*.12)}else if(n==="Badger"){r.add("paint",_e(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",_e(1,.05,.09),0,1.57,.02);for(let f of[-.36,-.12,.12,.36])r.add("trim",_e(.19,.14,.09),f,1.65,.02),r.add("head",_e(.14,.09,.02),f,1.65,.07);for(let f of[-1,1])r.add("trim",_e(.36,.32,.04),f*1.02,.3,-1.92);let v=new di(.62,.055,6,16,Math.PI);v.rotateY(Math.PI/2);for(let[f]of iu)for(let S of[-1,1])r.add("trim",v,S*(i(f)-.01),Lr-.02,f)}else if(n==="Thumper"){let v=(f,S,P)=>{for(let R of[-1,1])for(let N=0;N<16;N++){let z=f+(S-f)*N/16,U=f+(S-f)*(N+1)/16,O=P(z),q=P(U);r.add("trim",_e(.2,.012,Math.hypot(U-z,q-O)+.012),R*.2,(O+q)/2+.034,(z+U)/2,-Math.atan2(q-O,U-z))}};v(t.front,sn-.06,s),v(t.glassTail,u,f=>l(f)-.03),r.add("paint",_e(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",_e(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",_e(2,.07,.26),0,s(we)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",_e(1.7,.045,.3),0,1.16,-2,-.1);for(let v of[-1,1])r.add("paint",_e(.045,.32,.3),v*.84,1.02,-1.98,-.15),r.add("trim",_e(.03,.1,1.1),v*(i(1.36)-.02),.4,.55)}else{let v=new jn;v.moveTo(-.5,0),v.lineTo(.45,0),v.lineTo(-.4,.42),v.lineTo(-.55,.4);let f=new Ms(v,{depth:.05,bevelEnabled:!1});f.translate(0,0,-.025),f.rotateY(-Math.PI/2);for(let S of[-1,1])r.add("paint",f,S*.9,.96,-1.65),r.add("paint",Ls(.04,.75,12,.2),S*.42,1.02,-1.45,-Math.PI/2+.2)}let p=[[.27,-.2],[.4,-.22],[.455,-.17],[Lr,-.08],[Lr,.08],[.455,.17],[.4,.22],[.27,.2]].map(([v,f])=>new ht(v,f)),x=new Ua(p,24);x.rotateZ(Math.PI/2);let y=h0(),E=t.spokes,M=new di(.29,.035,8,24);M.rotateY(Math.PI/2);for(let v of[-1,1]){y.add("rim",M,v*.19);for(let f=0;f<E*2;f++){let S=(Math.floor(f/2)/E+(f%2?.2:-.2)/E)*Math.PI*2;y.add("rim",_e(.035,.27,.15/E+.006),v*.19,Math.cos(S)*.15,Math.sin(S)*.15,S)}y.add("rim",Ls(.085,.05,12),v*.2,0,0,0,0,Math.PI/2)}let T=(v,f)=>{let S=new Ks(v,f,12,1,!0);return S.translate(0,f/2,0),S.rotateX(-Math.PI/2),S};return{lamp:_,body:r.merged(),tyre:x,rim:y.merged().rim,flameOuter:T(.2,2),flameInner:T(.11,1.1)}}var f0=(n,t)=>new Re({color:new yt(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:zn,depthWrite:!1,side:Oe}),Db=f0(16742942,1.8),Nb=f0(4175103,2.6),Ub=new wi({map:As(),color:16722462,transparent:!0,opacity:0,blending:zn,depthWrite:!1});function or(n=15659509,t=!1,e="Comet"){let i=u0[e],s=Pb[e]||=Lb(e),r=new De,o=new De;r.add(o);let a=new De;a.position.y=i.lift,o.add(a),r.rotation.order="YXZ";let l=Ad({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),c=new ti({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),h={paint:l,trim:Eb,glass:l0,chrome:Td,head:Tb,brake:c,caliper:Ab};for(let[g,_]of Object.entries(s.body)){let p=new he(_,h[g]);p.castShadow=g==="paint"||g==="trim",p.receiveShadow=g==="paint",a.add(p)}let u=[];for(let[g,_]of iu)for(let p of[-1,1]){let x=new De,y=new De;x.position.set(p*_,Lr*i.wheel,g),x.scale.setScalar(i.wheel),x.add(y);let E=new he(s.tyre,wb);E.castShadow=!0,y.add(E,new he(s.rim,Td)),r.add(x),u.push({hub:x,spin:y,front:g>0})}let d=[];for(let g of[-.55,.55]){let _=new De;_.position.set(g,.47,we-.14),_.visible=!1,_.add(new he(s.flameOuter,Db),new he(s.flameInner,Nb)),a.add(_),d.push(_)}let m=new zi(Ub.clone());if(m.position.set(0,s.lamp,we-.12),m.scale.set(2.6,.7,1),m.visible=!1,a.add(m),t){let g=new Re({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(_=>{_.isMesh&&(_.material=g,_.castShadow=_.receiveShadow=!1)})}return r.userData={body:o,wheels:u,flames:d,halo:m,skin:l,brake:c,shiny:[l,l0,Td]},r}var cs={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}}},Rd={Bronze:1,Silver:2,Gold:3},su=()=>{let n=Bt.get("tour");return n&&typeof n=="object"?n:{}},d0=(n,t)=>{let e=Rd[n]||0;e>(Bt.get("rank")||0)&&Bt.set("rank",e);let i=su();t.startsWith("tour-")&&e>(i[t]||0)&&Bt.set("tour",{...i,[t]:e})},p0=n=>Object.keys(Rd).find(t=>Rd[t]===n)||"",Fb=()=>(Bt.get("wheels")?.length||0)+(Bt.get("wheels-isles")?.length||0),Cd=n=>{let t=cs[n].need;if(!t)return!0;let e=Object.values(su());return Fb()>=t.wheels||t.medal&&(Bt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},m0=n=>{let t=cs[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var Id=[{name:"Apex Annie",medal:"Gold",body:"Arrow",paint:15906852,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",body:"Thumper",paint:10135480,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",body:"Badger",paint:13201727,top:50,corner:40,accel:13,lane:0}];function g0(n){return Id.map(t=>{let e=or(t.paint,!1,t.body);return n.add(e),{...t,car:e,times:[],i:0,x:0,z:0}})}function x0(n,t){let{S:e,start:i,finish:s}=t;for(let r of n){let o=t.biome.slick?.5+t.biome.slick/2:1,a=e.map(l=>Math.min(r.top,Math.sqrt(r.corner*o/Math.max(Math.abs(l.curve),1e-4))));for(let l=a.length-2;l>=0;l--)a[l]=Math.min(a[l],Math.sqrt(a[l+1]**2+44*Tn));a[i]=0;for(let l=i+1;l<a.length;l++)a[l]=Math.min(a[l],Math.sqrt(a[l-1]**2+2*r.accel*Tn));r.times=new Array(e.length).fill(0);for(let l=i+1;l<e.length;l++)r.times[l]=r.times[l-1]+Tn/Math.max(3,(a[l]+a[l-1])/2);r.finishTime=r.times[s]}}function ru(n,t,e,i=0){let{S:s}=t,r=(i-t.start)/(t.finish-t.start),o=Nt((.95-r)/.15,0,1);for(let a of n){if(e===0)a.clock=0,a.i=t.start;else{let l=(a.i-i)*Tn,c=Math.sign(l)*Nt((Math.abs(l)-30)/1500,0,.06);a.clock+=e*(1-c*o)*(a.form||1)}ou(a,t)}}function ou(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=Nt((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),l=Nt(n.lane*(1-Math.min(1,i/6)*.6)+r.curve*180,-5.5,5.5);n.x=r.pos.x+(o.pos.x-r.pos.x)*a+r.r.x*l,n.z=r.pos.z+(o.pos.z-r.pos.z)*a+r.r.z*l,n.car.position.set(n.x,r.y+(o.y-r.y)*a*(o.lift<r.lift?0:1)+wn(r,l),n.z),n.car.rotation.z=Math.atan(r.bank),n.car.rotation.y=Math.atan2(r.t.x,r.t.z);for(let c of n.car.userData.wheels)c.spin.rotation.x=i*40}var Ci=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"}],hl={Relaxed:.93,Normal:1,Expert:1.05},_0=[10,7,5,3],Dr="You",Pd=(n,t)=>({k:n,level:t,race:0,points:Object.fromEntries([Dr,...Id.map(e=>e.name)].map(e=>[e,0])),last:[]}),au=n=>`tour-${Ci[n.k].tracks[n.race]}${Ci[n.k].how||""}`,ko=n=>n.race>=Ci[n.k].tracks.length,Ob={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function v0(n,t){let[e,i]=Ob[t.medal],s=Ln(ii(`cup ${n.k} ${n.race} ${t.name}`))();return(e+(i-e)*s)*hl[n.level]}function y0(n,t){t.forEach((e,i)=>{n.points[e]+=_0[i]}),n.last=t,n.race++,Bt.set("cupNow",ko(n)?null:n)}var Ld=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:_0[n.last.indexOf(t)]||0})),ul=()=>{let n=Bt.get("cups");return n&&typeof n=="object"?n:{}};function M0(n,t){let e=ul(),i=Ci[n.k].name;t<(e[i]||9)&&Bt.set("cups",{...e,[i]:t})}function lu(){let n=Bt.get("cupNow"),t=n&&Ci[n.k]&&hl[n.level]&&Pd(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||ko(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var Dd={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function S0(n){let t=ul(),e=lu();return Ci.map((i,s)=>{let r=document.createElement("button"),o=document.createElement("strong"),a=document.createElement("span"),l=document.createElement("small");o.textContent=`${i.emoji} ${i.name}`,a.textContent=i.tracks.map(u=>`${(i.how==="s"?Fo(as[u-1][1]):Qe[as[u-1][1]]).emoji} ${as[u-1][0]}`).join(", ");let c=t[i.name],h=c?`${Dd[c]||""} Best: ${["1st","2nd","3rd","4th"][c-1]}`:`Win it for ${i.prize} paint`;return l.textContent=e?.k===s?`Continue: race ${e.race+1} of ${i.tracks.length}`:h,r.type="button",r.className="cuppick",r.append(o," ",a," ",l),r.onclick=()=>n(s),r})}var b0=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],Bb=[14723374,12174550,12154431];function E0(n){let t=null,e=0,i=new B;function s(){t=new De,b0.slice(0,3).forEach(({x:r,h:o},a)=>{fn(3.7,o,5.6,1778227,r,o/2,0,t),fn(3.8,.12,5.7,Bb[a],r,o-.04,0,t);let l=rr(String(a+1),2.4,Math.min(1.2,o*.8),"#1b2233");l.position.set(r,o/2,2.83),t.add(l)}),n.add(t)}return{show(r,o){t||s();let a=r.S[r.start],l=Math.atan2(a.t.x,a.t.z)+Math.PI;t.position.set(a.pos.x-a.t.x*14,a.y,a.pos.z-a.t.z*14),t.rotation.y=l,t.visible=!0,i.copy(t.position),e=0;let c=null;return o.forEach(({me:h,car:u},d)=>{let{x:m,h:g,z:_=0}=b0[d],p=new B(m,g+.02,_).applyAxisAngle(new B(0,1,0),l).add(t.position);h?c={x:p.x,y:p.y,z:p.z,h:l}:(u.position.copy(p),u.rotation.set(0,l,0),u.visible=!0)}),c},hide(){t&&(t.visible=!1)},film(r,o){e+=o*.28;let a=t.rotation.y+Math.sin(e)*.75,l=r.aspect<1?22:13.5;r.position.set(i.x+Math.sin(a)*l,i.y+4.3,i.z+Math.cos(a)*l),r.lookAt(i.x,i.y+(r.aspect<1?.2:1.1),i.z)}}}var fl=20,cu=["TV","Chase","Low","Above","Free"],w0=["roadside","low","roadside","above","front","roadside","chase","circle"],R0=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock)],T0=10,A0=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function C0(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,u=0,d=0,m=0,g=new B,_=new B;function p(M,T,v){let f=Math.max(0,T),S=1/0;for(let P=f;P<=Math.min(t.n,v);P++){let R=t.S[P].pos,N=(R.x-M[0])**2+(R.z-M[2])**2;N<S&&(S=N,f=P)}return f}let x=(M,T=M.i)=>{let v=t.S[T];return(M.x-v.pos.x)*v.r.x+(M.z-v.pos.z)*v.r.z};function y(M){let T=n.position,v=p([T.x,0,T.z],M.i-10,M.i+10),f=t.S[v],S=x(T,v),P=S-Nt(S,-ae-.3,ae+.3);T.x-=f.r.x*P,T.z-=f.r.z*P,T.y=Math.max(T.y,f.y+wn(f,S)+.5)}function E(M,T,v){h-=v;let f=c==="roadside"&&M.i>m&&Math.hypot(g.x-M.x,g.z-M.z)>46;if(h>0&&!f)return c;let S=P=>t.S.slice(M.i,M.i+P).some(R=>R.tunnel);if(c=w0[l++%w0.length],h=4.2+l*7%5*.4,u=M.h,c==="roadside"){let P=M.i+Math.round(Nt(T*1.5,24,88)/Tn),R=l%4<2?1:-1,N=0,z=0;for(let U=0;U<24&&!z;U++){let O=P+(U>>1)*2,q=U%2?-R:R;!t.beside.some(([V,Y,Z])=>Y===q&&Math.abs(V-O)<=Z)&&!t.S.slice(Math.max(0,O-30),O+4).some(V=>V.lift)&&(N=O,z=q)}if(!z||N>t.n-3||S(N-M.i+14))c="low";else{let U=t.S[N],O=z*(ae+2.6);g.set(U.pos.x+U.r.x*O,U.pos.y+wn(U,O)+1.8+l%3*.9,U.pos.z+U.r.z*O),m=N,h=7}}else(c==="above"||c==="circle")&&S(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/fl)},load(M){({track:t,path:e,tape:i=null,hits:s=[]}=M),l=0,this.seek(0)},seek(M){r=Nt(M,0,this.length),a=0,h=0;let T=Math.floor(r*fl);o=i?i[T][0]:p(e[T],0,t.n)},play(M){return this.paused?!1:r>=this.length?(a+=M)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+M*this.speed),!1)},pose(M,T){let v=Math.min(e.length-2,Math.floor(r*fl)),f=Nt(r*fl-v,0,1),S=Z=>e[Nt(Z,0,e.length-1)],[P,R,N,z]=[v-1,v,v+1,v+2].map(S),U=Math.hypot(N[0]-R[0],N[2]-R[2])>12;M.x=U?R[0]:A0(P[0],R[0],N[0],z[0],f),M.z=U?R[2]:A0(P[2],R[2],N[2],z[2],f),M.y=U?R[1]:$e(R[1],N[1],f),M.h=R[3]+Ke(R[3],N[3])*f;let O=r>=this.length||U?0:fl;if(M.vx=(N[0]-R[0])*O,M.vz=(N[2]-R[2])*O,!i)return M.i=o=p(R,o-2,o+12),M.drifting=M.air=!1,M.boost=M.steer=M.charge=0,null;let q=i[v],V=i[v+1]||q,Y=Z=>$e(q[Z],V[Z],f);return M.i=q[0],M.drifting=!!q[1],M.boost=q[2],M.air=!!q[3],M.steer=Y(4),M.charge=q[5],M.lead=Y(6),T.roll=Y(7),T.pitch=Y(8),T.y=Y(9),M.drifting&&(M.h-=M.steer*.2),q.slice(T0).map((Z,G)=>Y(T0+G))},hitsSoFar:()=>s.filter(M=>M.at<=r),film(M,T){let v=Math.hypot(M.vx,M.vz),f=n.aspect<1?1.35:1;u+=Ke(u,M.h)*(1-Math.exp(-7*T)),d+=T*.3;let S=(N,z,U)=>n.position.set(M.x+Math.sin(N)*z*f,M.y+U,M.z+Math.cos(N)*z*f),P=50;_.set(M.x,M.y+.8,M.z);let R=this.shot==="TV"?E(M,v,T):this.shot.toLowerCase();if(R==="roadside")n.position.copy(g),P=Nt(Math.atan(5.5*f/Math.max(4,g.distanceTo(_)))*115,12,62);else if(R==="chase")S(u+Math.PI,7.4,2.7),_.y+=.5,P=62;else if(R==="low")S(u+Math.PI*(x(M)>0?1.2:.8),5,.75),_.x+=Math.sin(M.h)*3,_.z+=Math.cos(M.h)*3,P=66;else if(R==="front")S(u+.35,6.4,1.3),P=56;else if(R==="above")S(u+Math.PI*.85,19,15),P=44;else if(R==="circle")S(d,9.5,2.6),P=52;else{let{yaw:N,up:z,far:U}=this.free,O=Math.cos(z)*U;n.position.set(M.x+Math.sin(N)*O,M.y+.7+Math.sin(z)*U,M.z+Math.cos(N)*O)}["chase","low","front","circle"].includes(R)&&y(M),n.lookAt(_),n.fov=P,n.updateProjectionMatrix()}}}async function I0(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(m=>s.toBlob(m,"image/png"));if(!h)return"The photo could not be made.";let u=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[u]}))try{return await navigator.share({files:[u]}),""}catch(m){if(m.name==="AbortError")return""}let d=document.createElement("a");return d.href=URL.createObjectURL(h),d.download=e,d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),1e4),"Photo saved to your downloads."}var zb={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},dl=[56,20,56],Nd=700,P0=[44,22,44],kb=120,Ud=30,Fd=1400;function L0(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(G,X)=>{let ct=Math.random()*Math.PI*2,ut=4+Math.random()*7;i.set([Math.cos(ct)*ut,Math.sin(ct)*ut*.65,X],G*3)};for(let G=0;G<70;G++)r(G,-5-Math.random()*40);let o=new pe;o.setAttribute("position",new Ye(s,3));let a=new $s({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new _r(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:kb},()=>{let G=new zi(new wi({map:As(),transparent:!0,depthWrite:!1}));return G.visible=!1,n.add(G),{m:G,life:0,max:1,v:new B,grow:0,alpha:1}}),h=new fi(.38,1);h.rotateX(-Math.PI/2);let u=new _s(h,new Re({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Fd);u.frustumCulled=!1,u.count=0,n.add(u);let d=[null,null],m=new nn,g=new B,_=new Float32Array(Ud*6),p=new pe;p.setAttribute("position",new Ye(_,3));let x=new _r(p,new $s({color:new yt(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:zn}));x.frustumCulled=!1,n.add(x);let y=Array.from({length:Ud},()=>({p:new B,v:new B,life:0})),E=0,M=0,T=0,v=420,f=Float32Array.from({length:v*4},()=>Math.random()),S=new Float32Array(v*3),P=new pe;P.setAttribute("position",new Ye(S,3));let R=new vs({map:As(),transparent:!0,depthWrite:!1,opacity:.85}),N=new Zs(P,R);N.frustumCulled=!1,N.visible=!1,n.add(N);let z=null,U=0,O=new Float32Array(Nd*6),q=new pe;q.setAttribute("position",new Ye(O,3));let V=new _r(q,new $s({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));V.frustumCulled=!1,V.visible=!1,n.add(V);let Y=!1,Z=(G,X)=>(G%X+X)%X;return{air(G){if(Y=G==="rain",z=zb[G]||null,!z)return;let[X,ct,,,ut,Tt]=z;R.color.set(X).multiplyScalar(Tt?2:1),R.size=ct*2,R.blending=Tt?zn:nr,R.needsUpdate=!0,P.setDrawRange(0,ut)},drift(G,X,ct,ut){if(V.visible=Y&&ct,U+=G,V.visible){let St=ut?Nd*.4:Nd,kt=[X.x,X.y+3,X.z];q.setDrawRange(0,St*2);for(let Qt=0;Qt<St;Qt++){let zt=f[Qt*2%f.length],ne=f[(Qt*2+1)%f.length],de=f[Qt*3%f.length],F=25+zt*8,Q=[zt*97+U*4,ne*61-U*F,de*83+U*1.5];for(let j=0;j<3;j++)Q[j]=kt[j]+Z(Q[j]-kt[j],P0[j])-P0[j]/2;O.set([Q[0],Q[1],Q[2],Q[0]-.13,Q[1]+.85,Q[2]-.05],Qt*6)}q.attributes.position.needsUpdate=!0}if(N.visible=!!z&&ct,!N.visible)return;let[,,Tt,st,vt,,xt=0]=z,It=[X.x,X.y+2,X.z];for(let St=0;St<vt;St++){let kt=f[St*4],Qt=f[St*4+1],zt=f[St*4+2],ne=.7+f[St*4+3]*.6,de=[kt*dl[0]+U*xt*ne+Math.sin(U*ne+kt*40)*st,Qt*dl[1]-U*Tt*ne,zt*dl[2]+Math.cos(U*ne*.8+zt*40)*st];for(let F=0;F<3;F++)S[St*3+F]=It[F]+Z(de[F]-It[F],dl[F])-dl[F]/2}P.attributes.position.needsUpdate=!0},puff(G,X,ct,ut,Tt=0,st=1,vt=0,xt=.7,It=2,St=.6,kt=.65){let Qt=c[E++%c.length];Qt.m.position.set(G,X,ct),Qt.m.scale.setScalar(St),Qt.m.material.color.set(ut),Qt.m.visible=!0,Qt.v.set(Tt,st,vt),Qt.life=Qt.max=xt,Qt.grow=It,Qt.alpha=kt},mark(G,X,ct,ut){g.set(X,ct+.06,ut);let Tt=d[G];if(!Tt||Tt.distanceTo(g)>6){d[G]=g.clone();return}let st=Tt.distanceTo(g);st<.7||(m.position.copy(Tt).lerp(g,.5),m.lookAt(g),m.scale.set(1,1,st*1.05),m.updateMatrix(),u.setMatrixAt(M++%Fd,m.matrix),u.count=Math.min(M,Fd),u.instanceMatrix.needsUpdate=!0,Tt.copy(g))},lift(){d[0]=d[1]=null},spark(G,X,ct,ut,Tt){let st=y[T++%Ud];st.p.set(G,X,ct),st.v.set(ut+(Math.random()-.5)*9,2+Math.random()*5,Tt+(Math.random()-.5)*9),st.life=.25+Math.random()*.3},clear(){c.forEach(G=>{G.life=0,G.m.visible=!1}),y.forEach(G=>G.life=0),M=u.count=0,this.lift()},streak(G,X,ct){if(a.opacity=ct,l.visible=ct>.01,!!l.visible){for(let ut=0;ut<70;ut++){i[ut*3+2]+=X*G*1.4,i[ut*3+2]>-3&&r(ut,-35-Math.random()*10);let Tt=i[ut*3],st=i[ut*3+1],vt=i[ut*3+2];s.set([Tt,st,vt,Tt,st,vt-X*.06],ut*6)}o.attributes.position.needsUpdate=!0}},update(G){for(let X of c)X.life<=0||(X.life-=G,X.m.position.addScaledVector(X.v,G),X.m.scale.addScalar(X.grow*G),X.m.material.opacity=Math.max(0,X.life/X.max)*X.alpha,X.m.visible=X.life>0);y.forEach((X,ct)=>{X.life>0&&(X.life-=G,X.v.y-=22*G,X.p.addScaledVector(X.v,G));let ut=X.life>0?.025:0;_.set([X.p.x,X.p.y,X.p.z,X.p.x-X.v.x*ut,X.p.y-X.v.y*ut,X.p.z-X.v.z*ut],ct*6)}),p.attributes.position.needsUpdate=!0}}}function D0(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,u=(m,g,_,p)=>{t.save(),t.translate(m,g),t.rotate(-_),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+p.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function d(m,g,_){let p=y=>i/2-(y-m.x)*h,x=y=>s/2-(y-m.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(p(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[y,E]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=y,t.strokeStyle=E;for(let M of c.roads)t.beginPath(),M.forEach(([T,v],f)=>f?t.lineTo(p(T),x(v)):t.moveTo(p(T),x(v))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(p(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let y of c.wheels)if(!c.found.has(y.n)){let E=Nt(p(y.x),5,i-5),M=Nt(x(y.z),5,s-5),T=E===p(y.x)&&M===x(y.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(E,M,T?3.6:2,0,Math.PI*2),t.fill()}for(let y of _)t.fillStyle="#"+y.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Nt(p(y.x),7,i-7),Nt(x(y.z),7,s-7),5,0,Math.PI*2),t.fill(),t.stroke();u(i/2,s/2,m.h,g)}return{load(m){if(c=m.roam?m:null,c)return;let g=m.S.slice(m.start,m.finish).map(S=>S.pos),_=g.map(S=>S.x),p=g.map(S=>S.z),x=Math.min(..._),y=Math.max(..._),E=Math.min(...p),M=Math.max(...p),T=Math.min((i-r*2)/Math.max(1,y-x),(s-r*2)/Math.max(1,M-E));a=S=>i/2-(S.x-(x+y)/2)*T,l=S=>s/2-(S.z-(E+M)/2)*T;let v=e.getContext("2d");v.setTransform(o,0,0,o,0,0),v.clearRect(0,0,i,s),v.lineJoin=v.lineCap="round";for(let[S,P]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])v.lineWidth=S,v.strokeStyle=P,v.beginPath(),g.forEach((R,N)=>N?v.lineTo(a(R),l(R)):v.moveTo(a(R),l(R))),v.stroke();let f=g.at(-1);v.fillStyle="#ffd21f",v.fillRect(a(f)-5,l(f)-3,10,6)},draw(m,g,_){if(c)return d(m,_,g);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let p of g)t.beginPath(),t.arc(a(p),l(p),4.5,0,Math.PI*2),t.fillStyle="#"+p.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();u(a(m),l(m),m.h,_)}}}var Ve,Ii,vl,ml,gl,xl,Od,Bd,zd,_l,kd,Hd,Gd,Vd,Wd,ri={muted:!!Bt.get("muted"),volume:Nt(Bt.get("volume")??.7,0,1)};function hu(n){Object.assign(ri,n),Bt.set("muted",ri.muted),Bt.set("volume",ri.volume),Ii&&(Ii.gain.value=ri.muted?0:ri.volume*1.4)}var Hn=(n,t,...e)=>{let i=n==="gain"?Ve.createGain():Ve.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},pl=()=>{let n=Ve.createBufferSource();return n.buffer=vl,n.loop=!0,n.start(),n};function Xd(){if(Ve)return void(Ve.state==="suspended"&&Ve.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ve=new n,Ii=Hn("gain",{}),Ii.connect(Ve.destination),hu({}),xl=Hn("lowpass",{frequency:600}),Od=Hn("gain",{gain:0}),xl.connect(Od).connect(Ii),ml=Ve.createOscillator(),ml.type="sawtooth",ml.connect(xl),ml.start(),gl=Ve.createOscillator(),gl.type="square";let t=Hn("gain",{gain:.35});gl.connect(t).connect(xl),gl.start(),vl=Ve.createBuffer(1,Ve.sampleRate,Ve.sampleRate);let e=vl.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;Bd=Hn("bandpass",{frequency:1250,Q:14}),zd=Hn("bandpass",{frequency:2100,Q:18}),_l=Hn("gain",{gain:0}),pl().connect(Bd).connect(_l),pl().connect(zd).connect(_l),_l.connect(Ii),kd=Hn("gain",{gain:0}),pl().connect(Hn("highpass",{frequency:2600})).connect(kd).connect(Ii),Gd=Hn("bandpass",{frequency:500,Q:.7}),Hd=Hn("gain",{gain:0}),pl().connect(Gd).connect(Hd).connect(Ii),Wd=Hn("bandpass",{frequency:2400,Q:.4}),Vd=Hn("gain",{gain:0}),pl().connect(Wd).connect(Vd).connect(Ii)}var N0=()=>({ac:Ve,master:Ii,noise:vl,silent:ri.muted||!ri.volume});function Dn(n,t=.15,e=.08){if(!Ve||ri.muted)return;let i=Ve.createOscillator(),s=Hn("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,Ve.currentTime),s.gain.exponentialRampToValueAtTime(.001,Ve.currentTime+t),i.connect(s).connect(Ii),i.start(),i.stop(Ve.currentTime+t)}function U0(){if(!Ve||ri.muted)return;let n=Ve.currentTime,t=Ve.createBufferSource(),e=Hn("bandpass",{Q:1.3}),i=Hn("gain",{gain:0});t.buffer=vl,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Ii),t.start(n),t.stop(n+.95)}function F0(n,t){Ve&&(Wd.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,Ve.currentTime,.1),Vd.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,Ve.currentTime,.15))}function uu(n,t=0,e=0,i=!1,s=!1){if(!Ve)return;let r=Ve.currentTime,o=(h,u,d=.04)=>h.setTargetAtTime(u,r,d),{gear:a,rpm:l}=yd(t*3.6),c=42+l*118+a*6+(i?22:0);o(ml.frequency,c),o(gl.frequency,c*.5),o(xl.frequency,380+l*900),o(Od.gain,n?.04+l*.02:0),o(Bd.frequency,1150+e*250+Math.random()*120),o(zd.frequency,2e3+Math.random()*220),o(_l.gain,n?e*.5:0,.05),o(kd.gain,n&&s?.07:0,.02),o(Gd.frequency,400+t*10),o(Hd.gain,n?i?.09:t*6e-4:0,.08)}var fu=[0,2,3,5,7,8,10],O0=[0,2,4,5,7,9,11],Hb=[0,2,3,5,7,9,10],du={woods:{bpm:124,key:45,scale:fu,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:Hb,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:fu,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:O0,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:fu,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:O0,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:fu,chords:[0,5,6,4],warm:.85,swing:0}},Gb=n=>440*2**((n-69)/12);function $d(n,t,e){let i=(p,x)=>{let y=n.createGain();return y.gain.value=p,x&&y.connect(x),y},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(p,x,y,E,M,T,v,f=0,S=0,P=.006)=>{let R=n.createOscillator(),N=n.createBiquadFilter(),z=i(0);if(R.type=p,R.frequency.value=x,R.detune.value=S,N.type="lowpass",N.Q.value=1.2,N.frequency.automationRate="k-rate",N.frequency.setValueAtTime(T,y),N.frequency.exponentialRampToValueAtTime(Math.max(90,T*.35),y+E),z.gain.setValueAtTime(1e-4,y),z.gain.linearRampToValueAtTime(M,y+P),z.gain.setValueAtTime(M,y+Math.max(P,E*.55)),z.gain.exponentialRampToValueAtTime(1e-4,y+E),R.connect(N).connect(z).connect(v),f){let U=i(f,a);z.connect(U)}R.start(y),R.stop(y+E+.02)},u=(p,x,y,E,M)=>{let T=n.createBufferSource(),v=n.createBiquadFilter(),f=i(0);T.buffer=e,v.type=E,v.frequency.value=M,f.gain.setValueAtTime(y,p),f.gain.exponentialRampToValueAtTime(1e-4,p+x),T.connect(v).connect(f).connect(o),T.start(p,p*7.3%.5),T.stop(p+x+.02)},d=(p,x)=>{let y=n.createOscillator(),E=i(0);y.frequency.setValueAtTime(150,p),y.frequency.exponentialRampToValueAtTime(46,p+.11),E.gain.setValueAtTime(x,p),E.gain.exponentialRampToValueAtTime(1e-4,p+.24),y.connect(E).connect(o),y.start(p),y.stop(p+.26),r.gain.setValueAtTime(.5,p),r.gain.linearRampToValueAtTime(1,p+.2)},m=null,g="";function _(p){let x=Ln(ii("tune "+p)),y=()=>{let T=2+Math.floor(x()*4);return Array.from({length:16},(v,f)=>x()>(f%4===0?.85:f%2===0?.5:.14)?null:(T=Nt(T+Math.floor(x()*5)-2,0,9),T))},[E,M]=[y(),y()];m=[E,E,M,E],g=p,m.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(p,x,y,E,M){E!==g&&_(E);let T=du[y]||du.woods,v=60/T.bpm,f=p%16,S=Math.floor(p/16),P=T.chords[S%4];a.delayTime.setValueAtTime(v*.75,x),f%2&&(x+=T.swing*v/4);let R=(U,O=0)=>Gb(T.key+12*O+T.scale[(U%7+7)%7]+12*Math.floor(U/7)),N=[0,2,4,5,7,9,11];if(f===0)for(let U of[0,2,4])for(let O of[-7,7])h("sawtooth",R(P+U,1),x,v*3.95,.022,620*T.warm+M*700,r,0,O,.12);(M>.1||f%2===0)&&h("square",R(P+[0,2,4,7][m.picks[f]],2),x,v*.3,M>.1?.024:.016,(900+M*1500)*T.warm,r,.5),M>.1&&(f%2===0&&h("sawtooth",R(P,f%8===6?1:0),x,v*.42,.1,340+M*260,r),u(x,f%4===2?.09:.03,f%4===2?.05:.022,"highpass",8200)),M>.3&&(f%4===0&&d(x,.42),f%8===4&&(u(x,.15,.12,"bandpass",1900),u(x,.06,.06,"highpass",4200)),S%4===3&&f>12&&u(x,.08,.04+(f-12)*.02,"bandpass",1500));let z=m[S%4][f];if(M>.6&&z!==null&&S%8<4+(M>.85?4:0)){let U=R(P+N[z%7]%7+(z>6?7:0),2);h("triangle",U,x,v*.85,.06,2600,s,.45),h("sawtooth",U,x,v*.7,.014,1900*T.warm,s,.3,6)}},beat:p=>60/(du[p]||du.woods).bpm/4}}var Nr={volume:Nt(Bt.get("music")??.5,0,1)},pu=null,mu=null,Ho=null,qd=0,Go=0,Yd={place:"woods",seed:"",heat:0,muffled:!1};function Zd(n){Nr.volume=Nt(n,0,1),Bt.set("music",Nr.volume),mu&&(mu.gain.value=Nr.volume*1.1)}function B0(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=N0();if(s){if(pu||(Ho=s.createBiquadFilter(),Ho.type="lowpass",Ho.frequency.value=12e3,mu=s.createGain(),Ho.connect(mu).connect(r),pu=$d(s,Ho,o),Zd(Nr.volume)),Yd.muffled!==i&&Ho.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),Yd.place!==n&&(qd=Math.ceil(qd/16)*16),Yd={place:n,seed:t,heat:e,muffled:i},a||!Nr.volume||document.hidden||s.state!=="running"){Go=0;return}for(Go<s.currentTime&&(Go=s.currentTime+.05);Go<s.currentTime+.2;)pu.step(qd++,Go,n,t,e),Go+=pu.beat(n)}}function z0(n){let t=Bt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:"Press \u2191 or W just before GO",drift:l?"Tap Space or \u2193 while you steer to drift":"Tap Space while you steer to drift",release:"Let go to boost",nitro:"Press Shift to use nitro"},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,K("#tip").textContent=o?i[o]:"",K("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:u}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&u&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,Bt.set("learned2",t))},hide:()=>r("")}}var oi=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),H0=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Pi=()=>H0(new Date),Vb=()=>{let n=new Date;return n.setDate(n.getDate()-1),H0(n)};function Jd(){let n=Bt.get("streak");return n&&(n.day===Pi()||n.day===Vb())?n.n|0:0}function G0(){let n=Bt.get("streak");if(n?.day===Pi())return n.n|0;let t=Jd()+1;return Bt.set("streak",{day:Pi(),n:t}),t}function V0(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function W0(n){let t=new RegExp(`^#race=(${bd}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function Kd(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function X0(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var yl={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},k0=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function q0({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:u}){let d=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":""}`:" practice",m=[`\u{1F525} ${k0(l,"drift boost")}`,c?`\u{1F4A5} ${k0(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+d,`${i} ${e}`,`${yl[r||""]} ${oi(s)}, ${o} place`,a.map(g=>yl[g]).join(""),m.join("  "),u&&`Beat my time: ${u}`].filter(Boolean).join(`
`)}function Y0(n,t){let e={};return function(){let s=[...navigator.getGamepads?.()||[]].find(Boolean);if(!s)return!1;let r=l=>(s.buttons[l]?.value||0)>.3,o=s.axes[0]||0,a={gas:r(7)||r(0),brake:r(6)||r(1),drift:r(2),left:r(14),right:r(15),axis:Math.abs(o)<.14?0:-Math.sign(o)*Math.min(1,(Math.abs(o)-.14)/.72)**1.25};a.axis!==(e.axis||0)&&(n.axis=a.axis,e.axis=a.axis),delete a.axis;for(let l in a)a[l]!==!!e[l]&&(n[l]=a[l],e[l]=a[l]);for(let[l,c]of[["ok",0],["reset",3],["nitro",4],["nitro",5],["pause",9]])r(c)&&!e[c]&&t(l),e[c]=r(c);return!0}}var Vo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var gi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Wb=new Sr(-1,1,1,-1,0,1),jd=class extends pe{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}},Xb=new jd,ar=class{constructor(t){this._mesh=new he(Xb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Wb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var gu=class extends gi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof En?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ts.clone(t.uniforms),this.material=new En({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ar(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ml=class extends gi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},xu=class extends gi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var _u=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ht);this._width=i.width,this._height=i.height,e=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gu(Vo),this.copyPass.material.blending=Ss,this.timer=new Ga}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ml!==void 0&&(o instanceof Ml?i=!0:o instanceof xu&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var vu=class extends gi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new yt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var $0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new yt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Wo=class n extends gi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ht(t.x,t.y):new ht(256,256),this.clearColor=new yt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(r,o,{type:yn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new ln(r,o,{type:yn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new ln(r,o,{type:yn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=$0;this.highPassUniforms=Ts.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new En({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ht(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ts.clone(Vo.uniforms),this.blendMaterial=new En({uniforms:this.copyUniforms,vertexShader:Vo.vertexShader,fragmentShader:Vo.fragmentShader,premultipliedAlpha:!0,blending:zn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new yt,this._oldClearAlpha=1,this._basic=new Re,this._fsQuad=new ar(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ht(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new En({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new En({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Wo.BlurDirectionX=new ht(1,0);Wo.BlurDirectionY=new ht(0,1);var Sl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var yu=class extends gi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ts.clone(Sl.uniforms),this.material=new wo({name:Sl.name,uniforms:this.uniforms,vertexShader:Sl.vertexShader,fragmentShader:Sl.fragmentShader}),this._fsQuad=new ar(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ye.getTransfer(this._outputColorSpace)===Ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ya&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Mu={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},Ur=["shadows","glow","shake","particles"];function Z0(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function J0({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=p=>({level:p,...Mu[p],shake:s}),o=Bt.get("gfx"),a=o&&Mu[o.level]&&Ur.every(p=>typeof o[p]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(Ur.map(p=>[p,o[p]]))}:r(Z0()),h=null,u=null,d=null;function m(){u=new _u(n,new ln(1,1,{type:yn,samples:4}));let p=new Wo(new ht(256,256),.55,.4,1.75),x=p.materialHighPassFilter;x.fragmentShader=x.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),x.fragmentShader=x.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),u.addPass(new vu(t,e)),u.addPass(p),u.addPass(new yu)}function g(){let p=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(p),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!u&&m(),u&&(u.setPixelRatio(p),u.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",g),g();let _=()=>{l=!0,Bt.set("gfx",Object.fromEntries(["level",...Ur].map(p=>[p,c[p]])))};return{settings:c,watch(p){h=p,p(c)},get chosen(){return l},get match(){return Ur.every(p=>p==="shake"||c[p]===Mu[c.level][p])?c.level:""},pick(p){Object.assign(c,Mu[p],{level:p}),_(),g()},toggle(p,x){c[p]=x,_(),g()},automatic(){l=!1,Bt.set("gfx",null),Object.assign(c,r(Z0())),g()},slow(){let p={high:"medium",medium:"low"}[c.level];l||!p||(Object.assign(c,r(p)),g())},reflections(p){let x=new xr,[y,E,M]=p.sky.map(O=>new yt(O)),T=new yt(p.ground),v=new yt,f=new Qn(20,32,24),S=f.attributes.position,P=[];for(let O=0;O<S.count;O++){let q=S.getY(O)/20;q<0?v.copy(T).multiplyScalar(.45):q<.25?v.lerpColors(M,E,q*4):v.lerpColors(E,y,Math.min(1,(q-.25)*2)),P.push(v.r,v.g,v.b)}f.setAttribute("color",new Vt(P,3)),x.add(new he(f,new Re({vertexColors:!0,side:vn})));let R=(O,q)=>new Re({color:new yt(O).multiplyScalar(q)}),N=new he(new Qn(2.6,12,8),R(p.sun,6));N.position.set(8,6,16),x.add(N);for(let O of[-12,12]){let q=new he(new _n(.5,1.6,22),R(16777215,2));q.position.set(O,9,0),x.add(q)}let z=new Lo(n),U=z.fromScene(x,.02);return z.dispose(),x.traverse(O=>{O.geometry?.dispose(),O.material?.dispose()}),d?.dispose(),d=U,d.texture},render(){c.glow?u.render():n.render(t,e)}}}var Be={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},Qd={roll:[95,11],pitch:[120,13],heave:[190,13]},ks;try{ks=new Yh({canvas:K("#game"),antialias:!0})}catch(n){throw K("#nogl").hidden=!1,n}ks.shadowMap.enabled=!0;ks.shadowMap.type=br;ks.toneMapping=wr;ks.toneMappingExposure=1;Cs.anisotropy=ks.capabilities.getMaxAnisotropy();var In=new xr,be=new Xn(62,1,.5,1600),rp=new Ba(14478591,5591103,2.3);In.add(rp);In.add(new Ha(16765600,.35));var Vi=new ka(16763024,3.3);Object.assign(Vi.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});Vi.shadow.bias=-4e-4;Vi.shadow.normalBias=.03;Vi.shadow.radius=1.5;In.add(Vi,Vi.target);var cn=J0({renderer:ks,scene:In,camera:be,sun:Vi}),Rn=matchMedia("(prefers-reduced-motion: reduce)").matches,ax=D0(K("#map")),Yb=n0(K("#tach")),Wi=cs[Bt.get("car")]&&Cd(Bt.get("car"))?Bt.get("car"):"Comet",Gn=or(16777215,!1,Wi),lx=or(16777215,!0);In.add(Gn,lx);var Ae=g0(In),je=L0(In,be),Li={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168},op={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4"},ap=n=>Ci.find(t=>t.prize===n),cx=n=>!ap(n)||ul()[ap(n).name]===1,Os=Li[Bt.get("paint")]&&cx(Bt.get("paint"))?Bt.get("paint"):"White";Gn.userData.skin.color.set(Li[Os]);var We={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},lp=1/3,yi=matchMedia("(pointer: coarse)").matches,zr=z0(yi),$b=n=>{yi&&!Rn&&navigator.vibrate?.(n)},Bs=Bt.get("auto")??yi,Ru=Bt.get("help")??!0,lr=Bt.get("brakeDrift")??!0,vi=W0(location.hash),ot=null,Gt="menu",Fu={boosts:0,crashes:0},b,zs,Rl,xi,Pe=0,ze=0,Fr=0,Cu=0,cp=0,us=0,Xo=null,Iu=new B,Cn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},qo=0,El=0,wl=0,Eu=0,tp=0,K0=0,Ns=0,Tl=0,Al=0,j0=0,hx=!1,Se=null,Il=null,Yo=new Map,Zb=r0(In,be,K("#tags")),wu=()=>Se?[]:Ae,Pl=()=>Se?[...Se.peers.values()].filter(n=>n.p&&n.k===ot.id):[],hp=0,_i=(n,t=1.4)=>{K("#msg").textContent=n,cp=t},Ou=n=>"best4."+n;Bt.drop(n=>/^best[23]?\./.test(n));var Jb=[-1.05,1.05];function ux(n){if(ot?.id===n)return;ot=n.startsWith("roam")?i0(In,ot,n,e=>je.air(e)):t0(In,n,ot),je.air({rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall"}[ot.biome.storm]||ot.biome.air),ot.roam||x0(Ae,ot);for(let e of Ae)e.car.visible=!ot.roam&&!Se;document.body.classList.toggle("roam",!!ot.roam),ax.load(ot),Vi.color.set(ot.biome.light),rp.color.set(ot.biome.fill[0]),rp.groundColor.set(ot.biome.fill[1]),Vi.intensity=3.3*(ot.biome.dim||1);let t=Il=cn.reflections(ot.biome);for(let e of Yo.values())vp(e,t);for(let e of[Gn,...Ae.map(i=>i.car)])for(let i of e.userData.shiny)i.envMap=t,i.envMapIntensity=.95,i.needsUpdate=!0;Bo.envMap=t,Bo.needsUpdate=!0,ot.wet&&(ot.wet.envMap=t,ot.wet.envMapIntensity=.8),fx(cn.settings)}function fx({detail:n}){ot&&(ot.extra.visible=n);for(let t of[Gn,...Ae.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}cn.watch(fx);function Pu(n){let t=ot.S[n];b={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in Cn)Cn[e]=0;Iu.set(b.x-t.t.x*9,b.y+4.2,b.z-t.t.z*9),Ns=b.h,Tl=0,qo=b.y,El=wl=Eu=0}var Te=null,Bu=E0(In),Zn=null;function Kb(){let n=vi?.id===ot.id?vi.ghost:null,t=Object.keys(cs)[n?.car],e=Object.keys(Li)[n?.paint];Zn&&(In.remove(Zn.car),Zn=null);let i=t&&e&&wd(n.run,vi.time,ot);i&&(Zn={path:i,colour:e,car:or(Li[e],!0,t)},In.add(Zn.car))}function Jn(n){Xd(),ux(n),Te&&n!==au(Te)&&(Te=null);for(let t of Ae)t.form=Te?v0(Te,t):1;Bu.hide(),Kb(),ku(),xi=ot.roam?null:Bt.get(Ou(n)),Fu={boosts:0,crashes:0},K("#split").textContent="",zs=[],mp=[],gp=[],Rl=[],Pe=0,ze=ot.roam?0:3,Fr=0,Cu=ot.start,Xo=null,us=0,Pu(ot.roam?0:ot.start-3),je.clear(),ot.roam||ru(Ae,ot,0),Fl(),kr=0;for(let t of Ae)t.car.visible=!ot.roam&&!Se;for(let t of Ae)t.ahead=!1;Gt="race",Pn(null),K("#where").textContent=ot.roam?"":(Te?`Race ${Te.race+1} of ${Ci[Te.k].tracks.length}: `:"")+ot.name+dp(ot),ot.roam?(ot.moved(),_i("Find the gold wheels",2.2)):_i("3",1),Dn(440)}function zu(){let{nitro:n,x:t,z:e}=b;if(ot.roam){let i=ot.nearestRoad(t,e);Pu(0),Object.assign(b,{x:i.x,z:i.z,h:i.h}),Ns=i.h,Iu.set(i.x-Math.sin(i.h)*9,4.2,i.z-Math.cos(i.h)*9),ot.moved()}else Pu(Cu);b.nitro=n,Dn(220),_i(ot.roam?"Back on the road":"Back to checkpoint")}var Fs=(n,t)=>{b.boost=Math.max(b.boost,n),b.punch=1,t&&_i(t,.9),U0()};function Ul(){if(!(Gt!=="race"||ze>0)){if(b.nitro<lp-.001){_i("DRIFT TO FILL NITRO",.7),Dn(150,.08);return}b.nitro=Math.max(0,b.nitro-lp),zr.learn("nitro"),Fs(Math.min(2.6,Math.max(0,b.boost)+1.3),"NITRO")}}function Su(n){let t=b.charge;b.drifting=!1,b.charge=0,b.latch=0,!(!n||t<Be.longDrift)&&(zr.learn("drift"),Fu.boosts++,t>2.4?Fs(1.7,"MEGA BOOST"):t>1.7?Fs(1.2,"SUPER BOOST"):Fs(.8,"BOOST"))}function Fl(){for(let n of ot.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(ot.S[n.i].t.x,ot.S[n.i].t.z),0)}var kr=0,dx=()=>1+(Se?Pl().filter(n=>n.p[6]>b.i).length:Ae.filter(n=>n.i>b.i).length),Jo=n=>n+(["th","st","nd","rd"][n]||"th");function jb(){if(Se)return"";let n=Ae.filter(i=>i.i>b.i).sort((i,s)=>i.i-s.i)[0],t=n||[...Ae].sort((i,s)=>s.i-i.i)[0],e=Math.abs(t.clock-t.times[b.i]).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function ep(n,t,e,[i,s],r){Cn[t]+=((e-Cn[n])*i-Cn[t]*(Rn?2*Math.sqrt(i):s))*r,Cn[n]+=Cn[t]*r}function px(n,t,e){if(b.y>t+.25||b.air&&b.y+b.vy*n>t){b.air=!0,b.airTime+=n,b.vy-=30*n,b.y=Math.max(t,b.y+b.vy*n);return}if(b.air&&b.airTime>.25){if(cn.settings.particles)for(let i=0;i<10;i++)je.spark(b.x,b.y+.2,b.z,b.vx*.6,b.vz*.6);Dn(90,.2),us=.35,Cn.yV-=Math.min(3.4,-b.vy*.22),Cn.pitchV+=Math.min(.7,-b.vy*.05),Math.abs(Ke(b.h,e))<.25&&b.airTime>.45&&Fs(.6,"CLEAN LANDING")}b.air=!1,b.airTime=0,b.vy=Nt((t-b.y)/n,-20,15),b.y=t}function mx(n){ep("roll","rollV",Nt(b.latG/42,-1,1)*.085,Qd.roll,n),ep("pitch","pitchV",-Nt(b.longG/36,-1,1)*.065,Qd.pitch,n),ep("y","yV",b.air?.06:-Math.min(.05,Math.abs(b.longG)*.0012),Qd.heave,n)}function Qb(n,t){let e=(r,o,a)=>{b.x+=r*a,b.z+=o*a;let l=b.vx*r+b.vz*o;if(l>=0)return;let c=Math.hypot(b.vx,b.vz);b.vx-=r*l,b.vz-=o*l;let h=Math.hypot(b.vx,b.vz),u=c*(1-Nt((-l-4)/80,0,.35));h>1&&h<u&&(b.vx*=u/h,b.vz*=u/h),(t||c>8)&&(b.h+=Math.sign(Ke(b.h,Math.atan2(h>1?b.vx:o,h>1?b.vz:-r)))*3*n),-l>9&&b.scrape<=0&&(Dn(110,.12),us=Math.min(.5,-l/40),b.scrape=.25)};for(let r of ot.near(b.x,b.z)){let o=b.x-r.x,a=b.z-r.z,l=Math.hypot(o,a),c=r.r+1.1;l<c&&l>.01&&b.y<2.5&&e(o/l,a/l,c-l)}let i=Math.hypot(b.x,b.z);i>ot.edge&&e(-b.x/i,-b.z/i,i-ot.edge),px(n,ot.heightAt(b.x,b.z),Math.atan2(b.vx,b.vz)),mx(n);let s=ot.update(b,n);s&&(_i(s.text,s.secs),Dn(s.tone,.2)),b.wrong=0}function gx(n){if(ze>0){let Z=We.gas||Bs&&yi&&We.drift;Z&&Xo===null&&(Xo=ze),Z||(Xo=null);let G=Math.ceil(ze);ze-=n,Math.ceil(ze)<G&&(_i(ze>0?String(Math.ceil(ze)):"GO",.8),Dn(ze>0?440:880,.25),ze<=0&&Xo!==null&&Xo<.7&&(Fs(1.1,"PERFECT START"),zr.learn("start")));return}Pe+=n,b.hurt-=n,b.boost-=n,b.scrape-=n,b.tap-=n,b.punch=Math.max(0,b.punch-n*2.5);let t=We.gas||Bs&&!We.brake;ot.roam&&ot.surface(b);let{S:e,biome:i,roam:s}=ot,r=e[b.i],o=Math.sin(b.h),a=Math.cos(b.h),l=b.vx*o+b.vz*a,c=b.vx*a-b.vz*o,h=Math.hypot(b.vx,b.vz),u=Math.atan2(b.vx,b.vz),d=b.boost>0,m=b.draft>.3,g=cs[Wi],_=Be.top+g.top+(d?Be.boostExtra:0)+(m?6:0),p=Nt((We.left?1:0)-(We.right?1:0)+(We.axis||0),-1,1),x=Math.abs(p)>.2?Math.sign(p):0;if(b.steer+=(p-b.steer)*Math.min(1,n*10),b.air)b.yaw=b.steer*.7,b.lead=0,b.h+=b.yaw*n;else{if(!b.drifting&&(We.drift||We.brake&&lr||b.tap>0)&&x!==0&&l>Be.driftFrom&&(b.drifting=!0,b.latch=x,b.kick=.16,b.loose=0,b.charge=0),b.drifting&&(We.drift&&x!==0&&(b.latch=x),b.loose=x===b.latch||We.drift?0:b.loose+n,l<14?Su(!1):b.loose>(x===-b.latch?.12:.25)&&Su(!0)),b.drifting&&Math.abs(b.steer)>.3){let xt=n*(.6+.4*Math.abs(b.steer)),It=b.charge;b.charge+=xt,b.nitro=Math.min(1,b.nitro+xt*Be.fill),It<Be.longDrift&&b.charge>=Be.longDrift&&Dn(990,.09,.05)}let Z=b.drifting;t&&(l<-.5?l+=Be.brake*n:l+=(Be.accel*g.accel*(1-Nt(l/_,0,1)**2.2)+1)*n),d&&l<_&&(l=Math.min(_,l+30*n)),m&&t&&(l+=7*n),We.brake&&(l-=(l>1?Z?9:Be.brake:l>-12?14:0)*n),!t&&!We.brake&&(l-=l*.45*n),l>_&&(l-=(l-_)*1.6*n),r.patch&&i.patchName!=="ice"&&!d&&(l-=l*.22*n),s||(l-=(e[Math.min(ot.n,b.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[b.i].t.x*o+e[b.i].t.z*a));let G=r.patch?i.grip*g.loose:Be.grip*g.grip*(i.slick||1);Z&&(G=Math.min(G,Be.driftGrip));let X=c*(1-Math.exp(-G*n));if(c-=X,Z){let xt=Math.max(0,l)*Math.tan(Be.slip),It=Math.abs(c)-xt;It>0&&(c=Math.sign(c)*xt,X+=Math.sign(X)*It),l+=Math.abs(X)*.55}let ct=Nt(l/12,-1,1);t&&l>=-.5&&ct<.4&&(ct=.4);let ut=b.steer*(Z?Be.driftTurn:Be.turn)*ct/(1+Math.max(0,l-24)*.013);if(b.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,Z&&(s||(ut+=(e[Math.min(ot.n,b.i+6)].curve*Math.max(0,l)-ut)*Be.assist),ut-=Math.sign(b.lead)*Math.max(0,Math.abs(b.lead)-.3)*Be.steady),Ru&&!s&&!Z){let xt=e[Math.min(ot.n,b.i+5)].t,It=Ke(Math.atan2(xt.x,xt.z),b.h);Math.sign(It)===Math.sign(ut)&&Math.abs(It)<1.5&&(ut*=Nt(1-(Math.abs(It)-.22)/.3,0,1))}let Tt=$e(Be.turnInSlow,Be.turnInFast,Nt(Math.abs(l)/Be.top,0,1));b.yaw+=(ut-b.yaw)*(1-Math.exp(-Tt*n));let st=b.yaw;Z&&b.kick>0&&(st+=b.latch*Be.kick,b.kick-=n);let vt=Ke(Math.atan2(r.t.x,r.t.z),b.h);!s&&Z&&Math.abs(vt)>1.05&&Math.sign(st)===Math.sign(vt)&&(st=b.yaw=0),b.h+=st*n}b.vx=o*l+a*c,b.vz=a*l-o*c,b.x+=b.vx*n,b.z+=b.vz*n;let y=Math.hypot(b.vx,b.vz),E=b.air||ze>0?0:Nt((y-h)/n,-45,45),M=b.air||h<3?0:Nt(y*Ke(u,Math.atan2(b.vx,b.vz))/n,-45,45);if(b.longG+=(E-b.longG)*Math.min(1,n*14),b.latG+=(M-b.latG)*Math.min(1,n*14),s)return Qb(n,t);let T=b.i,v=1/0;for(let Z=Math.max(0,b.i-8);Z<=Math.min(ot.n,b.i+12);Z++){let G=(e[Z].pos.x-b.x)**2+(e[Z].pos.z-b.z)**2;G<v&&(v=G,T=Z)}b.i=T;let f=e[T],S=Math.atan2(f.t.x,f.t.z),P=(b.x-f.pos.x)*f.r.x+(b.z-f.pos.z)*f.r.z,R=(b.x-f.pos.x)*f.t.x+(b.z-f.pos.z)*f.t.z,N=ae-.55;if(b.rub=Math.max(0,b.rub-n*.8),Math.abs(P)>N){let Z=Math.sign(P),G=P-Z*N;b.x-=f.r.x*G,b.z-=f.r.z*G;let X=b.vx*f.r.x+b.vz*f.r.z;if(X*Z>0){let ct=Math.hypot(b.vx,b.vz),ut=Math.abs(X),Tt=b.vx*f.t.x+b.vz*f.t.z,st=Math.sign(Tt)||(Math.cos(Ke(b.h,S))<0?-1:1);Tt=st*Math.max(Math.abs(Tt),ct*(1-Nt((ut-4)/80,0,Be.railHit))),b.rub=Math.min(1,b.rub+n*2.6),Tt-=st*Math.max(0,Math.abs(Tt)-Be.railSpeed)*b.rub**1.5*Be.railDrag*n,b.vx=f.t.x*Tt,b.vz=f.t.z*Tt;let vt=S+(st<0&&ct>12?Math.PI:0),xt=Ke(b.h,vt),It=Z*(Math.sin(b.h)*f.r.x+Math.cos(b.h)*f.r.z)>.05;ut>7&&It?b.h+=xt*.7:(It||ct<8)&&(t||ct>8)&&(b.h+=Math.sign(xt)*Math.min(Math.abs(xt),2.8*n)),ut>9&&b.scrape<=0&&(Dn(110,.12),us=Math.min(.5,ut/40)),ut>22&&b.drifting&&Su(!1)}Math.hypot(b.vx,b.vz)>8&&(b.scrape=.12,cn.settings.particles&&Math.random()<n*90&&je.spark(b.x+f.r.x*Z*.9,b.y+.5,b.z+f.r.z*Z*.9,b.vx*.5,b.vz*.5)),P=Z*N}if(T===0&&R<0){b.x-=f.t.x*R,b.z-=f.t.z*R,b.vx=b.vz=0;let Z=Ke(b.h,S);t&&(b.h+=Math.sign(Z)*Math.min(Math.abs(Z),2.8*n))}let z=e[Nt(T+(R>=0?1:-1),0,ot.n)],U=Nt(Math.abs(R)/Tn,0,1),O=(Math.abs(z.lift-f.lift)>1?f.y:f.y+(z.y-f.y)*U)+wn({bank:f.bank+(z.bank-f.bank)*U},P);px(n,O,S),mx(n);for(let Z of ot.pads)!b.air&&Math.hypot(Z.x-b.x,Z.z-b.z)<3&&b.boost<.9&&Fs(1.1,"BOOST PAD");for(let Z of ot.hazards){let G=Math.hypot(Z.x-b.x,Z.z-b.z),X=b.y-Z.y<1.6;if(!Z.hit&&X&&G<2.3)Z.hit=!0,Z.fly={x:b.vx*.7,y:9,z:b.vz*.7},gp.push({at:Pe,hz:Z,fly:{...Z.fly}}),b.vx*=.55,b.vz*=.55,b.hurt=1,b.boost=0,Su(!1),us=.6,Fu.crashes++,_i("CRASH!"),Dn(70,.35,.14),$b(60);else if(!Z.hit&&!Z.passed&&b.i>Z.i&&(Z.passed=!0,X&&G<4.2&&Math.hypot(b.vx,b.vz)>30&&(Fs(.45,"NEAR MISS"),cn.settings.particles)))for(let ct=0;ct<9;ct++)je.spark((b.x+Z.x)/2,b.y+.5+Math.random(),(b.z+Z.z)/2,b.vx*.7,b.vz*.7)}ru(Ae,ot,n,b.i);for(let Z of wu())Z.i>b.i+2?Z.ahead=!0:Z.ahead&&b.i>Z.i+2&&(Z.ahead=!1,_i(`Passed ${Z.name}!`,.9),Dn(600,.12));let q=!1;for(let Z of wu()){let G=(Z.x-b.x)*o+(Z.z-b.z)*a,X=Math.abs((Z.x-b.x)*a-(Z.z-b.z)*o);G>3&&G<18&&X<2.2&&l>30&&(q=!0)}let V=b.draft;b.draft=q?b.draft+n:Math.max(0,b.draft-n*2),V<=.3&&b.draft>.3&&_i("SLIPSTREAM",.8),b.draft>1.6&&(Fs(.9,"SLINGSHOT"),b.draft=0);for(let Z of wu()){let G=b.x-Z.x,X=b.z-Z.z,ct=Math.hypot(G,X);if(ct<2.5&&ct>.01&&Math.abs(b.y-Z.car.position.y)<2){let ut=(2.5-ct)*.5;b.x+=G/ct*ut,b.z+=X/ct*ut,us=Math.max(us,.12)}}if(Fr<ot.cps.length&&T>=ot.cps[Fr]){Cu=ot.cps[Fr];let Z=xi?.splits?.[Fr];Rl.push(Pe),Fr++,_i(`Checkpoint ${Fr} \xB7 ${Jo(dx())}`);let G=Pe-(Z||Ae[0].times[Cu]),X=G<0;if(K("#split").textContent=`${X?"\u2212":"+"}${Math.abs(G).toFixed(2)}`,!Z){let ct=document.createElement("span");ct.textContent=" to gold",K("#split").append(ct)}K("#split").className=X?"gain":"loss",hp=3,Dn(X?780:560)}b.wrong=Math.abs(Ke(b.h,S))>2&&Math.hypot(b.vx,b.vz)>3?b.wrong+n:0,b.wrong>1&&_i("WRONG WAY  (R to reset)",.3);let Y=Math.floor(Pe*20);for(;zs.length<=Y;)zs.push([+b.x.toFixed(2),+b.y.toFixed(2),+b.z.toFixed(2),+_p().toFixed(3)]),mp.push(R0(b,Cn,Ae));T>=ot.finish&&tE()}var dp=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:""),pp="",Lu="";function tE(){Gt="done",xx=1.5;let n=!xi||Pe<xi.time,t=1+(Se?Pl().filter(u=>u.time&&u.timeOn===ot.id&&u.time<Pe).length:Ae.filter(u=>u.i>=ot.finish).length);n&&Bt.set(Ou(ot.id),{time:Pe,splits:Rl,path:zs});let e=Ae.find(u=>Pe<=u.finishTime)?.medal;d0(e,ot.id);let i=[...Ae].reverse().find(u=>u.finishTime<Pe);kr=1.6,K("#resTitle").textContent=e&&!Te?`${e} medal, ${Jo(t)} place`:`${Jo(t)} place`,K("#resTime").textContent=oi(Pe);let s=xi&&Math.abs(Pe-xi.time)<.005;K("#resNote").textContent=s?`Exactly your best (${oi(xi.time)})`:n?xi?`New best, ${(xi.time-Pe).toFixed(2)} s faster`:"First finish on this track":`+${(Pe-xi.time).toFixed(2)} s off your best (${oi(xi.time)})`,K("#resGoal").textContent=i?`Only ${(Pe-i.finishTime).toFixed(2)} s off the ${i.medal.toLowerCase()} time`:"You beat the gold time",K("#resMedals").replaceChildren(...Ae.map(u=>Sx(u,Pe<=u.finishTime,`${u.medal}
${oi(u.finishTime)}`)));let r=X0(Rl,Pe,Ae,[...ot.cps,ot.finish]);K("#resPace").textContent=r.map(u=>yl[u]).join(" "),K("#resPace").ariaLabel="Pace, part by part: "+r.map(u=>u.toLowerCase()||"slower than bronze").join(", "),K("#resWhere").textContent=`${Qe[ot.biomeName].emoji} ${ot.name}${dp(ot)}`,Te&&y0(Te,[{name:Dr,at:Pe},...Ae.map(u=>({name:u.name,at:Pe+(u.finishTime-u.clock)/u.form}))].sort((u,d)=>u.at-d.at).map(u=>u.name)),iE();let o=V0(Rl,Pe,xi);K("#resSplits").replaceChildren(...o.map((u,d)=>{let m=document.createElement("li"),g=Math.abs(u)<.005;return m.className=g?"":u<0?"gain":"loss",m.textContent=`Part ${d+1}
${g?"even":(u<0?"\u2212":"+")+Math.abs(u).toFixed(2)}`,m})),K("#resSplits").hidden=!o.length;let a=ot.id===Pi()?G0():0;K("#resStreak").textContent=a>1?`${a} days in a row on the daily track`:"";let l=vi?.id===ot.id?Pe-vi.time:null;K("#resChallenge").textContent=l===null?"":l<0?`You beat their time by ${(-l).toFixed(2)} s. Send it back!`:`${l.toFixed(2)} s behind the time you were sent`;let c=Kd(ot.id,Pe);pp=q0({game:Ai.gameName,id:ot.id,name:ot.name,emoji:ot.biome.emoji,time:Pe,medal:e,place:Jo(t),pace:r,...Fu,days:a,link:c});let h=(u,d)=>Object.keys(u).indexOf(d).toString(36);Lu=ot.id&&Kd(ot.id,Pe,`${h(cs,Wi)}${h(Li,Os)}${Ed(zs,Pe,ot)}`),K("#shareGhost").textContent="Send my ghost",K("#shareGhost").hidden=!Lu,K("#share").textContent="Share result",Se&&Se.done(ot.id,+Pe.toFixed(2)),Ex(),Pn("results"),[523,659,784].forEach((u,d)=>setTimeout(()=>Dn(u,.2),d*130))}var an="",mp=[],gp=[],Or=null,xx=0,Ue=C0(be);Rn&&(Ue.shot="Chase");function _x(n){if(n!=="photo"&&!Or){if(zs.length<40)return;Or={car:{...b},clocks:Ae.map(t=>t.clock)},Ue.load({track:ot,path:zs,tape:mp,hits:gp}),je.clear(),Fl(),kr=0}an=n}function ku(){Or&&(Object.assign(b,Or.car),Ae.forEach((n,t)=>{n.clock=Or.clocks[t],ot.roam||ou(n,ot)}),je.clear()),an="",Or=null,Ue.paused=!1}function eE(n){Ue.play(n)&&(je.clear(),Fl());let t=Ue.pose(b,Cn);Ae.forEach((e,i)=>{e.clock=t?t[i]:Ue.time,ou(e,ot)});for(let{hz:e,fly:i}of Ue.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});an==="watch"&&document.activeElement!==K("#filmAt")&&(K("#filmAt").value=Ue.time),K("#filmTime").textContent=oi(Ue.time)}function vx(n){_x(n),an===n&&(K("#film").dataset.how=n,K("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",K("#filmAt").max=Ue.length,K("#filmNote").textContent="Drag the picture to look around",Ol(),Pn("film"))}function xp(){if(an==="photo")return an="",Pn("pause");Rn||Se?ku():an="back",Pn("results")}function Ol(){K("#filmPlay").textContent=Ue.paused?"Play":"Pause",K("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[Ue.speed]}`,K("#filmShot").textContent=`Camera: ${Ue.shot}`}var nE=()=>{an==="watch"&&Ue.shot!=="Free"&&(Ue.shot="Free",Ue.free.yaw=Math.atan2(be.position.x-b.x,be.position.z-b.z),Ol())},Tu=(n,t,e=1)=>{nE();let i=Ue.free;i.yaw+=n,i.up=Nt(i.up+t,.02,1.45),i.far=Nt(i.far*e,3.6,40)};function iE(){K("#resCup").hidden=!Te,K("#again").textContent=Te?ko(Te)?"To the podium":"Next race":"Race again",Te&&(K("#resCupName").textContent=`${Ci[Te.k].name}, ${ko(Te)?"final points":`after race ${Te.race} of ${Ci[Te.k].tracks.length}`}`,K("#resCupList").replaceChildren(...Ld(Te).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===Dr&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function yx(n){let t=lu();if(Se){K("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Te=t?.k===n?t:Pd(n,K("#cupLevel").value),Jn(au(Te))}function sE(){let n=Ld(Te),t=1+n.findIndex(o=>o.name===Dr),{name:e,prize:i}=Ci[Te.k],s=ul()[e]===1;ku(),M0(Te,t),Bt.set("cupLevel",Te.level),Gt="podium";let r=Bu.show(ot,n.map(o=>o.name===Dr?{me:!0}:{car:Ae.find(a=>a.name===o.name).car}));Object.assign(b,{x:r.x,y:r.y,z:r.z,h:r.h,i:ot.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Al=0;for(let o in Cn)Cn[o]=0;je.clear(),kr=t<4?6:0,K("#podTitle").textContent=`${Dd[t]||"\u{1F3C1}"} ${Jo(t)} in the ${e}`,K("#podText").textContent=t===1?s?`You won it again, on ${Te.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,K("#podList").replaceChildren(...n.map(o=>{let a=document.createElement("li"),l=document.createElement("b");return o.name===Dr&&(a.className="you"),l.textContent=o.points,a.append(o.name+" ",l),a})),K("#podAgain").onclick=(o=>()=>yx(o))(Te.k),Te=null,Rx(),Pn("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((o,a)=>setTimeout(()=>Dn(o,.3),a*170))}function Mx(){K("#cupList").replaceChildren(...S0(yx)),K("#cupLevel").value=hl[Bt.get("cupLevel")]?Bt.get("cupLevel"):"Normal",K("#cupNote").textContent=lu()?"You can carry on with the cup you started. Starting another one replaces it.":""}function Sx(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var _p=(n=b)=>n.h+(n.drifting?n.steer*.2:0);function vp(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=cn.settings.detail?1:0}function rE(n,t){let e=new Set;for(let r of an&&an!=="photo"?[]:Pl()){let o=Yo.get(r.id);o&&o.userData.paint!==r.paint&&(o.userData.skin.color.set(Li[r.paint]),o.userData.paint=r.paint),o&&o.userData.kind!==r.car&&(In.remove(o),o=null),o||(o=or(Li[r.paint],!1,r.car),o.userData.kind=r.car,o.userData.paint=r.paint,In.add(o),Yo.set(r.id,o),Il&&vp(o,Il),o.position.set(r.p[0],r.p[1],r.p[2]));let[a,l,c,h,u,d]=r.p,m=Math.min(.4,(t-r.seen)/1e3),g=a+u*m,_=c+d*m,p=Math.hypot(g-o.position.x,_-o.position.z)>20?1:1-Math.exp(-12*n);o.position.set($e(o.position.x,g,p),$e(o.position.y,l,p),$e(o.position.z,_,p)),o.rotation.y+=Ke(o.rotation.y,h)*p;for(let x of o.userData.wheels)x.spin.rotation.x+=Math.hypot(u,d)*n/.52;e.add(r.id)}let i=Gt==="race"||Gt==="paused"||Gt==="done",s=Zn?.car.visible?[{id:"ghost",name:"Their ghost",colour:op[Zn.colour],x:Zn.car.position.x,y:Zn.car.position.y,z:Zn.car.position.z,h:Zn.car.rotation.y}]:[];Zb.update(i&&(!an||an==="photo")?Pl().map(r=>{let o=Yo.get(r.id);return{id:r.id,name:`${r.paint} ${r.car}`,colour:op[r.paint],x:o.position.x,y:o.position.y,z:o.position.z,h:o.rotation.y}}).concat(s):[],b,n);for(let[r,o]of Yo)o.visible=e.has(r)&&Gt!=="menu",(Se&&!Se.peers.has(r)||!Se)&&(In.remove(o),Yo.delete(r))}function bx(){let n=document.createElement("li");n.textContent=`You: ${Os} ${Wi}`,K("#mpList").replaceChildren(n,...Se?[...Se.peers.values()].map(t=>{let e=document.createElement("li");return e.textContent=`Friend: ${t.paint} ${t.car}`,e}):[])}function Ex(){let n=Se&&!ot.roam?[...Se.peers.values()].filter(t=>t.time&&t.timeOn===ot.id):[];K("#resFriends").hidden=!n.length,K("#resFriends").replaceChildren(...n.map(t=>{let e=document.createElement("li");return e.textContent=`${t.paint} ${t.car}: ${oi(t.time)}`,e}))}var oE=(n=Or?.car||b)=>({k:Gt==="menu"||!n?"":ot.id,p:n?[n.x,n.y,n.z,_p(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function hs(n){let t=!!(Ai.multiplayer.url&&Ai.multiplayer.key),e=Bt.get("mpAge");K("#mpWho").hidden=!t,K("#mpAge").hidden=!t||e!==null,K("#mpOut").hidden=!t||!!Se||e!==!0,K("#mpIn").hidden=!Se,K("#mpRoom").textContent=Se?Se.code:"",n!==void 0?K("#mpNote").textContent=n:t?e===!1&&(K("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):K("#mpNote").textContent="Playing with friends isn't switched on yet.",bx()}var Q0=null,up=0,aE=()=>Q0||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{Q0=null,e.remove(),t()},document.head.append(e)});async function wx(n){if(Bt.get("mpAge")!==!0)return;Tx(),hs("Joining\u2026");let t=++up,e;try{e=await aE()}catch{return hs("Can't load the friends part of the game. Check your connection and try again.")}t!==up||Se||(Se=e.joinRoom(Ai.multiplayer,n,{paint:Os,car:Wi},{paint:Object.keys(Li),car:Object.keys(cs)},oE,{players(){bx()},go(i){Gt==="race"&&ot.id===i&&!ot.roam||Jn(i)},done(){Gt==="done"&&Ex()},status(i){i==="full"?(Se=null,hs(`That room is full (${4} players).`)):hs(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection and try again.")}}),hs("Joining\u2026"))}function Tx(){up++;let n=Se;Se=null,n?.leave(),hs("")}function tx(n,t){let e=Math.max(0,Pe-Uu)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(Gt==="race"||Gt==="paused")&&ze<=0&&!!r,n.visible&&(n.position.set($e(s[0],r[0],o),$e(s[1],r[1],o),$e(s[2],r[2],o)),n.rotation.y=s[3]+Ke(s[3],r[3])*o)}function Du(n,t){let e=Math.hypot(b.vx,b.vz),i=Gt==="race"||!!an,s=b.boost>0&&i,r=Math.sin(b.h),o=Math.cos(b.h),a=Gn.userData;Gn.position.set(b.x,b.y,b.z),Gn.rotation.y=_p();let l=Rn?.5:1;a.body.rotation.z=Nt(Cn.roll,-.12,.12)*l,a.body.rotation.x=Nt(Cn.pitch+(b.air?-.06:0),-.11,.11)*l,a.body.position.y=Nt(Cn.y,-.22,.1)*l;for(let V of ot.hazards)V.fly&&V.hit&&Gt!=="paused"&&(V.mesh.position.x+=V.fly.x*n,V.mesh.position.y+=V.fly.y*n,V.mesh.position.z+=V.fly.z*n,V.fly.y-=24*n,V.mesh.rotation.x+=9*n,V.mesh.position.y<-60&&(V.fly=null));let c=We.brake&&Gt==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,Al=$e(Al,b.air?0:Math.atan(ot.S[b.i].bank),Math.min(1,n*10)),Gn.rotation.z=Al;for(let V of a.flames)V.visible=s,s&&V.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Rn?1:.75+Math.random()*.6);let{particles:h,shake:u}=cn.settings,d=!!ot.biome.storm,m=!ot.roam&&!!ot.S[b.i].tunnel;for(let V of a.wheels)V.spin.rotation.x+=e*n/.52,V.front&&(V.hub.rotation.y=Nt(b.steer*.42-(b.drifting?b.lead*.9:0),-.5,.5));if(i&&!b.air&&ze<=0){let V=!b.drifting&&Math.abs(b.steer)>.8&&e>32;if(Jb.forEach((Y,Z)=>{let G=b.x-r*1.32+o*Y,X=b.z-o*1.32-r*Y,ct=b.y+Math.sin(Al)*Y;b.drifting&&je.mark(Z,G,ct,X),h&&(b.drifting?(Math.random()<n*40&&je.puff(G,ct+.35,X,b.charge>2.4?16743092:b.charge>1.7?16755797:b.charge>=Be.longDrift?8837375:16053752,-b.vx*.1,1.4,-b.vz*.1,.7,2.5,.7,.42),b.charge>=Be.longDrift&&Math.random()<n*14&&je.spark(G,ct+.1,X,b.vx*.55,b.vz*.55)):d&&e>16&&!ot.S[b.i].tunnel?Math.random()<n*e*.5&&je.puff(G,ct+.25,X,ot.biome.dust,b.vx*.35,1.6,b.vz*.35,.5,3,.4,.3):ot.S[b.i].patch&&e>10?Math.random()<n*25&&je.puff(G,ct+.3,X,ot.biome.dust,-b.vx*.08,1,-b.vz*.08):V&&Math.random()<n*40&&je.puff(G,ct+.25,X,14672874,b.vx*.6,.7,b.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(We.gas||Bs)&&!We.brake)for(let Y of[-.55,.55])Math.random()<n*10&&je.puff(b.x-r*2.45+o*Y,b.y+.47,b.z-o*2.45-r*Y,11449792,b.vx*.86,.4,b.vz*.86,.24,1.2,.2,.3)}if((!b.drifting||b.air||!i)&&je.lift(),je.streak(n,e,Rn||Gt!=="race"?0:Math.max(Nt((e-38)/30,0,1)*.55,b.draft>.1?.8:0)),kr>0&&!Rn&&h){kr-=n;for(let V=0;V<3;V++)je.puff(b.x+r*12+(Math.random()-.5)*14,b.y+6+Math.random()*3,b.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}je.update(n),je.drift(n,be.position,!m&&!Rn&&(h||!!ot.biome.storm),!h);let g=Gt==="race"||an==="watch"&&!Ue.paused;if(F0(g||Gt==="menu"?ot.biome.storm:"",m),d&&h&&i&&ze<=0){for(let V of wu())if(Math.abs(V.i-b.i)<45&&Math.random()<n*14){let Y=ot.S[V.i].t;je.puff(V.x-Y.x*1.6,V.car.position.y+.4,V.z-Y.z*1.6,ot.biome.dust,Y.x*14,1.8,Y.z*14,.55,3.4,.5,.3)}}tx(lx,xi?.path),Zn&&tx(Zn.car,Zn.path);let _=be.aspect<1?1.3:1,p=Br==="Far"?1.6:1,x=(8.4+(s&&!Rn?1.2:0))*_*p,y=b.drifting?b.h+Ke(b.h,Math.atan2(b.vx,b.vz))*.5:b.h;if(Rn||Gt!=="race")Ns=y,Tl=0;else for(let V=n;V>0;V-=.01){let Y=Math.min(.01,V);Tl+=(Ke(Ns,y)*200-Tl*24)*Y,Ns+=Tl*Y}let E=new B(b.x-Math.sin(Ns)*x,b.y+3.35*_*p,b.z-Math.cos(Ns)*x);Iu.lerp(E,1-Math.exp(-11*n)),be.position.copy(Iu);let M=b.vx*o-b.vz*r,T=!Rn&&Gt==="race";for(let V=n;V>0;V-=.01){let Y=Math.min(.01,V);Eu+=(((T?Nt(-M*.09,-1.7,1.7):0)-wl)*55-Eu*11)*Y,wl+=Eu*Y,El+=((b.y+(T?Cn.y*2.2:0)-qo)*110-El*15)*Y,qo+=El*Y}T||(qo=b.y,El=0),be.position.x+=Math.cos(Ns)*wl,be.position.z-=Math.sin(Ns)*wl,be.position.y=qo+3.35*_*p,us=Math.max(0,us-n*1.6);let v=u?us+(s?.06:0)+Nt((e-42)/12,0,1)*.055:0;if(be.position.x+=(Math.random()-.5)*v,be.position.y+=(Math.random()-.5)*v,be.lookAt(b.x+r*6,$e(b.y,qo,.5)+1.5,b.z+o*6),Br==="Bonnet"&&Gt!=="menu"){let V=Math.sin(y),Y=Math.cos(y);be.position.set(b.x+V*.8,b.y+1.62,b.z+Y*.8),be.position.x+=(Math.random()-.5)*v*.4,be.position.y+=(Math.random()-.5)*v*.4,be.lookAt(b.x+V*14,b.y+1.1,b.z+Y*14)}if(Gt==="podium")Bu.film(be,n);else if(Mp){$o+=Rn?0:n*.35;let V=be.aspect<1?9.5:7.4;be.position.set(b.x+Math.sin(b.h+$o)*V,b.y+2.3,b.z+Math.cos(b.h+$o)*V),be.lookAt(b.x,b.y+.75,b.z)}else if(Gt==="menu"){$o+=Rn?0:n*.13;let V=b.h+Math.sin($o)*.55-.35,Y=be.aspect<1?17:13;be.position.set(b.x+r*3+Math.sin(V)*Y,b.y+2.6,b.z+o*3+Math.cos(V)*Y),be.lookAt(b.x+r*3,b.y+1.1,b.z+o*3)}Ix(Gt==="podium"||Gt==="menu"||Gt==="done"&&an!=="watch"),tp=$e(tp,Rn||Gt!=="race"?0:Nt(Cn.roll,-.1,.1)*.45,Math.min(1,n*6)),be.rotateZ(-tp);let f=Rn?64:62+Nt(e/Be.top,0,1.2)**1.5*17+(s?7+b.punch*9:0);be.fov=$e(be.fov,f,Math.min(1,n*(s&&b.punch>.5?10:5))),be.updateProjectionMatrix(),an&&Ue.film(b,n),rE(n,performance.now()),ot.sky.position.set(be.position.x,0,be.position.z),ot.roam&&ot.frame(b,Gt==="paused"?0:n);for(let V of ot.slices)V.visible=V.userData.z-b.z>-350&&V.userData.z-b.z<750;Vi.position.set(b.x-38,b.y+44,b.z-28),Vi.target.position.set(b.x,b.y,b.z),K("#time").textContent=oi(Pe),hp>0&&(hp-=n)<=0&&(K("#split").textContent="");let S=K("#lights"),P=Gt==="race"&&!ot.roam&&Pe<.8?ze>0?String(3-Math.ceil(ze)+1):"go":"";S.dataset.n!==P&&(S.dataset.n=P),S.classList.toggle("now",ze>0&&ze<.7);let R=Math.round(e*3.6);K("#speed").textContent=R,K("#gear").textContent=Yb.draw(R,s,n),K("#place").textContent=ot.roam?ot.count():Jo(dx()),(K0-=n)<=0&&(K0=.2,K("#gap").textContent=Gt==="race"&&ze<=0&&!ot.roam?jb():""),K("#progress").style.width=Nt((b.i-ot.start)/(ot.finish-ot.start),0,1)*100+"%";let N=b.nitro>=lp-.001&&Gt==="race"&&ze<=0;K("#charge").style.width=b.nitro*100+"%",K("#meter").classList.toggle("ready",N),K("#tNitro").classList.toggle("ready",N);let z=N?yi?"NITRO READY":hx?"NITRO \xB7 PRESS RB":"NITRO \xB7 PRESS SHIFT":"NITRO";K("#meterName").textContent!==z&&(K("#meterName").textContent=z),K("#rush").classList.toggle("on",s&&!Rn);let U=0,O=Nt(Math.round(e*1.8/Tn),25,70);for(let V=b.i+8;V<Math.min(ot.n,b.i+O);V++)if(Math.abs(ot.S[V].curve)>.016){U=Math.sign(ot.S[V].curve);break}(Gt!=="race"||ze>0)&&(U=0),U!==j0&&(j0=U,K("#turn").textContent=U?U>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",U&&Dn(U>0?700:760,.07,.045)),Gt==="race"?zr.update({counting:ze>0,bend:U,speed:e,drifting:b.drifting,ready:b.charge>=Be.longDrift,nitro:N}):zr.hide(),ax.draw(b,Se?Pl().map(V=>({x:V.p[0],z:V.p[2],paint:parseInt(op[V.paint].slice(1),16)})):ot.roam?[]:Ae,Li[Os]);let q=b.drifting&&!b.air?Nt(.35+Math.abs(Ke(b.h,Math.atan2(b.vx,b.vz)))*1.2,0,1):0;uu(g,e,q,s,Gt==="race"&&b.scrape>0),Ax()}var bl=0;function Ax(){let n=ot.roam?.3:Nt((b.i-ot.start)/(ot.finish-ot.start),0,1),t=Gt==="podium"?.9:Gt==="paused"?bl:Gt!=="race"?0:ze>0?.2:b.boost>0||b.charge>1?1:n>.8?.9:.4+n*.4;bl+=(t-bl)*(t>bl?.05:.01),B0(ot.roam?ot.placeAt(b):ot.biomeName,ot.id,bl,Gt==="paused")}function Pn(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&K(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==Mp&&cE(n==="garage"),n==="title"&&ot&&lE()}function lE(){let n=Bt.get(Ou(ot.id)),t=vi?.id===ot.id,e=n&&Ae.find(r=>n.time<=r.finishTime)?.medal,i=Qe[ot.biomeName];K("#trackName").textContent=`${i.emoji} ${ot.id===Pi()?"Today: ":""}${ot.name}, ${i.label}${dp(ot)}`,K("#bestLine").textContent=n?`Your best on this track: ${oi(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Can you beat all three?",K("#titleMedals").replaceChildren(...Ae.map(r=>Sx(r,n&&n.time<=r.finishTime,`${r.name}
${r.medal} ${oi(r.finishTime)}`)));let s=Jd();K("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",K("#challenge").hidden=!t,t&&(K("#challenge").textContent=`You've been challenged: beat ${oi(vi.time)} on this track.${vi.ghost?" Their ghost will race you.":""}`),K("#daily").textContent=t?"Race the challenge":"Race today's track",K("#toToday").hidden=!t||ot.id===Pi()}function Hu(){ku(),Gt="menu",Te=null,Bu.hide(),ux(vi?.id||Pi()),Pu(ot.start-3),Pe=0,je.clear(),ru(Ae,ot,0),Fl(),kr=0,Pn("title")}var Gu=()=>{if(Gt==="race"){Gt="paused";for(let n in We)We[n]=!1;Pn("pause")}},yp=()=>{Gt==="paused"&&(Gt="race",Pn(null))};document.title=`${Ai.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Ai.gameName);var Rx=()=>K("#paints").replaceChildren(...Object.entries(Li).map(([n,t])=>{let e=document.createElement("button"),i=cx(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===Os),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(Gn.userData.skin.color.set(t),K("#paintNote").textContent=i?"":`Win the ${ap(n).name} to unlock ${n} paint.`,!!i){Os=n,Bt.set("paint",n),Se?.change({paint:n});for(let s of K("#paints").children)s.ariaPressed=String(s===e)}},e}));Rx();function Cx(){K("#cars").replaceChildren(...Object.entries(cs).map(([n,t])=>{let e=document.createElement("button"),i=Cd(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===Wi),e.onclick=()=>{if(!i){Sp(n),ex(n),K("#carNote").textContent=m0(n);return}hE(n),Cx(),K("#cars [aria-pressed=true]").focus()},e})),ex(Wi)}function ex(n){let t=cs[n];K("#carNote").textContent=t.about,K("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var Mp=!1,$o=0;function cE(n){Mp=n,$o=.6;for(let t of Ae)t.car.visible=!n&&!ot?.roam&&!Se;n?(Cx(),K("#paintNote").textContent=""):(Sp(Wi),Gn.userData.skin.color.set(Li[Os]))}function Ix(n){if(!n){be.view?.enabled&&be.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=K(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return Ix(!1);t>e?be.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):be.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function hE(n){Sp(n),n!==Wi&&(Wi=n,Bt.set("car",n),Se?.change({car:n}))}var nx=Wi;function Sp(n){if(n===nx)return;nx=n;let t=Gn;Gn=or(Li[Os],!1,n),Gn.position.copy(t.position),Gn.rotation.copy(t.rotation),In.remove(t),In.add(Gn),Il&&vp(Gn,Il),t.userData.skin.dispose(),t.userData.brake.dispose()}var Au=["Chase","Far","Bonnet"],Br=Au.includes(Bt.get("view"))?Bt.get("view"):"Chase",Px=()=>{K("#view").textContent=`Camera: ${Br}`};function Lx(){Br=Au[(Au.indexOf(Br)+1)%Au.length],Bt.set("view",Br),Px(),Gt==="race"&&_i(`${Br} camera`,.8)}K("#view").onclick=Lx;Px();K("#daily").onclick=()=>Jn(vi?.id||Pi());K("#roam").onclick=()=>Jn("roam");K("#isles").onclick=()=>Jn("roam-isles");K("#tourOpen").onclick=()=>{bp(),Pn("tour")};K("#podDone").onclick=()=>{Hu(),Mx(),Pn("cups")};K("#garageOpen").onclick=()=>Pn("garage");K("#cupsOpen").onclick=()=>{Mx(),Pn("cups")};K("#cupLevel").append(...Object.keys(hl).map(n=>new Option(n,n)));K("#cupLevel").onchange=n=>Bt.set("cupLevel",n.target.value);var Nu=!1,Ll=!1,ix=()=>(Nu?"m":"")+(Ll?"s":"");K("#tourMirror").onclick=()=>{Nu=!Nu,bp()};K("#tourStorm").onclick=()=>{Ll=!Ll,bp()};function bp(){let n=su(),t=Object.fromEntries(as.map((e,i)=>`tour-${i+1}${ix()}`).filter(e=>n[e]).map(e=>[e,n[e]]));K("#tourMirror").ariaPressed=String(Nu),K("#tourStorm").ariaPressed=String(Ll),K("#tourCount").textContent=`Medals on ${Object.keys(t).length} of ${as.length} tracks, ${Object.values(t).filter(e=>e===3).length} of them gold.`,K("#tourList").replaceChildren(...as.map(([e,i],s)=>{let r=`tour-${s+1}${ix()}`,o=document.createElement("button"),a=Bt.get(Ou(r)),l=p0(t[r]),c=document.createElement("canvas"),h=document.createElement("span"),u=document.createElement("small");return c.width=c.height=96,c.ariaHidden="true",uE(c,r),h.textContent=`${(Ll?Fo(i):Qe[i]).emoji} ${e}`,u.textContent=a?`${l?yl[l]+" ":""}${oi(a.time)}`:"Not raced yet",o.type="button",o.className="trackpick",o.append(c,h," ",u),o.ariaLabel=`${h.textContent} ${u.textContent}, ${Qe[i].label}${l?`, ${l.toLowerCase()} medal`:""}`,o.onclick=()=>{Se?.go(r),Jn(r)},o}))}function uE(n,t){let e=Qg(t),i=n.getContext("2d"),s=e.map(_=>_.x),r=e.map(_=>_.z),o=n.width,a=9,[l,c,h,u]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],d=(o-a*2)/Math.max(c-l,u-h),m=_=>o/2-(_.x-(l+c)/2)*d,g=_=>o/2-(_.z-(h+u)/2)*d;i.lineJoin=i.lineCap="round";for(let[_,p]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=_,i.strokeStyle=p,i.beginPath(),i.moveTo(m(e[0]),g(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(m(e[x]),g(e[x]),(m(e[x])+m(e[x+1]))/2,(g(e[x])+g(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(m(e.at(-1))-5,g(e.at(-1))-5,10,10)}K("#mpOpen").onclick=()=>{Pn("mp"),hs(""),hs()};K("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));K("#ageGo").onclick=()=>{let n=+K("#ageMonth").value,t=+K("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){K("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);Bt.set("mpAge",i>=13),K("#ageYear").value="",K("#ageMonth").value="",K("#mpNote").textContent="",hs(),K("#mp h2").focus()};K("#mpCreate").onclick=()=>wx(s0());var Dx=()=>{let n=Sd(K("#mpCode").value);n?wx(n):K("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};K("#mpJoin").onclick=Dx;K("#mpCode").onkeydown=n=>{n.key==="Enter"&&Dx()};K("#mpLeave").onclick=Tx;K("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${Se.code}`:Se.code;try{await navigator.clipboard.writeText(t),K("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{K("#mpNote").textContent=t}};K("#mpTrack").append(new Option("Today's track",""),...as.map(([n,t],e)=>new Option(`${Qe[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>K("#mpTrack").value?K("#mpTrack").value+(K("#mpMirror").checked?"m":"")+(K("#mpStorm").checked?"s":""):Pi()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])K(n).onclick=()=>{let e=t();Se?.go(e),Jn(e)};addEventListener("pagehide",()=>Se?.leave());K("#toToday").onclick=()=>{vi=null,Hu()};K("#random").onclick=()=>Jn("practice-"+Math.random().toString(36).slice(2,7));var Ep=()=>Te?ko(Te)?sE():Jn(au(Te)):Jn(ot.id);K("#again").onclick=Ep;K("#restart").onclick=()=>Jn(ot.id);K("#resume").onclick=yp;async function Nx(n,t){if(yi&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{K("#resNote").textContent=t}}K("#watch").onclick=()=>{Ue.paused=!1,vx("watch")};K("#photo").onclick=()=>{Ue.shot="Free",Ue.free.yaw=b.h+2.6,vx("photo")};K("#filmBack").onclick=xp;K("#filmPlay").onclick=()=>{Ue.paused=!Ue.paused,Ol()};K("#filmSpeed").onclick=()=>{Ue.speed={1:.5,.5:.25,.25:1}[Ue.speed],Ol()};K("#filmShot").onclick=()=>{Ue.shot=cu[(cu.indexOf(Ue.shot)+1)%cu.length],Ol()};K("#filmAt").oninput=n=>{Ue.seek(+n.target.value),je.clear(),Fl()};K("#filmSnap").onclick=async()=>{cn.render();let n=[Ai.gameName,ot.name+(ot.mirror?" (mirrored)":""),an==="watch"&&oi(zs.length?Pe:0)].filter(Boolean).join(", ");K("#filmNote").textContent=await I0(ks.domElement,n,`boot-sprint-${ot.id}.png`,yi)};{let n=new Map,t=K("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?Tu(-r*.008,o*.006):n.size===2&&Tu(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>Tu(0,0,Math.exp(Nt(i.deltaY,-120,120)*.002)),{passive:!0})}K("#share").onclick=n=>Nx(n.currentTarget,pp);K("#shareGhost").onclick=n=>Nx(n.currentTarget,Lu);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?Hu():Pn(n.dataset.go));K("#mute").textContent=ri.muted?"Sound off":"Sound on";K("#mute").onclick=n=>{hu({muted:!ri.muted}),n.currentTarget.textContent=ri.muted?"Sound off":"Sound on",n.currentTarget.blur()};var sx=document.querySelectorAll("input.vol");for(let n of sx)n.value=Math.round(ri.volume*100),n.oninput=()=>{hu({volume:n.value/100});for(let t of sx)t.value=n.value},n.onchange=()=>Dn(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(Nr.volume*100),n.oninput=()=>{Zd(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,Xd,{capture:!0});K("#auto").checked=Bs;K("#steerHelp").checked=Ru;K("#brakeDrift").checked=lr;K("#auto").onchange=n=>{wp(n.target.checked),Bt.set("auto",Bs)};K("#steerHelp").onchange=n=>{Ru=n.target.checked,Bt.set("help",Ru)};K("#brakeDrift").onchange=n=>{lr=n.target.checked,Bt.set("brakeDrift",lr),zr.words(yi,Bs,lr)};function wp(n){Bs=n,K("#auto").checked=n,document.body.classList.toggle("auto",n),zr.words(yi,Bs,lr)}wp(Bs);K("#pauseBtn").onclick=n=>{n.currentTarget.blur(),Gu()};function Vu(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===cn.match);for(let n of Ur)K("#gfx-"+n).checked=cn.settings[n];K("#gfxAuto").hidden=!cn.chosen,K("#gfxNote").textContent=cn.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${cn.settings.level[0].toUpperCase()+cn.settings.level.slice(1)}. It steps down if the race runs slowly.`}var fE=()=>{Vu(),Pn("gfx")},Tp=()=>Pn(Gt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=fE;K("#gfxBack").onclick=Tp;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{cn.pick(n.dataset.preset),Vu()};for(let n of Ur)K("#gfx-"+n).onchange=t=>{cn.toggle(n,t.target.checked),Vu()};K("#gfxAuto").onclick=()=>{cn.automatic(),Vu(),K("#gfxBack").focus()};var Zo={KeyW:"gas",ArrowUp:"gas",KeyS:"brake",ArrowDown:"brake",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"drift"};addEventListener("keydown",n=>{if(K("#film").classList.contains("on")){let t={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?xp():t&&n.target!==K("#filmAt")?(n.preventDefault(),Tu(...t)):n.code==="Space"&&an==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),K("#filmPlay").click());return}if(n.code==="Escape")return K("#gfx").classList.contains("on")?Tp():void(Gt==="paused"?yp():Gu());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(Gt==="done")return Ep();if(Gt==="menu"&&K("#title").classList.contains("on"))return Jn(vi?.id||Pi())}if(!(Gt!=="race"&&Gt!=="done")){if(n.code==="KeyF"&&!(Te&&Gt==="done"))return Jn(ot.id);if(Gt==="race"){if(n.code==="KeyC")return Lx();if(n.code==="KeyR"&&ze<=0)return zu();if(n.code==="ShiftLeft"||n.code==="ShiftRight"){n.preventDefault(),n.repeat||Ul();return}Zo[n.code]&&(We[Zo[n.code]]=!0,n.preventDefault(),yi&&Ux(!1),!n.repeat&&(Zo[n.code]==="drift"||Zo[n.code]==="brake"&&lr)&&(b.tap=.2))}}});addEventListener("keyup",n=>{Zo[n.code]&&(We[Zo[n.code]]=!1)});addEventListener("blur",Gu);addEventListener("contextmenu",n=>{Gt==="race"&&n.preventDefault()});function Ux(n){n===yi&&document.body.classList.contains("touch")===n||(yi=n,document.body.classList.toggle("touch",n),wp(Bt.get("auto")??n))}yi&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&Ux(!0)},{capture:!0});var dE=Y0(We,n=>{if(K("#film").classList.contains("on")){(n==="ok"||n==="pause")&&xp();return}n==="pause"?K("#gfx").classList.contains("on")?Tp():Gt==="paused"?yp():Gu():n==="reset"&&Gt==="race"&&ze<=0?zu():n==="nitro"?Ul():n==="ok"&&(Gt==="done"||Gt==="menu"&&K("#title").classList.contains("on"))&&(Gt==="done"?Ep():Jn(vi?.id||Pi()))});document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),We[n.dataset.k]=e,e&&b&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&lr)&&(b.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var Hr=K("#steer"),fp=Hr.querySelectorAll("b"),Dl=null,Fx=n=>{let t=Hr.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);We.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),fp[0].classList.toggle("on",We.axis>0),fp[1].classList.toggle("on",We.axis<0)},pE=n=>{if(n.pointerId===Dl){Dl=null,We.axis=0;for(let t of fp)t.classList.remove("on")}};Hr.addEventListener("pointerdown",n=>{n.preventDefault(),Dl=n.pointerId,Hr.setPointerCapture?.(Dl),Fx(n)});Hr.addEventListener("pointermove",n=>{n.pointerId===Dl&&Fx(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])Hr.addEventListener(n,pE);Hr.addEventListener("contextmenu",n=>n.preventDefault());K("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),Ul()});K("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());K("#tNitro").onclick=n=>{n.detail===0&&Ul()};K("#tReset").onclick=()=>{Gt==="race"&&ze<=0&&zu()};var bu=0,np=0;function mE(n){Gt==="race"&&(bu++,np+=n,!(bu<120)&&(np/bu>1/35&&cn.slow(),bu=np=0))}var Ko=!!Bt.get("fps"),ip=0,sp=performance.now();K("#fps").hidden=!Ko;K("#gfx-fps").checked=Ko;K("#gfx-fps").onchange=n=>{Ko=n.target.checked,Bt.set("fps",Ko),K("#fps").hidden=!Ko};function gE(n){ip++,!(n-sp<500)&&(Ko&&(K("#fps").textContent=`${Math.round(ip*1e3/(n-sp))} fps`),ip=0,sp=n)}var Nl=1/120,rx=performance.now(),Cl=0,Uu=0,Ds=null,Us=Ae.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function xE(){Ds={P:b,x:b.x,y:b.y,z:b.z,h:b.h},Ae.forEach((n,t)=>Us[t].from.copy(Us[t].to)),gx(Nl),Ae.forEach((n,t)=>{Us[t].to.copy(n.car.position),Us[t].from.distanceToSquared(Us[t].to)>16&&Us[t].from.copy(Us[t].to)})}function _E(n,t){if(Gt!=="race"||Ds?.P!==b||Math.hypot(b.x-Ds.x,b.z-Ds.z)>4)return Uu=0,Du(n,t);let e=Cl/Nl,{x:i,y:s,z:r,h:o}=b;Uu=Nl-Cl,b.x=$e(Ds.x,i,e),b.y=$e(Ds.y,s,e),b.z=$e(Ds.z,r,e),b.h=Ds.h+Ke(Ds.h,o)*e,ot.roam||Ae.forEach((a,l)=>a.car.position.lerpVectors(Us[l].from,Us[l].to,e)),Du(n,t),Object.assign(b,{x:i,y:s,z:r,h:o})}function Ox(n){let t=Math.min(.1,(n-rx)/1e3);for(rx=n,Cl+=t,hx=dE(),mE(t),gE(n);Cl>=Nl;)Gt==="race"&&xE(),Cl-=Nl;Gt==="done"&&!an&&!Se&&!Rn&&(xx-=t)<0&&_x("back"),an==="photo"?(Du(0,n),uu(!1,0)):an?(eE(t),Du(Ue.paused?0:t*Ue.speed,n)):Gt!=="paused"?_E(t,n):(uu(!1,0),Ax()),cp>0&&(cp-=t)<=0&&(K("#msg").textContent=""),cn.render(),requestAnimationFrame(Ox)}Hu();var ox=location.hash.startsWith("#room=")&&Sd(location.hash);ox&&(K("#mpCode").value=ox,Pn("mp"),hs(Ai.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(Ox);location.hash==="#test"&&(window.__bs={keys:We,step:gx,start:Jn,rivals:Ae,nitro:Ul,get P(){return b},get track(){return ot},get state(){return Gt},get clock(){return Pe},gfx:cn,skip:()=>{ze=0},respawn:zu,get share(){return pp},get ghostLink(){return Lu},get guest(){return Zn},get rec(){return zs},packGhost:Ed,unpackGhost:wd,makeBand:$d,get cup(){return Te},reel:Ue,get film(){return an},get late(){return Uu},camera:be,renderer:ks});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
