(()=>{var ug=0,ep=1,fg=2;var Zr=1,dg=2,oa=3,Er=0,Nn=1,Ue=2,Vs=0,wr=1,si=2,np=3,ip=4,pg=5;var Jr=100,mg=101,gg=102,xg=103,_g=104,yg=200,vg=201,Mg=202,bg=203,sp=204,rp=205,Sg=206,Eg=207,wg=208,Tg=209,Ag=210,Rg=211,Cg=212,Ig=213,Pg=214,Lh=0,Dh=1,Nh=2,Go=3,Uh=4,Fh=5,Oh=6,Bh=7,Ol=0,Lg=1,Dg=2,Es=0,Bl=1,kl=2,zl=3,Kr=4,Hl=5,Gl=6,Vl=7;var op=300,Ws=301,Tr=302,Wl=303,Xl=304,mr=1e3,_s=1001,kh=1002,dn=1003,du=1004;var ap=1005;var ui=1006,Ng=1007;var jr=1008;var Ei=1009,lp=1010,cp=1011,aa=1012,pu=1013,rs=1014,di=1015,Un=1016,mu=1017,gu=1018,Qr=1020,hp=35902,up=35899,fp=1021,dp=1022,os=1023,vs=1026,ws=1027,xu=1028,_u=1029,Ar=1030,yu=1031;var vu=1033,$l=33776,ql=33777,Yl=33778,Zl=33779,Mu=35840,bu=35841,Su=35842,Eu=35843,wu=36196,Tu=37492,Au=37496,Ru=37488,Cu=37489,Jl=37490,Iu=37491,Pu=37808,Lu=37809,Du=37810,Nu=37811,Uu=37812,Fu=37813,Ou=37814,Bu=37815,ku=37816,zu=37817,Hu=37818,Gu=37819,Vu=37820,Wu=37821,Xu=36492,$u=36494,qu=36495,Yu=36283,Zu=36284,Kl=36285,Ju=36286;var al=2300,zh=2301,Ih=2302,Vd=2303,Wd=2400,Xd=2401,$d=2402;var Ug=3200;var la=0,Fg=1,Xs="",wn="srgb",ll="srgb-linear",cl="linear",ze="srgb";var Ph=7680;var Og=519,Bg=512,kg=513,zg=514,pp=515,Hg=516,Gg=517,mp=518,gp=519,xp=35044;var _p="300 es",Wi=2e3,Vo=2001;function Rv(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Cv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cv.Float16Array=Float16Array);function Iv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function hl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vg(){let n=hl("canvas");return n.style.display="block",n}var M0={},Wo=null;function ul(...n){let t="THREE."+n.shift();Wo?Wo("log",t,...n):console.log(t,...n)}function Wg(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function he(...n){n=Wg(n);let t="THREE."+n.shift();if(Wo)Wo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ue(...n){n=Wg(n);let t="THREE."+n.shift();if(Wo)Wo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Xi(...n){let t=n.join(" ");t in M0||(M0[t]=!0,he(...n))}function Xg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var $g={[Lh]:Lh,[Nh]:Oh,[Uh]:Uh,[Go]:Fh,[Dh]:Dh,[Oh]:Nh,[Bh]:Bh,[Fh]:Go},Ms=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],b0=1234567,il=Math.PI/180,Xo=180/Math.PI;function $s(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]+"-"+ei[t&255]+ei[t>>8&255]+"-"+ei[t>>16&15|64]+ei[t>>24&255]+"-"+ei[e&63|128]+ei[e>>8&255]+"-"+ei[e>>16&255]+ei[e>>24&255]+ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]).toLowerCase()}function be(n,t,e){return Math.max(t,Math.min(e,n))}function yp(n,t){return(n%t+t)%t}function Pv(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Lv(n,t,e){return n!==t?(e-n)/(t-n):0}function sl(n,t,e){return(1-e)*n+e*t}function Dv(n,t,e,i){return sl(n,t,1-Math.exp(-e*i))}function Nv(n,t=1){return t-Math.abs(yp(n,t*2)-t)}function Uv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Fv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ov(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Bv(n,t){return n+Math.random()*(t-n)}function kv(n){return n*(.5-Math.random())}function zv(n){n!==void 0&&(b0=n);let t=b0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hv(n){return n*il}function Gv(n){return n*Xo}function Vv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Wv(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function jl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Xv(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),f=o((t-i)/2),u=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*u,a*h,a*c);break;default:he("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ku(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ku(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Mp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ku(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ca={DEG2RAD:il,RAD2DEG:Xo,generateUUID:$s,clamp:be,euclideanModulo:yp,mapLinear:Pv,inverseLerp:Lv,lerp:sl,damp:Dv,pingpong:Nv,smoothstep:Uv,smootherstep:Fv,randInt:Ov,randFloat:Bv,randFloatSpread:kv,seededRandom:zv,degToRad:Hv,radToDeg:Gv,isPowerOfTwo:Vv,ceilPowerOfTwo:Wv,floorPowerOfTwo:jl,setQuaternionFromProperEuler:Xv,normalize:Mp,denormalize:vp},_t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$i=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[o+0],u=r[o+1],m=r[o+2],_=r[o+3];if(d!==_||l!==f||c!==u||h!==m){let g=l*f+c*u+h*m+d*_;g<0&&(f=-f,u=-u,m=-m,_=-_,g=-g);let x=1-a;if(g<.9995){let v=Math.acos(g),E=Math.sin(v);x=Math.sin(x*v)/E,a=Math.sin(a*v)/E,l=l*x+f*a,c=c*x+u*a,h=h*x+m*a,d=d*x+_*a}else{l=l*x+f*a,c=c*x+u*a,h=h*x+m*a,d=d*x+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*u-c*f,t[e+1]=l*m+h*f+c*d-a*u,t[e+2]=c*m+h*u+a*f-l*d,t[e+3]=h*m-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),f=l(i/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"YZX":this._x=f*h*d+c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d-f*u*m;break;case"XZY":this._x=f*h*d-c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d+f*u*m;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(S0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(S0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return gd.copy(this).projectOnVector(t),this.sub(gd)}reflect(t){return this.sub(gd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gd=new $,S0=new $i,xe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],m=i[8],_=s[0],g=s[3],x=s[6],v=s[1],E=s[4],y=s[7],w=s[2],M=s[5],p=s[8];return r[0]=o*_+a*v+l*w,r[3]=o*g+a*E+l*M,r[6]=o*x+a*y+l*p,r[1]=c*_+h*v+d*w,r[4]=c*g+h*E+d*M,r[7]=c*x+h*y+d*p,r[2]=f*_+u*v+m*w,r[5]=f*g+u*E+m*M,r[8]=f*x+u*y+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,m=e*d+i*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xd.makeScale(t,e)),this}rotate(t){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xd.makeRotation(-t)),this}translate(t,e){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xd=new xe,E0=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),w0=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $v(){let n={enabled:!0,workingColorSpace:ll,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ze&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(s.r=Ho(s.r),s.g=Ho(s.g),s.b=Ho(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xs?cl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ll]:{primaries:t,whitePoint:i,transfer:cl,toXYZ:E0,fromXYZ:w0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:i,transfer:ze,toXYZ:E0,fromXYZ:w0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),n}var Ae=$v();function ks(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ho(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var So,Hh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{So===void 0&&(So=hl("canvas")),So.width=t.width,So.height=t.height;let s=So.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=So}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ks(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ks(e[i]/255)*255):e[i]=ks(e[i]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qv=0,$o=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_d(s[o].image)):r.push(_d(s[o]))}else r=_d(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function _d(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var Yv=0,yd=new $,fi=class n extends Ms{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=_s,s=_s,r=ui,o=jr,a=os,l=Ei,c=n.DEFAULT_ANISOTROPY,h=Xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=$s(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yd).x}get height(){return this.source.getSize(yd).y}get depth(){return this.source.getSize(yd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==op)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mr:t.x=t.x-Math.floor(t.x);break;case _s:t.x=t.x<0?0:1;break;case kh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mr:t.y=t.y-Math.floor(t.y);break;case _s:t.y=t.y<0?0:1;break;case kh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=op;fi.DEFAULT_ANISOTROPY=1;var Qe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=be(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],m=l[9],_=l[2],g=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,y=(u+1)/2,w=(x+1)/2,M=(h+f)/4,p=(d+_)/4,b=(m+g)/4;return E>y&&E>w?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=M/i,r=p/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=p/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gh=class extends Ms{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new fi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $o(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Gh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},fl=class extends fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vh=class extends fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Be=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,d,f,u,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,f,u,m,_,g)}set(t,e,i,s,r,o,a,l,c,h,d,f,u,m,_,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=f,x[3]=u,x[7]=m,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Eo.setFromMatrixColumn(t,0).length(),r=1/Eo.setFromMatrixColumn(t,1).length(),o=1/Eo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+m*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,m=c*h,_=c*d;e[0]=f+_*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,m=c*h,_=c*d;e[0]=f-_*a,e[4]=-o*d,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=m*c-u,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-f*d,e[8]=m*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+m,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*l,u=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+_,e[5]=o*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zv,t,Jv)}lookAt(t,e,i){let s=this.elements;return Ci.subVectors(t,e),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),ur.crossVectors(i,Ci),ur.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),ur.crossVectors(i,Ci)),ur.normalize(),Zc.crossVectors(Ci,ur),s[0]=ur.x,s[4]=Zc.x,s[8]=Ci.x,s[1]=ur.y,s[5]=Zc.y,s[9]=Ci.y,s[2]=ur.z,s[6]=Zc.z,s[10]=Ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],m=i[2],_=i[6],g=i[10],x=i[14],v=i[3],E=i[7],y=i[11],w=i[15],M=s[0],p=s[4],b=s[8],D=s[12],R=s[1],N=s[5],G=s[9],A=s[13],I=s[2],z=s[6],q=s[10],F=s[14],H=s[3],U=s[7],X=s[11],L=s[15];return r[0]=o*M+a*R+l*I+c*H,r[4]=o*p+a*N+l*z+c*U,r[8]=o*b+a*G+l*q+c*X,r[12]=o*D+a*A+l*F+c*L,r[1]=h*M+d*R+f*I+u*H,r[5]=h*p+d*N+f*z+u*U,r[9]=h*b+d*G+f*q+u*X,r[13]=h*D+d*A+f*F+u*L,r[2]=m*M+_*R+g*I+x*H,r[6]=m*p+_*N+g*z+x*U,r[10]=m*b+_*G+g*q+x*X,r[14]=m*D+_*A+g*F+x*L,r[3]=v*M+E*R+y*I+w*H,r[7]=v*p+E*N+y*z+w*U,r[11]=v*b+E*G+y*q+w*X,r[15]=v*D+E*A+y*F+w*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],_=t[7],g=t[11],x=t[15],v=l*u-c*f,E=a*u-c*d,y=a*f-l*d,w=o*u-c*h,M=o*f-l*h,p=o*d-a*h;return e*(_*v-g*E+x*y)-i*(m*v-g*w+x*M)+s*(m*E-_*w+x*p)-r*(m*y-_*M+g*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],_=t[13],g=t[14],x=t[15],v=e*a-i*o,E=e*l-s*o,y=e*c-r*o,w=i*l-s*a,M=i*c-r*a,p=s*c-r*l,b=h*_-d*m,D=h*g-f*m,R=h*x-u*m,N=d*g-f*_,G=d*x-u*_,A=f*x-u*g,I=v*A-E*G+y*N+w*R-M*D+p*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return t[0]=(a*A-l*G+c*N)*z,t[1]=(s*G-i*A-r*N)*z,t[2]=(_*p-g*M+x*w)*z,t[3]=(f*M-d*p-u*w)*z,t[4]=(l*R-o*A-c*D)*z,t[5]=(e*A-s*R+r*D)*z,t[6]=(g*y-m*p-x*E)*z,t[7]=(h*p-f*y+u*E)*z,t[8]=(o*G-a*R+c*b)*z,t[9]=(i*R-e*G-r*b)*z,t[10]=(m*M-_*y+x*v)*z,t[11]=(d*y-h*M-u*v)*z,t[12]=(a*D-o*N-l*b)*z,t[13]=(e*N-i*D+s*b)*z,t[14]=(_*E-m*w-g*v)*z,t[15]=(h*w-d*E+f*v)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,m=r*d,_=o*h,g=o*d,x=a*d,v=l*c,E=l*h,y=l*d,w=i.x,M=i.y,p=i.z;return s[0]=(1-(_+x))*w,s[1]=(u+y)*w,s[2]=(m-E)*w,s[3]=0,s[4]=(u-y)*M,s[5]=(1-(f+x))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(m+E)*p,s[9]=(g-v)*p,s[10]=(1-(f+_))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Eo.set(s[0],s[1],s[2]).length(),a=Eo.set(s[4],s[5],s[6]).length(),l=Eo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Qi.copy(this);let c=1/o,h=1/a,d=1/l;return Qi.elements[0]*=c,Qi.elements[1]*=c,Qi.elements[2]*=c,Qi.elements[4]*=h,Qi.elements[5]*=h,Qi.elements[6]*=h,Qi.elements[8]*=d,Qi.elements[9]*=d,Qi.elements[10]*=d,e.setFromRotationMatrix(Qi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Wi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Wi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Vo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Wi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Wi)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Vo)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Eo=new $,Qi=new Be,Zv=new $(0,0,0),Jv=new $(1,1,1),ur=new $,Zc=new $,Ci=new $,T0=new Be,A0=new $i,Pi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return T0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(T0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return A0.setFromEuler(this),this.setFromQuaternion(A0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var dl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kv=0,R0=new $,wo=new $i,Ns=new Be,Jc=new $,$a=new $,jv=new $,Qv=new $i,C0=new $(1,0,0),I0=new $(0,1,0),P0=new $(0,0,1),L0={type:"added"},t1={type:"removed"},To={type:"childadded",child:null},vd={type:"childremoved",child:null},Md=!0,bd=!0,tn=class n extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new $,e=new Pi,i=new $i,s=new $(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new xe}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=Md,this.matrixWorldAutoUpdate=bd,this.matrixWorldNeedsUpdate=!1,this.layers=new dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wo.setFromAxisAngle(t,e),this.quaternion.multiply(wo),this}rotateOnWorldAxis(t,e){return wo.setFromAxisAngle(t,e),this.quaternion.premultiply(wo),this}rotateX(t){return this.rotateOnAxis(C0,t)}rotateY(t){return this.rotateOnAxis(I0,t)}rotateZ(t){return this.rotateOnAxis(P0,t)}translateOnAxis(t,e){return R0.copy(t).applyQuaternion(this.quaternion),this.position.add(R0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(C0,t)}translateY(t){return this.translateOnAxis(I0,t)}translateZ(t){return this.translateOnAxis(P0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ns.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Jc.copy(t):Jc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ns.lookAt($a,Jc,this.up):Ns.lookAt(Jc,$a,this.up),this.quaternion.setFromRotationMatrix(Ns),s&&(Ns.extractRotation(s.matrixWorld),wo.setFromRotationMatrix(Ns),this.quaternion.premultiply(wo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(L0),To.child=t,this.dispatchEvent(To),To.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(t1),vd.child=t,this.dispatchEvent(vd),vd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(L0),To.child=t,this.dispatchEvent(To),To.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,t,jv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,Qv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Md}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Md=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bd=t}};tn.DEFAULT_UP=new $(0,1,0);var Le=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},e1={type:"move"},qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),x=this._getHandJoint(c,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},qg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},Or={h:0,s:0,l:0};function Sd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Et=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ae.workingColorSpace){if(t=yp(t,1),e=be(e,0,1),i=be(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Sd(o,r,t+1/3),this.g=Sd(o,r,t),this.b=Sd(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=wn){function i(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let i=qg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}copyLinearToSRGB(t){return this.r=Ho(t.r),this.g=Ho(t.g),this.b=Ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return Ae.workingToColorSpace(ni.copy(this),t),Math.round(be(ni.r*255,0,255))*65536+Math.round(be(ni.g*255,0,255))*256+Math.round(be(ni.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(ni.copy(this),e);let i=ni.r,s=ni.g,r=ni.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(ni.copy(this),e),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=wn){Ae.workingToColorSpace(ni.copy(this),t);let e=ni.r,i=ni.g,s=ni.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(Or),ts.s===0&&(ts.h=Or.h),Or.s===0&&(Or.h=ts.h);let i=sl(ts.h,Or.h,e),s=sl(ts.s,Or.s,e),r=sl(ts.l,Or.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new Et;Et.NAMES=qg;var Gr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Vr=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},es=new $,Us=new $,Ed=new $,Fs=new $,Ao=new $,Ro=new $,D0=new $,wd=new $,Td=new $,Ad=new $,Rd=new Qe,Cd=new Qe,Id=new Qe,Yo=class n{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),es.subVectors(t,e),s.cross(es);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){es.subVectors(s,e),Us.subVectors(i,e),Ed.subVectors(t,e);let o=es.dot(es),a=es.dot(Us),l=es.dot(Ed),c=Us.dot(Us),h=Us.dot(Ed),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Fs)===null?!1:Fs.x>=0&&Fs.y>=0&&Fs.x+Fs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fs.x),l.addScaledVector(o,Fs.y),l.addScaledVector(a,Fs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Rd.setScalar(0),Cd.setScalar(0),Id.setScalar(0),Rd.fromBufferAttribute(t,e),Cd.fromBufferAttribute(t,i),Id.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Rd,r.x),o.addScaledVector(Cd,r.y),o.addScaledVector(Id,r.z),o}static isFrontFacing(t,e,i,s){return es.subVectors(i,e),Us.subVectors(t,e),es.cross(Us).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return es.subVectors(this.c,this.b),Us.subVectors(this.a,this.b),es.cross(Us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ao.subVectors(s,i),Ro.subVectors(r,i),wd.subVectors(t,i);let l=Ao.dot(wd),c=Ro.dot(wd);if(l<=0&&c<=0)return e.copy(i);Td.subVectors(t,s);let h=Ao.dot(Td),d=Ro.dot(Td);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Ao,o);Ad.subVectors(t,r);let u=Ao.dot(Ad),m=Ro.dot(Ad);if(m>=0&&u<=m)return e.copy(r);let _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Ro,a);let g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return D0.subVectors(r,s),a=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(D0,a);let x=1/(g+_+f);return o=_*x,a=f*x,e.copy(i).addScaledVector(Ao,o).addScaledVector(Ro,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bs=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ns.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ns.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ns.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ns):ns.fromBufferAttribute(r,o),ns.applyMatrix4(t.matrixWorld),this.expandByPoint(ns);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kc.copy(i.boundingBox)),Kc.applyMatrix4(t.matrixWorld),this.union(Kc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ns),ns.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qa),jc.subVectors(this.max,qa),Co.subVectors(t.a,qa),Io.subVectors(t.b,qa),Po.subVectors(t.c,qa),!Pd(n1,Co,Io,Po,jc)))return!1;fr.subVectors(Io,Co),dr.subVectors(Po,Io),Br.subVectors(Co,Po);let e=[0,-fr.z,fr.y,0,-dr.z,dr.y,0,-Br.z,Br.y,fr.z,0,-fr.x,dr.z,0,-dr.x,Br.z,0,-Br.x,-fr.y,fr.x,0,-dr.y,dr.x,0,-Br.y,Br.x,0];return Pd(e,Co,Io,Po,jc)?(Qc.crossVectors(fr,dr),e=[Qc.x,Qc.y,Qc.z],Pd(e,Co,Io,Po,jc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ns).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ns).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Os=[new $,new $,new $,new $,new $,new $,new $,new $],ns=new $,Kc=new bs,Co=new $,Io=new $,Po=new $,fr=new $,dr=new $,Br=new $,qa=new $,jc=new $,Qc=new $,kr=new $,n1=[1,0,0,0,1,0,0,0,1];function Pd(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){kr.fromArray(n,r);let a=s.x*Math.abs(kr.x)+s.y*Math.abs(kr.y)+s.z*Math.abs(kr.z),l=t.dot(kr),c=e.dot(kr),h=i.dot(kr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var En=new $,th=new _t,i1=0,Ye=class extends Ms{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xp,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=t!==void 0?Ku(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)th.fromBufferAttribute(this,e),th.applyMatrix3(t),this.setXY(e,th.x,th.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyMatrix3(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mp(t,this.array)}};var Zo=class extends Ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Jo=class extends Ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Zt=class extends Ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},s1=new bs,Ya=new $,Ld=new $,Ss=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):s1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ya.subVectors(t,this.center);let e=Ya.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ya,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ld.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ya.copy(t.center).add(Ld)),this.expandByPoint(Ya.copy(t.center).sub(Ld))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},r1=0,Vi=new Be,Dd=new tn,Lo=new $,Ii=new bs,Za=new bs,gs=new $,eh=new $,nh=new $,ve=class n extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rv(t)?Jo:Zo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new xe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,e,i){return Vi.makeTranslation(t,e,i),this.applyMatrix4(Vi),this}scale(t,e,i){return Vi.makeScale(t,e,i),this.applyMatrix4(Vi),this}lookAt(t){return Dd.lookAt(t),Dd.updateMatrix(),this.applyMatrix4(Dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lo).negate(),this.translate(Lo.x,Lo.y,Lo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(eh.addVectors(this.boundingBox.min,Ii.min),nh.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(eh),this.boundingBox.expandByPoint(nh)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Za.setFromBufferAttribute(a),this.morphTargetsRelative?(eh.addVectors(Ii.min,Za.min),nh.addVectors(Ii.max,Za.max),Ii.expandByPoint(eh),Ii.expandByPoint(nh)):(Ii.expandByPoint(Za.min),Ii.expandByPoint(Za.max))}Ii.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)gs.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(gs));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)gs.fromBufferAttribute(a,c),l&&(Lo.fromBufferAttribute(t,c),gs.add(Lo)),s=Math.max(s,i.distanceToSquared(gs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ye(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new $,l[D]=new $;let h=new $,d=new $,f=new $,u=new _t,m=new _t,_=new _t,g=new $,x=new $;function v(D,R,N){c[D]=c[R]=c[N]=1,h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,R),f.fromBufferAttribute(i,N),u.fromBufferAttribute(r,D),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),d.sub(h),f.sub(h),m.sub(u),_.sub(u);let G=1/(m.x*_.y-_.x*m.y);isFinite(G)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(G),x.copy(f).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(G),a[D].add(g),a[R].add(g),a[N].add(g),l[D].add(x),l[R].add(x),l[N].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,R=E.length;D<R;++D){let N=E[D],G=N.start,A=N.count;for(let I=G,z=Math.min(t.count,G+A);I<z;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new $,w=new $,M=new $,p=new $;function b(D){M.fromBufferAttribute(s,D),p.copy(M);let R=a[D];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(p.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(p,y).normalize()),w.crossVectors(p,R);let G=w.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,G)}for(let D=0,R=i.count;D<R;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,h=new $,d=new $;if(t)for(let f=0,u=t.count;f<u;f+=3){let m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)gs.fromBufferAttribute(t,e),gs.normalize(),t.setXYZ(e,gs.x,gs.y,gs.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let x=0;x<h;x++)f[m++]=c[u++]}return new Ye(f,h,d)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xp,this.updateRanges=[],this.version=0,this.uuid=$s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=N0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=N0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function N0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=$s()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ci=new $,Ko=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Ku(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyMatrix4(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyNormalMatrix(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.transformDirection(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ul("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ul("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mp(t,this.data.array)}},Nd=new $,o1=new $,a1=new xe,is=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Nd.subVectors(i,e).cross(o1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Nd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||a1.getNormalMatrix(t),s=this.coplanarPoint(Nd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},l1=0,Li=class extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=wr,this.side=Er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sp,this.blendDst=rp,this.blendEquation=Jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Og,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ph,this.stencilZFail=Ph,this.stencilZPass=Ph,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new is().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Di=class extends Li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Do,Ja=new $,No=new $,Uo=new $,Fo=new _t,Ka=new _t,Yg=new Be,ih=new $,ja=new $,sh=new $,U0=new _t,Ud=new _t,F0=new _t,qi=class extends tn{constructor(t=new Di){if(super(),this.isSprite=!0,this.type="Sprite",Do===void 0){Do=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new pl(e,5);Do.setIndex([0,1,2,0,2,3]),Do.setAttribute("position",new Ko(i,3,0,!1)),Do.setAttribute("uv",new Ko(i,2,3,!1))}this.geometry=Do,this.material=t,this.center=new _t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),No.setFromMatrixScale(this.matrixWorld),Yg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Uo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&No.multiplyScalar(-Uo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;rh(ih.set(-.5,-.5,0),Uo,o,No,s,r),rh(ja.set(.5,-.5,0),Uo,o,No,s,r),rh(sh.set(.5,.5,0),Uo,o,No,s,r),U0.set(0,0),Ud.set(1,0),F0.set(1,1);let a=t.ray.intersectTriangle(ih,ja,sh,!1,Ja);if(a===null&&(rh(ja.set(-.5,.5,0),Uo,o,No,s,r),Ud.set(0,1),a=t.ray.intersectTriangle(ih,sh,ja,!1,Ja),a===null))return;let l=t.ray.origin.distanceTo(Ja);l<t.near||l>t.far||e.push({distance:l,point:Ja.clone(),uv:Yo.getInterpolation(Ja,ih,ja,sh,U0,Ud,F0,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function rh(n,t,e,i,s,r){Fo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ka.x=r*Fo.x-s*Fo.y,Ka.y=s*Fo.x+r*Fo.y):Ka.copy(Fo),n.copy(t),n.x+=Ka.x,n.y+=Ka.y,n.applyMatrix4(Yg)}var Bs=new $,Fd=new $,oh=new $,ah=new $,jo=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bs.copy(this.origin).addScaledVector(this.direction,e),Bs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fd.copy(t).add(e).multiplyScalar(.5),oh.copy(e).sub(t).normalize(),ah.copy(this.origin).sub(Fd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oh),a=ah.dot(this.direction),l=-ah.dot(oh),c=ah.lengthSq(),h=Math.abs(1-o*o),d,f,u,m;if(h>0)if(d=o*l-a,f=o*a-l,m=r*h,d>=0)if(f>=-m)if(f<=m){let _=1/h;d*=_,f*=_,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fd).addScaledVector(oh,f),u}intersectSphere(t,e){if(t.radius<0)return null;Bs.subVectors(t.center,this.origin);let i=Bs.dot(this.direction),s=Bs.dot(Bs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,m=e.x-o.x,_=e.y-o.y,g=e.z-o.z,x=i.x-o.x,v=i.y-o.y,E=i.z-o.z,y=Math.abs(l),w=Math.abs(c),M=Math.abs(h),p,b,D,R,N,G,A,I,z,q,F,H;if(y>=w&&y>=M?(D=l,G=d,z=m,H=x,l>=0?(p=c,b=h,R=f,N=u,A=_,I=g,q=v,F=E):(p=h,b=c,R=u,N=f,A=g,I=_,q=E,F=v)):w>=M?(D=c,G=f,z=_,H=v,c>=0?(p=h,b=l,R=u,N=d,A=g,I=m,q=E,F=x):(p=l,b=h,R=d,N=u,A=m,I=g,q=x,F=E)):(D=h,G=u,z=g,H=E,h>=0?(p=l,b=c,R=d,N=f,A=m,I=_,q=x,F=v):(p=c,b=l,R=f,N=d,A=_,I=m,q=v,F=x)),D===0)return null;let U=p/D,X=b/D,L=1/D,J=R-U*G,nt=N-X*G,Z=A-U*z,dt=I-X*z,lt=q-U*H,At=F-X*H,pt=lt*dt-At*Z,bt=J*At-nt*lt,Qt=Z*nt-dt*J;if(s){if(pt<0||bt<0||Qt<0)return null}else if((pt<0||bt<0||Qt<0)&&(pt>0||bt>0||Qt>0))return null;let qt=pt+bt+Qt;if(qt===0)return null;let ne=L*(pt*G+bt*z+Qt*H);return(qt>0?ne<0:ne>0)?null:this.at(ne/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},O0=new Be,zr=new jo,lh=new Ss,B0=new $,ch=new $,hh=new $,uh=new $,k0=new $,z0=new $,H0=new $,fh=new _t,dh=new _t,ph=new _t,Od=new Qe,mh=new Qe,G0=new $,gh=new $,se=class extends tn{constructor(t=new ve,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){mh.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Od.fromBufferAttribute(o[c],e),a?mh.addScaledVector(Od,d):mh.addScaledVector(Od.sub(i),d))}i.add(mh)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lh.copy(i.boundingSphere),lh.applyMatrix4(r),zr.copy(t.ray).recast(t.near),!(lh.containsPoint(zr.origin)===!1&&(zr.intersectSphere(lh,B0)===null||zr.origin.distanceToSquared(B0)>(t.far-t.near)**2))&&(O0.copy(r).invert(),zr.copy(t.ray).applyMatrix4(O0),!(i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let g=f[m],x=o[g.materialIndex],v=Math.max(g.start,u.start),E=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,w=E;y<w;y+=3){let M=a.getX(y),p=a.getX(y+1),b=a.getX(y+2);s=xh(this,x,t,i,c,h,d,M,p,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=m,x=_;g<x;g+=3){let v=a.getX(g),E=a.getX(g+1),y=a.getX(g+2);s=xh(this,o,t,i,c,h,d,v,E,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let g=f[m],x=o[g.materialIndex],v=Math.max(g.start,u.start),E=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,w=E;y<w;y+=3){let M=y,p=y+1,b=y+2;s=xh(this,x,t,i,c,h,d,M,p,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=m,x=_;g<x;g+=3){let v=g,E=g+1,y=g+2;s=xh(this,o,t,i,c,h,d,v,E,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function c1(n,t,e,i,s,r,o,a){let l;if(t.side===Nn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Er,a),l===null)return null;gh.copy(a),gh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(gh);return c<e.near||c>e.far?null:{distance:c,point:gh.clone(),object:n}}function xh(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,ch),n.getVertexAttribute("position",l,hh),n.getVertexAttribute("position",c,uh);let h=c1(n,t,e,i,ch,hh,uh,G0);if(h){let d=new $;Yo.getBarycoord(G0,ch,hh,uh,d),s&&(n.getVertexAttribute("uv",a,fh),n.getVertexAttribute("uv",l,dh),n.getVertexAttribute("uv",c,ph),h.uv=new _t().addScaledVector(fh,d.x).addScaledVector(dh,d.y).addScaledVector(ph,d.z)),r&&(n.getVertexAttribute("uv1",a,fh),n.getVertexAttribute("uv1",l,dh),n.getVertexAttribute("uv1",c,ph),h.uv1=new _t().addScaledVector(fh,d.x).addScaledVector(dh,d.y).addScaledVector(ph,d.z)),o&&(n.getVertexAttribute("normal",a,k0),n.getVertexAttribute("normal",l,z0),n.getVertexAttribute("normal",c,H0),h.normal=new $().addScaledVector(k0,d.x).addScaledVector(z0,d.y).addScaledVector(H0,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new $,materialIndex:0};Yo.getNormal(ch,hh,uh,f.normal),h.face=f,h.barycoord=d}return h}var ml=class extends fi{constructor(t=null,e=1,i=1,s,r,o,a,l,c=dn,h=dn,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qo=class extends Ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Oo=new Be,V0=new Be,_h=[],W0=new bs,h1=new Be,Qa=new se,tl=new Ss,Ni=class extends se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,h1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Oo),W0.copy(t.boundingBox).applyMatrix4(Oo),this.boundingBox.union(W0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Oo),tl.copy(t.boundingSphere).applyMatrix4(Oo),this.boundingSphere.union(tl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Qa.geometry=this.geometry,Qa.material=this.material,Qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tl.copy(this.boundingSphere),tl.applyMatrix4(i),t.ray.intersectsSphere(tl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Oo),V0.multiplyMatrices(i,Oo),Qa.matrixWorld=V0,Qa.raycast(t,_h);for(let o=0,a=_h.length;o<a;o++){let l=_h[o];l.instanceId=r,l.object=this,e.push(l)}_h.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ml(new Float32Array(s*this.count),s,this.count,xu,di));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hr=new Ss,u1=new _t(.5,.5),yh=new $,gr=class{constructor(t=new is,e=new is,i=new is,s=new is,r=new is,o=new is){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],m=r[8],_=r[9],g=r[10],x=r[11],v=r[12],E=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,u-h,x-m,w-v).normalize(),s[1].setComponents(c+o,u+h,x+m,w+v).normalize(),s[2].setComponents(c+a,u+d,x+_,w+E).normalize(),s[3].setComponents(c-a,u-d,x-_,w-E).normalize(),i)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,u-f,x-g,w-y).normalize();else if(s[4].setComponents(c-l,u-f,x-g,w-y).normalize(),e===Wi)s[5].setComponents(c+l,u+f,x+g,w+y).normalize();else if(e===Vo)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(t){Hr.center.set(0,0,0);let e=u1.distanceTo(t.center);return Hr.radius=.7071067811865476+e,Hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(yh.x=s.normal.x>0?t.max.x:t.min.x,yh.y=s.normal.y>0?t.max.y:t.min.y,yh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},X0=new Be,Wh=class n{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];X0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new gr),i[s].setFromProjectionMatrix(X0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new gr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var xr=class extends Li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xh=new $,$h=new $,$0=new Be,el=new jo,vh=new Ss,Bd=new $,q0=new $,qh=class extends tn{constructor(t=new ve,e=new xr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Xh.fromBufferAttribute(e,s-1),$h.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Xh.distanceTo($h);t.setAttribute("lineDistance",new Zt(i,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vh.copy(i.boundingSphere),vh.applyMatrix4(s),vh.radius+=r,t.ray.intersectsSphere(vh)===!1)return;$0.copy(s).invert(),el.copy(t.ray).applyMatrix4($0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=u,g=m-1;_<g;_+=c){let x=h.getX(_),v=h.getX(_+1),E=Mh(this,t,el,l,x,v,_);E&&e.push(E)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(u),x=Mh(this,t,el,l,_,g,m-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=u,g=m-1;_<g;_+=c){let x=Mh(this,t,el,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=Mh(this,t,el,l,m-1,u,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mh(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Xh.fromBufferAttribute(a,s),$h.fromBufferAttribute(a,r),e.distanceSqToSegment(Xh,$h,Bd,q0)>i)return;Bd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Bd);if(!(c<t.near||c>t.far))return{distance:c,point:q0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Y0=new $,Z0=new $,Wr=class extends qh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Y0.fromBufferAttribute(e,s),Z0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Y0.distanceTo(Z0);t.setAttribute("lineDistance",new Zt(i,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zs=class extends Li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},J0=new Be,qd=new jo,bh=new Ss,Sh=new $,_r=class extends tn{constructor(t=new ve,e=new zs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bh.copy(i.boundingSphere),bh.applyMatrix4(s),bh.radius+=r,t.ray.intersectsSphere(bh)===!1)return;J0.copy(s).invert(),qd.copy(t.ray).applyMatrix4(J0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=f,_=u;m<_;m++){let g=c.getX(m);Sh.fromBufferAttribute(d,g),K0(Sh,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let m=f,_=u;m<_;m++)Sh.fromBufferAttribute(d,m),K0(Sh,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function K0(n,t,e,i,s,r,o){let a=qd.distanceSqToPoint(n);if(a<e){let l=new $;qd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var gl=class extends fi{constructor(t=[],e=Ws,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ss=class extends fi{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hs=class extends fi{constructor(t,e,i=rs,s,r,o,a=dn,l=dn,c,h=vs,d=1){if(h!==vs&&h!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $o(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xl=class extends Hs{constructor(t,e=rs,i=Ws,s,r,o=dn,a=dn,l,c=vs){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_l=class extends fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mn=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2));function m(_,g,x,v,E,y,w,M,p,b,D){let R=y/p,N=w/b,G=y/2,A=w/2,I=M/2,z=p+1,q=b+1,F=0,H=0,U=new $;for(let X=0;X<q;X++){let L=X*N-A;for(let J=0;J<z;J++){let nt=J*R-G;U[_]=nt*v,U[g]=L*E,U[x]=I,c.push(U.x,U.y,U.z),U[_]=0,U[g]=0,U[x]=M>0?1:-1,h.push(U.x,U.y,U.z),d.push(J/p),d.push(1-X/b),F+=1}}for(let X=0;X<b;X++)for(let L=0;L<p;L++){let J=f+L+z*X,nt=f+L+z*(X+1),Z=f+(L+1)+z*(X+1),dt=f+(L+1)+z*X;l.push(J,nt,dt),l.push(nt,Z,dt),H+=6}a.addGroup(u,H,D),u+=H,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yr=class n extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new $,h=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Jn=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],m=0,_=[],g=i/2,x=0;v(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(u,2));function v(){let y=new $,w=new $,M=0,p=(e-t)/i;for(let b=0;b<=r;b++){let D=[],R=b/r,N=R*(e-t)+t;for(let G=0;G<=s;G++){let A=G/s,I=A*l+a,z=Math.sin(I),q=Math.cos(I);w.x=N*z,w.y=-R*i+g,w.z=N*q,d.push(w.x,w.y,w.z),y.set(z,p,q).normalize(),f.push(y.x,y.y,y.z),u.push(A,1-R),D.push(m++)}_.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let R=_[D][b],N=_[D+1][b],G=_[D+1][b+1],A=_[D][b+1];(t>0||D!==0)&&(h.push(R,N,A),M+=3),(e>0||D!==r-1)&&(h.push(N,G,A),M+=3)}c.addGroup(x,M,0),x+=M}function E(y){let w=m,M=new _t,p=new $,b=0,D=y===!0?t:e,R=y===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,g*R,0),f.push(0,R,0),u.push(.5,.5),m++;let N=m;for(let G=0;G<=s;G++){let I=G/s*l+a,z=Math.cos(I),q=Math.sin(I);p.x=D*q,p.y=g*R,p.z=D*z,d.push(p.x,p.y,p.z),f.push(0,R,0),M.x=z*.5+.5,M.y=q*.5*R+.5,u.push(M.x,M.y),m++}for(let G=0;G<s;G++){let A=w+G,I=N+G;y===!0?h.push(I,I+1,A):h.push(I+1,I,A),b+=3}c.addGroup(x,b,y===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vr=class n extends Jn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yl=class n extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new $,y=new $,w=new $;for(let M=0;M<e.length;M+=3)u(e[M+0],E),u(e[M+1],y),u(e[M+2],w),l(E,y,w,v)}function l(v,E,y,w){let M=w+1,p=[];for(let b=0;b<=M;b++){p[b]=[];let D=v.clone().lerp(y,b/M),R=E.clone().lerp(y,b/M),N=M-b;for(let G=0;G<=N;G++)G===0&&b===M?p[b][G]=D:p[b][G]=D.clone().lerp(R,G/N)}for(let b=0;b<M;b++)for(let D=0;D<2*(M-b)-1;D++){let R=Math.floor(D/2);D%2===0?(f(p[b][R+1]),f(p[b+1][R]),f(p[b][R])):(f(p[b][R+1]),f(p[b+1][R+1]),f(p[b+1][R]))}}function c(v){let E=new $;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(v),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let v=new $;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let y=g(v)/2/Math.PI+.5,w=x(v)/Math.PI+.5;o.push(y,1-w)}m(),d()}function d(){for(let v=0;v<o.length;v+=6){let E=o[v+0],y=o[v+2],w=o[v+4],M=Math.max(E,y,w),p=Math.min(E,y,w);M>.9&&p<.1&&(E<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,E){let y=v*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function m(){let v=new $,E=new $,y=new $,w=new $,M=new _t,p=new _t,b=new _t;for(let D=0,R=0;D<r.length;D+=9,R+=6){v.set(r[D+0],r[D+1],r[D+2]),E.set(r[D+3],r[D+4],r[D+5]),y.set(r[D+6],r[D+7],r[D+8]),M.set(o[R+0],o[R+1]),p.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),w.copy(v).add(E).add(y).divideScalar(3);let N=g(w);_(M,R+0,v,N),_(p,R+2,E,N),_(b,R+4,y,N)}}function _(v,E,y,w){w<0&&v.x===1&&(o[E]=v.x-1),y.x===0&&y.z===0&&(o[E]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Vn=class n extends yl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new $,s=[],r=[],o=[],a=new $,l=new Be;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(be(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(be(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ta=class extends Ui{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yh=class extends ta{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bp(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var j0=new $,Q0=new $,kd=new bp,zd=new bp,Hd=new bp,ea=class extends Ui{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new $){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Q0.subVectors(s[0],s[1]).add(s[0]),c=Q0);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(j0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=j0),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),kd.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,_,g),zd.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,_,g),Hd.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(kd.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),zd.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Hd.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(kd.calc(l),zd.calc(l),Hd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tg(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function f1(n,t){let e=1-n;return e*e*t}function d1(n,t){return 2*(1-n)*n*t}function p1(n,t){return n*n*t}function rl(n,t,e,i){return f1(n,t)+d1(n,e)+p1(n,i)}function m1(n,t){let e=1-n;return e*e*e*t}function g1(n,t){let e=1-n;return 3*e*e*n*t}function x1(n,t){return 3*(1-n)*n*n*t}function _1(n,t){return n*n*n*t}function ol(n,t,e,i,s){return m1(n,t)+g1(n,e)+x1(n,i)+_1(n,s)}var vl=class extends Ui{constructor(t=new _t,e=new _t,i=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ol(t,s.x,r.x,o.x,a.x),ol(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zh=class extends Ui{constructor(t=new $,e=new $,i=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ol(t,s.x,r.x,o.x,a.x),ol(t,s.y,r.y,o.y,a.y),ol(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ml=class extends Ui{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jh=class extends Ui{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends Ui{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(rl(t,s.x,r.x,o.x),rl(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kh=class extends Ui{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(rl(t,s.x,r.x,o.x),rl(t,s.y,r.y,o.y),rl(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sl=class extends Ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(tg(a,l.x,c.x,h.x,d.x),tg(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},Yd=Object.freeze({__proto__:null,ArcCurve:Yh,CatmullRomCurve3:ea,CubicBezierCurve:vl,CubicBezierCurve3:Zh,EllipseCurve:ta,LineCurve:Ml,LineCurve3:Jh,QuadraticBezierCurve:bl,QuadraticBezierCurve3:Kh,SplineCurve:Sl}),jh=class extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yd[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Yd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},El=class extends jh{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ml(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new bl(this.currentPoint.clone(),new _t(t,e),new _t(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new vl(this.currentPoint.clone(),new _t(t,e),new _t(i,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Sl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new ta(t,e,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mi=class extends El{constructor(t){super(t),this.uuid=$s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new El().fromJSON(s))}return this}};function y1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Zg(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=E1(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,d=l;for(let f=e;f<s;f+=e){let u=n[f],m=n[f+1];u<a&&(a=u),m<l&&(l=m),u>h&&(h=u),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return wl(r,o,e,a,l,c,0),o}function Zg(n,t,e,i,s){let r;if(s===U1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=eg(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=eg(o/i|0,n[o],n[o+1],r);return r&&na(r,r.next)&&(Al(r),r=r.next),r}function Xr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(na(e,e.next)||fn(e.prev,e,e.next)===0)){if(Al(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function wl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&C1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?M1(n,i,s,r):v1(n)){t.push(l.i,n.i,c.i),Al(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=b1(Xr(n),t),wl(n,t,e,i,s,r,2)):o===2&&S1(n,t,e,i,s,r):wl(Xr(n),t,e,i,s,r,1);break}}}function v1(n){let t=n.prev,e=n,i=n.next;if(fn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),u=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=u&&nl(s,a,r,l,o,c,m.x,m.y)&&fn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function M1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(fn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,u=Math.min(a,l,c),m=Math.min(h,d,f),_=Math.max(a,l,c),g=Math.max(h,d,f),x=Zd(u,m,t,e,i),v=Zd(_,g,t,e,i),E=n.prevZ,y=n.nextZ;for(;E&&E.z>=x&&y&&y.z<=v;){if(E.x>=u&&E.x<=_&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&nl(a,h,l,d,c,f,E.x,E.y)&&fn(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=u&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&nl(a,h,l,d,c,f,y.x,y.y)&&fn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=x;){if(E.x>=u&&E.x<=_&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&nl(a,h,l,d,c,f,E.x,E.y)&&fn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=v;){if(y.x>=u&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&nl(a,h,l,d,c,f,y.x,y.y)&&fn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function b1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!na(i,s)&&Kg(i,e,e.next,s)&&Tl(i,s)&&Tl(s,i)&&(t.push(i.i,e.i,s.i),Al(e),Al(e.next),e=n=s),e=e.next}while(e!==n);return Xr(e)}function S1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&L1(o,a)){let l=jg(o,a);o=Xr(o,o.next),l=Xr(l,l.next),wl(o,t,e,i,s,r,0),wl(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function E1(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Zg(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(P1(c))}s.sort(w1);for(let r=0;r<s.length;r++)e=T1(s[r],e);return e}function w1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function T1(n,t){let e=A1(n,t);if(!e)return t;let i=jg(e,n);return Xr(i,i.next),Xr(e,e.next)}function A1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(na(n,e))return e;do{if(na(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Jg(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);Tl(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&R1(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function R1(n,t){return fn(n.prev,n,t.prev)<0&&fn(t.next,n,n.next)<0}function C1(n,t,e,i){let s=n;do s.z===0&&(s.z=Zd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,I1(s)}function I1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Zd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function P1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Jg(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function nl(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Jg(n,t,e,i,s,r,o,a)}function L1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!D1(n,t)&&(Tl(n,t)&&Tl(t,n)&&N1(n,t)&&(fn(n.prev,n,t.prev)||fn(n,t.prev,t))||na(n,t)&&fn(n.prev,n,n.next)>0&&fn(t.prev,t,t.next)>0)}function fn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function na(n,t){return n.x===t.x&&n.y===t.y}function Kg(n,t,e,i){let s=wh(fn(n,t,e)),r=wh(fn(n,t,i)),o=wh(fn(e,i,n)),a=wh(fn(e,i,t));return!!(s!==r&&o!==a||s===0&&Eh(n,e,t)||r===0&&Eh(n,i,t)||o===0&&Eh(e,n,i)||a===0&&Eh(e,t,i))}function Eh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function wh(n){return n>0?1:n<0?-1:0}function D1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Kg(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Tl(n,t){return fn(n.prev,n,n.next)<0?fn(n,t,n.next)>=0&&fn(n,n.prev,t)>=0:fn(n,t,n.prev)<0||fn(n,n.next,t)<0}function N1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function jg(n,t){let e=Jd(n.i,n.x,n.y),i=Jd(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function eg(n,t,e,i){let s=Jd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Al(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function U1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Kd=class{static triangulate(t,e,i=2){return y1(t,e,i)}},ys=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ng(t),ig(i,t);let o=t.length;e.forEach(ng);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ig(i,e[l]);let a=Kd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ng(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ig(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Gs=class n extends ve{constructor(t=new Mi([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:F1,E,y=!1,w,M,p,b;if(x){E=x.getSpacedPoints(h),y=!0,f=!1;let ht=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(h,ht),M=new $,p=new $,b=new $}f||(g=0,u=0,m=0,_=0);let D=a.extractPoints(c),R=D.shape,N=D.holes;!ys.isClockWise(R)&&(R=R.reverse());for(let ht=0,Ct=N.length;ht<Ct;ht++){let Tt=N[ht];ys.isClockWise(Tt)&&(N[ht]=Tt.reverse())}function A(ht){let Tt=10000000000000001e-36,Vt=ht[0];for(let Pt=1;Pt<=ht.length;Pt++){let Q=Pt%ht.length,it=ht[Q],ot=it.x-Vt.x,vt=it.y-Vt.y,It=ot*ot+vt*vt,V=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(Vt.x),Math.abs(Vt.y)),wt=Tt*V*V;if(It<=wt){ht.splice(Q,1),Pt--;continue}Vt=it}}A(R),N.forEach(A);let I=N.length,z=R;for(let ht=0;ht<I;ht++){let Ct=N[ht];R=R.concat(Ct)}function q(ht,Ct,Tt){return Ct||ue("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Ct,Tt)}let F=R.length;function H(ht,Ct,Tt){let Vt,Pt,Q,it=ht.x-Ct.x,ot=ht.y-Ct.y,vt=Tt.x-ht.x,It=Tt.y-ht.y,V=it*it+ot*ot,wt=it*It-ot*vt;if(Math.abs(wt)>Number.EPSILON){let Ot=Math.sqrt(V),Yt=Math.sqrt(vt*vt+It*It),ut=Ct.x-ot/Ot,le=Ct.y+it/Ot,Bt=Tt.x-It/Yt,jt=Tt.y+vt/Yt,O=((Bt-ut)*It-(jt-le)*vt)/(it*It-ot*vt);Vt=ut+it*O-ht.x,Pt=le+ot*O-ht.y;let C=Vt*Vt+Pt*Pt;if(C<=2)return new _t(Vt,Pt);Q=Math.sqrt(C/2)}else{let Ot=!1;it>Number.EPSILON?vt>Number.EPSILON&&(Ot=!0):it<-Number.EPSILON?vt<-Number.EPSILON&&(Ot=!0):Math.sign(ot)===Math.sign(It)&&(Ot=!0),Ot?(Vt=-ot,Pt=it,Q=Math.sqrt(V)):(Vt=it,Pt=ot,Q=Math.sqrt(V/2))}return new _t(Vt/Q,Pt/Q)}let U=[];for(let ht=0,Ct=z.length,Tt=Ct-1,Vt=ht+1;ht<Ct;ht++,Tt++,Vt++)Tt===Ct&&(Tt=0),Vt===Ct&&(Vt=0),U[ht]=H(z[ht],z[Tt],z[Vt]);let X=[],L,J=U.concat();for(let ht=0,Ct=I;ht<Ct;ht++){let Tt=N[ht];L=[];for(let Vt=0,Pt=Tt.length,Q=Pt-1,it=Vt+1;Vt<Pt;Vt++,Q++,it++)Q===Pt&&(Q=0),it===Pt&&(it=0),L[Vt]=H(Tt[Vt],Tt[Q],Tt[it]);X.push(L),J=J.concat(L)}let nt;if(g===0)nt=ys.triangulateShape(z,N);else{let ht=[],Ct=[];for(let Tt=0;Tt<g;Tt++){let Vt=Tt/g,Pt=u*Math.cos(Vt*Math.PI/2),Q=m*Math.sin(Vt*Math.PI/2)+_;for(let it=0,ot=z.length;it<ot;it++){let vt=q(z[it],U[it],Q);bt(vt.x,vt.y,-Pt),Vt===0&&ht.push(vt)}for(let it=0,ot=I;it<ot;it++){let vt=N[it];L=X[it];let It=[];for(let V=0,wt=vt.length;V<wt;V++){let Ot=q(vt[V],L[V],Q);bt(Ot.x,Ot.y,-Pt),Vt===0&&It.push(Ot)}Vt===0&&Ct.push(It)}}nt=ys.triangulateShape(ht,Ct)}let Z=nt.length,dt=m+_;for(let ht=0;ht<F;ht++){let Ct=f?q(R[ht],J[ht],dt):R[ht];y?(p.copy(w.normals[0]).multiplyScalar(Ct.x),M.copy(w.binormals[0]).multiplyScalar(Ct.y),b.copy(E[0]).add(p).add(M),bt(b.x,b.y,b.z)):bt(Ct.x,Ct.y,0)}for(let ht=1;ht<=h;ht++)for(let Ct=0;Ct<F;Ct++){let Tt=f?q(R[Ct],J[Ct],dt):R[Ct];y?(p.copy(w.normals[ht]).multiplyScalar(Tt.x),M.copy(w.binormals[ht]).multiplyScalar(Tt.y),b.copy(E[ht]).add(p).add(M),bt(b.x,b.y,b.z)):bt(Tt.x,Tt.y,d/h*ht)}for(let ht=g-1;ht>=0;ht--){let Ct=ht/g,Tt=u*Math.cos(Ct*Math.PI/2),Vt=m*Math.sin(Ct*Math.PI/2)+_;for(let Pt=0,Q=z.length;Pt<Q;Pt++){let it=q(z[Pt],U[Pt],Vt);bt(it.x,it.y,d+Tt)}for(let Pt=0,Q=N.length;Pt<Q;Pt++){let it=N[Pt];L=X[Pt];for(let ot=0,vt=it.length;ot<vt;ot++){let It=q(it[ot],L[ot],Vt);y?bt(It.x,It.y+E[h-1].y,E[h-1].x+Tt):bt(It.x,It.y,d+Tt)}}}lt(),At();function lt(){let ht=s.length/3;if(f){let Ct=0,Tt=F*Ct;for(let Vt=0;Vt<Z;Vt++){let Pt=nt[Vt];Qt(Pt[2]+Tt,Pt[1]+Tt,Pt[0]+Tt)}Ct=h+g*2,Tt=F*Ct;for(let Vt=0;Vt<Z;Vt++){let Pt=nt[Vt];Qt(Pt[0]+Tt,Pt[1]+Tt,Pt[2]+Tt)}}else{for(let Ct=0;Ct<Z;Ct++){let Tt=nt[Ct];Qt(Tt[2],Tt[1],Tt[0])}for(let Ct=0;Ct<Z;Ct++){let Tt=nt[Ct];Qt(Tt[0]+F*h,Tt[1]+F*h,Tt[2]+F*h)}}i.addGroup(ht,s.length/3-ht,0)}function At(){let ht=s.length/3,Ct=0;pt(z,Ct),Ct+=z.length;for(let Tt=0,Vt=N.length;Tt<Vt;Tt++){let Pt=N[Tt];pt(Pt,Ct),Ct+=Pt.length}i.addGroup(ht,s.length/3-ht,1)}function pt(ht,Ct){let Tt=ht.length;for(;--Tt>=0;){let Vt=Tt,Pt=Tt-1;Pt<0&&(Pt=ht.length-1);for(let Q=0,it=h+g*2;Q<it;Q++){let ot=F*Q,vt=F*(Q+1),It=Ct+Vt+ot,V=Ct+Pt+ot,wt=Ct+Pt+vt,Ot=Ct+Vt+vt;qt(It,V,wt,Ot)}}}function bt(ht,Ct,Tt){l.push(ht),l.push(Ct),l.push(Tt)}function Qt(ht,Ct,Tt){ne(ht),ne(Ct),ne(Tt);let Vt=s.length/3,Pt=v.generateTopUV(i,s,Vt-3,Vt-2,Vt-1);_e(Pt[0]),_e(Pt[1]),_e(Pt[2])}function qt(ht,Ct,Tt,Vt){ne(ht),ne(Ct),ne(Vt),ne(Ct),ne(Tt),ne(Vt);let Pt=s.length/3,Q=v.generateSideWallUV(i,s,Pt-6,Pt-3,Pt-2,Pt-1);_e(Q[0]),_e(Q[1]),_e(Q[3]),_e(Q[1]),_e(Q[2]),_e(Q[3])}function ne(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function _e(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return O1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yd[s.type]().fromJSON(s)),new n(i,t.options)}},F1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new _t(r,o),new _t(a,l),new _t(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[s*3],u=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-d),new _t(f,1-m),new _t(_,1-x)]:[new _t(a,1-l),new _t(h,1-d),new _t(u,1-m),new _t(g,1-x)]}};function O1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Yi=class n extends yl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Rl=class n extends ve{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=be(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new $,f=new _t,u=new $,m=new $,_=new $,g=0,x=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,u.x=x*1,u.y=-g,u.z=x*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,u.x=x*1,u.y=-g,u.z=x*0,m.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(m)}for(let v=0;v<=e;v++){let E=i+v*h*s,y=Math.sin(E),w=Math.cos(E);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*y,d.y=t[M].y,d.z=t[M].x*w,o.push(d.x,d.y,d.z),f.x=v/e,f.y=M/(t.length-1),a.push(f.x,f.y);let p=l[3*M+0]*y,b=l[3*M+1],D=l[3*M+0]*w;c.push(p,b,D)}}for(let v=0;v<e;v++)for(let E=0;E<t.length-1;E++){let y=E+v*t.length,w=y,M=y+t.length,p=y+t.length+1,b=y+1;r.push(w,M,b),r.push(p,b,M)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var bi=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],m=[],_=[],g=[];for(let x=0;x<h;x++){let v=x*f-o;for(let E=0;E<c;E++){let y=E*d-r;m.push(y,-v,0),_.push(0,0,1),g.push(E/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let E=v+c*x,y=v+c*(x+1),w=v+1+c*(x+1),M=v+1+c*x;u.push(E,y,M),u.push(y,w,M)}this.setIndex(u),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Cl=class n extends ve{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,f=(e-t)/s,u=new $,m=new _t;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let x=r+g/i*o;u.x=d*Math.cos(x),u.y=d*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}d+=f}for(let _=0;_<s;_++){let g=_*(i+1);for(let x=0;x<i;x++){let v=x+g,E=v,y=v+i+1,w=v+i+2,M=v+1;a.push(E,y,M),a.push(y,w,M)}}this.setIndex(a),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},$r=class n extends ve{constructor(t=new Mi([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(o,2));function c(h){let d=s.length/3,f=h.extractPoints(e),u=f.shape,m=f.holes;ys.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,x=m.length;g<x;g++){let v=m[g];ys.isClockWise(v)===!0&&(m[g]=v.reverse())}let _=ys.triangulateShape(u,m);for(let g=0,x=m.length;g<x;g++){let v=m[g];u=u.concat(v)}for(let g=0,x=u.length;g<x;g++){let v=u[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,x=_.length;g<x;g++){let v=_[g],E=v[0]+d,y=v[1]+d,w=v[2]+d;i.push(E,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return B1(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function B1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Ln=class n extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new $,f=new $,u=[],m=[],_=[],g=[];for(let x=0;x<=i;x++){let v=[],E=x/i,y=o+E*a,w=t*Math.cos(y),M=Math.sqrt(t*t-w*w),p=0;x===0&&o===0?p=.5/e:x===i&&l===Math.PI&&(p=-.5/e);for(let b=0;b<=e;b++){let D=b/e,R=s+D*r;d.x=-M*Math.cos(R),d.y=w,d.z=M*Math.sin(R),m.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),g.push(D+p,1-E),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<e;v++){let E=h[x][v+1],y=h[x][v],w=h[x+1][v],M=h[x+1][v+1];(x!==0||o>0)&&u.push(E,y,M),(x!==i-1||l<Math.PI)&&u.push(y,w,M)}this.setIndex(u),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dn=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new $,u=new $,m=new $;for(let _=0;_<=i;_++){let g=o+_/i*a;for(let x=0;x<=s;x++){let v=x/s*r;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),m.subVectors(u,f).normalize(),h.push(m.x,m.y,m.z),d.push(x/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=s;g++){let x=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,E=(s+1)*(_-1)+g,y=(s+1)*_+g;l.push(x,v,y),l.push(v,E,y)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function to(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(sg(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(sg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ri(n){let t={};for(let e=0;e<n.length;e++){let i=to(n[e]);for(let s in i)t[s]=i[s]}return t}function sg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function k1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Sp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var qs={clone:to,merge:ri},z1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z1,this.fragmentShader=H1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=to(t.uniforms),this.uniformsGroups=k1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Et().setHex(s.value);break;case"v2":this.uniforms[i].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Be().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ia=class extends Wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Si=class extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Il=class extends Si{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return be(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},qr=class extends Li{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Et(16777215),this.specular=new Et(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ii=class extends Li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qh=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ug,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tu=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Th(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Mr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eu=class extends Mr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wd,endingEnd:Wd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xd:r=t,a=2*e-i;break;case $d:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xd:o=t,l=2*i-e;break;case $d:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(i-e)/(s-e),_=m*m,g=_*m,x=-f*g+2*f*_-f*m,v=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,E=(-1-u)*g+(1.5+u)*_+.5*m,y=u*g-u*_;for(let w=0;w!==a;++w)r[w]=x*o[h+w]+v*o[c+w]+E*o[l+w]+y*o[d+w];return r}},nu=class extends Mr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},iu=class extends Mr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},su=class extends Mr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-e)/(s-e),_=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*m;return r}let f=a*2,u=t-1;for(let m=0;m!==a;++m){let _=o[c+m],g=o[l+m],x=u*f+m*2,v=d[x],E=d[x+1],y=t*f+m*2,w=h[y],M=h[y+1],p=V1(i,e,v,w,s);r[m]=Qg(p,_,E,M,g)}return r}};function Qg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function G1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function V1(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Qg(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=G1(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Fi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bo(e,this.TimeBufferType),this.values=Bo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Bo(t.times,Array),values:Bo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Th(t.settings)&&(i.settings={inTangents:Bo(t.settings.inTangents,Array),outTangents:Bo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new su(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case al:e=this.InterpolantFactoryMethodDiscrete;break;case zh:e=this.InterpolantFactoryMethodLinear;break;case Ih:e=this.InterpolantFactoryMethodSmooth;break;case Vd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return he("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return al;case this.InterpolantFactoryMethodLinear:return zh;case this.InterpolantFactoryMethodSmooth:return Ih;case this.InterpolantFactoryMethodBezier:return Vd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Th(this.settings)&&(rg(this.settings.inTangents,t),rg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Th(this.settings)&&(og(this.settings.inTangents,t),og(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ue("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Iv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ih,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,f=d-i,u=d+i;for(let m=0;m!==i;++m){let _=e[d+m];if(_!==e[f+m]||_!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,f=o*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Th(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rg(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function og(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=zh;var br=class extends Fi{constructor(t,e,i){super(t,e,i)}};br.prototype.ValueTypeName="bool";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=al;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;var ru=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}};ru.prototype.ValueTypeName="color";var ou=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}};ou.prototype.ValueTypeName="number";var au=class extends Mr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)$i.slerpFlat(r,0,o,c-a,o,c,l);return r}},Pl=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new au(this.times,this.values,this.getValueSize(),t)}};Pl.prototype.ValueTypeName="quaternion";Pl.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends Fi{constructor(t,e,i){super(t,e,i)}};Sr.prototype.ValueTypeName="string";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=al;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var lu=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}};lu.prototype.ValueTypeName="vector";var cu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tx=new cu,hu=class{constructor(t){this.manager=t!==void 0?t:tx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hu.DEFAULT_MATERIAL_NAME="__DEFAULT";var sa=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ll=class extends sa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gd=new Be,ag=new $,lg=new $,uu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ag.setFromMatrixPosition(t.matrixWorld),e.position.copy(ag),lg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Gd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Gd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Gd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ah=new $,Rh=new $i,xs=new $,Dl=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ah,Rh,xs),xs.x===1&&xs.y===1&&xs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ah,Rh,xs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ah,Rh,xs),xs.x===1&&xs.y===1&&xs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ah,Rh,xs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},pr=new $,cg=new _t,hg=new _t,hi=class extends Dl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pr.x,pr.y).multiplyScalar(-t/pr.z),pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pr.x,pr.y).multiplyScalar(-t/pr.z)}getViewSize(t,e){return this.getViewBounds(t,cg,hg),e.subVectors(hg,cg)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(il*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yr=class extends Dl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jd=class extends uu{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nl=class extends sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new jd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ul=class extends sa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ko=-90,zo=1,ra=class extends tn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hi(ko,zo,t,e);s.layers=this.layers,this.add(s);let r=new hi(ko,zo,t,e);r.layers=this.layers,this.add(r);let o=new hi(ko,zo,t,e);o.layers=this.layers,this.add(o);let a=new hi(ko,zo,t,e);a.layers=this.layers,this.add(a);let l=new hi(ko,zo,t,e);l.layers=this.layers,this.add(l);let c=new hi(ko,zo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},fu=class extends hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Fl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=W1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function W1(){this._document.hidden===!1&&this.reset()}var Ep="\\[\\]\\.:\\/",X1=new RegExp("["+Ep+"]","g"),wp="[^"+Ep+"]",$1="[^"+Ep.replace("\\.","")+"]",q1=/((?:WC+[\/:])*)/.source.replace("WC",wp),Y1=/(WCOD+)?/.source.replace("WCOD",$1),Z1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wp),J1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wp),K1=new RegExp("^"+q1+Y1+Z1+J1+"$"),j1=["material","materials","bones","map"],Ch=["__proto__","constructor","prototype"],Qd=class{constructor(t,e,i){let s=i||ln.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ln=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(X1,"")}static parseTrackName(t){let e=K1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);j1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ch.includes(i)||Ch.includes(e.objectIndex)||Ch.includes(s)||Ch.includes(r)){ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=Qd;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z2=new Float32Array(1);var tp=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Tp(n,t,e,i){let s=Q1(i);switch(e){case fp:return n*t;case xu:return n*t/s.components*s.byteLength;case _u:return n*t/s.components*s.byteLength;case Ar:return n*t*2/s.components*s.byteLength;case yu:return n*t*2/s.components*s.byteLength;case dp:return n*t*3/s.components*s.byteLength;case os:return n*t*4/s.components*s.byteLength;case vu:return n*t*4/s.components*s.byteLength;case $l:case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yl:case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bu:case Eu:return Math.max(n,16)*Math.max(t,8)/4;case Mu:case Su:return Math.max(n,8)*Math.max(t,8)/2;case wu:case Tu:case Ru:case Cu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Au:case Jl:case Iu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Du:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Nu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Uu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Fu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ou:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Bu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ku:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Hu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Gu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Wu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Xu:case $u:case qu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Yu:case Zu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Kl:case Ju:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Q1(n){switch(n){case Ei:case lp:return{byteLength:1,components:1};case aa:case cp:case Un:return{byteLength:2,components:1};case mu:case gu:return{byteLength:2,components:4};case rs:case pu:case di:return{byteLength:4,components:1};case hp:case up:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bx(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function sM(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let d=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,d);else{f.sort(s);let u=0;for(let m=1;m<f.length;m++){let _=f[u],g=f[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++u,f[u]=g)}f.length=u+1;for(let m=0,_=f.length;m<_;m++){let g=f[m];n.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var rM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oM=`#ifdef USE_ALPHAHASH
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
#endif`,aM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uM=`#ifdef USE_AOMAP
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
#endif`,fM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dM=`#ifdef USE_BATCHING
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
#endif`,pM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_M=`#ifdef USE_IRIDESCENCE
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
#endif`,yM=`#ifdef USE_BUMPMAP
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
#endif`,vM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,MM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,SM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,EM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,TM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,AM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,RM=`#define PI 3.141592653589793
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
} // validated`,CM=`vec3 transformedNormal = objectNormal;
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
#endif`,IM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,PM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,LM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,DM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,NM="gl_FragColor = linearToOutputTexel( gl_FragColor );",UM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,FM=`#ifdef USE_ENVMAP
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
#endif`,OM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,BM=`#ifdef USE_ENVMAP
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
#endif`,kM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zM=`#ifdef USE_ENVMAP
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
#endif`,HM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,GM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,VM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,WM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,XM=`#ifdef USE_GRADIENTMAP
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
}`,$M=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,YM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ZM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,JM=`#ifdef USE_ANISOTROPY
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
#endif`,KM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,QM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eb=`PhysicalMaterial material;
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
#endif`,nb=`uniform sampler2D dfgLUT;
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
}`,ib=`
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
#endif`,sb=`#if defined( RE_IndirectDiffuse )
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
#endif`,rb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ob=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ub=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,db=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pb=`#if defined( USE_POINTS_UV )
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
#endif`,mb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_b=`#if defined( USE_MORPHCOLORS )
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
#endif`,yb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vb=`#ifdef USE_MORPHTARGETS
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
#endif`,Mb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ab=`#ifdef USE_NORMALMAP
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
#endif`,Rb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ib=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Db=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ub=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ob=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vb=`float getShadowMask() {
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
}`,Wb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xb=`#ifdef USE_SKINNING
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
#endif`,$b=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qb=`#ifdef USE_SKINNING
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
#endif`,Yb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jb=`#ifdef USE_TRANSMISSION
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
#endif`,Qb=`#ifdef USE_TRANSMISSION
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
#endif`,tS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rS=`uniform sampler2D t2D;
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
}`,oS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aS=`uniform float backgroundBlurriness;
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
}`,lS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hS=`#include <common>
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
}`,uS=`#if DEPTH_PACKING == 3200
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
}`,fS=`#define DISTANCE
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
}`,dS=`#define DISTANCE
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
}`,pS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gS=`uniform float scale;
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
}`,xS=`uniform vec3 diffuse;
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
}`,_S=`#include <common>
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
}`,yS=`uniform vec3 diffuse;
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
}`,vS=`#define LAMBERT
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
}`,MS=`#define LAMBERT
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
}`,bS=`#define MATCAP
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
}`,SS=`#define MATCAP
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
}`,ES=`#define NORMAL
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
}`,wS=`#define NORMAL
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
}`,TS=`#define PHONG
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
}`,AS=`#define PHONG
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
}`,RS=`#define STANDARD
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
}`,CS=`#define STANDARD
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
}`,IS=`#define TOON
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
}`,PS=`#define TOON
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
}`,LS=`uniform float size;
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
}`,DS=`uniform vec3 diffuse;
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
}`,NS=`#include <common>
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
}`,US=`uniform vec3 color;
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
}`,FS=`uniform float rotation;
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
}`,OS=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:rM,alphahash_pars_fragment:oM,alphamap_fragment:aM,alphamap_pars_fragment:lM,alphatest_fragment:cM,alphatest_pars_fragment:hM,aomap_fragment:uM,aomap_pars_fragment:fM,batching_pars_vertex:dM,batching_vertex:pM,begin_vertex:mM,beginnormal_vertex:gM,bsdfs:xM,iridescence_fragment:_M,bumpmap_pars_fragment:yM,clipping_planes_fragment:vM,clipping_planes_pars_fragment:MM,clipping_planes_pars_vertex:bM,clipping_planes_vertex:SM,color_fragment:EM,color_pars_fragment:wM,color_pars_vertex:TM,color_vertex:AM,common:RM,defaultnormal_vertex:CM,displacementmap_pars_vertex:IM,displacementmap_vertex:PM,emissivemap_fragment:LM,emissivemap_pars_fragment:DM,colorspace_fragment:NM,colorspace_pars_fragment:UM,envmap_fragment:FM,envmap_common_pars_fragment:OM,envmap_pars_fragment:BM,envmap_pars_vertex:kM,envmap_physical_pars_fragment:JM,envmap_vertex:zM,fog_vertex:HM,fog_pars_vertex:GM,fog_fragment:VM,fog_pars_fragment:WM,gradientmap_pars_fragment:XM,lightmap_pars_fragment:$M,lights_lambert_fragment:qM,lights_lambert_pars_fragment:YM,lights_pars_begin:ZM,lights_toon_fragment:KM,lights_toon_pars_fragment:jM,lights_phong_fragment:QM,lights_phong_pars_fragment:tb,lights_physical_fragment:eb,lights_physical_pars_fragment:nb,lights_fragment_begin:ib,lights_fragment_maps:sb,lights_fragment_end:rb,lightprobes_pars_fragment:ob,logdepthbuf_fragment:ab,logdepthbuf_pars_fragment:lb,logdepthbuf_pars_vertex:cb,logdepthbuf_vertex:hb,map_fragment:ub,map_pars_fragment:fb,map_particle_fragment:db,map_particle_pars_fragment:pb,metalnessmap_fragment:mb,metalnessmap_pars_fragment:gb,morphinstance_vertex:xb,morphcolor_vertex:_b,morphnormal_vertex:yb,morphtarget_pars_vertex:vb,morphtarget_vertex:Mb,normal_fragment_begin:bb,normal_fragment_maps:Sb,normal_pars_fragment:Eb,normal_pars_vertex:wb,normal_vertex:Tb,normalmap_pars_fragment:Ab,clearcoat_normal_fragment_begin:Rb,clearcoat_normal_fragment_maps:Cb,clearcoat_pars_fragment:Ib,iridescence_pars_fragment:Pb,opaque_fragment:Lb,packing:Db,premultiplied_alpha_fragment:Nb,project_vertex:Ub,dithering_fragment:Fb,dithering_pars_fragment:Ob,roughnessmap_fragment:Bb,roughnessmap_pars_fragment:kb,shadowmap_pars_fragment:zb,shadowmap_pars_vertex:Hb,shadowmap_vertex:Gb,shadowmask_pars_fragment:Vb,skinbase_vertex:Wb,skinning_pars_vertex:Xb,skinning_vertex:$b,skinnormal_vertex:qb,specularmap_fragment:Yb,specularmap_pars_fragment:Zb,tonemapping_fragment:Jb,tonemapping_pars_fragment:Kb,transmission_fragment:jb,transmission_pars_fragment:Qb,uv_pars_fragment:tS,uv_pars_vertex:eS,uv_vertex:nS,worldpos_vertex:iS,background_vert:sS,background_frag:rS,backgroundCube_vert:oS,backgroundCube_frag:aS,cube_vert:lS,cube_frag:cS,depth_vert:hS,depth_frag:uS,distance_vert:fS,distance_frag:dS,equirect_vert:pS,equirect_frag:mS,linedashed_vert:gS,linedashed_frag:xS,meshbasic_vert:_S,meshbasic_frag:yS,meshlambert_vert:vS,meshlambert_frag:MS,meshmatcap_vert:bS,meshmatcap_frag:SS,meshnormal_vert:ES,meshnormal_frag:wS,meshphong_vert:TS,meshphong_frag:AS,meshphysical_vert:RS,meshphysical_frag:CS,meshtoon_vert:IS,meshtoon_frag:PS,points_vert:LS,points_frag:DS,shadow_vert:NS,shadow_frag:US,sprite_vert:FS,sprite_frag:OS},ec=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new gl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:to(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Vs});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===jr&&(e.minFilter=ui),new ra(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},tf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ra(1,10,null),this._boxMesh=new se(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ws||t.mapping===Tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=nx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ex(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ex(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ef(n,t,e){return new ec(n,{minFilter:jr,generateMipmaps:t,type:Un,colorSpace:ll,depthBuffer:e})}function fa(n,t,e){return new Wn({name:n,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:Nn,blending:Vs,depthTest:!1,depthWrite:!1})}function ex(n){return fa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nx(n){return fa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var BS=256,ix=256,kS=512,Cp=class{constructor(t){this._cubeMapGenerator=new tf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(jl(6/r),16),BS),a=Math.min(2*o,ix),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=ef(o,!1,!1),i.texture.minFilter=ui);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=zS());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ws||t.mapping===Tr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(jl(s),ix),kS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ef(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function zS(){return fa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},As={basic:{uniforms:ri([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:ri([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:ri([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:ri([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:ri([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:ri([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:ri([Xt.points,Xt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:ri([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:ri([Xt.common,Xt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:ri([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:ri([Xt.sprite,Xt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:ri([Xt.common,Xt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:ri([Xt.lights,Xt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};As.physical={uniforms:ri([As.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var ju={r:0,b:0,g:0},HS=new Be,Sx=new xe;Sx.set(-1,0,0,0,1,0,0,0,1);function GS(n,t,e,i,s,r){let o=new Et(0),a=s===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,m=null;function _(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let p=M.mapping;(p===Ws||p===Tr||p===Wl||p===Xl)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(w):M=t.get(M)}return M}function g(w){let M=w.background,p=u.get(w);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},u.set(w,p));let b=w.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==b){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new Cp(n)),p.renderTarget=m.fromTexture(M,b,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function x(w){let M=!1,p=_(w);p===null?E(o,a):p&&p.isColor&&(E(p,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(w,M){let p=_(M);p&&p.isCubeTexture?(c===void 0&&(c=new se(new Mn(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:to(As.backgroundCube.uniforms),vertexShader:As.backgroundCube.vertexShader,fragmentShader:As.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(HS.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sx),c.material.toneMapped=Ae.getTransfer(p.colorSpace)!==ze,(h!==p||d!==p.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new se(new bi(2,2),new Wn({name:"BackgroundMaterial",uniforms:to(As.background.uniforms),vertexShader:As.background.vertexShader,fragmentShader:As.background.fragmentShader,side:Er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(p.colorSpace)!==ze,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,M){w.getRGB(ju,Sp(n)),e.buffers.color.setClear(ju.r,ju.g,ju.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),a=M,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,E(o,a)},render:x,addToRenderList:v,dispose:y}}function VS(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(N,G,A,I,z){let q=!1,F=d(N,I,A,G);r!==F&&(r=F,c(r.object)),q=u(N,I,A,z),q&&m(N,I,A,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(N,G,A,I),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function d(N,G,A,I){let z=I.wireframe===!0,q=i[G.id];q===void 0&&(q={},i[G.id]=q);let F=N.isInstancedMesh===!0?N.id:0,H=q[F];H===void 0&&(H={},q[F]=H);let U=H[A.id];U===void 0&&(U={},H[A.id]=U);let X=U[z];return X===void 0&&(X=f(l()),U[z]=X),X}function f(N){let G=[],A=[],I=[];for(let z=0;z<e;z++)G[z]=0,A[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:A,attributeDivisors:I,object:N,attributes:{},index:null}}function u(N,G,A,I){let z=r.attributes,q=G.attributes,F=0,H=A.getAttributes();for(let U in H)if(H[U].location>=0){let L=z[U],J=q[U];if(J===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(J=N.instanceColor)),L===void 0||L.attribute!==J||J&&L.data!==J.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function m(N,G,A,I){let z={},q=G.attributes,F=0,H=A.getAttributes();for(let U in H)if(H[U].location>=0){let L=q[U];L===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(L=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(L=N.instanceColor));let J={};J.attribute=L,L&&L.data&&(J.data=L.data),z[U]=J,F++}r.attributes=z,r.attributesNum=F,r.index=I}function _(){let N=r.newAttributes;for(let G=0,A=N.length;G<A;G++)N[G]=0}function g(N){x(N,0)}function x(N,G){let A=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;A[N]=1,I[N]===0&&(n.enableVertexAttribArray(N),I[N]=1),z[N]!==G&&(n.vertexAttribDivisor(N,G),z[N]=G)}function v(){let N=r.newAttributes,G=r.enabledAttributes;for(let A=0,I=G.length;A<I;A++)G[A]!==N[A]&&(n.disableVertexAttribArray(A),G[A]=0)}function E(N,G,A,I,z,q,F){F===!0?n.vertexAttribIPointer(N,G,A,z,q):n.vertexAttribPointer(N,G,A,I,z,q)}function y(N,G,A,I){_();let z=I.attributes,q=A.getAttributes(),F=G.defaultAttributeValues;for(let H in q){let U=q[H];if(U.location>=0){let X=z[H];if(X===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(X=N.instanceColor)),X!==void 0){let L=X.normalized,J=X.itemSize,nt=t.get(X);if(nt===void 0)continue;let Z=nt.buffer,dt=nt.type,lt=nt.bytesPerElement,At=dt===n.INT||dt===n.UNSIGNED_INT||X.gpuType===pu;if(X.isInterleavedBufferAttribute){let pt=X.data,bt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Qt=X.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let qt=0;qt<U.locationSize;qt++)x(U.location+qt,pt.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let qt=0;qt<U.locationSize;qt++)g(U.location+qt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let qt=0;qt<U.locationSize;qt++)E(U.location+qt,J/U.locationSize,dt,L,bt*lt,(Qt+J/U.locationSize*qt)*lt,At)}else{if(X.isInstancedBufferAttribute){for(let pt=0;pt<U.locationSize;pt++)x(U.location+pt,X.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let pt=0;pt<U.locationSize;pt++)g(U.location+pt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let pt=0;pt<U.locationSize;pt++)E(U.location+pt,J/U.locationSize,dt,L,J*lt,J/U.locationSize*pt*lt,At)}}else if(F!==void 0){let L=F[H];if(L!==void 0)switch(L.length){case 2:n.vertexAttrib2fv(U.location,L);break;case 3:n.vertexAttrib3fv(U.location,L);break;case 4:n.vertexAttrib4fv(U.location,L);break;default:n.vertexAttrib1fv(U.location,L)}}}}v()}function w(){D();for(let N in i){let G=i[N];for(let A in G){let I=G[A];for(let z in I){let q=I[z];for(let F in q)h(q[F].object),delete q[F];delete I[z]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;let G=i[N.id];for(let A in G){let I=G[A];for(let z in I){let q=I[z];for(let F in q)h(q[F].object),delete q[F];delete I[z]}}delete i[N.id]}function p(N){for(let G in i){let A=i[G];for(let I in A){let z=A[I];if(z[N.id]===void 0)continue;let q=z[N.id];for(let F in q)h(q[F].object),delete q[F];delete z[N.id]}}}function b(N){for(let G in i){let A=i[G],I=N.isInstancedMesh===!0?N.id:0,z=A[I];if(z!==void 0){for(let q in z){let F=z[q];for(let H in F)h(F[H].object),delete F[H];delete z[q]}delete A[I],Object.keys(A).length===0&&delete i[G]}}}function D(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function WS(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function XS(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==os&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let b=p===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Ei&&p!==di&&!b&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(he("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:w,samples:M}}function $S(n){let t=this,e=null,i=0,s=!1,r=!1,o=new is,a=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,x=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,E=v*4,y=x.clippingState||null;l.value=y,y=h(m,f,E,u);for(let w=0;w!==E;++w)y[w]=e[w];x.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let x=u+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let E=0,y=u;E!==_;++E,y+=4)o.copy(d[E]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var sx=256,qS=3,YS=20,Ex=256,wx=16,ZS=3,JS=new $,KS=new Et,ua=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=JS}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(KS));let g=new ra(i,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sx,jl(t))}_fromTexture(t,e){t.mapping===Ws||t.mapping===Tr?this._setSize(t.image.length===0?sx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ef(t,!1,!1),i=Math.log2(t)-qS;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ef(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jS(),this._integrationMaterial=QS());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wx);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-ZS)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ex*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=tE());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function jS(){return fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ex}u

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
	`)}function QS(){return fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wx}},`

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
	`)}function tE(){return fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${YS}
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
	`)}function eE(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Wl||u===Xl)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new ec(m.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,m=u===Wl||u===Xl,_=u===Ws||u===Tr;if(m||_){let g=e.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new ua(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return m&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new ua(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,u){return u===Wl?f.mapping=Ws:u===Xl&&(f.mapping=Tr),f}function l(f){let u=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&u++;return u===m}function c(f){let u=f.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function nE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Xi("WebGLRenderer: "+i+" extension not supported."),s}}}function iE(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)t.update(_[g],n.ARRAY_BUFFER)}function d(m){let _=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,E=g.count>=65535?Jo:Zo,y=new E(Math.ceil(v/3)*6,1),w=y.array;if(_!==null){let p=_.array;x=_.version;for(let b=0,D=0;b<v;b+=3){let R=p[b+0],N=p[b+1],G=p[b+2];w[D++]=R,w[D++]=N,w[D++]=N,w[D++]=G,w[D++]=G,w[D++]=R}}else{x=g.version;for(let p=0,b=0;p<v;p+=3){let D=p+0,R=p+1,N=p+2;w[b++]=D,w[b++]=R,w[b++]=R,w[b++]=N,w[b++]=N,w[b++]=D}}y.version=x;let M=r.get(m);M&&t.remove(M),r.set(m,y)}function f(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&d(m)}else d(m);return r.get(m)}function u(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function sE(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,d*o,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,u);let _=0;for(let g=0;g<u;g++)_+=f[g];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function rE(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function oE(n,t,e){let i=new WeakMap,s=new Qe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==d){let D=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;u===!0&&(E=1),m===!0&&(E=2),_===!0&&(E=3);let y=a.attributes.position.count*E,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*w*4*d),p=new fl(M,y,w,d);p.type=di,p.needsUpdate=!0;let b=E*4;for(let R=0;R<d;R++){let N=g[R],G=x[R],A=v[R],I=y*w*4*R;for(let z=0;z<N.count;z++){let q=z*b;u===!0&&(s.fromBufferAttribute(N,z),M[I+q+0]=s.x,M[I+q+1]=s.y,M[I+q+2]=s.z,M[I+q+3]=0),m===!0&&(s.fromBufferAttribute(G,z),M[I+q+4]=s.x,M[I+q+5]=s.y,M[I+q+6]=s.z,M[I+q+7]=0),_===!0&&(s.fromBufferAttribute(A,z),M[I+q+8]=s.x,M[I+q+9]=s.y,M[I+q+10]=s.z,M[I+q+11]=A.itemSize===4?s.w:1)}}f={count:d,texture:p,size:new _t(y,w)},i.set(a,f),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function aE(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var lE={[Bl]:"LINEAR_TONE_MAPPING",[kl]:"REINHARD_TONE_MAPPING",[zl]:"CINEON_TONE_MAPPING",[Kr]:"ACES_FILMIC_TONE_MAPPING",[Gl]:"AGX_TONE_MAPPING",[Vl]:"NEUTRAL_TONE_MAPPING",[Hl]:"CUSTOM_TONE_MAPPING"};function cE(n,t,e,i,s,r){let o=new vn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ve;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let d=new ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new se(h,d),u=new Yr(-1,1,1,-1,0,1),m=null,_=null,g=!1,x,v=null,E=[],y=!1,w=performance.now();this.setSize=function(M,p){o.setSize(M,p),a!==null&&a.setSize(M,p),l!==null&&l.setSize(M,p);for(let b=0;b<E.length;b++){let D=E[b];D.setSize&&D.setSize(M,p)}},this.setEffects=function(M){E=M,y=E.length>0&&E[0].isRenderPass===!0;let p=o.width,b=o.height;E.length>0&&a===null&&(a=new vn(p,b,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new vn(p,b,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(R=>R.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new Hs(p,b),r===!0&&(c.format=ws,c.type=Qr)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let R=0;R<E.length;R++){let N=E[R];N.setSize&&N.setSize(p,b),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,p){if(g||M.toneMapping===Es&&E.length===0)return!1;if(v=p,p!==null){let b=p.width,D=p.height;(o.width!==b||o.height!==D)&&this.setSize(b,D)}return y===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=Es,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=x,g=!0;let p=performance.now(),b=(p-w)/1e3;w=p;let D=o,R=a;for(let N=0;N<E.length;N++){let G=E[N];G.enabled!==!1&&(G.render(M,R,D,b),G.needsSwap!==!1&&(D=R,R=R===a?l:a))}if(m!==M.outputColorSpace||_!==M.toneMapping){m=M.outputColorSpace,_=M.toneMapping,d.defines={},Ae.getTransfer(m)===ze&&(d.defines.SRGB_TRANSFER="");let N=lE[_];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(v),M.render(f,u),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Tx=new fi,Ax=new Hs(1,1),Rx=new xl(1),Cx=new fl,Ix=new Vh,Px=new gl,rx=[],ox=[],ax=new Float32Array(16),lx=new Float32Array(9),cx=new Float32Array(4);function da(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=rx[s];if(r===void 0&&(r=new Float32Array(s),rx[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Fn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function On(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function sf(n,t){let e=ox[t];e===void 0&&(e=new Int32Array(t),ox[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function hE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function uE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;n.uniform2fv(this.addr,t),On(e,t)}}function fE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fn(e,t))return;n.uniform3fv(this.addr,t),On(e,t)}}function dE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;n.uniform4fv(this.addr,t),On(e,t)}}function pE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),On(e,t)}else{if(Fn(e,i))return;cx.set(i),n.uniformMatrix2fv(this.addr,!1,cx),On(e,i)}}function mE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),On(e,t)}else{if(Fn(e,i))return;lx.set(i),n.uniformMatrix3fv(this.addr,!1,lx),On(e,i)}}function gE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),On(e,t)}else{if(Fn(e,i))return;ax.set(i),n.uniformMatrix4fv(this.addr,!1,ax),On(e,i)}}function xE(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _E(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;n.uniform2iv(this.addr,t),On(e,t)}}function yE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fn(e,t))return;n.uniform3iv(this.addr,t),On(e,t)}}function vE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;n.uniform4iv(this.addr,t),On(e,t)}}function ME(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function bE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;n.uniform2uiv(this.addr,t),On(e,t)}}function SE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fn(e,t))return;n.uniform3uiv(this.addr,t),On(e,t)}}function EE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;n.uniform4uiv(this.addr,t),On(e,t)}}function rf(n){return n.version===0&&(n.compareFunction=gp,n.needsUpdate=!0),n}function wE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=rf(Ax):r=Tx,e.setTexture2D(t||r,s)}function TE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ix,s)}function AE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=rf(Rx):r=Px,e.setTextureCube(t||r,s)}function RE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Cx,s)}function CE(n){switch(n){case 5126:return hE;case 35664:return uE;case 35665:return fE;case 35666:return dE;case 35674:return pE;case 35675:return mE;case 35676:return gE;case 5124:case 35670:return xE;case 35667:case 35671:return _E;case 35668:case 35672:return yE;case 35669:case 35673:return vE;case 5125:return ME;case 36294:return bE;case 36295:return SE;case 36296:return EE;case 35678:case 36198:case 36298:case 36306:case 35682:return wE;case 35679:case 36299:case 36307:return TE;case 35680:case 36300:case 36308:case 36293:return AE;case 36289:case 36303:case 36311:case 36292:return RE}}function IE(n,t){n.uniform1fv(this.addr,t)}function PE(n,t){let e=da(t,this.size,2);n.uniform2fv(this.addr,e)}function LE(n,t){let e=da(t,this.size,3);n.uniform3fv(this.addr,e)}function DE(n,t){let e=da(t,this.size,4);n.uniform4fv(this.addr,e)}function NE(n,t){let e=da(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function UE(n,t){let e=da(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function FE(n,t){let e=da(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function OE(n,t){n.uniform1iv(this.addr,t)}function BE(n,t){n.uniform2iv(this.addr,t)}function kE(n,t){n.uniform3iv(this.addr,t)}function zE(n,t){n.uniform4iv(this.addr,t)}function HE(n,t){n.uniform1uiv(this.addr,t)}function GE(n,t){n.uniform2uiv(this.addr,t)}function VE(n,t){n.uniform3uiv(this.addr,t)}function WE(n,t){n.uniform4uiv(this.addr,t)}function XE(n,t,e){let i=this.cache,s=t.length,r=sf(e,s);Fn(i,r)||(n.uniform1iv(this.addr,r),On(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=rf(Ax):o=Tx;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function $E(n,t,e){let i=this.cache,s=t.length,r=sf(e,s);Fn(i,r)||(n.uniform1iv(this.addr,r),On(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ix,r[o])}function qE(n,t,e){let i=this.cache,s=t.length,r=sf(e,s);Fn(i,r)||(n.uniform1iv(this.addr,r),On(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=rf(Rx):o=Px;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function YE(n,t,e){let i=this.cache,s=t.length,r=sf(e,s);Fn(i,r)||(n.uniform1iv(this.addr,r),On(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Cx,r[o])}function ZE(n){switch(n){case 5126:return IE;case 35664:return PE;case 35665:return LE;case 35666:return DE;case 35674:return NE;case 35675:return UE;case 35676:return FE;case 5124:case 35670:return OE;case 35667:case 35671:return BE;case 35668:case 35672:return kE;case 35669:case 35673:return zE;case 5125:return HE;case 36294:return GE;case 36295:return VE;case 36296:return WE;case 35678:case 36198:case 36298:case 36306:case 35682:return XE;case 35679:case 36299:case 36307:return $E;case 35680:case 36300:case 36308:case 36293:return qE;case 36289:case 36303:case 36311:case 36292:return YE}}var Ip=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=CE(e.type)}},Pp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ZE(e.type)}},Lp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ap=/(\w+)(\])?(\[|\.)?/g;function hx(n,t){n.seq.push(t),n.map[t.id]=t}function JE(n,t,e){let i=n.name,s=i.length;for(Ap.lastIndex=0;;){let r=Ap.exec(i),o=Ap.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hx(e,c===void 0?new Ip(a,n,t):new Pp(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Lp(a),hx(e,d)),e=d}}}var ha=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);JE(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function ux(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var KE=37297,jE=0;function QE(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var fx=new xe;function tw(n){Ae._getMatrix(fx,Ae.workingColorSpace,n);let t=`mat3( ${fx.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(n)){case cl:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function dx(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+QE(n.getShaderSource(t),a)}else return r}function ew(n,t){let e=tw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nw={[Bl]:"Linear",[kl]:"Reinhard",[zl]:"Cineon",[Kr]:"ACESFilmic",[Gl]:"AgX",[Vl]:"Neutral",[Hl]:"Custom"};function iw(n,t){let e=nw[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qu=new $;function sw(){Ae.getLuminanceCoefficients(Qu);let n=Qu.x.toFixed(4),t=Qu.y.toFixed(4),e=Qu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tc).join(`
`)}function ow(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function aw(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function tc(n){return n!==""}function px(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mx(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dp(n){return n.replace(lw,cw)}function cw(n,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dp(e)}var hw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gx(n){return n.replace(hw,uw)}function uw(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xx(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var fw={[Zr]:"SHADOWMAP_TYPE_PCF",[oa]:"SHADOWMAP_TYPE_VSM"};function dw(n){return fw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pw={[Tr]:"ENVMAP_MODE_REFRACTION"};function mw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":pw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gw={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[Lg]:"ENVMAP_BLENDING_MIX",[Dg]:"ENVMAP_BLENDING_ADD"};function xw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":gw[n.combine]||"ENVMAP_BLENDING_NONE"}function _w(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=dw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=mw(e),d=xw(e),f=rw(e),u=ow(r),m=s.createProgram(),_,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(tc).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(tc).join(`
`),g.length>0&&(g+=`
`)):(_=[xx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tc).join(`
`),g=[xx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Es?"#define TONE_MAPPING":"",e.toneMapping!==Es?Ee.tonemapping_pars_fragment:"",e.toneMapping!==Es?iw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,ew("linearToOutputTexel",e.outputColorSpace),sw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tc).join(`
`)),o=Dp(o),o=px(o,e),o=mx(o,e),a=Dp(a),a=px(a,e),a=mx(a,e),o=gx(o),a=gx(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===_p?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_p?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+_+o,E=x+g+a,y=ux(s,s.VERTEX_SHADER,v),w=ux(s,s.FRAGMENT_SHADER,E);s.attachShader(m,y),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",G=s.getShaderInfoLog(y)||"",A=s.getShaderInfoLog(w)||"",I=N.trim(),z=G.trim(),q=A.trim(),F=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,w);else{let U=dx(s,y,"vertex"),X=dx(s,w,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+U+`
`+X)}else I!==""?he("WebGLProgram: Program Info Log:",I):(z===""||q==="")&&(H=!1);H&&(R.diagnostics={runnable:F,programLog:I,vertexShader:{log:z,prefix:_},fragmentShader:{log:q,prefix:g}})}s.deleteShader(y),s.deleteShader(w),p=new ha(s,m),b=aw(s,m)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,KE)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jE++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}var yw=0,Np=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Up(t),e.set(t,i)),i}},Up=class{constructor(t){this.id=yw++,this.code=t,this.usedTimes=0}};function vw(n){return n===Ar||n===Jl||n===Kl}function Mw(n,t,e,i,s,r){let o=new dl,a=new Np,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,b,D,R,N,G){let A=R.fog,I=N.geometry,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,F=t.get(p.envMap||z,q),H=f[p.type],U=i.precision;p.precision!==null&&(U=i.getMaxPrecision(p.precision),U!==p.precision&&he("WebGLProgram.getParameters:",p.precision,"not supported, using",U,"instead."));let X=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,L=X!==void 0?X.length:0,J=0;I.morphAttributes.position!==void 0&&(J=1),I.morphAttributes.normal!==void 0&&(J=2),I.morphAttributes.color!==void 0&&(J=3);let nt,Z,dt,lt;if(H){let Ft=As[H];nt=Ft.vertexShader,Z=Ft.fragmentShader}else{nt=p.vertexShader,Z=p.fragmentShader;let Ft=a.getVertexShaderStage(p),pe=a.getFragmentShaderStage(p);a.update(p,Ft,pe),dt=Ft.id,lt=pe.id}let At=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),bt=N.isInstancedMesh===!0,Qt=N.isBatchedMesh===!0,qt=!!p.map,ne=!!p.matcap,_e=!!F,ht=_e&&F.isPMREMTexture===!0,Ct=!!p.aoMap,Tt=!!p.lightMap,Vt=!!p.bumpMap&&p.wireframe===!1,Pt=!!p.normalMap,Q=!!p.displacementMap,it=!!p.emissiveMap,ot=!!p.metalnessMap,vt=!!p.roughnessMap,It=p.anisotropy>0,V=p.clearcoat>0,wt=p.diffuseRoughness>0,Ot=p.dispersion>0,Yt=p.retroreflectivity>0,ut=p.iridescence>0,le=p.sheen>0,Bt=p.transmission>0,jt=It&&!!p.anisotropyMap,O=V&&!!p.clearcoatMap,C=V&&!!p.clearcoatNormalMap,et=V&&!!p.clearcoatRoughnessMap,Mt=wt&&!!p.diffuseRoughnessMap,yt=ut&&!!p.iridescenceMap,Lt=ut&&!!p.iridescenceThicknessMap,Nt=le&&!!p.sheenColorMap,mt=le&&!!p.sheenRoughnessMap,xt=!!p.specularMap,Ut=!!p.specularColorMap,Jt=!!p.specularIntensityMap,T=Bt&&!!p.transmissionMap,B=Bt&&!!p.thicknessMap,W=!!p.gradientMap,Y=!!p.alphaMap,tt=p.alphaTest>0,rt=!!p.alphaHash,St=!!p.extensions,ft=Es;p.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(ft=n.toneMapping);let Ht=ht?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Gt={shaderID:H,shaderType:p.type,shaderName:p.name,vertexShader:nt,fragmentShader:Z,defines:p.defines,customVertexShaderID:dt,customFragmentShaderID:lt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:U,batching:Qt,batchingColor:Qt&&N._colorsTexture!==null,instancing:bt,instancingColor:bt&&N.instanceColor!==null,instancingMorph:bt&&N.morphTexture!==null,outputColorSpace:At===null?n.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:qt,matcap:ne,envMap:_e,envMapMode:_e&&F.mapping,envMapPMREM:ht,envMapMaxLod:ht?Ht.length-1:null,envMapSize:ht?Ht[0].width:null,aoMap:Ct,lightMap:Tt,bumpMap:Vt,normalMap:Pt,displacementMap:Q,emissiveMap:it,normalMapObjectSpace:Pt&&p.normalMapType===Fg,normalMapTangentSpace:Pt&&p.normalMapType===la,packedNormalMap:Pt&&p.normalMapType===la&&vw(p.normalMap.format),metalnessMap:ot,roughnessMap:vt,anisotropy:It,anisotropyMap:jt,clearcoat:V,clearcoatMap:O,clearcoatNormalMap:C,clearcoatRoughnessMap:et,diffuseRoughness:wt,diffuseRoughnessMap:Mt,dispersion:Ot,retroreflection:Yt,iridescence:ut,iridescenceMap:yt,iridescenceThicknessMap:Lt,sheen:le,sheenColorMap:Nt,sheenRoughnessMap:mt,specularMap:xt,specularColorMap:Ut,specularIntensityMap:Jt,transmission:Bt,transmissionMap:T,thicknessMap:B,gradientMap:W,opaque:p.transparent===!1&&p.blending===wr&&p.alphaToCoverage===!1,alphaMap:Y,alphaTest:tt,alphaHash:rt,combine:p.combine,mapUv:qt&&u(p.map.channel),aoMapUv:Ct&&u(p.aoMap.channel),lightMapUv:Tt&&u(p.lightMap.channel),bumpMapUv:Vt&&u(p.bumpMap.channel),normalMapUv:Pt&&u(p.normalMap.channel),displacementMapUv:Q&&u(p.displacementMap.channel),emissiveMapUv:it&&u(p.emissiveMap.channel),metalnessMapUv:ot&&u(p.metalnessMap.channel),roughnessMapUv:vt&&u(p.roughnessMap.channel),anisotropyMapUv:jt&&u(p.anisotropyMap.channel),clearcoatMapUv:O&&u(p.clearcoatMap.channel),clearcoatNormalMapUv:C&&u(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&u(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&u(p.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&u(p.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&u(p.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&u(p.sheenColorMap.channel),sheenRoughnessMapUv:mt&&u(p.sheenRoughnessMap.channel),specularMapUv:xt&&u(p.specularMap.channel),specularColorMapUv:Ut&&u(p.specularColorMap.channel),specularIntensityMapUv:Jt&&u(p.specularIntensityMap.channel),transmissionMapUv:T&&u(p.transmissionMap.channel),thicknessMapUv:B&&u(p.thicknessMap.channel),alphaMapUv:Y&&u(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Pt||It),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(qt||Y),fog:!!A,useFog:p.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&Pt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:J,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:qt&&p.map.isVideoTexture===!0&&Ae.getTransfer(p.map.colorSpace)===ze,decodeVideoTextureEmissive:it&&p.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(p.emissiveMap.colorSpace)===ze,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ue,flipSided:p.side===Nn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:St&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&p.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function _(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)b.push(D),b.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(g(b,p),x(b,p)),b.push(p.customProgramCacheKey),b.join()}function g(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function x(p,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function v(p){let b=f[p.type],D;if(b){let R=As[b];D=qs.clone(R.uniforms)}else D=p.uniforms;return D}function E(p,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new _w(n,b,p,s),c.push(D),h.set(b,D)),D}function y(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function w(p){a.remove(p)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:M}}function bw(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Sw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function _x(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yx(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,m,_,g,x){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:u,material:m,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:x},n[t]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=m,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=g,v.group=x),t++,v}function l(f,u,m,_,g,x,v){v.reversedDepth===!0&&(g=-g);let E=a(f,u,m,_,g,x);m.transmission>0?i.push(E):m.transparent===!0?s.push(E):e.push(E)}function c(f,u,m,_,g,x){let v=a(f,u,m,_,g,x);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,u){e.length>1&&e.sort(f||Sw),i.length>1&&i.sort(u||_x),s.length>1&&s.sort(u||_x)}function d(){for(let f=t,u=n.length;f<u;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Ew(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new yx,n.set(i,[o])):s>=r.length?(o=new yx,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ww(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new Et};break;case"SpotLight":e={position:new $,direction:new $,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function Tw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Aw=0;function Rw(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Cw(n){let t=new ww,e=Tw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new Be,o=new Be;function a(c){let h=0,d=0,f=0,u=0,m=0,_=0,g=0,x=0,v=0,E=0,y=0,w=0,M=0,p=0,b=0,D=0;c.sort(Rw);for(let N=0,G=c.length;N<G;N++){let A=c[N],I=A.color,z=A.intensity,q=A.distance,F=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Ar?F=A.shadow.map.texture:F=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=I.r*z,d+=I.g*z,f+=I.b*z;else if(A.isSunLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let U=A.shadow,X=e.get(A);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[m]=X,i.sunShadowMap[m]=F;let L=U.getViewportCount();for(let J=0;J<L;J++)i.sunShadowMatrix[_+J]=U.getMatrix(J),i.sunShadowCascade[_+J]=U._cascadeData[J];_+=L,m++}i.sun[u]=H,u++}else if(A.isDirectionalLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let U=A.shadow,X=e.get(A);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize=U.mapSize,i.directionalShadow[g]=X,i.directionalShadowMap[g]=F,i.directionalShadowMatrix[g]=A.shadow.matrix,w++}i.directional[g]=H,g++}else if(A.isSpotLight){let H=t.get(A);H.position.setFromMatrixPosition(A.matrixWorld),H.color.copy(I).multiplyScalar(z),H.distance=q,H.coneCos=Math.cos(A.angle),H.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),H.decay=A.decay,i.spot[v]=H;let U=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,U.updateMatrices(A),A.castShadow&&D++),i.spotLightMatrix[v]=U.matrix,A.castShadow){let X=e.get(A);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize=U.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=F,p++}v++}else if(A.isRectAreaLight){let H=t.get(A);H.color.copy(I).multiplyScalar(z),H.halfWidth.set(A.width*.5,0,0),H.halfHeight.set(0,A.height*.5,0),i.rectArea[E]=H,E++}else if(A.isPointLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),H.distance=A.distance,H.decay=A.decay,A.castShadow){let U=A.shadow,X=e.get(A);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize=U.mapSize,X.shadowCameraNear=U.camera.near,X.shadowCameraFar=U.camera.far,i.pointShadow[x]=X,i.pointShadowMap[x]=F,i.pointShadowMatrix[x]=A.shadow.matrix,M++}i.point[x]=H,x++}else if(A.isHemisphereLight){let H=t.get(A);H.skyColor.copy(A.color).multiplyScalar(z),H.groundColor.copy(A.groundColor).multiplyScalar(z),i.hemi[y]=H,y++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xt.LTC_FLOAT_1,i.rectAreaLTC2=Xt.LTC_FLOAT_2):(i.rectAreaLTC1=Xt.LTC_HALF_1,i.rectAreaLTC2=Xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let R=i.hash;(R.sunLength!==u||R.directionalLength!==g||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==E||R.hemiLength!==y||R.numSunShadows!==m||R.numDirectionalShadows!==w||R.numPointShadows!==M||R.numSpotShadows!==p||R.numSpotMaps!==b)&&(i.sun.length=u,i.directional.length=g,i.spot.length=v,i.rectArea.length=E,i.point.length=x,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,R.sunLength=u,R.directionalLength=g,R.pointLength=x,R.spotLength=v,R.rectAreaLength=E,R.hemiLength=y,R.numSunShadows=m,R.numDirectionalShadows=w,R.numPointShadows=M,R.numSpotShadows=p,R.numSpotMaps=b,i.version=Aw++)}function l(c,h){let d=0,f=0,u=0,m=0,_=0,g=0,x=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let y=c[v];if(y.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(x),d++}else if(y.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),f++}else if(y.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),m++}else if(y.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),u++}else if(y.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function vx(n){let t=new Cw(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Iw(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new vx(n),t.set(s,[a])):r>=o.length?(a=new vx(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Pw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lw=`uniform sampler2D shadow_pass;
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
}`,Dw=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],Nw=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Mx=new Be,Ql=new $,Rp=new $;function Uw(n,t,e){let i=new gr,s=new _t,r=new _t,o=new Qe,a=new Qh,l=new tu,c={},h=e.maxTextureSize,d={[Er]:Nn,[Nn]:Er,[Ue]:Ue},f=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Pw,fragmentShader:Lw}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new se(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let x=this.type;this.render=function(M,p,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===dg&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Vs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let A=x!==this.type;A&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=M.length;I<z;I++){let q=M[I],F=q.shadow;if(F===void 0){he("WebGLShadowMap:",q,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let H=F.getFrameExtents();s.multiply(H),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,F.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=U,F.map===null||A===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===oa){if(q.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new vn(s.x,s.y,{format:Ar,type:Un,minFilter:ui,magFilter:ui,generateMipmaps:!1}),F.map.texture.name=q.name+".shadowMap",F.map.depthTexture=new Hs(s.x,s.y,di),F.map.depthTexture.name=q.name+".shadowMapDepth",F.map.depthTexture.format=vs,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=dn,F.map.depthTexture.magFilter=dn}else q.isPointLight?(F.map=new ec(s.x),F.map.depthTexture=new xl(s.x,rs)):(F.map=new vn(s.x,s.y),F.map.depthTexture=new Hs(s.x,s.y,rs)),F.map.depthTexture.name=q.name+".shadowMap",F.map.depthTexture.format=vs,this.type===Zr?(F.map.depthTexture.compareFunction=U?mp:pp,F.map.depthTexture.minFilter=ui,F.map.depthTexture.magFilter=ui):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=dn,F.map.depthTexture.magFilter=dn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let X=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();q.isPointLight!==!0&&F.updateMatrices(q,b);let L=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let J=0;J<X;J++){let nt=F.getCamera(J);if(q.isPointLight){let Z=F.camera,dt=F.matrix,lt=q.distance||Z.far;lt!==Z.far&&(Z.far=lt,Z.updateProjectionMatrix()),Ql.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Ql),Rp.copy(Z.position),Rp.add(Dw[J]),Z.up.copy(Nw[J]),Z.lookAt(Rp),Z.updateMatrixWorld(),dt.makeTranslation(-Ql.x,-Ql.y,-Ql.z),Mx.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Mx,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,J),n.clear();else{J===0&&(n.setRenderTarget(F.map),n.clear());let Z=F.getViewport(J);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),G.viewport(o)}i=F.getFrustum(J),y(p,b,nt,q,L,this.type)}F.isPointLightShadow!==!0&&this.type===oa&&v(F,b),F.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(D,R,N)};function v(M,p){let b=t.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new vn(s.x,s.y,{format:Ar,type:Un}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(p,null,b,f,_,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(p,null,b,u,_,null)}function E(M,p,b,D){let R=null,N=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?l:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let G=R.uuid,A=p.uuid,I=c[G];I===void 0&&(I={},c[G]=I);let z=I[A];z===void 0&&(z=R.clone(),I[A]=z,p.addEventListener("dispose",w)),R=z}if(R.visible=p.visible,R.wireframe=p.wireframe,D===oa?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:d[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=n.properties.get(R);G.light=b}return R}function y(M,p,b,D,R,N){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===oa)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let I=t.update(M),z=M.material;if(Array.isArray(z)){let q=I.groups;for(let F=0,H=q.length;F<H;F++){let U=q[F],X=z[U.materialIndex];if(X&&X.visible){let L=E(M,X,D,N);M.onBeforeShadow(n,M,p,b,I,L,U),n.renderBufferDirect(b,null,I,L,M,U),M.onAfterShadow(n,M,p,b,I,L,U)}}}else if(z.visible){let q=E(M,z,D,N);M.onBeforeShadow(n,M,p,b,I,q,null),n.renderBufferDirect(b,null,I,q,M,null),M.onAfterShadow(n,M,p,b,I,q,null)}}let A=M.children;for(let I=0,z=A.length;I<z;I++)y(A[I],p,b,D,R,N)}function w(M){M.target.removeEventListener("dispose",w);for(let b in c){let D=c[b],R=M.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function Fw(n,t){function e(){let T=!1,B=new Qe,W=null,Y=new Qe(0,0,0,0);return{setMask:function(tt){W!==tt&&!T&&(n.colorMask(tt,tt,tt,tt),W=tt)},setLocked:function(tt){T=tt},setClear:function(tt,rt,St,ft,Ht){Ht===!0&&(tt*=ft,rt*=ft,St*=ft),B.set(tt,rt,St,ft),Y.equals(B)===!1&&(n.clearColor(tt,rt,St,ft),Y.copy(B))},reset:function(){T=!1,W=null,Y.set(-1,0,0,0)}}}function i(){let T=!1,B=!1,W=null,Y=null,tt=null;return{setReversed:function(rt){if(B!==rt){let St=t.get("EXT_clip_control");rt?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),B=rt;let ft=tt;tt=null,this.setClear(ft)}},getReversed:function(){return B},setTest:function(rt){rt?pt(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(rt){W!==rt&&!T&&(n.depthMask(rt),W=rt)},setFunc:function(rt){if(B&&(rt=$g[rt]),Y!==rt){switch(rt){case Lh:n.depthFunc(n.NEVER);break;case Dh:n.depthFunc(n.ALWAYS);break;case Nh:n.depthFunc(n.LESS);break;case Go:n.depthFunc(n.LEQUAL);break;case Uh:n.depthFunc(n.EQUAL);break;case Fh:n.depthFunc(n.GEQUAL);break;case Oh:n.depthFunc(n.GREATER);break;case Bh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=rt}},setLocked:function(rt){T=rt},setClear:function(rt){tt!==rt&&(tt=rt,B&&(rt=1-rt),n.clearDepth(rt))},reset:function(){T=!1,W=null,Y=null,tt=null,B=!1}}}function s(){let T=!1,B=null,W=null,Y=null,tt=null,rt=null,St=null,ft=null,Ht=null;return{setTest:function(Gt){T||(Gt?pt(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(Gt){B!==Gt&&!T&&(n.stencilMask(Gt),B=Gt)},setFunc:function(Gt,Ft,pe){(W!==Gt||Y!==Ft||tt!==pe)&&(n.stencilFunc(Gt,Ft,pe),W=Gt,Y=Ft,tt=pe)},setOp:function(Gt,Ft,pe){(rt!==Gt||St!==Ft||ft!==pe)&&(n.stencilOp(Gt,Ft,pe),rt=Gt,St=Ft,ft=pe)},setLocked:function(Gt){T=Gt},setClear:function(Gt){Ht!==Gt&&(n.clearStencil(Gt),Ht=Gt)},reset:function(){T=!1,B=null,W=null,Y=null,tt=null,rt=null,St=null,ft=null,Ht=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,m=[],_=null,g=!1,x=null,v=null,E=null,y=null,w=null,M=null,p=null,b=new Et(0,0,0),D=0,R=!1,N=null,G=null,A=null,I=null,z=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=H>=1):U.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=H>=2);let X=null,L={},J=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),Z=new Qe().fromArray(J),dt=new Qe().fromArray(nt);function lt(T,B,W,Y){let tt=new Uint8Array(4),rt=n.createTexture();n.bindTexture(T,rt),n.texParameteri(T,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(T,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let St=0;St<W;St++)T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY?n.texImage3D(B,0,n.RGBA,1,1,Y,0,n.RGBA,n.UNSIGNED_BYTE,tt):n.texImage2D(B+St,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,tt);return rt}let At={};At[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(n.DEPTH_TEST),o.setFunc(Go),Pt(!1),Q(ep),pt(n.CULL_FACE),Tt(Vs);function pt(T){h[T]!==!0&&(n.enable(T),h[T]=!0)}function bt(T){h[T]!==!1&&(n.disable(T),h[T]=!1)}function Qt(T,B){return T===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===B&&f[n.READ_FRAMEBUFFER]===B?!1:(n.bindFramebuffer(n.FRAMEBUFFER,B),f[n.DRAW_FRAMEBUFFER]=B,f[n.READ_FRAMEBUFFER]=B,!0):f[T]===B?!1:(n.bindFramebuffer(T,B),f[T]=B,!0)}function qt(T){return T===n.FRAMEBUFFER&&(T=n.DRAW_FRAMEBUFFER),f[T]||null}function ne(T,B){let W=m,Y=!1;if(T){W=u.get(B),W===void 0&&(W=[],u.set(B,W));let tt=T.textures;if(W.length!==tt.length||W[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,St=tt.length;rt<St;rt++)W[rt]=n.COLOR_ATTACHMENT0+rt;W.length=tt.length,Y=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,Y=!0);Y&&n.drawBuffers(W)}function _e(T){return _!==T?(n.useProgram(T),_=T,!0):!1}let ht={[Jr]:n.FUNC_ADD,[mg]:n.FUNC_SUBTRACT,[gg]:n.FUNC_REVERSE_SUBTRACT};ht[xg]=n.MIN,ht[_g]=n.MAX;let Ct={[yg]:n.ZERO,[vg]:n.ONE,[Mg]:n.SRC_COLOR,[sp]:n.SRC_ALPHA,[Ag]:n.SRC_ALPHA_SATURATE,[wg]:n.DST_COLOR,[Sg]:n.DST_ALPHA,[bg]:n.ONE_MINUS_SRC_COLOR,[rp]:n.ONE_MINUS_SRC_ALPHA,[Tg]:n.ONE_MINUS_DST_COLOR,[Eg]:n.ONE_MINUS_DST_ALPHA,[Rg]:n.CONSTANT_COLOR,[Cg]:n.ONE_MINUS_CONSTANT_COLOR,[Ig]:n.CONSTANT_ALPHA,[Pg]:n.ONE_MINUS_CONSTANT_ALPHA};function Tt(T,B,W,Y,tt,rt,St,ft,Ht,Gt){if(T===Vs){g===!0&&(bt(n.BLEND),g=!1);return}if(g===!1&&(pt(n.BLEND),g=!0),T!==pg){if(T!==x||Gt!==R){if((v!==Jr||w!==Jr)&&(n.blendEquation(n.FUNC_ADD),v=Jr,w=Jr),Gt)switch(T){case wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case si:n.blendFunc(n.ONE,n.ONE);break;case np:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ip:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ue("WebGLState: Invalid blending: ",T);break}else switch(T){case wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case si:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case np:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ip:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",T);break}E=null,y=null,M=null,p=null,b.set(0,0,0),D=0,x=T,R=Gt}return}tt=tt||B,rt=rt||W,St=St||Y,(B!==v||tt!==w)&&(n.blendEquationSeparate(ht[B],ht[tt]),v=B,w=tt),(W!==E||Y!==y||rt!==M||St!==p)&&(n.blendFuncSeparate(Ct[W],Ct[Y],Ct[rt],Ct[St]),E=W,y=Y,M=rt,p=St),(ft.equals(b)===!1||Ht!==D)&&(n.blendColor(ft.r,ft.g,ft.b,Ht),b.copy(ft),D=Ht),x=T,R=!1}function Vt(T,B){T.side===Ue?bt(n.CULL_FACE):pt(n.CULL_FACE);let W=T.side===Nn;B&&(W=!W),Pt(W),T.blending===wr&&T.transparent===!1?Tt(Vs):Tt(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),r.setMask(T.colorWrite);let Y=T.stencilWrite;a.setTest(Y),Y&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),ot(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(T){N!==T&&(T?n.frontFace(n.CW):n.frontFace(n.CCW),N=T)}function Q(T){T!==ug?(pt(n.CULL_FACE),T!==G&&(T===ep?n.cullFace(n.BACK):T===fg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),G=T}function it(T){T!==A&&(F&&n.lineWidth(T),A=T)}function ot(T,B,W){T?(pt(n.POLYGON_OFFSET_FILL),(I!==B||z!==W)&&(I=B,z=W,o.getReversed()&&(B=-B,W=-W),n.polygonOffset(B,W))):bt(n.POLYGON_OFFSET_FILL)}function vt(T){T?pt(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function It(T){T===void 0&&(T=n.TEXTURE0+q-1),X!==T&&(n.activeTexture(T),X=T)}function V(T,B,W){W===void 0&&(X===null?W=n.TEXTURE0+q-1:W=X);let Y=L[W];Y===void 0&&(Y={type:void 0,texture:void 0},L[W]=Y),(Y.type!==T||Y.texture!==B)&&(X!==W&&(n.activeTexture(W),X=W),n.bindTexture(T,B||At[T]),Y.type=T,Y.texture=B)}function wt(){let T=L[X];T!==void 0&&T.type!==void 0&&(n.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Ot(){try{n.compressedTexImage2D(...arguments)}catch(T){ue("WebGLState:",T)}}function Yt(){try{n.compressedTexImage3D(...arguments)}catch(T){ue("WebGLState:",T)}}function ut(){try{n.texSubImage2D(...arguments)}catch(T){ue("WebGLState:",T)}}function le(){try{n.texSubImage3D(...arguments)}catch(T){ue("WebGLState:",T)}}function Bt(){try{n.compressedTexSubImage2D(...arguments)}catch(T){ue("WebGLState:",T)}}function jt(){try{n.compressedTexSubImage3D(...arguments)}catch(T){ue("WebGLState:",T)}}function O(){try{n.texStorage2D(...arguments)}catch(T){ue("WebGLState:",T)}}function C(){try{n.texStorage3D(...arguments)}catch(T){ue("WebGLState:",T)}}function et(){try{n.texImage2D(...arguments)}catch(T){ue("WebGLState:",T)}}function Mt(){try{n.texImage3D(...arguments)}catch(T){ue("WebGLState:",T)}}function yt(T){return d[T]!==void 0?d[T]:n.getParameter(T)}function Lt(T,B){d[T]!==B&&(n.pixelStorei(T,B),d[T]=B)}function Nt(T){Z.equals(T)===!1&&(n.scissor(T.x,T.y,T.z,T.w),Z.copy(T))}function mt(T){dt.equals(T)===!1&&(n.viewport(T.x,T.y,T.z,T.w),dt.copy(T))}function xt(T,B){let W=c.get(B);W===void 0&&(W=new WeakMap,c.set(B,W));let Y=W.get(T);Y===void 0&&(Y=n.getUniformBlockIndex(B,T.name),n.uniformBlockBinding(B,Y,Y),W.set(T,Y))}function Ut(T,B,W){let tt=c.get(B).get(T);l[tt]!==W&&(n.bindBufferBase(n.UNIFORM_BUFFER,tt,W),l[tt]=W)}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},X=null,L={},f={},l={},u=new WeakMap,m=[],_=null,g=!1,x=null,v=null,E=null,y=null,w=null,M=null,p=null,b=new Et(0,0,0),D=0,R=!1,N=null,G=null,A=null,I=null,z=null,Z.set(0,0,n.canvas.width,n.canvas.height),dt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:bt,bindFramebuffer:Qt,getBoundFramebuffer:qt,drawBuffers:ne,useProgram:_e,setBlending:Tt,setMaterial:Vt,setFlipSided:Pt,setCullFace:Q,setLineWidth:it,setPolygonOffset:ot,setScissorTest:vt,activeTexture:It,bindTexture:V,unbindTexture:wt,compressedTexImage2D:Ot,compressedTexImage3D:Yt,texImage2D:et,texImage3D:Mt,pixelStorei:Lt,getParameter:yt,updateUBOMapping:xt,uniformBlockBinding:Ut,texStorage2D:O,texStorage3D:C,texSubImage2D:ut,texSubImage3D:le,compressedTexSubImage2D:Bt,compressedTexSubImage3D:jt,scissor:Nt,viewport:mt,reset:Jt}}function Ow(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,d=new Set,f,u=new WeakMap,m=new Set,_=new FinalizationRegistry(O=>m.delete(O)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,C){return g?new OffscreenCanvas(O,C):hl("canvas")}function v(O,C,et){let Mt=1,yt=jt(O);if((yt.width>et||yt.height>et)&&(Mt=et/Math.max(yt.width,yt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Lt=Math.floor(Mt*yt.width),Nt=Math.floor(Mt*yt.height);f===void 0&&(f=x(Lt,Nt));let mt=C?x(Lt,Nt):f;return mt.width=Lt,mt.height=Nt,mt.getContext("2d").drawImage(O,0,0,Lt,Nt),he("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Lt+"x"+Nt+")."),mt}else return"data"in O&&he("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),O;return O}function E(O){return O.type===di&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function y(O){n.generateMipmap(O)}function w(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(O,C,et,Mt,yt,Lt=!1){if(O!==null){if(n[O]!==void 0)return n[O];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Nt;Mt&&(Nt=t.get("EXT_texture_norm16"),Nt||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=C;if(C===n.RED&&(et===n.FLOAT&&(mt=n.R32F),et===n.HALF_FLOAT&&(mt=n.R16F),et===n.UNSIGNED_BYTE&&(mt=n.R8),et===n.UNSIGNED_SHORT&&Nt&&(mt=Nt.R16_EXT),et===n.SHORT&&Nt&&(mt=Nt.R16_SNORM_EXT)),C===n.RED_INTEGER&&(et===n.UNSIGNED_BYTE&&(mt=n.R8UI),et===n.UNSIGNED_SHORT&&(mt=n.R16UI),et===n.UNSIGNED_INT&&(mt=n.R32UI),et===n.BYTE&&(mt=n.R8I),et===n.SHORT&&(mt=n.R16I),et===n.INT&&(mt=n.R32I)),C===n.RG&&(et===n.FLOAT&&(mt=n.RG32F),et===n.HALF_FLOAT&&(mt=n.RG16F),et===n.UNSIGNED_BYTE&&(mt=n.RG8),et===n.UNSIGNED_SHORT&&Nt&&(mt=Nt.RG16_EXT),et===n.SHORT&&Nt&&(mt=Nt.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(et===n.UNSIGNED_BYTE&&(mt=n.RG8UI),et===n.UNSIGNED_SHORT&&(mt=n.RG16UI),et===n.UNSIGNED_INT&&(mt=n.RG32UI),et===n.BYTE&&(mt=n.RG8I),et===n.SHORT&&(mt=n.RG16I),et===n.INT&&(mt=n.RG32I)),C===n.RGB_INTEGER&&(et===n.UNSIGNED_BYTE&&(mt=n.RGB8UI),et===n.UNSIGNED_SHORT&&(mt=n.RGB16UI),et===n.UNSIGNED_INT&&(mt=n.RGB32UI),et===n.BYTE&&(mt=n.RGB8I),et===n.SHORT&&(mt=n.RGB16I),et===n.INT&&(mt=n.RGB32I)),C===n.RGBA_INTEGER&&(et===n.UNSIGNED_BYTE&&(mt=n.RGBA8UI),et===n.UNSIGNED_SHORT&&(mt=n.RGBA16UI),et===n.UNSIGNED_INT&&(mt=n.RGBA32UI),et===n.BYTE&&(mt=n.RGBA8I),et===n.SHORT&&(mt=n.RGBA16I),et===n.INT&&(mt=n.RGBA32I)),C===n.RGB&&(et===n.UNSIGNED_SHORT&&Nt&&(mt=Nt.RGB16_EXT),et===n.SHORT&&Nt&&(mt=Nt.RGB16_SNORM_EXT),et===n.UNSIGNED_INT_5_9_9_9_REV&&(mt=n.RGB9_E5),et===n.UNSIGNED_INT_10F_11F_11F_REV&&(mt=n.R11F_G11F_B10F)),C===n.RGBA){let xt=Lt?cl:Ae.getTransfer(yt);et===n.FLOAT&&(mt=n.RGBA32F),et===n.HALF_FLOAT&&(mt=n.RGBA16F),et===n.UNSIGNED_BYTE&&(mt=xt===ze?n.SRGB8_ALPHA8:n.RGBA8),et===n.UNSIGNED_SHORT&&Nt&&(mt=Nt.RGBA16_EXT),et===n.SHORT&&Nt&&(mt=Nt.RGBA16_SNORM_EXT),et===n.UNSIGNED_SHORT_4_4_4_4&&(mt=n.RGBA4),et===n.UNSIGNED_SHORT_5_5_5_1&&(mt=n.RGB5_A1)}return(mt===n.R16F||mt===n.R32F||mt===n.RG16F||mt===n.RG32F||mt===n.RGBA16F||mt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function p(O,C){let et;return O?C===null||C===rs||C===Qr?et=n.DEPTH24_STENCIL8:C===di?et=n.DEPTH32F_STENCIL8:C===aa&&(et=n.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===rs||C===Qr?et=n.DEPTH_COMPONENT24:C===di?et=n.DEPTH_COMPONENT32F:C===aa&&(et=n.DEPTH_COMPONENT16),et}function b(O,C){return E(O)===!0||O.isFramebufferTexture&&O.minFilter!==dn&&O.minFilter!==ui?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function D(O){let C=new WeakRef(O);i.get(O).__ref=C,m.add(C),_.register(O,C,C)}function R(O){let C=i.get(O).__ref;C!==void 0&&(m.delete(C),_.unregister(C))}function N(O){A(O.target)}function G(O){I(O.target)}function A(O){O.removeEventListener("dispose",N),R(O),q(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&d.delete(O)}function I(O){O.removeEventListener("dispose",G),R(O),H(O)}function z(){for(let O of m){let C=O.deref();C!==void 0&&(C.isRenderTarget===!0?I(C):A(C))}m.clear(),d.clear()}function q(O){let C=i.get(O);if(C.__webglInit===void 0)return;let et=O.source,Mt=u.get(et);if(Mt){let yt=Mt[C.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&F(O),Object.keys(Mt).length===0&&u.delete(et)}i.remove(O)}function F(O){let C=i.get(O);n.deleteTexture(C.__webglTexture);let et=O.source,Mt=u.get(et);delete Mt[C.__cacheKey],o.memory.textures--}function H(O){let C=i.get(O);C.__depthDisposeCallback&&C.__depthDisposeCallback();let et=O.depthTexture;if(et&&et.renderTarget===O&&A(et),O.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(C.__webglFramebuffer[yt]))for(let Lt=0;Lt<C.__webglFramebuffer[yt].length;Lt++)n.deleteFramebuffer(C.__webglFramebuffer[yt][Lt]);else n.deleteFramebuffer(C.__webglFramebuffer[yt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[yt])}else{if(Array.isArray(C.__webglFramebuffer))for(let yt=0;yt<C.__webglFramebuffer.length;yt++)n.deleteFramebuffer(C.__webglFramebuffer[yt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let yt=0;yt<C.__webglColorRenderbuffer.length;yt++)C.__webglColorRenderbuffer[yt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[yt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Mt=O.textures;for(let yt=0,Lt=Mt.length;yt<Lt;yt++){let Nt=i.get(Mt[yt]);Nt.__webglTexture&&(n.deleteTexture(Nt.__webglTexture),o.memory.textures--),i.remove(Mt[yt])}i.remove(O)}let U=0;function X(){U=0}function L(){return U}function J(O){U=O}function nt(){let O=U;return O>=s.maxTextures&&he("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,O}function Z(O){let C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.mipmapsAutoUpdate),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function dt(O,C){let et=i.get(O);if(O.isVideoTexture&&le(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&et.__version!==O.version){let Mt=O.image;if(Mt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(et,O,C);return}}else O.isExternalTexture&&(et.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,et.__webglTexture,n.TEXTURE0+C)}function lt(O,C){let et=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){Tt(et,O,C);return}else O.isExternalTexture&&(et.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,et.__webglTexture,n.TEXTURE0+C)}function At(O,C){let et=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){Tt(et,O,C);return}e.bindTexture(n.TEXTURE_3D,et.__webglTexture,n.TEXTURE0+C)}function pt(O,C){let et=i.get(O);if(O.version>0&&et.__version!==O.version){Vt(et,O,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture,n.TEXTURE0+C)}let bt={[mr]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[kh]:n.MIRRORED_REPEAT},Qt={[dn]:n.NEAREST,[du]:n.NEAREST_MIPMAP_NEAREST,[ap]:n.NEAREST_MIPMAP_LINEAR,[ui]:n.LINEAR,[Ng]:n.LINEAR_MIPMAP_NEAREST,[jr]:n.LINEAR_MIPMAP_LINEAR},qt={[Bg]:n.NEVER,[gp]:n.ALWAYS,[kg]:n.LESS,[pp]:n.LEQUAL,[zg]:n.EQUAL,[mp]:n.GEQUAL,[Hg]:n.GREATER,[Gg]:n.NOTEQUAL};function ne(O,C){let et=C.magFilter,Mt=C.minFilter;if(C.type===di&&C.format!==vs&&C.format!==ws&&t.has("OES_texture_float_linear")===!1&&((et!==dn||Mt!==dn&&Mt!==du)&&Xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=dn,Mt=Mt!==dn&&Mt!==ui&&C.mipmaps.length>0?du:dn),n.texParameteri(O,n.TEXTURE_WRAP_S,bt[C.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,bt[C.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,bt[C.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,Qt[et]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,Qt[Mt]),C.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,qt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===dn||C.minFilter!==ap&&C.minFilter!==jr||C.type===di&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let yt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(O,yt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function _e(O,C){let et=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",N),D(C));let Mt=C.source,yt=u.get(Mt);yt===void 0&&(yt={},u.set(Mt,yt));let Lt=Z(C);if(Lt!==O.__cacheKey){yt[Lt]===void 0&&(yt[Lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,et=!0),yt[Lt].usedTimes++;let Nt=yt[O.__cacheKey];Nt!==void 0&&(yt[O.__cacheKey].usedTimes--,Nt.usedTimes===0&&F(C)),O.__cacheKey=Lt,O.__webglTexture=yt[Lt].texture}return et}function ht(O,C,et){return Math.floor(Math.floor(O/et)/C)}function Ct(O,C,et,Mt){let Lt=O.updateRanges;if(Lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,et,Mt,C.data);else{Lt.sort((Jt,T)=>Jt.start-T.start);let Nt=0;for(let Jt=1;Jt<Lt.length;Jt++){let T=Lt[Nt],B=Lt[Jt],W=T.start+T.count,Y=ht(B.start,C.width,4),tt=ht(T.start,C.width,4);B.start<=W+1&&Y===tt&&ht(B.start+B.count-1,C.width,4)===Y?T.count=Math.max(T.count,B.start+B.count-T.start):(++Nt,Lt[Nt]=B)}Lt.length=Nt+1;let mt=e.getParameter(n.UNPACK_ROW_LENGTH),xt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ut=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let Jt=0,T=Lt.length;Jt<T;Jt++){let B=Lt[Jt],W=Math.floor(B.start/4),Y=Math.ceil(B.count/4),tt=W%C.width,rt=Math.floor(W/C.width),St=Y,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,rt),e.texSubImage2D(n.TEXTURE_2D,0,tt,rt,St,ft,et,Mt,C.data)}O.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,mt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut)}}function Tt(O,C,et){let Mt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Mt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Mt=n.TEXTURE_3D);let yt=_e(O,C),Lt=C.source;e.bindTexture(Mt,O.__webglTexture,n.TEXTURE0+et);let Nt=i.get(Lt);if(Lt.version!==Nt.__version||yt===!0){if(e.activeTexture(n.TEXTURE0+et),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ft=Ae.getPrimaries(Ae.workingColorSpace),Ht=C.colorSpace===Xs?null:Ae.getPrimaries(C.colorSpace),Gt=C.colorSpace===Xs||ft===Ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let xt=v(C.image,!1,s.maxTextureSize);xt=Bt(C,xt);let Ut=r.convert(C.format,C.colorSpace),Jt=r.convert(C.type),T=M(C.internalFormat,Ut,Jt,C.normalized,C.colorSpace,C.isVideoTexture);ne(Mt,C);let B,W=C.mipmaps,Y=C.isVideoTexture!==!0,tt=Nt.__version===void 0||yt===!0,rt=Lt.dataReady,St=b(C,xt);if(C.isDepthTexture)T=p(C.format===ws,C.type),tt&&(Y?e.texStorage2D(n.TEXTURE_2D,1,T,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,T,xt.width,xt.height,0,Ut,Jt,null));else if(C.isDataTexture)if(W.length>0){Y&&tt&&e.texStorage2D(n.TEXTURE_2D,St,T,W[0].width,W[0].height);for(let ft=0,Ht=W.length;ft<Ht;ft++)B=W[ft],Y?rt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,B.width,B.height,Ut,Jt,B.data):e.texImage2D(n.TEXTURE_2D,ft,T,B.width,B.height,0,Ut,Jt,B.data);C.generateMipmaps=!1}else Y?(tt&&e.texStorage2D(n.TEXTURE_2D,St,T,xt.width,xt.height),rt&&Ct(C,xt,Ut,Jt)):e.texImage2D(n.TEXTURE_2D,0,T,xt.width,xt.height,0,Ut,Jt,xt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Y&&tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,T,W[0].width,W[0].height,xt.depth);for(let ft=0,Ht=W.length;ft<Ht;ft++)if(B=W[ft],C.format!==os)if(Ut!==null)if(Y){if(rt)if(C.layerUpdates.size>0){let Gt=Tp(B.width,B.height,C.format,C.type);for(let Ft of C.layerUpdates){let pe=B.data.subarray(Ft*Gt/B.data.BYTES_PER_ELEMENT,(Ft+1)*Gt/B.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Ft,B.width,B.height,1,Ut,pe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,B.width,B.height,xt.depth,Ut,B.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,T,B.width,B.height,xt.depth,0,B.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,B.width,B.height,xt.depth,Ut,Jt,B.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,T,B.width,B.height,xt.depth,0,Ut,Jt,B.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Y&&tt&&e.texStorage2D(n.TEXTURE_2D,St,T,W[0].width,W[0].height);for(let ft=0,Ht=W.length;ft<Ht;ft++)B=W[ft],C.format!==os?Ut!==null?Y?rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,B.width,B.height,Ut,B.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,T,B.width,B.height,0,B.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?rt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,B.width,B.height,Ut,Jt,B.data):e.texImage2D(n.TEXTURE_2D,ft,T,B.width,B.height,0,Ut,Jt,B.data)}else if(C.isDataArrayTexture)if(Y){if(tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,T,xt.width,xt.height,xt.depth),rt)if(C.layerUpdates.size>0){let ft=Tp(xt.width,xt.height,C.format,C.type);for(let Ht of C.layerUpdates){let Gt=xt.data.subarray(Ht*ft/xt.data.BYTES_PER_ELEMENT,(Ht+1)*ft/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ht,xt.width,xt.height,1,Ut,Jt,Gt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ut,Jt,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,T,xt.width,xt.height,xt.depth,0,Ut,Jt,xt.data);else if(C.isData3DTexture)Y?(tt&&e.texStorage3D(n.TEXTURE_3D,St,T,xt.width,xt.height,xt.depth),rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ut,Jt,xt.data)):e.texImage3D(n.TEXTURE_3D,0,T,xt.width,xt.height,xt.depth,0,Ut,Jt,xt.data);else if(C.isFramebufferTexture){if(tt)if(Y)e.texStorage2D(n.TEXTURE_2D,St,T,xt.width,xt.height);else{let ft=xt.width,Ht=xt.height;for(let Gt=0;Gt<St;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,T,ft,Ht,0,Ut,Jt,null),ft>>=1,Ht>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ft=n.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),xt.hasAttribute("drawable")||xt.setAttribute("drawable",""),xt.parentNode!==ft){ft.appendChild(xt),d.add(C),ft.onpaint=pe=>{let sn=pe.changedElements;for(let Sn of d)sn.includes(Sn.image)&&(Sn.needsUpdate=!0)},ft.requestPaint();return}let Ht;try{Ht=ft.getElementImageDefaultSize(xt)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;ft.requestPaint();return}let Gt=Math.ceil(Ht.width),Ft=Math.ceil(Ht.height);if(Gt===0||Ft===0)return;(tt||O.__width!==Gt||O.__height!==Ft)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Gt,Ft,0,n.RGBA,n.UNSIGNED_BYTE,null),O.__width=Gt,O.__height=Ft),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,xt,{width:Gt,height:Ft}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(W.length>0){if(Y&&tt){let ft=jt(W[0]);e.texStorage2D(n.TEXTURE_2D,St,T,ft.width,ft.height)}for(let ft=0,Ht=W.length;ft<Ht;ft++)B=W[ft],Y?rt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Ut,Jt,B):e.texImage2D(n.TEXTURE_2D,ft,T,Ut,Jt,B);C.generateMipmaps=!1}else if(Y){if(tt){let ft=jt(xt);e.texStorage2D(n.TEXTURE_2D,St,T,ft.width,ft.height)}rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ut,Jt,xt)}else e.texImage2D(n.TEXTURE_2D,0,T,Ut,Jt,xt);E(C)&&C.mipmapsAutoUpdate===!0&&y(Mt),Nt.__version=Lt.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function Vt(O,C,et){if(C.image.length!==6)return;let Mt=_e(O,C),yt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+et);let Lt=i.get(yt);if(yt.version!==Lt.__version||Mt===!0){e.activeTexture(n.TEXTURE0+et);let Nt=Ae.getPrimaries(Ae.workingColorSpace),mt=C.colorSpace===Xs?null:Ae.getPrimaries(C.colorSpace),xt=C.colorSpace===Xs||Nt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Ut=C.isCompressedTexture||C.image[0].isCompressedTexture,Jt=C.image[0]&&C.image[0].isDataTexture,T=[];for(let Ft=0;Ft<6;Ft++)!Ut&&!Jt?T[Ft]=v(C.image[Ft],!0,s.maxCubemapSize):T[Ft]=Jt?C.image[Ft].image:C.image[Ft],T[Ft]=Bt(C,T[Ft]);let B=T[0],W=r.convert(C.format,C.colorSpace),Y=r.convert(C.type),tt=M(C.internalFormat,W,Y,C.normalized,C.colorSpace),rt=C.isVideoTexture!==!0,St=Lt.__version===void 0||Mt===!0,ft=yt.dataReady,Ht=b(C,B);ne(n.TEXTURE_CUBE_MAP,C);let Gt;if(C.isDepthTexture){if(tt=p(C.format===ws,C.type),St)if(rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,tt,B.width,B.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,tt,B.width,B.height,0,W,Y,null)}else if(Ut){rt&&St&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,tt,B.width,B.height);for(let Ft=0;Ft<6;Ft++){Gt=T[Ft].mipmaps;for(let pe=0;pe<Gt.length;pe++){let sn=Gt[pe];C.format!==os?W!==null?rt?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe,0,0,sn.width,sn.height,W,sn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe,tt,sn.width,sn.height,0,sn.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe,0,0,sn.width,sn.height,W,Y,sn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe,tt,sn.width,sn.height,0,W,Y,sn.data)}}}else{if(Gt=C.mipmaps,rt&&St){Gt.length>0&&Ht++;let Ft=jt(T[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,tt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Jt){rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,T[Ft].width,T[Ft].height,W,Y,T[Ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,tt,T[Ft].width,T[Ft].height,0,W,Y,T[Ft].data);for(let pe=0;pe<Gt.length;pe++){let Sn=Gt[pe].image[Ft].image;rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe+1,0,0,Sn.width,Sn.height,W,Y,Sn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe+1,tt,Sn.width,Sn.height,0,W,Y,Sn.data)}}else{rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,W,Y,T[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,tt,W,Y,T[Ft]);for(let pe=0;pe<Gt.length;pe++){let sn=Gt[pe];rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe+1,0,0,W,Y,sn.image[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,pe+1,tt,W,Y,sn.image[Ft])}}}E(C)&&C.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Lt.__version=yt.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function Pt(O,C,et,Mt,yt,Lt){let Nt=r.convert(et.format,et.colorSpace),mt=r.convert(et.type),xt=M(et.internalFormat,Nt,mt,et.normalized,et.colorSpace),Ut=i.get(C),Jt=i.get(et);if(Jt.__renderTarget=C,!Ut.__hasExternalTextures){let T=Math.max(1,C.width>>Lt),B=Math.max(1,C.height>>Lt);yt===n.TEXTURE_3D||yt===n.TEXTURE_2D_ARRAY?e.texImage3D(yt,Lt,xt,T,B,C.depth,0,Nt,mt,null):e.texImage2D(yt,Lt,xt,T,B,0,Nt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,O),ut(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,yt,Jt.__webglTexture,0,Yt(C)):(yt===n.TEXTURE_2D||yt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Mt,yt,Jt.__webglTexture,Lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(O,C,et){if(n.bindRenderbuffer(n.RENDERBUFFER,O),C.depthBuffer){let Mt=C.depthTexture,yt=Mt&&Mt.isDepthTexture?Mt.type:null,Lt=p(C.stencilBuffer,yt),Nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ut(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt(C),Lt,C.width,C.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt(C),Lt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,O)}else{let Mt=C.textures;for(let yt=0;yt<Mt.length;yt++){let Lt=Mt[yt],Nt=r.convert(Lt.format,Lt.colorSpace),mt=r.convert(Lt.type),xt=M(Lt.internalFormat,Nt,mt,Lt.normalized,Lt.colorSpace);ut(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt(C),xt,C.width,C.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt(C),xt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,xt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(O,C,et){let Mt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=i.get(C.depthTexture);yt.__renderTarget=C;let Lt=Mt?C.depthTexture.image[0]:C.depthTexture.image;(!yt.__webglTexture||Lt.width!==C.width||Lt.height!==C.height)&&(Lt.width=C.width,Lt.height=C.height,C.depthTexture.needsUpdate=!0),Mt?pt(C.depthTexture,0):dt(C.depthTexture,0);let Nt=yt.__webglTexture,mt=Yt(C),xt=Mt?n.TEXTURE_CUBE_MAP_POSITIVE_X+et:n.TEXTURE_2D,Ut=C.depthTexture.format===ws?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===vs)ut(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ut,xt,Nt,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,Ut,xt,Nt,0);else if(C.depthTexture.format===ws)ut(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ut,xt,Nt,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,Ut,xt,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(O){let C=i.get(O),et=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){let Mt=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Mt){let yt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Mt.removeEventListener("dispose",yt)};Mt.addEventListener("dispose",yt),C.__depthDisposeCallback=yt}C.__boundDepthTexture=Mt}if(O.depthTexture&&!C.__autoAllocateDepthBuffer)if(et)for(let Mt=0;Mt<6;Mt++)it(C.__webglFramebuffer[Mt],O,Mt);else O.texture.mipmaps.length>0?it(C.__webglFramebuffer[0],O,0):it(C.__webglFramebuffer,O,0);else if(et){C.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[Mt]),C.__webglDepthbuffer[Mt]===void 0)C.__webglDepthbuffer[Mt]=n.createRenderbuffer(),Q(C.__webglDepthbuffer[Mt],O,!1);else{let yt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=C.__webglDepthbuffer[Mt];n.bindRenderbuffer(n.RENDERBUFFER,Lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,Lt)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Q(C.__webglDepthbuffer,O,!1);else{let yt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,Lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(O,C,et){let Mt=i.get(O);C!==void 0&&Pt(Mt.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),et!==void 0&&ot(O)}function It(O){let C=O.texture,et=i.get(O),Mt=i.get(C);O.addEventListener("dispose",G),D(O);let yt=O.textures,Lt=O.isWebGLCubeRenderTarget===!0,Nt=yt.length>1;if(Nt||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture()),Mt.__version=C.version,o.memory.textures++),Lt){et.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(C.mipmaps.length>0){et.__webglFramebuffer[mt]=[];for(let xt=0;xt<C.mipmaps.length;xt++)et.__webglFramebuffer[mt][xt]=n.createFramebuffer()}else et.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(C.mipmaps.length>0){et.__webglFramebuffer=[];for(let mt=0;mt<C.mipmaps.length;mt++)et.__webglFramebuffer[mt]=n.createFramebuffer()}else et.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let mt=0,xt=yt.length;mt<xt;mt++){let Ut=i.get(yt[mt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&ut(O)===!1){et.__webglMultisampledFramebuffer=n.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let mt=0;mt<yt.length;mt++){let xt=yt[mt];et.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,et.__webglColorRenderbuffer[mt]);let Ut=r.convert(xt.format,xt.colorSpace),Jt=r.convert(xt.type),T=M(xt.internalFormat,Ut,Jt,xt.normalized,xt.colorSpace,O.isXRRenderTarget===!0),B=Yt(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,B,T,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,et.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(et.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(et.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(n.TEXTURE_CUBE_MAP,Mt.__webglTexture),ne(n.TEXTURE_CUBE_MAP,C);for(let mt=0;mt<6;mt++)if(C.mipmaps.length>0)for(let xt=0;xt<C.mipmaps.length;xt++)Pt(et.__webglFramebuffer[mt][xt],O,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,xt);else Pt(et.__webglFramebuffer[mt],O,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);E(C)?y(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let mt=0,xt=yt.length;mt<xt;mt++){let Ut=yt[mt],Jt=i.get(Ut),T=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(T=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(T,Jt.__webglTexture),ne(T,Ut),Pt(et.__webglFramebuffer,O,Ut,n.COLOR_ATTACHMENT0+mt,T,0),E(Ut)&&y(T)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(mt=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,Mt.__webglTexture),ne(mt,C),C.mipmaps.length>0)for(let xt=0;xt<C.mipmaps.length;xt++)Pt(et.__webglFramebuffer[xt],O,C,n.COLOR_ATTACHMENT0,mt,xt);else Pt(et.__webglFramebuffer,O,C,n.COLOR_ATTACHMENT0,mt,0);E(C)?y(mt):C.mipmaps.length>0&&n.texParameteri(mt,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&ot(O)}function V(O){let C=O.textures;for(let et=0,Mt=C.length;et<Mt;et++){let yt=C[et];if(E(yt)&&yt.mipmapsAutoUpdate===!0){let Lt=w(O),Nt=i.get(yt).__webglTexture;e.bindTexture(Lt,Nt),y(Lt),e.unbindTexture()}}}let wt=[];function Ot(O){if(O.samples>0){if(ut(O)===!1){let C=O.textures,et=O.width,Mt=O.height,yt=n.COLOR_BUFFER_BIT,Lt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(O),mt=C.length>1;if(mt)for(let Ut=0;Ut<C.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ut=0;Ut<C.length;Ut++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(yt|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(yt|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ut]);let Jt=i.get(C[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Jt,0)}n.blitFramebuffer(0,0,et,Mt,0,0,et,Mt,yt,n.NEAREST),l===!0&&(wt.length=0,wt.push(n.COLOR_ATTACHMENT0+Ut),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&wt.push(Lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Ut=0;Ut<C.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ut]);let Jt=i.get(C[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,Jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let C=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Yt(O){return Math.min(s.maxSamples,O.samples)}function ut(O){let C=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function le(O){let C=o.render.frame;h.get(O)!==C&&(h.set(O,C),O.update())}function Bt(O,C){let et=O.colorSpace,Mt=O.format,yt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||et!==ll&&et!==Xs&&(Ae.getTransfer(et)===ze?(Mt!==os||yt!==Ei)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",et)),C}function jt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=X,this.getTextureUnits=L,this.setTextureUnits=J,this.setTexture2D=dt,this.setTexture2DArray=lt,this.setTexture3D=At,this.setTextureCube=pt,this.rebindTextures=vt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=ut,this.dispose=z}function Bw(n,t){function e(i,s=Xs){let r,o=Ae.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===mu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===up)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lp)return n.BYTE;if(i===cp)return n.SHORT;if(i===aa)return n.UNSIGNED_SHORT;if(i===pu)return n.INT;if(i===rs)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===Un)return n.HALF_FLOAT;if(i===fp)return n.ALPHA;if(i===dp)return n.RGB;if(i===os)return n.RGBA;if(i===vs)return n.DEPTH_COMPONENT;if(i===ws)return n.DEPTH_STENCIL;if(i===xu)return n.RED;if(i===_u)return n.RED_INTEGER;if(i===Ar)return n.RG;if(i===yu)return n.RG_INTEGER;if(i===vu)return n.RGBA_INTEGER;if(i===$l||i===ql||i===Yl||i===Zl)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ql)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mu||i===bu||i===Su||i===Eu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Su)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wu||i===Tu||i===Au||i===Ru||i===Cu||i===Jl||i===Iu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wu||i===Tu)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Au)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ru)return r.COMPRESSED_R11_EAC;if(i===Cu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Jl)return r.COMPRESSED_RG11_EAC;if(i===Iu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pu||i===Lu||i===Du||i===Nu||i===Uu||i===Fu||i===Ou||i===Bu||i===ku||i===zu||i===Hu||i===Gu||i===Vu||i===Wu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Du)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ou)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ku)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xu||i===$u||i===qu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Xu)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$u)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yu||i===Zu||i===Kl||i===Ju)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ju)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var kw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zw=`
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

}`,Fp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new _l(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Wn({vertexShader:kw,fragmentShader:zw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Op=class extends Ms{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,m=null,_=typeof XRWebGLBinding<"u",g=new Fp,x={},v=e.getContextAttributes(),E=null,y=null,w=[],M=[],p=new _t,b=null,D=null,R=new hi;R.viewport=new Qe;let N=new hi;N.viewport=new Qe;let G=[R,N],A=new fu,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let dt=w[Z];return dt===void 0&&(dt=new qo,w[Z]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Z){let dt=w[Z];return dt===void 0&&(dt=new qo,w[Z]=dt),dt.getGripSpace()},this.getHand=function(Z){let dt=w[Z];return dt===void 0&&(dt=new qo,w[Z]=dt),dt.getHandSpace()};function q(Z){let dt=M.indexOf(Z.inputSource);if(dt===-1)return;let lt=w[dt];lt!==void 0&&(lt.update(Z.inputSource,Z.frame,c||o),lt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let Z=0;Z<w.length;Z++){let dt=M[Z];dt!==null&&(M[Z]=null,w[Z].disconnect(dt))}I=null,z=null,g.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(E),u=null,f=null,d=null,s=null,y=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(p.width,p.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,At=null,pt=null;v.depth&&(pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=v.stencil?ws:vs,At=v.stencil?Qr:rs);let bt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new vn(f.textureWidth,f.textureHeight,{format:os,type:Ei,depthTexture:new Hs(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let lt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new vn(u.framebufferWidth,u.framebufferHeight,{format:os,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(Z){for(let dt=0;dt<Z.removed.length;dt++){let lt=Z.removed[dt],At=M.indexOf(lt);At>=0&&(M[At]=null,w[At].disconnect(lt))}for(let dt=0;dt<Z.added.length;dt++){let lt=Z.added[dt],At=M.indexOf(lt);if(At===-1){for(let bt=0;bt<w.length;bt++)if(bt>=M.length){M.push(lt),At=bt;break}else if(M[bt]===null){M[bt]=lt,At=bt;break}if(At===-1)break}let pt=w[At];pt&&pt.connect(lt)}}function U(Z,dt){dt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(dt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let dt=Z.near,lt=Z.far;g.texture!==null&&(g.depthNear>0&&(dt=g.depthNear),g.depthFar>0&&(lt=g.depthFar)),A.near=N.near=R.near=dt,A.far=N.far=R.far=lt,(I!==A.near||z!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),I=A.near,z=A.far),A.layers.mask=Z.layers.mask|6,R.layers.mask=A.layers.mask&-5,N.layers.mask=A.layers.mask&-3;let At=Z.parent,pt=A.cameras;U(A,At);for(let bt=0;bt<pt.length;bt++)U(pt[bt],At);A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),X(Z,A,At)};function X(Z,dt,lt){lt===null?Z.matrix.copy(dt.matrixWorld):(Z.matrix.copy(lt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(dt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(dt.projectionMatrix),Z.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Xo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(Z){return x[Z]};let L=null;function J(Z,dt){if(h=dt.getViewerPose(c||o),m=dt,h!==null){let lt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let At=!1;lt.length!==A.cameras.length&&(A.cameras.length=0,At=!0);for(let qt=0;qt<lt.length;qt++){let ne=lt[qt],_e=null;if(u!==null)_e=u.getViewport(ne);else{let Ct=d.getViewSubImage(f,ne);_e=Ct.viewport,qt===0&&(t.setRenderTargetTextures(y,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(y))}let ht=G[qt];ht===void 0&&(ht=new hi,ht.layers.enable(qt),ht.viewport=new Qe,G[qt]=ht),ht.matrix.fromArray(ne.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(ne.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(_e.x,_e.y,_e.width,_e.height),qt===0&&(A.matrix.copy(ht.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),At===!0&&A.cameras.push(ht)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let qt=d.getDepthInformation(lt[0]);qt&&qt.isValid&&qt.texture&&g.init(qt,s.renderState)}if(pt&&pt.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let qt=0;qt<lt.length;qt++){let ne=lt[qt].camera;if(ne){let _e=x[ne];_e||(_e=new _l,x[ne]=_e);let ht=d.getCameraImage(ne);_e.sourceTexture=ht}}}}for(let lt=0;lt<w.length;lt++){let At=M[lt],pt=w[lt];At!==null&&pt!==void 0&&pt.update(At,dt,c||o)}L&&L(Z,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),m=null}let nt=new bx;nt.setAnimationLoop(J),this.setAnimationLoop=function(Z){L=Z},this.dispose=function(){}}},Hw=new Be,Lx=new xe;Lx.set(-1,0,0,0,1,0,0,0,1);function Gw(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Sp(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,v,E,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),d(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&u(g,x,y)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),_(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,v,E):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Nn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Nn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let v=t.get(x),E=v.envMap,y=v.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(Hw.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Lx),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,E){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=E*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function d(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,v){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Nn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let v=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Vw(n,t,e,i){let s={},r={};function o(v,E){let y=E.program;i.uniformBlockBinding(v,y,s[v.id])}function a(v,E){let y=s[v.id];y===void 0&&(m(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",g));let w=E.program;i.updateUBOMapping(v,w);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let E=n.createBuffer(),y=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],y=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let M=0,p=y.length;M<p;M++){let b=y[M];if(Array.isArray(b))for(let D=0,R=b.length;D<R;D++)h(b[D],M,D,w);else h(b,M,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,E,y,w){if(f(v,E,y,w)===!0){let M=v.__offset,p=v.value;if(Array.isArray(p)){let b=0;for(let D=0;D<p.length;D++){let R=p[D],N=_(R,!0);d(R,v.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function d(v,E,y){typeof v=="number"||typeof v=="boolean"?E[y]=v:v.isMatrix3?(E[y]=v.elements[0],E[y+1]=v.elements[1],E[y+2]=v.elements[2],E[y+3]=0,E[y+4]=v.elements[3],E[y+5]=v.elements[4],E[y+6]=v.elements[5],E[y+7]=0,E[y+8]=v.elements[6],E[y+9]=v.elements[7],E[y+10]=v.elements[8],E[y+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-y),y):v.toArray(E,y)}function f(v,E,y,w){let M=v.value,p=E+"_"+y;if(Array.isArray(M)){w[p]===void 0&&(w[p]=[]);let b=w[p],D=!1;for(let R=0;R<M.length;R++)u(M[R],b,R)===!0&&(D=!0);return D}return u(M,w,p)}function u(v,E,y){if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:ArrayBuffer.isView(v)?E[y]=v.slice():E[y]=v.clone(),!0;{let w=E[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return E[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let E=v.uniforms,y=0,w=16;for(let p=0,b=E.length;p<b;p++){let D=Array.isArray(E[p])?E[p]:[E[p]];for(let R=0,N=D.length;R<N;R++){let G=D[R],A=Array.isArray(G.value)?G.value:[G.value],I=Array.isArray(E[p])||Array.isArray(G.value),z=y;for(let F=0,H=A.length;F<H;F++){let U=A[F],X=_(U,I),L=y%w,J=L%X.boundary,nt=L+J;y+=J,nt!==0&&w-nt<X.storage&&(y+=w-nt),F===0&&(z=y),y+=X.storage}let q=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new q((y-z)/Float32Array.BYTES_PER_ELEMENT),G.__offset=z}}let M=y%w;return M>0&&(y+=w-M),v.__size=y,v.__cache={},this}function _(v,E){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):he("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let E=v.target;E.removeEventListener("dispose",g),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var Ww=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ts=null;function Xw(){return Ts===null&&(Ts=new ml(Ww,16,16,Ar,Un),Ts.name="DFG_LUT",Ts.minFilter=ui,Ts.magFilter=ui,Ts.wrapS=_s,Ts.wrapT=_s,Ts.generateMipmaps=!1,Ts.needsUpdate=!0),Ts}var nf=class{constructor(t={}){let{canvas:e=Vg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Ei}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=u,g=new Set([vu,yu,_u]),x=new Set([Ei,rs,aa,Qr,mu,gu]),v=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,p=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,G=null,A=null,I=null,z=null;this._outputColorSpace=wn;let q=0,F=0,H=null,U=-1,X=null,L=new Qe,J=new Qe,nt=null,Z=new Et(0),dt=0,lt=e.width,At=e.height,pt=1,bt=null,Qt=null,qt=new Qe(0,0,lt,At),ne=new Qe(0,0,lt,At),_e=!1,ht=new gr,Ct=new Wh,Tt=!1,Vt=!1,Pt=new Be,Q=new $,it=new Qe,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function It(){return H===null?pt:1}let V=i;function wt(P,K){return e.getContext(P,K)}let Ot,Yt,ut,le,Bt,jt,O,C,et,Mt,yt,Lt,Nt,mt,xt,Ut,Jt,T,B,W,Y,tt,rt;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),V===null){let K="webgl2";if(V=wt(K,P),V===null)throw wt(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}St()}catch(P){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),ue("WebGLRenderer: "+P.message),P}function St(){Ot=new nE(V),Ot.init(),Y=new Bw(V,Ot),Yt=new XS(V,Ot,t,Y),ut=new Fw(V,Ot),Yt.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),A=V.createFramebuffer(),I=V.createFramebuffer(),z=V.createFramebuffer(),le=new rE(V),Bt=new bw,jt=new Ow(V,Ot,ut,Bt,Yt,Y,le),O=new eE(R),C=new sM(V),tt=new VS(V,C),et=new iE(V,C,le,tt),Mt=new aE(V,et,C,tt,le),T=new oE(V,Yt,jt),xt=new $S(Bt),yt=new Mw(R,O,Ot,Yt,tt,xt),Lt=new Gw(R,Bt),Nt=new Ew,mt=new Iw(Ot),Jt=new GS(R,O,ut,Mt,m,l),Ut=new Uw(R,Mt,Yt),rt=new Vw(V,le,Yt,ut),B=new WS(V,Ot,le),W=new sE(V,Ot,le),le.programs=yt.programs,R.capabilities=Yt,R.extensions=Ot,R.properties=Bt,R.renderLists=Nt,R.shadowMap=Ut,R.state=ut,R.info=le}_!==Ei&&(D=new cE(_,e.width,e.height,a,s,r));let ft=new Op(R,V);this.xr=ft,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let P=Ot.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ot.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(P){P===void 0||P===pt||(pt=P,this.setSize(lt,At,!1))},this.getSize=function(P){return P.set(lt,At)},this.setSize=function(P,K,ct=!0){if(ft.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=P,At=K,e.width=Math.floor(P*pt),e.height=Math.floor(K*pt),ct===!0&&(e.style.width=P+"px",e.style.height=K+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,P,K)},this.getDrawingBufferSize=function(P){return P.set(lt*pt,At*pt).floor()},this.setDrawingBufferSize=function(P,K,ct){lt=P,At=K,pt=ct,e.width=Math.floor(P*ct),e.height=Math.floor(K*ct),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,P,K)},this.setEffects=function(P){if(_===Ei){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let K=0;K<P.length;K++)if(P[K].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(L)},this.getViewport=function(P){return P.copy(qt)},this.setViewport=function(P,K,ct,st){P.isVector4?qt.set(P.x,P.y,P.z,P.w):qt.set(P,K,ct,st),ut.viewport(L.copy(qt).multiplyScalar(It()).round())},this.getScissor=function(P){return P.copy(ne)},this.setScissor=function(P,K,ct,st){P.isVector4?ne.set(P.x,P.y,P.z,P.w):ne.set(P,K,ct,st),ut.scissor(J.copy(ne).multiplyScalar(It()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(P){ut.setScissorTest(_e=P)},this.setOpaqueSort=function(P){bt=P},this.setTransparentSort=function(P){Qt=P},this.getClearColor=function(P){return P.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(P=!0,K=!0,ct=!0){let st=0;if(P){let at=!1;if(H!==null){let kt=H.texture.format;at=g.has(kt)}if(at){let kt=H.texture.type,te=x.has(kt),zt=Jt.getClearColor(),$t=Jt.getClearAlpha(),ce=zt.r,me=zt.g,Pe=zt.b;te?(v[0]=ce,v[1]=me,v[2]=Pe,v[3]=$t,V.clearBufferuiv(V.COLOR,0,v)):(E[0]=ce,E[1]=me,E[2]=Pe,E[3]=$t,V.clearBufferiv(V.COLOR,0,E))}else st|=V.COLOR_BUFFER_BIT}K&&(st|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(st|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&V.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),G=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),D!==null&&D.dispose(),Jt.dispose(),Nt.dispose(),mt.dispose(),jt.dispose(),Bt.dispose(),O.dispose(),Mt.dispose(),et.dispose(),tt.dispose(),rt.dispose(),yt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",ge),ft.removeEventListener("sessionend",rn),Ve.stop()};function Ht(P){P.preventDefault(),ul("WebGLRenderer: Context Lost."),N=!0}function Gt(){ul("WebGLRenderer: Context Restored."),N=!1;let P=le.autoReset,K=Ut.enabled,ct=Ut.autoUpdate,st=Ut.needsUpdate,at=Ut.type;St(),le.autoReset=P,Ut.enabled=K,Ut.autoUpdate=ct,Ut.needsUpdate=st,Ut.type=at}function Ft(P){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function pe(P){let K=P.target;K.removeEventListener("dispose",pe),sn(K)}function sn(P){Sn(P),Bt.remove(P)}function Sn(P){let K=Bt.get(P).programs;K!==void 0&&(K.forEach(function(ct){yt.releaseProgram(ct)}),(P.isShaderMaterial||P.isNodeMaterial)&&yt.releaseShaderCache(P))}this.renderBufferDirect=function(P,K,ct,st,at,kt){K===null&&(K=ot);let te=at.isMesh&&at.matrixWorld.determinantAffine()<0,zt=wv(P,K,ct,st,at);ut.setMaterial(st,te);let $t=ct.index,ce=1;if(st.wireframe===!0){if($t=et.getWireframeAttribute(ct),$t===void 0)return;ce=2}let me=ct.drawRange,Pe=ct.attributes.position,ie=me.start*ce,Te=(me.start+me.count)*ce;kt!==null&&(ie=Math.max(ie,kt.start*ce),Te=Math.min(Te,(kt.start+kt.count)*ce)),$t!==null?(ie=Math.max(ie,0),Te=Math.min(Te,$t.count)):Pe!=null&&(ie=Math.max(ie,0),Te=Math.min(Te,Pe.count));let yn=Te-ie;if(yn<0||yn===1/0)return;tt.setup(at,st,zt,ct,$t);let on,je=B;if($t!==null&&(on=C.get($t),je=W,je.setIndex(on)),at.isMesh)st.wireframe===!0?(ut.setLineWidth(st.wireframeLinewidth*It()),je.setMode(V.LINES)):je.setMode(V.TRIANGLES);else if(at.isLine){let Qn=st.linewidth;Qn===void 0&&(Qn=1),ut.setLineWidth(Qn*It()),at.isLineSegments?je.setMode(V.LINES):at.isLineLoop?je.setMode(V.LINE_LOOP):je.setMode(V.LINE_STRIP)}else at.isPoints?je.setMode(V.POINTS):at.isSprite&&je.setMode(V.TRIANGLES);if(at.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))je.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let Qn=at._multiDrawStarts,ee=at._multiDrawCounts,li=at._multiDrawCount,We=$t?C.get($t).bytesPerElement:1,Ur=Bt.get(st).currentProgram.getUniforms();for(let ti=0;ti<li;ti++)Ur.setValue(V,"_gl_DrawID",ti),je.render(Qn[ti]/We,ee[ti])}else if(at.isInstancedMesh)je.renderInstances(ie,yn,at.count);else if(ct.isInstancedBufferGeometry){let Qn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,ee=Math.min(ct.instanceCount,Qn);je.renderInstances(ie,yn,ee)}else je.render(ie,yn)};function cr(P,K,ct,st){G!==null&&P.isNodeMaterial&&G.setObject(st,P),Tt===!0&&xt.setState(P,ct,!1),P.transparent===!0&&P.side===Ue&&P.forceSinglePass===!1?(P.side=Nn,P.needsUpdate=!0,Ds(P,K,st),P.side=Er,P.needsUpdate=!0,Ds(P,K,st),P.side=Ue):Ds(P,K,st)}this.compile=function(P,K,ct=null){ct===null&&(ct=P),G!==null&&G.renderStart(P,K,ct),M=mt.get(ct),M.init(K),b.push(M),ct.traverseVisible(function(at){at.isLight&&at.layers.test(K.layers)&&(M.pushLight(at),at.castShadow&&M.pushShadow(at))}),P!==ct&&P.traverseVisible(function(at){at.isLight&&at.layers.test(K.layers)&&(M.pushLight(at),at.castShadow&&M.pushShadow(at))}),M.setupLights(),G!==null&&G.updateLights(M.state.lightsArray),Vt=this.localClippingEnabled,Tt=xt.init(this.clippingPlanes,Vt),Tt===!0&&xt.setGlobalState(this.clippingPlanes,K),G!==null&&Ut.render(M.state.shadowsArray,ct,K);let st=new Set;return P.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let kt=at.material;if(kt)if(Array.isArray(kt))for(let te=0;te<kt.length;te++){let zt=kt[te];cr(zt,ct,K,at),st.add(zt)}else cr(kt,ct,K,at),st.add(kt)}),M=b.pop(),G!==null&&G.renderEnd(),st},this.compileAsync=function(P,K,ct=null){let st=this.compile(P,K,ct);return new Promise(at=>{function kt(){if(st.forEach(function(te){let $t=Bt.get(te).currentProgram;($t===void 0||$t.isReady())&&st.delete(te)}),st.size===0){at(P);return}setTimeout(kt,10)}Ot.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let Gi=null;function ye(P){Gi&&Gi(P)}function ge(){Ve.stop()}function rn(){Ve.start()}let Ve=new bx;Ve.setAnimationLoop(ye),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(P){Gi=P,ft.setAnimationLoop(P),P===null?Ve.stop():Ve.start()},ft.addEventListener("sessionstart",ge),ft.addEventListener("sessionend",rn),this.render=function(P,K){if(K!==void 0&&K.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(P,K);let ct=ft.enabled===!0&&ft.isPresenting===!0,st=D!==null&&(H===null||ct)&&D.begin(R,H);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(K),K=ft.getCamera()),P.isScene===!0&&P.onBeforeRender(R,P,K,H),M=mt.get(P,b.length),M.init(K),M.state.textureUnits=jt.getTextureUnits(),b.push(M),Pt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?Ct.setFromArrayCamera(K):ht.setFromProjectionMatrix(Pt,Wi,K.reversedDepth),Vt=this.localClippingEnabled,Tt=xt.init(this.clippingPlanes,Vt),w=Nt.get(P,p.length),w.init(),p.push(w),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let te=R.xr.getDepthSensingMesh();te!==null&&xn(te,K,-1/0,R.sortObjects)}xn(P,K,0,R.sortObjects),w.finish(),G!==null&&G.updateLights(M.state.lightsArray),R.sortObjects===!0&&w.sort(bt,Qt),vt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,vt&&Jt.addToRenderList(w,P),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&xt.beginShadows();let at=M.state.shadowsArray;if(Ut.render(at,P,K),Tt===!0&&xt.endShadows(),(st&&D.hasRenderPass())===!1){let te=w.opaque,zt=w.transmissive;if(M.setupLights(),K.isArrayCamera){let $t=K.cameras;if(zt.length>0)for(let ce=0,me=$t.length;ce<me;ce++){let Pe=$t[ce];In(te,zt,P,Pe)}vt&&Jt.render(P);for(let ce=0,me=$t.length;ce<me;ce++){let Pe=$t[ce];_n(w,P,Pe,Pe.viewport)}}else zt.length>0&&In(te,zt,P,K),vt&&Jt.render(P),_n(w,P,K)}H!==null&&F===0&&(jt.updateMultisampleRenderTarget(H),jt.updateRenderTargetMipmap(H)),st&&D.end(R),P.isScene===!0&&P.onAfterRender(R,P,K),tt.resetDefaultState(),U=-1,X=null,b.pop(),b.length>0?(M=b[b.length-1],jt.setTextureUnits(M.state.textureUnits),Tt===!0&&xt.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,G!==null&&G.renderEnd()};function xn(P,K,ct,st){if(P.visible===!1)return;if(P.layers.test(K.layers)){if(P.isGroup)ct=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(K);else if(P.isLight)M.pushLight(P),P.castShadow&&M.pushShadow(P);else if(P.isSprite){let te=K.isArrayCamera?Ct:ht;if(!P.frustumCulled||P.intersectsFrustum(te)){st&&it.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Pt);let zt=Mt.update(P),$t=P.material;$t.visible&&w.push(P,zt,$t,ct,it.z,null,K)}}else if(P.isMesh||P.isLine||P.isPoints){let te=K.isArrayCamera?Ct:ht;if(!P.frustumCulled||P.intersectsFrustum(te)){let zt=Mt.update(P),$t=P.material;if(st&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),it.copy(P.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),it.copy(zt.boundingSphere.center)),it.applyMatrix4(P.matrixWorld).applyMatrix4(Pt)),Array.isArray($t)){let ce=zt.groups;for(let me=0,Pe=ce.length;me<Pe;me++){let ie=ce[me],Te=$t[ie.materialIndex];Te&&Te.visible&&w.push(P,zt,Te,ct,it.z,ie,K)}}else $t.visible&&w.push(P,zt,$t,ct,it.z,null,K)}}}let kt=P.children;for(let te=0,zt=kt.length;te<zt;te++)xn(kt[te],K,ct,st)}function _n(P,K,ct,st){let{opaque:at,transmissive:kt,transparent:te}=P;M.setupLightsView(ct),Tt===!0&&xt.setGlobalState(R.clippingPlanes,ct),st&&ut.viewport(L.copy(st)),at.length>0&&Ri(at,K,ct),kt.length>0&&Ri(kt,K,ct),te.length>0&&Ri(te,K,ct),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function In(P,K,ct,st){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[st.id]===void 0){let ie=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[st.id]=new vn(1,1,{generateMipmaps:!0,type:ie?Un:Ei,minFilter:jr,samples:Math.max(4,Yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let kt=M.state.transmissionRenderTarget[st.id],te=st.viewport||L;kt.setSize(te.z*R.transmissionResolutionScale,te.w*R.transmissionResolutionScale);let zt=R.getRenderTarget(),$t=R.getActiveCubeFace(),ce=R.getActiveMipmapLevel();R.setRenderTarget(kt),R.getClearColor(Z),dt=R.getClearAlpha(),dt<1&&R.setClearColor(16777215,.5),R.clear(),vt&&Jt.render(ct);let me=R.toneMapping;R.toneMapping=Es;let Pe=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),M.setupLightsView(st),Tt===!0&&xt.setGlobalState(R.clippingPlanes,st),Ri(P,ct,st),jt.updateMultisampleRenderTarget(kt),jt.updateRenderTargetMipmap(kt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Te=0,yn=K.length;Te<yn;Te++){let on=K[Te],{object:je,geometry:Qn,material:ee,group:li}=on;if(ee.side===Ue&&je.layers.test(st.layers)){let We=ee.side;ee.side=Nn,ee.needsUpdate=!0,Hn(je,ct,st,Qn,ee,li),ee.side=We,ee.needsUpdate=!0,ie=!0}}ie===!0&&(jt.updateMultisampleRenderTarget(kt),jt.updateRenderTargetMipmap(kt))}R.setRenderTarget(zt,$t,ce),R.setClearColor(Z,dt),Pe!==void 0&&(st.viewport=Pe),R.toneMapping=me}function Ri(P,K,ct){let st=K.isScene===!0?K.overrideMaterial:null;for(let at=0,kt=P.length;at<kt;at++){let te=P[at],{object:zt,geometry:$t,group:ce}=te,me=te.material;me.allowOverride===!0&&st!==null&&(me=st),zt.layers.test(ct.layers)&&Hn(zt,K,ct,$t,me,ce)}}function Hn(P,K,ct,st,at,kt){G!==null&&at.isNodeMaterial&&G.setObject(P,at),P.onBeforeRender(R,K,ct,st,at,kt),P.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),at.onBeforeRender(R,K,ct,st,P,kt),at.transparent===!0&&at.side===Ue&&at.forceSinglePass===!1?(at.side=Nn,at.needsUpdate=!0,R.renderBufferDirect(ct,K,st,at,P,kt),at.side=Er,at.needsUpdate=!0,R.renderBufferDirect(ct,K,st,at,P,kt),at.side=Ue):R.renderBufferDirect(ct,K,st,at,P,kt),P.onAfterRender(R,K,ct,st,at,kt)}function ps(P){let K=0;for(let ct of P)ct.texture!==null&&K++;return K}function Ds(P,K,ct){K.isScene!==!0&&(K=ot);let st=Bt.get(P),at=M.state.lights,kt=M.state.shadowsArray,te=at.state.version,zt=yt.getParameters(P,at.state,kt,K,ct,M.state.lightProbeGridArray),$t=yt.getProgramCacheKey(zt),ce=st.programs;st.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?K.environment:null,st.fog=K.fog;let me=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;st.envMap=O.get(P.envMap||st.environment,me),st.envMapRotation=st.environment!==null&&P.envMap===null?K.environmentRotation:P.envMapRotation,ce===void 0&&(P.addEventListener("dispose",pe),ce=new Map,st.programs=ce,st.programVariants=new Map);let Pe=ce.get($t);if(Pe!==void 0){if(st.currentProgram===Pe&&st.lightsStateVersion===te)return _0(P,zt),Pe}else zt.uniforms=yt.getUniforms(P),G!==null&&P.isNodeMaterial&&G.build(P,ct,zt),P.onBeforeCompile(zt,R),Pe=yt.acquireProgram(zt,$t),ce.set($t,Pe),st.uniforms=zt.uniforms;let ie=st.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ie.clippingPlanes=xt.uniform),_0(P,zt),st.needsLights=Av(P),st.lightsStateVersion=te,st.needsLights&&(ie.ambientLightColor.value=at.state.ambient,ie.sunLights.value=at.state.sun,ie.sunLightShadows.value=at.state.sunShadow,ie.directionalLights.value=at.state.directional,ie.directionalLightShadows.value=at.state.directionalShadow,ie.spotLights.value=at.state.spot,ie.spotLightShadows.value=at.state.spotShadow,ie.rectAreaLights.value=at.state.rectArea,ie.ltc_1.value=at.state.rectAreaLTC1,ie.ltc_2.value=at.state.rectAreaLTC2,ie.pointLights.value=at.state.point,ie.pointLightShadows.value=at.state.pointShadow,ie.hemisphereLights.value=at.state.hemi,ie.sunShadowMatrix.value=at.state.sunShadowMatrix,ie.sunShadowCascade.value=at.state.sunShadowCascade,ie.directionalShadowMatrix.value=at.state.directionalShadowMatrix,ie.spotLightMatrix.value=at.state.spotLightMatrix,ie.spotLightMap.value=at.state.spotLightMap,ie.pointShadowMatrix.value=at.state.pointShadowMatrix),st.numLightProbeGrids=ps(M.state.lightProbeGridArray),st.currentProgram=Pe,st.uniformsList=null,Pe}function md(P,K,ct,st,at){let kt=Bt.get(P),te=kt.currentProgram.id+","+st+","+at,zt=kt.programVariants.get(te);return zt===void 0?(zt=Ds(P,K,ct),kt.programVariants.set(te,zt)):(kt.currentProgram=zt,kt.uniformsList=null,kt.outputColorSpace=st,kt.toneMapping=at),zt}function x0(P){if(P.uniformsList===null){let K=P.currentProgram.getUniforms();P.uniformsList=ha.seqWithValue(K.seq,P.uniforms)}return P.uniformsList}function _0(P,K){let ct=Bt.get(P);ct.outputColorSpace=K.outputColorSpace,ct.batching=K.batching,ct.batchingColor=K.batchingColor,ct.instancing=K.instancing,ct.instancingColor=K.instancingColor,ct.instancingMorph=K.instancingMorph,ct.skinning=K.skinning,ct.morphTargets=K.morphTargets,ct.morphNormals=K.morphNormals,ct.morphColors=K.morphColors,ct.morphTargetsCount=K.morphTargetsCount,ct.numClippingPlanes=K.numClippingPlanes,ct.numIntersection=K.numClipIntersection,ct.vertexAlphas=K.vertexAlphas,ct.vertexTangents=K.vertexTangents,ct.toneMapping=K.toneMapping}function wv(P,K,ct,st,at){K.isScene!==!0&&(K=ot),jt.resetTextureUnits();let kt=K.fog,te=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?K.environment:null,zt=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ae.workingColorSpace,$t=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,ce=O.get(st.envMap||te,$t),me=st.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Pe=!!ct.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),ie=!!ct.morphAttributes.position,Te=!!ct.morphAttributes.normal,yn=!!ct.morphAttributes.color,on=Es;st.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(on=R.toneMapping);let je=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Qn=je!==void 0?je.length:0,ee=Bt.get(st),li=M.state.lights;if(Tt===!0&&(Vt===!0||P!==X)){let an=P===X&&st.id===U;xt.setState(st,P,an)}let We=!1,Ur=!1;st.version===ee.__version?ee.needsLights&&ee.lightsStateVersion!==li.state.version||at.isBatchedMesh&&ee.batching===!1||!at.isBatchedMesh&&ee.batching===!0||at.isBatchedMesh&&ee.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&ee.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&ee.instancing===!1||!at.isInstancedMesh&&ee.instancing===!0||at.isSkinnedMesh&&ee.skinning===!1||!at.isSkinnedMesh&&ee.skinning===!0||at.isInstancedMesh&&ee.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&ee.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&ee.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&ee.instancingMorph===!1&&at.morphTexture!==null||ee.envMap!==ce||st.fog===!0&&ee.fog!==kt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==xt.numPlanes||ee.numIntersection!==xt.numIntersection)||ee.vertexAlphas!==me||ee.vertexTangents!==Pe||ee.morphTargets!==ie||ee.morphNormals!==Te||ee.morphColors!==yn||ee.morphTargetsCount!==Qn||ee.numLightProbeGrids!==ps(M.state.lightProbeGridArray)?We=!0:(ee.outputColorSpace!==zt||ee.toneMapping!==on)&&(Ur=!0):(We=!0,ee.__version=st.version);let ti=ee.currentProgram;(We===!0||Ur===!0)&&(ti=Ur===!0?md(st,K,at,zt,on):Ds(st,K,at),G&&st.isNodeMaterial&&G.onUpdateProgram(st,ti,ee));let Yc=!1,hr=!1,Fr=!1,Oe=ti.getUniforms(),Gn=ee.uniforms;if(ut.useProgram(ti.program)&&(Yc=!0,hr=!0,Fr=!0),st.id!==U&&(U=st.id,hr=!0),Yc||X!==P){ut.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Oe.setValue(V,"projectionMatrix",P.projectionMatrix),Oe.setValue(V,"viewMatrix",P.matrixWorldInverse);let Pn=Oe.map.cameraPosition;Pn!==void 0&&Pn.setValue(V,Q.setFromMatrixPosition(P.matrixWorld)),Yt.logarithmicDepthBuffer&&Oe.setValue(V,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Oe.setValue(V,"isOrthographic",P.isOrthographicCamera===!0),X!==P&&(X=P,hr=!0,Fr=!0)}if(ee.needsLights&&(li.state.sunShadowMap.length>0&&Oe.setValue(V,"sunShadowMap",li.state.sunShadowMap,jt),li.state.directionalShadowMap.length>0&&Oe.setValue(V,"directionalShadowMap",li.state.directionalShadowMap,jt),li.state.spotShadowMap.length>0&&Oe.setValue(V,"spotShadowMap",li.state.spotShadowMap,jt),li.state.pointShadowMap.length>0&&Oe.setValue(V,"pointShadowMap",li.state.pointShadowMap,jt)),at.isSkinnedMesh){Oe.setOptional(V,at,"bindMatrix"),Oe.setOptional(V,at,"bindMatrixInverse");let an=at.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Oe.setValue(V,"boneTexture",an.boneTexture,jt))}at.isBatchedMesh&&(Oe.setOptional(V,at,"batchingTexture"),Oe.setValue(V,"batchingTexture",at._matricesTexture,jt),Oe.setOptional(V,at,"batchingIdTexture"),Oe.setValue(V,"batchingIdTexture",at._indirectTexture,jt),Oe.setOptional(V,at,"batchingColorTexture"),at._colorsTexture!==null&&Oe.setValue(V,"batchingColorTexture",at._colorsTexture,jt));let ji=ct.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&T.update(at,ct,ti),(hr||ee.receiveShadow!==at.receiveShadow)&&(ee.receiveShadow=at.receiveShadow,Oe.setValue(V,"receiveShadow",at.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&K.environment!==null&&(Gn.envMapIntensity.value=K.environmentIntensity),Gn.dfgLUT!==void 0&&(Gn.dfgLUT.value=Xw()),hr){if(Oe.setValue(V,"toneMappingExposure",R.toneMappingExposure),ee.needsLights&&Tv(Gn,Fr),kt&&st.fog===!0&&Lt.refreshFogUniforms(Gn,kt),Lt.refreshMaterialUniforms(Gn,st,pt,At,M.state.transmissionRenderTarget[P.id]),ee.needsLights&&ee.numLightProbeGrids>0){let an=y,Pn=0;for(let ms of M.state.lightProbeGridArray)ms.texture!==null&&(an.textures[Pn]=ms.texture,an.min[Pn]=ms.boundingBox.min,an.max[Pn]=ms.boundingBox.max,an.resolution[Pn]=ms.resolution,an.intensity[Pn]=ms.intensity,Pn++);for(let ms in an)an[ms].length=Pn;Gn.probesSH.value=an.textures,Gn.probesMin.value=an.min,Gn.probesMax.value=an.max,Gn.probesResolution.value=an.resolution,Gn.probesIntensity.value=an.intensity}ha.upload(V,x0(ee),Gn,jt)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(ha.upload(V,x0(ee),Gn,jt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Oe.setValue(V,"center",at.center),Oe.setValue(V,"modelViewMatrix",at.modelViewMatrix),Oe.setValue(V,"normalMatrix",at.normalMatrix),Oe.setValue(V,"modelMatrix",at.matrixWorld),st.uniformsGroups!==void 0){let an=st.uniformsGroups;for(let Pn=0,ms=an.length;Pn<ms;Pn++){let v0=an[Pn];rt.update(v0,ti),rt.bind(v0,ti)}}return ti}function Tv(P,K){P.ambientLightColor.needsUpdate=K,P.sunLights.needsUpdate=K,P.sunLightShadows.needsUpdate=K,P.directionalLights.needsUpdate=K,P.directionalLightShadows.needsUpdate=K,P.pointLights.needsUpdate=K,P.pointLightShadows.needsUpdate=K,P.spotLights.needsUpdate=K,P.spotLightShadows.needsUpdate=K,P.rectAreaLights.needsUpdate=K,P.hemisphereLights.needsUpdate=K}function Av(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(P,K,ct){let st=Bt.get(P);st.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Bt.get(P.texture).__webglTexture=K,Bt.get(P.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ct,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,K){let ct=Bt.get(P);ct.__webglFramebuffer=K,ct.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(P,K=0,ct=0){H=P,q=K,F=ct;let st=null,at=!1,kt=!1;if(P){let zt=Bt.get(P);if(zt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(V.FRAMEBUFFER,zt.__webglFramebuffer),L.copy(P.viewport),J.copy(P.scissor),nt=P.scissorTest,ut.viewport(L),ut.scissor(J),ut.setScissorTest(nt),U=-1;return}else if(zt.__webglFramebuffer===void 0)jt.setupRenderTarget(P);else if(zt.__hasExternalTextures)jt.rebindTextures(P,Bt.get(P.texture).__webglTexture,Bt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let me=P.depthTexture;if(zt.__boundDepthTexture!==me){if(me!==null&&Bt.has(me)&&(P.width!==me.image.width||P.height!==me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(P)}}let $t=P.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(kt=!0);let ce=Bt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ce[K])?st=ce[K][ct]:st=ce[K],at=!0):P.samples>0&&jt.useMultisampledRTT(P)===!1?st=Bt.get(P).__webglMultisampledFramebuffer:Array.isArray(ce)?st=ce[ct]:st=ce,L.copy(P.viewport),J.copy(P.scissor),nt=P.scissorTest}else L.copy(qt).multiplyScalar(pt).round(),J.copy(ne).multiplyScalar(pt).round(),nt=_e;if(ct!==0&&(st=A),ut.bindFramebuffer(V.FRAMEBUFFER,st)&&ut.drawBuffers(P,st),ut.viewport(L),ut.scissor(J),ut.setScissorTest(nt),at){let zt=Bt.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+K,zt.__webglTexture,ct)}else if(kt){let zt=K;for(let $t=0;$t<P.textures.length;$t++){let ce=Bt.get(P.textures[$t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+$t,ce.__webglTexture,ct,zt)}}else if(P!==null&&ct!==0){let zt=Bt.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,zt.__webglTexture,ct)}U=-1};function y0(P){let K=Bt.get(P);return(K.__readFormat!==P.format||K.__readType!==P.type)&&(K.__readFormat=P.format,K.__readType=P.type,K.__formatReadable=Yt.textureFormatReadable(P.format),K.__typeReadable=Yt.textureTypeReadable(P.type)),K}this.readRenderTargetPixels=function(P,K,ct,st,at,kt,te,zt=0){if(!(P&&P.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=Bt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&te!==void 0&&($t=$t[te]),Array.isArray($t)&&($t=$t[0]),$t){let ce=ut.getBoundFramebuffer(V.READ_FRAMEBUFFER);ut.bindFramebuffer(V.READ_FRAMEBUFFER,$t);try{let me=P.textures[zt],Pe=me.format,ie=me.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+zt);let Te=y0(me);if(Te.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=P.width-st&&ct>=0&&ct<=P.height-at&&V.readPixels(K,ct,st,at,Y.convert(Pe),Y.convert(ie),kt)}finally{ut.bindFramebuffer(V.READ_FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(P,K,ct,st,at,kt,te,zt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=Bt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&te!==void 0&&($t=$t[te]),Array.isArray($t)&&($t=$t[0]),$t)if(K>=0&&K<=P.width-st&&ct>=0&&ct<=P.height-at){let ce=ut.getBoundFramebuffer(V.READ_FRAMEBUFFER);ut.bindFramebuffer(V.READ_FRAMEBUFFER,$t);let me=P.textures[zt],Pe=me.format,ie=me.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+zt);let Te=y0(me);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yn=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,yn),V.bufferData(V.PIXEL_PACK_BUFFER,kt.byteLength,V.STREAM_READ),V.readPixels(K,ct,st,at,Y.convert(Pe),Y.convert(ie),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(V.READ_FRAMEBUFFER,ce);let on=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Xg(V,on,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,yn),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,kt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(yn),V.deleteSync(on),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,K=null,ct=0){let st=Math.pow(2,-ct),at=Math.floor(P.image.width*st),kt=Math.floor(P.image.height*st),te=K!==null?K.x:0,zt=K!==null?K.y:0;jt.setTexture2D(P,0),ut.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,ct,0,0,te,zt,at,kt),ut.unbindTexture()},this.copyTextureToTexture=function(P,K,ct=null,st=null,at=0,kt=0){let te,zt,$t,ce,me,Pe,ie,Te,yn,on=P.isCompressedTexture?P.mipmaps[kt]:P.image;if(ct!==null)te=ct.max.x-ct.min.x,zt=ct.max.y-ct.min.y,$t=ct.isBox3?ct.max.z-ct.min.z:1,ce=ct.min.x,me=ct.min.y,Pe=ct.isBox3?ct.min.z:0;else{let Oe=Math.pow(2,-at);te=Math.floor(P.width*Oe),zt=Math.floor(P.height*Oe),P.isDataArrayTexture?$t=on.depth:P.isData3DTexture?$t=Math.floor(on.depth*Oe):$t=1,ce=0,me=0,Pe=0}st!==null?(ie=st.x,Te=st.y,yn=st.z):(ie=0,Te=0,yn=0);let je=Y.convert(K.format),Qn=Y.convert(K.type),ee;K.isData3DTexture?(jt.setTexture3D(K,0),ee=V.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(jt.setTexture2DArray(K,0),ee=V.TEXTURE_2D_ARRAY):(jt.setTexture2D(K,0),ee=V.TEXTURE_2D),ut.activeTexture(V.TEXTURE0),ut.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),ut.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),ut.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);let li=ut.getParameter(V.UNPACK_ROW_LENGTH),We=ut.getParameter(V.UNPACK_IMAGE_HEIGHT),Ur=ut.getParameter(V.UNPACK_SKIP_PIXELS),ti=ut.getParameter(V.UNPACK_SKIP_ROWS),Yc=ut.getParameter(V.UNPACK_SKIP_IMAGES);ut.pixelStorei(V.UNPACK_ROW_LENGTH,on.width),ut.pixelStorei(V.UNPACK_IMAGE_HEIGHT,on.height),ut.pixelStorei(V.UNPACK_SKIP_PIXELS,ce),ut.pixelStorei(V.UNPACK_SKIP_ROWS,me),ut.pixelStorei(V.UNPACK_SKIP_IMAGES,Pe);let hr=P.isDataArrayTexture||P.isData3DTexture,Fr=K.isDataArrayTexture||K.isData3DTexture;if(P.isDepthTexture){let Oe=Bt.get(P),Gn=Bt.get(K),ji=Bt.get(Oe.__renderTarget),an=Bt.get(Gn.__renderTarget);ut.bindFramebuffer(V.READ_FRAMEBUFFER,ji.__webglFramebuffer),ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let Pn=0;Pn<$t;Pn++)hr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Bt.get(P).__webglTexture,at,Pe+Pn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Bt.get(K).__webglTexture,kt,yn+Pn)),V.blitFramebuffer(ce,me,ce+te,me+zt,ie,Te,ie+te,Te+zt,V.DEPTH_BUFFER_BIT,V.NEAREST);ut.bindFramebuffer(V.READ_FRAMEBUFFER,null),ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(at!==0||P.isRenderTargetTexture||Bt.has(P)){let Oe=Bt.get(P),Gn=Bt.get(K);ut.bindFramebuffer(V.READ_FRAMEBUFFER,I),ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,z);for(let ji=0;ji<$t;ji++)hr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Oe.__webglTexture,at,Pe+ji):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Oe.__webglTexture,at),Fr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Gn.__webglTexture,kt,yn+ji):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Gn.__webglTexture,kt),at!==0?V.blitFramebuffer(ce,me,ce+te,me+zt,ie,Te,ie+te,Te+zt,V.COLOR_BUFFER_BIT,V.NEAREST):Fr?V.copyTexSubImage3D(ee,kt,ie,Te,yn+ji,ce,me,te,zt):V.copyTexSubImage2D(ee,kt,ie,Te,ce,me,te,zt);ut.bindFramebuffer(V.READ_FRAMEBUFFER,null),ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Fr?P.isDataTexture||P.isData3DTexture?V.texSubImage3D(ee,kt,ie,Te,yn,te,zt,$t,je,Qn,on.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D(ee,kt,ie,Te,yn,on.width,on.height,$t,je,on.data):V.texSubImage3D(ee,kt,ie,Te,yn,te,zt,$t,je,Qn,on):P.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,kt,ie,Te,te,zt,je,Qn,on.data):P.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,kt,ie,Te,on.width,on.height,je,on.data):V.texSubImage2D(V.TEXTURE_2D,kt,ie,Te,te,zt,je,Qn,on);ut.pixelStorei(V.UNPACK_ROW_LENGTH,li),ut.pixelStorei(V.UNPACK_IMAGE_HEIGHT,We),ut.pixelStorei(V.UNPACK_SKIP_PIXELS,Ur),ut.pixelStorei(V.UNPACK_SKIP_ROWS,ti),ut.pixelStorei(V.UNPACK_SKIP_IMAGES,Yc),kt===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&V.generateMipmap(ee),ut.unbindTexture()},this.initRenderTarget=function(P){Bt.get(P).__webglFramebuffer===void 0&&jt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?jt.setTextureCube(P,0):P.isData3DTexture?jt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?jt.setTexture2DArray(P,0):jt.setTexture2D(P,0),ut.unbindTexture()},this.resetState=function(){q=0,F=0,H=null,ut.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var Zi={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var k=n=>document.querySelector(n),Rt=(n,t,e)=>Math.max(t,Math.min(e,n)),Ie=(n,t,e)=>n+(t-n)*e,De=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),gt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},Bp=new Map;function of(n,t){let e=n+JSON.stringify(t||{});return Bp.has(e)||Bp.set(e,new ii({color:n,flatShading:!0,...t})),Bp.get(e)}function oi(n,t,e,i,s=0,r=0,o=0,a){let l=new se(new Mn(n,t,e),of(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function Dx(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var Nx=n=>{let t=new ss(n);return t.colorSpace=wn,new Re({map:t})},Ux="#10141c",Fx="#ffffff";function pa(n,t,e,i=Ux,s=Fx){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),Dx(r.getContext("2d"),0,0,r.height,n,i,s),new se(new bi(t,e),Nx(r))}function Ox(){let n=new Map,t=[];return{sign(e,i,s,r=Ux,o=Fx){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new se(new bi(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())Dx(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=Nx(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function pn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Bn(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var kp=null;function Ys(){if(kp)return kp;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),kp=new ss(n)}function Rr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let d=n[h],f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,d=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let m=0;m<u.count;++m)d.push(u.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Bx(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][f]);let m=Bx(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Bx(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?di:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ye(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let m=0;m<e;m++){let _=h.getComponent(f,m);a.setComponent(f+d,m,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var $w=new Float64Array(1),D3=new Int32Array($w.buffer);var Ze={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},zx={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},qw={count:34,gap:84,bend:1.5,limit:1.15,hill:7,low:-6,high:10,ramps:0,tunnels:0,plain:!0},zp=n=>n==="lesson"?qw:zx[n],Kn=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],Yw={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},Zw={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"};function eo(n){let t=Zw[n]||"rain",e=Ze[n],i=Yw[t],s=e.dim?.6:1,r=(o,a)=>new Et(o).lerp(new Et(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new Et(o).lerp(new Et(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new Et(e.ground).lerp(new Et(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}function nc(n){let t=/^tour-(\d{1,2})(m?)(s?)$/.exec(n),e=Kn[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:!!t[3],base:`tour-${t[1]}`};if(n==="lesson")return{name:"Driving lesson",place:"coast",layout:"lesson",old:!1,mirror:!1,storm:!1,base:n};let i=/^\d{4}-/.test(n)&&n<"2027-01-01",s=/^\d/.test(n)?n>="2027-01-08":/^practice-.{6}/.test(n),r=pn(Bn(n))(),o=Object.keys(Ze).slice(0,i?3:s?void 0:7),a=o[Math.floor(r*o.length)],l=pn(Bn(n+"name")),[c,h]=Ze[a].names,d=_=>_[Math.floor(l()*_.length)],f=`${d(c)} ${d(h)}`,u=Object.keys(zx),m=i?"classic":u[Math.floor(l()*u.length)];return{name:f,place:a,layout:m,old:i,mirror:!1,storm:!i&&l()<.2,base:n}}function oe(n){return Rr(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new Et(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let d=0;d<c;d++)h.set([l.r,l.g,l.b],d*3);return a.setAttribute("color",new Ye(h,3)),a}))}var Kt=(n,t,e,i=7)=>new Jn(n,t,e,i),ke=(n,t,e=8)=>new vr(n,t,e),Dt=(n,t,e)=>new Mn(n,t,e),wi=(n,t=0)=>new Yi(n,t),Zs=(n,t)=>{let e=new Ln(n,10,5);return e.scale(1,t/n*2,1),e},kx=(n,t,e,i)=>{let s=new vr(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},Jw=(n,t,e)=>{let i=new Mi([new _t(-n/2,0),new _t(n/2,0),new _t(0,t)]),s=new Gs(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},Kw=()=>{let n=new Mi([new _t(-2.1,0),new _t(.2,0),new _t(.2,5.6)]),t=new Gs(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},Rs=new Re({vertexColors:!0}),Ji=n=>{let t=oe(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},af={woods:()=>[oe([[Kt(.3,.45,2),7030572,0,1],[ke(2.7,3.6),2256956,0,3.3],[ke(2.1,3.2),2918471,0,4.9],[ke(1.4,2.6),4629589,0,6.4]]),oe([[Kt(.28,.4,2.6),7030572,0,1.3],[new Yi(2.1,0),6989882,0,3.9],[new Yi(1.5,0),9223234,1.1,4.8],[new Yi(1.3,0),5216828,-1.2,3.4]]),oe([[new Vn(1.5),9147012,0,.6]])],desert:()=>[oe([[Kt(.55,.65,5,8),4160850,0,2.5],[new Ln(.55,8,4),4160850,0,5],[Kt(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[Kt(.36,.36,1.8),4951388,1.6,3.2],[new Ln(.36,7,4),4951388,1.6,4.1],[Kt(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[Kt(.33,.33,1.3),4951388,-1.35,3.8]]),oe([[Kt(1.9,2.4,3.2,7),11558975,0,1.6],[Kt(1.4,1.75,2.2,7),12875082,.2,4.2],[Kt(1.1,1.3,.7,7),9324084,.2,5.6]]),oe([[new Vn(1.6),11888703,0,.5],[new Vn(.8),13206614,1.7,.2]])],highlands:()=>[oe([[Kt(.25,.35,1.4),5917252,0,.7],[ke(2.2,4.2,7),3036240,0,3],[ke(1.6,3.2,7),3893344,0,4.9],[ke(.95,2,7),15922943,0,6.2]]),oe([[ke(2.6,4.6,5),7831708,0,2.3],[ke(1.15,2,5),16054271,0,3.75]]),oe([[new Vn(1.7),9410476,0,.6],[new Vn(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([Kt(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([kx(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[oe([...n,...t,[wi(.26),7031340,e(6)-.3,7.45,.2],[wi(.26),7031340,e(6)+.15,7.4,-.25]]),oe([[wi(1.3,1),5085768,0,.7],[wi(1,1),7189070,1.1,.5],[wi(.3),16740241,.3,1.9,.5],[wi(.26),16765788,1.3,1.4,.3],[wi(.26),16740241,-.6,1.5,-.6]]),oe([[new Vn(1.4),13218956,0,.4],[new Vn(.8),14469538,1.4,.1]])]},city:()=>[oe([[Dt(1.8,.8,1.8),5857656,0,.4],[Kt(.16,.2,2.4,6),5522236,0,1.9],[wi(1.35,1),4164188,0,3.8],[wi(.9,1),5217644,.8,4.5]]),oe([[Kt(.12,.16,6,6),3817560,0,3],[Dt(.5,3.2,1.5),1448492,0,5.2]]),oe([[Dt(3.2,1.1,1.3),5660280,0,.5],[Dt(3.4,.2,1.5),8094882,0,1.1]]),Ji([[Dt(.6,2.7,.12),16727972,0,5.2,.55],[Dt(.6,2.7,.12),3135743,0,5.2,-.55],[Dt(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[oe([[Kt(.26,.42,2.8,6),5980216,0,1.4],[wi(1.9,1),15967936,0,3.9],[wi(1.4,1),16368597,1.4,4.3,.4],[wi(1.35,1),15239854,-1.4,3.6,-.3],[wi(1.1,1),16504803,.1,5.2,-.5]]),oe([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[Kt(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[ke(.55,1.5,4),9420894,t*1.2,i,e],[ke(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),oe([[Dt(1,.3,1),10133664,0,.15],[Kt(.2,.26,1.1,6),9080976,0,.8],[Dt(.8,.16,.8),10133664,0,1.4],[Dt(.14,.5,.14),9080976,.27,1.7,.27],[Dt(.14,.5,.14),9080976,-.27,1.7,.27],[Dt(.14,.5,.14),9080976,.27,1.7,-.27],[Dt(.14,.5,.14),9080976,-.27,1.7,-.27],[ke(.85,.5,4),8225924,0,2.2]]),null,Ji([[Dt(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[oe([[Kt(.16,.4,4.6,6),2826790,0,2.3],[Kt(.07,.14,2,5),3484206,.75,3.5,0,-.9],[Kt(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[Kt(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),oe([[Kt(.85,.95,4.6,6),4866896,0,2.3],[Kt(.75,.85,3.3,6),3946050,1.35,1.6,.4],[Kt(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[Kt(.65,.75,1.6,6),4537930,.4,.8,1.4]]),oe([[new Vn(1.5),3813432,0,.5],[new Vn(.75),4865092,1.6,.2]]),null,Ji([[Zs(2.5,.14),16734740,.3,.02],[Zs(1.5,.2),16752688,.5,.03]])],moon:()=>[oe([[new Vn(1.7),9277854,0,.7],[new Vn(1.05),10725299,1.9,.35,.5],[new Vn(.7),7633030,-1.5,.25,.9]]),oe([[ke(.7,3.4,5),5925532,0,1.6],[ke(.5,2.3,5),7044272,.8,1,.3,-.35],[ke(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new Vn(.9),7633030,0,.1,.6]]),oe([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[ke(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[Zs(2.6,.1),5001310,0,.12]]),Ji([[ke(.3,1.45,5),8381439,0,2.62],[ke(.2,.9,5),12033023,1.16,1.95,.3,-.35],[ke(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[oe([[Kt(.34,.75,6.4,7),6967094,0,3.2],[ke(1,1.3,5),5915184,.4,.5,.3],[Zs(3.4,1),2323514,0,6.6],[Zs(2.6,.9),3117128,.7,7.6,.4],[Zs(1.7,.8),5615694,-.4,8.5,-.3],[Kt(.05,.05,3,4),5216828,2.2,5,.6],[Kt(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[Kt(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),oe([[Kt(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[kx(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[ke(.24,.9,5),16734794,0,2.7]]),oe([[Dt(1.5,1.1,1.5),10132614,0,.5],[Kt(.55,.62,2.6,8),11184527,.1,2.2],[Dt(1.4,.4,1.4),9145976,.1,3.6],[Dt(1.1,.8,.9),9145976,1.8,.3,.5,.3],[Zs(.95,.2),6266954,.1,3.82],[Zs(.8,.16),6266954,1.8,.72,.5]])]},lf={woods:()=>({solid:oe([[Kt(2.1,3.3,13,8),15327954,0,6.5],[Kt(2.5,2.5,.5,8),8016440,0,12.8],[ke(2.6,3,8),10829871,0,14.6],[Dt(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Dt(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Dt(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:oe([[Kt(3.4,5,10,8),11031866,0,5],[Kt(2.2,3,6,8),12875082,0,13],[new Vn(4.2),11558975,.4,19],[Kt(4.6,6,8,9),12083778,11,4,-3],[Kt(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:oe([[Dt(9,4,7),8015412,0,2],[Dt(9.2,.5,7.2),6109734,0,4.1],[Jw(10.4,3.6,8.6),15922943,0,4.3],[Dt(1.1,3.4,1.1),7171964,2.8,7,-1],[Dt(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:Ji([[Dt(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Dt(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:oe([[Kt(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[Kt(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[Kt(2.3,2.3,.4,12),3095116,0,18.4],[ke(1.7,1.7,12),13184820,0,21.4]]),glow:Ji([[Kt(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:oe([[new Dn(13,.35,6,40),8423592,0,17],[Dt(1,19,1),5857656,-4,8.6,1.6,-.42],[Dt(1,19,1),5857656,4,8.6,1.6,.42],[Dt(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Dt(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:Ji([[new Dn(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Dt(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:oe([[Dt(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Dt(t,2.4,t),n%2?15852752:15325376,0,e],[ke(t*1.06,1.3,4),4020840,0,e+1.75],[Dt(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[Kt(.1,.16,3,5),14066748,0,18]]),glow:Ji([0,1,2,3].map(n=>[Dt(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:oe([[ke(4.6,22,6),3090224,0,10.5],[ke(3.4,14,6),3879484,5.6,6.6,1.5],[ke(2.8,10,6),2761258,-4.6,4.6,2]]),glow:Ji([[Zs(7.4,.3),16734740,.6,.1,.6],[Dt(.34,7,.3),16742946,.7,5,3.05,.12],[Dt(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:oe([[new Ln(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[Kt(6.3,6.6,1.2,14),9146790,0,.4],[new Ln(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[Kt(3.8,4,1,12),9146790,9.4,.3,1.5],[Kt(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new Ln(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[Kt(3,3.2,.9,12),9146790,-8.6,.3,2],[Kt(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[Kt(.18,.34,15,6),10133942,-3,7.5,-6.5],[Dt(2.6,.16,.16),10133942,-3,11.5,-6.5],[Kt(.25,.35,5,6),10133942,12.6,2.5,-5],[Kt(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:Ji([...[-2,-1,0,1,2].map(n=>[Dt(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Dt(1.5,.7,.3),8381439,9.4,1.8,4.9],[Dt(1.2,.6,.3),8381439,-8.6,1.6,4.6],[wi(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:oe([...[0,1,2,3,4].map(n=>[Dt(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Dt(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Dt(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Dt(4.6,3.4,4.2),10132614,0,16.6],[Dt(5.4,.7,5),11907993,0,18.6],[Dt(1.6,2.4,.3),3095092,0,16.2,2.1],[Kt(.5,.7,1.6,7),9145976,-4.6,.9,12],[Kt(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:Ji([[ke(.5,1.3,6),16752688,-4.6,2.3,12],[ke(.5,1.3,6),16752688,4.6,2.3,12],[Dt(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},Hx=()=>oe([[Dt(1.6,.7,4.6),16250094,0,.3],[Dt(1.7,.2,4.7),3108804,0,.62],[Kt(.07,.09,6.4,5),9071176,0,3.8,.3],[Kw(),16777215,0,1]]);function Gx(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=pn(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new ss(n);r.wrapS=r.wrapT=mr,r.colorSpace=wn;let o=Object.assign(new ii({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let d=new Mn(l,c+24,h),f=d.attributes.uv,u=d.attributes.normal;for(let _=0;_<f.count;_++)f.setXY(_,u.getY(_)?.01:f.getX(_)*l/16,u.getY(_)?.01:f.getY(_)*(c+24)/32);d.translate(0,c/2-12,0);let m=_=>Ji([[Dt(l+.5,.35,.3),_,0,c-.6,h/2+.1],[Dt(l+.5,.35,.3),_,0,c-.6,-h/2-.1],[Dt(.3,.35,h+.5),_,l/2+.1,c-.6],[Dt(.3,.35,h+.5),_,-l/2-.1,c-.6],[Dt(.4,c*.55,.4),_,l/2+.05,c*.7,h/2+.05]]);return{geo:d,material:o,frames:[16727972,3135743,16763210].map(m)}})}var de=8,cn=2,ma=$,Hp=200,Xn=(n,t)=>n.bank*Rt(t,-de-1,de+1),Vx=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function jw(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=pn(7),s=o=>(o+de)/(de*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let d=0;d<5;d++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new ss(t);return r.wrapS=r.wrapT=mr,r.colorSpace=wn,r}var Js=jw(),no=new Si({color:14673132,metalness:.8,roughness:.38,side:Ue}),kn=new ii({vertexColors:!0,flatShading:!0}),Gp=new Re({color:new Et(16767392).multiplyScalar(2.4)});function Vp(n,t){let e=new Le,i=_=>Object.assign(_,{userData:{own:!0}}),s=new Ln(760,32,40),r=[],o=new Et,[a,l,c]=n.sky.map(_=>new Et(_)),h=s.attributes.position;for(let _=0;_<h.count;_++){let g=h.getY(_);g<110?o.lerpColors(c,l,Rt(g/110,0,1)):o.lerpColors(l,a,Rt((g-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Zt(r,3)),e.add(new se(s,i(new Re({vertexColors:!0,side:Nn,fog:!1,depthWrite:!1,toneMapped:!0}))));let d=new ma(190,115,600),f=new qi(i(new Di({map:Ys(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.stars?.3:.75,blending:si,depthWrite:!1})));f.position.copy(d),f.scale.set(n.clear?170:420,n.clear?170:300,1),e.add(f);let u=new se(new yr(30,32),i(new Re({color:new Et(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));u.position.copy(d),u.lookAt(0,0,0),n.storm||e.add(u);for(let _=0;_<(n.clear?0:12);_++){let g=_/12*Math.PI*2+t()*.3,x=560,v=90+t()*150,E=new qi(i(new Di({map:Ys(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));E.position.set(Math.sin(g)*x,v,Math.cos(g)*x),E.scale.set(160+t()*180,18+t()*30,1),e.add(E)}if(n.stars){let _=[];for(let v=0;v<260;v++){let E=t()*Math.PI*2,y=.25+t()*1.2,w=740;_.push(Math.sin(E)*Math.cos(y)*w,Math.sin(y)*w,Math.cos(E)*Math.cos(y)*w)}let g=new ve;g.setAttribute("position",new Zt(_,3));let x=new _r(g,i(new zs({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let _=document.createElement("canvas");_.width=_.height=256;let g=_.getContext("2d"),x=pn(5);g.beginPath(),g.arc(128,128,120,0,7),g.clip(),g.fillStyle="#2a6fd0",g.fillRect(0,0,256,256);for(let w=0;w<9;w++){g.fillStyle=w%3?"#4fa564":"#c2a765",g.beginPath();let M=x()*256,p=x()*256;for(let b=0;b<9;b++){let D=b/9*6.283,R=14+x()*32;g.lineTo(M+Math.cos(D)*R*1.3,p+Math.sin(D)*R)}g.fill()}g.strokeStyle="rgba(255,255,255,.75)",g.lineCap="round";for(let w=0;w<16;w++){g.lineWidth=3+x()*8;let M=x()*256,p=x()*256;g.beginPath(),g.moveTo(M,p),g.quadraticCurveTo(M+24,p-10,M+30+x()*44,p+4),g.stroke()}let v=g.createRadialGradient(168,96,30,128,128,128);v.addColorStop(0,"rgba(4,6,16,0)"),v.addColorStop(.62,"rgba(4,6,16,.18)"),v.addColorStop(1,"rgba(4,6,16,.94)"),g.fillStyle=v,g.fillRect(0,0,256,256);let E=new ss(_);E.colorSpace=wn;let y=new qi(Object.assign(new Di({map:E,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[E]}}));y.position.set(-190,205,610),y.scale.setScalar(150),e.add(y)}if(n.peak){let{x:_,r:g,h:x,color:v,top:E,glow:y}=n.peak,w=.72,M=R=>new Et(R).lerp(c,y?.14:.32),p=(R,N,G,A,I,z=1)=>{let q=new se(new Jn(N,R,A-G,18,1,!0),i(new Re({color:y&&z>1?new Et(I).multiplyScalar(z):M(I),fog:!1})));q.position.set(_,(G+A)/2-45,590),e.add(q)},b=y?26:8,D=R=>g+(b-g)*(1-(1-R)**1.7);for(let R=0;R<6;R++)p(D(R/6),D((R+1)/6),x*R/6,x*(R+1)/6,!y&&(R+1)/6>w?E:v);if(y){p(b-1,b-5,x-1,x+3,E,2.4);let R=new qi(i(new Di({map:Ys(),color:E,fog:!1,transparent:!0,opacity:.55,blending:si,depthWrite:!1})));R.position.set(_,x-30,560),R.scale.set(230,170,1),e.add(R)}}function m(_,g,x,v){let E=[],y=[],w=[],M=[],b=(A,I,z,q)=>{E.push(Math.sin(A)*z,I,Math.cos(A)*z),y.push(q.r,q.g,q.b)};for(let A=0;A<84;A++){let I=A/84*Math.PI*2,z=I+Math.PI*2/84*(.7+t()*.3),q=g*(.3+t()**2*.7)-25;b(I,-70,_,v),b(z,-70,_,v),b(z,q,_,x),b(I,-70,_,v),b(z,q,_,x),b(I,q,_,x);for(let F=0;F<9;F++){let H=I+(z-I)*(.12+t()*.76),U=-20+t()*(q+14);if(U>q-5)continue;w.push(Math.sin(H)*(_-3),U,Math.cos(H)*(_-3));let X=new Et(t()<.7?16765066:t()<.5?8378623:16748496);M.push(X.r,X.g,X.b)}}let D=new ve;D.setAttribute("position",new Zt(E,3)),D.setAttribute("color",new Zt(y,3));let R=new se(D,i(new Re({vertexColors:!0,fog:!1,side:Ue})));R.frustumCulled=!1,e.add(R);let N=new ve;N.setAttribute("position",new Zt(w,3)),N.setAttribute("color",new Zt(M,3));let G=new _r(N,i(new zs({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));G.frustumCulled=!1,e.add(G)}return n.hills.forEach((_,g)=>{let x=660-g*55,v=96,E=[],y=[],w=new Et(_).lerp(c,[.5,.28,.08][g]),M=n.patchName==="ice"?new Et(16180978).lerp(c,[.35,.2,.05][g]):null,p=(n.tall||[150,100,55])[g],b=[];if(n.skyline)return m(x,p,w,w.clone().lerp(c,.3));for(let N=0;N<v;N++)b.push((N%2?.35+t()*.3:.65+t()*.35)*p*(.75+.25*Math.sin(N*.37+g*2)));for(let N=0;N<v;N++){let G=N/v*Math.PI*2,A=(N+1)/v*Math.PI*2,I=b[N],z=b[(N+1)%v],q=(L,J)=>[Math.sin(L)*x,J,Math.cos(L)*x],F=(L,J)=>L.forEach((nt,Z)=>{E.push(...nt),y.push(J[Z].r,J[Z].g,J[Z].b)}),H=w.clone().lerp(c,.35);F([q(G,-70),q(A,-70),q(A,z-25)],[H,H,w]),F([q(G,-70),q(A,z-25),q(G,I-25)],[H,w,w]);let U=b[(N+v-1)%v],X=A-G;if(M&&I>p*.62&&I>=U&&I>=z){let L=(J,nt)=>[Math.sin(J)*(x-2),nt,Math.cos(J)*(x-2)];F([L(G,I-25),L(G-X*.55,I+(U-I)*.55-25),L(G+X*.55,I+(z-I)*.55-25)],[M,M,M])}}let D=new ve;D.setAttribute("position",new Zt(E,3)),D.setAttribute("color",new Zt(y,3));let R=new se(D,i(new Re({vertexColors:!0,fog:!1,side:Ue})));R.frustumCulled=!1,e.add(R)}),e}function Qw(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([Gp,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new $;for(let h of i){let d=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();d.deleteAttribute("uv"),d.applyMatrix4(h.matrixWorld);let f=h.material.color,u=d.attributes.position.count,m=new Float32Array(u*3);for(let g=0;g<u;g++)m.set([f.r,f.g,f.b],g*3);d.setAttribute("color",new Ye(m,3));let _=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(_)||a.set(_,[]),a.get(_).push(d),h.geometry.dispose(),h.removeFromParent()}for(let[h,d]of a){let f=new se(Rr(d),kn);f.castShadow=!0,h.add(f),d.forEach(u=>u.dispose())}let c=new Map;for(let h of r){let d=t(l.setFromMatrixPosition(h.matrixWorld).z),f=d.id+"|"+h.material.id;c.has(f)||c.set(f,{into:d,material:h.material,list:[]}),c.get(f).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:d,list:f}of c.values())h.add(new se(Rr(f),d)),f.forEach(u=>u.dispose())}function Wp(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==Js&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function Wx(n,t){let e=[new ma(0,0,-60),new ma(0,0,0),new ma(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Rt(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Rt(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}var Xx=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},$x=391;function qx(n){let{base:t,layout:e,mirror:i}=nc(n),s=pn(Bn(t));for(let r=0;r<$x;r++)s();return Xx(Wx(s,zp(e)),i)}function Yx(n,t,e){Wp(n,e);let i=new Le,s=new Le;i.add(s),n.add(i);let r=new Map,o=(T,B=i)=>{let W=(B===s?"x":"w")+Math.floor(T/Hp);if(!r.has(W)){let Y=new Le;Y.userData.z=(Math.floor(T/Hp)+.5)*Hp,B.add(Y),r.set(W,Y)}return r.get(W)},{name:a,place:l,layout:c,old:h,mirror:d,storm:f,base:u}=nc(t),m=f?eo(l):Ze[l],_=zp(c),g=pn(Bn(u)),x=pn(Bn(u+"scenery")),v=pn(Bn(u+"features"));for(let T=0;T<$x;T++)g();let E=Vp(m,x);n.add(E),n.fog=new Gr(m.fog,m.haze||.0023);let y=Xx(Wx(g,_),d),w=new ea(y,!1,"centripetal"),M=Math.floor(w.getLength()/cn),p=[];for(let T=0;T<=M;T++){let B=T/M,W=w.getPointAt(B),Y=w.getTangentAt(B).setY(0).normalize();p.push({pos:W,t:Y,r:new ma(Y.z,0,-Y.x),patch:!1,lift:0,curve:0,bank:0})}for(let T=3;T<M-3;T++)p[T].curve=De(Math.atan2(p[T-3].t.x,p[T-3].t.z),Math.atan2(p[T+3].t.x,p[T+3].t.z))/(6*cn);let b=24,D=M-40,R=D-b,N=T=>Math.floor(b+R*T);for(let T=0;T<6&&!_.plain;T++){let B=N(.08+T*.15+g()*.05);for(let W=B;W<B+30;W++)p[W]&&(p[W].patch=!0)}for(let T=0;T<_.ramps;T++){let B=N(.14+T*.9/_.ramps+g()*.03);for(let W=0;W<8;W++)p[B+W].lift=2.6*(W+1)/8}p.forEach(T=>T.y=T.pos.y+T.lift);let G=[1,2,3,4].map(T=>N(T/5)+10),A=[];for(let T=0;T<60&&!h&&A.length<_.tunnels;T++){let B=N(.07+v()*.8),W=B+34+Math.floor(v()*26);if(!(W>D-40||G.some(Y=>Y>B-10&&Y<W+10)||A.some(Y=>B<Y.b+70&&W>Y.a-70))&&!p.slice(B-14,W+20).some(Y=>Y.lift||Math.abs(Y.curve)>.02)){A.push({a:B,b:W});for(let Y=B;Y<=W;Y++)p[Y].tunnel=!0}}let I=(T,B=0)=>A.some(W=>T>W.a-B&&T<W.b+B),z=[];if(m.river)for(let T=0;T<4;T++){let B=N(.03+T*.24+v()*.05);z.push({from:B,to:Math.min(M-4,B+70+Math.floor(v()*70)),side:v()<.5?1:-1})}let q=(T,B,W)=>W>12&&W<24&&z.some(Y=>Y.side===B&&T>Y.from-3&&T<Y.to+3),F=(T,B)=>T.map((W,Y)=>{let tt=0,rt=0;for(let St=Math.max(0,Y-B);St<=Math.min(M,Y+B);St++)tt+=T[St],rt++;return tt/rt}),H=F(p.map(T=>T.curve),8).map((T,B)=>p.slice(Math.max(0,B-6),B+12).some(W=>W.lift)||B<b+10?0:Rt(-T*6.5,-.12,.12));F(H,5).forEach((T,B)=>p[B].bank=T);let U=(T,B,W,Y,tt,rt,St,ft=!0,Ht=0,Gt=M)=>{let Ft=[],pe=[],sn=[],Sn=new Et,cr=St===Js;for(let ge=Ht;ge<Gt;ge++){let rn=p[ge],Ve=p[ge+1],xn=(Hn,ps,Ds)=>[Hn.pos.x+Hn.r.x*ps,(rt&&!(Ve.lift<rn.lift)?Hn.y:Hn.pos.y)+Xn(Hn,ps)+Ds,Hn.pos.z+Hn.r.z*ps],_n=[xn(rn,T,W),xn(rn,B,Y),xn(Ve,B,Y),xn(rn,T,W),xn(Ve,B,Y),xn(Ve,T,W)];Sn.set(tt(ge));for(let Hn of _n)Ft.push(...Hn),pe.push(Sn.r,Sn.g,Sn.b);let In=ge*cn/(de*2),Ri=(ge+1)*cn/(de*2);sn.push(0,In,1,In,1,Ri,0,In,1,Ri,0,Ri)}let Gi=new ve;Gi.setAttribute("position",new Zt(Ft,3)),Gi.setAttribute("color",new Zt(pe,3)),Gi.setAttribute("uv",new Zt(sn,2)),Gi.computeVertexNormals();let ye=new se(Gi,St?.isMaterial?St:Object.assign(new ii({vertexColors:!0,side:Ue,map:cr?Js:null}),{userData:{own:!cr}}));cr&&(ye.material.userData.own=!0),ye.receiveShadow=ft,ye.frustumCulled=!1,i.add(ye)},X=m.storm==="rain"?Object.assign(new Si({vertexColors:!0,side:Ue,map:Js,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,L=T=>X?new Et(T).multiplyScalar(.62):T;U(de,-de,0,0,T=>L(p[T].lift?4033535:p[T].patch?m.patch:m.road),!0,X||Js),U(.16,-.16,.03,.03,T=>T%6<3&&!p[T].patch&&!p[T].lift?16774872:p[T].patch?m.patch:m.road,!0);for(let T of[-1,1]){let B=(Y,tt,rt,St,ft,Ht=!0)=>T>0?U(tt,Y,St,rt,ft,Ht):U(-Y,-tt,rt,St,ft,Ht);B(de-.5,de-.2,.035,.035,Y=>p[Y].patch?m.patch:15922423);let W=Y=>Y%2?16250094:14689836;B(de-.05,de+.2,.02,.18,W),B(de+.2,de+.62,.18,.18,W),B(de+.62,de+.82,.18,0,W),B(de+.82,de+1.3,-.02,-.02,()=>3948359),B(de+1.3,26,-.05,-3,()=>m.ground,!1),B(26,80,-3,-28,()=>m.ground,!1),B(80,130,-28,-52,()=>m.ground,!1);for(let[Y,tt]of[[.42,.62],[.74,.94]])U(T*(de+.98),T*(de+.98),Y,tt,()=>16777215,!0,no,!1)}let J=m.sea&&Object.assign(new qr({color:m.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),nt=new se(new bi(6e3,6e3),J||of(m.ground));nt.rotation.x=-Math.PI/2,nt.position.set(0,m.sea?m.sea.y:-58,1200),nt.userData.keep=!0,i.add(nt);let Z=T=>Object.assign(new Re({color:new Et(m.river.color).multiplyScalar(m.river.glow*T),side:Ue}),{userData:{own:!0}});for(let{from:T,to:B,side:W}of z){let Y=tt=>-.05-(tt-de-1.3)/16.7*2.95;U(W*14.5,W*21.5,Y(14.5)+.06,Y(21.5)+.06,()=>16777215,!1,Z(.55),!1,T,B),U(W*16,W*20,Y(16)+.1,Y(20)+.1,()=>16777215,!1,Z(1),!1,T,B)}for(let{a:T,b:B}of A){for(let ye of[-1,1])U(ye*(de+.8),ye*10.6,.01,.01,()=>4870504,!1,null,!0,T,B);let W=12,Y=[],tt=[],rt=new Et,St=(ye,ge,rn,Ve,xn,_n=0)=>{let In=p[ye],Ri=ge/W*Math.PI,Hn=Math.cos(Ri)*(rn+_n),ps=In.pos.y+xn+Math.sin(Ri)*(Ve+_n);return[In.pos.x+In.r.x*Hn,ps,In.pos.z+In.r.z*Hn]},ft=(ye,ge,rn,Ve,xn)=>{Y.push(...ye,...ge,...rn,...ye,...rn,...Ve),rt.set(xn);for(let _n=0;_n<6;_n++)tt.push(rt.r,rt.g,rt.b)},Ht=Array.from({length:B-T+3},()=>Array.from({length:W+1},()=>v()*2.6)),Gt=new Et(m.ground).multiplyScalar(m.dim?1.25:.82),Ft=Gt.clone().multiplyScalar(.86);for(let ye=T;ye<B;ye+=2)for(let ge=0;ge<W;ge++){let rn=Math.min(B,ye+2),Ve=ye-T,xn=rn-T;ft(St(ye,ge,10.4,9.5,-1.2),St(ye,ge+1,10.4,9.5,-1.2),St(rn,ge+1,10.4,9.5,-1.2),St(rn,ge,10.4,9.5,-1.2),Ve/2%6<1?9147832:5857919),ft(St(ye,ge,16,14.5,-4,Ht[Ve][ge]),St(ye,ge+1,16,14.5,-4,Ht[Ve][ge+1]),St(rn,ge+1,16,14.5,-4,Ht[xn][ge+1]),St(rn,ge,16,14.5,-4,Ht[xn][ge]),(Ve/2+ge)%2?Gt:Ft)}for(let ye of[T,B])for(let ge=0;ge<W;ge++)ft(St(ye,ge,10.4,9.5,-1.2),St(ye,ge+1,10.4,9.5,-1.2),St(ye,ge+1,16,14.5,-4,Ht[ye-T][ge+1]),St(ye,ge,16,14.5,-4,Ht[ye-T][ge]),4870248);let pe=new ve;pe.setAttribute("position",new Zt(Y,3)),pe.setAttribute("color",new Zt(tt,3)),pe.computeVertexNormals();let sn=new se(pe,Object.assign(new ii({vertexColors:!0,side:Ue}),{userData:{own:!0}}));sn.castShadow=!0,i.add(sn);let Sn=[],cr=(ye,ge,rn,Ve,xn)=>{let _n=(Ds,md)=>St(Ds,md,xn,xn-.9,-1.2),In=_n(ye,ge),Ri=_n(ye,Ve),Hn=_n(rn,Ve),ps=_n(rn,ge);Sn.push(...In,...Ri,...Hn,...In,...Hn,...ps)};for(let ye=T;ye<B;ye+=2)for(let[ge,rn]of[[2.6,2.7],[W-2.7,W-2.6]])cr(ye,ge,Math.min(B,ye+2),rn,10.25);for(let ye of[T,B]){let ge=p[ye],rn=ye===T?-.08:.08;for(let Ve=0;Ve<W;Ve++){let xn=In=>(In[0]+=ge.t.x*rn,In[2]+=ge.t.z*rn,In),_n=[St(ye,Ve,10.4,9.5,-1.2),St(ye,Ve+1,10.4,9.5,-1.2),St(ye,Ve+1,10.8,9.9,-1.2),St(ye,Ve,10.8,9.9,-1.2)].map(xn);Sn.push(..._n[0],..._n[1],..._n[2],..._n[0],..._n[2],..._n[3])}}let Gi=new ve;Gi.setAttribute("position",new Zt(Sn,3)),i.add(new se(Gi,Object.assign(new Re({color:new Et(l==="city"?3135743:16763274).multiplyScalar(1.7),side:Ue}),{userData:{own:!0}})))}let dt=new tn,lt=(T,B,W,{parent:Y=i,shadow:tt=!1}={})=>{let rt=new Map;for(let St of W){let ft=o(St.v.z,Y);rt.has(ft)||rt.set(ft,[]),rt.get(ft).push(St)}for(let[St,ft]of rt){let Ht=new Ni(T,B,ft.length);ft.forEach((Gt,Ft)=>{dt.position.copy(Gt.v),dt.rotation.set(0,Gt.rot||0,0),dt.scale.setScalar(Gt.sc||1),dt.updateMatrix(),Ht.setMatrixAt(Ft,dt.matrix)}),Ht.castShadow=tt,Ht.computeBoundingSphere(),St.add(Ht)}},At=(T,B,W)=>T.pos.y+Xn(T,W*Math.min(B,de+1))-(B<26?.05+(B-de-1.3)/16.7*2.95:B<80?3+(B-26)/54*25:28+(B-80)/50*24),pt=(T,B=de+5)=>p.every((W,Y)=>Y%4||(W.pos.x-T.x)**2+(W.pos.z-T.z)**2>(W.tunnel?Math.max(B,21):B)**2),bt=T=>!m.sea||T.y>m.sea.y+1.5,Qt=[];for(let T=0;T<M;T+=3)for(let B of[-1,1]){if(g()<.25)continue;let W=13+g()*40,Y=p[T],tt=Y.pos.clone().addScaledVector(Y.r,B*W);if(!pt(tt))continue;tt.y=At(Y,W,B);let rt={v:tt,sc:.7+g()*.8,rot:g()*7};bt(tt)&&!q(T,B,W)&&Qt.push(rt)}let[qt,ne,_e,ht,Ct]=af[l](),Tt=Qt.filter((T,B)=>B%5);lt(qt,kn,Tt.filter((T,B)=>B%3),{shadow:!0}),lt(ne,kn,Tt.filter((T,B)=>!(B%3)),{shadow:!0}),lt(_e,kn,Qt.filter((T,B)=>!(B%5))),ht&&lt(ht,Rs,Tt.filter((T,B)=>!(B%3))),Ct&&lt(Ct,Rs,Qt.filter((T,B)=>!(B%5)));let Vt=[];for(let T=0;T<M;T+=2)for(let B of[-1,1]){let W=34+x()*60,Y=p[T],tt=Y.pos.clone().addScaledVector(Y.r,B*W).addScaledVector(Y.t,x()*4);if(!pt(tt))continue;tt.y=At(Y,W,B);let rt={v:tt,sc:.9+x()*1.1,rot:x()*7};bt(tt)&&!m.towers&&Vt.push(rt)}if(lt(qt,kn,Vt.filter((T,B)=>B%3),{parent:s}),lt(ne,kn,Vt.filter((T,B)=>!(B%3)),{parent:s}),ht&&lt(ht,Rs,Vt.filter((T,B)=>!(B%3)),{parent:s}),m.towers){let T=[[],[],[]],B=Y=>Math.min(...p.map((tt,rt)=>rt%3?1/0:Math.hypot(tt.pos.x-Y.x,tt.pos.z-Y.z))),W=[];for(let Y=4;Y<M;Y+=9)for(let tt of[-1,1])for(let rt of[25,48,72]){let St=p[Y],ft=rt+v()*9,Ht=St.pos.clone().addScaledVector(St.r,tt*ft);if(v()<.12||B(Ht)<21||W.some(Ft=>(Ft.x-Ht.x)**2+(Ft.z-Ht.z)**2<400))continue;Ht.y=At(St,ft,tt),W.push(Ht);let Gt=rt===25?v()<.75?0:1:Math.floor(v()*3);T[Gt].push({v:Ht,rot:Math.atan2(St.t.x,St.t.z),tone:Math.floor(v()*3),far:rt>60})}Gx().forEach(({geo:Y,material:tt,frames:rt},St)=>{lt(Y,tt,T[St].filter(ft=>!ft.far)),lt(Y,tt,T[St].filter(ft=>ft.far),{parent:s}),rt.forEach((ft,Ht)=>lt(ft,Rs,T[St].filter(Gt=>Gt.tone===Ht)))})}let Pt=lf[l](),Q=[];for(let T=0;T<24&&Q.length<3;T++){let B=N(.06+T%3*.3+v()*.24),W=v()<.5?1:-1,Y=p[B],tt=Pt.off+v()*6,rt=Y.pos.clone().addScaledVector(Y.r,W*tt);rt.y=At(Y,tt,W)-.6,!(!pt(rt,Pt.off-12)||!bt(rt)||Q.some(St=>St.v.distanceTo(rt)<250))&&Q.push({v:rt,rot:Math.atan2(-Y.r.x*W,-Y.r.z*W),sc:Pt.grow||1})}if(lt(Pt.solid,kn,Q,{shadow:!0}),Pt.glow&&lt(Pt.glow,Rs,Q),m.sea){let T=[];for(let B=10;B<M;B+=26)for(let W of[-1,1]){let Y=p[B],tt=Y.pos.clone().addScaledVector(Y.r,W*(105+v()*90));tt.y=m.sea.y;let rt={v:tt,rot:v()*7,sc:1.2+v()*1.4};pt(tt,95)&&T.push(rt)}lt(Hx(),kn,T)}let it=[];for(let T=0;T<M;T+=2)for(let B of[-1,1]){let W=de+2.4+x()*5,Y=p[T],tt=Y.pos.clone().addScaledVector(Y.r,B*W).addScaledVector(Y.t,x()*4);tt.y=At(Y,W,B);let rt={v:tt,sc:.22+x()*.3,rot:x()*7};!I(T,3)&&!q(T,B,W)&&it.push(rt)}lt(oe([[ke(.9,1.6,5),m.tuft[0],0,.7],[ke(.7,1.1,5),m.tuft[1],.7,.5]]),kn,it,{parent:s});let ot=[],vt=[],It=[];for(let T=8;T<M-4;T+=15){if(I(T,2))continue;let B=p[T],W=T/15%2<1?1:-1,Y=Math.atan2(B.t.x,B.t.z)+(W>0?0:Math.PI),tt=B.pos.clone().addScaledVector(B.r,W*(de+2.1));tt.y=B.y-B.lift+Xn(B,W*(de+1))-.1,ot.push([T,W,3]),vt.push({v:tt,rot:Y}),It.push({v:tt.clone().addScaledVector(B.r,-W*1.7).add(new ma(0,6.35,0)),rot:Y})}lt(oe([[Kt(.1,.16,6.5,6),4870236,0,3.25],[Dt(1.9,.1,.1),4870236,-.9,6.5],[Dt(.66,.12,.36),2895928,-1.7,6.46]]),kn,vt),lt(Dt(.5,.07,.26),Gp,It);let V=[];for(let T=0;T<=M;T+=2)for(let B of[-1,1]){let W=p[T],Y=W.pos.clone().addScaledVector(W.r,B*(de+1.04));Y.y=(T&&p[T-1].lift>W.lift?W.pos.y:W.y)+Xn(W,B*(de+1))+.42,V.push({v:Y,rot:Math.atan2(W.t.x,W.t.z)})}lt(Dt(.12,1.06,.16),of(5660009),V);let wt=Ox(),Ot=(T,B,W,Y=7.6)=>{let tt=p[T],rt=new Le,St=de+1.7;ot.push([T,1,3],[T,-1,3]);for(let Ht of[-St,St])oi(.55,Y+3,.55,5857648,Ht,(Y-3)/2,0,rt),oi(1.2,.5,1.2,2764600,Ht,.1,0,rt);for(let Ht of[Y-.2,Y+2.1])oi(St*2+.55,.22,.3,5857648,0,Ht,.12,rt);for(let Ht=-St+1.2;Ht<St-1;Ht+=2.4){let Gt=oi(.12,2.6,.12,7634317,Ht,Y+.95,.2,rt);Gt.rotation.z=Math.round(Ht/2.4)%2?.75:-.75}let ft=wt.sign(B,de*2-1,2.1,"#11141d","#ffffff");ft.position.set(0,Y+.95,-.14),ft.rotation.y=Math.PI,rt.add(ft),oi(de*2-.7,.22,.12,W,0,Y+2,-.14,rt),oi(de*2-.7,.22,.12,W,0,Y-.1,-.14,rt);for(let Ht of[-6,-2,2,6]){let Gt=new se(new Mn(.5,.14,.2),Gp);Gt.position.set(Ht,Y-.38,-.1),rt.add(Gt)}rt.position.set(tt.pos.x,tt.y,tt.pos.z),rt.lookAt(rt.position.clone().add(tt.t)),i.add(rt)};for(let T=150,B=0;T<M-60;T+=190,B++){if(p[T].lift||I(T,8)||G.some(tt=>Math.abs(tt-T)<30))continue;let[W,Y]=Vx[B%Vx.length];Ot(T,W,Y)}let Yt=[],ut=[b+6,b+20,D-20,D-6];for(let T of ut)for(let B of[-1,1]){let W=p[T],Y=new Le;ot.push([T,B,8]);for(let rt=0;rt<5;rt++)oi(1.7,1+rt*.8,14,rt%2?10134453:8555680,B*rt*1.7,(1+rt*.8)/2,0,Y);for(let rt of[-7,0,7])oi(.22,9,.22,5857648,B*8.2,4.5,rt,Y);let tt=oi(7.6,.24,15,T<b+14?4033535:15025467,B*5,9,0,Y);tt.rotation.z=B*.12,Y.position.copy(W.pos).addScaledVector(W.r,B*(de+3.6)),Y.position.y-=1,Y.rotation.y=Math.atan2(W.t.x,W.t.z),i.add(Y);for(let rt=0;rt<3;rt++)for(let St=-6;St<=6;St+=1.5){let ft=W.pos.clone().addScaledVector(W.r,B*(de+3.6+rt*2)).addScaledVector(W.t,St+g()*.5);ft.y=W.pos.y+1+rt,Yt.push({v:ft,sc:1,rot:g()*7,row:rt})}}let le=[15025467,4033535,15906852,15922423].map(T=>oe([[Dt(.36,.48,.24),T,0,.24],[new Yi(.15,0),13209446,0,.64]])),Bt=[];for(let T of ut)for(let B of[-1,1])for(let W=0;W<5;W++)for(let Y=-6.6;Y<=6.6;Y+=.8){if(x()<.25)continue;let tt=p[T],rt=tt.pos.clone().addScaledVector(tt.r,B*(de+3.6+W*1.7)).addScaledVector(tt.t,Y);rt.y=tt.pos.y+W*.8,Bt.push({v:rt,rot:Math.atan2(tt.t.x,tt.t.z),shirt:Math.floor(x()*4)})}le.forEach((T,B)=>lt(T,kn,Bt.filter(W=>W.shirt===B),{parent:B<2?i:s}));let jt=[],O=[];for(let T=30;T<M-30;T+=4){let B=p[T];if(Math.abs(B.curve)<.014||I(T,4))continue;let W=B.curve>0?-1:1,Y=B.pos.clone().addScaledVector(B.r,W*(de+2.4));Y.y=B.y+Xn(B,W*(de+1))-.2,jt.push({v:Y}),ot.push([T,W,3]),T%12<4&&O.push({i:T,outside:W})}let C=()=>{let T=new Dn(.55,.24,5,9);return T.rotateX(Math.PI/2),T};lt(oe([[C(),1513759,0,.25],[C(),15264752,0,.72],[C(),1513759,0,1.19]]),kn,jt,{shadow:!0});for(let{i:T,outside:B}of O){let W=p[T],Y=wt.sign(W.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");Y.position.copy(W.pos).addScaledVector(W.r,B*(de+3.3)),Y.position.y+=2.2+Xn(W,B*(de+1)),Y.rotation.y=Math.atan2(W.t.x,W.t.z)+Math.PI,i.add(Y)}let et=[Zi.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let T=55,B=0;T<D-10;T+=85,B++){if(I(T,6))continue;let W=p[T],Y=B%2?1:-1,tt=new Le;oi(.3,4,.3,2764600,-4,2,0,tt),oi(.3,4,.3,2764600,4,2,0,tt);let rt=wt.sign(et[B%et.length],10,2.8);rt.position.set(0,5.2,-.02),rt.rotation.y=Math.PI,tt.add(rt),oi(10.2,3,.1,2764600,0,5.2,.07,tt),tt.position.copy(W.pos).addScaledVector(W.r,Y*(de+7)),tt.position.y-=1.2,tt.lookAt(tt.position.clone().add(W.t)),i.add(tt),ot.push([T,Y,5])}Ot(b,Zi.gameName.toUpperCase(),"#3d8bff"),G.forEach((T,B)=>Ot(T,"CHECKPOINT "+(B+1),"#ff7a1a")),Ot(D,"FINISH","#3d8bff");let Mt=(T,B,W,Y)=>{let tt=p[B];T.position.copy(tt.pos).addScaledVector(tt.r,W),T.position.y=Math.max(tt.y,p[B+2].y)+Xn(tt,W)+Y,T.rotation.order="YXZ",T.rotation.set(0,Math.atan2(tt.t.x,tt.t.z),Math.atan(tt.bank)),i.add(T)},yt=new Mi([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(T=>new _t(...T))),Lt=[],Nt=Object.assign(new Re({color:new Et(3528447).multiplyScalar(2.4),side:Ue}),{userData:{own:!0}});for(let T=0;T<9;T++){let B=N(.05+T*.105+g()*.03),W=p[B];if(W.lift||p[B+6].lift)continue;let Y=Rt(W.curve*260,-4,4),tt=new Le;for(let rt=0;rt<3;rt++){let St=new se(new $r(yt),Nt);St.rotation.x=Math.PI/2,St.position.z=rt*2-2,tt.add(St)}Mt(tt,B,Y,.12),Lt.push({i:B,x:tt.position.x,z:tt.position.z})}let mt=[.65,1.3].flatMap(T=>[0,1,2,3,4,5].map(B=>[Dt(.4,.42,.2),B%2?16250094:14689836,-1+B*.4,T,0])),xt=[-1,1].flatMap(T=>[[Dt(.14,1.55,.14),2764600,T,.78,.14],[Dt(.3,.1,.8),2764600,T,.05,.14],[Dt(.22,.22,.22),16757279,T,1.66,.14]]),Ut=[],Jt=oe([...mt,...xt]);for(let T=0;T<10&&!_.plain;T++){let B=N(.1+T*.088+g()*.02),W=p[B];if(p.slice(B-25,B+8).some(rt=>rt.lift||rt.tunnel)||G.some(rt=>Math.abs(rt-B)<8))continue;let Y=(W.curve>0?-1:W.curve<0||g()<.5?1:-1)*(2.5+g()*3),tt=new se(Jt,kn);tt.castShadow=!0,tt.position.copy(W.pos).addScaledVector(W.r,Y),tt.position.y=W.y+Xn(W,Y),tt.rotation.y=Math.atan2(W.t.x,W.t.z),tt.userData.moving=!0,i.add(tt),Ut.push({i:B,x:tt.position.x,z:tt.position.z,y:tt.position.y,off:Y,mesh:tt})}return wt.paint(),Qw(i,o,[Nt,wt.surface]),{id:t,name:a,layout:c,S:p,n:M,start:b,finish:D,cps:G,pads:Lt,hazards:Ut,tunnels:A,biome:m,biomeName:l,mirror:d,wet:X,beside:ot,world:i,sky:E,extra:s,slices:[...r.values()]}}var cf=[0,45,85,125,165,205],Zx=Math.PI*.75,tT=Math.PI*2.25;function hf(n){let t=1;for(;t<cf.length&&n>=cf[t];)t++;let e=cf[t-1],i=cf[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function Jx(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=hf(o);r+=(h-r)*Math.min(1,l*12);let d=i/2,f=s/2,u=Math.min(i,s)/2-9,m=g=>Zx+(tT-Zx)*g;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(d,f,u+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let g=0;g<30;g++){let x=g/30,v=x<r;t.beginPath(),t.arc(d,f,u,m(x),m(x+.025)),t.lineWidth=9,t.strokeStyle=v?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=v?a?14:6:0,t.stroke()}t.shadowBlur=0;let _=m(r);return t.beginPath(),t.moveTo(d+Math.cos(_)*u*.68,f+Math.sin(_)*u*.68),t.lineTo(d+Math.cos(_)*(u+5),f+Math.sin(_)*(u+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var Xp=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,ic=["","Bronze","Silver","Gold"],eT=["","\u{1F949}","\u{1F948}","\u{1F947}"],uf=3528447,nT=11889663,iT=16761375,$p={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:Xp},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:n=>`${Math.round(n)} km/h`},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>`${Math.round(n)} m`}},sc=(n,t)=>t==null||!t?0:n.medals.filter(e=>$p[n.kind].low?t<=e:t>=e).length;function Kx(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(L,J)=>[Math.sin(L)*J,Math.cos(L)*J],h=(L,J,nt,Z)=>Array.from({length:Z},(dt,lt)=>c(J+(nt-J)*(lt+1)/Z,L)),d=(L,J,nt,Z)=>Array.from({length:Z},(dt,lt)=>c(s[L],J+(nt-J)*(lt+1)/Z));function f(L,J,nt){let Z=[],dt=L;for(let lt=0;lt<nt;lt++){dt+=.2;let At=c(dt,J);for(let pt=0;pt<40;pt++){let[bt,Qt]=c(dt+t.random()*.06,J+(lt%2?1:-1)*(12+t.random()*34));if(r(bt,Qt,9)){At=[bt,Qt];break}}Z.push(At)}return Z}let u=t.trials({arc:h,spoke:d,wild:f,ring:e,S:s,TURN:l}).map((L,J)=>({id:`trial${J}`,kind:"trial",...L}));for(let L of u){let[J,nt]=L.route[0],[Z,dt]=L.from,lt=Math.atan2(J-Z,nt-dt),At=[Z,dt];t:for(let pt=0;pt<60;pt+=4)for(let bt of L.open?[0,6,-6]:[i+4.5,-i-4.5]){let Qt=Z-Math.sin(lt)*pt+Math.cos(lt)*bt,qt=dt-Math.cos(lt)*pt-Math.sin(lt)*bt;if(r(Qt,qt,5)){At=[Qt,qt];break t}}[L.px,L.pz]=At,L.h=Math.atan2(J-L.px,nt-L.pz),L.x=L.px-Math.sin(L.h)*14,L.z=L.pz-Math.cos(L.h)*14}t.zones.forEach(([L,J,nt=e],Z)=>{let[dt,lt]=c(L-34/nt,nt);u.push({id:`drift${Z}`,kind:"drift",name:t.zoneNames[Z],medals:t.driftMedals,from:L,to:J,r:nt,x:dt,z:lt,h:L-34/nt+Math.PI/2});for(let At of[-i+.5,i-.5])o(Array.from({length:21},(pt,bt)=>c(L+(J-L)*bt/20,nt+At)),.4,.07,nT);for(let At of[L,J])g("DRIFT ZONE",...c(At,nt),At+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((L,J)=>{let[nt,Z]=c(L.a,40);u.push({id:`trap${J}`,kind:"trap",name:t.trapNames[J],medals:[190,225,245],x:nt,z:Z,h:L.a})});{let L=t.ramp;u.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:L.x-Math.sin(L.dir)*70,z:L.z-Math.cos(L.dir)*70,h:L.dir})}let m=L=>Object.assign(L,{userData:{own:!0}}),_=(L,J=1)=>m(new Re({color:new Et(L).multiplyScalar(1.6),transparent:J<1,opacity:J,depthWrite:J>=1,side:Ue}));function g(L,J,nt,Z,dt,lt,At,pt){let bt=new Le,Qt=t.steel,qt=dt/2-.3;for(let _e of[-qt,qt]){let ht=new se(new Mn(pt?.5:.16,lt,pt?.5:.16),Qt);ht.position.set(_e,lt/2,0),bt.add(ht)}let ne=pa(L,dt,pt?2:1.1,"#11141d",At);ne.position.y=lt,ne.material.side=Ue,bt.add(ne),bt.position.set(J,0,nt),bt.rotation.y=Z+Math.PI,n.add(bt)}let x=new Cl(3.1,4,36),v=new Jn(.5,.5,26,8,1,!0),E=_(uf),y=_(uf,.2);for(let L of u)if(L.kind==="trial"){let J=new se(x,E),nt=new se(v,y);J.rotation.x=-Math.PI/2,J.position.set(L.px,.08,L.pz),nt.position.set(L.px,13,L.pz),n.add(J,nt),g("TIME TRIAL",L.px+Math.sin(L.h)*5,L.pz+Math.cos(L.h)*5,L.h,4.4,3.4,"#35d6ff")}let w=new Dn(i-.6,.26,8,40),M=new Jn(.6,.6,60,8,1,!0),p=[1,.3].map((L,J)=>{let nt=new Le,Z=_(uf,L);return nt.add(new se(w,Z)),J||nt.add(new se(M,y)),nt.children[0].position.y=1.6,nt.visible=!1,nt.userData.skin=Z,n.add(nt),nt});function b(){p.forEach((L,J)=>{let nt=N&&N.route[G+J];if(L.visible=!!nt,!nt)return;let Z=N.route[G+J-1]||[N.px,N.pz];L.position.set(nt[0],0,nt[1]),L.rotation.y=Math.atan2(nt[0]-Z[0],nt[1]-Z[1]),L.userData.skin.color.set(G+J===N.route.length-1?iT:uf).multiplyScalar(1.6)})}let D=()=>{let L=gt.get("events"+a);return L&&typeof L=="object"?L:{}},R=L=>L.kind==="trap"?gt.get(`trap${a}${L.id.slice(4)}`):L.kind==="jump"?gt.get("jump"+a):D()[L.id],N=null,G=0,A=0,I=null,z=0,q=null,F={};function H(){let L=gt.get("eventWins")||{},J=Object.fromEntries(u.map(nt=>[t.id+"/"+nt.id,sc(nt,F[nt.id])]).filter(([nt,Z])=>Z>(L[nt]||0)));Object.keys(J).length&&gt.set("eventWins",{...L,...J})}F=Object.fromEntries(u.map(L=>[L.id,R(L)])),H();function U(L,J){let nt=F[L.id],Z=$p[L.kind],dt=!nt||(Z.low?J<nt:J>nt),lt=sc(L,J),At=sc(L,nt);dt&&((L.kind==="trial"||L.kind==="drift")&&gt.set("events"+a,{...D(),[L.id]:+J.toFixed(2)}),F[L.id]=J,H());let pt=lt<3?`${ic[lt+1]} is ${Z.show(L.medals[lt])}`:"";return{text:`${eT[lt]} ${Z.show(J)}${dt&&nt?"  NEW BEST":""}`.trim(),more:`${L.name}. ${lt?`${ic[lt]} medal. `:""}${pt}`,secs:2.4,tone:lt?1040:520,medal:lt,fresh:lt>At}}let X=()=>{N=null,I=null,b()};return{events:u,stop:X,get target(){return N?{x:N.route[G][0],z:N.route[G][1],name:G===N.route.length-1?"Finish":`Gate ${G+1}`}:null},get line(){if(N){let L=[...N.medals].reverse().find(J=>A<=J);return`\u23F1\uFE0F ${Xp(A)}   Gate ${G+1} of ${N.route.length}${L?`   ${ic[N.medals.indexOf(L)+1]} ${Xp(L)}`:""}`}if(I){let L=I.medals.find(J=>z<J);return`\u{1F300} ${Math.round(z)} points${L?`   ${ic[I.medals.indexOf(L)+1]} ${L}`:"   Gold!"}`}return""},table:()=>u.map(L=>{let J=F[L.id],nt=sc(L,J),Z=$p[L.kind];return{...L,icon:Z.icon,word:Z.word,medal:nt,best:J?Z.show(J):"",want:nt<3?`${ic[nt+1]}: ${Z.show(L.medals[nt])}`:"Gold won"}}),won:()=>u.filter(L=>sc(L,F[L.id])).length,record(L,J){let nt=u.find(dt=>dt.id===L);return U(nt,J)},update(L,J,nt){if(nt)return null;let Z=u.find(bt=>bt.kind==="trial"&&Math.hypot(L.x-bt.px,L.z-bt.pz)<4.2)||null,dt=Z&&Z!==q;if(q=Z,dt)return N=Z,G=0,A=0,I=null,b(),{text:Z.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(N){A+=J;let[bt,Qt]=N.route[G];if(Math.hypot(L.x-bt,L.z-Qt)<i+1){if(G++,G<N.route.length)return b(),{tone:700+G*20};let qt=N,ne=A;return X(),U(qt,ne)}return A>N.medals[0]*1.6+8?(X(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let lt=Math.hypot(L.x,L.z),At=(Math.atan2(L.x,L.z)+l*2)%l,pt=u.find(bt=>bt.kind==="drift"&&Math.abs(lt-bt.r)<i+6&&((At-bt.from)%l+l)%l<bt.to-bt.from)||null;if(pt&&!I)return I=pt,z=0,{text:"DRIFT ZONE",more:"Stay sideways to the end",secs:1,tone:880};if(I&&pt===I)L.drifting&&!L.air&&(z+=Math.abs(Math.sin(Rt(L.lead,-1.2,1.2)))*Math.hypot(L.vx,L.vz)*J*10);else if(I){let bt=I,Qt=z;if(I=null,Qt>20)return U(bt,Qt)}return null}}}var jx=3.4,sT=26,Qx=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],as={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},rT={"Apex Annie":58,"Dusty Miles":53.5,"Backfire Bob":49},qp=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=Kt(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),Yp=(n,t,e)=>[[Dt(1.5,.18,.06),16774088,0,e,n],[Dt(1.5,.18,.06),16726576,0,e,-t]],oT=[()=>oe([[Dt(1.8,.62,4),16777215,0,.72],[Dt(1.6,.58,2.2),1778224,0,1.3,-.35],[Dt(1.5,.12,1.8),16777215,0,1.62,-.4],...Yp(2.02,2.02,.78),...qp(.82,1.25)]),()=>oe([[Dt(1.95,1.75,4.6),16777215,0,1.4],[Dt(1.75,.62,.1),1778224,0,1.75,2.3],[Dt(1.99,.5,1),1778224,0,1.75,1.35],...Yp(2.33,2.33,.8),...qp(.86,1.5)]),()=>oe([[Dt(1.9,.6,4.9),16777215,0,.85],[Dt(1.7,.75,1.6),1778224,0,1.45,.45],[Dt(1.6,.12,1.4),16777215,0,1.86,.4],[Dt(1.5,.1,1.9),2764602,0,1.17,-1.4],...Yp(2.47,2.47,.9),...qp(.86,1.55)])];function t_(n,t,e){let i=Math.PI*2,s=(A,I)=>[Math.sin(A)*I,Math.cos(A)*I],r=(A,I,z)=>{let q=Math.ceil(Math.abs(z-I)*A/3);return Array.from({length:q},(F,H)=>s(I+(z-I)*H/q,A))},o=(A,I,z)=>{let q=Math.ceil(Math.abs(z-I)/3);return Array.from({length:q},(F,H)=>s(A,I+(z-I)*H/q))};function a(A){let I=A.length,z=X=>A[(X+I)%I],q=A.map((X,L)=>{let[J,nt]=z(L-1),[Z,dt]=z(L+1),lt=Math.hypot(Z-J,dt-nt)||1;return[X[0]-(dt-nt)/lt*jx,X[1]+(Z-J)/lt*jx]});for(let X=0;X<3;X++)q=q.map((L,J)=>{let nt=[0,0];for(let Z=-3;Z<=3;Z++){let dt=q[(J+Z+I)%I];nt[0]+=dt[0]/7,nt[1]+=dt[1]/7}return nt});let F=q.map((X,L)=>Math.hypot(q[(L+1)%I][0]-X[0],q[(L+1)%I][1]-X[1])||.01),H=q.map((X,L)=>Math.atan2(q[(L+1)%I][0]-X[0],q[(L+1)%I][1]-X[1])),U=H.map((X,L)=>Math.abs(De(H[(L+I-2)%I],H[(L+2)%I]))/(F[L]*4));return{pts:q,len:F,h:H,bend:U,N:I}}let l=t.spokes,c=[];for(let A of t.rings)c.push(a(r(A,0,i)),a(r(A,i,0)));l.forEach((A,I)=>{let z=l[I+1]??l[0]+i,q=[...o(A,0,t.ring),...r(t.ring,A,z),...o(z,t.ring,0)];c.push(a(q),a([...q].reverse()))});let h=t.random,d=new tn,f=21,u=oT.map(A=>{let I=new Ni(A(),kn,f/3);return I.castShadow=!0,I.frustumCulled=!1,n.add(I),I}),m=Array.from({length:f},(A,I)=>{let z=I%3,q=Math.floor(I/3),F=c[I%c.length];return u[z].setColorAt(q,new Et(Qx[Math.floor(h()*Qx.length)])),{kind:z,slot:q,road:F,at:h()*F.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9}}),_=e.map((A,I)=>({rival:A,road:c[I*2%c.length],at:(I+.5)/3*c[I*2%c.length].N,v:0,top:24+I*2,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9,calm:0,near:0})),g=[...m,..._],x=(A,I)=>{for(;I>0;){let z=Math.floor(A.at)%A.road.N,q=(1-A.at%1)*A.road.len[z];if(I<q){A.at+=I/A.road.len[z];break}I-=q,A.at=Math.floor(A.at)+1,A.at>=A.road.N&&(A.at-=A.road.N)}};function v(A){let{pts:I,h:z,N:q}=A.road,F=Math.floor(A.at)%q,H=A.at%1,U=I[F],X=I[(F+1)%q];A.x=Ie(U[0],X[0],H)+A.knock[0],A.z=Ie(U[1],X[1],H)+A.knock[1],A.h=z[F]+De(z[F],z[(F+1)%q])*H}for(let A of g)v(A);let E=(A,I)=>{let z=Math.floor(A.at),q=99;for(let F=0;F<14;F++)q=Math.min(q,Math.sqrt(I/Math.max(1e-4,A.road.bend[(z+F)%A.road.N])+F*3*14));return q},y=null,w=null,M=4,p=new Le;{let A=(q,F)=>Object.assign(new Re({color:new Et(16761375).multiplyScalar(F),transparent:q<1,opacity:q,depthWrite:q>=1,side:Ue}),{userData:{own:!0}}),I=new se(new Dn(6.4,.26,8,40),A(1,1.6)),z=new se(new Jn(.7,.7,70,8,1,!0),A(.22,1.4));I.position.y=1.6,z.position.y=35,p.add(I,z),p.visible=!1,n.add(p)}function b(A){let{road:I}=A,z=[],q=Math.floor(A.at),F=0;for(;z.length<as.rings;)F+=I.len[q%I.N],q++,F>=as.length*(z.length+1)/as.rings&&z.push({x:I.pts[q%I.N][0],z:I.pts[q%I.N][1],h:I.h[q%I.N],after:F});for(let H of z)H.after=F-H.after;y={c:A,count:3,clock:0,route:z,next:0,left:F,mine:F},D(),w={text:`DUEL: ${A.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let D=()=>{let A=y.route[y.next];p.position.set(A.x,0,A.z),p.rotation.y=A.h,p.visible=!0};function R(A){y=null,p.visible=!1,M=as.rest,w=A||w}function N(A,I,z){let q=y?.c===A&&y.count<=0,F=Math.sin(A.h),H=Math.cos(A.h);if(q)return Math.min(E(A,52),rT[A.rival.name]*(1-Rt((y.mine-y.left)/1400,-.05,.07)));let U=Math.min(A.top,E(A,9));if(y?.c===A)return Math.min(E(A,30),Math.max(U,Math.min(38,z)));let X=!1;for(let L of[...g,{x:I.x,z:I.z,v:z,h:I.h,me:!0}]){if(L===A||L.size<.5)continue;let J=L.x-A.x,nt=L.z-A.z,Z=J*F+nt*H;if(Z<0||Z>sT||Math.abs(J*H-nt*F)>2.3)continue;let dt=Math.cos(De(A.h,L.h));!L.me&&dt<.4||(U=Math.min(U,Math.max(0,L.v*dt)+Math.max(0,Z-8)*.9),L.me&&Z<12&&z<3&&(X=!0))}return A.blocked=X,G(A,I,z)?0:U}function G(A,I,z){if(z<8||A.v<.1&&A.calm||Math.abs(A.x-I.x)>160||Math.abs(A.z-I.z)>160||Math.abs(Math.cos(De(A.h,Math.atan2(I.vx,I.vz))))>.75)return!1;let q=A.x-I.x,F=A.z-I.z;if(Math.abs(q*I.vz-F*I.vx)/z<4.2)return!1;let U=Math.max(A.v,7),X=Math.sin(A.h)*U,L=Math.cos(A.h)*U;for(let J=.1;J<2.1;J+=.1)if(Math.hypot(q+(X-I.vx)*J,F+(L-I.vz)*J)<6.5)return!0;return!1}return{solids:(A,I)=>g.filter(z=>z.size>.9&&Math.abs(z.x-A)<14&&Math.abs(z.z-I)<14).map(z=>({x:z.x,z:z.z,r:1.15,car:z})),bump(A,I,z){A.shove[0]=Rt(A.shove[0]-I*.9,-2,2),A.shove[1]=Rt(A.shove[1]-z*.9,-2,2),A.calm||(A.v*=.7),A.calm=2},get target(){if(!y)return null;let{x:A,z:I}=y.route[y.next];return{x:A,z:I,name:y.next===as.rings-1?"Finish":`Ring ${y.next+1}`}},get line(){if(!y)return"";if(y.count>0)return`\u{1F3C1} Duel with ${y.c.rival.name}`;let A=Math.round(y.left-y.mine);return`\u{1F3C1} ${Math.round(y.mine)} m to go, ${A<0?"behind":"ahead"} by ${Math.abs(A)} m`},get busy(){return!!y||M>as.rest-3},get duel(){return y},cars:m,cruisers:_,get dots(){return e[0].car.visible?_.map(A=>({x:A.x,z:A.z,paint:A.rival.paint})):[]},get heard(){return g.filter(A=>A.size>.5)},stop:()=>{y&&R({text:"",more:"Duel called off",tone:300})},summon(A,I){let z=_[A],q=0,F=1e9;return z.road.pts.forEach((H,U)=>{let X=(H[0]-I.x)**2+(H[1]-I.z)**2;X<F&&(F=X,q=U)}),z.at=q,v(z),M=0,z},update(A,I,z){let q=Math.hypot(A.vx,A.vz),F=Math.sin(A.h),H=Math.cos(A.h),U=!1;for(let L of g){let J=L.x-A.x,nt=L.z-A.z;if(Math.abs(J)>20||Math.abs(nt)>20||L.size<.9){L.side=9;continue}let Z=J*F+nt*H,dt=Math.abs(J*H-nt*F);L.side>0&&L.side<9&&Z<=0&&dt<3.5&&dt>1.9&&!L.calm&&q>27&&q-L.v*Math.cos(De(A.h,L.h))>14&&(U=!0),L.side=Z>0?Math.min(8,Z):0,Z<0&&(L.side=-1)}if(y){let L=y,J=Math.ceil(L.count);if(gate=L.route[L.next],off=Math.hypot(A.x-gate.x,A.z-gate.z),L.mine=off+gate.after,L.count>0)L.count-=I,L.count<=0?w={text:"GO",secs:.8,tone:990}:Math.ceil(L.count)<J&&(w={text:String(Math.ceil(L.count)),secs:.8,tone:440});else{L.clock+=I;let nt=L.c.rival.name;off<as.reach&&L.next<as.rings-1?(L.next++,D(),w={tone:700+L.next*60}):off<as.reach?R({text:"YOU WIN!",more:`You beat ${nt} by ${Math.max(1,Math.round(L.left))} m`,secs:2.2,tone:1040,won:!0}):L.left<=0?R({text:`${nt.toUpperCase()} WINS`,more:`You were ${Math.round(L.mine)} m away. Catch them again for another go.`,secs:2.2,tone:330}):(off>700||L.clock>90)&&R({text:"",more:`${nt} drove off`,tone:300})}}else if(z){M=Math.max(0,M-I);for(let L of _){let J=Math.hypot(L.x-A.x,L.z-A.z);if(L.near=!M&&L.size>.9&&J<as.near&&q>9&&Math.abs(De(L.h,A.h))<1?L.near+I:0,L.near>as.wait){L.near=0,b(L);break}}}let X=w;return w=null,X||(U?{near:!0}:null)},frame(A,I,z,q,F){let H=Math.hypot(A.vx,A.vz);for(let U of g){let X=z(U)&&!(q&&U.slot>3),L=Math.hypot(U.x-A.x,U.z-A.z);X&&U.size<.05&&L<60&&I||(U.size=Rt(U.size+(X?1:-1)*I*3,0,1));let J=N(U,A,H),nt=y?.c===U&&y.count<=0;U.calm=Math.max(0,(U.calm||0)-I);let Z=U.calm&&!nt?Math.min(J,3):J;U.push=Rt((Z-U.v)*3,-24,nt?19:6),U.v=Math.max(0,U.v+U.push*I),x(U,U.v*I),nt&&(y.left-=U.v*I);for(let bt of[0,1])U.shove[bt]*=Math.exp(-I*.9),U.knock[bt]+=(U.shove[bt]-U.knock[bt])*Math.min(1,I*16);let dt=U.h;if(v(U),U.turn=I?De(dt,U.h)/I:0,U.blocked&&L<14?(U.stuck+=I,U.stuck>1.6&&(U.stuck=-5,F())):U.stuck>0?U.stuck=0:U.stuck=Math.min(0,U.stuck+I),!U.rival){d.position.set(U.x,0,U.z),d.rotation.set(0,U.h,0),d.scale.setScalar(Math.max(.001,U.size)),d.updateMatrix(),u[U.kind].setMatrixAt(U.slot,d.matrix);continue}let{car:lt}=U.rival,At=lt.userData;lt.visible=U.size>.02,lt.position.set(U.x,0,U.z),lt.scale.setScalar(Math.max(.02,U.size)),lt.rotation.set(0,U.h,0),U.rival.v=U.v,At.body.rotation.z=Rt(U.v*U.turn/42,-1,1)*.085,At.body.rotation.x=-Rt(U.push/36,-1,1)*.065;let pt=U.push<-7;At.halo.visible=pt,At.brake.emissiveIntensity=pt?3.4:2;for(let bt of At.wheels)bt.spin.rotation.x+=U.v*I/.52,bt.front&&(bt.hub.rotation.y=Rt(U.turn*.5,-.4,.4));for(let bt of At.flames)bt.visible=nt&&U.push>5,bt.visible&&bt.scale.set(1,1,.7+Math.random()*.5)}for(let U of u)U.instanceMatrix.needsUpdate=!0;p.children[0].rotation.y+=I*.8}}}var rc={pins:{h:2.4,r:.42,flat:.42,spring:.3,make:()=>oe([[Kt(.3,.22,.5,10),16251131,0,-.95],[Kt(.42,.3,.5,10),16251131,0,-.45],[Kt(.2,.42,.8,10),16251131,0,.2],[Kt(.22,.2,.22,10),14689836,0,.64],[new Ln(.27,10,7),16251131,0,.95]])},crates:{h:1.3,r:.72,flat:.65,spring:.25,make:()=>oe([[Dt(1.24,1.24,1.24),13208906],[Dt(1.3,.16,1.3),10118448,0,.57],[Dt(1.3,.16,1.3),10118448,0,-.57],[Dt(1.3,.16,1.3),14725232]])},barrels:{h:1.3,r:.55,flat:.5,spring:.4,make:()=>oe([[Kt(.5,.5,1.3,12),3112182],[Kt(.53,.53,.1,12),16054011,0,.3],[Kt(.53,.53,.1,12),16054011,0,-.3]])},cones:{h:1.1,r:.4,flat:.3,spring:.35,make:()=>oe([[ke(.36,1.1,10),16738842],[Kt(.17,.24,.2,10),16777215,0,.1],[Dt(.85,.08,.85),16738842,0,-.51]])}},Zp=(n,t,e,i)=>n.flatMap((s,r)=>Array.from({length:s},(o,a)=>[(a-(s-1)/2)*t,r*i,r*e])),aT={pins:Zp([1,2,3,4],1.7,0,1.5),crates:Zp([4,3,2],1.36,1.3,0),barrels:Zp([3,2,1],1.12,1.3,0),cones:Array.from({length:8},(n,t)=>[t%2?1.2:-1.2,t*3.4,0])},lT=["pins","crates","barrels","pins","cones","crates"],cT=26,hT=130;function e_(n,t){let e=t.random,i=[],s={pins:[],crates:[],barrels:[],cones:[]};t.spokes.forEach(f=>lT.forEach(u=>{for(let m=0;m<400;m++){let _=f+(e()-.5)*2,g=60+e()*300,x=Math.sin(_)*g,v=Math.cos(_)*g,E=t.near(x,v);if(E.d<24||E.d>46||!t.clear(x,v)||i.some(R=>Math.hypot(R.x-x,R.z-v)<48))continue;let y=Math.atan2(x-E.x,v-E.z),w=Math.sin(y),M=Math.cos(y),p=u==="cones"?24:5,b=t.free(x,v,6);for(let R=-E.d+9;b&&R<=p;R+=5)b=t.free(x+w*R,v+M*R,3.4);if(!b)continue;let D={kind:u,x,z:v,h:y,items:[],awake:!1,down:0,clock:0};i.push(D);for(let[R,N,G]of aT[u]){let I={home:{x:x+M*R+w*N,y:G+rc[u].h/2,z:v-w*R+M*N,face:y},n:s[u].length};s[u].push(I),D.items.push(I),r(I)}return}}));function r(f){Object.assign(f,{...f.home,vx:0,vy:0,vz:0,roll:0,spin:0,hit:!1,moving:!1,tip:!1})}let o=new tn;o.rotation.order="YXZ";let a=Object.fromEntries(Object.entries(rc).map(([f,u])=>{let m=new Ni(u.make(),kn,Math.max(1,s[f].length));return m.castShadow=!0,m.frustumCulled=!1,n.add(m),s[f].forEach(_=>l(m,_)),[f,m]}));function l(f,u){o.position.set(u.x,u.y,u.z),o.rotation.set(u.roll,u.face,0),o.updateMatrix(),f.setMatrixAt(u.n,o.matrix),f.instanceMatrix.needsUpdate=!0}let c=0;function h(f,u,m,_,g){u.hit||(u.hit=!0,f.down++,c++),Object.assign(u,{vx:m,vz:_,vy:Math.max(u.vy,g),moving:!0,tip:!1});let x=Math.hypot(m,_);x>.5&&(u.face=Math.atan2(m,_),u.spin=Math.min(14,1.5+x/rc[f.kind].h*.8)),f.awake=!0}function d(f,u,m){let _=rc[f.kind],g=()=>_.h/2+(_.flat-_.h/2)*Math.abs(Math.sin(u.roll));if(u.tip){let E=Math.PI/2,y=f.kind==="crates"?Math.round(u.roll/E)*E:(Math.floor(u.roll/Math.PI)+.5)*Math.PI;u.roll+=(y-u.roll)*Math.min(1,m*9),Math.abs(y-u.roll)<.02&&(u.roll=y,u.moving=!1),u.y=g();return}if(u.vy-=cT*m,u.x+=u.vx*m,u.y+=u.vy*m,u.z+=u.vz*m,u.roll+=u.spin*m,u.y<1.6){let E=Math.exp(-m*1.3);u.vx*=E,u.vz*=E,u.spin*=E}let x=g();if(u.y>x)return;u.y=x,u.vy=u.vy<-2?-u.vy*_.spring:0;let v=Math.exp(-m*2.2);u.vx*=v,u.vz*=v,u.spin=Math.min(u.spin,1+Math.hypot(u.vx,u.vz)/_.flat*.5),Math.hypot(u.vx,u.vz)<1&&u.vy<=0&&(u.vx=u.vz=u.spin=0,u.tip=!0)}return{sites:i,count(){let f=c;return c=0,f},update(f,u){let m=null,_=Math.sin(f.h),g=Math.cos(f.h),x=Math.hypot(f.vx,f.vz);for(let v of i){let E=Math.hypot(f.x-v.x,f.z-v.z);if(E>hT){if(v.down&&!v.awake){for(let w of v.items)r(w),l(a[v.kind],w);v.down=0}}else if(E<60&&x>1.5&&f.y<1.6){let{r:w}=rc[v.kind],M=!v.down;for(let p of v.items){if(p.y-f.y>2.1||p.moving&&p.hit&&p.vy>0)continue;let b=p.x-f.x,D=p.z-f.z,R=Rt(b*_+D*g,-1.2,1.2),N=b-_*R,G=D-g*R,A=Math.hypot(N,G);if(A>w+.95)continue;let I=.8+Math.random()*.35,z=(1+x*.07)/Math.max(.3,A);h(v,p,f.vx*I+N*z,f.vz*I+G*z,Math.min(7,1+x*.09)*(.6+Math.random()*.5)),f.vx*=.994,f.vz*=.994}if(M&&v.down){if(v.clock=0,v.kind==="crates"||v.kind==="barrels"){for(let p of v.items)if(!p.hit){let b=.25+Math.random()*.45;h(v,p,f.vx*b+Math.random()*4-2,f.vz*b+Math.random()*4-2,Math.random()*3)}}v.kind!=="pins"&&(m={text:"SMASH!",secs:.8,tone:150,nitro:.3})}}if(!v.awake)continue;v.awake=!1;for(let w of v.items)if(w.moving&&(d(v,w,u),v.awake=v.awake||w.moving,w.moved=!0,v.kind==="pins"&&Math.hypot(w.vx,w.vz)>1.2&&w.y<2.4)){for(let M of v.items)if(!M.hit&&Math.hypot(M.x-w.x,M.z-w.z)<1.05){let p=Math.hypot(M.x-w.x,M.z-w.z)||1;h(v,M,w.vx*.55+(M.x-w.x)/p*1.6,w.vz*.55+(M.z-w.z)/p*1.6,1)}}let y=v.clock;v.clock+=u,v.kind==="pins"&&y<1.5&&v.clock>=1.5&&(m=v.down===10?{text:"STRIKE!",more:"All 10 pins down",secs:2,tone:1040,nitro:1,strike:!0}:{text:`${v.down} PIN${v.down===1?"":"S"}`,more:"Drive away and they stand up again",secs:1.6,tone:620,nitro:v.down*.06}),v.kind==="pins"&&v.clock<1.5&&(v.awake=!0)}return m},frame(f){for(let u of i)for(let m of u.items)m.moved&&(l(a[u.kind],m),m.moved=!1);for(let u in a)a[u].visible=i.some(m=>m.kind===u&&Math.hypot(m.x-f.x,m.z-f.z)<260)}}}var ls=520,Ti=300,Cr=7,oc=160,Cs=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),ac={roam:{names:["woods","desert","highlands"],sky:()=>Ze.desert,seed:"free-roam",save:"",rings:[Ti],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...Ze.coast,peak:Ze.volcano.peak}),seed:"isles",save:"-isles",rings:[Ti,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:Ze.coast.sea.color}},ff=16761375,df=Math.PI*2/3,uT={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[37,30,26]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[41,33,28]}],zones:[0,1,2].map(n=>[n*df+.38,n*df+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[47,38,33]}],zones:[0,1,2].map(n=>[n*df+.38,n*df+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]}},fT=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),lc=(n,t)=>Math.floor(fT(n,t)/(Math.PI*2/3))%3;function dT(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of Cs){let a=Rt(t*Math.sin(o)+e*Math.cos(o),0,Ti),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var pT=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=Cs[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),$n={len:16,width:10,high:3,soft:2.5};function mT(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>$n.len+$n.soft||a>$n.width/2+$n.soft)continue;let l=o<=$n.len?o/$n.len:1-(o-$n.len)/$n.soft;return $n.high*l*Rt(($n.width/2+$n.soft-a)/$n.soft,0,1)}return 0}function n_(n,t,e="roam",i=()=>{},s=[]){Wp(n,t);let r=ac[e]||ac.roam,o=r.names,a=pT(r),l=r.save,c=(Q,it)=>dT(r.rings,Q,it),h=(Q,it)=>mT(a,Q,it),d=Cs[r.lake.region]+r.lake.turn,f={x:Math.sin(d)*r.lake.far,z:Math.cos(d)*r.lake.far,r:r.lake.r},u=new Le,m=new Le;u.add(m),n.add(u);let _=pn(Bn(r.seed)),g=r.sky(),x=Vp(g,pn(5));n.add(x),n.fog=new Gr(g.fog,.0023);let v=Q=>Object.assign(Q,{userData:{own:!0}}),E=(Q,it,ot=!1)=>{let vt=new se(Q,it);return vt.receiveShadow=ot,u.add(vt),vt},y=(Q,it,ot,vt)=>{let It=new ve;return It.setAttribute("position",new Zt(Q,3)),It.setAttribute("color",new Zt(it,3)),ot&&It.setAttribute("uv",new Zt(ot,2)),It.computeVertexNormals(),E(It,v(new ii({vertexColors:!0,side:Ue,map:vt||null})),!0)};{let Q=[],it=[],ot=o.map(Yt=>new Et(Ze[Yt].ground)),vt=new Et,It=180,V=[0,40,90,150,220,290,360,440,530,r.sea?560:720],wt=Yt=>{let ut=(Yt/(Math.PI*2/3)%3+3)%3,le=Math.floor(ut),Bt=ut-le;return vt.copy(ot[le]),Bt<.06?vt.lerp(ot[(le+2)%3],.5-Bt/.12):Bt>.94&&vt.lerp(ot[(le+1)%3],.5-(1-Bt)/.12),[vt.r,vt.g,vt.b]},Ot=(Yt,ut)=>[Math.sin(Yt)*ut,-.02,Math.cos(Yt)*ut];for(let Yt=0;Yt<It;Yt++){let ut=Yt/It*Math.PI*2,le=(Yt+1)/It*Math.PI*2;for(let Bt=0;Bt<V.length-1;Bt++)for(let[jt,O]of[[ut,V[Bt]],[le,V[Bt+1]],[le,V[Bt]],[ut,V[Bt]],[ut,V[Bt+1]],[le,V[Bt+1]]])Q.push(...Ot(jt,O)),it.push(...wt(jt))}if(y(Q,it),r.sea){let Yt=E(new yr(3e3,40),v(new qr({color:r.sea,specular:16771520,shininess:38})));Yt.rotation.x=-Math.PI/2,Yt.position.y=-1.2}}let w=(Q,it,ot,vt,It)=>{let V=[],wt=[],Ot=[],Yt=new Et(vt),ut=0;for(let le=0;le<Q.length-1;le++){let[Bt,jt]=Q[le],[O,C]=Q[le+1],et=Math.hypot(O-Bt,C-jt),Mt=(C-jt)/et*it,yt=-(O-Bt)/et*it;for(let[Lt,Nt,mt,xt]of[[Bt+Mt,jt+yt,0,ut],[Bt-Mt,jt-yt,1,ut],[O-Mt,C-yt,1,ut+et],[Bt+Mt,jt+yt,0,ut],[O-Mt,C-yt,1,ut+et],[O+Mt,C+yt,0,ut+et]])V.push(Lt,ot,Nt),wt.push(Yt.r,Yt.g,Yt.b),Ot.push(mt,xt/16);ut+=et}y(V,wt,Ot,It)},M=r.rings.map(Q=>Array.from({length:145},(it,ot)=>[Math.sin(ot/144*Math.PI*2)*Q,Math.cos(ot/144*Math.PI*2)*Q])),p=[...M,...Cs.map(Q=>[[0,0],[Math.sin(Q)*Ti,Math.cos(Q)*Ti]])];p.forEach((Q,it)=>{if(w(Q,Cr,.02+it*.002,5858432,Js),it>=M.length)for(let ot=14;ot<Ti-14;ot+=9){let[vt,It]=Q[1],V=ot/Ti,wt=(ot+4)/Ti;w([[vt*V,It*V],[vt*wt,It*wt]],.16,.05,16774872)}});for(let Q of M)w(Q,.16,.05,16774872);let b=E(new yr(f.r,48),v(new Si({color:r.lake.color||Ze[r.lake.place].patch,roughness:.15,metalness:.4})),!0);b.rotation.x=-Math.PI/2,b.position.set(f.x,.04,f.z);let D=new Map,R=new Map,N=new tn,G=(Q,it,ot)=>Math.floor(Q/ot)+","+Math.floor(it/ot),A=(Q,it,ot)=>{let vt=(ot===m?"x":"w")+G(Q,it,oc);if(!D.has(vt)){let It=new Le;It.userData={x:(Math.floor(Q/oc)+.5)*oc,z:(Math.floor(it/oc)+.5)*oc},ot.add(It),D.set(vt,It)}return D.get(vt)},I=(Q,it,{parent:ot=u,shadow:vt=!1,material:It=kn}={})=>{let V=new Map;for(let wt of it){let Ot=A(wt.x,wt.z,ot);V.has(Ot)||V.set(Ot,[]),V.get(Ot).push(wt)}for(let[wt,Ot]of V){let Yt=new Ni(Q,It,Ot.length);Ot.forEach((ut,le)=>{N.position.set(ut.x,0,ut.z),N.rotation.set(0,ut.rot||0,0),N.scale.setScalar(ut.sc||1),N.updateMatrix(),Yt.setMatrixAt(le,N.matrix)}),Yt.castShadow=vt,Yt.computeBoundingSphere(),wt.add(Yt)}},z=o.map(()=>[[],[],[],[]]),q=o.map(Q=>Ze[Q].thick),F=(Q,it)=>a.some(ot=>Math.hypot(Q-ot.x-Math.sin(ot.dir)*24,it-ot.z-Math.cos(ot.dir)*24)<52);for(let Q=-ls;Q<ls;Q+=21)for(let it=-ls;it<ls;it+=21){let ot=Q+_()*17,vt=it+_()*17,It=Math.hypot(ot,vt),V=_(),wt=.7+_()*.7,Ot=_()*7;if(It>ls-8||It<36||c(ot,vt).d<Cr+7||Math.hypot(ot-f.x,vt-f.z)<f.r+5||F(ot,vt)||V<.3)continue;let Yt=lc(ot,vt),ut=V<.55?3:V<.72?0:V<.88?1:2;if(z[Yt][ut].push({x:ot,z:vt,sc:wt,rot:Ot}),ut===3)continue;let le=G(ot,vt,20);R.has(le)||R.set(le,[]),R.get(le).push({x:ot,z:vt,r:q[Yt][ut]*wt})}o.forEach((Q,it)=>{let[ot,vt,It,V,wt]=af[Q](),Ot=z[it][3].filter(ut=>Math.hypot(ut.x,ut.z)<Ti),Yt=z[it][3].filter(ut=>Math.hypot(ut.x,ut.z)>=Ti);for(let ut of Ot){let le=G(ut.x,ut.z,20);R.has(le)||R.set(le,[]),R.get(le).push({x:ut.x,z:ut.z,r:q[it][0]*ut.sc})}I(ot,[...z[it][0],...Ot],{shadow:!0}),I(ot,Yt,{parent:m}),I(vt,z[it][1],{shadow:!0}),I(It,z[it][2]),V&&I(V,z[it][1],{material:Rs}),wt&&I(wt,z[it][2],{material:Rs})});let H=Array.from({length:360},(Q,it)=>({x:Math.sin(it/360*Math.PI*2)*(ls+2),z:Math.cos(it/360*Math.PI*2)*(ls+2),rot:it/360*Math.PI*2}));I(oe([[Dt(.4,1.4,.4),14689836,0,.7],[Dt(9,.2,.1),16250094,0,1]]),H);for(let Q of a){let it=$n.width+$n.soft*2,ot=$n.len+$n.soft,vt=new bi(it,ot,Math.round(it/1.25),Math.round(ot/1.25)).toNonIndexed(),It=vt.attributes.position,V=[];for(let wt=0;wt<It.count;wt++){let Ot=It.getX(wt),Yt=It.getY(wt)+ot/2,ut=Q.x+Math.sin(Q.dir)*Yt+Math.cos(Q.dir)*Ot,le=Q.z+Math.cos(Q.dir)*Yt-Math.sin(Q.dir)*Ot;It.setXYZ(wt,ut,h(ut,le)+.06,le);let Bt=new Et(Math.abs(Ot)>$n.width/2||Yt>$n.len?16742938:4033535);V.push(Bt.r,Bt.g,Bt.b)}vt.setAttribute("color",new Zt(V,3)),vt.computeVertexNormals(),E(vt,v(new ii({vertexColors:!0,side:Ue})),!0)}let U=Cs.map((Q,it)=>{let ot=new Le,vt=185;for(let V of[-Cr-1.2,Cr+1.2]){let wt=new se(new Mn(.6,8,.6),no);wt.position.set(V,4,0),ot.add(wt)}let It=pa("SPEED TRAP",Cr*2+3,2.2,"#11141d","#ffd21f");return It.position.y=8,It.material.side=Ue,ot.add(It),ot.position.set(Math.sin(Q)*vt,0,Math.cos(Q)*vt),ot.rotation.y=Q+Math.PI,u.add(ot),{k:it,a:Q,far:vt}}),X=new Set((gt.get("wheels"+l)||[]).filter(Q=>Number.isInteger(Q))),L=[];for(let[Q,it]of Cs.entries()){L.push([Math.sin(it)*80,Math.cos(it)*80,1.3],[Math.sin(it)*265,Math.cos(it)*265,1.3]);let ot=it+Math.PI/3;L.push([Math.sin(ot)*Ti,Math.cos(ot)*Ti,1.3]);let vt=a[Q*r.ramps.length];L.push([vt.x+Math.sin(vt.dir)*30,vt.z+Math.cos(vt.dir)*30,3.6])}for(L.push([f.x,f.z,1.3]);L.length<24;){let Q=_()*Math.PI*2,it=90+_()*(ls-140),ot=Math.sin(Q)*it,vt=Math.cos(Q)*it;c(ot,vt).d>25&&!F(ot,vt)&&!(R.get(G(ot,vt,20))||[]).some(It=>Math.hypot(It.x-ot,It.z-vt)<It.r+4)&&L.push([ot,vt,1.3])}o.forEach((Q,it)=>{let ot=lf[Q]();for(let vt=0;vt<200;vt++){let It=Cs[it]+(_()-.5)*1.7,V=70+_()*190,wt=Math.sin(It)*V,Ot=Math.cos(It)*V,Yt=c(wt,Ot),ut=Yt.d>24&&!F(wt,Ot)&&Math.hypot(wt-f.x,Ot-f.z)>f.r+14&&!L.some(([jt,O])=>Math.hypot(jt-wt,O-Ot)<18);for(let jt=-1;jt<=1&&ut;jt++)for(let O=-1;O<=1;O++)(R.get(G(wt+jt*20,Ot+O*20,20))||[]).some(C=>Math.hypot(C.x-wt,C.z-Ot)<9+C.r)&&(ut=!1);if(!ut&&vt<199)continue;let le=[{x:wt,z:Ot,rot:Math.atan2(Yt.x-wt,Yt.z-Ot)}];I(ot.solid,le,{shadow:!0}),ot.glow&&I(ot.glow,le,{material:Rs});let Bt=G(wt,Ot,20);R.has(Bt)||R.set(Bt,[]),R.get(Bt).push({x:wt,z:Ot,r:5});break}});let J=new Jn(.35,.35,30,8,1,!0),nt=oe([[new Dn(.8,.22,8,20),ff],[new Ln(.22,8,6),ff],...[0,1,2,3,4].map(Q=>{let it=Q/5*Math.PI*2,ot=Dt(.14,.75,.14);return ot.rotateZ(it),[ot,ff,-Math.sin(it)*.38,Math.cos(it)*.38]})]),Z=v(new Re({color:new Et(1.8,1.8,1.8),vertexColors:!0})),dt=v(new Re({color:ff,transparent:!0,opacity:.22,depthWrite:!1,blending:si,side:Ue})),lt=L.map(([Q,it,ot],vt)=>{let It=new Le,V=new se(nt.clone(),Z),wt=new se(J,dt);return V.position.y=ot,wt.position.y=ot+17,It.add(V,wt),It.position.set(Q,0,it),It.visible=!X.has(vt),u.add(It),{n:vt,x:Q,y:ot,z:it,group:It,spinner:V}});nt.dispose();let At=(Q,it,ot)=>{if(Math.hypot(Q,it)>ls-12||F(Q,it))return!1;for(let vt=-1;vt<=1;vt++)for(let It=-1;It<=1;It++)if((R.get(G(Q+vt*20,it+It*20,20))||[]).some(V=>Math.hypot(V.x-Q,V.z-it)<V.r+ot))return!1;return!0},pt=Kx(u,{...uT[ac[e]?e:"roam"],id:ac[e]?e:"roam",ring:Ti,half:Cr,spokes:Cs,free:At,pave:w,steel:no,save:l,random:pn(Bn(r.seed+" events")),traps:U,ramp:a[0],driftMedals:[120,260,400],jumpMedals:[35,50,65]}),bt=e_(u,{spokes:Cs,near:c,free:At,random:pn(Bn(r.seed+" smash")),clear:(Q,it)=>Math.hypot(Q,it)<ls-40&&Math.hypot(Q-f.x,it-f.z)>f.r+12&&!L.some(([ot,vt])=>Math.hypot(ot-Q,vt-it)<16)&&!pt.events.some(ot=>Math.hypot(ot.x-Q,ot.z-it)<22||ot.px!==void 0&&Math.hypot(ot.px-Q,ot.pz-it)<22)}),Qt=t_(u,{rings:r.rings,ring:Ti,spokes:Cs,random:pn(Bn(r.seed+" traffic"))},s),qt={pos:new $,t:new $(0,0,1),r:new $(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},ne={...g},_e=new Et,ht=0,Ct=null,Tt=null,Vt=0,Pt=null;return{id:ac[e]?e:"roam",roam:!0,S:[qt],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:ne,biomeName:o[0],placeAt:Q=>o[lc(Q.x,Q.z)],world:u,sky:x,extra:m,wheels:lt,found:X,roads:p,lake:f,edge:ls,heightAt:h,events:pt,traffic:Qt,smash:bt,count:()=>`${X.size}/${lt.length} wheels, ${pt.won()}/${pt.events.length} events`,surface(Q){ht=lc(Q.x,Q.z);let it=Math.hypot(Q.x-f.x,Q.z-f.z)<f.r,ot=Ze[o[ht]];qt.patch=it||c(Q.x,Q.z).d>Cr+.5&&Math.hypot(Q.x,Q.z)>18,ne.grip=it?r.lake.grip:ot.patchName==="ice"?4.2:ot.grip,ne.patchName=it?r.lake.word:ot.patchName==="ice"?"snow":ot.patchName,ne.dust=ot.dust},near(Q,it){let ot=[],vt=Math.floor(Q/20),It=Math.floor(it/20);for(let V=-1;V<=1;V++)for(let wt=-1;wt<=1;wt++){let Ot=R.get(`${vt+V},${It+wt}`);Ot&&ot.push(...Ot)}return ot.push(...Qt.solids(Q,it)),ot},nearestRoad:(Q,it)=>c(Q,it),update(Q,it){let ot=pt.update(Q,it,Qt.busy),vt=Qt.update(Q,it,!pt.line);ot=ot||vt;let It=bt.update(Q,it);It&&!ot&&(ot=pt.line?{nitro:It.nitro,strike:It.strike}:It);for(let wt of lt)!X.has(wt.n)&&Math.hypot(wt.x-Q.x,wt.z-Q.z)<3.2&&Math.abs(Q.y+1-wt.y)<3&&(X.add(wt.n),gt.set("wheels"+l,[...X]),wt.group.visible=!1,ot={text:X.size===lt.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${X.size}/${lt.length}`,secs:2,tone:880});let V=Math.round(Math.hypot(Q.vx,Q.vz)*3.6);for(let wt of U){let Ot=Q.x*Math.sin(wt.a)+Q.z*Math.cos(wt.a),Yt=Math.abs(Q.x*Math.cos(wt.a)-Q.z*Math.sin(wt.a));if(Ct&&Yt<Cr+1&&(Ct[wt.k]-wt.far)*(Ot-wt.far)<0&&V>40){let ut=gt.get("trap"+l+wt.k)||0;V>ut&&gt.set("trap"+l+wt.k,V),ot=pt.record("trap"+wt.k,V)}}if(Ct=U.map(wt=>Q.x*Math.sin(wt.a)+Q.z*Math.cos(wt.a)),Q.air&&!Tt&&(Tt={x:Q.x,z:Q.z,t:0}),Tt&&Q.air&&(Tt.t+=it),Tt&&!Q.air){let wt=Math.round(Math.hypot(Q.x-Tt.x,Q.z-Tt.z));if(Tt.t>.45&&wt>=5){let Ot=gt.get("jump"+l)||0;wt>Ot&&gt.set("jump"+l,wt),ot=pt.record("jump",wt)}Tt=null}return ot},moved(){Ct=null,Tt=null,pt.stop(),Qt.stop()},frame(Q,it,ot,vt,It){Qt.frame(Q,it,()=>!ot&&!pt.target,vt,It),bt.frame(Q),Vt+=it;let V=Ze[o[lc(Q.x,Q.z)]].air;V!==Pt&&(Pt=V,i(V));for(let wt of lt)wt.spinner.rotation.y=Vt*2+wt.n;for(let wt of D.values())wt.visible=Math.hypot(wt.userData.x-Q.x,wt.userData.z-Q.z)<430;n.fog.color.lerp(_e.set(Ze[o[lc(Q.x,Q.z)]].fog),Math.min(1,it*1.5))}}}var gT="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",i_=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>gT[n%32]).join(""),Jp=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,Kp=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],cc="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?s?|practice-[a-z0-9]{1,8}",cC=new RegExp(`^(?:roam|roam-isles|${cc})$`);var io=40,xT=.045;function s_(n,t,e){let i=new Map,s=new $;function r(l){let c=document.createElement("div"),h=document.createElement("i"),d=document.createElement("span");c.className="tag",c.append(h,d),e.append(c);let f=new Float32Array(io*12),u=new Float32Array(io*16),m=[];for(let v=0;v<io-1;v++)for(let E of[0,2]){let y=v*4+E;m.push(y,y+1,y+5,y,y+5,y+4)}let _=new ve;_.setIndex(m),_.setAttribute("position",new Ye(f,3)),_.setAttribute("color",new Ye(u,4));let g=new se(_,new Re({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ue,fog:!1}));g.frustumCulled=!1,n.add(g);let x={tag:c,dot:h,text:d,ribbon:g,geo:_,pos:f,col:u,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let d=l.trail.at(-1);d&&Math.hypot(d.x-c.x,d.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=xT,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>io-1&&l.trail.shift());let f=[...l.trail,c],u=new Et(c.colour);for(let m=0;m<io;m++){let _=f[Math.max(0,m-(io-f.length))],g=Rt((m-(io-f.length))/f.length,0,1),x=2.2,v=_.x-Math.sin(_.h)*x,E=_.z-Math.cos(_.h)*x,y=.3+g*.55,w=Math.cos(_.h)*y,M=-Math.sin(_.h)*y;l.pos.set([v-w,_.y+.75,E-M,v+w,_.y+.75,E+M,v,_.y+.45,E,v,_.y+1.15,E],m*12);for(let p=0;p<4;p++)l.col.set([u.r,u.g,u.b,g*.8],(m*4+p)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let f of i.keys())l.some(u=>u.id===f)||o(f);if(!l.length)return;t.updateMatrixWorld();let d=Math.tan(t.fov*Math.PI/360);for(let f of l){let u=i.get(f.id)||r(f.id);a(u,f,h),s.set(f.x,f.y+2.7,f.z).applyMatrix4(t.matrixWorldInverse);let m=s.z>-1,_=Math.max(1,Math.abs(s.z)),g=s.x/(_*d*t.aspect),x=m?-1:s.y/(_*d),v=m?"\u25BC ":g<-.92?"\u25C0 ":g>.92?"\u25B6 ":"";g=Rt(g,-.86,.86),x=Rt(x,-.62,.7),u.tag.style.transform=`translate(-50%,-100%) translate(${((g+1)/2*innerWidth).toFixed(1)}px,${((1-x)/2*innerHeight).toFixed(1)}px)`;let E=Math.hypot(f.x-c.x,f.z-c.z),y=`${v}${f.name} ${E<100?Math.round(E):Math.round(E/10)*10} m`;y!==u.said&&(u.said=y,u.text.textContent=y),u.dot.style.background=f.colour,u.tag.style.opacity=E<9&&!v?.35:1}}}}var r_="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",o_=280,Ks={go:.15,side:.25,turn:.06,high:.3};function jp(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(o_,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),d=n[Math.floor(h)],f=n[Math.min(n.length-1,Math.floor(h)+1)],u=h%1,m=Ie(d[0],f[0],u),_=Ie(d[1],f[1],u),g=Ie(d[2],f[2],u),x=d[3]+De(d[3],f[3])*u,v=1/0,E=o;for(let N=Math.max(0,o-10);N<=Math.min(i.length-1,o+45);N++){let G=(i[N].pos.x-m)**2+(i[N].pos.z-g)**2;G<v&&(v=G,E=N)}o=E;let y=i[o],w=m-y.pos.x,M=g-y.pos.z,p=w*y.r.x+M*y.r.z,b=Rt(Math.round(((o-s)*cn+w*y.t.x+M*y.t.z-a)/Ks.go),0,255);a+=b*Ks.go;let D=_-y.pos.y-Xn(y,p)-(w*y.t.x+M*y.t.z)*_T(i,o),R=b*65536+Rt(Math.round(p/Ks.side)+32,0,63)*1024+Rt(Math.round(De(Math.atan2(y.t.x,y.t.z),x)/Ks.turn)+16,0,31)*32+Rt(Math.round(D/Ks.high),0,31);for(let N of[262144,4096,64,1])l+=r_[Math.floor(R/N)%64]}return l}var _T=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/cn:0;function Qp(n,t,e){if(n.length%4||n.length<40||n.length>o_*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,d)=>h*64+r_.indexOf(d),0);o+=Math.floor(c/65536)*Ks.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*Ks.side,turn:(Math.floor(c/32)%32-16)*Ks.turn,high:c%32*Ks.high})}let a=(l,c,h)=>{let[d,f,u,m]=[c-1,c,c+1,c+2].map(_=>r[Rt(_,0,r.length-1)][l]);return f+.5*h*(u-d+h*(2*d-5*f+4*u-m+h*(3*(f-u)+m-d)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),d=Math.floor(h),f=h-d,u=Rt(s+a("gone",d,f)/cn,0,i.length-1.001),m=Math.floor(u),_=u-m,g=i[m],x=i[m+1],v=Rt(a("side",d,f),-8,8),E=Math.atan2(g.t.x,g.t.z),y=w=>Ie(g.pos[w]+g.r[w]*v,x.pos[w]+x.r[w]*v,_);return[y("x"),Ie(g.pos.y,x.pos.y,_)+Xn(g,v)+Math.max(0,Ie(r[d].high,r[d+1].high,f)),y("z"),E+De(E,Math.atan2(x.t.x,x.t.z))*_+Ie(r[d].turn,r[d+1].turn,f)]})}var Ir={Plain:{need:0,look:()=>0,glsl:"0.0"},Stripes:{need:0,look:n=>Math.abs(n)>.09&&Math.abs(n)<.3?1:0,glsl:"within( abs( p.x ), .09, .3 )"},"Two-tone":{need:2,look:(n,t)=>t<.68?1:0,glsl:"1.0 - soft( p.y, .68 )"},Flash:{need:4,look:(n,t,e)=>Math.abs(n)>.55&&Math.abs(t-.7-e*.035)<.15*(1-(e+2.2)/4.8)?1:0,glsl:"soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )"},Fade:{need:6,look:(n,t,e)=>ca.smoothstep(e,-1.2,1.7),glsl:"smoothstep( -1.2, 1.7, p.z )"},Slash:{need:9,look:(n,t,e)=>{let i=(e+t*.8+1.5)/.42;return i>0&&i<3&&i%1<.55?1:0},glsl:"within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )"},Checks:{need:12,look:(n,t,e)=>e<-.35&&(Math.floor(n/.22)+Math.floor(t/.22)+Math.floor(e/.22))%2?1:0,glsl:"( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )"}},tm=Object.keys(Ir),yT=`
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${tm.slice(1).map((n,t)=>`  if ( uPattern == ${t+1} ) return ${Ir[n].glsl};`).join(`
`)}
  return 0.0;
}
`,pf="1.5",a_=n=>n.setRGB(n.r**pf,n.g**pf,n.b**pf);function l_(n){let t={uPattern:{value:0},uSecond:{value:new Et(16777215)}},e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBody;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBody = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+yT).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );
diffuseColor.rgb = pow( diffuseColor.rgb, vec3( `+pf+" ) );")},t}var c_=(n,t,e)=>{n.uPattern.value=Math.max(0,tm.indexOf(t)),n.uSecond.value.set(e)},h_=(n,t,e,i)=>Ir[tm[n.uPattern.value]].look(t,e,i);var vT=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float most = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
if ( most > .5 ) outgoingLight *= ( .5 + .62 * ( 1. - exp( ( .5 - most ) / .62 ) ) ) / most;
#include <opaque_fragment>`)},xf=n=>Object.assign(new Il(n),{onBeforeCompile:vT}),MT=(n,t)=>new Re({color:new Et(n).multiplyScalar(t)}),u_=xf({color:857638,metalness:.7,roughness:.06,clearcoat:1}),mf=xf({color:14278374,metalness:1,roughness:.18}),bT=new Si({color:1316379,metalness:.2,roughness:.6}),f_=new Si({color:1052948,roughness:.85}),ST=MT(16773583,2.3),ET=new Si({color:14100014,roughness:.4});function gf(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],d=ca.clamp((t-r)/(a-r),0,1),f=a-r,u=(l-s)/Math.max(.001,a-i)*f,m=(h-o)/Math.max(.001,c-r)*f,_=d*d,g=_*d;return(2*g-3*_+1)*o+(g-2*_+d)*u+(-2*g+3*_)*l+(g-_)*m}}var Se=-2.16,qe=2.3,g_={Comet:{width:[[Se,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[qe,.8]],shoulder:[[Se,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[qe,.47]],deck:[[Se,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[qe,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Se,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[qe,.96]],shoulder:[[Se,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[qe,.72]],deck:[[Se,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[qe,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Se,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[qe,.6]],shoulder:[[Se,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[qe,.4]],deck:[[Se,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[qe,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Se,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[qe,1]],shoulder:[[Se,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[qe,.8]],deck:[[Se,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[qe,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Se,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[qe,.72]],shoulder:[[Se,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[qe,.52]],deck:[[Se,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[qe,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9},Pebble:{width:[[Se,.8],[-1.9,1.02],[-1.3,1.18],[-.7,1.16],[-.15,1.14],[.55,1.14],[1.35,1.16],[1.9,1],[qe,.74]],shoulder:[[Se,.86],[-1.9,1.02],[-1.3,1.12],[-.7,1.08],[-.15,1.04],[.55,1.02],[1.35,1.08],[1.9,.96],[qe,.74]],deck:[[Se,.94],[-1.9,1.08],[-1.3,1.16],[-.7,1.16],[-.15,1.14],[.55,1.12],[1.35,1.06],[1.9,.94],[qe,.74]],roof:[[-1.8,1.08],[-1.3,1.62],[-.6,1.94],[.1,1.94],[.75,1.62],[1.4,1.04]],from:-1.8,front:1.4,glassTail:-1.2,lift:0,wheel:.96,spokes:6,size:.8},Mammoth:{width:[[Se,1.08],[-1.9,1.1],[-1.3,1.12],[-.7,1.1],[-.15,1.08],[.55,1.08],[1.35,1.12],[1.9,1.1],[qe,1]],shoulder:[[Se,.9],[-1.9,.92],[-1.3,.94],[-.75,.95],[-.5,1.02],[.55,1.04],[1.35,1.06],[1.9,1.02],[qe,.9]],deck:[[Se,.9],[-1.9,.9],[-1.3,.9],[-.75,.92],[-.5,1.06],[.55,1.08],[1.35,1.06],[1.9,1.02],[qe,.9]],roof:[[-.62,1],[-.5,1.62],[-.1,1.76],[.35,1.72],[1.05,1.08]],from:-.62,front:1.05,glassTail:-.48,lift:.26,wheel:1.34,spokes:6}},wT=n=>({width:gf(n.width),shoulder:gf(n.shoulder),deck:gf(n.deck)}),js=.46,xa=[[1.36,.99],[-1.32,1.05]];function TT(n){let t=.32;for(let[e]of xa){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,js+Math.sqrt(s*s-i*i)))}return t}function AT({width:n,shoulder:t,deck:e},i){let s=n(i),r=TT(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function ga(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((d,f)=>{for(let u=e;u<=i;u++)r.push(n[f][u][0]*c,n[f][u][1],d)});for(let d=0;d<t.length-1;d++)if(s((t[d]+t[d+1])/2))for(let f=0;f<a-1;f++){let u=h+d*a+f,m=u+1,_=u+a,g=_+1;c>0?o.push(u,m,_,m,g,_):o.push(u,_,m,m,_,g)}}let l=new ve;return l.setAttribute("position",new Zt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function d_(n,t,e){let i=new Mi([...n.map(([r,o])=>new _t(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new _t(-r,o))]),s=new $r(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function p_(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new Be().compose(new $(i,s,r),new $i().setFromEuler(new Pi(o,a,l)),new $(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,Rr(e)]))}}}var fe=(n,t,e)=>new Mn(n,t,e),bn=(n,t,e=16,i=n)=>new Jn(n,i,t,e),RT={};function CT(n){let t=g_[n],e=wT(t),{width:i,deck:s}=e,r=p_(),o=[];for(let M=0;M<=72;M++)o.push(Se+(qe-Se)*M/72);let a=o.map(M=>AT(e,M));r.add("trim",ga(a,o,0,3)),r.add("paint",ga(a,o,3,9)),r.add("paint",d_(a[0],Se,!1)),r.add("paint",d_(a.at(-1),qe,!0));let l=gf(t.roof),c=[];for(let M=0;M<=40;M++)c.push(t.from+(t.front-t.from)*M/40);let h=c.map(M=>{let p=l(M),b=s(M)-.02,D=Math.max(0,p-b),R=Math.min(1,D/.5);return[[.86-.06*R,b],[.84-.26*R,b+D*.9],[(.84-.26*R)*.86,b+D*.975],[0,b+D]]});r.add("glass",ga(h,c,0,1)),r.add("paint",ga(h,c,1,2));let d=t.front-.72;r.add("paint",ga(h,c,2,3,M=>M>t.glassTail&&M<d)),r.add("glass",ga(h,c,2,3,M=>M<=t.glassTail||M>=d));for(let M of[-1,1]){let p=Math.max(t.glassTail+.1,-.62),b=s(p);r.add("paint",fe(.05,l(p)-b,.11),M*.71,(l(p)+b)/2-.02,p,0,0,M*.42);for(let D of[-.62,.62])r.add("trim",fe(.012,.42,.018),M*(i(D)+.003),.66,D,0,0,M*-.04);r.add("chrome",fe(.03,.03,.16),M*(i(-.42)+.005),.78,-.42)}let f=i(2.2),u=s(qe)-.43;if(r.add("trim",fe(f*1.85,.05,.24),0,.29,2.2),r.add("trim",fe(f*1.1,.1+u*.7,.05),0,.38+u*.3,2.31),n==="Pebble"){for(let M of[-1,1])r.add("chrome",bn(.2,.1,20),M*.56,.82,2.14,Math.PI/2-.12),r.add("head",bn(.155,.1,20),M*.56,.825,2.16,Math.PI/2-.12);r.add("chrome",fe(.5,.03,.03),0,.62,2.32),r.add("chrome",fe(.38,.03,.03),0,.54,2.32)}else if(["Badger","Thumper","Mammoth"].includes(n)){r.add("trim",fe(f*1.8,.2,.04),0,s(qe)-.13,2.3);for(let M of n!=="Thumper"?[-.66,.66]:[-.76,-.5,.5,.76])r.add("chrome",bn(.115,.05,18),M,s(qe)-.13,2.32,Math.PI/2),r.add("head",bn(.09,.05,18),M,s(qe)-.13,2.335,Math.PI/2);for(let M of[-.2,-.13,-.06])r.add("chrome",fe(.74,.014,.03),0,s(qe)+M,2.325)}else if(n==="Wisp")r.add("head",fe(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let M of[-.54,.54])r.add("trim",fe(.56,.04,.24),M*f/.85,s(2.04)+.012,2.04,.36,M>0?.14:-.14),r.add("head",fe(.46,.045,.085),M*f/.85,s(2.07)+.032,2.07,.36,M>0?.14:-.14);for(let M of[-1,1]){if(r.add("trim",fe(.12,.1,1.5),M*1,.33,0),n==="Comet"||n==="Arrow")for(let D=0;D<3;D++)r.add("trim",fe(.05,.035,.5),M*(i(-.9)-.06+D*.012),.56+D*.085,-.9,.12);let p=s(t.front-.28)+.1,b=i(t.front-.28);r.add("trim",fe(.2,.035,.05),M*(b-.14),p-.03,t.front-.28),r.add("paint",fe(.14,.085,.1),M*b,p,t.front-.28,0,M*.2)}let m=i(Se),_=s(Se)-.16;if(r.add("trim",fe(m*1.8,.26,.05),0,_-.02,Se-.015),n==="Badger"||n==="Pebble")for(let M of[-1,1])for(let p of[0,.15])r.add("brake",bn(.075,.05,16),M*(m-.2),_-.08+p,Se-.04,Math.PI/2);else if(n==="Thumper")for(let M of[-1,1])for(let p=0;p<3;p++)r.add("brake",fe(.15,.16,.04),M*(m-.2-p*.2),_,Se-.045);else{if(r.add("brake",fe(m*1.67,.085,.04),0,_+.02,Se-.045),n==="Comet")for(let M of[-.72,.72])r.add("brake",fe(.3,.05,.04),M,_-.08,Se-.045);if(n==="Arrow")for(let M of[-1,1])r.add("brake",bn(.07,.05,16),M*.62,_-.1,Se-.04,Math.PI/2)}r.add("chrome",fe(.44,.12,.02),0,_-.085,Se-.05),r.add("trim",fe(.34,.05,.02),0,_-.085,Se-.055),r.add("trim",fe(1.7,.14,.3),0,.36,Se+.08,-.25);for(let M of[-.24,0,.24])r.add("trim",fe(.035,.13,.36),M,.31,Se);for(let M of[-.55,.55])r.add("chrome",bn(.095,.2),M,.47,Se-.04,Math.PI/2),r.add("trim",bn(.068,.02),M,.47,Se-.145,Math.PI/2);for(let[M,p]of xa)for(let b of[-1,1])r.add("trim",bn(.25,.04,20),b*(p+.08),js,M,0,0,Math.PI/2),r.add("caliper",fe(.07,.14,.2),b*(p+.125),js+.15,M);if(n==="Comet"){let M=new Mi;M.moveTo(-.22,0),M.quadraticCurveTo(.02,.09,.22,.02),M.quadraticCurveTo(0,-.02,-.22,0);let p=new Gs(M,{depth:2.08,bevelEnabled:!1,curveSegments:6});p.translate(0,0,-1.04),p.rotateY(-Math.PI/2),r.add("paint",p,0,1.27,-1.93,-.08);for(let b of[-1,1])r.add("trim",fe(.05,.2,.46),b*1.05,1.3,-1.93),r.add("trim",fe(.07,.3,.16),b*.66,1.11,-1.89,-.2);for(let b=0;b<5;b++)r.add("trim",fe(.9,.03,.06),0,s(-1.34-b*.12)+.03,-1.34-b*.12)}else if(n==="Badger"){r.add("paint",fe(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",fe(1,.05,.09),0,1.57,.02);for(let p of[-.36,-.12,.12,.36])r.add("trim",fe(.19,.14,.09),p,1.65,.02),r.add("head",fe(.14,.09,.02),p,1.65,.07);for(let p of[-1,1])r.add("trim",fe(.36,.32,.04),p*1.02,.3,-1.92);let M=new Dn(.62,.055,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[p]of xa)for(let b of[-1,1])r.add("trim",M,b*(i(p)-.01),js-.02,p)}else if(n==="Thumper"){let M=(p,b,D)=>{for(let R of[-1,1])for(let N=0;N<16;N++){let G=p+(b-p)*N/16,A=p+(b-p)*(N+1)/16,I=D(G),z=D(A);r.add("trim",fe(.2,.012,Math.hypot(A-G,z-I)+.012),R*.2,(I+z)/2+.034,(G+A)/2,-Math.atan2(z-I,A-G))}};M(t.front,qe-.06,s),M(t.glassTail,d,p=>l(p)-.03),r.add("paint",fe(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",fe(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",fe(2,.07,.26),0,s(Se)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",fe(1.7,.045,.3),0,1.16,-2,-.1);for(let M of[-1,1])r.add("paint",fe(.045,.32,.3),M*.84,1.02,-1.98,-.15),r.add("trim",fe(.03,.1,1.1),M*(i(1.36)-.02),.4,.55)}else if(n==="Pebble"){for(let M of[-1,1])r.add("chrome",fe(.04,.04,.9),M*.42,1.98,-.3);for(let M of[-.62,0])r.add("chrome",fe(.88,.03,.04),0,2,M);r.add("caliper",fe(.66,.22,.44),0,2.12,-.32);for(let M of[-1,1])r.add("trim",fe(.05,.235,.455),M*.2,2.12,-.32);r.add("trim",bn(.012,.7,6),.6,1.75,-1.4,-.3),r.add("head",new Yi(.055,1),.6,2.1,-1.51)}else if(n==="Mammoth"){for(let p of[-1,1])r.add("paint",fe(.1,.34,1.5),p*1.03,1.05,-1.38),r.add("trim",fe(.13,.04,1.52),p*1.03,1.235,-1.38);r.add("paint",fe(2,.34,.09),0,1.05,-2.1),r.add("trim",fe(1.94,.03,1.42),0,.925,-1.38);for(let p of[-1,1])r.add("trim",bn(.05,.72,10),p*.82,1.52,-.86),r.add("trim",bn(.045,.95,10),p*.82,1.45,-1.18,.72);r.add("trim",bn(.05,1.7,10),0,1.86,-.86,0,0,Math.PI/2);for(let p of[-.54,-.18,.18,.54])r.add("trim",bn(.12,.1,14),p,1.98,-.86,Math.PI/2),r.add("head",bn(.095,.1,14),p,1.98,-.84,Math.PI/2);for(let p of[-.42,.42])r.add("chrome",bn(.04,.62,10),p,.62,2.44);for(let p of[.4,.66,.92])r.add("chrome",bn(.04,p>.9?.9:1.5,10),0,p,2.45,0,0,Math.PI/2);r.add("trim",bn(.05,.95,10),1,1.42,.78),r.add("trim",fe(.13,.13,.16),1,1.9,.82);let M=new Dn(.64,.07,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[p]of xa)for(let b of[-1,1])r.add("trim",M,b*(i(p)-.01),js-.02,p);r.add("caliper",bn(.3,.16,16),-.35,1.03,-1.5),r.add("rubber",new Dn(.36,.14,8,18),-.35,1.06,-1.5,Math.PI/2)}else{let M=new Mi;M.moveTo(-.5,0),M.lineTo(.45,0),M.lineTo(-.4,.42),M.lineTo(-.55,.4);let p=new Gs(M,{depth:.05,bevelEnabled:!1});p.translate(0,0,-.025),p.rotateY(-Math.PI/2);for(let b of[-1,1])r.add("paint",p,b*.9,.96,-1.65),r.add("paint",bn(.04,.75,12,.2),b*.42,1.02,-1.45,-Math.PI/2+.2)}let g=[[.27,-.2],[.4,-.22],[.455,-.17],[js,-.08],[js,.08],[.455,.17],[.4,.22],[.27,.2]].map(([M,p])=>new _t(M,p)),x=new Rl(g,24);x.rotateZ(Math.PI/2);let v=p_(),E=t.spokes,y=new Dn(.29,.035,8,24);y.rotateY(Math.PI/2);for(let M of[-1,1]){v.add("rim",y,M*.19);for(let p=0;p<E*2;p++){let b=(Math.floor(p/2)/E+(p%2?.2:-.2)/E)*Math.PI*2;v.add("rim",fe(.035,.27,.15/E+.006),M*.19,Math.cos(b)*.15,Math.sin(b)*.15,b)}v.add("rim",bn(.085,.05,12),M*.2,0,0,0,0,Math.PI/2)}let w=(M,p)=>{let b=new vr(M,p,12,1,!0);return b.translate(0,p/2,0),b.rotateX(-Math.PI/2),b};return{lamp:_,body:r.merged(),tyre:x,rim:v.merged().rim,flameOuter:w(.2,2),flameInner:w(.11,1.1)}}var x_=(n,t)=>new Re({color:new Et(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:si,depthWrite:!1,side:Ue}),IT=x_(16738836,1.15),PT=x_(3120383,1.25),LT=new Di({map:Ys(),color:16722462,transparent:!0,opacity:0,blending:si,depthWrite:!1});function em(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=xf({color:t,metalness:.75,roughness:.24,envMap:mf.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var m_=85,DT=new ii({vertexColors:!0});function NT(n,t,e,i){let s=i.uSecond.value,r=new Et,o={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462,caliper:14100014,rubber:1052948},a=[],l=new Et,c=(d,f,u=0,m=0,_=0,g=1)=>{let x=d.index?d.toNonIndexed():d.clone(),v=x.attributes.position.count,E=new Float32Array(v*3);l.set(f);for(let y=0;y<v;y++)l.toArray(E,y*3);if(f===e)for(let y=0,w=x.attributes.position;y<v;y++)a_(r.copy(l).lerp(s,h_(i,w.getX(y),w.getY(y),w.getZ(y)))).toArray(E,y*3);x.deleteAttribute("uv"),x.scale(g,g,g),x.translate(u,m,_),x.setAttribute("color",new Ye(E,3)),a.push(x)};for(let[d,f]of Object.entries(n.body))o[d]!==void 0&&c(f,o[d],0,t.lift,0);for(let[d,f]of xa)for(let u of[-1,1]){let m=[u*f,js*t.wheel,d,t.wheel];c(n.tyre,1052948,...m),c(n.rim,13225430,...m)}let h=new se(Rr(a).scale(t.size||1,t.size||1,t.size||1),DT);return h.castShadow=!0,h.visible=!1,a.forEach(d=>d.dispose()),h}function nm(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?m_-10:m_);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function hc(n,t,e="Plain",i=16777215){let s=n.userData;if(s.skin.color.set(t),c_(s.art,e,i),s.far){s.far.geometry.dispose(),s.far.removeFromParent(),s.far=null,s.body.visible=!0;for(let r of s.wheels)r.hub.visible=!0}}function Is(n=15659509,t=!1,e="Comet"){let i=g_[e],s=RT[e]||=CT(e),r=new Le,o=new Le,a=i.size||1;r.add(o);let l=new Le;l.position.y=i.lift,l.scale.setScalar(a),o.add(l),r.rotation.order="YXZ";let c=xf({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),h=l_(c),d=new Si({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),f={paint:c,trim:bT,glass:u_,chrome:mf,head:ST,brake:d,caliper:ET,rubber:f_};for(let[x,v]of Object.entries(s.body)){let E=new se(v,f[x]);E.castShadow=x==="paint"||x==="trim",E.receiveShadow=x==="paint",l.add(E)}let u=[],m=[];for(let[x,v]of xa)for(let E of[-1,1]){let y=new Le,w=new Le;y.position.set(E*v*a,js*i.wheel*a,x*a),y.scale.setScalar(i.wheel*a),y.add(w);let M=new se(s.tyre,f_);M.castShadow=!0;let p=new se(s.rim,mf);m.push(p),w.add(M,p),r.add(y),u.push({hub:y,spin:w,front:x>0})}let _=[];for(let x of[-.55,.55]){let v=new Le;v.position.set(x,.47,Se-.14),v.visible=!1,v.add(new se(s.flameOuter,IT),new se(s.flameInner,PT)),l.add(v),_.push(v)}let g=new qi(LT.clone());if(g.position.set(0,s.lamp,Se-.12),g.scale.set(2.6,.7,1),g.visible=!1,l.add(g),t){let x=new Re({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(v=>{v.isMesh&&(v.material=x,v.castShadow=v.receiveShadow=!1)})}return r.userData={art:h,makeFar:()=>NT(s,i,c.color,h),body:o,wheels:u,rims:m,flames:_,halo:g,skin:c,brake:d,shiny:[c,u_,mf]},r}var cs={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}},Pebble:{about:"Tiny bubble car: nitro fills faster, lower top speed",top:-3,accel:1.16,grip:1.12,loose:1,fill:1.4,need:{medals:7,wheels:18}},Mammoth:{about:"Monster pickup: barriers barely slow it down",top:-1,accel:1.06,grip:.96,loose:1.4,tough:!0,need:{medals:11,wheels:32}}},so={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},im={Bronze:1,Silver:2,Gold:3},ro=()=>{let n=gt.get("tour");return n&&typeof n=="object"?n:{}},__=(n,t)=>{let e=im[n]||0;e>(gt.get("rank")||0)&&gt.set("rank",e);let i=ro();t.startsWith("tour-")&&e>(i[t]||0)&&gt.set("tour",{...i,[t]:e})},sm=n=>Object.keys(im).find(t=>im[t]===n)||"",UT=()=>(gt.get("wheels")?.length||0)+(gt.get("wheels-isles")?.length||0),rm=n=>{let t=cs[n].need;if(!t)return!0;let e=Object.values(ro());return UT()>=t.wheels||t.medal&&(gt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},y_=n=>{let t=cs[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var om=[{name:"Apex Annie",medal:"Gold",ease:1.07,body:"Arrow",paint:15906852,art:"Flash",second:2303534,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",ease:1.18,body:"Thumper",paint:10135480,art:"Stripes",second:2572395,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",ease:1.36,body:"Badger",paint:13201727,art:"Two-tone",second:15853264,top:50,corner:40,accel:13,lane:0}];function v_(n){return om.map(t=>{let e=Is(t.paint,!1,t.body);return hc(e,t.paint,t.art,t.second),n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function FT({S:n,start:t,finish:e}){let i=n.reduce((s,r)=>s+Math.min(1,Math.abs(r.curve)/.02),0)/n.length;return(e-t)*cn/(53.5+17*i)}function M_(n,t){let{S:e,start:i,finish:s}=t,r=FT(t);for(let o of n){let a=t.biome.slick?.5+t.biome.slick/2:1,l=e.map(d=>Math.min(o.top,Math.sqrt(o.corner*a/Math.max(Math.abs(d.curve),1e-4))));for(let d=l.length-2;d>=0;d--)l[d]=Math.min(l[d],Math.sqrt(l[d+1]**2+44*cn));l[i]=0;for(let d=i+1;d<l.length;d++)l[d]=Math.min(l[d],Math.sqrt(l[d-1]**2+2*o.accel*cn));o.times=new Array(e.length).fill(0);for(let d=i+1;d<e.length;d++)o.times[d]=o.times[d-1]+cn/Math.max(3,(l[d]+l[d-1])/2);let c=r*o.ease/o.times[s],h=l.map(d=>d/c);o.times=o.times.map(d=>d*c),o.finishTime=o.times[s],BT(o,t,h,a/c/c)}}var OT={Gold:.955,Silver:.985,Bronze:1.035};function b_(n,t,e){let i=n.find(r=>r.medal==="Bronze").finishTime,s=Math.min(t*i,e?e*1.03:1/0);for(let r of n)r.form=Math.min(1,r.finishTime/(s*OT[r.medal]))}var _f=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function BT(n,t,e,i){let{S:s}=t,r=s.length,o=_f(s.map((u,m)=>Rt(n.lane*(1-Math.min(1,n.times[m]/6)*.6)+u.curve*180,-5.5,5.5)),3);for(let u of t.hazards){let m=o[u.i]>=u.off?1:-1,_=3.2;if(Math.abs(o[u.i]-u.off)>_)continue;let g=Math.abs(u.off+m*_)<6?u.off+m*_:u.off-m*_;for(let x=-30;x<=22;x++){let v=u.i+x;if(v<0||v>=r)continue;let E=Rt(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[v]=Ie(o[v],g,E*E*(3-2*E))}}let a=s.map((u,m)=>[u.pos.x+u.r.x*o[m],u.pos.z+u.r.z*o[m]]),l=a.map((u,m)=>{let _=a[Math.min(m,r-2)],g=a[Math.min(m,r-2)+1];return Math.atan2(g[0]-_[0],g[1]-_[1])}),c=_f(l.map((u,m)=>m?De(l[m-1],u)/cn:0),3),h=_f(c.map((u,m)=>Math.sign(u)*.34*Rt((e[m]*e[m]*Math.abs(u)/(n.corner*i)-.62)/.3,0,1)),5),d=_f(e.map((u,m)=>m<r-1?(e[m+1]**2-u*u)/(2*cn):0),2),f=[];for(let u=1;u<r-1;u++)s[u].lift-s[u+1].lift>1&&f.push({at:n.times[u],y:s[u].y,up:(s[u].y-s[u-1].y)/cn*e[u]});n.plan={line:o,h:l,bend:c,slip:h,push:d,v:e,jumps:f,pull:t.biome.gravity||30}}function yf(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=Rt((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1;else{let d=(h.i-i)*cn,f=Math.sign(d)*Rt((Math.abs(d)-30)/1500,0,.06);h.clock+=e*(1-f*a)*(h.form||1),h.chasing=f*a<-.02;let u=0,m=h.plan.line[h.i];for(let _ of s?[c,...n]:[]){let g=_===c?_.side:_.plan.line[_.i]+_.dodge,x=m+h.dodge-g;_!==h&&Math.abs(h.i-_.i)*cn<5.5&&Math.abs(x)<2.7&&(u+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=Rt(h.dodge+(u?u*5:-h.dodge*.8)*e,-6-m,6-m)}vf(h,t)}}function vf(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=g=>Ie(g[s],g[s+1],c),c=Rt((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,d=n.car.userData;n.x=Ie(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Ie(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let f=Ie(r.y,o.lift<r.lift-1?r.y:o.y,c)+Xn(r,h),u=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/cn;n.air=!1;for(let g of a.jumps){let x=i-g.at,v=g.y+g.up*x-a.pull/2*x*x;x>0&&x<4&&v>f&&(f=v,u=(g.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,f,n.z);let m=a.h[s]+De(a.h[s],a.h[s+1])*c,_=l(a.bend);n.car.rotation.set(-Math.atan(u),m+n.slip,n.air?0:Math.atan(r.bank)),d.body.rotation.z=Rt(n.v*n.v*_/42,-1,1)*.085,d.body.rotation.x=-Rt(n.push/36,-1,1)*.065,n.braking=n.push<-7,d.brake.emissiveIntensity=n.braking?3.4:2,d.halo.visible=n.braking;for(let g of d.wheels)g.spin.rotation.x=i*40,g.front&&(g.hub.rotation.y=Rt(_*9-n.slip*1.1,-.5,.5))}var mi=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"}],uc={Relaxed:.93,Normal:1,Expert:1.05},S_=[10,7,5,3],oo="You",am=(n,t)=>({k:n,level:t,race:0,points:Object.fromEntries([oo,...om.map(e=>e.name)].map(e=>[e,0])),last:[]}),Mf=n=>`tour-${mi[n.k].tracks[n.race]}${mi[n.k].how||""}`,_a=n=>n.race>=mi[n.k].tracks.length,kT={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function E_(n,t){let[e,i]=kT[t.medal],s=pn(Bn(`cup ${n.k} ${n.race} ${t.name}`))();return(e+(i-e)*s)*uc[n.level]}function w_(n,t){t.forEach((e,i)=>{n.points[e]+=S_[i]}),n.last=t,n.race++,gt.set("cupNow",_a(n)?null:n)}var lm=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:S_[n.last.indexOf(t)]||0})),ao=()=>{let n=gt.get("cups");return n&&typeof n=="object"?n:{}};function T_(n,t){let e=ao(),i=mi[n.k].name;t<(e[i]||9)&&gt.set("cups",{...e,[i]:t})}function bf(){let n=gt.get("cupNow"),t=n&&mi[n.k]&&uc[n.level]&&am(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||_a(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var cm={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function A_(n){let t=ao(),e=bf();return mi.map((i,s)=>{let r=document.createElement("button"),o=document.createElement("strong"),a=document.createElement("span"),l=document.createElement("small");o.textContent=`${i.emoji} ${i.name}`,a.textContent=i.tracks.map(d=>`${(i.how==="s"?eo(Kn[d-1][1]):Ze[Kn[d-1][1]]).emoji} ${Kn[d-1][0]}`).join(", ");let c=t[i.name],h=c?`${cm[c]||""} Best: ${["1st","2nd","3rd","4th"][c-1]}`:`Win it for ${i.prize} paint`;return l.textContent=e?.k===s?`Continue: race ${e.race+1} of ${i.tracks.length}`:h,r.type="button",r.className="cuppick",r.append(o," ",a," ",l),r.onclick=()=>n(s),r})}var R_=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],zT=[14723374,12174550,12154431];function C_(n){let t=null,e=0,i=new $;function s(){t=new Le,R_.slice(0,3).forEach(({x:o,h:a},l)=>{oi(3.7,a,5.6,1778227,o,a/2,0,t),oi(3.8,.12,5.7,zT[l],o,a-.04,0,t);let c=pa(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:d,car:f},u)=>{let{x:m,h:_,z:g=0}=R_[u],x=new $(m,_+.02,g).applyAxisAngle(new $(0,1,0),c).add(t.position);d?h={x:x.x,y:x.y,z:x.z,h:c}:(f.position.copy(x),f.rotation.set(0,c,0),f.visible=!0,r(f.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var fc=20,Sf=["TV","Chase","Low","Above","Free"],I_=["roadside","low","roadside","above","front","roadside","chase","circle"],D_=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],P_=10,L_=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function N_(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,d=0,f=0,u=0,m=new $,_=new $;function g(y,w,M){let p=Math.max(0,w),b=1/0;for(let D=p;D<=Math.min(t.n,M);D++){let R=t.S[D].pos,N=(R.x-y[0])**2+(R.z-y[2])**2;N<b&&(b=N,p=D)}return p}let x=(y,w=y.i)=>{let M=t.S[w];return(y.x-M.pos.x)*M.r.x+(y.z-M.pos.z)*M.r.z};function v(y){let w=n.position,M=g([w.x,0,w.z],y.i-10,y.i+10),p=t.S[M],b=x(w,M),D=b-Rt(b,-de-.3,de+.3);w.x-=p.r.x*D,w.z-=p.r.z*D,w.y=Math.max(w.y,p.y+Xn(p,b)+.5)}function E(y,w,M){h-=M;let p=c==="roadside"&&y.i>u&&Math.hypot(m.x-y.x,m.z-y.z)>46;if(h>0&&!p)return c;let b=D=>t.S.slice(y.i,y.i+D).some(R=>R.tunnel);if(c=I_[l++%I_.length],h=4.2+l*7%5*.4,d=y.h,c==="roadside"){let D=y.i+Math.round(Rt(w*1.5,24,88)/cn),R=l%4<2?1:-1,N=0,G=0;for(let A=0;A<24&&!G;A++){let I=D+(A>>1)*2,z=A%2?-R:R;!t.beside.some(([q,F,H])=>F===z&&Math.abs(q-I)<=H)&&!t.S.slice(Math.max(0,I-30),I+4).some(q=>q.lift)&&(N=I,G=z)}if(!G||N>t.n-3||b(N-y.i+14))c="low";else{let A=t.S[N],I=G*(de+2.6);m.set(A.pos.x+A.r.x*I,A.pos.y+Xn(A,I)+1.8+l%3*.9,A.pos.z+A.r.z*I),u=N,h=7}}else(c==="above"||c==="circle")&&b(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/fc)},load(y){({track:t,path:e,tape:i=null,hits:s=[]}=y),l=0,this.seek(0)},seek(y){r=Rt(y,0,this.length),a=0,h=0;let w=Math.floor(r*fc);o=i?i[w][0]:g(e[w],0,t.n)},play(y){return this.paused?!1:r>=this.length?(a+=y)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+y*this.speed),!1)},pose(y,w){let M=Math.min(e.length-2,Math.floor(r*fc)),p=Rt(r*fc-M,0,1),b=H=>e[Rt(H,0,e.length-1)],[D,R,N,G]=[M-1,M,M+1,M+2].map(b),A=Math.hypot(N[0]-R[0],N[2]-R[2])>12;y.x=A?R[0]:L_(D[0],R[0],N[0],G[0],p),y.z=A?R[2]:L_(D[2],R[2],N[2],G[2],p),y.y=A?R[1]:Ie(R[1],N[1],p),y.h=R[3]+De(R[3],N[3])*p;let I=r>=this.length||A?0:fc;if(y.vx=(N[0]-R[0])*I,y.vz=(N[2]-R[2])*I,y.vy=(N[1]-R[1])*I,!i)return y.i=o=g(R,o-2,o+12),y.drifting=y.air=!1,y.boost=y.steer=y.charge=0,null;let z=i[M],q=i[M+1]||z,F=H=>Ie(z[H],q[H],p);return y.i=z[0],y.drifting=!!z[1],y.boost=z[2],y.air=!!z[3],y.steer=F(4),y.charge=z[5],y.lead=F(6),w.roll=F(7),w.pitch=F(8),w.y=F(9),y.drifting&&(y.h-=y.steer*.2),z.slice(P_).map((H,U)=>F(P_+U))},hitsSoFar:()=>s.filter(y=>y.at<=r),film(y,w){let M=Math.hypot(y.vx,y.vz),p=n.aspect<1?1.35:1;d+=De(d,y.h)*(1-Math.exp(-7*w)),f+=w*.3;let b=(N,G,A)=>n.position.set(y.x+Math.sin(N)*G*p,y.y+A,y.z+Math.cos(N)*G*p),D=50;_.set(y.x,y.y+.8,y.z);let R=this.shot==="TV"?E(y,M,w):this.shot.toLowerCase();if(R==="roadside")n.position.copy(m),D=Rt(Math.atan(5.5*p/Math.max(4,m.distanceTo(_)))*115,12,62);else if(R==="chase")b(d+Math.PI,7.4,2.7),_.y+=.5,D=62;else if(R==="low")b(d+Math.PI*(x(y)>0?1.2:.8),5,.75),_.x+=Math.sin(y.h)*3,_.z+=Math.cos(y.h)*3,D=66;else if(R==="front")b(d+.35,6.4,1.3),D=56;else if(R==="above")b(d+Math.PI*.85,19,15),D=44;else if(R==="circle")b(f,9.5,2.6),D=52;else{let{yaw:N,up:G,far:A}=this.free,I=Math.cos(G)*A;n.position.set(y.x+Math.sin(N)*I,y.y+.7+Math.sin(G)*A,y.z+Math.cos(N)*I)}["chase","low","front","circle"].includes(R)&&v(y),n.lookAt(_),n.fov=D,n.updateProjectionMatrix()}}}async function U_(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)return"The photo could not be made.";let d=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[d]}))try{return await navigator.share({files:[d]}),""}catch(u){if(u.name==="AbortError")return""}let f=document.createElement("a");return f.href=URL.createObjectURL(h),f.download=e,f.click(),setTimeout(()=>URL.revokeObjectURL(f.href),1e4),"Photo saved to your downloads."}var ya={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},F_=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,O_=()=>Object.fromEntries(Object.entries(ya).map(([n,[,t]])=>[n,[...t]])),Oi=O_();{let n=gt.get("keys");n&&Object.keys(ya).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>F_.test(e)))&&(Oi=Object.fromEntries(Object.keys(ya).map(t=>[t,n[t].slice(0,2)])))}var Ef=n=>Object.keys(Oi).find(t=>Oi[t].includes(n));function B_(n,t){if(!F_.test(t))return!1;let e=Oi[n][0],i=Ef(t);return i===n?Oi[n].sort((s,r)=>(r===t)-(s===t)):(i&&(Oi[i]=Oi[i].filter(s=>s!==t),Oi[i].length||(Oi[i]=[e])),Oi[n][0]=t),gt.set("keys",Oi),!0}function k_(){Oi=O_(),gt.drop(n=>n==="keys")}var z_=null,H_=async()=>{try{z_=await navigator.keyboard?.getLayoutMap?.()}catch{}},hm={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},HT=n=>(!hm[n]||hm[n].length===1&&!n.startsWith("Arrow"))&&z_?.get(n)?.toUpperCase()||hm[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),qn=n=>[...new Set(Oi[n].map(HT))];var V_="BOOTSPRINT1.",lo=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,wf=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},va=(n,t,e=()=>!1)=>{let i={...wf(n)};for(let[s,r]of Object.entries(wf(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&lo(r)&&(i[s]=lo(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},um=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),Tf={tour:va,stats:va,eventWins:va,cups:(n,t)=>va(n,t,()=>!0),events:(n,t)=>va(n,t,e=>e.startsWith("trial")),"events-isles":(n,t)=>va(n,t,e=>e.startsWith("trial")),wheels:(n,t)=>um(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),"wheels-isles":(n,t)=>um(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),badges:(n,t)=>um(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!lo(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of["rank","jump","jump-isles",...[0,1,2].flatMap(t=>["trap"+t,"trap-isles"+t])])Tf[n]=(t,e)=>lo(e)?lo(t)?Math.max(t,e):e:t;var GT=new RegExp(`^(?:${cc})$`);async function W_(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var G_=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},VT=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function X_(){let n={best:{}};for(let e in Tf){let i=gt.get(e);i!==null&&(n[e]=i)}for(let e of gt.names())if(e.startsWith("best4.")&&!e.includes("practice")){let i=gt.get(e);lo(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return V_+(typeof CompressionStream=="function"?"z"+G_(await W_(t,new CompressionStream("deflate-raw"))):"p"+G_(t))}async function $_(n){let t=new RegExp(`${V_.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=VT(t[2]);if(t[1]==="z"&&(s=await W_(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=wf(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}for(let s in Tf)if(e[s]!==void 0&&e[s]!==null){let r=Tf[s](gt.get(s),e[s]);r!=null&&gt.set(s,r)}let i=0;for(let[s,r]of Object.entries(wf(e.best)).slice(0,1e3)){if(!GT.test(s)||!Array.isArray(r)||!r.every(lo)||r[0]<20||r.length>8)continue;let o=gt.get("best4."+s);o&&o.time<=r[0]||(gt.set("best4."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var Yn=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),Y_=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,jn=()=>Y_(new Date),WT=()=>{let n=new Date;return n.setDate(n.getDate()-1),Y_(n)};function fm(){let n=gt.get("streak");return n&&(n.day===jn()||n.day===WT())?n.n|0:0}function Z_(){let n=gt.get("streak");if(n?.day===jn())return n.n|0;let t=fm()+1;return gt.set("streak",{day:jn(),n:t}),t}function J_(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function K_(n){let t=new RegExp(`^#race=(${cc}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function dm(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function j_(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var Ma={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},q_=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function Q_({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:d}){let f=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":""}`:" practice",u=[`\u{1F525} ${q_(l,"drift boost")}`,c?`\u{1F4A5} ${q_(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+f,`${i} ${e}`,`${Ma[r||""]} ${Yn(s)}, ${o} place`,a.map(m=>Ma[m]).join(""),u.join("  "),d&&`Beat my time: ${d}`].filter(Boolean).join(`
`)}var ny=n=>{let t=gt.get(n);return t&&typeof t=="object"?t:{}},ba=ny("stats"),Rf=ny("goals"),Sa=!1;function Cf(){let n=jn();return Rf.day!==n&&(Rf={day:n,n:{},done:[]}),Rf}var pm=!1,mm=n=>{pm=n};function hn(n,t=1){if(pm)return;let e=Cf();ba[n]=(ba[n]||0)+t,e.n[n]=(e.n[n]||0)+t,Sa=!0}function dc(n,t){if(pm)return;let e=Cf();t>(ba[n]||0)&&(ba[n]=t,Sa=!0),t>(e.n[n]||0)&&(e.n[n]=t,Sa=!0)}function tr(){!Sa||tr.off||(Sa=!1,gt.set("stats",ba),gt.set("goals",Rf))}function gm(){Sa=!1,tr.off=!0}var He=n=>ba[n]||0,Qs=n=>n===1?"":"s",ty=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${Qs(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${Qs(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${Qs(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${Qs(n)}`,[1,2]],["km",n=>`Drive ${n} km`,[6,9,15]],["roamKm",n=>`Drive ${n} km in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${Qs(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${Qs(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${Qs(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${Qs(n)} in free roam`,[1,2]],...Object.entries(Ze).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${Qs(e)} in ${t.label}`,[1,2]])];function If(){let n=Cf(),t=pn(Bn("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[i,s,r]=ty[Math.floor(t()*ty.length)];e.some(o=>o[0]===i)||e.push([i,s,r[Math.floor(t()*r.length)]])}return e.map(([i,s,r],o)=>({text:s(r),n:r,have:Math.min(r,n.n[i]||0),done:n.done.includes(o)}))}function xm(){let n=If().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)Cf().done.push(t.i),hn("stars");return n.length&&tr(),n}var co=()=>Math.floor(He("stars")),XT=()=>(gt.get("wheels")?.length||0)+(gt.get("wheels-isles")?.length||0),Af=(n,t=1)=>Object.entries(ro()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,ey=()=>Object.values(ao()).filter(n=>n===1).length,$T=[["\u{1F3C1}","First Finish","Finish a race",()=>He("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>He("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>He("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>He("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>He("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>He("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>He("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>He("passed"),100],["\u{1F680}","Flat Out","Reach 285 km/h",()=>He("top"),285],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>He("clean"),10],["\u{1F6E3}\uFE0F","Road Trip","Drive 500 km",()=>He("km"),500],["\u{1F949}","Medal Wall",`Win a medal on all ${Kn.length} tracks`,()=>Af(""),Kn.length],["\u{1F947}","Golden",`Win gold on all ${Kn.length} tracks`,()=>Af("",3),Kn.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>Af("s$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>Af("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",ey,1],["\u{1F451}","Clean Sweep",`Win all ${mi.length} cups`,ey,mi.length],["\u{1F6DE}","Explorer","Find all 48 gold wheels in the open maps",XT,48],["\u{1F5FA}\uFE0F","Open Road","Win a medal in all 20 events in the open maps",()=>Object.keys(gt.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>He("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>He("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>He("duels"),10],["\u{1F3B3}","Strike","Knock over all 10 pins in one go in an open map",()=>He("strike"),1],["\u{1F528}","Wrecking Ball","Knock over 300 things in the open maps",()=>He("smash"),300]],pc=()=>$T.map(([n,t,e,i,s])=>({icon:n,name:t,how:e,n:s,have:Math.min(s,i()),won:i()>=s}));function _m(){let n=gt.get("badges")||[],t=pc().filter(e=>e.won&&!n.includes(e.name));return t.length&&gt.set("badges",[...n,...t.map(e=>e.name)]),t}function iy(){gt.drop(e=>/^best4\.practice-/.test(e));let n=new Date;n.setDate(n.getDate()-14);let t=n.toISOString().slice(0,10);for(let e of gt.names())if(/^best4\.\d{4}-/.test(e)&&e.slice(6)<t){let i=gt.get(e);i?.path&&gt.set(e,{time:i.time,splits:i.splits})}}var qT={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},mc=[56,20,56],sy={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},YT=sy.rain.drops,ZT=120,ym=30,vm=1400;function ry(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(U,X)=>{let L=Math.random()*Math.PI*2,J=4+Math.random()*7;i.set([Math.cos(L)*J,Math.sin(L)*J*.65,X],U*3)};for(let U=0;U<70;U++)r(U,-5-Math.random()*40);let o=new ve;o.setAttribute("position",new Ye(s,3));let a=new xr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new Wr(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:ZT},()=>{let U=new qi(new Di({map:Ys(),transparent:!0,depthWrite:!1}));return U.visible=!1,n.add(U),{m:U,life:0,max:1,v:new $,grow:0,alpha:1}}),h=new bi(.38,1);h.rotateX(-Math.PI/2);let d=new Ni(h,new Re({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),vm);d.frustumCulled=!1,d.count=0,n.add(d);let f=[null,null],u=new tn,m=new $,_=new Float32Array(ym*6),g=new ve;g.setAttribute("position",new Ye(_,3));let x=new Wr(g,new xr({color:new Et(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:si}));x.frustumCulled=!1,n.add(x);let v=Array.from({length:ym},()=>({p:new $,v:new $,life:0})),E=0,y=0,w=0,M=420,p=Float32Array.from({length:M*4},()=>Math.random()),b=new Float32Array(M*3),D=new ve;D.setAttribute("position",new Ye(b,3));let R=new zs({map:Ys(),transparent:!0,depthWrite:!1,opacity:.85}),N=new _r(D,R);N.frustumCulled=!1,N.visible=!1,n.add(N);let G=null,A=0,I=new Float32Array(YT*6),z=new ve;z.setAttribute("position",new Ye(I,3));let q=new Wr(z,new xr({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));q.frustumCulled=!1,q.visible=!1,n.add(q);let F=null,H=(U,X)=>(U%X+X)%X;return{air(U){if(F=sy[U]||null,F&&q.material.color.set(F.color).multiplyScalar(F.bright),G=qT[U]||null,!G)return;let[X,L,,,J,nt]=G;R.color.set(X).multiplyScalar(nt?2:1),R.size=L*2,R.blending=nt?si:wr,R.needsUpdate=!0,D.setDrawRange(0,J)},drift(U,X,L,J){if(q.visible=!!F&&L,A+=U,q.visible){let{box:pt,up:bt,speed:Qt,drift:qt,tail:ne}=F,_e=Math.floor(F.drops*(J?.4:1)),ht=[X.x,X.y+bt,X.z];z.setDrawRange(0,_e*2);for(let Ct=0;Ct<_e;Ct++){let Tt=p[Ct*2%p.length],Vt=p[(Ct*2+1)%p.length],Pt=p[Ct*3%p.length],Q=Qt*(1+Tt*.32),it=[Tt*97*pt[0]/44+A*qt[0],Vt*61*pt[1]/22-A*Q,Pt*83*pt[2]/44+A*qt[1]];for(let ot=0;ot<3;ot++)it[ot]=ht[ot]+H(it[ot]-ht[ot],pt[ot])-pt[ot]/2;I.set([it[0],it[1],it[2],it[0]+ne[0],it[1]+ne[1],it[2]+ne[2]],Ct*6)}z.attributes.position.needsUpdate=!0}if(N.visible=!!G&&L,!N.visible)return;let[,,nt,Z,dt,,lt=0]=G,At=[X.x,X.y+2,X.z];for(let pt=0;pt<dt;pt++){let bt=p[pt*4],Qt=p[pt*4+1],qt=p[pt*4+2],ne=.7+p[pt*4+3]*.6,_e=[bt*mc[0]+A*lt*ne+Math.sin(A*ne+bt*40)*Z,Qt*mc[1]-A*nt*ne,qt*mc[2]+Math.cos(A*ne*.8+qt*40)*Z];for(let ht=0;ht<3;ht++)b[pt*3+ht]=At[ht]+H(_e[ht]-At[ht],mc[ht])-mc[ht]/2}D.attributes.position.needsUpdate=!0},puff(U,X,L,J,nt=0,Z=1,dt=0,lt=.7,At=2,pt=.6,bt=.65){let Qt=c[E++%c.length];Qt.m.position.set(U,X,L),Qt.m.scale.setScalar(pt),Qt.m.material.color.set(J),Qt.m.visible=!0,Qt.v.set(nt,Z,dt),Qt.life=Qt.max=lt,Qt.grow=At,Qt.alpha=bt},mark(U,X,L,J){m.set(X,L+.06,J);let nt=f[U];if(!nt||nt.distanceTo(m)>6){f[U]=m.clone();return}let Z=nt.distanceTo(m);Z<.7||(u.position.copy(nt).lerp(m,.5),u.lookAt(m),u.scale.set(1,1,Z*1.05),u.updateMatrix(),d.setMatrixAt(y++%vm,u.matrix),d.count=Math.min(y,vm),d.instanceMatrix.needsUpdate=!0,nt.copy(m))},lift(){f[0]=f[1]=null},spark(U,X,L,J,nt){let Z=v[w++%ym];Z.p.set(U,X,L),Z.v.set(J+(Math.random()-.5)*9,2+Math.random()*5,nt+(Math.random()-.5)*9),Z.life=.25+Math.random()*.3},clear(){c.forEach(U=>{U.life=0,U.m.visible=!1}),v.forEach(U=>U.life=0),y=d.count=0,this.lift()},streak(U,X,L){if(a.opacity=L,l.visible=L>.01,!!l.visible){for(let J=0;J<70;J++){i[J*3+2]+=X*U*1.4,i[J*3+2]>-3&&r(J,-35-Math.random()*10);let nt=i[J*3],Z=i[J*3+1],dt=i[J*3+2];s.set([nt,Z,dt,nt,Z,dt-X*.06],J*6)}o.attributes.position.needsUpdate=!0}},update(U){for(let X of c)X.life<=0||(X.life-=U,X.m.position.addScaledVector(X.v,U),X.m.scale.addScalar(X.grow*U),X.m.material.opacity=Math.max(0,X.life/X.max)*X.alpha,X.m.visible=X.life>0);v.forEach((X,L)=>{X.life>0&&(X.life-=U,X.v.y-=22*U,X.p.addScaledVector(X.v,U));let J=X.life>0?.025:0;_.set([X.p.x,X.p.y,X.p.z,X.p.x-X.v.x*J,X.p.y-X.v.y*J,X.p.z-X.v.z*J],L*6)}),g.attributes.position.needsUpdate=!0}}}function oy(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,d=(u,m,_,g)=>{t.save(),t.translate(u,m),t.rotate(-_),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+g.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function f(u,m,_){let g=E=>i/2-(E-u.x)*h,x=E=>s/2-(E-u.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(g(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[E,y]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=E,t.strokeStyle=y;for(let w of c.roads)t.beginPath(),w.forEach(([M,p],b)=>b?t.lineTo(g(M),x(p)):t.moveTo(g(M),x(p))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(g(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let E of c.events.events){let y=g(E.px??E.x),w=x(E.pz??E.z);if(t.lineWidth=2.4,E.kind==="trial"&&y>-5&&y<i+5&&w>-5&&w<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(y,w,5,0,Math.PI*2),t.stroke()),E.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let M=0;M<=8;M++){let p=E.from+(E.to-E.from)*M/8;t.lineTo(g(Math.sin(p)*E.r),x(Math.cos(p)*E.r))}t.stroke()}}t.fillStyle="#ffffff";for(let E of c.smash.sites){let y=g(E.x),w=x(E.z);y>0&&y<i&&w>0&&w<s&&t.fillRect(y-2,w-2,4,4)}let v=c.events.target;v&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Rt(g(v.x),7,i-7),Rt(x(v.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let E of c.wheels)if(!c.found.has(E.n)){let y=Rt(g(E.x),5,i-5),w=Rt(x(E.z),5,s-5),M=y===g(E.x)&&w===x(E.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(y,w,M?3.6:2,0,Math.PI*2),t.fill()}for(let E of _)t.fillStyle="#"+E.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Rt(g(E.x),7,i-7),Rt(x(E.z),7,s-7),5,0,Math.PI*2),t.fill(),t.stroke();d(i/2,s/2,u.h,m)}return{load(u){if(c=u.roam?u:null,c)return;let m=u.S.slice(u.start,u.finish).map(b=>b.pos),_=m.map(b=>b.x),g=m.map(b=>b.z),x=Math.min(..._),v=Math.max(..._),E=Math.min(...g),y=Math.max(...g),w=Math.min((i-r*2)/Math.max(1,v-x),(s-r*2)/Math.max(1,y-E));a=b=>i/2-(b.x-(x+v)/2)*w,l=b=>s/2-(b.z-(E+y)/2)*w;let M=e.getContext("2d");M.setTransform(o,0,0,o,0,0),M.clearRect(0,0,i,s),M.lineJoin=M.lineCap="round";for(let[b,D]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])M.lineWidth=b,M.strokeStyle=D,M.beginPath(),m.forEach((R,N)=>N?M.lineTo(a(R),l(R)):M.moveTo(a(R),l(R))),M.stroke();let p=m.at(-1);M.fillStyle="#ffd21f",M.fillRect(a(p)-5,l(p)-3,10,6)},draw(u,m,_){if(c)return f(u,_,m);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let g of m)t.beginPath(),t.arc(a(g),l(g),4.5,0,Math.PI*2),t.fillStyle="#"+g.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();d(a(u),l(u),u.h,_)}}}var Fe,Ai,Ea,xc,_c,yc,Mm,bm,Sm,vc,Em,wm,Tm,Am,Rm,Mc,bc,Pf,gi={muted:!!gt.get("muted"),volume:Rt(gt.get("volume")??.7,0,1)};function Lf(n){Object.assign(gi,n),gt.set("muted",gi.muted),gt.set("volume",gi.volume),Ai&&(Ai.gain.value=gi.muted?0:gi.volume*1.4)}var Tn=(n,t,...e)=>{let i=n==="gain"?Fe.createGain():Fe.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},gc=()=>{let n=Fe.createBufferSource();return n.buffer=Ea,n.loop=!0,n.start(),n};function Cm(){if(Fe)return void(Fe.state==="suspended"&&Fe.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Fe=new n,Ai=Tn("gain",{}),Ai.connect(Fe.destination),Lf({}),yc=Tn("lowpass",{frequency:600}),Mm=Tn("gain",{gain:0}),yc.connect(Mm).connect(Ai),xc=Fe.createOscillator(),xc.type="sawtooth",xc.connect(yc),xc.start(),_c=Fe.createOscillator(),_c.type="square";let t=Tn("gain",{gain:.35});_c.connect(t).connect(yc),_c.start(),Mc=Fe.createOscillator(),Mc.type="sawtooth",bc=Tn("gain",{gain:0}),Pf=Fe.createStereoPanner?.(),Mc.connect(Tn("lowpass",{frequency:900})).connect(bc),(Pf?bc.connect(Pf):bc).connect(Ai),Mc.start(),Ea=Fe.createBuffer(1,Fe.sampleRate,Fe.sampleRate);let e=Ea.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;bm=Tn("bandpass",{frequency:1250,Q:14}),Sm=Tn("bandpass",{frequency:2100,Q:18}),vc=Tn("gain",{gain:0}),gc().connect(bm).connect(vc),gc().connect(Sm).connect(vc),vc.connect(Ai),Em=Tn("gain",{gain:0}),gc().connect(Tn("highpass",{frequency:2600})).connect(Em).connect(Ai),Tm=Tn("bandpass",{frequency:500,Q:.7}),wm=Tn("gain",{gain:0}),gc().connect(Tm).connect(wm).connect(Ai),Rm=Tn("bandpass",{frequency:2400,Q:.4}),Am=Tn("gain",{gain:0}),gc().connect(Rm).connect(Am).connect(Ai)}var ay=()=>({ac:Fe,master:Ai,noise:Ea,silent:gi.muted||!gi.volume});function en(n,t=.15,e=.08){if(!Fe||gi.muted)return;let i=Fe.createOscillator(),s=Tn("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,Fe.currentTime),s.gain.exponentialRampToValueAtTime(.001,Fe.currentTime+t),i.connect(s).connect(Ai),i.start(),i.stop(Fe.currentTime+t)}function ly(){if(!Fe||gi.muted)return;let n=Fe.currentTime,t=Fe.createBufferSource(),e=Tn("bandpass",{Q:1.3}),i=Tn("gain",{gain:0});t.buffer=Ea,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Ai),t.start(n),t.stop(n+.95)}function cy(n=1){if(!Fe||gi.muted)return;let t=Fe.currentTime,e=Fe.createBufferSource(),i=Tn("lowpass",{frequency:700+Math.random()*900}),s=Tn("gain",{gain:0});e.buffer=Ea,e.playbackRate.value=.6+Math.random()*.5,s.gain.setValueAtTime(Math.min(.5,.16+n*.05),t),s.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(i).connect(s).connect(Ai),e.start(t,Math.random()*.5),e.stop(t+.25)}function Df(n,t=99,e=0,i=0,s=0){if(!Fe)return;let r=Fe.currentTime,{gear:o,rpm:a}=hf(i*3.6);Mc.frequency.setTargetAtTime((50+a*128+o*6)*Rt(1+s/160,.75,1.3),r,.05),bc.gain.setTargetAtTime(n?.085*Rt(1-t/38,0,1)**2:0,r,.06),Pf?.pan.setTargetAtTime(Rt(e,-1,1)*.8,r,.06)}function hy(n,t){Fe&&(Rm.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,Fe.currentTime,.1),Am.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,Fe.currentTime,.15))}function Nf(n,t=0,e=0,i=!1,s=!1){if(!Fe)return;n||Df(!1);let r=Fe.currentTime,o=(h,d,f=.04)=>h.setTargetAtTime(d,r,f),{gear:a,rpm:l}=hf(t*3.6),c=42+l*118+a*6+(i?22:0);o(xc.frequency,c),o(_c.frequency,c*.5),o(yc.frequency,380+l*900),o(Mm.gain,n?.04+l*.02:0),o(bm.frequency,1150+e*250+Math.random()*120),o(Sm.frequency,2e3+Math.random()*220),o(vc.gain,n?e*.5:0,.05),o(Em.gain,n&&s?.07:0,.02),o(Tm.frequency,400+t*10),o(wm.gain,n?i?.09:t*6e-4:0,.08)}var Sc=[0,2,3,5,7,8,10],uy=[0,2,4,5,7,9,11],fy=[0,2,3,5,7,9,10],Uf={woods:{bpm:124,key:45,scale:Sc,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:fy,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:Sc,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:uy,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:Sc,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:uy,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:Sc,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:fy,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:Sc,chords:[0,6,3,4],warm:1,swing:.12}},JT=n=>440*2**((n-69)/12);function Lm(n,t,e){let i=(g,x)=>{let v=n.createGain();return v.gain.value=g,x&&v.connect(x),v},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(g,x,v,E,y,w,M,p=0,b=0,D=.006)=>{let R=n.createOscillator(),N=n.createBiquadFilter(),G=i(0);if(R.type=g,R.frequency.value=x,R.detune.value=b,N.type="lowpass",N.Q.value=1.2,N.frequency.automationRate="k-rate",N.frequency.setValueAtTime(w,v),N.frequency.exponentialRampToValueAtTime(Math.max(90,w*.35),v+E),G.gain.setValueAtTime(1e-4,v),G.gain.linearRampToValueAtTime(y,v+D),G.gain.setValueAtTime(y,v+Math.max(D,E*.55)),G.gain.exponentialRampToValueAtTime(1e-4,v+E),R.connect(N).connect(G).connect(M),p){let A=i(p,a);G.connect(A)}R.start(v),R.stop(v+E+.02)},d=(g,x,v,E,y)=>{let w=n.createBufferSource(),M=n.createBiquadFilter(),p=i(0);w.buffer=e,M.type=E,M.frequency.value=y,p.gain.setValueAtTime(v,g),p.gain.exponentialRampToValueAtTime(1e-4,g+x),w.connect(M).connect(p).connect(o),w.start(g,g*7.3%.5),w.stop(g+x+.02)},f=(g,x)=>{let v=n.createOscillator(),E=i(0);v.frequency.setValueAtTime(150,g),v.frequency.exponentialRampToValueAtTime(46,g+.11),E.gain.setValueAtTime(x,g),E.gain.exponentialRampToValueAtTime(1e-4,g+.24),v.connect(E).connect(o),v.start(g),v.stop(g+.26),r.gain.setValueAtTime(.5,g),r.gain.linearRampToValueAtTime(1,g+.2)},u=null,m="";function _(g){let x=pn(Bn("tune "+g)),v=()=>{let w=2+Math.floor(x()*4);return Array.from({length:16},(M,p)=>x()>(p%4===0?.85:p%2===0?.5:.14)?null:(w=Rt(w+Math.floor(x()*5)-2,0,9),w))},[E,y]=[v(),v()];u=[E,E,y,E],m=g,u.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(g,x,v,E,y){E!==m&&_(E);let w=Uf[v]||Uf.woods,M=60/w.bpm,p=g%16,b=Math.floor(g/16),D=w.chords[b%4];a.delayTime.setValueAtTime(M*.75,x),p%2&&(x+=w.swing*M/4);let R=(A,I=0)=>JT(w.key+12*I+w.scale[(A%7+7)%7]+12*Math.floor(A/7)),N=[0,2,4,5,7,9,11];if(p===0)for(let A of[0,2,4])for(let I of[-7,7])h("sawtooth",R(D+A,1),x,M*3.95,.022,620*w.warm+y*700,r,0,I,.12);(y>.1||p%2===0)&&h("square",R(D+[0,2,4,7][u.picks[p]],2),x,M*.3,y>.1?.024:.016,(900+y*1500)*w.warm,r,.5),y>.1&&(p%2===0&&h("sawtooth",R(D,p%8===6?1:0),x,M*.42,.1,340+y*260,r),d(x,p%4===2?.09:.03,p%4===2?.05:.022,"highpass",8200)),y>.3&&(p%4===0&&f(x,.42),p%8===4&&(d(x,.15,.12,"bandpass",1900),d(x,.06,.06,"highpass",4200)),b%4===3&&p>12&&d(x,.08,.04+(p-12)*.02,"bandpass",1500));let G=u[b%4][p];if(y>.6&&G!==null&&b%8<4+(y>.85?4:0)){let A=R(D+N[G%7]%7+(G>6?7:0),2);h("triangle",A,x,M*.85,.06,2600,s,.45),h("sawtooth",A,x,M*.7,.014,1900*w.warm,s,.3,6)}},beat:g=>60/(Uf[g]||Uf.woods).bpm/4}}var ho={volume:Rt(gt.get("music")??.5,0,1)},Ff=null,Of=null,wa=null,Im=0,Ta=0,Pm={place:"woods",seed:"",heat:0,muffled:!1};function Dm(n){ho.volume=Rt(n,0,1),gt.set("music",ho.volume),Of&&(Of.gain.value=ho.volume*1.1)}function dy(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=ay();if(s){if(Ff||(wa=s.createBiquadFilter(),wa.type="lowpass",wa.frequency.value=12e3,Of=s.createGain(),wa.connect(Of).connect(r),Ff=Lm(s,wa,o),Dm(ho.volume)),Pm.muffled!==i&&wa.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),Pm.place!==n&&(Im=Math.ceil(Im/16)*16),Pm={place:n,seed:t,heat:e,muffled:i},a||!ho.volume||document.hidden||s.state!=="running"){Ta=0;return}for(Ta<s.currentTime&&(Ta=s.currentTime+.05);Ta<s.currentTime+.2;)Ff.step(Im++,Ta,n,t,e),Ta+=Ff.beat(n)}}function py(n){let t=gt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${qn("gas").join(" or ")} just before GO`,drift:`Tap ${qn("drift")[0]}${l?` or ${qn("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${qn("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,k("#tip").textContent=o?i[o]:"",k("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:d}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&d&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,gt.set("learned2",t))},hide:()=>r("")}}var uo=[{title:"Speed up",keys:()=>`Hold ${qn("gas").join(" or ")} to accelerate.`,touch:"Hold Gas to accelerate.",pad:"Hold the right trigger to accelerate.",auto:"Your car accelerates by itself. Just steer.",need:n=>n.speed>24},{title:"Steer",keys:()=>`Steer left with ${qn("left").join(" or ")} and right with ${qn("right").join(" or ")}. Try both.`,touch:"Slide your thumb on the arrows, left and right. Try both.",pad:"Push the left stick left and right. Try both.",need:(n,t)=>t.left>.4&&t.right>.4},{title:"Drift",keys:()=>`Steer and hold ${qn("drift")[0]}. The back of the car slides out.`,touch:"Steer and hold Drift. The back of the car slides out.",pad:"Steer and hold X. The back of the car slides out.",help:"Go faster than 80 km/h first, and keep steering the same way.",need:(n,t)=>t.drift>.5},{title:"Drift boost",all:"Drift until your smoke turns blue, then let go of the steering for a boost.",help:"Keep steering into the slide for a full second before you let go.",need:(n,t)=>t.boost>0},{title:"Nitro",keys:()=>`Drifting fills the nitro bar. It is full now: press ${qn("nitro")[0]}.`,touch:"Drifting fills the nitro bar. It is full now: tap Nitro.",pad:"Drifting fills the nitro bar. It is full now: press LB or RB.",begin:n=>{n.nitro=1},need:(n,t)=>t.nitro>0},{title:"Back on track",keys:()=>`Stuck or facing the wrong way? Press ${qn("reset")[0]}. Try it now.`,touch:"Stuck or facing the wrong way? Tap \u21BA. Try it now.",pad:"Stuck or facing the wrong way? Press Y. Try it now.",need:(n,t)=>t.reset>0}],KT=14,jT=1.3;function my({done:n,over:t}){let e=-1,i=null,s=0,r="",o=l=>{let c=uo[e],h=c.all||l.auto&&c.auto||c[l.pad?"pad":l.touch?"touch":"keys"];return typeof h=="function"?h():h},a=l=>{e++,i={left:0,right:0,drift:0,boost:0,nitro:0,reset:0,secs:0},uo[e]?.begin?.(l)};return{get at(){return e},steps:uo.length,did(l){i&&i[l]++},update(l,c,h,d){if(e<0&&a(h),e>=uo.length)return;if(s>0)if((s-=l)<=0){if(a(h),e>=uo.length)return t()}else return;i.secs+=l,c.steer>.3&&(i.left+=l),c.steer<-.3&&(i.right+=l),c.drifting&&(i.drift+=l);let f=uo[e],u=f.need(c,i)&&i.secs>1.2,m=u?"Nice!":o(d)+(f.help&&i.secs>KT?" "+f.help:"");m!==r&&(r=m,k("#lesson").className=u?"good":"",k("#lessonStep").textContent=`${e+1} of ${uo.length}: ${f.title}`,k("#lessonText").textContent=m),u&&(s=jT,n(e))}}}var QT=["Red","Blue","White","Lime"],t2=[5,3,2,1];function gy(n,t){let e=QT.slice(0,n),i=Kn.map((r,o)=>`tour-${o+1}`),s=[];for(;s.length<t;)s.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);return{seats:e,tracks:s,race:0,order:[...e],turn:0,runs:[],points:Object.fromEntries(e.map(r=>[r,0]))}}var Ec=n=>n.tracks[n.race],Ra=n=>n.order[n.turn],Aa=n=>[...n.runs].sort((t,e)=>(t.time??1e9)-(e.time??1e9)),wc=n=>Aa(n).find(t=>t.time!==null)||null;function xy(n,t){return n.runs.push({seat:Ra(n),...t}),n.turn++,n.turn<n.order.length?!1:(Aa(n).forEach((e,i)=>{e.got=e.time===null?0:t2[i],n.points[e.seat]+=e.got}),!0)}var Nm=n=>n.race===n.tracks.length-1&&n.turn>=n.order.length;function _y(n){n.order=Bf(n).map(t=>t.seat),n.race++,n.turn=0,n.runs=[]}var Bf=n=>n.seats.map(t=>({seat:t,points:n.points[t]})).sort((t,e)=>e.points-t.points||Aa(n).findIndex(i=>i.seat===t.seat)-Aa(n).findIndex(i=>i.seat===e.seat));var yy=null;function vy(n,t){let e={},i="",s=0;return function(o=performance.now()){let a=yy=[...navigator.getGamepads?.()||[]].find(Boolean)||null;if(!a)return!1;let l=_=>(a.buttons[_]?.value||0)>.3,c=a.axes[0]||0,h={gas:l(7)||l(0),brake:l(6)||l(1),drift:l(2),left:l(14),right:l(15),axis:Math.abs(c)<.14?0:-Math.sign(c)*Math.min(1,(Math.abs(c)-.14)/.72)**1.25};h.axis!==(e.axis||0)&&(n.axis=h.axis,e.axis=h.axis),delete h.axis;for(let _ in h)h[_]!==!!e[_]&&(n[_]=h[_],e[_]=h[_]);for(let[_,g]of[["ok",0],["back",1],["reset",3],["nitro",4],["nitro",5],["pause",9]])l(g)&&!e[g]&&t(_),e[g]=l(g);let d=a.axes[0]||0,f=a.axes[1]||0,u=Math.max(Math.abs(d),Math.abs(f))>.6,m=l(12)?"up":l(13)?"down":l(14)?"left":l(15)?"right":u?Math.abs(f)>=Math.abs(d)?f<0?"up":"down":d<0?"left":"right":"";return m&&(m!==i||o>s)&&(s=o+(m===i?130:380),t(m)),i=m,!0}}function My(n,t){let e=Math.min(1,n);try{yy?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6})?.catch?.(()=>{})}catch{}}var e2="button, a[href], select, input, textarea";function Um(n,t){let e=[...n.querySelectorAll(e2)].filter(o=>!o.disabled&&o.offsetParent),i=document.activeElement;if(!e.length)return;let s=t==="left"?-1:t==="right"?1:0;if(s&&i.tagName==="SELECT"&&e.includes(i)){let o=i.selectedIndex+s;o>=0&&o<i.options.length&&(i.selectedIndex=o,i.dispatchEvent(new Event("change",{bubbles:!0})));return}if(s&&i.type==="range"&&e.includes(i)){s>0?i.stepUp():i.stepDown();for(let o of["input","change"])i.dispatchEvent(new Event(o,{bubbles:!0}));return}let r=null;if(!e.includes(i))r=e.find(o=>o.classList.contains("primary"))||e[0];else{let o=i.getBoundingClientRect(),a=o.left+o.width/2,l=o.top+o.height/2,c=1e9;for(let h of e){if(h===i)continue;let d=h.getBoundingClientRect(),f=d.left+d.width/2-a,u=d.top+d.height/2-l,m=t==="up"?o.top-d.bottom:t==="down"?d.top-o.bottom:t==="left"?o.left-d.right:d.left-o.right;if(m<-4)continue;let _=s?Math.max(0,Math.abs(u)-(o.height+d.height)/2)*3+Math.abs(u)*.2:Math.max(0,d.left-o.right,o.left-d.right)+Math.abs(f)*.2;m+_<c&&(c=m+_,r=h)}}if(r)r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest"});else if(!s)for(let o of[n,n.firstElementChild])o.scrollBy(0,t==="up"?-160:160)}var Ca={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Bi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},n2=new Yr(-1,1,1,-1,0,1),Fm=class extends ve{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},i2=new Fm,Pr=class{constructor(t){this._mesh=new se(i2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,n2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var kf=class extends Bi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Wn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qs.clone(t.uniforms),this.material=new Wn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Pr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Tc=class extends Bi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},zf=class extends Bi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Hf=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new _t);this._width=i.width,this._height=i.height,e=new vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kf(Ca),this.copyPass.material.blending=Vs,this.timer=new Fl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Tc!==void 0&&(o instanceof Tc?i=!0:o instanceof zf&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new _t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Gf=class extends Bi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Et}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var by={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ia=class n extends Bi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new _t(t.x,t.y):new _t(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new vn(r,o,{type:Un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new vn(r,o,{type:Un,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new vn(r,o,{type:Un,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=by;this.highPassUniforms=qs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Wn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new _t(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qs.clone(Ca.uniforms),this.blendMaterial=new Wn({uniforms:this.copyUniforms,vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader,premultipliedAlpha:!0,blending:si,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new Re,this._fsQuad=new Pr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new _t(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Wn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new _t(.5,.5)},direction:{value:new _t(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Wn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ia.BlurDirectionX=new _t(1,0);Ia.BlurDirectionY=new _t(0,1);var Ac={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Vf=class extends Bi{constructor(){super(),this.isOutputPass=!0,this.uniforms=qs.clone(Ac.uniforms),this.material=new ia({name:Ac.name,uniforms:this.uniforms,vertexShader:Ac.vertexShader,fragmentShader:Ac.fragmentShader}),this._fsQuad=new Pr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ae.getTransfer(this._outputColorSpace)===ze&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Kr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Hl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Om=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],Sy=n=>Om.filter(([t,e],i)=>!i||Om[i-1][0]!==t||Math.min(n,Om[i-1][1])!==Math.min(n,e));function Ey(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var Wf={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},fo=["shadows","glow","shake","particles"];function wy(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function Ty({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=y=>({level:y,...Wf[y],shake:s}),o=gt.get("gfx"),a=o&&Wf[o.level]&&fo.every(y=>typeof o[y]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(fo.map(y=>[y,o[y]]))}:r(wy()),h=null,d=()=>Math.floor(Date.now()/864e5),f=7,u=null;function m(){let y=Sy(devicePixelRatio||1),w=gt.get("autogfx"),M=w&&d()-w.day<f?y.findIndex(([D,R])=>D===w.level&&R===w.sharp):-1,p=M>=0?M:y.findIndex(D=>D[0]===wy()),b=([D,R])=>Object.assign(c,r(D),{sharp:R});b(y[p]),u=M>=0&&w.settled?null:Ey(y,p,(D,R)=>{b(D),gt.set("autogfx",{level:D[0],sharp:D[1],settled:R,day:d()}),v()})}a||m();let _=null,g=null;function x(){_=new Hf(n,new vn(1,1,{type:Un,samples:4}));let y=new Ia(new _t(256,256),.55,.4,1.75),w=y.materialHighPassFilter;w.fragmentShader=w.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),w.fragmentShader=w.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),_.addPass(new Gf(t,e)),_.addPass(y),_.addPass(new Vf)}function v(){let y=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(y),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!_&&x(),_&&(_.setPixelRatio(y),_.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",v),v();let E=()=>{l=!0,gt.set("gfx",Object.fromEntries(["level",...fo].map(y=>[y,c[y]])))};return{settings:c,watch(y){h=y,y(c)},get chosen(){return l},get match(){return fo.every(y=>y==="shake"||c[y]===Wf[c.level][y])?c.level:""},pick(y){Object.assign(c,Wf[y],{level:y}),E(),v()},toggle(y,w){c[y]=w,E(),v()},automatic(){l=!1,gt.set("gfx",null),gt.set("autogfx",null),m(),v()},report(y){return!l&&!!u?.report(y)},reflections(y){let w=new Vr,[M,p,b]=y.sky.map(H=>new Et(H)),D=new Et(y.ground),R=new Et,N=new Ln(20,32,24),G=N.attributes.position,A=[];for(let H=0;H<G.count;H++){let U=G.getY(H)/20;U<0?R.copy(D).multiplyScalar(.45):U<.25?R.lerpColors(b,p,U*4):R.lerpColors(p,M,Math.min(1,(U-.25)*2)),A.push(R.r,R.g,R.b)}N.setAttribute("color",new Zt(A,3)),w.add(new se(N,new Re({vertexColors:!0,side:Nn})));let I=(H,U)=>new Re({color:new Et(H).multiplyScalar(U)}),z=new se(new Ln(2.6,12,8),I(y.sun,6));z.position.set(8,6,16),w.add(z);for(let H of[-12,12]){let U=new se(new Mn(.5,1.6,22),I(16777215,2));U.position.set(H,9,0),w.add(U)}let q=new ua(n),F=q.fromScene(w,.02);return q.dispose(),w.traverse(H=>{H.geometry?.dispose(),H.material?.dispose()}),g?.dispose(),g=F,g.texture},render(){c.glow?_.render():n.render(t,e)}}}var Je={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},Bm={roll:[95,11],pitch:[120,13],heave:[190,13]},lr;try{lr=new nf({canvas:k("#game"),antialias:!0})}catch(n){throw k("#nogl").hidden=!1,n}lr.shadowMap.enabled=!0;lr.shadowMap.type=Zr;lr.toneMapping=Kr;lr.toneMappingExposure=1;Js.anisotropy=lr.capabilities.getMaxAnisotropy();var gn=new Vr,we=new hi(62,1,.5,1600),Xm=new Ll(14478591,5591103,2.3);gn.add(Xm);gn.add(new Ul(16765600,.35));var ds=new Nl(16763024,3.3);Object.assign(ds.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});ds.shadow.bias=-4e-4;ds.shadow.normalBias=.03;ds.shadow.radius=1.5;gn.add(ds,ds.target);var un=Ty({renderer:lr,scene:gn,camera:we,sun:ds}),zn=matchMedia("(prefers-reduced-motion: reduce)").matches,zy=oy(k("#map")),r2=Jx(k("#tach")),vi=cs[gt.get("car")]&&rm(gt.get("car"))?gt.get("car"):"Comet",Zn=Is(16777215,!1,vi);Zn.rotation.order="YXZ";var Hy=Is(16777215,!0);gn.add(Zn,Hy);var Me=v_(gn),$e=ry(gn,we),Rn={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779},Dc={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},$m=n=>mi.find(t=>t.prize===n),od=n=>!$m(n)||ao()[$m(n).name]===1,Ls=Rn[gt.get("paint")]&&od(gt.get("paint"))?gt.get("paint"):"White",Gy=()=>pc().filter(n=>n.won).length,o2=n=>Gy()>=Ir[n].need,Ua=Ir[gt.get("pattern")]&&o2(gt.get("pattern"))?gt.get("pattern"):"Plain",Nc=Rn[gt.get("second")]&&od(gt.get("second"))?gt.get("second"):"Blue",or=(n=Rn[Ls],t=Ua,e=Rn[Nc])=>hc(Zn,n,t,e);or();var nn={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},qm=1/3,ai=matchMedia("(pointer: coarse)").matches,Nr=py(ai),a2=n=>{ai&&!zn&&navigator.vibrate?.(n)},us=gt.get("auto")??ai,jf=gt.get("matched")??!0,Qf=gt.get("help")??!0,sr=gt.get("brakeDrift")??!0,Hi=K_(location.hash),j=null,Wt="menu",Bc={boosts:0,crashes:0},S,ar,mo,ki,Ce=0,Xe=0,zi=0,Oa=0,Ym=0,xi=0,Pa=null,td=new $,An={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},La=0,Ic=0,Pc=0,Zf=0,km=0,Ay=0,nr=0,Lc=0,Fa=0,Uc=0,Ry=0,ed=!1,Cy=0,re=null,xo=null,Lr=new Map,l2=s_(gn,we,k("#tags")),fs=null,ae=null,rr=new Map,Vy=()=>!!(re||fs||ae),Fc=()=>Vy()?[]:Me,Ga=()=>re?[...re.peers.values()].filter(n=>n.p&&n.k===j.id):[],Zm=0,_i=(n,t=1.4)=>{k("#msg").textContent=n,Ym=t},Va=n=>"best4."+n;gt.drop(n=>/^best[23]?\./.test(n));var Wy=[-1.05,1.05];function ad(n){if(j?.id===n)return;j=n.startsWith("roam")?n_(gn,j,n,e=>$e.air(e),Me):Yx(gn,n,j),$e.air({rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"}[j.biome.storm]||j.biome.air),j.roam||M_(Me,j);for(let e of Me)e.car.visible=!j.roam&&!re&&!ae,e.car.scale.setScalar(1);document.body.classList.toggle("roam",!!j.roam),zy.load(j),ds.color.set(j.biome.light),Xm.color.set(j.biome.fill[0]),Xm.groundColor.set(j.biome.fill[1]),ds.intensity=3.3*(j.biome.dim||1);let t=xo=un.reflections(j.biome);for(let e of Lr.values())ud(e,t);for(let e of[Zn,...Me.map(i=>i.car)])for(let i of e.userData.shiny)i.envMap=t,i.envMapIntensity=.95,i.needsUpdate=!0;no.envMap=t,no.needsUpdate=!0,j.wet&&(j.wet.envMap=t,j.wet.envMapIntensity=.8),Xy(un.settings)}function Xy({detail:n}){j&&(j.extra.visible=n);for(let t of[Zn,...Me.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}un.watch(Xy);function Mo(n){let t=j.S[n];S={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in An)An[e]=0;Uc=0,td.set(S.x-t.t.x*9,S.y+4.2,S.z-t.t.z*9),nr=S.h,Lc=0,La=S.y,Ic=Pc=Zf=0}var Ne=null,Vc=C_(gn),yi=null;function c2(){let n=Hi?.id===j.id?Hi.ghost:null,t=Object.keys(cs)[n?.car],e=Object.keys(Rn)[n?.paint];yi&&(gn.remove(yi.car),yi=null);let i=t&&e&&Qp(n.run,Hi.time,j);i&&(yi={path:i,colour:e,car:Is(Rn[e],!0,t)},gn.add(yi.car))}function Cn(n){Cm(),ad(n),Ne&&n!==Mf(Ne)&&(Ne=null),ae&&n!==Ec(ae)&&l0();for(let t of Me)t.form=Ne?E_(Ne,t):1;!Ne&&!j.roam&&jf&&b_(Me,gt.get("pace")??1.2,gt.get(Va(n))?.time),Vc.hide(),c2(),$c(),jm++,$y(n==="lesson"),ki=j.roam?null:ae?wc(ae):gt.get(Va(n)),Bc={boosts:0,crashes:0},k("#split").textContent="",ar=[],hd=[],s0=[],mo=[],Ce=0,Xe=j.roam||fs?0:3,zi=0,Oa=j.start,Pa=null,xi=0,Mo(j.roam?0:j.start-3),$e.clear(),j.roam||yf(Me,j,0),Xc(),Ki=0;for(let t of Me)j.roam||(t.car.visible=!Vy()),t.ahead=!1;Wt="race",Ke(null),k("#where").textContent=j.roam?"":(Ne?`Race ${Ne.race+1} of ${mi[Ne.k].tracks.length}: `:ae?`${Ra(ae)}'s turn: `:"")+j.name+cd(j),j.roam?(j.moved(),_i("Find the gold wheels",2.2)):fs||_i("3",1),en(440)}function $y(n){document.body.classList.toggle("lesson",n),fs=n?my({done:()=>{en(660,.12),en(880,.25)},over:()=>{gt.set("lesson",!0),bo(),Ke("taught")}}):null}function h2(){let n=Math.hypot(S.vx,S.vz),{nitro:t}=S;Mo(j.start),Object.assign(S,{vx:Math.sin(S.h)*n,vz:Math.cos(S.h)*n,nitro:t}),zi=0,Oa=j.start,ar=[],hd=[],Ce=0,_i("Round again",1)}function qy(n,t,e){let{nitro:i}=S;Mo(0),Object.assign(S,{x:n,z:t,h:e,nitro:i}),nr=e,td.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),j.moved(),$e.clear()}function ld(){let{nitro:n,x:t,z:e}=S;if(j.roam){let i=j.nearestRoad(t,e);qy(i.x,i.z,i.h)}else Mo(Oa);S.nitro=n,fs?.did("reset"),en(220),_i(j.roam?"Back on the road":"Back to checkpoint")}var hs=(n,t="")=>{S.boost=Math.max(S.boost,n),S.punch=1,t&&_i(t,.9),Iy[t]&&hn(Iy[t]),ly()},Iy={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function Wc(){if(!(Wt!=="race"||Xe>0)){if(S.nitro<qm-.001){_i("DRIFT TO FILL NITRO",.7),en(150,.08);return}S.nitro=Math.max(0,S.nitro-qm),Nr.learn("nitro"),fs?.did("nitro"),hs(Math.min(2.6,Math.max(0,S.boost)+1.3),"NITRO")}}function Xf(n){let t=S.charge;S.drifting=!1,S.charge=0,S.latch=0,!(!n||t<Je.longDrift)&&(Nr.learn("drift"),fs?.did("boost"),Bc.boosts++,t>2.4?hs(1.7,"MEGA BOOST"):t>1.7?hs(1.2,"SUPER BOOST"):hs(.8,"BOOST"))}function Xc(){for(let n of j.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(j.S[n.i].t.x,j.S[n.i].t.z),0)}var Ki=0,Yy=()=>1+(ae?ae.runs.filter(n=>zi&&n.splits?.[zi-1]<mo[zi-1]).length:re?Ga().filter(n=>n.p[6]>S.i).length:Me.filter(n=>n.i>S.i).length),Ba=n=>n+(["th","st","nd","rd"][n]||"th");function u2(){if(re)return"";if(ae){let i=wc(ae);return i?`${i.seat}: ${Yn(i.time)}`:""}let n=Me.filter(i=>i.i>S.i).sort((i,s)=>i.i-s.i)[0],t=n||[...Me].sort((i,s)=>s.i-i.i)[0],e=(Math.abs(t.clock-t.times[S.i])/t.form).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function zm(n,t,e,[i,s],r){An[t]+=((e-An[n])*i-An[t]*(zn?2*Math.sqrt(i):s))*r,An[n]+=An[t]*r}function Zy(n,t,e){if(j.roam&&S.vy>2&&S.y+S.vy*n>t+.008||S.y>t+.25||S.air&&S.y+S.vy*n>t){S.air=!0,S.airTime+=n,S.vy-=(j.biome.gravity||30)*n,S.y=Math.max(t,S.y+S.vy*n);return}if(S.air&&S.airTime>.25){if(un.settings.particles)for(let s=0;s<10;s++)$e.spark(S.x,S.y+.2,S.z,S.vx*.6,S.vz*.6);en(90,.2),xi=.35,An.yV-=Math.min(3.4,-S.vy*.22),An.pitchV+=Math.min(.7,-S.vy*.05),Math.abs(De(S.h,e))<.25&&S.airTime>.45&&hs(.6,"CLEAN LANDING")}S.air=!1,S.airTime=0,S.vy=Rt((t-S.y)/n,-20,15),S.y=t}function Jy(n){zm("roll","rollV",Rt(S.latG/42,-1,1)*.085,Bm.roll,n),zm("pitch","pitchV",-Rt(S.longG/36,-1,1)*.065,Bm.pitch,n),zm("y","yV",S.air?.06:-Math.min(.05,Math.abs(S.longG)*.0012),Bm.heave,n)}function f2(n,t,e,i,s){let r=Math.sin(n.h)*n.v,o=Math.cos(n.h)*n.v,a=S.vx-r,l=S.vz-o,c=Math.hypot(a,l);if(c>12&&n.calm>1.5)return;let h=c>8?-(a*t+l*e)/c:0,d=t,f=e;if(h>.7){let u=a*e-l*t>0?1:-1,m=a/c,_=l/c;d=_*u*2.2,f=-m*u*2.2,t=-m*.7+_*u*.714,e=-_*.7-m*u*.714}S.vx=a,S.vz=l,s(t,e,i),S.vx+=r,S.vz+=o,j.traffic.bump(n,d,f)}function d2(n,t){let e=(o,a,l)=>{S.x+=o*l,S.z+=a*l;let c=S.vx*o+S.vz*a;if(c>=0)return;let h=Math.hypot(S.vx,S.vz);S.vx-=o*c,S.vz-=a*c;let d=Math.hypot(S.vx,S.vz),f=h*(1-Rt((-c-4)/80,0,.35));d>1&&d<f&&(S.vx*=f/d,S.vz*=f/d),(t||h>8)&&(S.h+=Math.sign(De(S.h,Math.atan2(d>1?S.vx:a,d>1?S.vz:-o)))*3*n),-c>9&&S.scrape<=0&&(en(110,.12),xi=Math.min(.5,-c/40),S.scrape=.25)};for(let o of j.near(S.x,S.z)){let a=S.x-o.x,l=S.z-o.z,c=Math.hypot(a,l),h=o.r+1.1;if(c<h&&c>.01&&S.y<2.5){if(!o.car){e(a/c,l/c,h-c);continue}f2(o.car,a/c,l/c,h-c,e)}}let i=Math.hypot(S.x,S.z);i>j.edge&&e(-S.x/i,-S.z/i,i-j.edge),Zy(n,j.heightAt(S.x,S.z),Math.atan2(S.vx,S.vz)),Jy(n);let s=j.update(S,n),r=j.smash.count();if(r&&(hn("smash",r),cy(r),xi=Math.max(xi,.12),un.settings.particles))for(let o=0;o<4;o++)$e.spark(S.x+Math.sin(S.h)*2,S.y+.8,S.z+Math.cos(S.h)*2,S.vx*.7,S.vz*.7);s?.nitro&&(S.nitro=Math.min(1,S.nitro+s.nitro)),s?.strike&&(hn("strike"),Ki=1.2),s?.near?hs(.45,"NEAR MISS"):s&&(s.text&&_i(s.text,s.secs),s.more&&ka(s.more),s.tone&&en(s.tone,.2),s.medal&&hn("events"),s.won&&(hn("duels"),Ki=1.2,hs(1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>en(o,.18),120+a*110))),s.fresh&&(s.medal===3&&(Ki=1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>en(o,.18),120+a*110)))),S.wrong=0}function Ky(n){if(Xe>0){let H=nn.gas||us&&ai&&nn.drift;H&&Pa===null&&(Pa=Xe),H||(Pa=null);let U=Math.ceil(Xe);Xe-=n,Math.ceil(Xe)<U&&(_i(Xe>0?String(Math.ceil(Xe)):"GO",.8),en(Xe>0?440:880,.25),Xe<=0&&Pa!==null&&Pa<.7&&(hs(1.1,"PERFECT START"),Nr.learn("start")));return}Ce+=n,S.hurt-=n,S.boost-=n,S.scrape-=n,S.tap-=n,S.punch=Math.max(0,S.punch-n*2.5);let t=nn.gas||us&&!nn.brake;j.roam&&j.surface(S);let{S:e,biome:i,roam:s}=j,r=e[S.i],o=Math.sin(S.h),a=Math.cos(S.h),l=S.vx*o+S.vz*a,c=S.vx*a-S.vz*o,h=Math.hypot(S.vx,S.vz),d=Math.atan2(S.vx,S.vz),f=S.boost>0,u=S.draft>.3,m=cs[vi],_=Je.top+m.top+(f?Je.boostExtra:0)+(u?6:0),g=Rt((nn.left?1:0)-(nn.right?1:0)+(nn.axis||0),-1,1),x=Math.abs(g)>.2?Math.sign(g):0;if(S.steer+=(g-S.steer)*Math.min(1,n*10),S.air)S.yaw=S.steer*.7,S.lead=0,S.h+=S.yaw*n;else{if(!S.drifting&&(nn.drift||nn.brake&&sr||S.tap>0)&&x!==0&&l>Je.driftFrom&&(S.drifting=!0,S.latch=x,S.kick=.16,S.loose=0,S.charge=0),S.drifting&&(nn.drift&&x!==0&&(S.latch=x),S.loose=x===S.latch||nn.drift?0:S.loose+n,l<14?Xf(!1):S.loose>(x===-S.latch?.12:.25)&&Xf(!0)),S.drifting&&Math.abs(S.steer)>.3){let lt=n*(.6+.4*Math.abs(S.steer)),At=S.charge;S.charge+=lt,S.nitro=Math.min(1,S.nitro+lt*Je.fill*(m.fill||1)),At<Je.longDrift&&S.charge>=Je.longDrift&&en(990,.09,.05)}let H=S.drifting;t&&(l<-.5?l+=Je.brake*n:l+=(Je.accel*m.accel*(1-Rt(l/_,0,1)**2.2)+1)*n),f&&l<_&&(l=Math.min(_,l+30*n)),u&&t&&(l+=7*n),nn.brake&&(l-=(l>1?H?9:Je.brake:l>-12?14:0)*n),!t&&!nn.brake&&(l-=l*.45*n),l>_&&(l-=(l-_)*1.6*n),r.patch&&i.patchName!=="ice"&&!f&&(l-=l*.22*n),s||(l-=(e[Math.min(j.n,S.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[S.i].t.x*o+e[S.i].t.z*a));let U=r.patch?i.grip*m.loose:Je.grip*m.grip*(i.slick||1);H&&(U=Math.min(U,Je.driftGrip));let X=c*(1-Math.exp(-U*n));if(c-=X,H){let lt=Math.max(0,l)*Math.tan(Je.slip),At=Math.abs(c)-lt;At>0&&(c=Math.sign(c)*lt,X+=Math.sign(X)*At),l+=Math.abs(X)*.55}let L=Rt(l/12,-1,1);t&&l>=-.5&&L<.4&&(L=.4);let J=S.steer*(H?Je.driftTurn:Je.turn)*L/(1+Math.max(0,l-24)*.013);if(S.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,H&&(s||(J+=(e[Math.min(j.n,S.i+6)].curve*Math.max(0,l)-J)*Je.assist),J-=Math.sign(S.lead)*Math.max(0,Math.abs(S.lead)-.3)*Je.steady),Qf&&!s&&!H){let lt=e[Math.min(j.n,S.i+5)].t,At=De(Math.atan2(lt.x,lt.z),S.h);Math.sign(At)===Math.sign(J)&&Math.abs(At)<1.5&&(J*=Rt(1-(Math.abs(At)-.22)/.3,0,1))}let nt=Ie(Je.turnInSlow,Je.turnInFast,Rt(Math.abs(l)/Je.top,0,1));S.yaw+=(J-S.yaw)*(1-Math.exp(-nt*n));let Z=S.yaw;H&&S.kick>0&&(Z+=S.latch*Je.kick,S.kick-=n);let dt=De(Math.atan2(r.t.x,r.t.z),S.h);!s&&H&&Math.abs(dt)>1.05&&Math.sign(Z)===Math.sign(dt)&&(Z=S.yaw=0),S.h+=Z*n}S.vx=o*l+a*c,S.vz=a*l-o*c,S.x+=S.vx*n,S.z+=S.vz*n;let v=Math.hypot(S.vx,S.vz),E=S.air||Xe>0?0:Rt((v-h)/n,-45,45),y=S.air||h<3?0:Rt(v*De(d,Math.atan2(S.vx,S.vz))/n,-45,45);if(S.longG+=(E-S.longG)*Math.min(1,n*14),S.latG+=(y-S.latG)*Math.min(1,n*14),s)return d2(n,t);let w=S.i,M=1/0;for(let H=Math.max(0,S.i-8);H<=Math.min(j.n,S.i+12);H++){let U=(e[H].pos.x-S.x)**2+(e[H].pos.z-S.z)**2;U<M&&(M=U,w=H)}S.i=w;let p=e[w],b=Math.atan2(p.t.x,p.t.z),D=(S.x-p.pos.x)*p.r.x+(S.z-p.pos.z)*p.r.z,R=(S.x-p.pos.x)*p.t.x+(S.z-p.pos.z)*p.t.z,N=de-.55;if(S.rub=Math.max(0,S.rub-n*.8),Math.abs(D)>N){let H=Math.sign(D),U=D-H*N;S.x-=p.r.x*U,S.z-=p.r.z*U;let X=S.vx*p.r.x+S.vz*p.r.z;if(X*H>0){let L=Math.hypot(S.vx,S.vz),J=Math.abs(X),nt=S.vx*p.t.x+S.vz*p.t.z,Z=Math.sign(nt)||(Math.cos(De(S.h,b))<0?-1:1);nt=Z*Math.max(Math.abs(nt),L*(1-Rt((J-4)/80,0,Je.railHit))),S.rub=Math.min(1,S.rub+n*2.6),nt-=Z*Math.max(0,Math.abs(nt)-Je.railSpeed)*S.rub**1.5*Je.railDrag*n,S.vx=p.t.x*nt,S.vz=p.t.z*nt;let dt=b+(Z<0&&L>12?Math.PI:0),lt=De(S.h,dt),At=H*(Math.sin(S.h)*p.r.x+Math.cos(S.h)*p.r.z)>.05;J>7&&At?S.h+=lt*.7:(At||L<8)&&(t||L>8)&&(S.h+=Math.sign(lt)*Math.min(Math.abs(lt),2.8*n)),J>9&&S.scrape<=0&&(en(110,.12),xi=Math.min(.5,J/40)),J>22&&S.drifting&&Xf(!1)}Math.hypot(S.vx,S.vz)>8&&(S.scrape=.12,un.settings.particles&&Math.random()<n*90&&$e.spark(S.x+p.r.x*H*.9,S.y+.5,S.z+p.r.z*H*.9,S.vx*.5,S.vz*.5)),D=H*N}if(w===0&&R<0){S.x-=p.t.x*R,S.z-=p.t.z*R,S.vx=S.vz=0;let H=De(S.h,b);t&&(S.h+=Math.sign(H)*Math.min(Math.abs(H),2.8*n))}let G=e[Rt(w+(R>=0?1:-1),0,j.n)],A=Rt(Math.abs(R)/cn,0,1),I=(Math.abs(G.lift-p.lift)>1?p.y:p.y+(G.y-p.y)*A)+Xn({bank:p.bank+(G.bank-p.bank)*A},D);Zy(n,I,b),Jy(n);for(let H of j.pads)!S.air&&Math.hypot(H.x-S.x,H.z-S.z)<3&&S.boost<.9&&hs(1.1,"BOOST PAD");for(let H of j.hazards){let U=Math.hypot(H.x-S.x,H.z-S.z),X=S.y-H.y<1.6;if(!H.hit&&X&&U<2.3){H.hit=!0,H.fly={x:S.vx*.7,y:9,z:S.vz*.7},s0.push({at:Ce,hz:H,fly:{...H.fly}});let L=cs[vi].tough?.85:.55;S.vx*=L,S.vz*=L,S.hurt=1,S.boost=0,Xf(!1),xi=.6,Bc.crashes++,_i("CRASH!"),en(70,.35,.14),a2(60)}else if(!H.hit&&!H.passed&&S.i>H.i&&(H.passed=!0,X&&U<4.2&&Math.hypot(S.vx,S.vz)>30&&(hs(.45,"NEAR MISS"),un.settings.particles)))for(let L=0;L<9;L++)$e.spark((S.x+H.x)/2,S.y+.5+Math.random(),(S.z+H.z)/2,S.vx*.7,S.vz*.7)}yf(Me,j,n,S.i,re?null:S);for(let H of Fc())H.i>S.i+2?H.ahead=!0:H.ahead&&S.i>H.i+2&&(H.ahead=!1,hn("passed"),_i(`Passed ${H.name}!`,.9),en(600,.12));let z=!1;for(let H of Fc()){let U=(H.x-S.x)*o+(H.z-S.z)*a,X=Math.abs((H.x-S.x)*a-(H.z-S.z)*o);U>3&&U<18&&X<2.2&&l>30&&(z=!0)}let q=S.draft;S.draft=z?S.draft+n:Math.max(0,S.draft-n*2),q<=.3&&S.draft>.3&&_i("SLIPSTREAM",.8),S.draft>1.6&&(hs(.9,"SLINGSHOT"),S.draft=0);for(let H of Fc()){let U=S.x-H.x,X=S.z-H.z,L=Math.hypot(U,X);if(L<2.5&&L>.01&&Math.abs(S.y-H.car.position.y)<2){let J=(2.5-L)*.5;S.x+=U/L*J,S.z+=X/L*J,xi=Math.max(xi,.12)}}if(fs){if(w>=j.cps[zi]&&(Oa=j.cps[zi++]),fs.update(n,{speed:Math.hypot(S.vx,S.vz),steer:S.steer,drifting:S.drifting},S,{touch:ai,auto:us,pad:ed}),Wt!=="race")return}else if(zi<j.cps.length&&w>=j.cps[zi]){Oa=j.cps[zi];let H=ki?.splits?.[zi];mo.push(Ce),zi++,_i(`Checkpoint ${zi} \xB7 ${Ba(Yy())}`);let U=Ce-(H||Me[0].times[Oa]),X=U<0;if(k("#split").textContent=`${X?"\u2212":"+"}${Math.abs(U).toFixed(2)}`,!H){let L=document.createElement("span");L.textContent=" to gold",k("#split").append(L)}k("#split").className=X?"gain":"loss",Zm=3,en(X?780:560)}S.wrong=Math.abs(De(S.h,b))>2&&Math.hypot(S.vx,S.vz)>3?S.wrong+n:0,S.wrong>1&&_i(ai?"WRONG WAY":`WRONG WAY  (${qn("reset")[0]} to reset)`,.3);let F=Math.floor(Ce*20);for(;ar.length<=F;)ar.push([+S.x.toFixed(2),+S.y.toFixed(2),+S.z.toFixed(2),+u0().toFixed(3)]),hd.push(D_(S,An,Me));w>=j.finish&&(fs?h2():p2())}var cd=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:""),i0="",nd="";function p2(){if(ae)return rv(Ce);Wt="done",r0=1.5;let n=!ki||Ce<ki.time,t=1+(re?Ga().filter(u=>u.time&&u.timeOn===j.id&&u.time<Ce).length:Me.filter(u=>u.i>=j.finish).length);n&&gt.set(Va(j.id),{time:Ce,splits:mo,path:ar});let e=Me.find(u=>Ce<=u.finishTime)?.medal,i=Rt(Ce/Me[2].finishTime,.6,1.6),s=gt.get("pace");gt.set("pace",+(s?Ie(s,i,.4):i).toFixed(3)),__(e,j.id),hn("races"),hn("in-"+j.biomeName),t===1&&hn("wins"),e&&hn("medals"),e==="Gold"&&hn("golds"),Bc.crashes||hn("clean"),j.biome.storm&&hn("storm"),j.mirror&&hn("mirror"),j.id===jn()&&(hn("daily"),gt.get("streak")?.day!==jn()&&hn("days"));let r=[...Me].reverse().find(u=>u.finishTime<Ce);Ki=1.6,k("#resTitle").textContent=e&&!Ne?`${e} medal, ${Ba(t)} place`:`${Ba(t)} place`,k("#resTime").textContent=Yn(Ce);let o=ki&&Math.abs(Ce-ki.time)<.005;k("#resNote").textContent=o?`Exactly your best (${Yn(ki.time)})`:n?ki?`New best, ${(ki.time-Ce).toFixed(2)} s faster`:"First finish on this track":`+${(Ce-ki.time).toFixed(2)} s off your best (${Yn(ki.time)})`,k("#resGoal").textContent=r?`Only ${(Ce-r.finishTime).toFixed(2)} s off the ${r.medal.toLowerCase()} time`:"You beat the gold time",k("#resMedals").replaceChildren(...Me.map(u=>ov(u,Ce<=u.finishTime,`${u.medal}
${Yn(u.finishTime)}`)));let a=j_(mo,Ce,Me,[...j.cps,j.finish]);k("#resPace").textContent=a.map(u=>Ma[u]).join(" "),k("#resPace").ariaLabel="Pace, part by part: "+a.map(u=>u.toLowerCase()||"slower than bronze").join(", "),k("#resWhere").textContent=`${Ze[j.biomeName].emoji} ${j.name}${cd(j)}`,Ne&&w_(Ne,[{name:oo,at:Ce},...Me.map(u=>({name:u.name,at:Ce+(u.finishTime-u.clock)/u.form}))].sort((u,m)=>u.at-m.at).map(u=>u.name)),_2(),m2();let l=J_(mo,Ce,ki);k("#resSplits").replaceChildren(...l.map((u,m)=>{let _=document.createElement("li"),g=Math.abs(u)<.005;return _.className=g?"":u<0?"gain":"loss",_.textContent=`Part ${m+1}
${g?"even":(u<0?"\u2212":"+")+Math.abs(u).toFixed(2)}`,_})),k("#resSplits").hidden=!l.length;let c=j.id===jn()?Z_():0;k("#resStreak").textContent=c>1?`${c} days in a row on the daily track`:"";let h=Hi?.id===j.id?Ce-Hi.time:null;k("#resChallenge").textContent=h===null?"":h<0?`You beat their time by ${(-h).toFixed(2)} s. Send it back!`:`${h.toFixed(2)} s behind the time you were sent`;let d=dm(j.id,Ce);i0=Q_({game:Zi.gameName,id:j.id,name:j.name,emoji:j.biome.emoji,time:Ce,medal:e,place:Ba(t),pace:a,...Bc,days:c,link:d});let f=(u,m)=>Object.keys(u).indexOf(m).toString(36);nd=j.id&&dm(j.id,Ce,`${f(cs,vi)}${f(Rn,Ls)}${jp(ar,Ce,j)}`),k("#shareGhost").textContent="Send my ghost",k("#shareGhost").hidden=!nd,k("#share").textContent="Share result",re&&re.done(j.id,+Ce.toFixed(2)),Qm(),Ke("results"),[523,659,784].forEach((u,m)=>setTimeout(()=>en(u,.2),m*130))}var Hm=0,$f=0,Py=0;function jy(n){if(Wt!=="race"||Xe>0)return;let t=Math.hypot(S.vx,S.vz),e=t*n/1e3;if(hn("km",e),hn("secs",n),j.roam&&hn("roamKm",e),dc("top",t*3.6),S.drifting&&!S.air?(Hm+=n,hn("drift",n),dc("longDrift",Hm)):S.drifting||(Hm=0),S.air?($f+=n,$f>.25&&hn("air",n),dc("longAir",$f)):$f=0,(Py-=n)<0){Py=1;for(let i of xm())ka(`\u2B50 Goal done: ${i.text}`,!0)}}var Jm=0,ka=(n,t=!1)=>{k("#toast").textContent=n,Jm=4,t&&en(1040,.18,.05)};function m2(){let n=[...xm().map(t=>`\u2B50 Goal done: ${t.text}`),..._m().map(t=>`${t.icon} New badge: ${t.name}`)];k("#resNews").replaceChildren(...n.map(t=>{let e=document.createElement("li");return e.textContent=t,e})),k("#resNews").hidden=!n.length,tr()}var mn="",hd=[],s0=[],Dr=null,r0=0,Ge=N_(we);zn&&(Ge.shot="Chase");var Qy=0;function tv(n,t={path:ar,tape:hd,hits:s0,time:Ce}){if(n!=="photo"&&!Dr){if(t.path.length<40)return;Qy=t.time,Dr={car:{...S},clocks:Me.map(e=>e.clock),aside:Me.map(e=>e.dodge)},Ge.load({track:j,...t}),$e.clear(),Xc(),Ki=0}mn=n}function $c(){Dr&&(Object.assign(S,Dr.car),Me.forEach((n,t)=>{n.clock=Dr.clocks[t],n.dodge=Dr.aside[t],j.roam||vf(n,j)}),$e.clear()),mn="",Dr=null,Ge.paused=!1}function g2(n){Ge.play(n)&&($e.clear(),Xc());let t=Ge.pose(S,An);Me.forEach((e,i)=>{e.clock=t?t[i]:Ge.time,e.dodge=t?t[i+Me.length]:0,vf(e,j)});for(let{hz:e,fly:i}of Ge.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});mn==="watch"&&document.activeElement!==k("#filmAt")&&(k("#filmAt").value=Ge.time),k("#filmTime").textContent=Yn(Ge.time)}function o0(n,t){tv(n,t),mn===n&&(k("#film").dataset.how=n,k("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",k("#filmAt").max=Ge.length,k("#filmNote").textContent="Drag the picture to look around",qc(),Ke("film"))}function a0(){if(mn==="photo")return mn="",Ke("pause");if(Wt==="menu")return bo(),xv(),Ke("records");zn||re||ae?$c():mn="back",Ke("results")}function qc(){k("#filmPlay").textContent=Ge.paused?"Play":"Pause",k("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[Ge.speed]}`,k("#filmShot").textContent=`Camera: ${Ge.shot}`}var x2=()=>{mn==="watch"&&Ge.shot!=="Free"&&(Ge.shot="Free",Ge.free.yaw=Math.atan2(we.position.x-S.x,we.position.z-S.z),qc())},Jf=(n,t,e=1)=>{x2();let i=Ge.free;i.yaw+=n,i.up=Rt(i.up+t,.02,1.45),i.far=Rt(i.far*e,3.6,40)};function _2(){k("#resCup").hidden=!Ne,k("#again").textContent=Ne?_a(Ne)?"To the podium":"Next race":"Race again",Ne&&(k("#resCupName").textContent=`${mi[Ne.k].name}, ${_a(Ne)?"final points":`after race ${Ne.race} of ${mi[Ne.k].tracks.length}`}`,k("#resCupList").replaceChildren(...lm(Ne).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===oo&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function ev(n){let t=bf();if(re){k("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Ne=t?.k===n?t:am(n,k("#cupLevel").value),Cn(Mf(Ne))}function y2(){let n=lm(Ne),t=1+n.findIndex(o=>o.name===oo),{name:e,prize:i}=mi[Ne.k],s=ao()[e]===1;$c(),T_(Ne,t),gt.set("cupLevel",Ne.level),Wt="podium";let r=Vc.show(j,n.map(o=>o.name===oo?{me:!0}:{car:Me.find(a=>a.name===o.name).car}));Object.assign(S,{x:r.x,y:r.y,z:r.z,h:r.h,i:j.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Fa=0;for(let o in An)An[o]=0;$e.clear(),Ki=t<4?6:0,k("#podTitle").textContent=`${cm[t]||"\u{1F3C1}"} ${Ba(t)} in the ${e}`,k("#podText").textContent=t===1?s?`You won it again, on ${Ne.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,k("#podList").replaceChildren(...n.map(o=>{let a=document.createElement("li"),l=document.createElement("b");return o.name===oo&&(a.className="you"),l.textContent=o.points,a.append(o.name+" ",l),a})),k("#podAgain").onclick=(o=>()=>ev(o))(Ne.k),Ne=null,fv(),Ke("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((o,a)=>setTimeout(()=>en(o,.3),a*170))}function nv(){k("#cupList").replaceChildren(...A_(ev)),k("#cupLevel").value=uc[gt.get("cupLevel")]?gt.get("cupLevel"):"Normal",k("#cupNote").textContent=bf()?"You can carry on with the cup you started. Starting another one replaces it.":""}function iv(n,t){l0(),bo(),ae=gy(n,t),mm(!0);for(let e of ae.seats){let i=Is(Rn[e],!0,vi);i.visible=!1,gn.add(i),rr.set(e,i)}k("#restart").textContent="Skip this turn",c0("Get ready")}function l0(){if(ae){ae=null,mm(!1);for(let n of rr.values())gn.remove(n);rr.clear(),k("#restart").textContent="Restart",k("#podDone").hidden=!1,or()}}function c0(n){let t=Ra(ae);if(or(Rn[t],"Plain"),j.id!==Ec(ae)){ad(Ec(ae)),Mo(j.start-3),Ce=0,$e.clear(),Wt="menu";for(let e of Me)e.car.visible=!1}k("#turnTitle").textContent=`${t}, it's your turn`,k("#turnNews").textContent=n,k("#turnTrack").textContent=`${j.biome.emoji||Ze[j.biomeName].emoji} ${j.name}, track ${ae.race+1} of ${ae.tracks.length}`,sv(),k("#turnGo").textContent=`Start ${t}'s turn`,Ke("turns")}function sv(){let n=(e,i,s="")=>{let r=document.createElement("li"),o=document.createElement("b");return o.textContent=i,r.append(e+s+" ",o),r};k("#turnTimes").replaceChildren(...Aa(ae).map(e=>n(e.seat,e.time===null?"skipped":Yn(e.time),e.got===void 0?"":` (+${e.got})`))),k("#turnTimes").hidden=!ae.runs.length;let t=ae.tracks.length>1&&(ae.race>0||ae.turn>=ae.order.length);k("#turnPoints").hidden=k("#turnPointsName").hidden=!t,k("#turnPoints").replaceChildren(...Bf(ae).map(e=>n(e.seat,e.points)))}function rv(n){let t=Ra(ae),e=wc(ae),i=xy(ae,n===null?{time:n}:{time:n,splits:mo,path:ar});Wt="done",r0=1e9;let s=wc(ae);n!==null&&(Ki=1.6,[523,659,784].forEach((o,a)=>setTimeout(()=>en(o,.2),a*130)));let r=n===null?`${t} skipped a turn.`:e?s.seat===t?`${t} takes the lead by ${(e.time-n).toFixed(2)} s.`:`${t} finished ${(n-e.time).toFixed(2)} s behind ${e.seat}.`:`${t} finished in ${Yn(n)}.`;if(!i)return c0(r);k("#turnTitle").textContent=s?`${s.seat} wins ${j.name}`:"Nobody finished",k("#turnNews").textContent=r,k("#turnTrack").textContent=`Track ${ae.race+1} of ${ae.tracks.length} is done.`,sv(),k("#turnGo").textContent=Nm(ae)?"To the podium":"Next track",Ke("turns")}function h0(){if(Wt==="podium")return;if(ae.turn<ae.order.length)return Cn(Ec(ae));if(!Nm(ae))return _y(ae),c0("The player in front drives first.");let n=Bf(ae),t=n[0];or(Rn[t.seat],"Plain");for(let[i,s]of rr){gn.remove(s);let r=Is(Rn[i],!1,vi);gn.add(r),xo&&ud(r,xo),r.visible=!1,rr.set(i,r)}$c(),Wt="podium";let e=Vc.show(j,n.map((i,s)=>s?{car:rr.get(i.seat)}:{me:!0}));Object.assign(S,{x:e.x,y:e.y,z:e.z,h:e.h,i:j.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Fa=0;for(let i in An)An[i]=0;$e.clear(),Ki=6,k("#podTitle").textContent=t.points?`${t.seat} wins!`:"No winner this time",k("#podText").textContent="",k("#podList").replaceChildren(...n.map(i=>{let s=document.createElement("li"),r=document.createElement("b");return r.textContent=i.points,s.append(i.seat+" ",r),s})),k("#podDone").hidden=!0,k("#podAgain").onclick=((i,s)=>()=>iv(i,s))(ae.seats.length,ae.tracks.length),Ke("podium"),[523,659,784,1047].forEach((i,s)=>setTimeout(()=>en(i,.3),s*170))}function ov(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var u0=(n=S)=>n.h+(n.drifting?n.steer*.2:0);function ud(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=un.settings.detail?1:0}function v2(n,t){let e=new Set;for(let a of mn&&mn!=="photo"?[]:Ga()){let l=Lr.get(a.id),c=a.paint+a.pattern+a.second+a.rims;l&&l.userData.kind!==a.car&&(gn.remove(l),l=null),l||(l=Is(Rn[a.paint],!1,a.car),l.userData.kind=a.car,gn.add(l),Lr.set(a.id,l),xo&&ud(l,xo),l.position.set(a.p[0],a.p[1],a.p[2])),l.userData.look!==c&&(l.userData.look=c,hc(l,Rn[a.paint],a.pattern,Rn[a.second]),(a.rims!=="Chrome"||l.userData.rimSkin)&&em(l,so[a.rims][0]));let[h,d,f,u,m,_]=a.p,g=Math.min(.4,(t-a.seen)/1e3),x=h+m*g,v=f+_*g,E=Math.hypot(x-l.position.x,v-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Ie(l.position.x,x,E),Ie(l.position.y,d,E),Ie(l.position.z,v,E)),l.rotation.y+=De(l.rotation.y,u)*E;for(let y of l.userData.wheels)y.spin.rotation.x+=Math.hypot(m,_)*n/.52;e.add(a.id)}let i=Wt==="race"||Wt==="paused"||Wt==="done",s=yi?.car.visible?[{id:"ghost",name:"Their ghost",colour:Dc[yi.colour],x:yi.car.position.x,y:yi.car.position.y,z:yi.car.position.z,h:yi.car.rotation.y}]:[];if(ae)for(let[a,l]of rr)l.visible&&s.push({id:a,name:a,colour:Dc[a],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y});let r=j.roam&&Wt==="race"&&(j.events.target||j.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];l2.update(i&&(!mn||mn==="photo")?Ga().map(a=>{let l=Lr.get(a.id);return{id:a.id,name:Wa(a),colour:Dc[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],S,n);for(let[a,l]of Lr)l.visible=e.has(a)&&Wt!=="menu",(re&&!re.peers.has(a)||!re)&&(gn.remove(l),Lr.delete(a))}function Wa(n){let t=i=>`${i.paint} ${i.car}`,e=re?[{id:re.id,paint:Ls,car:vi},...re.peers.values()].filter(i=>t(i)===t(n)).map(i=>i.id).sort():[];return t(n)+(e.length>1?` ${e.indexOf(n.id)+1}`:"")}function av(){let n=document.createElement("li");n.textContent=`You: ${Wa({id:re?.id,paint:Ls,car:vi})}`;let t=re&&[...re.peers.values()].find(e=>e.k);k("#mpFollow").hidden=!t,k("#mpWins").textContent=lv(),t&&(k("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),k("#mpList").replaceChildren(n,...re?[...re.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${Wa(e)}`,i}):[])}var za={},Km=0,jm=0,lv=()=>re&&Object.keys(za).length?`Wins so far: you: ${za.me||0}${[...re.peers.values()].map(n=>`, ${Wa(n)}: ${za[n.id]||0}`).join("")}`:"";function Qm(){let n=re&&!j.roam?[...re.peers.values()].filter(e=>e.time&&e.timeOn===j.id):[];if(k("#resFriends").hidden=!n.length,!(re&&!j.roam&&Wt==="done"?Ga().some(e=>!(e.time&&e.timeOn===j.id)):!0)&&n.length&&Km!==jm&&!n.some(e=>e.counted)){Km=jm;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+Ce.toFixed(2)?e.id:"me";za[i]=(za[i]||0)+1}k("#resWins").textContent=lv();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!re;k("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${Wa(e)}: ${Yn(e.time)}`,i}))}var M2=(n=Dr?.car||S)=>({k:Wt==="menu"||!n?"":j.id,p:n?[n.x,n.y,n.z,u0(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function Ps(n){let t=!!(Zi.multiplayer.url&&Zi.multiplayer.key),e=gt.get("mpAge");k("#mpWho").hidden=!t,k("#mpAge").hidden=!t||e!==null,k("#mpOut").hidden=!t||!!re||e!==!0,k("#mpIn").hidden=!re,k("#mpHere").hidden=!!re,k("#mpRoom").textContent=re?re.code:"",n!==void 0?k("#mpNote").textContent=n:t?e===!1&&(k("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):k("#mpNote").textContent="Playing with friends isn't switched on yet.",av()}var Ly=null,t0=0,Da=null,b2=()=>Ly||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{Ly=null,e.remove(),t()},document.head.append(e)});async function cv(n){if(gt.get("mpAge")!==!0)return;hv(),Ps("Joining\u2026");let t=++t0,e;try{e=await b2()}catch{return Ps("Can't load the friends part of the game. Check your connection and try again.")}t!==t0||re||(re=e.joinRoom(Zi.multiplayer,n,{paint:Ls,car:vi,pattern:Ua,second:Nc,rims:go},{paint:Object.keys(Rn),car:Object.keys(cs),pattern:Object.keys(Ir),second:Object.keys(Rn),rims:Object.keys(so)},M2,{players(){av()},go(i){Wt==="race"&&j.id===i&&!j.roam||Cn(i)},done(){Wt==="done"&&Qm()},news(i,s){ka(`${Wa(i)} ${s==="in"?"joined":s==="out"?"left":`says: ${Kp[s]}`}`),en(s==="out"?330:740,.1,.05),Wt==="done"&&Qm()},status(i){i==="full"?(re=null,Ps(`That room is full (${4} players).`)):Ps(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&Da?ka("Connection to your friends lost. Trying again\u2026"):i==="in"&&Da===!1&&ka("Back with your friends"),i==="in"?Da=!0:Da&&(Da=!1)}}),Ps("Joining\u2026"))}function hv(){t0++,Da=null,za={},Km=0;let n=re;re=null,n?.leave(),Ps("")}function Gm(n,t){let e=Math.max(0,Ce-rd)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(Wt==="race"||Wt==="paused")&&Xe<=0&&!!r,n.visible&&(n.position.set(Ie(s[0],r[0],o),Ie(s[1],r[1],o),Ie(s[2],r[2],o)),n.rotation.y=s[3]+De(s[3],r[3])*o)}function S2(n,t,e,i){if(j.roam)return Math.atan((j.heightAt(n+e*1.4,t+i*1.4)-j.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=j.S[Math.max(0,S.i-1)],r=j.S[Math.min(j.n,S.i+1)];return s.lift>r.lift+1?Uc:Math.atan((r.y-s.y)/(2*cn))*(s.t.x*e+s.t.z*i)}function E2(n,t){if(!j.roam)for(let e of Fc()){let i=Math.abs(e.i-S.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&Wt==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,zn?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!un.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of Wy)Math.random()<n*26&&$e.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,j.S[e.i].patch?j.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function kc(n,t){let e=Math.hypot(S.vx,S.vz),i=Wt==="race"||!!mn,s=S.boost>0&&i,r=Math.sin(S.h),o=Math.cos(S.h),a=Zn.userData;Zn.position.set(S.x,S.y,S.z),Zn.rotation.y=u0();let l=zn?.5:1;a.body.rotation.z=Rt(An.roll,-.12,.12)*l,a.body.rotation.x=Rt(An.pitch+(S.air?-.06:0),-.11,.11)*l,a.body.position.y=Rt(An.y,-.22,.1)*l;for(let F of j.hazards)F.fly&&F.hit&&Wt!=="paused"&&(F.mesh.position.x+=F.fly.x*n,F.mesh.position.y+=F.fly.y*n,F.mesh.position.z+=F.fly.z*n,F.fly.y-=24*n,F.mesh.rotation.x+=9*n,F.mesh.position.y<-60&&(F.fly=null));let c=nn.brake&&Wt==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,Fa=Ie(Fa,S.air?0:Math.atan(j.S[S.i].bank),Math.min(1,n*10)),Zn.rotation.z=Fa,Uc=Ie(Uc,S.air?Math.atan(S.vy/Math.max(20,e))*.6:S2(S.x,S.z,r,o),Math.min(1,n*14)),Zn.rotation.x=-Uc;for(let F of a.flames)F.visible=s,s&&F.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,zn?1:.75+Math.random()*.6);let{particles:h,shake:d}=un.settings,f=!!j.biome.storm,u=!j.roam&&!!j.S[S.i].tunnel;for(let F of a.wheels)F.spin.rotation.x+=e*n/.52,F.front&&(F.hub.rotation.y=Rt(S.steer*.42-(S.drifting?S.lead*.9:0),-.5,.5));if(i&&!S.air&&Xe<=0){let F=!S.drifting&&Math.abs(S.steer)>.8&&e>32;if(Wy.forEach((H,U)=>{let X=S.x-r*1.32+o*H,L=S.z-o*1.32-r*H,J=S.y+Math.sin(Fa)*H;S.drifting&&$e.mark(U,X,J,L),h&&(S.drifting?(Math.random()<n*40&&$e.puff(X,J+.35,L,S.charge>2.4?16743092:S.charge>1.7?16755797:S.charge>=Je.longDrift?8837375:16053752,-S.vx*.1,1.4,-S.vz*.1,.7,2.5,.7,.42),S.charge>=Je.longDrift&&Math.random()<n*14&&$e.spark(X,J+.1,L,S.vx*.55,S.vz*.55)):f&&e>16&&!j.S[S.i].tunnel?Math.random()<n*e*.5&&$e.puff(X,J+.25,L,j.biome.dust,S.vx*.35,1.6,S.vz*.35,.5,3,.4,.3):j.S[S.i].patch&&e>10?Math.random()<n*25&&$e.puff(X,J+.3,L,j.biome.dust,-S.vx*.08,1,-S.vz*.08):F&&Math.random()<n*40&&$e.puff(X,J+.25,L,14672874,S.vx*.6,.7,S.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(nn.gas||us)&&!nn.brake)for(let H of[-.55,.55])Math.random()<n*10&&$e.puff(S.x-r*2.45+o*H,S.y+.47,S.z-o*2.45-r*H,11449792,S.vx*.86,.4,S.vz*.86,.24,1.2,.2,.3)}if((!S.drifting||S.air||!i)&&$e.lift(),$e.streak(n,e,zn||Wt!=="race"?0:Math.max(Rt((e-38)/30,0,1)*.55,S.draft>.1?.8:0)),Ki>0&&!zn&&h){Ki-=n;for(let F=0;F<3;F++)$e.puff(S.x+r*12+(Math.random()-.5)*14,S.y+6+Math.random()*3,S.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}$e.update(n),$e.drift(n,we.position,!u&&!zn&&(h||!!j.biome.storm),!h);let m=Wt==="race"||mn==="watch"&&!Ge.paused;if(hy(m||Wt==="menu"?j.biome.storm:"",u),f&&h&&i&&Xe<=0){for(let F of Fc())if(Math.abs(F.i-S.i)<45&&Math.random()<n*14){let H=j.S[F.i].t;$e.puff(F.x-H.x*1.6,F.car.position.y+.4,F.z-H.z*1.6,j.biome.dust,H.x*14,1.8,H.z*14,.55,3.4,.5,.3)}}if(Wt!=="paused"&&E2(n,i&&Xe<=0),Gm(Hy,ae?null:ki?.path),yi&&Gm(yi.car,yi.path),ae)for(let[F,H]of rr)Wt!=="podium"&&Gm(H,ae.runs.find(U=>U.seat===F)?.path);let _=we.aspect<1?1.3:1,g=po==="Far"?1.6:1,x=(8.4+(s&&!zn?1.2:0))*_*g,v=S.drifting?S.h+De(S.h,Math.atan2(S.vx,S.vz))*.5:S.h;if(zn||Wt!=="race")nr=v,Lc=0;else for(let F=n;F>0;F-=.01){let H=Math.min(.01,F);Lc+=(De(nr,v)*200-Lc*24)*H,nr+=Lc*H}let E=new $(S.x-Math.sin(nr)*x,S.y+3.35*_*g,S.z-Math.cos(nr)*x);td.lerp(E,1-Math.exp(-11*n)),we.position.copy(td);let y=S.vx*o-S.vz*r,w=!zn&&Wt==="race";for(let F=n;F>0;F-=.01){let H=Math.min(.01,F);Zf+=(((w?Rt(-y*.09,-1.7,1.7):0)-Pc)*55-Zf*11)*H,Pc+=Zf*H,Ic+=((S.y+(w?An.y*2.2:0)-La)*110-Ic*15)*H,La+=Ic*H}w||(La=S.y,Ic=0),we.position.x+=Math.cos(nr)*Pc,we.position.z-=Math.sin(nr)*Pc,we.position.y=La+3.35*_*g,ed&&d&&xi>Cy+.04&&My(xi*1.5,90+xi*350),Cy=xi=Math.max(0,xi-n*1.6);let M=d?xi+(s?.06:0)+Rt((e-42)/12,0,1)*.055:0;if(we.position.x+=(Math.random()-.5)*M,we.position.y+=(Math.random()-.5)*M,we.lookAt(S.x+r*6,Ie(S.y,La,.5)+1.5,S.z+o*6),po==="Bonnet"&&Wt!=="menu"){let F=Math.sin(v),H=Math.cos(v);we.position.set(S.x+F*.8,S.y+1.62,S.z+H*.8),we.position.x+=(Math.random()-.5)*M*.4,we.position.y+=(Math.random()-.5)*M*.4,we.lookAt(S.x+F*14,S.y+1.1,S.z+H*14)}if(Wt==="podium")Vc.film(we,n);else if(f0){Na+=zn?0:n*.35;let F=we.aspect<1?9.5:7.4;we.position.set(S.x+Math.sin(S.h+Na)*F,S.y+2.3,S.z+Math.cos(S.h+Na)*F),we.lookAt(S.x,S.y+.75,S.z)}else if(Wt==="menu"){Na+=zn?0:n*.13;let F=S.h+Math.sin(Na)*.55-.35,H=we.aspect<1?17:13;we.position.set(S.x+r*3+Math.sin(F)*H,S.y+2.6,S.z+o*3+Math.cos(F)*H),we.lookAt(S.x+r*3,S.y+1.1,S.z+o*3)}pv(mn!=="watch"&&["podium","menu","done"].includes(Wt)),km=Ie(km,zn||Wt!=="race"?0:Rt(An.roll,-.1,.1)*.45,Math.min(1,n*6)),we.rotateZ(-km);let p=zn?64:62+Rt(e/Je.top,0,1.2)**1.5*17+(s?7+S.punch*9:0);we.fov=Ie(we.fov,p,Math.min(1,n*(s&&S.punch>.5?10:5))),we.updateProjectionMatrix(),mn&&Ge.film(S,n),v2(n,performance.now()),j.sky.position.set(we.position.x,0,we.position.z),j.roam&&j.frame(S,Wt==="paused"?0:n,!!re,un.settings.level==="low",()=>{en(392,.35,.05),en(494,.35,.05)});for(let F of Me)F.car.visible&&nm(F.car,we);for(let F of Lr.values())F.visible&&nm(F,we);for(let F of j.slices)F.visible=F.userData.z-S.z>-350&&F.userData.z-S.z<750;ds.position.set(S.x-38,S.y+44,S.z-28),ds.target.position.set(S.x,S.y,S.z),k("#time").textContent=Yn(Ce);let b=j.roam?j.events.line||j.traffic.line:"";k("#event").textContent!==b&&(k("#event").textContent=b),Zm>0&&(Zm-=n)<=0&&(k("#split").textContent="");let D=k("#lights"),R=Wt==="race"&&!j.roam&&Ce<.8?Xe>0?String(3-Math.ceil(Xe)+1):"go":"";D.dataset.n!==R&&(D.dataset.n=R),D.classList.toggle("now",Xe>0&&Xe<.7);let N=Math.round(e*3.6);k("#speed").textContent=N,k("#gear").textContent=r2.draw(N,s,n),k("#place").textContent=j.roam?j.count():Ba(Yy()),(Ay-=n)<=0&&(Ay=.2,k("#gap").textContent=Wt==="race"&&Xe<=0&&!j.roam?u2():""),k("#progress").style.width=Rt((S.i-j.start)/(j.finish-j.start),0,1)*100+"%";let G=S.nitro>=qm-.001&&Wt==="race"&&Xe<=0;k("#charge").style.width=S.nitro*100+"%",k("#meter").classList.toggle("ready",G),k("#tNitro").classList.toggle("ready",G);let A=G?ai?"NITRO READY":ed?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${qn("nitro")[0].toUpperCase()}`:"NITRO";k("#meterName").textContent!==A&&(k("#meterName").textContent=A),k("#rush").classList.toggle("on",s&&!zn);let I=0,z=Rt(Math.round(e*1.8/cn),25,70);for(let F=S.i+8;F<Math.min(j.n,S.i+z);F++)if(Math.abs(j.S[F].curve)>.016){I=Math.sign(j.S[F].curve);break}(Wt!=="race"||Xe>0)&&(I=0),I!==Ry&&(Ry=I,k("#turn").textContent=I?I>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",I&&en(I>0?700:760,.07,.045)),Wt==="race"&&!fs?Nr.update({counting:Xe>0,bend:I,speed:e,drifting:S.drifting,ready:S.charge>=Je.longDrift,nitro:G}):Nr.hide(),zy.draw(S,re?Ga().map(F=>({x:F.p[0],z:F.p[2],paint:parseInt(Dc[F.paint].slice(1),16)})):ae?[...rr].filter(([,F])=>F.visible).map(([F,H])=>({x:H.position.x,z:H.position.z,paint:parseInt(Dc[F].slice(1),16)})):j.roam?j.traffic.dots:Me,Rn[ae&&Ra(ae)||Ls]);let q=S.drifting&&!S.air?Rt(.35+Math.abs(De(S.h,Math.atan2(S.vx,S.vz)))*1.2,0,1):0;Nf(m,e,q,s,Wt==="race"&&S.scrape>0),w2(m&&Xe<=0,n,r,o),uv()}var Rc=0;function w2(n,t,e,i){let s=99,r=null,o=re?[...Lr.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(S.vx,S.vz)})):j.roam?j.traffic.heard:Me.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-S.x,c.z-S.z);h<s&&(s=h,r=c)}if(!r||!n){Df(!1),Rc=0;return}let a=r.x-S.x,l=r.z-S.z;Df(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,Rc&&t>0&&Math.abs(Rc-s)<6?(Rc-s)/t:0),Rc=s}var Cc=0;function uv(){let n=j.roam?.3:Rt((S.i-j.start)/(j.finish-j.start),0,1),t=Wt==="podium"?.9:Wt==="paused"?Cc:Wt!=="race"?0:Xe>0?.2:S.boost>0||S.charge>1?1:n>.8?.9:.4+n*.4;Cc+=(t-Cc)*(t>Cc?.05:.01),dy(j.roam?j.placeAt(S):j.biomeName,j.id,Cc,Wt==="paused")}function Ke(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&k(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==f0&&C2(n==="garage"),n==="title"&&j&&T2()}function T2(){let n=gt.get(Va(j.id)),t=Hi?.id===j.id,e=n&&Me.find(r=>n.time<=r.finishTime)?.medal,i=Ze[j.biomeName];k("#trackName").textContent=`${i.emoji} ${j.id===jn()?"Today: ":""}${j.name}, ${i.label}${cd(j)}`,k("#bestLine").textContent=n?`Your best on this track: ${Yn(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Beat these times to win a medal.",k("#titleMedals").replaceChildren(...Me.map(r=>ov(r,n&&n.time<=r.finishTime,`${r.medal}
${Yn(r.finishTime)}`)));let s=fm();k("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",k("#challenge").hidden=!t,t&&(k("#challenge").textContent=`You've been challenged: beat ${Yn(Hi.time)} on this track.${Hi.ghost?" Their ghost will race you.":""}`),k("#daily").textContent=t?"Race the challenge":"Race today's track",k("#lessonOpen").hidden=t||He("races")>0||!!gt.get("lesson"),k("#toToday").hidden=!t||j.id===jn()}function bo(){$c(),tr(),Wt="menu",Ne=null,l0(),$y(!1),Vc.hide(),ad(Hi?.id||jn()),Mo(j.start-3),Ce=0,$e.clear(),yf(Me,j,0),Xc(),Ki=0,Ke("title")}var fd=()=>{if(Wt==="race"){tr(),Wt="paused";for(let n in nn)nn[n]=!1;Ke("pause")}},zc=()=>{Wt==="paused"&&(Wt="race",Ke(null))};document.title=`${Zi.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Zi.gameName);var fv=()=>k("#paints").replaceChildren(...Object.entries(Rn).map(([n,t])=>{let e=document.createElement("button"),i=od(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===Ls),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(or(t),k("#paintNote").textContent=i?"":`Win the ${$m(n).name} to unlock ${n} paint.`,!!i){Ls=n,gt.set("paint",n),re?.change({paint:n});for(let s of k("#paints").children)s.ariaPressed=String(s===e)}},e}));fv();var A2=()=>{let n=Gy();k("#patterns").replaceChildren(...Object.entries(Ir).map(([t,{need:e}])=>{let i=document.createElement("button"),s=n>=e;return i.type="button",i.className="carpick"+(s?"":" locked"),i.textContent=s?t:`\u{1F512} ${t}`,i.ariaPressed=String(t===Ua),i.onclick=()=>{if(or(void 0,t),k("#patternNote").textContent=s?"":`${t} needs ${e} badges. You have ${n}. The record book lists them.`,!!s){Ua=t,gt.set("pattern",t),re?.change({pattern:Ua}),k("#seconds").hidden=t==="Plain";for(let r of k("#patterns").children)r.ariaPressed=String(r===i)}},i})),k("#seconds").hidden=Ua==="Plain",k("#seconds").replaceChildren(...Object.entries(Rn).filter(([t])=>od(t)).map(([t,e])=>{let i=document.createElement("button");return i.type="button",i.className="swatch",i.ariaLabel=`${t} pattern`,i.title=t,i.ariaPressed=String(t===Nc),i.style.background="#"+e.toString(16).padStart(6,"0"),i.onclick=()=>{Nc=t,gt.set("second",t),or(),re?.change({second:Nc});for(let s of k("#seconds").children)s.ariaPressed=String(s===i)},i}))},go=so[gt.get("rims")]&&co()>=so[gt.get("rims")][1]?gt.get("rims"):"Chrome",dd=n=>{(n!=="Chrome"||Zn.userData.rimSkin)&&em(Zn,so[n][0])},R2=()=>k("#rims").replaceChildren(...Object.entries(so).map(([n,[t,e]])=>{let i=document.createElement("button"),s=co()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===go),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(dd(n),k("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${co()}. Daily goals earn them.`,!!s){go=n,gt.set("rims",n),re?.change({rims:go});for(let r of k("#rims").children)r.ariaPressed=String(r===i)}},i}));dd(go);function dv(){k("#cars").replaceChildren(...Object.entries(cs).map(([n,t])=>{let e=document.createElement("button"),i=rm(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===vi),e.onclick=()=>{if(!i){d0(n),Dy(n),k("#carNote").textContent=y_(n);return}I2(n),dv(),k("#cars [aria-pressed=true]").focus()},e})),Dy(vi)}function Dy(n){let t=cs[n];k("#carNote").textContent=t.about,k("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var f0=!1,Na=0;function C2(n){f0=n,Na=.6;for(let t of Me)t.car.visible=!n&&!j?.roam&&!re&&!ae;n?(dv(),R2(),A2(),k("#paintNote").textContent=k("#rimNote").textContent=k("#patternNote").textContent=""):(d0(vi),or(),dd(go))}function pv(n){if(!n){we.view?.enabled&&we.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=k(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return pv(!1);t>e?we.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):we.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function I2(n){d0(n),n!==vi&&(vi=n,gt.set("car",n),re?.change({car:n}))}var Ny=vi;function d0(n){if(n===Ny)return;Ny=n;let t=Zn;Zn=Is(Rn[Ls],!1,n),Zn.position.copy(t.position),Zn.rotation.copy(t.rotation),or(),dd(go),gn.remove(t),gn.add(Zn),xo&&ud(Zn,xo),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var Kf=["Chase","Far","Bonnet"],po=Kf.includes(gt.get("view"))?gt.get("view"):"Chase",mv=()=>{k("#view").textContent=`Camera: ${po}`};function gv(){po=Kf[(Kf.indexOf(po)+1)%Kf.length],gt.set("view",po),mv(),Wt==="race"&&_i(`${po} camera`,.8)}k("#view").onclick=gv;mv();k("#daily").onclick=()=>Cn(Hi?.id||jn());k("#roam").onclick=()=>Cn("roam");k("#isles").onclick=()=>Cn("roam-isles");k("#tourOpen").onclick=()=>{p0(),Ke("tour")};k("#podDone").onclick=()=>{bo(),nv(),Ke("cups")};k("#garageOpen").onclick=()=>Ke("garage");k("#cupsOpen").onclick=()=>{nv(),Ke("cups")};k("#cupLevel").append(...Object.keys(uc).map(n=>new Option(n,n)));k("#cupLevel").onchange=n=>gt.set("cupLevel",n.target.value);k("#recordsOpen").onclick=()=>{xv(),Ke("records")};function xv(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};k("#starCount").textContent=`You have ${co()} star${co()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,k("#goalList").replaceChildren(...If().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":`${Math.floor(a.have*10)/10} of ${a.n}`),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;k("#totals").replaceChildren(...[["Races",He("races")],["First places",He("wins")],["Distance",`${He("km").toFixed(He("km")<10?1:0)} km`],["Time driving",e(He("secs"))],["Top speed",`${Math.floor(He("top"))} km/h`],["Longest drift",`${He("longDrift").toFixed(1)} s`],["Longest jump",`${He("longAir").toFixed(1)} s`],["Near misses",He("near")],["Rivals passed",He("passed")],["Things knocked over",He("smash")],["Strikes",He("strike")]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=pc();k("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,k("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won||a.n===1?"":` (${Math.floor(a.have)} of ${a.n})`)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=gt.names().filter(a=>/^best4\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=ro(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];k("#bestNone").hidden=!!o.length,k("#bestRuns").replaceChildren(...o.map(a=>{let l=gt.get(Va(a)),c=nc(a),h=n("li",""),d=`${c.name}${cd({mirror:c.mirror,biome:c.storm?eo(c.place):{}})}`;h.append(n("span",`${Ze[c.place].emoji} ${d}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?Ma[sm(r[a])]+" ":""}${Yn(l.time)}`));let f=n("button","Race");if(f.ariaLabel=`Race ${d}`,f.onclick=()=>Cn(a),h.append(f),l.path){let u=n("button","Watch");u.ariaLabel=`Watch ${d}`,u.onclick=()=>{ad(a),Mo(j.start),o0("watch",{path:l.path,time:l.time})},h.append(u)}return h}))}var id=!1,Hc=!1,Uy=()=>(id?"m":"")+(Hc?"s":"");k("#tourMirror").onclick=()=>{id=!id,p0()};k("#tourStorm").onclick=()=>{Hc=!Hc,p0()};function p0(){let n=ro(),t=Object.fromEntries(Kn.map((e,i)=>`tour-${i+1}${Uy()}`).filter(e=>n[e]).map(e=>[e,n[e]]));k("#tourMirror").ariaPressed=String(id),k("#tourStorm").ariaPressed=String(Hc),k("#tourCount").textContent=`Medals on ${Object.keys(t).length} of ${Kn.length} tracks, ${Object.values(t).filter(e=>e===3).length} of them gold.`,k("#tourList").replaceChildren(...Kn.map(([e,i],s)=>{let r=`tour-${s+1}${Uy()}`,o=document.createElement("button"),a=gt.get(Va(r)),l=sm(t[r]),c=document.createElement("canvas"),h=document.createElement("span"),d=document.createElement("small");return c.width=c.height=96,c.ariaHidden="true",P2(c,r),h.textContent=`${(Hc?eo(i):Ze[i]).emoji} ${e}`,d.textContent=a?`${l?Ma[l]+" ":""}${Yn(a.time)}`:"Not raced yet",o.type="button",o.className="trackpick",o.append(c,h," ",d),o.ariaLabel=`${h.textContent} ${d.textContent}, ${Ze[i].label}${l?`, ${l.toLowerCase()} medal`:""}`,o.onclick=()=>{re?.go(r),Cn(r)},o}))}function P2(n,t){let e=qx(t),i=n.getContext("2d"),s=e.map(_=>_.x),r=e.map(_=>_.z),o=n.width,a=9,[l,c,h,d]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],f=(o-a*2)/Math.max(c-l,d-h),u=_=>o/2-(_.x-(l+c)/2)*f,m=_=>o/2-(_.z-(h+d)/2)*f;i.lineJoin=i.lineCap="round";for(let[_,g]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=_,i.strokeStyle=g,i.beginPath(),i.moveTo(u(e[0]),m(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(u(e[x]),m(e[x]),(u(e[x])+u(e[x+1]))/2,(m(e[x])+m(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(u(e.at(-1))-5,m(e.at(-1))-5,10,10)}k("#mpOpen").onclick=()=>{Ke("mp"),Ps(""),Ps()};k("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));k("#ageGo").onclick=()=>{let n=+k("#ageMonth").value,t=+k("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){k("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);gt.set("mpAge",i>=13),k("#ageYear").value="",k("#ageMonth").value="",k("#mpNote").textContent="",Ps(),k("#mp h2").focus()};k("#mpCreate").onclick=()=>cv(i_());var _v=()=>{let n=Jp(k("#mpCode").value);n?cv(n):k("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};k("#mpJoin").onclick=_v;k("#mpCode").onkeydown=n=>{n.key==="Enter"&&_v()};k("#mpLeave").onclick=hv;k("#mpFollow").onclick=()=>{let n=re&&[...re.peers.values()].find(t=>t.k);n&&Cn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...Kp.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(re){re.say(e),ka(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));k("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${re.code}`:re.code;try{await navigator.clipboard.writeText(t),k("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{k("#mpNote").textContent=t}};k("#mpTrack").append(new Option("Today's track",""),...Kn.map(([n,t],e)=>new Option(`${Ze[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>k("#mpTrack").value?k("#mpTrack").value+(k("#mpMirror").checked?"m":"")+(k("#mpStorm").checked?"s":""):jn()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])k(n).onclick=()=>{let e=t();re?.go(e),Cn(e)};addEventListener("pagehide",()=>{tr(),re?.leave()});k("#toToday").onclick=()=>{Hi=null,bo()};for(let n of document.querySelectorAll("[data-lesson]"))n.onclick=()=>Cn("lesson");k("#taughtRace").onclick=()=>Cn(jn());k("#random").onclick=()=>Cn("practice-"+Math.random().toString(36).slice(2,8));var m0=()=>ae?h0():Ne?_a(Ne)?y2():Cn(Mf(Ne)):(re?.go(j.id),Cn(j.id));k("#again").onclick=m0;k("#turnGo").onclick=()=>h0();k("#partyGo").onclick=()=>iv(+k("#partySize").value,+k("#partyRaces").value);k("#restart").onclick=()=>ae?rv(null):Cn(j.id);k("#resume").onclick=zc;async function yv(n,t){if(ai&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{k("#resNote").textContent=t}}k("#watch").onclick=()=>{Ge.paused=!1,o0("watch")};k("#events").onclick=()=>{L2(),Ke("eventList")};k("#eventsBack").onclick=()=>Ke("pause");function L2(){k("#eventRows").replaceChildren(...j.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{qy(n.x,n.z,n.h),zc(),_i(n.name,1.6)},t.append(e,i,r),t}))}k("#photo").onclick=()=>{Ge.shot="Free",Ge.free.yaw=S.h+2.6,o0("photo")};k("#filmBack").onclick=a0;k("#filmPlay").onclick=()=>{Ge.paused=!Ge.paused,qc()};k("#filmSpeed").onclick=()=>{Ge.speed={1:.5,.5:.25,.25:1}[Ge.speed],qc()};k("#filmShot").onclick=()=>{Ge.shot=Sf[(Sf.indexOf(Ge.shot)+1)%Sf.length],qc()};k("#filmAt").oninput=n=>{Ge.seek(+n.target.value),$e.clear(),Xc()};k("#filmSnap").onclick=async()=>{un.render();let n=[Zi.gameName,j.name+(j.mirror?" (mirrored)":""),mn==="watch"&&Yn(Qy)].filter(Boolean).join(", ");k("#filmNote").textContent=await U_(lr.domElement,n,`boot-sprint-${j.id}.png`,ai)};{let n=new Map,t=k("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?Jf(-r*.008,o*.006):n.size===2&&Jf(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>Jf(0,0,Math.exp(Rt(i.deltaY,-120,120)*.002)),{passive:!0})}k("#share").onclick=n=>yv(n.currentTarget,i0);k("#shareGhost").onclick=n=>yv(n.currentTarget,nd);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?bo():Ke(n.dataset.go));k("#mute").textContent=gi.muted?"Sound off":"Sound on";k("#mute").onclick=n=>{Lf({muted:!gi.muted}),n.currentTarget.textContent=gi.muted?"Sound off":"Sound on",n.currentTarget.blur()};var Fy=document.querySelectorAll("input.vol");for(let n of Fy)n.value=Math.round(gi.volume*100),n.oninput=()=>{Lf({volume:n.value/100});for(let t of Fy)t.value=n.value},n.onchange=()=>en(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(ho.volume*100),n.oninput=()=>{Dm(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,Cm,{capture:!0});k("#auto").checked=us;k("#matched").checked=jf;k("#steerHelp").checked=Qf;k("#brakeDrift").checked=sr;k("#auto").onchange=n=>{g0(n.target.checked),gt.set("auto",us)};k("#matched").onchange=n=>{jf=n.target.checked,gt.set("matched",jf)};k("#steerHelp").onchange=n=>{Qf=n.target.checked,gt.set("help",Qf)};k("#brakeDrift").onchange=n=>{sr=n.target.checked,gt.set("brakeDrift",sr),Nr.words(ai,us,sr)};function g0(n){us=n,k("#auto").checked=n,document.body.classList.toggle("auto",n),Nr.words(ai,us,sr)}g0(us);k("#pauseBtn").onclick=n=>{n.currentTarget.blur(),fd()};function pd(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===un.match);for(let n of fo)k("#gfx-"+n).checked=un.settings[n];k("#gfxAuto").hidden=!un.chosen,k("#gfxNote").textContent=un.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${un.settings.level[0].toUpperCase()+un.settings.level.slice(1)}. It steps down if the race runs slowly.`}var vv=()=>{pd(),Ke("gfx")},sd=()=>Ke(Wt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=vv;k("#gfxBack").onclick=sd;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{un.pick(n.dataset.preset),pd()};for(let n of fo)k("#gfx-"+n).onchange=t=>{un.toggle(n,t.target.checked),pd()};k("#gfxAuto").onclick=()=>{un.automatic(),pd(),k("#gfxBack").focus()};var _o=null;function yo(n=""){k("#keyRows").replaceChildren(...Object.entries(ya).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=qn(t).join(" or "),o.textContent=_o===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{_o=t,yo(`Press the new key for "${e}". Esc cancels.`),k(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),k("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=qn(t.dataset.key).join(" or ");Nr.words(ai,us,sr)}function D2(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=_o,e=ya[t][0];_o=null,n.code==="Escape"?yo("Nothing changed."):yo(B_(t,n.code)?`"${e}" is now ${qn(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),k(`#keyRows [data-action=${t}]`).focus()}k("#keysOpen").onclick=()=>{yo(),Ke("keys")};k("#keysReset").onclick=()=>{_o=null,k_(),yo("The keys are back to how they started.")};k("#keysBack").onclick=k("#savesBack").onclick=()=>{_o=null,vv()};yo();H_().then(()=>yo());var e0=!1;k("#savesOpen").onclick=()=>{e0=!1,k("#wipe").textContent="Delete everything saved",k("#saveNote").textContent="",k("#saveText").value="",Ke("saves")};k("#saveCopy").onclick=async()=>{tr();let n=await X_();k("#saveText").value=n;try{await navigator.clipboard.writeText(n),k("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{k("#saveText").select(),k("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};k("#saveLoad").onclick=async()=>{let n=await $_(k("#saveText").value);if(n<0)return void(k("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");k("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,gm(),setTimeout(()=>location.reload(),1400)};k("#wipe").onclick=()=>{if(!e0){e0=!0,k("#wipe").textContent="Press again to delete it all",k("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}gm(),gt.drop(()=>!0),location.reload()};var Mv=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(k("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?a0():e&&n.target!==k("#filmAt")?(n.preventDefault(),Jf(...e)):n.code==="Space"&&mn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),k("#filmPlay").click());return}if(_o)return void D2(n);if(n.code==="Escape")return k("#gfx").classList.contains("on")?sd():void(Wt==="paused"?zc():fd());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(Wt==="done")return m0();if(Wt==="menu"&&k("#title").classList.contains("on"))return Cn(Hi?.id||jn());if(k("#turns").classList.contains("on"))return h0()}if(Wt!=="race"&&Wt!=="done")return;let t=Ef(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!ae&&!(Ne&&Wt==="done"))return Cn(j.id);if(Wt==="race"){if(t==="camera")return gv();if(t==="reset"&&Xe<=0)return ld();if(t==="nitro"){n.preventDefault(),n.repeat||Wc();return}Mv.includes(t)&&(nn[t]=!0,n.preventDefault(),ai&&bv(!1),!n.repeat&&(t==="drift"||t==="brake"&&sr)&&(S.tap=.2))}}});addEventListener("keyup",n=>{let t=Ef(n.code);Mv.includes(t)&&(nn[t]=!1)});addEventListener("blur",fd);addEventListener("contextmenu",n=>{Wt==="race"&&n.preventDefault()});function bv(n){n===ai&&document.body.classList.contains("touch")===n||(ai=n,document.body.classList.toggle("touch",n),g0(gt.get("auto")??n))}ai&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&bv(!0)},{capture:!0});var N2=vy(nn,n=>{if(k("#film").classList.contains("on")){(n==="ok"||n==="pause")&&a0();return}n==="pause"?k("#gfx").classList.contains("on")?sd():Wt==="paused"?zc():fd():n==="reset"&&Wt==="race"&&Xe<=0?ld():n==="nitro"&&Wc();let t=document.querySelector(".screen.on");if(!t)return;if(document.body.classList.add("pad"),["up","down","left","right"].includes(n))return Um(t,n);let e=t.contains(document.activeElement)&&document.activeElement.matches("button, a, input")&&document.activeElement;n==="ok"&&(e?e.click():Wt==="done"?m0():t.id==="title"?Cn(Hi?.id||jn()):t.querySelector(".primary")?.click()),n==="back"&&!["title","results","podium","turns"].includes(t.id)&&(t.id==="pause"?zc():t.id==="gfx"?sd():[...t.querySelectorAll("[data-go], #keysBack, #savesBack, #eventsBack")].at(-1)?.click())});addEventListener("pointerdown",()=>document.body.classList.remove("pad"));document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),nn[n.dataset.k]=e,e&&S&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&sr)&&(S.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var vo=k("#steer"),n0=vo.querySelectorAll("b"),Gc=null,Sv=n=>{let t=vo.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);nn.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),n0[0].classList.toggle("on",nn.axis>0),n0[1].classList.toggle("on",nn.axis<0)},U2=n=>{if(n.pointerId===Gc){Gc=null,nn.axis=0;for(let t of n0)t.classList.remove("on")}};vo.addEventListener("pointerdown",n=>{n.preventDefault(),Gc=n.pointerId,vo.setPointerCapture?.(Gc),Sv(n)});vo.addEventListener("pointermove",n=>{n.pointerId===Gc&&Sv(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])vo.addEventListener(n,U2);vo.addEventListener("contextmenu",n=>n.preventDefault());k("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),Wc()});k("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());k("#tNitro").onclick=n=>{n.detail===0&&Wc()};k("#tReset").onclick=()=>{Wt==="race"&&Xe<=0&&ld()};var qf=0,Yf=0;function F2(n){Wt==="race"&&(++qf<=0||(Yf+=Math.min(1,n),!(qf<120&&Yf<3)&&(qf=un.report(qf/Yf)?-30:0,Yf=0)))}var Ha=!!gt.get("fps"),Vm=0,Wm=performance.now();k("#fps").hidden=!Ha;k("#gfx-fps").checked=Ha;k("#gfx-fps").onchange=n=>{Ha=n.target.checked,gt.set("fps",Ha),k("#fps").hidden=!Ha};function O2(n){Vm++,!(n-Wm<500)&&(Ha&&(k("#fps").textContent=`${Math.round(Vm*1e3/(n-Wm))} fps`),Vm=0,Wm=n)}var Xa=1/120,Oy=performance.now(),Oc=0,rd=0,By=0,er=null,ir=Me.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function B2(){er={P:S,x:S.x,y:S.y,z:S.z,h:S.h},Me.forEach((n,t)=>ir[t].from.copy(ir[t].to)),Ky(Xa),jy(Xa),Me.forEach((n,t)=>{ir[t].to.copy(n.car.position),ir[t].from.distanceToSquared(ir[t].to)>16&&ir[t].from.copy(ir[t].to)})}function k2(n,t){if(Wt!=="race"||er?.P!==S||Math.hypot(S.x-er.x,S.z-er.z)>4)return rd=0,kc(n,t);let e=Oc/Xa,{x:i,y:s,z:r,h:o}=S;rd=Xa-Oc,S.x=Ie(er.x,i,e),S.y=Ie(er.y,s,e),S.z=Ie(er.z,r,e),S.h=er.h+De(er.h,o)*e,j.roam||Me.forEach((a,l)=>a.car.position.lerpVectors(ir[l].from,ir[l].to,e)),kc(n,t),Object.assign(S,{x:i,y:s,z:r,h:o})}function Ev(n){let t=(n-Oy)/1e3,e=Math.min(.1,t);for(Oy=n,Oc+=e,ed=N2(),F2(t),O2(n);Oc>=Xa;)Wt==="race"&&B2(),Oc-=Xa;Wt==="done"&&!mn&&!re&&!zn&&(r0-=e)<0&&tv("back"),mn==="photo"?(kc(0,n),Nf(!1,0)):mn?(g2(e),kc(Ge.paused?0:e*Ge.speed,n)):Wt!=="paused"?k2(e,n):(Nf(!1,0),uv()),Ym>0&&(Ym-=e)<=0&&(k("#msg").textContent=""),Jm>0&&(Jm-=e)<=0&&(k("#toast").textContent=""),(Wt!=="paused"||mn||(By-=e)<=0)&&(un.render(),By=1/6),requestAnimationFrame(Ev)}iy();_m();bo();var ky=location.hash.startsWith("#room=")&&Jp(location.hash);ky&&(k("#mpCode").value=ky,Ke("mp"),Ps(Zi.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(Ev);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={keys:nn,step:n=>{Ky(n),jy(n)},start:Cn,rivals:Me,nitro:Wc,get P(){return S},get track(){return j},get state(){return Wt},get clock(){return Ce},gfx:un,skip:()=>{Xe=0},respawn:ld,get share(){return i0},get ghostLink(){return nd},get guest(){return yi},get rec(){return ar},packGhost:jp,unpackGhost:Qp,makeBand:Lm,get cup(){return Ne},add:hn,most:dc,goals:If,badges:pc,total:He,stars:co,reel:Ge,get film(){return mn},get late(){return rd},camera:we,renderer:lr,scene:gn,draw:kc,moveFocus:Um});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
